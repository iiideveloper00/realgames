(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=`attached`,is=`detached`,Tl=1e3,Su=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,ee=1027,O=1028,k=1029,te=1030,ne=1031,re=1033,A=33776,ie=33777,ae=33778,oe=33779,j=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,M=2301,ft=2302,pt=2303,mt=2400,N=2401,ht=2402,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=2e3;function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,P(...e))}var rn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function un(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t,n){return(1-n)*e+n*t}function fn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function pn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var I=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new L,gn=new mn,_n=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new _n,yn=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return nn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return nn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=Tt(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new L,ir=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Su,i=Su,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=ln(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tl:e.x-=Math.floor(e.x);break;case Su:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Tl:e.y-=Math.floor(e.y);break;case Su:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this.w=un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this.w=un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=new ir({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=Su,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=Su,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ur=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*O+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*ee+s*ne+c*ae,i[1]=l*x+u*T+d*O+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*ee+d*ne+f*ae,i[2]=p*x+m*T+h*O+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*ee+h*ne+g*ae,i[3]=_*x+v*T+y*O+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*ee+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new L,fr=new ur,pr=new L(0,0,0),mr=new L(1,1,1),hr=new L,gr=new L,_r=new L,vr=new ur,yr=new mn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-un(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(un(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new L,wr=new mn,Tr=new ur,Er=new L,ei=new L,ti=new L,ni=new mn,ri=new L(1,0,0),ii=new L(0,1,0),ai=new L(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new br,r=new mn,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ur},normalMatrix:{value:new _n}}),this.matrix=new ur,this.matrixWorld=new ur,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?F(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ui.DEFAULT_UP=new L(0,1,0),ui.DEFAULT_MATRIX_AUTO_UPDATE=!0,ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var vi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=mi[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return xn.workingToColorSpace(yi.copy(this),e),Math.round(un(yi.r*255,0,255))*65536+Math.round(un(yi.g*255,0,255))*256+Math.round(un(yi.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=_t){xn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi);let n=dn(hi.h,gi.h,t),r=dn(hi.s,gi.s,t),i=dn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new vi;vi.NAMES=mi;var bi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new vi(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new L,Ci=new L,wi=new L,Ti=new L,Ei=new L,ea=new L,ta=new L,na=new L,ra=new L,ia=new L,aa=new ar,oa=new ar,sa=new ar,ca=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return!Ca(t,pa,ma,ha,ba)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,pa,ma,ha,ba))?!1:(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],Ca(t,pa,ma,ha,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new L,new L,new L,new L,new L,new L,new L,new L],da=new L,fa=new la,pa=new L,ma=new L,ha=new L,ga=new L,_a=new L,va=new L,ya=new L,ba=new L,xa=new L,Sa=new L;function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),Ta=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&P(`DataUtils.toHalfFloat(): Value out of range.`),e=un(e,-65504,65504),wa.floatView[0]=e;let t=wa.uint32View[0],n=t>>23&511;return wa.baseTable[n]+((t&8388607)>>wa.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return wa.uint32View[0]=wa.mantissaTable[wa.offsetTable[t]+(e&1023)]+wa.exponentTable[t],wa.floatView[0]}(e)}},Ea=new L,eo=new I,to=0,no=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=_,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},R=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new la,oo=new L,so=new L,co=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new ur,fo=new ui,po=new L,mo=new la,ho=new la,go=new L,_o=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _n().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new R(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,mo.min),this.boundingBox.expandByPoint(go),go.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(mo.min,ho.min),mo.expandByPoint(go),go.addVectors(mo.max,ho.max),mo.expandByPoint(go)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let c=new L,l=new L,u=new L,d=new I,f=new I,p=new I,m=new L,h=new L;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new L,y=new L,b=new L,x=new L;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=St,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},yo=new L,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array),i=pn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){en(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new no(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){en(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xo=new L,So=new L,Co=new _n,wo=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new L,ts=new L,ns=new L,rs=new L,t=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ts.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=rs.dot(this.direction),s=-rs.dot(ns),c=rs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ts).addScaledVector(ns,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),r=es.dot(es)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,te=_,ne=v):(S=l,C=c,T=f,E=d,ee=h,O=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,te=v,ne=g):(S=s,C=l,T=u,E=f,ee=p,O=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,te=g,ne=_):(S=c,C=s,T=d,E=u,ee=m,O=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=ee-A*k,ce=O-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new vi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},os=new ur,ss=new t,cs=new co,ls=new L,us=new L,ds=new L,fs=new L,ps=new L,ms=new L,hs=new L,gs=new L,_s=class extends ui{constructor(e=new _o,t=new as){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ms.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ps.fromBufferAttribute(s,e),a?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(t),r))}t.add(ms)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(i),ss.copy(e.ray).recast(e.near),cs.containsPoint(ss.origin)===!1&&(ss.intersectSphere(cs,ls)===null||ss.origin.distanceToSquared(ls)>(e.far-e.near)**2)||(os.copy(i).invert(),ss.copy(e.ray).applyMatrix4(os),(n.boundingBox===null||ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,us),e.getVertexPosition(c,ds),e.getVertexPosition(l,fs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,us,ds,fs,hs);if(u){let e=new L;ca.getBarycoord(hs,us,ds,fs,e),i&&(u.uv=ca.getInterpolatedAttribute(i,s,c,l,e,new I)),a&&(u.uv1=ca.getInterpolatedAttribute(a,s,c,l,e,new I)),o&&(u.normal=ca.getInterpolatedAttribute(o,s,c,l,e,new L),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new L,materialIndex:0};ca.getNormal(us,ds,fs,t.normal),u.face=t,u.barycoord=e}return u}var ys=new ar,bs=new ar,xs=new ar,Ss=new ar,Cs=new ur,ws=new L,Ts=new co,Es=new ur,ec=new t,tc=class extends _s{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=lr,this.bindMatrix=new ur,this.bindMatrixInverse=new ur,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new la),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ws),this.boundingBox.expandByPoint(ws)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new co),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ws),this.boundingSphere.expandByPoint(ws)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(r),e.ray.intersectsSphere(Ts)!==!1&&(Es.copy(r).invert(),ec.copy(e.ray).applyMatrix4(Es),this.boundingBox===null||ec.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ec))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ar,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():P(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;bs.fromBufferAttribute(r.attributes.skinIndex,e),xs.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ys.copy(t),t.set(0,0,0,0)):(ys.set(...t,1),t.set(0,0,0)),ys.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=xs.getComponent(e);if(r!==0){let i=bs.getComponent(e);Cs.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ss.copy(ys).applyMatrix4(Cs),r)}}return t.isVector4&&(t.w=ys.w),t.applyMatrix4(this.bindMatrixInverse)}},nc=class extends ui{constructor(){super(),this.isBone=!0,this.type=`Bone`}},rc=class extends ir{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=new ur,ac=new ur,oc=class e{constructor(e=[],t=[]){this.uuid=ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){P(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new ur)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new ur;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ac;ic.multiplyMatrices(i,t[r]),ic.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rc(t,e,e,E,_);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(P(`Skeleton: No bone found with UUID:`,r),i=new nc),this.bones.push(i),this.boneInverses.push(new ur().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},sc=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cc=new ur,lc=new ur,uc=[],dc=new la,fc=new ur,pc=new _s,mc=new co,hc=class extends _s{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),dc.copy(e.boundingBox).applyMatrix4(cc),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),mc.copy(e.boundingSphere).applyMatrix4(cc),this.boundingSphere.union(mc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pc.geometry=this.geometry,pc.material=this.material,pc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(n),e.ray.intersectsSphere(mc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cc),lc.multiplyMatrices(n,cc),pc.matrixWorld=lc,pc.raycast(e,uc);for(let e=0,n=uc.length;e<n;e++){let n=uc[e];n.instanceId=i,n.object=this,t.push(n)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(r*this.count),r,this.count,O,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gc=new co,_c=new I(.5,.5),vc=new L,yc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gc)}intersectsSprite(e){return gc.center.set(0,0,0),gc.radius=.7071067811865476+_c.distanceTo(e.center),gc.applyMatrix4(e.matrixWorld),this.intersectsSphere(gc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new vi(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xc=new L,Sc=new L,Cc=new ur,wc=new t,Tc=new co,Ec=new L,el=new L,tl=class extends ui{constructor(e=new _o,t=new bc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xc.fromBufferAttribute(t,e-1),Sc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new R(n,1))}else P(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(r),Tc.radius+=i,e.ray.intersectsSphere(Tc)===!1)return;Cc.copy(r).invert(),wc.copy(e.ray).applyMatrix4(Cc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=nl(this,e,wc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=nl(this,e,wc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=nl(this,e,wc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=nl(this,e,wc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function nl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xc.fromBufferAttribute(s,i),Sc.fromBufferAttribute(s,a),n.distanceSqToSegment(xc,Sc,Ec,el)>r)return;Ec.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ec);if(!(c<t.near||c>t.far))return{distance:c,point:el.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var rl=new L,il=new L,al=class extends tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)rl.fromBufferAttribute(t,e),il.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+rl.distanceTo(il);e.setAttribute(`lineDistance`,new R(n,1))}else P(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ol=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new vi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sl=new ur,cl=new t,ll=new co,ul=new L,dl=class extends ui{constructor(e=new _o,t=new ol){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),ll.radius+=i,e.ray.intersectsSphere(ll)===!1)return;sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ul.fromBufferAttribute(l,n),fl(ul,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ul.fromBufferAttribute(l,a),fl(ul,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=cl.distanceSqToPoint(e);if(s<n){let n=new L;cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pl=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends ir{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gl=class extends hl{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_l=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vl=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yl=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function _(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new R(i,3)),this.setAttribute(`normal`,new R(i.slice(),3)),this.setAttribute(`uv`,new R(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xl=class e extends bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sl=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cl=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function wl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(El(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(El(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=wl(e[n]);for(let e in r)t[e]=r[e]}return t}function El(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function eu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var tu={clone:wl,merge:n},nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,iu=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nu,this.fragmentShader=ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new vi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _n().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ur().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},au=class extends iu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ou=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new vi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},su=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new vi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cu=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function du(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pu=class extends fu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case N:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case N:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gu=class extends fu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=yu(n,t,g,y,r);i[p]=_u(x,o,_,b,m)}return i}};function _u(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function vu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function yu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_u(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=vu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var bu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=uu(t,this.TimeBufferType),this.values=uu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uu(e.times,Array),values:uu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),du(e.settings)&&(n.settings={inTangents:uu(e.settings.inTangents,Array),outTangents:uu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case M:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return M;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;du(this.settings)&&(xu(this.settings.inTangents,e),xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,du(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}bu.prototype.ValueTypeName=``,bu.prototype.TimeBufferType=Float32Array,bu.prototype.ValueBufferType=Float32Array,bu.prototype.DefaultInterpolation=M;var r=class extends bu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=dt,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};Cu.prototype.ValueTypeName=`color`;var wu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};wu.prototype.ValueTypeName=`number`;var Tu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Eu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tu(this.times,this.values,this.getValueSize(),e)}};Eu.prototype.ValueTypeName=`quaternion`,Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends bu{constructor(e,t,n){super(e,t,n)}};ed.prototype.ValueTypeName=`string`,ed.prototype.ValueBufferType=Array,ed.prototype.DefaultInterpolation=dt,ed.prototype.InterpolantFactoryMethodLinear=void 0,ed.prototype.InterpolantFactoryMethodSmooth=void 0;var td=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`vector`;var nd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var id=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ad=class{constructor(e){this.manager=e===void 0?id:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ad.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var od=new WeakMap,sd=class extends ad{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=od.get(a);e===void 0&&(e=[],od.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Tt(`img`);function s(){l(),t&&t(this);let n=od.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}od.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),nd.remove(`image:${e}`);let n=od.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}od.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nd.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},cd=class extends ad{constructor(e){super(e)}load(e,t,n,r){let i=new ir,a=new sd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ld=class extends ui{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new vi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ud=new ur,dd=new L,fd=new L,pd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new ur,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ud,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},md=new L,hd=new mn,gd=new L,_d=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ur,this.projectionMatrix=new ur,this.projectionMatrixInverse=new ur,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(md,hd,gd),gd.x===1&&gd.y===1&&gd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(md,hd,gd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(md,hd,gd),gd.x===1&&gd.y===1&&gd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(md,hd,gd.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vd=new L,yd=new I,bd=new I,xd=class extends _d{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vd.x,vd.y).multiplyScalar(-e/vd.z),vd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vd.x,vd.y).multiplyScalar(-e/vd.z)}getViewSize(e,t){return this.getViewBounds(e,yd,bd),t.subVectors(bd,yd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sd=class extends _d{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends pd{constructor(){super(new Sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wd=class extends ld{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Td=class extends _o{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ed=-90,ef=1,tf=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xd(Ed,ef,e,t);r.layers=this.layers,this.add(r);let i=new xd(Ed,ef,e,t);i.layers=this.layers,this.add(i);let a=new xd(Ed,ef,e,t);a.layers=this.layers,this.add(a);let o=new xd(Ed,ef,e,t);o.layers=this.layers,this.add(o);let s=new xd(Ed,ef,e,t);s.layers=this.layers,this.add(s);let c=new xd(Ed,ef,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nf=class extends xd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},rf=RegExp(`[\\[\\]\\.:\\/]`,`g`),af=`[^\\[\\]\\.:\\/]`,of=`((?:WC+[\\/:])*)`.replace(`WC`,af),sf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,af),cf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,af),lf=RegExp(`^`+of+`([^\\[\\]:\\/]+)?`+sf+cf+`$`),uf=[`material`,`materials`,`bones`,`map`],df=class{constructor(e,t,n){let r=n||ff.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ff=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rf,``)}static parseTrackName(e){let t=lf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);uf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ff.Composite=df,ff.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ff.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ff.prototype.GetterByBindingType=[ff.prototype._getValue_direct,ff.prototype._getValue_array,ff.prototype._getValue_arrayElement,ff.prototype._getValue_toArray],ff.prototype.SetterByBindingTypeAndVersioning=[[ff.prototype._setValue_direct,ff.prototype._setValue_direct_setNeedsUpdate,ff.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_array,ff.prototype._setValue_array_setNeedsUpdate,ff.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_arrayElement,ff.prototype._setValue_arrayElement_setNeedsUpdate,ff.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_fromArray,ff.prototype._setValue_fromArray_setNeedsUpdate,ff.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pf=class extends vo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function mf(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case O:case k:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case re:return e*t*4/i.components*i.byteLength;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case j:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function hf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gf(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var _f={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},z={common:{diffuse:{value:new vi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vi(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new vi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new vi(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},vf={basic:{uniforms:n([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:_f.meshbasic_vert,fragmentShader:_f.meshbasic_frag},lambert:{uniforms:n([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new vi(0)},envMapIntensity:{value:1}}]),vertexShader:_f.meshlambert_vert,fragmentShader:_f.meshlambert_frag},phong:{uniforms:n([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new vi(0)},specular:{value:new vi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_f.meshphong_vert,fragmentShader:_f.meshphong_frag},standard:{uniforms:n([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new vi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_f.meshphysical_vert,fragmentShader:_f.meshphysical_frag},toon:{uniforms:n([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new vi(0)}}]),vertexShader:_f.meshtoon_vert,fragmentShader:_f.meshtoon_frag},matcap:{uniforms:n([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:_f.meshmatcap_vert,fragmentShader:_f.meshmatcap_frag},points:{uniforms:n([z.points,z.fog]),vertexShader:_f.points_vert,fragmentShader:_f.points_frag},dashed:{uniforms:n([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_f.linedashed_vert,fragmentShader:_f.linedashed_frag},depth:{uniforms:n([z.common,z.displacementmap]),vertexShader:_f.depth_vert,fragmentShader:_f.depth_frag},normal:{uniforms:n([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:_f.meshnormal_vert,fragmentShader:_f.meshnormal_frag},sprite:{uniforms:n([z.sprite,z.fog]),vertexShader:_f.sprite_vert,fragmentShader:_f.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_f.background_vert,fragmentShader:_f.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:_f.backgroundCube_vert,fragmentShader:_f.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_f.cube_vert,fragmentShader:_f.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_f.equirect_vert,fragmentShader:_f.equirect_frag},distance:{uniforms:n([z.common,z.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_f.distance_vert,fragmentShader:_f.distance_frag},shadow:{uniforms:n([z.lights,z.fog,{color:{value:new vi(0)},opacity:{value:1}}]),vertexShader:_f.shadow_vert,fragmentShader:_f.shadow_frag}};vf.physical={uniforms:n([vf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new vi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new vi(0)},specularColor:{value:new vi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:_f.meshphysical_vert,fragmentShader:_f.meshphysical_frag};var yf={r:0,b:0,g:0},bf=new ur,xf=new _n;xf.set(-1,0,0,0,1,0,0,0,1);function Sf(e,t,n,r,i,a){let o=new vi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(yf,eu(e)),n.buffers.color.setClear(yf.r,yf.g,yf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new _s(new vl(1,1,1),new iu({name:`BackgroundCubeMaterial`,uniforms:wl(vf.backgroundCube.uniforms),vertexShader:vf.backgroundCube.vertexShader,fragmentShader:vf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xf),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new Sl(2,2),new iu({name:`BackgroundMaterial`,uniforms:wl(vf.background.uniforms),vertexShader:vf.background.vertexShader,fragmentShader:vf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Cf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ef(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new _n,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ep=4,tp=6,np=20,rp=256,ip=new Sd,ap=new vi,op=null,sp=0,cp=0,lp=!1,up=new L,dp=new L,fp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=up}=i;op=this._renderer.getRenderTarget(),sp=this._renderer.getActiveCubeFace(),cp=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(op,sp,cp),this._renderer.xr.enabled=lp,e.scissorTest=!1,mp(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),op=this._renderer.getRenderTarget(),sp=this._renderer.getActiveCubeFace(),cp=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:c,minFilter:c,generateMipmaps:!1,type:v,format:E,colorSpace:vt,depthBuffer:!1},r=pp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-ep+1+tp;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?dp.set(1,r,n):e===1?dp.set(-n,1,-r):e===2?dp.set(-n,r,1):e===3?dp.set(-1,r,-n):e===4?dp.set(-n,-1,r):dp.set(n,r,-1),dp.toArray(l,(e*6+t)*3)}}let u=new _o;u.setAttribute(`position`,new no(c,3)),u.setAttribute(`outputDirection`,new no(l,3)),n.push(new _s(u,null)),r>ep&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new iu({name:`SphericalGaussianBlur`,defines:{SAMPLES:np,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_p(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new iu({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:rp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_p(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new _s(new _o,e);this._renderer.compile(t,ip)}_sceneToCubeUV(e,t,n,r,i){let a=new xd(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ap),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new _s(new vl,new as({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ap),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;mp(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;mp(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ip)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-ep?n-d+ep:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,mp(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,ip),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,mp(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,ip)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];mp(t,3*l*(r>this._lodMax-ep?r-this._lodMax+ep:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,ip)}};function pp(e,t,n){let r=new sr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function mp(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function hp(){return new iu({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:_p(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function gp(){return new iu({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_p(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _p(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var vp=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vl(5,5,5),i=new iu({name:`CubemapFromEquirect`,uniforms:wl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new tf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function yp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xp(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?io:ro)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function Sp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function wp(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new I(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ep={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function em(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new _o;l.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new R([0,2,0,0,2,0],2));let u=new au({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _s(l,u),f=new Sd(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},xn.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Ep[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var tm=new ir,nm=new hl(1,1),rm=new cr,im=new e,am=new pl,om=[],sm=[],cm=new Float32Array(16),lm=new Float32Array(9),um=new Float32Array(4);function dm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=om[i];if(a===void 0&&(a=new Float32Array(i),om[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mm(e,t){let n=sm[t];n===void 0&&(n=new Int32Array(t),sm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fm(n,t))return;e.uniform2fv(this.addr,t),pm(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fm(n,t))return;e.uniform3fv(this.addr,t),pm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fm(n,t))return;e.uniform4fv(this.addr,t),pm(n,t)}}function ym(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pm(n,t)}else{if(fm(n,r))return;um.set(r),e.uniformMatrix2fv(this.addr,!1,um),pm(n,r)}}function bm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pm(n,t)}else{if(fm(n,r))return;lm.set(r),e.uniformMatrix3fv(this.addr,!1,lm),pm(n,r)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pm(n,t)}else{if(fm(n,r))return;cm.set(r),e.uniformMatrix4fv(this.addr,!1,cm),pm(n,r)}}function Sm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fm(n,t))return;e.uniform2iv(this.addr,t),pm(n,t)}}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fm(n,t))return;e.uniform3iv(this.addr,t),pm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fm(n,t))return;e.uniform4iv(this.addr,t),pm(n,t)}}function Em(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fm(n,t))return;e.uniform2uiv(this.addr,t),pm(n,t)}}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fm(n,t))return;e.uniform3uiv(this.addr,t),pm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fm(n,t))return;e.uniform4uiv(this.addr,t),pm(n,t)}}function rh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(nm.compareFunction=n.isReversedDepthBuffer()?518:515,a=nm):a=tm,n.setTexture2D(t||a,i)}function ih(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||im,i)}function ah(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||am,i)}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rm,i)}function sh(e,t){e.uniform1fv(this.addr,t)}function ch(e,t){let n=dm(t,this.size,2);e.uniform2fv(this.addr,n)}function lh(e,t){let n=dm(t,this.size,3);e.uniform3fv(this.addr,n)}function uh(e,t){let n=dm(t,this.size,4);e.uniform4fv(this.addr,n)}function dh(e,t){let n=dm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fh(e,t){let n=dm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ph(e,t){let n=dm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mh(e,t){e.uniform1iv(this.addr,t)}function hh(e,t){e.uniform2iv(this.addr,t)}function gh(e,t){e.uniform3iv(this.addr,t)}function _h(e,t){e.uniform4iv(this.addr,t)}function vh(e,t){e.uniform1uiv(this.addr,t)}function yh(e,t){e.uniform2uiv(this.addr,t)}function bh(e,t){e.uniform3uiv(this.addr,t)}function xh(e,t){e.uniform4uiv(this.addr,t)}function Sh(e,t,n){let r=this.cache,i=t.length,a=mm(n,i),o;fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?nm:tm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ch(e,t,n){let r=this.cache,i=t.length,a=mm(n,i);fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||im,a[e])}function wh(e,t,n){let r=this.cache,i=t.length,a=mm(n,i);fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||am,a[e])}function Th(e,t,n){let r=this.cache,i=t.length,a=mm(n,i);fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rm,a[e])}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hm;case 35664:return gm;case 35665:return _m;case 35666:return vm;case 35674:return ym;case 35675:return bm;case 35676:return xm;case 5124:case 35670:return Sm;case 35667:case 35671:return Cm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return eh;case 36295:return th;case 36296:return nh;case 35678:case 36198:case 36298:case 36306:case 35682:return rh;case 35679:case 36299:case 36307:return ih;case 35680:case 36300:case 36308:case 36293:return ah;case 36289:case 36303:case 36311:case 36292:return oh}}(t.type)}},eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return sh;case 35664:return ch;case 35665:return lh;case 35666:return uh;case 35674:return dh;case 35675:return fh;case 35676:return ph;case 5124:case 35670:return mh;case 35667:case 35671:return hh;case 35668:case 35672:return gh;case 35669:case 35673:return _h;case 5125:return vh;case 36294:return yh;case 36295:return bh;case 36296:return xh;case 35678:case 36198:case 36298:case 36306:case 35682:return Sh;case 35679:case 36299:case 36307:return Ch;case 35680:case 36300:case 36308:case 36293:return wh;case 36289:case 36303:case 36311:case 36292:return Th}}(t.type)}},tg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ng=/(\w+)(\])?(\[|\.)?/g;function rg(e,t){e.seq.push(t),e.map[t.id]=t}function ig(e,t,n){let r=e.name,i=r.length;for(ng.lastIndex=0;;){let a=ng.exec(r),o=ng.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rg(n,l===void 0?new Eh(s,e,t):new eg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new tg(s),rg(n,e)),n=e}}}var ag=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ig(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function og(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sg=37297,cg=0,lg=new _n;function ug(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var dg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fg=new L;function pg(e){return e!==``}function mg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _g(e){return e.replace(gg,yg)}var vg=new Map;function yg(e,t){let n=_f[t];if(n===void 0){let e=vg.get(t);if(e!==void 0)n=_f[e],P(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return _g(n)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xg(e){return e.replace(bg,Sg)}function Sg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Cg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var wg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Tg={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},Eg={302:`ENVMAP_MODE_REFRACTION`},e_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:Tg[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Eg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e_[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(pg).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(pg).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(pg).join(`
`)).length>0&&(_+=`
`)):(g=[Cg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(pg).join(`
`),_=[Cg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_f.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=dg[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_f.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(lg,xn.workingColorSpace,e);let t=`mat3( ${lg.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(fg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fg.x.toFixed(4)}, ${fg.y.toFixed(4)}, ${fg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(pg).join(`
`)),o=_g(o),o=mg(o,n),o=hg(o,n),s=_g(s),s=mg(s,n),s=hg(s,n),o=xg(o),s=xg(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=og(i,i.VERTEX_SHADER,y),S=og(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ug(i,x,`vertex`),n=ug(i,S,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ag(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,sg)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var n_=0,r_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i_(e),t.set(e,n)),n}},i_=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function a_(e,t,n,r,i,a){let o=new xr,s=new r_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,ee,O,k,te;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=vf[w];ee=e.vertexShader,O=e.fragmentShader}else{ee=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,te=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,ie=h.isBatchedMesh===!0,ae=!!i.map,oe=!!i.matcap,j=!!S,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=he&&!!i.anisotropyMap,Ce=ge&&!!i.clearcoatMap,we=ge&&!!i.clearcoatNormalMap,Te=ge&&!!i.clearcoatRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,nt=be&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=xe&&!!i.transmissionMap,st=xe&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,M=!!i.extensions,ft=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ie,batchingColor:ie&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:oe,envMap:j,envMapMode:j&&S.mapping,envMapCubeUVHeight:C,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Se,clearcoat:ge,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:xe,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:ae&&m(i.map.channel),aoMapUv:se&&m(i.aoMap.channel),lightMapUv:ce&&m(i.lightMap.channel),bumpMapUv:le&&m(i.bumpMap.channel),normalMapUv:ue&&m(i.normalMap.channel),displacementMapUv:de&&m(i.displacementMap.channel),emissiveMapUv:fe&&m(i.emissiveMap.channel),metalnessMapUv:pe&&m(i.metalnessMap.channel),roughnessMapUv:me&&m(i.roughnessMap.channel),anisotropyMapUv:Se&&m(i.anisotropyMap.channel),clearcoatMapUv:Ce&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&m(i.sheenRoughnessMap.channel),specularMapUv:rt&&m(i.specularMap.channel),specularColorMapUv:it&&m(i.specularColorMap.channel),specularIntensityMapUv:at&&m(i.specularIntensityMap.channel),transmissionMapUv:ot&&m(i.transmissionMap.channel),thicknessMapUv:st&&m(i.thicknessMap.channel),alphaMapUv:lt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ue||he),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(ae||lt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:M&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(M&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=vf[t];n=tu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s_),r.length>1&&r.sort(t||c_),i.length>1&&i.sort(t||c_)}}}function u_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l_,e.set(t,[i])):n>=r.length?(i=new l_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new vi};break;case`SpotLight`:n={position:new L,direction:new L,color:new vi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new vi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new vi,groundColor:new vi};break;case`RectAreaLight`:n={color:new vi,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}var f_=0;function p_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m_(e){let t=new d_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new ur,o=new ur;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(p_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=f_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h_(e){let t=new m_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function g_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h_(e),t.set(n,[a])):r>=i.length?(a=new h_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`,y_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],b_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],x_=new ur,S_=new L,C_=new L;function w_(e,t,n){let r=new yc,i=new I,o=new I,s=new ar,l=new cu,u=new lu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new iu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:__,fragmentShader:v_}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new _o;y.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _s(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){P(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new sr(i.x,i.y,{format:te,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new hl(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new vp(i.x),p.map.depthTexture=new gl(i.x,g)):(p.map=new sr(i.x,i.y),p.map.depthTexture=new hl(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S_.setFromMatrixPosition(d.matrixWorld),e.position.copy(S_),C_.copy(e.position),C_.add(y_[t]),e.up.copy(b_[t]),e.lookAt(C_),e.updateMatrixWorld(),n.makeTranslation(-S_.x,-S_.y,-S_.z),x_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(x_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:te,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T_(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ar().fromArray(ie),j=new ar().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+O-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E_(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new I,_=new WeakMap,v=new Set,y,b=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):Tt(`canvas`)}function C(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=S(n,a));let o=t?S(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(t),t.isVideoTexture&&_.delete(t),t.isHTMLTexture&&v.delete(t)}function ne(t){let n=t.target;n.removeEventListener(`dispose`,ne),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let A=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ae={[Tl]:e.REPEAT,[Su]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},oe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},j={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&P(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,j[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ce(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=C(i.image,!1,d.maxTextureSize);t=ye(i,t);let r=f.convert(i.format,i.colorSpace),u=f.convert(i.type),p=D(i.internalFormat,r,u,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,_=l.__version===void 0||s===!0,y=c.dataReady,b=k(i,t);if(i.isDepthTexture)p=O(i.format===ee,i.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,null));else if(i.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data);i.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,u)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=mf(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,u,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,u,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data):r===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=mf(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,u,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,u,t.data)}else if(i.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,u,t.data);else if(i.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,u,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),v.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=be(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,u,m):n.texImage2D(e.TEXTURE_2D,t,p,r,u,m);i.generateMipmaps=!1}else if(g){if(_){let r=be(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,u,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,u,t);w(i)&&T(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function de(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=D(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=D(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);if(s.__renderTarget=i,s.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),o){if(s.__webglInit===void 0&&(s.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,te)),s.__webglTexture===void 0){s.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),se(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=f.convert(i.depthTexture.format),r=f.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else ie(i.depthTexture,0);let c=s.__webglTexture,l=_e(i),u=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,d=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(i.depthTexture.format===1027)ve(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[],ge=[];function _e(e){return Math.min(d.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=A;return e>=d.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),A+=1,e},this.resetTextureUnits=function(){A=0},this.getTextureUnits=function(){return A},this.setTextureUnits=function(e){A=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ce(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=C(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=D(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),E;if(se(e.TEXTURE_CUBE_MAP,i),u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let a=E[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(E=i.mipmaps,y&&b){E.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<E.length;r++){let i=E[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)&&T(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),de(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)&&T(r),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(he.length=0,ge.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(he.push(c),ge.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function e1(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,r1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _l(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new iu({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new Sl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i1=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new r1,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new I,O=null,k=null,te=new xd;te.viewport=new ar;let ne=new xd;ne.viewport=new ar;let re=[te,ne],A=new nf,ie=null,ae=null;function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(T.width,T.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sr(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new hl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sr(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ce=new L,le=new L;function ue(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ue(A,i);for(let e=0;e<a.length;e++)ue(a[e],i);a.length===2?function(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(A,te,ne):A.projectionMatrix.copy(te.projectionMatrix),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let de=null,fe=new hf;fe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new xd,o.layers.enable(n),o.viewport=new ar,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new _l,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},a1=new ur,o1=new _n;o1.set(-1,0,0,0,1,0,0,0,1);function s1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,eu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c1(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return F(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u1=null,d1=class{constructor(e={}){let{canvas:t=function(){let e=Tt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([re,ne,k]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),ee=new L,O=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=_t;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new ar,ve=new ar,ye=null,be=new vi(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new ar(0,0,Se,Ce),tt=new ar(0,0,Se,Ce),nt=!1,rt=new yc,it=!1,at=!1,ot=new ur,st=new L,ct=new ar,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return me===null?we:1}let M=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,N,ht,gt,vt,yt,bt,xt,St,Ct,Et,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),M===null){let t=`webgl2`;if((M=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),F(`WebGLRenderer: `+e.message),e}function pn(){pt=new bp(M),pt.init(),un=new e1(M,pt),mt=new Tf(M,pt,e,un),N=new T_(M,pt),mt.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),ht=new Cp(M),gt=new o_,vt=new E_(M,pt,N,gt,mt,un,ht),yt=new yp(j),bt=new gf(M),dn=new Cf(M,bt),xt=new xp(M,bt,ht,dn),St=new Tp(M,xt,bt,dn,ht),sn=new wp(M,mt,vt),rn=new Ef(gt),Ct=new a_(j,yt,pt,mt,dn,rn),Et=new s1(j,gt),tn=new u_,nn=new g_(pt),on=new Sf(j,yt,N,St,S,s),an=new w_(j,St,mt),fn=new c1(M,ht,mt,N),cn=new wf(M,pt,ht),ln=new Sp(M,pt,ht),ht.programs=Ct.programs,j.capabilities=mt,j.extensions=pt,j.properties=gt,j.renderLists=tn,j.shadowMap=an,j.state=N,j.info=ht}C!==1009&&(oe=new em(C,t.width,t.height,o,r,i));let I=new i1(j,M);function mn(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),se=!0}function hn(){en(`WebGLRenderer: Context Restored.`),se=!1;let e=ht.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;pn(),ht.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function gn(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=gt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial&&Ct.releaseShaderCache(e))})(e),gt.remove(e)}(t)}function vn(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),it===!0&&rn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=I,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){I.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(we).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(we).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(on.getClearColor())},this.setClearColor=function(){on.setClearColor(...arguments)},this.getClearAlpha=function(){return on.getClearAlpha()},this.setClearAlpha=function(){on.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=on.getClearColor(),r=on.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferuiv(M.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,M.clearBufferiv(M.COLOR,0,D))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),on.dispose(),tn.dispose(),nn.dispose(),gt.dispose(),yt.dispose(),St.dispose(),dn.dispose(),fn.dispose(),Ct.dispose(),I.dispose(),I.removeEventListener(`sessionstart`,bn),I.removeEventListener(`sessionend`,Sn),Cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),vt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=yt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(g=j.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=gt.get(r),x=A.state.lights;if(it===!0&&(at===!0||e!==ge)){let t=e===ge&&r.id===he;rn.setState(r,e,t)}let S=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version?S=!0:b.outputColorSpace===s?i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==rn.numPlanes||b.numIntersection!==rn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.toneMapping===g&&b.morphTargetsCount===y?!!b.lightProbeGrid!=A.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,b.__version=r.version);let C=b.currentProgram;S===!0&&(C=nr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,C,b));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=b.uniforms;if(N.useProgram(C.program)&&(E=T=w=!0),r.id!==he&&(he=r.id,T=!0),b.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];ee.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(ee))return n}return null}(A.state.lightProbeGridArray,i);b.lightProbeGrid!==e&&(b.lightProbeGrid=e,T=!0)}if(w||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(M,`projectionMatrix`,e.projectionMatrix),D.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(M,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&D.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,E=T=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&D.setValue(M,`sunShadowMap`,x.state.sunShadowMap,vt),x.state.directionalShadowMap.length>0&&D.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,vt),x.state.spotShadowMap.length>0&&D.setValue(M,`spotShadowMap`,x.state.spotShadowMap,vt),x.state.pointShadowMap.length>0&&D.setValue(M,`pointShadowMap`,x.state.pointShadowMap,vt)),i.isSkinnedMesh){D.setOptional(M,i,`bindMatrix`),D.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(M,`boneTexture`,e.boneTexture,vt))}i.isBatchedMesh&&(D.setOptional(M,i,`batchingTexture`),D.setValue(M,`batchingTexture`,i._matricesTexture,vt),D.setOptional(M,i,`batchingIdTexture`),D.setValue(M,`batchingIdTexture`,i._indirectTexture,vt),D.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(M,`batchingColorTexture`,i._colorsTexture,vt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&sn.update(i,n,C),(T||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(u1===null&&(u1=new rc(l1,16,16,te,v),u1.name=`DFG_LUT`,u1.minFilter=c,u1.magFilter=c,u1.wrapS=Su,u1.wrapT=Su,u1.generateMipmaps=!1,u1.needsUpdate=!0),u1)),T){if(D.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,E),a&&r.fog===!0&&Et.refreshFogUniforms(O,a),Et.refreshMaterialUniforms(O,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.lightProbeGrid){let e=b.lightProbeGrid;O.probesSH.value=e.texture,O.probesMin.value.copy(e.boundingBox.min),O.probesMax.value.copy(e.boundingBox.max),O.probesResolution.value.copy(e.resolution)}ag.upload(M,rr(b),O,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ag.upload(M,rr(b),O,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(M,`center`,i.center),D.setValue(M,`modelViewMatrix`,i.modelViewMatrix),D.setValue(M,`normalMatrix`,i.normalMatrix),D.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,C),fn.bind(n,C)}}return C}(e,t,n,r,i);N.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;dn.setup(i,r,s,n,l);let g,_=cn;if(l!==null&&(g=bt.get(l),(_=ln).setIndex(g)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*dt()),_.setMode(M.LINES)):_.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*dt()),i.isLineSegments?_.setMode(M.LINES):i.isLineLoop?_.setMode(M.LINE_LOOP):_.setMode(M.LINE_STRIP)}else i.isPoints?_.setMode(M.POINTS):i.isSprite&&_.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?bt.get(l).bytesPerElement:1,o=gt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=nn.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),at=this.localClippingEnabled,(it=rn.init(this.clippingPlanes,at))===!0&&rn.setGlobalState(this.clippingPlanes,t),ce!==null&&an.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=gt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new hf;function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)A.pushLightProbeGrid(e);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(rt)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=St.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ct.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(rt))){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ct.z,s,t)}}else a.visible&&O.push(e,i,a,n,ct.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),it===!0&&rn.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function En(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ut&&on.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),it===!0&&rn.setGlobalState(j.clippingPlanes,r),er(e,n,r),vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}function er(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function nr(e,t,n){t.isScene!==!0&&(t=lt);let r=gt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=Ct.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rn.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=A.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ag.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=gt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=gt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}Cn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){yn=e,I.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},I.addEventListener(`sessionstart`,bn),I.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=I.enabled===!0&&I.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(I.cameraAutoUpdate===!0&&I.updateCamera(t),t=I.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=nn.get(e,ae.length),A.init(t),A.state.textureUnits=vt.getTextureUnits(),ae.push(A),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),rt.setFromProjectionMatrix(ot,wt,t.reversedDepth),at=this.localClippingEnabled,it=rn.init(this.clippingPlanes,at),O=tn.get(e,ie.length),O.init(),ie.push(O),I.enabled===!0&&I.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,j.sortObjects)}wn(e,t,0,j.sortObjects),O.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&O.sort(Te,Ee),(ut=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1)&&on.addToRenderList(O,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),it===!0&&rn.beginShadows();let i=A.state.shadowsArray;if(an.render(i,e,t),it===!0&&rn.endShadows(),(r&&oe.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)En(n,r,e,i[t]);ut&&on.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(O,e,n,n.viewport)}}else r.length>0&&En(n,r,e,t),ut&&on.render(e),Tn(O,e,t)}me!==null&&pe===0&&(vt.updateMultisampleRenderTarget(me),vt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),dn.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],vt.setTextureUnits(A.state.textureUnits),it===!0&&rn.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),O=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=gt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),gt.get(e.texture).__webglTexture=t,gt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=gt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=gt.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,gt.get(e.texture).__webglTexture,gt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&gt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=gt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?gt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).floor(),ve.copy(tt).multiplyScalar(we).floor(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=gt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=gt.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=gt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{let e=me===null?null:gt.get(me).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=or(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,un.convert(l),un.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=me===null?null:gt.get(me).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=gt.get(e),r=gt.get(t),h=gt.get(n.__renderTarget),g=gt.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,gt.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,gt.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,o,s,f,p,o,s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||gt.has(e)){let n=gt.get(e),r=gt.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,o,s,f,p,o,s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){gt.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},f1;{let e=f1||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var p1=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},m1=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,h1=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?m1(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new p1(`"${e}" plugin is not implemented on ${c}`,f1.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new p1(`"${e}.${t}()" is not implemented on ${c}`,f1.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=p1,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},g1=(e=>e.Capacitor=h1(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),_1=g1.registerPlugin,v1=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new g1.Exception(e,f1.Unimplemented)}unavailable(e=`not available`){return new g1.Exception(e,f1.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},y1=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),b1=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),x1=class extends v1{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=b1(n).trim(),r=b1(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=y1(e.key),n=y1(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};_1(`CapacitorCookies`,{web:()=>new x1});var S1=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),C1=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},w1=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,T1=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=C1(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},E1=class extends v1{async request(e){let t=T1(e,e.webFetchExtra),n=w1(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await S1(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};_1(`CapacitorHttp`,{web:()=>new E1});var e0;{let e=e0||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var t0;{let e=t0||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var n0=class extends v1{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};_1(`SystemBars`,{web:()=>new n0});var r0=`modulepreload`,i0={},a0={},o0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},s0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return o0(i0,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?a0[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:r0,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete a0[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(a0[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},c0=_1(`App`,{web:()=>((e,t,n)=>s0(e,t,n).then(e=>e?.()))(()=>import(`./web-CfbrB8n-.js`).then(e=>()=>new e.AppWeb),[],import.meta.url)}),B=(e,t=0,n=1)=>e<t?t:e>n?n:e,V=(e,t,n)=>e+(t-e)*n,H=(e,t,n)=>{let r=B((n-e)/(t-e));return r*r*(3-2*r)},U=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),l0=e=>((e=(e+Math.PI)%(Math.PI*2))<0?e+Math.PI*2:e)-Math.PI;function u0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var d0=new Uint8Array(512);{let e=u0(5),t=[...Array(256).keys()];for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)d0[e]=t[e&255]}function f0(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t)=>d0[d0[n+e&255]+(r+t&255)]/127.5-1;return(c(0,0)*(1-o)+c(1,0)*o)*(1-s)+(c(0,1)*(1-o)+c(1,1)*o)*s}function p0(e,t,n=4){let r=.5,i=0;for(let a=0;a<n;a++)i+=r*f0(e,t),e=e*2.03+17.1,t=t*2.03+9.7,r*=.5;return i}function m0(e){for(;;){let t=e.next();if(t.done)return t.value}}var h0=()=>new Promise(e=>{let t=!1,n=()=>{t||(t=!0,clearTimeout(r),e())},r=setTimeout(n,120);requestAnimationFrame(n)}),g0={ms:0,over8:0,n:0};async function _0(e,t){for(;;){let n=performance.now(),r=t();do{let t=performance.now(),n=e.next(),r=performance.now()-t;if(g0.n++,g0.ms=Math.max(g0.ms,r),r>8&&g0.over8++,n.done)return n.value}while(performance.now()-n<r);r>12?await new Promise(e=>setTimeout(e,0)):await h0()}}var v0=[`soar`,`hunt`,`storm`,`home`,`chase`,`dusk`],y0=48e3,b0=class{ctx=null;music=.7;sfx=1;out;sBus;mBus;aBus;rev;wh;pk;L={};tracks={};cur=null;next={gull:4,chirp:2,kak:0,thunder:6};get on(){return!!this.ctx&&this.ctx.state===`running`}start(){if(this.cx){this.cx.resume();return}let e=this.cx=new(window.AudioContext||window.webkitAudioContext);e.resume();let t=performance.now();_0(this.assemble(e),()=>4).then(()=>{this.volume(this.music,this.sfx),this.want&&this.play(this.want),this.late&&performance.now()-t<300&&this.tick(),v0.forEach((e,t)=>setTimeout(()=>this.track(e),1500+t*700))})}cx=null;want=null;late=!1;track(e){if(this.tracks[e])return this.tracks[e];let t=this.ctx,n=new Audio(`./audio/${e}.m4a`);n.loop=!0,n.preload=e===`soar`||e===`home`?`auto`:`metadata`;let r=t.createGain();return r.gain.value=0,t.createMediaElementSource(n).connect(r).connect(this.mBus),this.tracks[e]={el:n,g:r}}raw=[];job;prep(){return this.job??=this.grind()}*grind(){let e=y0,t=new Float32Array(e*3),n=new Float32Array(e*6),r=[0,1].map(()=>new Float32Array(Math.floor(e*1.5)));for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1,e%6e3==0&&(yield);let i=0,a=0,o=0;for(let e=0;e<n.length;e++){let t=Math.random()*2-1;i=.997*i+t*.03,a=.97*a+t*.06,o=.8*o+t*.12,n[e]=(i*2.2+a+o+t*.04)*.9,e%6e3==0&&(yield)}for(let e=0;e<4e3;e++){let t=e/4e3;n[e]=n[e]*t+n[n.length-4e3+e]*(1-t)}for(let t of r)for(let n=0;n<t.length;n++){let r=n/e;t[n]=(Math.random()*2-1)*Math.exp(-r*2.6)*.5,n%6e3==0&&(yield)}this.raw=[t,n,...r]}build(e){m0(this.assemble(e))}*assemble(e){yield*this.prep(),yield;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5;let n=e.createDynamicsCompressor();n.threshold.value=-5,n.knee.value=0,n.ratio.value=20,n.attack.value=.001,n.release.value=.08;let r=e.createGain();r.gain.value=.8,t.connect(n).connect(r).connect(e.destination),this.out=e.createGain(),this.out.connect(t);let i=t=>{let n=e.createGain();return n.gain.value=t,n.connect(this.out),n};this.sBus=i(this.sfx*1.7),this.aBus=i(this.sfx*.42),this.mBus=i(this.music*.8);let a=(t,...n)=>{let r=e.createBuffer(n.length,n[0].length,t);return n.forEach((e,t)=>r.getChannelData(t).set(e)),r};this.wh=a(y0,this.raw[0]),yield,this.pk=a(y0,this.raw[1]),yield,this.rev=e.createConvolver(),this.rev.buffer=a(e.sampleRate,this.raw[2],this.raw[3]),yield;let o=e.createGain();o.gain.value=.28,this.rev.connect(o).connect(this.out);let s=(t,n,r,i,a=1)=>{let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.playbackRate.value=a;let s=e.createBiquadFilter();s.type=n,s.frequency.value=r,s.Q.value=i;let c=e.createGain();return c.gain.value=0,o.connect(s).connect(c).connect(this.aBus),o.start(0,Math.random()*2),{g:c,f:s}};this.L.wind=s(this.pk,`bandpass`,420,.55),this.L.body=s(this.pk,`lowpass`,220,.3,.7),yield,this.L.hiss=s(this.wh,`highpass`,3200,.4),this.L.whistle=s(this.wh,`bandpass`,1500,9),yield,this.L.sea=s(this.pk,`lowpass`,620,.3,.8),this.L.rain=s(this.wh,`highpass`,1700,.2,.8),yield,this.L.leaf=s(this.wh,`bandpass`,4200,.5);let c=s(this.pk,`bandpass`,700,.8),l=e.createGain();l.gain.value=0;let u=e.createOscillator();u.type=`sawtooth`,u.frequency.value=31,u.connect(l).connect(c.g.gain),u.start(),this.L.flut={g:l,f:c.f,o:u},this.ctx=e}volume(e,t){if(this.music=e,this.sfx=t,!this.ctx)return;let n=this.ctx.currentTime;this.mBus.gain.setTargetAtTime(e*.8,n,.1),this.sBus.gain.setTargetAtTime(t*1.7,n,.1),this.aBus.gain.setTargetAtTime(t*.42,n,.1)}suspend(){this.cx?.suspend?.();for(let e in this.tracks)this.tracks[e].el.pause()}resume(){this.cx?.resume?.(),this.cur&&this.tracks[this.cur]?.el.play().catch(()=>{})}play(e,t=1.8){if(!this.ctx){this.want=e;return}if(e===this.cur)return;let n=this.ctx.currentTime,r=this.cur&&this.tracks[this.cur],i=e&&this.track(e);if(r){r.g.gain.cancelScheduledValues(n),r.g.gain.setTargetAtTime(0,n,t/3);let e=r.el;setTimeout(()=>{this.tracks[this.cur]?.el!==e&&e.pause()},t*1600)}i&&(i.el.play().catch(()=>{}),i.g.gain.cancelScheduledValues(n),i.g.gain.setTargetAtTime(1,n,t/2.5)),this.cur=e}frame(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime,i=(e,t,n,i=.09)=>{let a=this.L[e];a.g.gain.setTargetAtTime(t,r,i),n&&a.f&&a.f.frequency.setTargetAtTime(n,r,i)},a=B(e.v/90),o=B(e.tuck),s=e.quiet?.35:1,c=1-e.slow*.55,l=1+.25*Math.sin(r*.9)*Math.sin(r*.37+1);i(`wind`,(.1+.95*a**1.15)*(1+.45*o)*l*s*c,(320+1500*a+420*o)*(1-e.slow*.5)),i(`body`,(.12*e.storm+.9*a*a+B((e.load-2)/7)*.55)*s,120+260*a),i(`hiss`,(B((e.v-28)/60)**1.5*.16+o*B((e.v-18)/40)*.07)*c,3600-1500*a),i(`whistle`,(B((e.v-38)/50)**1.6*.2+o*B((e.v-26)/40)*.06)*c,900+1500*a),i(`flut`,(B((e.v-32)/50)*.22+B((e.load-3)/6)*.22)*c),this.L.flut.o.frequency.setTargetAtTime((22+24*a)*(1-e.slow*.6),r,.1),i(`sea`,e.coast*B(1-e.seaAlt/260)**1.6*(.42+.16*Math.sin(r*.55))*(1+e.storm*.7),380+500*B(1-e.seaAlt/80),.4),i(`rain`,e.storm*.13,1700,.5),i(`leaf`,e.leaves*.3,4200,.04);let u=this.next;for(let e in u)u[e]-=t;u.gull<0&&(u.gull=5+Math.random()*9,e.coast>.3&&e.storm<.5&&this.gull(.05+.08*B(1-e.seaAlt/300))),u.chirp<0&&(u.chirp=1.2+Math.random()*3,e.forest>.3&&e.storm<.4&&this.chirp(.035*e.forest)),u.thunder<0&&(u.thunder=0)}noise(e,t,n,r,i,a=.7,o=0,s=.004,c=.15){let l=this.ctx,u=l.currentTime+o,d=l.createBufferSource();d.buffer=this.wh;let f=l.createBiquadFilter();f.type=n,f.Q.value=a,f.frequency.setValueAtTime(r,u),f.frequency.exponentialRampToValueAtTime(Math.max(i,20),u+e);let p=l.createGain();if(p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(t,u+s),p.gain.exponentialRampToValueAtTime(4e-4,u+e),d.connect(f).connect(p),p.connect(this.sBus),c){let e=l.createGain();e.gain.value=c,p.connect(e).connect(this.rev)}d.start(u,Math.random()*2),d.stop(u+e+.05)}tone(e,t,n,r=`sine`,i=0,a={}){let o=this.ctx,s=o.currentTime+i,c=o.createOscillator(),l=o.createGain();if(c.type=r,e.forEach((n,r)=>r?c.frequency.exponentialRampToValueAtTime(n,s+t*r/(e.length-1)):c.frequency.setValueAtTime(n,s)),a.vib){let n=o.createOscillator(),r=o.createGain();n.frequency.value=a.vib,r.gain.value=e[0]*.03,n.connect(r).connect(c.frequency),n.start(s),n.stop(s+t)}l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(n,s+(a.a??.008)),l.gain.exponentialRampToValueAtTime(4e-4,s+t);let u=c;if(a.lp){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a.lp,u=u.connect(e)}u.connect(l),l.connect(this.sBus);let d=o.createGain();d.gain.value=a.wet??.3,l.connect(d).connect(this.rev),c.start(s),c.stop(s+t+.05)}flap(e=1){this.ctx&&(this.noise(.2,.34*e,`lowpass`,900,160,.5,0,.03,0),this.noise(.08,.05*e,`highpass`,2200,1600,.4,.02,.01,0))}tuck(){this.ctx&&this.noise(.45,.24,`bandpass`,500,2400,.8,0,.12,.1)}open(){this.ctx&&(this.noise(.32,.55,`lowpass`,1500,130,.6,0,.015,.15),this.noise(.12,.12,`bandpass`,2600,1200,.7,0,.004,0))}hit(){this.ctx&&(this.tone([150,42],.42,.95,`sine`,0,{wet:.25}),this.noise(.1,.9,`lowpass`,3800,500,.6,0,.001,.35),this.noise(.6,.2,`highpass`,1800,900,.3,.03,.02,.3))}thud(e=.6){this.ctx&&(this.tone([110,45],.25,.7*e),this.noise(.16,.4*e,`lowpass`,1200,200))}splash(){this.ctx&&(this.noise(.9,.55,`bandpass`,1800,500,.5,0,.01,.3),this.noise(.3,.3,`lowpass`,700,200))}rustle(){this.ctx&&this.noise(.5,.35,`bandpass`,3600,2200,.5,0,.05)}grab(){this.ctx&&(this.thud(.5),this.noise(.25,.25,`bandpass`,1400,700,.8,.02))}lock(){this.ctx&&(this.tone([880,880],.5,.1,`triangle`,0,{wet:.6}),this.tone([1318,1318],.7,.08,`triangle`,.09,{wet:.7}))}tick(){this.ctx?this.tone([1050,990],.07,.05,`triangle`,0,{wet:.2}):this.late=!0}slowmo(){this.ctx&&(this.tone([220,48],1.1,.5,`sine`,0,{a:.02,wet:.5}),this.noise(1,.22,`bandpass`,2600,240,1.2,0,.02,.4),this.tone([62,44],.16,.7,`sine`,.28),this.tone([60,42],.16,.55,`sine`,.46))}step(){this.ctx&&[587,880].forEach((e,t)=>this.tone([e,e],1.4,.07,`triangle`,t*.11,{wet:.9}))}win(){this.ctx&&[294,440,587,740,880].forEach((e,t)=>{this.tone([e,e],2.8,.08,`triangle`,t*.13,{wet:1,a:.02}),this.tone([e/2,e/2],2.8,.05,`sine`,t*.13,{wet:.6,a:.1})})}lose(){this.ctx&&[392,349,262].forEach((e,t)=>this.tone([e,e*.985],2,.09,`triangle`,t*.28,{wet:.9,a:.03}))}kak(e=6,t=.13){if(this.ctx)for(let n=0;n<e;n++){let e=n*.155,r=1+Math.random()*.04;this.tone([1500*r,2250*r,1650*r],.11,t,`sawtooth`,e,{lp:5200,wet:.5,a:.012}),this.noise(.09,t*.7,`bandpass`,2600,2e3,3,e,.01,.3)}}beg(e=.1){if(!this.ctx)return;let t=3+(Math.random()*3|0),n=2700+Math.random()*700;for(let r=0;r<t;r++)this.tone([n,n*1.28,n*.92],.13,e,`sawtooth`,r*.19+Math.random()*.03,{lp:6500,wet:.25,a:.02})}caw(e=.22){if(!this.ctx)return;let t=1+(Math.random()*3|0);for(let n=0;n<t;n++)this.tone([540,620,430],.24,e,`sawtooth`,n*.32,{lp:2600,wet:.4,a:.02,vib:70}),this.noise(.22,e*.8,`bandpass`,1500,1100,1.6,n*.32,.02,.3)}eagle(e=.15){if(this.ctx)for(let t=0;t<4;t++)this.tone([2300-t*60,2650-t*90,1750],.26,e*(1-t*.15),`triangle`,t*.27,{wet:.9,a:.03,vib:24})}quack(e=.2){if(!this.ctx)return;let t=2+(Math.random()*3|0);for(let n=0;n<t;n++)this.tone([330,400,270],.17,e,`sawtooth`,n*.21,{lp:1900,wet:.5,a:.012}),this.noise(.12,e*.5,`bandpass`,1250,950,5,n*.21,.01,.3)}scape(e=.16){this.ctx&&(this.tone([1900,2500,1500],.13,e,`sawtooth`,0,{lp:5200,wet:.5,a:.01,vib:90}),this.noise(.12,e,`bandpass`,3e3,2300,4,0,.008,.3))}whoosh(e=.6){this.ctx&&(this.noise(1.3,e,`bandpass`,480,1500,.6,0,.35,.4),this.noise(1.1,e*.5,`highpass`,2600,4200,.4,.1,.4,.3),this.next.chirp=.1)}murmur(e=.1){if(this.ctx)for(let t=0;t<5;t++){let t=2400+Math.random()*2600;this.tone([t,t*(.8+Math.random()*.6),t*.9],.08+Math.random()*.1,e*(.4+Math.random()*.6),`triangle`,Math.random()*.5,{wet:.9,vib:30})}}spark(e=1){if(this.ctx){let t=[587,659,784,880,988][Math.min(e,5)-1];this.tone([t,t],.7,.1,`triangle`,0,{wet:.8}),this.tone([t*1.5,t*1.5],.9,.06,`triangle`,.07,{wet:.9})}}boom(){this.ctx&&(this.tone([70,34],.9,.8,`sine`,0,{a:.03}),this.noise(.8,.4,`lowpass`,900,90,.5,0,.02,.3))}gull(e=.1){if(!this.ctx)return;let t=2+(Math.random()*4|0),n=900+Math.random()*200;for(let r=0;r<t;r++)this.tone([n,n*1.55,n*1.1],.3-r*.02,e,`sawtooth`,r*.34,{lp:2800,wet:1,a:.04,vib:9})}chirp(e=.06){if(!this.ctx)return;let t=3200+Math.random()*1800,n=2+(Math.random()*5|0);for(let r=0;r<n;r++)this.tone([t*(1+Math.random()*.2),t*(.8+Math.random()*.5)],.07+Math.random()*.06,e,`sine`,r*(.09+Math.random()*.05),{wet:1})}clatter(e=.2){if(this.ctx)for(let t=0;t<9;t++)this.noise(.035,e*(1-t*.08),`bandpass`,1900,1200,1.2,t*.055,.002,.2)}thunder(e=.6){if(!this.ctx)return;let t=(1-e)*1.6;this.noise(3.6,.85*e,`lowpass`,420,50,.4,t,.05,.6),this.noise(.5,.55*e,`lowpass`,2600,300,.4,t,.004,.5),this.noise(2.4,.4,`lowpass`,160,40,.4,t+.6,.3,.5)}},x0=class{stick;knob;tuckB;brakeB;x=0;y=0;tuck=!1;brake=!1;invert=!1;touched=0;sx=0;sy=0;id=-1;ox=0;oy=0;keys=new Set;kx=0;ky=0;held={tuck:new Set,brake:new Set};onKey=()=>!1;live=new Map;on=!1;constructor(e,t,n,r,i){this.stick=t,this.knob=n,this.tuckB=r,this.brakeB=i;let a=(e,t)=>document.addEventListener(e,t,{capture:!0,passive:!0});a(`pointerdown`,t=>{let n=t.target,a=n?e.contains(n)?`pad`:r.contains(n)?`tuck`:i.contains(n)?`brake`:n.closest(`button, input`)?`btn`:`free`:`free`;this.live.set(t.pointerId,{x:t.clientX,y:t.clientY,own:a,t:t.pointerType===`touch`})}),a(`pointermove`,e=>{let t=this.live.get(e.pointerId);t&&(t.x=e.clientX,t.y=e.clientY),e.pointerId===this.id&&this.move(e.clientX,e.clientY)});let o=e=>{this.live.delete(e),e===this.id&&this.drop(),this.let(e)};a(`pointerup`,e=>o(e.pointerId)),a(`pointercancel`,e=>o(e.pointerId)),e.addEventListener(`pointerdown`,t=>{if(!(!this.on||this.id>=0)){try{e.setPointerCapture(t.pointerId)}catch{}this.grab(t.pointerId,t.clientX,t.clientY),t.preventDefault()}});for(let[e,t]of[[`tuck`,r],[`brake`,i]])t.addEventListener(`pointerdown`,n=>{if(this.on){this.held[e].add(n.pointerId),t.classList.add(`on`);try{t.setPointerCapture(n.pointerId)}catch{}n.preventDefault()}});let s=e=>{let t=[...this.live].filter(([,t])=>t.t&&![...e.touches].some(e=>Math.hypot(e.clientX-t.x,e.clientY-t.y)<40)).map(([e])=>e);setTimeout(()=>{for(let e of t)this.live.has(e)&&o(e)},30)};addEventListener(`touchend`,s,!0),addEventListener(`touchcancel`,s,!0),addEventListener(`keydown`,e=>{e.repeat?e.code===`Space`&&e.preventDefault():this.onKey(e.code)?e.preventDefault():(this.keys.add(e.code),(e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.live.clear(),this.release()})}get enabled(){return this.on}set enabled(e){let t=this.on;if(this.on=e,e&&!t)for(let[e,t]of this.live)t.own===`tuck`||t.own===`brake`?(this.held[t.own].add(e),(t.own===`tuck`?this.tuckB:this.brakeB).classList.add(`on`)):this.id<0&&(t.own===`pad`||t.own===`free`&&t.x<innerWidth*.5)&&(this.grab(e,t.x,t.y),t.o&&([this.ox,this.oy]=t.o,this.place(),this.move(t.x,t.y)))}let(e){for(let t of[`tuck`,`brake`])this.held[t].delete(e)&&(t===`tuck`?this.tuckB:this.brakeB).classList.toggle(`on`,this.held[t].size>0)}grab(e,t,n){let r=this.R,i=innerWidth,a=innerHeight;this.id=e,this.ox=B(t,r+14,i*.55),this.oy=B(n,r+20,a-r-14),this.place(),this.stick.classList.add(`on`),this.move(t,n)}get R(){return Math.min(64,innerHeight*.17)}place(){this.stick.style.transform=`translate(${this.ox}px,${this.oy}px)`,this.stick.style.setProperty(`--r`,this.R+`px`)}move(e,t){let n=this.R,r=e-this.ox,i=t-this.oy,a=Math.hypot(r,i);if(a>n*1.35){let o=(a-n*1.35)/a;this.ox+=r*o,this.oy+=i*o,this.place(),r=e-this.ox,i=t-this.oy}let o=Math.hypot(r,i),s=Math.min(1,o/n);o>0&&(r/=o,i/=o),this.knob.style.transform=`translate(${r*s*n}px,${i*s*n}px)`;let c=s<.08?0:((s-.08)/.92)**1.25;this.sx=r*c,this.sy=-i*c,this.touched=Math.max(this.touched,s)}drop(){this.id=-1,this.sx=this.sy=0,this.stick.classList.remove(`on`),this.knob.style.transform=``}release(){let e=this.live.get(this.id);e&&(e.o=[this.ox,this.oy]),this.keys.clear(),this.held.tuck.clear(),this.held.brake.clear(),this.id=-1,this.sx=this.sy=this.kx=this.ky=0,this.stick.classList.remove(`on`),this.knob.style.transform=``,document.querySelectorAll(`.act.on`).forEach(e=>e.classList.remove(`on`))}update(e){let t=(e,t)=>this.keys.has(e)||this.keys.has(t)?1:0;this.kx=U(this.kx,t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),7,e),this.ky=U(this.ky,t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`),7,e);let n=B(this.sy+this.ky,-1,1);this.x=B(this.sx+this.kx,-1,1),this.y=this.invert?-n:n,this.tuck=this.held.tuck.size>0||this.keys.has(`Space`),this.brake=this.held.brake.size>0||this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)}},S0=(e,t=``)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${t}>${e}</svg>`,C0={tuck:S0(`<path d="M12 21.2c-.7-1-1.2-2-1.4-3.2C8.300 14.500 7.600 9.600 8.700 6.200 9.200 4.600 10.500 3.200 12 2.600c1.500.6 2.800 2 3.300 3.600 1.100 3.400.4 8.300-1.900 11.800-.2 1.200-.7 2.200-1.400 3.200Z" fill="currentColor" fill-opacity=".22"/><path d="M12 6.500v7.500M9.900 7.600c-.3 2.700.2 5.200 1.300 7.300M14.100 7.600c.3 2.700-.2 5.200-1.300 7.300"/><path d="M5.200 7.500v5M18.800 7.500v5M3.200 10v2.600M20.800 10v2.600" stroke-opacity=".55"/>`),brake:S0(`<path d="M12 8.200c1.200 0 1.900.9 1.900 2.100 0 .5-.1.900-.3 1.300C16.800 9.800 19.600 8 22 4.300c.2 5-2.300 9-6.600 10.700l-1.300.500 2.200 5c-1.300.9-2.700 1.300-4.300 1.300s-3-.4-4.300-1.300l2.200-5-1.300-.5C4.300 13.300 1.800 9.300 2 4.300 4.400 8 7.200 9.800 10.400 11.600c-.2-.4-.3-.8-.3-1.300 0-1.200.7-2.100 1.900-2.100Z" fill="currentColor" fill-opacity=".20"/><path d="M10.800 16.500 10.300 21M13.200 16.500l.5 4.500M12 16.800v4.600" stroke-opacity=".7"/>`),pause:S0(`<path d="M8.500 5.500v13M15.500 5.500v13" stroke-width="2.4"/>`),play:S0(`<path d="M8 5.200v13.600L19 12 8 5.200Z" fill="currentColor"/>`),retry:S0(`<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400"/><path d="M4.300 3.800v3.700H8"/>`),home:S0(`<path d="M3.500 14.500c2.200 3.700 5 5 8.500 5s6.300-1.300 8.500-5"/><path d="M4.500 13.500c3 1.500 12 1.500 15 0M5.500 16.200l3-2M18.500 16.200l-3-2M9.500 18.800l2-4M14.500 18.800l-2-4"/><path d="M9.200 12.200c-.7-2.700.8-4.600 2.800-4.600s3.500 1.900 2.800 4.600" fill="currentColor" fill-opacity=".25"/>`),gear:S0(`<path d="M5 7h9M18 7h1M5 12h2M11 12h8M5 17h7M16 17h3"/><circle cx="16" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="14" cy="17" r="2"/>`),map:S0(`<path d="M3.500 6.200 9 4l6 2.200L20.500 4v13.800L15 20l-6-2.200L3.500 20V6.200Z"/><path d="M9 4v13.800M15 6.200V20"/>`),plus:S0(`<path d="M12 5v14M5 12h14" stroke-width="2"/>`),minus:S0(`<path d="M5 12h14" stroke-width="2"/>`),here:S0(`<circle cx="12" cy="12" r="5.500"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/>`),steer:S0(`<path d="M7.500 8l-4 4 4 4M16.500 8l4 4-4 4M4 12h16"/>`),up:S0(`<path d="M12 20V5M6 11l6-6 6 6" stroke-width="2"/>`),alt:S0(`<path d="M4 20.500h16M12 17V5M8 9l4-4 4 4"/>`),clock:S0(`<circle cx="12" cy="12" r="8.200"/><path d="M12 7.300V12l3.200 2.200"/>`),tree:S0(`<path d="M12 2.800 7.600 9h2.200L6 15.200h12L14.200 9h2.200L12 2.800ZM12 15.200v5.600"/>`),wave:S0(`<path d="M2.500 9.500c2.100-2.200 4.200-2.200 6.300 0s4.300 2.200 6.400 0 4.200-2.200 6.300 0M2.500 15.500c2.100-2.200 4.200-2.200 6.300 0s4.300 2.200 6.400 0 4.200-2.200 6.300 0"/>`),low:S0(`<path d="M3.500 3.800C5 12 8.200 15.800 12.200 15.800c3.700 0 6-3 7.700-7.800M16.300 9.500l3.900-1.900 1.500 4M3 20.500h18"/>`),aim:S0(`<path d="M4.500 8.500v-4h4M15.500 4.500h4v4M19.500 15.500v4h-4M8.500 19.500h-4v-4"/><circle cx="12" cy="12" r="2.400"/>`),crow:S0(`<path d="M2.500 9c2.500-2 5-1.600 6.800.6L12 8.200l2.700 1.400C16.500 7.400 19 7 21.500 9c-3 .2-4.600 1.700-5.800 4.200L12 18.500l-3.700-5.300C7.100 10.700 5.500 9.200 2.500 9Z"/>`),music:S0(`<path d="M9 17.500V6.200l10-2.200v11.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>`),sound:S0(`<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500H4ZM15.500 9c1.600 1.800 1.600 4.200 0 6M18.200 6.500c3 3.300 3 7.700 0 11"/>`),sun:S0(`<circle cx="12" cy="12" r="4.200"/><path d="M12 2.800v2.700M12 18.500v2.700M2.800 12h2.700M18.500 12h2.700M5.500 5.500l1.900 1.900M16.600 16.600l1.900 1.900M18.500 5.500l-1.900 1.900M7.400 16.600l-1.900 1.900"/>`),mist:S0(`<path d="M4 7.500h13M7 12h13M4 16.500h11"/>`),storm:S0(`<path d="M7 14.500a4 4 0 0 1 .3-8 5.300 5.300 0 0 1 10-.2A4.200 4.200 0 0 1 17.500 14.500M12.800 11.500l-2.600 4.300h3.600l-2.300 4.700"/>`),snow:S0(`<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.800 4.500 12 6.700l2.200-2.200M9.800 19.500l2.200-2.200 2.200 2.200"/>`),phone:S0(`<rect x="7.500" y="3" width="9" height="18" rx="1.800"/><path d="M11 18.500h2"/>`),wLong:S0(`<path d="M12 4.6C13 4.6 13.5 5.4 13.6 6.6C15.4 5.9 17.4 6 18.8 7C20.9 8.4 22.6 10.6 23.5 13.6C20.8 11.4 17.4 10.6 13.8 11L13.3 14.4L13.6 19.4C13.1 19.8 12.5 19.9 12 19.9C11.5 19.9 10.9 19.8 10.4 19.4L10.7 14.4L10.2 11C6.6 10.6 3.2 11.4 0.5 13.6C1.4 10.6 3.1 8.4 5.2 7C6.6 6 8.6 5.9 10.4 6.6C10.5 5.4 11 4.6 12 4.6Z" fill="currentColor" stroke-width=".4"/>`),wSharp:S0(`<path d="M12 2.6C13.1 2.6 13.7 3.6 13.8 5.2C15.6 4.9 17.5 5.6 18.6 7.4C20.6 10.4 21.6 14 21.8 18.4C19.6 14.6 17.2 12.4 14 12L13.5 15.6L14 21C13.4 21.5 12.6 21.6 12 21.6C11.4 21.6 10.6 21.5 10 21L10.5 15.6L10 12C6.8 12.4 4.4 14.6 2.2 18.4C2.4 14 3.4 10.4 5.4 7.4C6.5 5.6 8.4 4.9 10.2 5.2C10.3 3.6 10.9 2.6 12 2.6Z" fill="currentColor" stroke-width=".4"/>`),wBroad:S0(`<path d="M12 2.8C13.2 2.8 13.8 3.7 13.9 5.1C15.8 4.5 18.2 4.9 19.8 6.2C21.6 7.8 22.2 10.4 21.8 13.4C20.2 12.8 16.8 12.8 14.2 13.4L13.7 15.6L17.2 20.6C15.8 21.7 13.8 22 12 22C10.2 22 8.2 21.7 6.8 20.6L10.3 15.6L9.8 13.4C7.2 12.8 3.8 12.8 2.2 13.4C1.8 10.4 2.4 7.8 4.2 6.2C5.8 4.9 8.2 4.5 10.1 5.1C10.2 3.7 10.8 2.8 12 2.8Z" fill="currentColor" stroke-width=".4"/>`),close:S0(`<path d="M6 6l12 12M18 6 6 18"/>`),lock:S0(`<rect x="6.500" y="11" width="11" height="8" rx="1.500"/><path d="M9 11V8.500a3 3 0 0 1 6 0V11"/>`),wing:S0(`<path d="M2.500 16.500C6 9.500 12 5.500 21.500 5c-1 2.500-2.700 4-5 4.800M16.500 9.800c-.7 2-2.200 3.300-4.500 4M12 13.800c-1.500 1.800-4.500 2.800-9.500 2.700"/>`),thermal:S0(`<path d="M12 21c-4.500-1-5-3.700-1.500-4.600 4.200-1.100 6.700-2 5.700-3.900-.9-1.700-6-1.100-6.900-3-.7-1.600 2.900-2 2.900-4.500"/><path d="M9.800 6.300 12.200 3l2.600 3.200"/>`),nest:S0(`<path d="M4 13.500c2 3.800 4.700 5 8 5s6-1.200 8-5c-3.500 1.600-12.500 1.600-16 0Z" fill="currentColor" fill-opacity=".25"/><path d="M7 16.500l3.500-2M17 16.500l-3.500-2"/><path d="M9.500 12.700c-.6-3 .9-4.700 2.500-4.700s3.100 1.700 2.500 4.700"/>`),prey:S0(`<path d="M2.5 9.2C5 8.2 7.6 8.8 9.6 10.6L10.6 11.4C10.3 8.2 11.6 4.8 14.6 2.8C15.8 5.8 15.8 8.8 14.6 11.6C16.4 11.6 17.8 12 18.8 13C19.9 13 20.8 13.4 21.6 14.2L19.6 15C18.2 17.6 15.2 18.8 11.8 18.2L8.2 21.4L8.4 17.2C5.6 15.4 3.6 12.8 2.5 9.2Z" fill="currentColor" stroke-width=".4"/>`),flock:S0(`<path d="M3 9.500c2-1.700 3.700-1.500 5 .5 1.300-2 3-2.200 5-.5M11 16c2-1.700 3.700-1.500 5 .5 1.300-2 3-2.200 5-.5"/>`),eagle:S0(`<path d="M7 3.500c-1.500 4.500-1 9 1.500 13M12 3c-.7 5-.4 9.500 1 14M17 3.500c.7 4.500.3 9-1.500 13.500"/><path d="M8.500 16.500l1.200 3.300M13 17l.2 3.700M15.500 17l-1 3.200"/>`),mate:S0(`<path d="M2.500 10.500c3-3 5.500-3 7.500-.6 1.200-2.900 3.400-4 6.500-3.400M10 9.900c.4 1.500.1 2.700-.9 3.700"/><path d="M8 18.500c3-3 5.500-3 7.500-.6 1.200-2.900 3.200-4 6-3.400M15.500 17.900c.3 1.200 0 2.200-.8 3"/>`),swarm:S0(`<path d="M4 8c.9-.8 1.700-.8 2.300.2C7 7.200 7.800 7.200 8.600 8M10.500 5c.9-.8 1.700-.8 2.300.2.700-1 1.500-1 2.300-.2M15.500 9c.9-.8 1.700-.8 2.300.2.700-1 1.500-1 2.300-.2M8.500 12.500c.9-.8 1.700-.8 2.300.2.700-1 1.500-1 2.300-.2M3.500 16c.9-.8 1.700-.8 2.300.2.700-1 1.500-1 2.300-.2M13.500 16.500c.9-.8 1.700-.8 2.300.2.700-1 1.500-1 2.300-.2M9 20c.9-.8 1.700-.8 2.300.2.700-1 1.500-1 2.300-.2"/>`),sprint:S0(`<path transform="translate(2.6 4.6) scale(.78)" d="M12 2.6C13.1 2.6 13.7 3.6 13.8 5.2C15.6 4.9 17.5 5.6 18.6 7.4C20.6 10.4 21.6 14 21.8 18.4C19.6 14.6 17.2 12.4 14 12L13.5 15.6L14 21C13.4 21.5 12.6 21.6 12 21.6C11.4 21.6 10.6 21.5 10 21L10.5 15.6L10 12C6.8 12.4 4.4 14.6 2.2 18.4C2.4 14 3.4 10.4 5.4 7.4C6.5 5.6 8.4 4.9 10.2 5.2C10.3 3.6 10.9 2.6 12 2.6Z" fill="currentColor" stroke-width=".4"/><path d="M4.500 3.500v4.200M19.500 3.500v4.200M8 1.800v3.400M16 1.800v3.400" stroke-opacity=".75"/>`),drop:S0(`<path d="M7 3.500c-.6 2.600-.2 4.800 1.300 6.600M17 3.500c.6 2.600.2 4.800-1.300 6.600M12 3v4.500"/><path d="M12 11v7.500M8.800 15.500 12 18.800l3.200-3.300"/><path d="M7 21.200h10" stroke-opacity=".55"/>`),quill:S0(`<path d="M19.500 3.500C12 4 7 8.300 6.300 15.600l2.600 1.900C16 16.300 19.800 11.500 19.500 3.500Z" fill="currentColor" fill-opacity=".9"/><path d="M4 20.500 14.500 9" stroke="#0b1620" stroke-opacity=".55"/><path d="M4 20.500l3-3.300"/>`),check:S0(`<path d="M5.500 12.500l4.300 4.300 9-9.800" stroke-width="2.600"/>`),day:S0(`<path d="M4.500 16.500h15M6.500 20h11M7.200 16.500a4.800 4.800 0 0 1 9.600 0"/><path d="M12 5v2.800M4.800 9.300l1.900 1.700M19.200 9.300l-1.900 1.700"/>`),family:S0(`<path d="M12 11.500c-1.900-.8-2.900-2.400-2.900-4.300C9.100 4.700 10.300 3 12 3s2.900 1.700 2.900 4.200c0 1.900-1 3.500-2.900 4.300Z" fill="currentColor" fill-opacity=".25"/><path d="M5.800 17c-1.400-.6-2.100-1.700-2.100-3.200 0-1.700.9-2.900 2.100-2.900s2.100 1.200 2.100 2.900c0 1.500-.7 2.600-2.100 3.200ZM18.200 17c-1.400-.6-2.100-1.700-2.100-3.200 0-1.700.9-2.900 2.100-2.900s2.100 1.200 2.100 2.900c0 1.500-.7 2.600-2.100 3.200ZM12 20.800c-1.400-.6-2.100-1.700-2.100-3.200 0-1.700.9-2.900 2.100-2.900s2.100 1.200 2.100 2.900c0 1.500-.7 2.600-2.100 3.200Z"/>`),finger:`<svg viewBox="0 0 48 60"><path d="M18 27V9.500a4.500 4.500 0 0 1 9 0V25l9.700 2.200c3.200.8 5 3.200 4.700 6.500l-1.200 12.500c-.6 6-4.500 9.800-10.300 9.800h-6.300c-3.700 0-6.600-1.500-8.900-4.500L6.300 40.300c-1.500-2-1.200-4.600.7-6 1.900-1.300 4.300-1 5.900.7L18 40V27Z" fill="#fff" fill-opacity=".92" stroke="#0b1620" stroke-width="1.8"/></svg>`},w0=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},T0=e=>`<li class="${e.on?`on`:``}${e.fresh?` fresh`:``}" data-t="${e.t}" aria-label="${e.t}">${C0[e.icon]}${e.v?`<b>${e.v}</b>`:``}</li>`,E0=(e,t,n=0)=>`<div class="ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" pathLength="100" class="t"/><circle cx="20" cy="20" r="17" pathLength="100" class="v" style="stroke-dasharray:100;stroke-dashoffset:${(1-e)*100}"/><circle cx="20" cy="20" r="17" pathLength="100" class="g"/></svg><div>${t}</div></div>`,ev=class{root=document.getElementById(`ui`);pad;stick;knob;tuck;brake;e={};last={};toastT=0;cap=0;click=()=>{};constructor(){this.root.innerHTML=`
<div id="turn">${C0.phone}</div>
<div id="hud" class="hide">
  <div id="pad"></div>
  <div id="stick"><i></i></div>
  <div id="obj" role="status"></div>
  <div id="gauge"><div><b></b></div><span></span></div>
  <div id="stam"><i></i><u></u></div>
  <button id="pause" class="ib" aria-label="暫停">${C0.pause}</button>
  <button id="mini" aria-label="打開地圖"><canvas></canvas><b></b></button>
  <button id="brake" class="act" aria-label="煞車">${C0.brake}</button>
  <button id="tuck" class="act" aria-label="收翅">${C0.tuck}</button>
  <div id="mark" class="mk"><div class="ic"></div><span></span><svg class="ar" viewBox="0 0 24 24"><path d="M12 3l6 9H6z" fill="currentColor"/></svg></div>
  <div id="lead"><i></i></div>
  <div id="food"><div class="ic">${C0.nest}</div><u><i></i></u></div>
  <div id="danger"><div class="ic">${C0.eagle}</div><u><i></i></u></div>
  <div id="teach"><div class="tr"></div><div class="fg">${C0.finger}</div></div>
</div>
<div id="cap"><h2></h2><p></p></div>
<div id="toast"></div>
<div id="sty"></div>
<div id="flash"></div>
<div id="panel" class="hide"></div>`,this.e.load=document.getElementById(`load`);for(let e of[`hud`,`obj`,`gauge`,`stam`,`mark`,`lead`,`food`,`danger`,`teach`,`cap`,`toast`,`sty`,`panel`,`flash`,`pause`])this.e[e]=this.root.querySelector(`#`+e);let e=e=>this.root.querySelector(e);this.pad=e(`#pad`),this.stick=e(`#stick`),this.knob=e(`#stick i`),this.tuck=e(`#tuck`),this.brake=e(`#brake`);let t=new Map,n=new Set,r=null,i=0,a=e=>(e instanceof Event?e.target:e)?.closest?.(`button:not(.act):not(.hold), [data-t]`)??null;document.addEventListener(`pointerdown`,e=>{if(e.pointerType===`touch`&&(t.set(e.pointerId,a(e)),t.size>1))for(let e of t.keys())n.add(e)},!0),document.addEventListener(`pointerup`,e=>{let o=t.get(e.pointerId);t.delete(e.pointerId),n.delete(e.pointerId)&&o&&a(document.elementFromPoint(e.clientX,e.clientY))===o&&(r=o,i=performance.now(),o.click())},!0),document.addEventListener(`pointercancel`,e=>{t.delete(e.pointerId),n.delete(e.pointerId)},!0),document.addEventListener(`click`,e=>{e.isTrusted&&r&&a(e)===r&&performance.now()-i<400&&(e.stopImmediatePropagation(),e.preventDefault())},!0),addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault())}set(e,t,n){this.last[e]!==t&&(this.last[e]=t,n())}mode(e,t,n=!1){this.set(`m3`,``+n,()=>this.brake.classList.toggle(`gone`,n)),this.set(`m1`,``+e,()=>{this.tuck.innerHTML=e?C0.sprint:C0.tuck,this.tuck.setAttribute(`aria-label`,e?`衝刺`:`收翅`)}),this.set(`m2`,``+t,()=>{this.brake.innerHTML=t?C0.drop:C0.brake,this.brake.setAttribute(`aria-label`,t?`放手`:`煞車`),this.brake.classList.toggle(`big`,t)})}style(e,t,n){let r=this.e.sty;r.setAttribute(`aria-label`,e),r.innerHTML=`<i>+${t}</i>${n>1?`<em>× ${n}</em>`:``}`,r.className=``,r.offsetWidth,r.className=`on`}get miniBox(){return this.root.querySelector(`#mini`)}mapPanel(e){let t=this.open(`map`,`<canvas></canvas><button class="ib x" aria-label="關閉地圖">${C0.close}</button>`);return t.querySelector(`.x`).addEventListener(`click`,()=>{this.click(),e()}),t}onPause(e){this.e.pause.addEventListener(`click`,e)}progress(e,t=``){this.e.load.querySelector(`.lb i`).style.transform=`scaleX(${e})`,t&&(this.e.load.querySelector(`.tt .bs`).remove(),this.e.load.querySelector(`.tt`).append(w0(`<p>${t}</p>`)))}warmEl=null;prime(e){if(!e){this.warmEl?.remove(),this.warmEl=null;return}let t=this.warmEl=w0(`<div id="warm"></div>`),n=this.e,r=()=>{let e=this.root.cloneNode(!0);e.removeAttribute(`id`),e.className=``,e.querySelector(`#hud`).classList.remove(`hide`,`l1`,`l2`),t.append(e)},i=[{icon:`aim`,v:`0`,t:``,on:!1},{icon:`tuck`,v:`220`,t:``,on:!0}],a=()=>{},o=innerWidth,s=innerHeight,c=[`steer`,`tuck`,`nest`,`thermal`,`up`,`nest`];this.say(`第一次俯衝`,9e4,i),this.marker({x:o*.6,y:s*.4,off:!0,ang:0,kind:`thermal`,dist:140}),this.teach(`steer`),this.objective(c,1,``),this.gauge(88,120,.8,1,2,!1),((e,t,n)=>e.style.transform=`translate(${t}px,${n}px)`)(this.stick,o*.2,s*.7),this.lead({x:o*.5,y:s*.6,k:1.4,good:!1}),this.note(`prey`),this.style(``,100,1),this.side(`food`,.6),r(),this.marker({x:o*.6,y:s*.4,off:!1,ang:0,kind:`nest`,dist:340}),this.nudge(!0),this.teach(`steer`,!0),this.objective(c,2,``),this.gauge(168,90,.2,1,-6,!0),this.lead({x:o*.5,y:s*.6,k:2.3,good:!0}),this.note(`eagle`,!0),this.style(``,140,3),this.side(`food`,null),this.side(`danger`,.8),this.tuck.classList.add(`on`),this.brake.classList.add(`big`),this.miniBox.classList.add(`hintm`),r(),this.tuck.classList.remove(`on`),this.brake.classList.remove(`big`),this.miniBox.classList.remove(`hintm`),this.teach(`tuck`,!0),this.press(!0),this.gauge(246,60,.8,1,0,!0),this.toast(`按住收翅`,!0),r(),this.press(!1),this.teach(`pull`,!0),r(),this.teach(`brake`),r(),this.pause({vol:.8,set:a,go:a,map:a,retry:a,home:a}),r(),this.result({ok:!0,title:`長羽`,score:{n:640,rec:!0},goals:i,life:{a:0,b:.2},feathers:[],btns:[{t:`下一章`,main:!0,icon:`wSharp`,go:a},{t:`回標題`,icon:`home`,go:a}]}),r(),this.hidePanel(),document.body.append(t),this.teach(null),this.marker(null),this.lead(null),this.nudge(!1),this.side(`danger`,null),this.clearCaption(),n.toast.className=n.sty.className=``,clearTimeout(this.toastT),this.fastT=0,n.gauge.className=``,this.last={}}cover=!0;later=null;loaded(e=!1){let t=this.e.load;t.classList.toggle(`go`,e),setTimeout(()=>{t.classList.add(`out`),setTimeout(()=>{t.remove(),this.cover=!1;let e=this.later;this.later=null,e&&this.say(...e)},620)},e?210:0)}show(e){this.e.hud.classList.toggle(`hide`,!e)}objective(e,t,n){this.set(`ob`,e.length+`:`+t+e[t],()=>{let r=this.e.obj;r.setAttribute(`aria-label`,n),r.innerHTML=e.map((e,n)=>n===t?`<div class="now">${E0(0,C0[e])}</div>`:`<q class="${n<t?`on`:``}"></q>`).join(``),this.last.bar=``})}bar(e){this.set(`bar`,e===null?`-`:e.toFixed(2),()=>{let t=this.e.obj.querySelector(`.ring .v`);t&&(t.style.strokeDashoffset=`${(1-B(e??0))*100}`)})}lite(e){this.set(`li`,``+e,()=>{this.e.hud.classList.toggle(`l1`,e>0),this.e.hud.classList.toggle(`l2`,e>1)})}fastT=0;gauge(e,t,n,r,i,a,o=!1){let s=performance.now();o&&(this.fastT=s+900),this.set(`dv`,``+(s<this.fastT),()=>this.e.gauge.classList.toggle(`dv`,s<this.fastT));let c=Math.round(e);this.set(`sp`,``+c,()=>{this.e.gauge.querySelector(`b`).textContent=``+c,this.e.gauge.classList.toggle(`fast`,c>150),this.e.gauge.classList.toggle(`hot`,c>220)});let l=Math.round(t),u=i>1.2?`▲`:i<-4?`▼`:``;this.set(`al`,l+u,()=>{this.e.gauge.querySelector(`span`).innerHTML=`${C0.alt}${l}${u?`<em class="${u===`▲`?`up`:`dn`}"></em>`:``}`}),this.set(`st`,n.toFixed(2)+r+a,()=>{let e=this.e.stam.firstElementChild;e.style.transform=`scaleX(${B(n/r)})`,this.e.stam.style.setProperty(`--w`,150*r+`px`),this.e.stam.classList.toggle(`low`,n<.25||a)})}marker(e){let t=this.e.mark;if(this.set(`mv`,e?`1`:`0`,()=>t.classList.toggle(`on`,!!e)),!e)return;this.set(`mk`,e.kind,()=>{t.querySelector(`.ic`).innerHTML=C0[e.kind],t.dataset.k=e.kind}),this.set(`md`,``+Math.round(e.dist/10),()=>{t.querySelector(`span`).textContent=e.dist>25?`${Math.round(e.dist/10)*10}`:``}),this.set(`mo`,``+e.off,()=>t.classList.toggle(`off`,e.off));let n=e.off&&Math.cos(e.ang)<-.2;this.set(`mn`,``+n,()=>t.classList.toggle(`dn`,n)),t.style.transform=`translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px)`,e.off&&(t.querySelector(`.ar`).style.transform=`rotate(${e.ang.toFixed(2)}rad) translateY(-31px)`)}lead(e){let t=this.e.lead;this.set(`le`,e?`1`:`0`,()=>t.classList.toggle(`on`,!!e)),e&&(t.style.transform=`translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px)`,t.firstElementChild.style.transform=`scale(${e.k.toFixed(3)})`,this.set(`lg`,``+e.good,()=>t.classList.toggle(`good`,e.good)))}side(e,t){let n=this.e[e];this.set(e,t===null?`-`:t.toFixed(2),()=>{n.classList.toggle(`on`,t!==null),t!==null&&(n.querySelector(`u i`).style.transform=`scaleX(${B(t)})`,n.classList.toggle(`warn`,e===`food`?t<.3:t>.6))})}teach(e,t=!1){this.set(`te`,e?e+t:`-`,()=>{let n=this.e.teach;e?n.className=`on `+e+(t?` more`:``):n.classList.remove(`on`);for(let[n,r]of[[this.tuck,`tuck`],[this.brake,`brake`]])n.classList.toggle(`glow`,e===r),n.classList.toggle(`more`,e===r&&t)})}press(e){this.set(`pr`,``+e,()=>this.tuck.classList.toggle(`demo`,e))}nudge(e){this.set(`nu`,``+e,()=>this.e.mark.classList.toggle(`more`,e))}pop(){let e=this.e.obj;e.classList.remove(`pop`),e.offsetWidth,e.classList.add(`pop`),this.flash(`radial-gradient(transparent 55%, #ffd9a066)`,620)}caption(e,t=3200,n=[]){this.cover?this.later=[e,t,n]:this.say(e,t,n)}say(e,t,n){let r=this.e.cap;r.querySelector(`h2`).textContent=e,r.querySelector(`p`).innerHTML=n.length?`<ul class="gl">${n.map(T0).join(``)}</ul>`:``,r.classList.remove(`on`),r.offsetWidth,r.classList.add(`on`),clearTimeout(this.cap),this.root.classList.add(`cp`),this.cap=window.setTimeout(()=>{r.classList.remove(`on`),this.cap=window.setTimeout(()=>this.root.classList.remove(`cp`),450)},t)}clearCaption(){this.later=null,this.e.cap.classList.remove(`on`),this.root.classList.remove(`cp`)}toast(e,t=!1,n=1900){let r=this.e.toast;r.textContent=e,r.className=t?`warn`:``,r.offsetWidth,r.classList.add(`on`),clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>r.classList.remove(`on`),n)}note(e,t=!1,n=``){this.toast(``,t,e||!n?1300:1500),this.e.toast.innerHTML=(e?C0[e]:``)+(n?`<b>${n}</b>`:``),this.e.toast.classList.add(`ic`)}hintMap(){let e=this.miniBox;e.classList.add(`hintm`),setTimeout(()=>e.classList.remove(`hintm`),6e3)}flash(e,t=260){let n=this.e.flash;n.style.transition=`none`,n.style.background=e,n.style.opacity=`1`,n.offsetWidth,n.style.transition=`opacity ${t}ms`,n.style.opacity=`0`}bye(){this.e.panel.classList.add(`bye`)}hidePanel(){this.e.panel.className=`hide`,this.e.panel.innerHTML=``}open(e,t){let n=this.e.panel;return n.style.animation=this.cover?`none`:``,n.className=e,n.innerHTML=t,n}btns(e,t){for(let n of t){let t=w0(`<button class="bt${n.main?` main`:``}${n.bare?` bare`:``}${n.done?` done`:``}" aria-label="${n.t}">${n.icon?C0[n.icon]:``}${n.bare?``:`<span>${n.t}</span>`}</button>`);t.addEventListener(`click`,()=>{this.click(),n.go()}),e.append(t)}}peek(e){e.querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>{this.click(),this.toast(e.dataset.t,!1,2200)}))}go=()=>{};title(e){let t=this.open(`title`,`<div class="tt"><h1>獵隼天際</h1><div class="bs"></div></div><div class="ms"></div>${e.life?`<button class="life" aria-label="家族與羽毛：${e.life.name}">${E0(e.life.k,C0.family)}</button>`:``}<button class="ib gear" aria-label="設定">${C0.gear}</button><button class="ib tmap" aria-label="地圖">${C0.map}</button>`);t.querySelector(`.tmap`).addEventListener(`click`,()=>{this.click(),e.map()}),this.go=e.main.go,this.btns(t.querySelector(`.bs`),[{...e.main,main:!0},...e.more.map(e=>({...e,bare:!0}))]),t.querySelector(`.gear`).addEventListener(`click`,()=>{this.click(),e.settings()}),t.querySelector(`.life`)?.addEventListener(`click`,()=>{this.click(),e.life.go()});let n=t.querySelector(`.ms`),r=t=>{n.innerHTML=``;let i=e.missions.slice(t*4,t*4+4),a=null;e.missions.length>4&&((a=w0(`<button class="pg" aria-label="${t?`看第一季`:`看第二季`}"><svg viewBox="0 0 24 24"><path d="${t?`M15 6l-6 6 6 6`:`M9 6l6 6-6 6`}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`)).addEventListener(`click`,()=>{this.click(),r(1-t)}),t&&n.append(a)),i.forEach(e=>{let t=w0(`<button class="mi${e.cur?` cur`:``}" aria-label="${e.n}" ${e.open?``:`disabled`}><i>${C0[e.icon]}</i><u>${e.open?e.at?Array.from({length:e.at[1]},(t,n)=>`<q class="s${n<e.at[0]?` on`:``}"></q>`).join(``):e.bits?(e=>[1,2,4].map(t=>`<q class="${e&t?`on`:``}"></q>`).join(``))(e.bits):``:C0.lock}</u></button>`);e.open&&t.addEventListener(`click`,()=>{this.click(),e.go()}),n.append(t)}),a&&!t&&n.append(a)};r(e.page)}result(e){let t=e.life,n=this.open(e.ok?`res ok`:`res bad`,`<div class="cd"><h2>${e.title}</h2>${e.tip?`<p>${e.tip}</p>`:``}${e.score?`<div class="sc"><b>${e.score.n}</b>${e.score.rec?C0.quill:``}</div>`:``}${e.goals||t?`<div class="rw3">${t?E0(t.a,C0.family):``}<ul class="gl">${(e.goals??[]).map(T0).join(``)}</ul></div>`:``}<div class="nf"></div><div class="bs"></div>${e.next?`<div class="tom"><span>明天</span>${e.next.map(e=>C0[e]).join(``)}</div>`:``}</div>`);if(this.btns(n.querySelector(`.bs`),e.btns.map(e=>e.main?e:{...e,bare:!0})),this.peek(n),t){let e=n.querySelector(`.rw3 .ring .v`);setTimeout(()=>e.style.strokeDashoffset=`${(1-t.b)*100}`,500)}for(let t of e.feathers??[]){let e=w0(`<div class="fe new"><i></i><span>${t.n}</span></div>`);e.querySelector(`i`).append(t.c),n.querySelector(`.nf`).append(e)}}family(e){let t=this.open(`res fam`,`<div class="cd"><button class="ib x" aria-label="返回">${C0.close}</button><div class="top">${E0(e.k,`<b>${e.year}</b>`)}<div class="st4">${e.stats.map(e=>`<span data-t="${e[2]}">${C0[e[0]]}<b>${e[1]}</b></span>`).join(``)}</div>${e.traits?`<div class="tr3">${e.traits.map((t,n)=>`<button class="${n===e.trait?`on`:``}" aria-label="${t.n}：${t.s}">${C0[t.icon]}<small>${C0[t.up]}<em class="up"></em>${C0[t.dn]}<em class="dn"></em></small></button>`).join(``)}</div>`:``}</div><div class="col"><div class="nx"></div><div class="fg12"></div></div>${e.names.length?`<p class="kin">${e.names.join(`　`)}</p>`:``}</div>`);t.querySelector(`.x`).addEventListener(`click`,()=>{this.click(),e.back()});let n=t.querySelectorAll(`.tr3 button`);n.forEach((t,r)=>t.addEventListener(`click`,()=>{this.click(),n.forEach(e=>e.classList.toggle(`on`,e===t)),e.pick(r)}));let r=e.feathers[e.next],i=t.querySelector(`.nx`);r?(i.innerHTML=`<b style="${(e=>`background-image:url(./tex/cards.webp);background-position:${e%4/3*100}% ${(e/4|0)*50}%`)(e.next)}"></b><i></i><span>${C0[r.icon]}<em><strong>${r.h[0]}</strong> / ${r.h[1]}</em><u><s style="transform:scaleX(${r.h[0]/r.h[1]})"></s></u></span>`,i.dataset.t=r.how,i.setAttribute(`role`,`button`),i.setAttribute(`aria-label`,r.how),i.querySelector(`i`).append(r.c)):i.remove();let a=t.querySelector(`.fg12`);e.feathers.forEach((t,n)=>{let r=w0(`<button class="fe${t.have?``:` no`}" data-t="${t.have?t.n:t.how}" aria-label="${t.have?t.n:t.how}"><b style="background-image:url(./tex/cards.webp);background-position:${n%4/3*100}% ${(n/4|0)*50}%"></b><i></i>${t.have?``:`<span>${C0[t.icon]}${t.h[0]?`<u><s style="transform:scaleX(${t.h[0]/t.h[1]})"></s></u>`:``}</span>`}</button>`);n!==e.next||t.have?r.querySelector(`i`).append(t.c):r.classList.add(`nxt`),a.append(r)}),this.peek(t)}hold(e,t){let n=0,r=-1,i=()=>{clearTimeout(n),n=0,r=-1,e.classList.remove(`dn`)};e.addEventListener(`pointerdown`,a=>{n||(r=a.pointerId,e.classList.add(`dn`),this.click(),n=window.setTimeout(()=>{i(),t()},600),a.preventDefault())});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,e=>{e.pointerId===r&&i()});e.addEventListener(`click`,e=>{e.isTrusted&&e.detail===0&&t()})}pause(e){let t=this.open(`res set pz`,`<div class="hl"><button class="hold" aria-label="回標題（按住）">${E0(0,C0.home)}</button><button class="hold" aria-label="重新開始（按住）">${E0(0,C0.retry)}</button></div><div class="lo">${e.map?`<button class="ib mp" aria-label="地圖">${C0.map}</button>`:``}<label aria-label="音量"><span>${C0.sound}</span><input type="range" min="0" max="1" step=".05" value="${e.vol}"></label></div><button class="bt main bare" aria-label="繼續">${C0.play}</button>`),[n,r]=t.querySelectorAll(`.hold`);this.hold(n,e.home),this.hold(r,e.retry),t.querySelector(`.bt.main`).addEventListener(`click`,()=>{this.click(),e.go()}),t.querySelector(`.mp`)?.addEventListener(`click`,()=>{this.click(),e.map()}),t.querySelector(`input`).addEventListener(`input`,t=>e.set(+t.target.value))}settings(e){let t=this.open(`res set`,`<div class="cd"><div class="bs"></div><div class="rows">
<label aria-label="配樂音量"><span>${C0.music}</span><input type="range" min="0" max="1" step=".05" value="${e.v.music}" data-k="music"></label>
<label aria-label="音效音量"><span>${C0.sound}</span><input type="range" min="0" max="1" step=".05" value="${e.v.sfx}" data-k="sfx"></label>
<div class="rw"><span>${C0.sun}</span><div class="sg" data-k="quality">${[`自動`,`省電`,`標準`,`精緻`].map((t,n)=>`<button data-v="${n-1}" class="${n-1===e.v.quality?`on`:``}">${t}</button>`).join(``)}</div></div>
<div class="rw"><span>${C0.finger}</span><div class="sg" data-k="invert"><button data-v="0" class="${e.v.invert?``:`on`}">上推爬升</button><button data-v="1" class="${e.v.invert?`on`:``}">下拉爬升</button></div></div></div></div>`);this.btns(t.querySelector(`.bs`),e.btns.map(e=>({...e,bare:e.icon!==void 0&&!e.t.startsWith(`重新載入`)}))),t.querySelectorAll(`input`).forEach(t=>t.addEventListener(`input`,()=>e.set(t.dataset.k,+t.value))),t.querySelectorAll(`.sg`).forEach(t=>t.querySelectorAll(`button`).forEach(n=>n.addEventListener(`click`,()=>{this.click(),t.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===n));let r=t.dataset.k,i=+n.dataset.v;e.set(r,r===`invert`?!!i:i)})))}},tv={uTime:{value:0},uSunDir:{value:new L(-.72,.42,-.35).normalize()},uSunCol:{value:new vi(1,.86,.66)},uZenith:{value:new vi(.16,.34,.66)},uHorizon:{value:new vi(.62,.73,.84)},uHaze:{value:new vi(1,.72,.42)},uAmbSky:{value:new vi(.42,.52,.68)},uAmbGround:{value:new vi(.2,.19,.15)},uFogDen:{value:105e-6},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uWind:{value:new I(1,0)},uFogK:{value:.00115},uFog0:{value:0},uShaft:{value:0},uSeason:{value:new L(0,0,0)},tAux:{value:null},tNoise:{value:null},tWaterN:{value:null}},nv=`
#ifndef ATMOS_PARS
#define ATMOS_PARS
uniform vec3 uSunDir, uSunCol, uZenith, uHorizon, uHaze, uAmbSky, uAmbGround;
uniform float uFogDen, uStorm, uTime, uFlash, uWet;
uniform vec2 uWind; uniform float uFogK, uFog0, uShaft; uniform vec3 uSeason;
uniform sampler2D tAux, tNoise;
// 天空（不含雲與日盤），霧色也用它的地平線色，遠景才會融進天空
vec3 skyBase(vec3 d){
  float y = max(d.y, 0.0);
  float s = max(dot(d, uSunDir), 0.0);
  float t = exp(-y * 3.4);
  vec3 c = mix(uZenith, uHorizon, t);
  c = mix(c, uHorizon * 1.08, exp(-y * 16.0) * .55);
  float halo = (pow(s, 5.0) * .32 + pow(s, 40.0) * .55) * (1.0 - .92 * uStorm);
  c += uHaze * halo * mix(.35, 1.0, t);
  return c + vec3(.55, .6, .75) * uFlash;
}
vec3 fogColor3(vec3 d){
  vec3 dd = normalize(vec3(d.x, max(d.y, 0.0) * .35 + .012, d.z));
  return skyBase(dd) * mix(vec3(.93), vec3(1.0), uStorm);
}
vec3 applyAtmos(vec3 col, vec3 ray, vec3 cam){
  float dist = length(ray); vec3 d = ray / max(dist, 1e-3);
  float k = uFogK; float ky = clamp(k * d.y * dist, -30.0, 30.0);
  float a = uFogDen * exp(-k * max(cam.y, 0.0)) * dist * (abs(ky) > 1e-3 ? (1.0 - exp(-ky)) / ky : 1.0);
  a *= dist * dist / (dist * dist + uFog0 * uFog0 + 1e-4);
  float f = 1.0 - exp(-pow(a, 1.12) * 1.5); vec3 fc = fogColor3(d);
  if (uShaft > 0.0) {   // 光束：沿著太陽方向不變的明暗，取近、中、遠三層
    vec2 k = uSunDir.xz / uSunDir.y; float S = 0.0, s = max(dot(d, uSunDir), 0.0); vec2 w = vec2(uTime * .0007, 0.0);
    for (int i = 0; i < 3; i++) { vec3 p = cam + d * min(dist, i == 0 ? 90.0 : i == 1 ? 210.0 : 430.0); S += smoothstep(.45, .70, textureLod(tNoise, (p.xz - k * p.y) * .0034 + w, 0.0).r) * (i == 2 ? .26 : .37); }
    fc = mix(fc * vec3(.66, .90, 1.20), fc, smoothstep(-.2, .75, dot(d, uSunDir))) * (1.0 + uShaft * (S * 1.7 - .5) * (.30 + .9 * s * s));
    f += uShaft * S * .13 * smoothstep(40.0, 260.0, dist) * (.4 + s) * (1.0 - f);
  }
  return mix(col, fc, clamp(f, 0.0, 1.0));
}
// 太陽有沒有被山擋住（離線/載入時烘好）；R=日照 G=環境遮蔽 B=海平面附近高度 A=曲率
vec4 auxAt(vec2 xz){ vec2 u = xz / 8192.0 + .5; u = 1.0 - abs(1.0 - mod(u, 2.0)); return texture2D(tAux, u); }
float cloudShade(vec2 xz){
  float n = texture2D(tNoise, xz * .00016 + uTime * uWind * .00045).r;
  return mix(1.0, .52, smoothstep(.54, .74, n) * (1.0 - uStorm));
}
#endif
`;function rv(e){for(let t in tv)e.uniforms[t]||(e.uniforms[t]=tv[t])}var iv={day:{sun:[205,34],sunCol:[1,.9,.74],sunI:3.5,zenith:[.105,.26,.56],horizon:[.55,.69,.82],haze:[.95,.72,.45],ambSky:[.4,.53,.74],ambGround:[.21,.2,.15],fog:88e-6,storm:0,exposure:1.1,wind:5},warm:{sun:[196,20],sunCol:[1,.78,.5],sunI:3.5,zenith:[.11,.23,.48],horizon:[.7,.66,.64],haze:[1.15,.68,.32],ambSky:[.4,.47,.62],ambGround:[.23,.19,.14],fog:1e-4,storm:0,exposure:1.1,wind:5},storm:{sun:[205,38],sunCol:[.72,.8,.9],sunI:.55,zenith:[.13,.155,.185],horizon:[.3,.335,.365],haze:[.2,.2,.2],ambSky:[.36,.41,.47],ambGround:[.13,.13,.12],fog:34e-5,storm:1,exposure:1.12,wind:6},dusk:{sun:[187,9],sunCol:[1,.6,.32],sunI:3.3,zenith:[.1,.16,.34],horizon:[.78,.56,.44],haze:[1.35,.6,.22],ambSky:[.36,.38,.5],ambGround:[.22,.16,.12],fog:12e-5,storm:.12,exposure:1.14,wind:5.5},mist:{sun:[338,19],sunCol:[1,.8,.56],sunI:3.5,zenith:[.14,.3,.58],horizon:[.8,.72,.66],haze:[1.25,.78,.4],ambSky:[.42,.51,.66],ambGround:[.25,.22,.17],fog:.0021,fogK:.019,fog0:260,shaft:1.7,storm:0,exposure:1.08,wind:3.4},clear:{sun:[212,26],sunCol:[1,.9,.78],sunI:3.3,zenith:[.075,.2,.5],horizon:[.56,.7,.86],haze:[.8,.66,.52],ambSky:[.42,.55,.78],ambGround:[.3,.31,.34],fog:7e-5,storm:0,exposure:.98,wind:6},snow:{sun:[205,32],sunCol:[.86,.9,1],sunI:1.15,zenith:[.42,.47,.54],horizon:[.63,.67,.72],haze:[.32,.32,.34],ambSky:[.58,.63,.7],ambGround:[.36,.37,.4],fog:42e-5,storm:.28,exposure:.98,wind:4,snow:1}},av={spring:[0,0,.12],summer:[0,0,0],autumn:[0,1,.3],winter:[1,0,1]},ov=`summer`,sv={...iv.day,fogK:.00115,snow:0,k:`day`},cv=new L;function lv(e,t=cv){let n=e.sun[0]*Math.PI/180,r=e.sun[1]*Math.PI/180;return t.set(Math.cos(n)*Math.cos(r),Math.sin(r),Math.sin(n)*Math.cos(r))}function uv(e,t=1){let n=(e,n)=>e+(n-e)*t,r=sv;for(let t of[`sunCol`,`zenith`,`horizon`,`haze`,`ambSky`,`ambGround`,`sun`])r[t]=r[t].map((r,i)=>n(r,e[t][i]));for(let t of[`sunI`,`fog`,`storm`,`exposure`,`wind`])r[t]=n(r[t],e[t]);r.fogK=e.fogK??.00115,tv.uFog0.value=e.fog0??0,tv.uShaft.value=e.shaft??0,r.snow=e.snow??0,lv(r,tv.uSunDir.value),tv.uSunCol.value.fromArray(r.sunCol).multiplyScalar(r.sunI),tv.uZenith.value.fromArray(r.zenith),tv.uHorizon.value.fromArray(r.horizon),tv.uHaze.value.fromArray(r.haze),tv.uAmbSky.value.fromArray(r.ambSky),tv.uAmbGround.value.fromArray(r.ambGround),tv.uFogDen.value=r.fog,tv.uFogK.value=r.fogK,tv.uStorm.value=r.storm,tv.uWet.value=r.snow?0:r.storm}var dv=2048,fv=8192,pv=1024;async function mv(e){let t=new Uint8Array(e);t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()));let n=dv*dv,r=new Uint16Array(n);for(let e=0,i=0;e<dv;e++)for(let a=0;a<dv;a++,i++){let o=t[i]|t[i+n]<<8,s=o&1?-(o+1>>1):o>>1;r[i]=s+(e===0?a?r[i-1]:0:a===0?r[i-dv]:r[i-1]+r[i-dv]-r[i-dv-1])}return r}var hv="(function(){let e=(e,t=0,n=1)=>e<t?t:e>n?n:e,t=(t,n,r)=>{let i=e((r-t)/(n-t));return i*i*(3-2*i)},n=/* @__PURE__ */ new Uint8Array(512);{let e=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(5),t=[...Array(256).keys()];for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)n[e]=t[e&255]}function r(e,t){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=(e,t)=>n[n[r+e&255]+(i+t&255)]/127.5-1;return(l(0,0)*(1-s)+l(1,0)*s)*(1-c)+(l(0,1)*(1-s)+l(1,1)*s)*c}function i(e,t,n=4){let i=.5,a=0;for(let o=0;o<n;o++)a+=i*r(e,t),e=e*2.03+17.1,t=t*2.03+9.7,i*=.5;return a}let a=2048,o=8192,s=1024;async function c(e){let t=new Uint8Array(e);t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()));let n=/* @__PURE__ */ new Uint16Array(4194304);for(let e=0,r=0;e<a;e++)for(let i=0;i<a;i++,r++){let o=t[r]|t[r+4194304]<<8,s=o&1?-(o+1>>1):o>>1;n[r]=s+(e===0?i?n[r-1]:0:i===0?n[r-a]:n[r-1]+n[r-a]-n[r-a-1])}return n}function l(e,n){let r=new Uint8Array(s*s),c=n.nest[0],l=n.nest[2];for(let n=0;n<s;n++)for(let u=0;u<s;u++){let d=n*2*a+u*2,f=e[d]*.1-60;if(f<5||f>840)continue;let p=(u+.5)*8-o/2;if(p<-1600)continue;let m=(n+.5)*8-o/2,h=Math.min(u*2+2,2047),g=Math.min(n*2+2,2047),_=(e[n*2*a+h]-e[d])*.1/8,v=(e[g*a+u*2]-e[d])*.1/8,y=Math.hypot(_,v);if(y>=.95)continue;let b=t(90,260,Math.hypot(p-c,m-l));if(b<=0)continue;let x=i(p/420,m/420,5)*1.6+i(p/90,m/90,3)*.5,S=t(-.12,.2,x+t(-900,900,p)*.5-.12);S*=t(.95,.55,y)*t(640,430,f+x*90),S*=t(-1250,-760,p+x*160),S*=b,r[n*s+u]=S*255}for(let[e,i]of n.river)for(let n=-7;n<=7;n++)for(let a=-7;a<=7;a++){let c=Math.floor((e+o/2)/8)+a,l=Math.floor((i+o/2)/8)+n;c>=0&&l>=0&&c<1024&&l<1024&&(r[l*s+c]*=t(3.6,7,Math.hypot(a,n)))}return r}function u(e){let t=/* @__PURE__ */ new Float32Array(4096),n=/* @__PURE__ */ new Float32Array(4096);for(let r=0;r<64;r++)for(let i=0;i<64;i++){let o=65535,s=0;for(let t=r<<5;t<r+1<<5;t++)for(let n=t*a+(i<<5),r=n+32;n<r;n++){let t=e[n];t<o&&(o=t),t>s&&(s=t)}t[r*64+i]=o*.1-60,n[r*64+i]=s*.1-60}return[t,n]}onmessage=async e=>{let t=await c(e.data[0]),n=l(t,e.data[1]),[r,i]=u(t);postMessage([t,n,r,i],{transfer:[t.buffer,n.buffer,r.buffer,i.buffer]})}})();",gv=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,hv],{type:`text/javascript;charset=utf-8`});function _v(e){let t;try{if(!(t=gv&&(self.URL||self.webkitURL).createObjectURL(gv)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(hv),{name:e?.name})}}var vv,yv,bv,xv,Sv,Cv=e=>(e=(e%(2*dv)+2*dv)%(2*dv))<2048?e:2*dv-1-e;function wv(e,t){let n=(e+fv/2)/4-.5,r=(t+fv/2)/4-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=Cv(i),l=Cv(i+1),u=Cv(a)*dv,d=Cv(a+1)*dv;return((bv[u+c]*(1-o)+bv[u+l]*o)*(1-s)+(bv[d+c]*(1-o)+bv[d+l]*o)*s)*.1-60}function Tv(e,t,n=4,r=new L){return r.set(wv(e-n,t)-wv(e+n,t),2*n,wv(e,t-n)-wv(e,t+n)).normalize()}var W=(e,t)=>Math.max(wv(e,t),0);function Ev(e,t){let n=B(Math.floor((e+fv/2)/8),0,1023),r=B(Math.floor((t+fv/2)/8),0,1023);return xv[r*1024+n]/255}async function ey(e){e(`展開地形`);let[t,n]=await Promise.all([fetch(`./data/height.bin`).then(e=>e.arrayBuffer()),fetch(`./data/world.json`).then(e=>e.json())]);Sv=n,[bv,xv,vv,yv]=await ty(t,n),e(`種植森林`)}async function ty(e,t){let n=typeof Worker>`u`?null:await new Promise(n=>{let r=null,i=e=>{r?.terminate(),clearTimeout(a),n(e)},a=setTimeout(i,15e3,null);try{r=new _v,r.onerror=()=>i(null),r.onmessage=e=>i(e.data),r.postMessage([e,t])}catch{i(null)}});if(n)return n;let r=await mv(e);return await ny(),[r,function(e,t){let n=new Uint8Array(pv*pv),r=t.nest[0],i=t.nest[2];for(let t=0;t<pv;t++)for(let a=0;a<pv;a++){let o=t*2*dv+a*2,s=e[o]*.1-60;if(s<5||s>840)continue;let c=(a+.5)*8-fv/2;if(c<-1600)continue;let l=(t+.5)*8-fv/2,u=Math.min(a*2+2,2047),d=Math.min(t*2+2,2047),f=(e[t*2*dv+u]-e[o])*.1/8,p=(e[d*dv+a*2]-e[o])*.1/8,m=Math.hypot(f,p);if(m>=.95)continue;let h=H(90,260,Math.hypot(c-r,l-i));if(h<=0)continue;let g=p0(c/420,l/420,5)*1.6+p0(c/90,l/90,3)*.5,_=H(-.12,.2,g+H(-900,900,c)*.5-.12);_*=H(.95,.55,m)*H(640,430,s+g*90),_*=H(-1250,-760,c+g*160),_*=h,n[t*pv+a]=_*255}for(let[e,r]of t.river)for(let t=-7;t<=7;t++)for(let i=-7;i<=7;i++){let a=Math.floor((e+fv/2)/8)+i,o=Math.floor((r+fv/2)/8)+t;a>=0&&o>=0&&a<1024&&o<1024&&(n[o*pv+a]*=H(3.6,7,Math.hypot(i,t)))}return n}(r,t),...function(e){let t=new Float32Array(4096),n=new Float32Array(4096);for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=65535,o=0;for(let t=r<<5;t<r+1<<5;t++)for(let n=t*dv+(i<<5),r=n+32;n<r;n++){let t=e[n];t<a&&(a=t),t>o&&(o=t)}t[r*64+i]=a*.1-60,n[r*64+i]=o*.1-60}return[t,n]}(r)]}var ny=()=>new Promise(e=>setTimeout(e,0)),ry=null;function iy(){return ry||(ry=new rc(bv,dv,dv,k,m),ry.internalFormat=`R16UI`,ry.minFilter=ry.magFilter=a,ry.needsUpdate=!0,ry)}var ay=`void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,oy=null,sy,cy;function ly(e,t,n){if(!oy){let e=new _o;e.setAttribute(`position`,new R([-1,-1,0,3,-1,0,-1,3,0],3)),oy=new _s(e,t),oy.frustumCulled=!1,(sy=new xi).add(oy),cy=new _d}oy.material=t;let r=e.getRenderTarget();e.setRenderTarget(n),e.render(sy,cy),e.setRenderTarget(r)}var uy={depthBuffer:!1,wrapS:i,wrapT:i},dy={...uy,generateMipmaps:!0,minFilter:u,magFilter:c,anisotropy:4},fy,py,my=null,hy;function gy(e,t){my||(my=new sr(pv,pv,dy),hy=new iu({depthTest:!1,depthWrite:!1,uniforms:{tH:{value:iy()},tA:{value:py},uD:{value:new L}},vertexShader:ay,fragmentShader:`uniform highp usampler2D tH; uniform sampler2D tA; uniform vec3 uD;
float hh(ivec2 p){ return float(texelFetch(tH, p * 2, 0).r) * .1 - 60.0; }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float h0 = max(hh(p), 0.0) + 2.0, lit = 1.0, s = 1.5, st = 1.5;
  for (int i = 0; i < 34; i++) { ivec2 q = ivec2(vec2(p) + uD.xy * s); float h = h0 + uD.z * s;
    if (q.x < 0 || q.y < 0 || q.x >= ${pv} || q.y >= ${pv} || h > 1060.0) break;
    lit = min(lit, (h - hh(q)) / (s * .55 + 2.0)); if (lit <= -1.0) break; s += st; st *= 1.09; }
  gl_FragColor = vec4(clamp(lit * .5 + .5, 0.0, 1.0), texelFetch(tA, p, 0).gba); }`}));let n=Math.hypot(t.x,t.z);hy.uniforms.uD.value.set(t.x/n,t.z/n,t.y/n*8),ly(e,hy,my),tv.tAux.value=my.texture}var _y=32,vy=128,yy=7,by=class{mesh;inst;geo;mm=[];fr=new yc;pm=new ur;box=new la;count=0;rangeK=1;constructor(e){for(let e=0;e<yy;e++){let t=fv/vy>>e,n=e?new Float32Array(t*t).fill(1e9):vv,r=e?new Float32Array(t*t).fill(-1e9):yv;if(e){let i=this.mm[e-1];for(let e=0;e<i.n;e++)for(let a=0;a<i.n;a++){let o=(e>>1)*t+(a>>1),s=e*i.n+a;n[o]=Math.min(n[o],i.min[s]),r[o]=Math.max(r[o],i.max[s])}}this.mm.push({min:n,max:r,n:t})}let t=[],n=[];for(let e=0;e<33;e++)for(let n=0;n<33;n++)t.push(n/_y,0,e/_y);for(let e=0;e<_y;e++)for(let t=0;t<_y;t++){let r=e*33+t,i=r+1,a=r+33,o=a+1;t+e&1?n.push(r,a,i,i,a,o):n.push(r,a,o,r,o,i)}let r=this.geo=new Td;r.setAttribute(`position`,new R(t,3)),r.setAttribute(`normal`,new R(t.map((e,t)=>+(t%3==1)),3)),r.setIndex(n),this.inst=new sc(new Float32Array(1600),4),this.inst.setUsage(Ct),r.setAttribute(`aTile`,this.inst);let i=new su({color:0xffffff}),a={tH:{value:iy()},tNrm:{value:fy},uLodK:{value:1},tAlb:{value:e.albedo},tDet:{value:e.detail}};this.uni=a,i.onBeforeCompile=e=>{rv(e),Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aTile; uniform highp usampler2D tH; uniform float uLodK; varying vec3 vW;
int mir(int i){ i = i % 4096; if(i < 0) i += 4096; return i < 2048 ? i : 4095 - i; }
float hf(ivec2 p){ return float(texelFetch(tH, ivec2(mir(p.x), mir(p.y)), 0).r) * .1 - 60.0; }
float hAt(vec2 xz){ vec2 u = xz / 4.0 + 1023.5; ivec2 i = ivec2(floor(u)); vec2 f = u - floor(u);
  return mix(mix(hf(i), hf(i+ivec2(1,0)), f.x), mix(hf(i+ivec2(0,1)), hf(i+ivec2(1,1)), f.x), f.y); }`).replace(`#include <begin_vertex>`,`
vec2 gp = position.xz; vec2 wp = aTile.xy + gp * aTile.z;
float hd = distance(vec3(wp.x, hAt(wp), wp.y), cameraPosition);
float morph = clamp((hd / (aTile.w * uLodK) - .72) / .24, 0.0, 1.0);
vec2 fr = fract(gp * 16.0) * 2.0 / 32.0; gp -= fr * morph; wp = aTile.xy + gp * aTile.z;
vec3 transformed = vec3(wp.x, hAt(wp), wp.y); vW = transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D tNrm; uniform mediump sampler2DArray tAlb, tDet;
vec4 sA(vec2 u, float l){ return texture(tAlb, vec3(u, l)); }
vec3 sD(vec2 u, float l){ return texture(tDet, vec3(u, l)).rgb; }
vec3 sq(vec3 c){ return c * c; }   // sRGB 近似轉線性`).replace(`#include <map_fragment>`,`
vec2 nuv = vW.xz / 8192.0 + .5; vec4 nm = texture2D(tNrm, nuv);
vec2 flip = sign(cos(nuv * 3.14159265)) ; // 鏡射區塊法線反向
vec3 gN; gN.xz = (nm.xy * 2.0 - 1.0) * vec2(mod(floor(nuv.x),2.0) == 0.0 ? 1.0 : -1.0, mod(floor(nuv.y),2.0) == 0.0 ? 1.0 : -1.0);
gN.y = sqrt(max(.02, 1.0 - dot(gN.xz, gN.xz))); gN = normalize(gN);
vec4 ax = auxAt(vW.xz);
float dist = distance(vW, cameraPosition);
float n1 = texture2D(tNoise, vW.xz * .0021).r, n2 = texture2D(tNoise, vW.xz * .017 + .3).g;
float slope = 1.0 - gN.y; float n3 = texture2D(tNoise, vW.xz * .083 + .7).b;
float detail = smoothstep(900.0, 60.0, dist);
// 岩：三向投影；近看疊第二種比例避免重複
vec3 bw = pow(abs(gN), vec3(4.0)); bw /= bw.x + bw.y + bw.z;
float rk = 1.0/26.0;
vec4 rA = sA(vW.zy * rk, 0.0) * bw.x + sA(vW.xz * rk, 5.0) * bw.y + sA(vW.xy * rk, 0.0) * bw.z;
vec3 rD = sD(vW.zy * rk, 0.0) * bw.x + sD(vW.xz * rk, 5.0) * bw.y + sD(vW.xy * rk, 0.0) * bw.z;
#ifdef LOW
vec4 rB = vec4(.53), rC = vec4(.54);
#else
vec4 rB = sA(vW.zy * .0083 + .37, 5.0) * bw.x + sA(vW.xz * .0083, 5.0) * bw.y + sA(vW.xy * .0083 + .61, 5.0) * bw.z;
vec4 rC = sA(vW.zy * .17, 5.0) * bw.x + sA(vW.xz * .17, 5.0) * bw.y + sA(vW.xy * .17, 5.0) * bw.z;
#endif
vec3 rock = sq(rA.rgb) * mix(vec3(1.0), rB.rgb * 1.9, .75) * mix(vec3(1.0), rC.rgb * 1.85, detail * .6);
rock *= mix(vec3(1.0), vec3(1.10, 1.0, .86), n1);
// 草、碎石、礫灘、樹冠
vec4 gA = sA(vW.xz * .115, 1.0); vec3 gD = sD(vW.xz * .115, 1.0);
vec4 gB = sA(vW.xz * .013, 1.0);
vec3 grass = sq(mix(gA.rgb, gB.rgb, mix(.65, .25, detail))) * mix(vec3(.50, .62, .50), vec3(.92, .80, .68), smoothstep(.3, .7, n1 * .6 + n2 * .25 + n3 * .15)) * mix(1.0, .8, smoothstep(.45, .7, n2));
#ifndef LOW
grass *= mix(vec3(1.0), sA(vW.zx * .67, 1.0).rgb * 2.1, smoothstep(38.0, 3.0, dist) * .7);   // 貼近時的草葉
#endif
vec4 sAA = sA(vW.xz * .09, 3.0); vec3 sDD = sD(vW.xz * .09, 3.0); vec3 scree = sq(sAA.rgb) * mix(vec3(1.0), sA(vW.xz * .011, 3.0).rgb * 1.8, .6);
vec4 bA = sA(vW.xz * .16, 4.0); vec3 bD = sD(vW.xz * .16, 4.0); vec3 beach = sq(bA.rgb) * 1.1;
vec4 cA = sA(vW.xz / 92.0, 2.0); vec3 cD = sD(vW.xz / 92.0, 2.0);
vec4 cB = sA(vW.xz / 410.0 + .2, 2.0);
grass *= mix(vec3(1.0), vec3(1.32, 1.02, .60), max(uSeason.y * .75, uSeason.z));   // 秋冬的枯草
vec3 canopy = sq(cA.rgb) * mix(.7, 1.5, n1) * mix(vec3(1.0), cB.rgb * 3.4, .35);
float fNear = smoothstep(260.0, 900.0, dist);
vec3 floor_ = sq(mix(gA.rgb, sAA.rgb, .35 + .5 * n3)) * mix(vec3(.62, .50, .30), vec3(.40, .46, .22), n3) * mix(.55, 1.25, n2);
canopy = mix(mix(floor_, canopy * vec3(.75, .62, .5) + vec3(.012, .009, .005), smoothstep(40.0, 240.0, dist)), canopy * 1.35, fNear);   // 近處看到的是林下地面
{ float pt = smoothstep(.35, .62, n3 * .6 + n2 * .4); vec3 fc = canopy * mix(vec3(2.0, 1.02, .42), vec3(2.6, .86, .30), pt); canopy = mix(canopy, fc, uSeason.y * smoothstep(.30, .55, n2 * .5 + n3 * .5) * .85); canopy = mix(canopy, dot(canopy, vec3(.4)) * vec3(1.15, 1.0, .86), uSeason.z * .55 * pt); }
// 權重
float wR = smoothstep(.205, .275, slope + (rA.a - .5) * .15 + (n2 - .5) * .10 + (n3 - .5) * .13 - (gA.a - .5) * .06);
float wS = smoothstep(470.0, 700.0, vW.y + (n1 - .5) * 260.0 + (sAA.a - .5) * 60.0) * .9 + smoothstep(.10, .2, slope + (n2 - .5) * .1) * .55;
float shore = smoothstep(5.0, 1.6, vW.y + (bA.a - .5) * 1.5 + (n2 - .5) * 3.0);
float wF = smoothstep(.25, .6, nm.b + (cA.a - .5) * .35 * (1.0 - fNear)) * (1.0 - wR);
vec3 col = mix(grass, scree, clamp(wS, 0.0, 1.0));
vec3 dn = mix(gD, sDD, clamp(wS, 0.0, 1.0));
col = mix(col, canopy, wF); dn = mix(dn, mix(gD, cD, fNear), wF);
col = mix(col, rock, wR); dn = mix(dn, rD, wR);
col = mix(col, beach, shore); dn = mix(dn, bD, shore * (1.0 - wR * .7));
// 浪打濕的岩腳：變深、帶海藻綠
float wetb = smoothstep(9.0, 1.0, vW.y + (n2 - .5) * 7.0);
col *= mix(1.0, .42, wetb); col = mix(col, col * vec3(.8, 1.0, .72), wetb * .6);
col *= mix(1.0, .62, uWet * .8);
col *= mix(.62, 1.12, smoothstep(.2, .8, 1.0 - ax.a) );
if (uSeason.x > .001) {   // 積雪：平緩處厚、陡壁與海邊薄、樹林裡是斑駁的
  float sn = smoothstep(.62, .84, gN.y + (n2 - .5) * .22 + (n3 - .5) * .26 + (dn.b - .5) * .30 * detail) * smoothstep(3.0, 22.0, vW.y + n2 * 14.0); sn *= mix(1.0, mix(.62, .42, fNear), wF) * uSeason.x;
  col = mix(col, vec3(.74, .79, .86) * mix(.86, 1.06, n3), sn); dn.rg = mix(dn.rg, vec2(.5), sn * .7); wR *= 1.0 - sn; }
diffuseColor.rgb = col;
float aoT = ax.g * mix(1.0, .55 + .45 * dn.b * 1.3, detail);
float sunT = ax.r * cloudShade(vW.xz);`).replace(`#include <normal_fragment_maps>`,`
{ vec2 d2 = (dn.rg * 2.0 - 1.0); float ds = mix(.35, 1.25, detail) * mix(1.0, 1.5, wR);
  vec3 T, B;
  if (wR > .5 && bw.y < .5) { T = normalize(cross(vec3(0.0, 1.0, 0.0), gN)); B = cross(gN, T); }
  else { T = normalize(vec3(gN.y, -gN.x, 0.0)); B = cross(T, gN); }
  vec3 wn = normalize(gN + (T * d2.x + B * d2.y) * ds);
  normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
  float amb = wn.y * .5 + .5; ambT = mix(uAmbGround, uAmbSky, amb) * aoT; }`).replace(`void main() {`,`vec3 ambT = vec3(0.0);
void main() {`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
reflectedLight.directDiffuse *= sunT; reflectedLight.indirectDiffuse += ambT * diffuseColor.rgb;`).replace(`#include <opaque_fragment>`,`
if (uWet > .01) { vec3 V = normalize(cameraPosition - vW); float fz = pow(1.0 - max(dot(V, gN), 0.0), 4.0); outgoingLight += uHorizon * fz * .10 * uWet; }
#include <opaque_fragment>`)},this.mesh=new _s(r,i),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0}uni;update(e){this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm),this.count=0;let t=this.inst.array,n=e.position,r=this.fr,i=this.box,a=this.rangeK;this.uni.uLodK.value=a;let o=(e,s,c)=>{let l=vy<<e,u=s*l-fv/2,d=c*l-fv/2,f=this.mm[e],p=f.n,m=s<0?-1-s:s>=p?2*p-1-s:s,h=(c<0?-1-c:c>=p?2*p-1-c:c)*p+m;if(f.max[h]<-8&&u<-2600||(i.min.set(u,f.min[h],d),i.max.set(u+l,f.max[h],d+l),!r.intersectsBox(i)))return;let g=i.distanceToPoint(n),_=210*(1<<e)*a;if(e>0&&g<_)for(let t=0;t<4;t++)o(e-1,s*2+(t&1),c*2+(t>>1));else this.count<400&&t.set([u,d,l,420*(1<<e)],this.count++*4)};for(let e=-1;e<2;e++)for(let t=0;t<2;t++)o(6,t,e);this.geo.instanceCount=this.count,this.inst.clearUpdateRanges(),this.inst.addUpdateRange(0,this.count*4),this.inst.needsUpdate=!0}};async function xy(e,t,n){let r=new Uint8Array(t*t*4*e.length);await Promise.all(e.map(async(e,n)=>{let i=await createImageBitmap(await(await fetch(e)).blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),a=new OffscreenCanvas(t,t).getContext(`2d`,{willReadFrequently:!0});a.drawImage(i,0,0,t,t),r.set(a.getImageData(0,0,t,t).data,n*t*t*4),i.close()}));let i=new cr(r,t,t,e.length);return i.wrapS=i.wrapT=Tl,i.minFilter=u,i.magFilter=c,i.generateMipmaps=!0,i.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),i.needsUpdate=!0,i}var Sy=fv/128,Cy=[],wy=(e,t)=>Cy[Math.floor((t+fv/2)/128)*Sy+Math.floor((e+fv/2)/128)],Ty={deep:0,gap:99};function Ey(e,t,n){Ty.deep=0,Ty.gap=99;let r=wy(e,n);if(!r||t>r.y1+4)return Ty;for(let i=0,a=0;i<r.d.length;i+=6,a++){let o=e-r.d[i],s=n-r.d[i+2];if(o*o+s*s>120)continue;let c=r.d[i+3],l=a<r.n[0],u=(l?19:14)*c,d=(t-r.d[i+1])/u;if(d<.12||d>1.12)continue;let f=(l?3.6*(1-d)+.4:5*Math.sqrt(Math.max(0,1-((d-.6)/.42)**2)))*c,p=Math.hypot(o,s);d<=.88&&p<f?(Ty.deep=Math.max(Ty.deep,1-p/f+.01),Ty.gap=0):Ty.gap=Math.min(Ty.gap,Math.hypot(Math.max(p-f,0),Math.max(d-1,0)*u))}return Ty}var e2=(e,t)=>W(e,t)+14.5*H(.12,.55,Ev(e,t)),t2=[],n2=new I(1,.16).normalize(),r2=[],i2=(e,t)=>(W(e,t)*2+W(e+18,t+18)+W(e-18,t-18)+W(e+18,t-18)+W(e-18,t+18))/6,a2={v:new L,thermal:0,ridge:0,near:null};function o2(e,t){let n=sv.wind,r=sv.storm,i=0,a=0,o=i2(e.x-n2.x*45,e.z-n2.y*45),s=i2(e.x+n2.x*45,e.z+n2.y*45),c=i2(e.x+n2.x*130,e.z+n2.y*130),l=Math.max((s-o)/90,(c-o)/175),u=Math.max(o,s,c),d=e.y-u;a=l>0?Math.min(n*l*1.4,5.6)*(d>0?Math.exp(-d/95):1)*H(2,26,e.y-W(e.x,e.z)):Math.max(n*l*.35,-2.2)*Math.exp(-Math.max(d,0)/70),i+=a;let f=0;a2.near=null;let p=1e9;for(let t of t2){let n=(e.y-120)*.1,i=e.x-t.x-n*n2.x,a=e.z-t.z-n*n2.y,o=Math.hypot(i,a);if(o<p&&(p=o,a2.near=t),o>t.r*3)continue;let s=H(20,110,e.y-wv(t.x,t.z))*H(t.top,t.top-130,e.y);f+=(t.w*Math.exp(-((o/t.r)**2))-.7*Math.exp(-(((o-t.r*1.75)/(t.r*.5))**2)))*s*(1-.72*r)}i+=f;let m=.35+r*2.6,h=f0(e.x*.011+t*.55,e.z*.011),g=f0(e.z*.013-t*.4,e.y*.02+40),_=f0(e.x*.02+90,e.z*.02+t*.8);return a2.v.set(n2.x*n*(1+h*.22)+g*m,i+_*m*.8-r*.5,n2.y*n+h*m),a2.v.multiplyScalar(1),a2.thermal=f,a2.ridge=Math.max(a,0),a2}var s2=L,c2=new s2,l2=new s2,u2=new s2;function d2(e,t,n,r,i,a,o){let s=Math.max(t.length(),1),c=c2.copy(n).sub(e).normalize(),l=Math.atan2(t.x,t.z),u=Math.asin(B(t.y/s,-1,1)),d=B(l0(Math.atan2(c.x,c.z)-l)*2.5,-i,i),f=B((Math.asin(B(c.y,-1,1))-u)*2.5,-i,i),p=l+d*o,m=B(u+f*o,-1.35,1.2),h=s+B((r-s)*1.5,-a,a)*o;return t.set(Math.sin(p)*Math.cos(m),Math.sin(m),Math.cos(p)*Math.cos(m)).multiplyScalar(h),e.addScaledVector(t,o),B(-Math.atan(d*h/9.8),-1.3,1.3)}var f2={pigeon:{id:`pigeon`,name:`鴿群`,who:`鴿子`,n:26,stray:3,cruise:10.5,flee:19,up:62,need:27,wary:1,loose:7,beat:22,hit:1.7,tip:`瞄準前方的圓圈`,route:[[-1130,700],[-760,640],[-380,760],[-90,520],[-300,180],[-640,60],[-900,-260],[-1330,-420],[-1520,40],[-1430,430]]},duck:{id:`duck`,name:`綠頭鴨`,who:`鴨子`,n:11,stray:2,cruise:15.5,flee:25,up:44,need:39,wary:.72,loose:1.6,beat:36,hit:1.9,tip:`鴨子很重，時速要過 140`,route:[[-1500,330],[-1210,450],[-1022,518],[-830,658],[-638,762],[-446,810],[-254,882],[-62,846],[130,826],[322,742],[514,622],[322,742],[130,826],[-62,846],[-254,882],[-446,810],[-638,762],[-830,658],[-1022,518],[-1210,450],[-1500,330],[-1760,420]]},snipe:{id:`snipe`,name:`田鷸`,who:`田鷸`,n:7,stray:2,cruise:12,flee:21,up:40,need:27,wary:1.25,loose:8,beat:44,hit:1.6,tip:`等牠急轉完，再補最後一下`,route:[[-1010,700],[-760,800],[-470,900],[-180,960],[90,900],[250,800],[20,760],[-250,800],[-520,720],[-800,610]]},starling:{id:`starling`,name:`椋鳥`,who:`椋鳥`,n:4,stray:4,cruise:15,flee:15.5,up:90,need:17,wary:.8,loose:3,beat:50,hit:1.6,tip:`趁牠還沒飛回鳥群`,route:[[0,0]]}},p2=new s2;function m2(e,t,n,r){if(e.st===`fall`){e.v.y-=9.8*t;let n=e.v.length();e.v.multiplyScalar(Math.exp(-n*.12*t)),e.p.addScaledVector(e.v,t),e.limp=U(e.limp,1,7,t),e.spin+=t*5.5,e.phase+=t*.7;let i=W(e.p.x,e.p.z);e.p.y<i+.12&&(e.p.y=i+.12,e.v.set(0,0,0),e.st=`down`,e.t=0,r(`landed`,e))}else if(e.st===`down`){if(wv(e.p.x,e.p.z)<0)e.v.set(0,0,0),e.p.y=.1+Math.sin(n*1.4)*.15,e.p.x+=.4*t;else{Tv(e.p.x,e.p.z,3,p2);let n=Math.hypot(p2.x,p2.z),r=p2.y<.89?Math.min(e.t*4,7):0;r>.1?(e.v.set(p2.x/n*r,0,p2.z/n*r),e.p.addScaledVector(e.v,t),e.p.y=W(e.p.x,e.p.z)+.12,e.spin+=t*r):e.v.set(0,0,0)}e.t>110&&(e.st=`gone`,e.hide=!0,e.t=0,r(`lost`,e))}}var h2=class{birds=[];c=new s2;cv=new s2(1,0,0);wp=0;active=!1;alone=0;k=f2.pigeon;stay=null;sa=0;r=u0(31);constructor(e=26){for(let t=0;t<e;t++){let e=[this.r()-.5,this.r()-.5,this.r()-.5];this.birds.push({id:t,k:`pigeon`,p:new s2,v:new s2,slot:new s2,r:e,st:`gone`,phase:this.r()*6,bank:0,limp:0,alert:0,jink:0,jv:0,cool:0,t:0,hide:!0,spin:0})}}alt(e,t){return Math.max(W(e,t),W(e+90,t),W(e-90,t),W(e,t+90),W(e,t-90))+this.k.up}loiter(){this.stay??=this.c.clone().addScaledVector(this.cv,9)}off(){this.active=!1,this.stay=null;for(let e of this.birds)e.hide=!0,e.st=`gone`}spawn(e,t=`pigeon`){let n=this.k=f2[t],r=n.route,i=this.wp=(e%r.length+r.length)%r.length,[a,o]=r[i],s=r[(i+1)%r.length];this.c.set(a,this.alt(a,o),o),this.cv.set(s[0]-a,0,s[1]-o).normalize().multiplyScalar(n.cruise),this.active=!0,this.stay=null;for(let e of this.birds){let r=e.id-n.stray,i=r&1?1:-1,a=r+1>>1;e.k=t,t===`duck`?e.slot.set(i*a*2.3,e.r[1]*1.4,-a*2+e.r[2]):e.slot.set(e.r[0]*22,e.r[1]*8,e.r[2]*17),e.st=e.id<n.stray?`stray`:`flock`,e.p.copy(this.c).add(this.slotOf(e,0)),e.v.copy(this.cv),e.alert=e.limp=e.cool=e.jink=0,e.t=0,e.hide=e.id>=n.n,e.hide&&(e.st=`gone`)}}burst(e,t){this.k=f2.starling,this.active=!0,this.c.copy(e),this.cv.copy(t);for(let n of this.birds)n.hide=n.id>=4,n.k=`starling`,n.alert=n.limp=n.jink=0,n.cool=1,n.t=0,n.st=n.hide?`gone`:`flee`,n.hide||(n.p.copy(e).addScaledVector(t,26+n.id*10).add(c2.set((n.id-1.5)*11,-20-n.id*5,n.r[0]*18)),n.v.copy(t).multiplyScalar(15).setY(-5))}drive(e){let t=this.birds.filter(e=>!e.hide&&(e.st===`flock`||e.st===`stray`)).sort((t,n)=>t.p.distanceToSquared(e)-n.p.distanceToSquared(e)).slice(0,2);for(let e of t)e.st=`driven`,e.t=0,e.alert=0;return t}slotOf(e,t){let n=Math.atan2(this.cv.x,this.cv.z),r=e.slot,i=this.k.loose,a=r.x+f0(t*.35+e.id*7,1)*i,o=r.y+f0(t*.4+e.id*3,9)*i*.43,s=r.z+f0(t*.3+e.id*5,5)*i,c=e.id%3,l=e.st===`stray`?-34-c*17:0,u=e.st===`stray`?(c-1)*16:0;return l2.set(Math.cos(n)*(a+u)+Math.sin(n)*(s+l),o-(l?5:0),-Math.sin(n)*(a+u)+Math.cos(n)*(s+l))}step(e,t,n,r,i,a,o){if(!this.active)return;let s=this.k,c=s.id!==`starling`;if(c){let[t,r]=s.route[this.wp];this.stay&&(this.sa+=e*.085,t=this.stay.x+Math.cos(this.sa)*150,r=this.stay.z+Math.sin(this.sa)*150);let i=this.c.distanceTo(n.pos),a=+(n.tuck>.5&&i<130);c2.set(t,this.alt(t,r),r),u2.copy(c2),a&&(u2.copy(this.c).sub(n.pos).setY(0).normalize().multiplyScalar(80).add(this.c),u2.y=this.c.y-12),u2.y=V(u2.y,this.alt(this.c.x+this.cv.x*4,this.c.z+this.cv.z*4),.8),d2(this.c,this.cv,u2,a?s.flee:s.cruise,a?.9:.4,5,e);let o=W(this.c.x,this.c.z)+24;this.c.y<o&&(this.c.y=U(this.c.y,o,3,e)),!this.stay&&Math.hypot(this.c.x-t,this.c.z-r)<130&&(this.wp=(this.wp+1)%s.route.length)}if(c&&(this.alone=this.birds.some(e=>!e.hide&&(e.st===`stray`||e.st===`flee`||e.st===`driven`))?0:this.alone+e,this.alone>5)){this.alone=0;let e=this.birds.filter(e=>!e.hide&&e.st===`flock`),t=e[e.length-1];t&&(t.st=`stray`,t.alert=0)}for(let l of this.birds)if(!(l.id>=s.n&&l.st===`gone`)){switch(l.t+=e,l.st){case`flock`:case`stray`:{let i=l2.copy(this.slotOf(l,t)).add(this.c),c=i.distanceTo(l.p),u=i.addScaledVector(this.cv,1.2);if(l.bank=U(l.bank,d2(l.p,l.v,u,s.cruise+B(c*.28,0,9),1.7,9,e),6,e),l.phase+=e*(s.beat+B(c,0,8))/6.283,l===r){let t=c2.copy(n.pos).sub(l.p),r=t.length();t.divideScalar(r);let i=B(1.25-t.y-(t.dot(l2.copy(l.v).normalize())<0?.35:-.2),.15,1.3);r<190&&(l.alert+=e*i*s.wary*H(190,40,r)*(n.speed>26?1:.5)*(1.25-a)),l.alert>.55&&(l.st=`flee`,l.t=0,l.cool=.25,o(`alert`,l))}break}case`driven`:u2.copy(l.p).addScaledVector(l.v,3).setY(l.p.y+16),l.bank=U(l.bank,d2(l.p,l.v,u2,12,.7,8,e),6,e),l.phase+=e*30/6.283,l.t>13&&(l.st=l.id<s.stray?`stray`:`flock`);break;case`flee`:{let t=c2.copy(l.p).sub(n.pos),u=t.length();t.setY(0).normalize();let d=u2.copy(l.p).addScaledVector(t,90);if(s.id===`duck`){let e=1e9;for(let n of Sv.river){let r=Math.hypot(n[0]-l.p.x-t.x*60,n[1]-l.p.z-t.z*60);r<e&&(e=r,d.set(n[0],0,n[1]))}l.p.x<-1250&&d.set(l.p.x+t.x*80-30,0,l.p.z+t.z*80),d.y=W(d.x,d.z)+1}else if(s.id===`starling`)l.t<14?(d.copy(l.p).addScaledVector(t,60),d.x+=(l.id-1.5)*26,d.y=Math.max(W(l.p.x,l.p.z)+22,l.p.y-24)):d.copy(this.c);else{let e=-1;for(let n=0;n<8;n++){let r=n/8*6.283,i=l.p.x+Math.sin(r)*130,a=l.p.z+Math.cos(r)*130,o=Ev(i,a)+.5*(Math.sin(r)*t.x+Math.cos(r)*t.z);o>e&&(e=o,d.set(i,0,a))}d.y=W(d.x,d.z)+(s.id===`snipe`?30:V(26,9,Ev(d.x,d.z)))}l.cool-=e,l.jink=Math.max(0,l.jink-e),s.id===`snipe`?l.cool<=0&&u<150&&(l.jink=.3,l.jv=l.jv>0?-1:1,l.cool=.95+a*.5,u<60&&o(`jink`,l)):l.cool<=0&&(i<.62&&i>0||u<16)&&r===l&&(l.jink=.34,l.jv=this.r()<.5?-1:1,l.cool=1+a*1.4+this.r()*.5,this.r()<a*.55&&(l.jink=.12),o(`jink`,l));let f=d2(l.p,l.v,d,s.flee*(1-.3*B((a-.85)/.35)),l.jink>0?.4:1.5,12,e);if(l.jink>0){let t=l.v.length();l2.set(-l.v.z,0,l.v.x).normalize().multiplyScalar(l.jv*26*e),l.v.add(l2).setLength(t),l.v.y-=5*e}l.bank=U(l.bank,l.jink>0?l.jv*1.35:f,9,e),l.phase+=e*(s.beat+12)/6.283,(s.id===`duck`?l.p.y<W(l.p.x,l.p.z)+5.5&&(Math.hypot(d.x-l.p.x,d.z-l.p.z)<40||l.p.x<-1250&&l.t>5):s.id===`starling`?l.t>14&&l.p.distanceTo(this.c)<20:Ev(l.p.x,l.p.z)>.5&&l.p.y<wv(l.p.x,l.p.z)+12)?(l.st=`gone`,l.hide=!0,l.t=0,o(`sheltered`,l)):c&&(u>260&&l.t>5||l.t>22)&&(l.st=l.id<s.stray?`stray`:`flock`,l.alert=0);break}case`fall`:case`down`:m2(l,e,t,o);break;case`gone`:c&&l.t>14&&this.c.distanceTo(n.pos)>90&&(l.st=l.id<s.stray?`stray`:`flock`,l.hide=!1,l.limp=0,l.alert=0,l.p.copy(this.c).add(this.slotOf(l,t)).addScaledVector(this.cv,-5),l.v.copy(this.cv),l.p.y=Math.max(l.p.y,W(l.p.x,l.p.z)+20))}if(l.st===`flock`||l.st===`stray`||l.st===`flee`||l.st===`driven`){let e=W(l.p.x,l.p.z)+4;l.p.y<e&&(l.p.y=e,l.v.y=Math.max(l.v.y,2))}}}},g2=130,_2=class{ease=0;soft=0;p=new s2;v=new s2(0,0,14);bank=0;phase=0;flap=0;mode=`off`;hp=3;t=0;cool=0;ang=0;tuck=0;talons=0;diving=!1;near=0;to=new s2;lvl=0;brave=0;spawn(e,t){this.mode=e,this.p.copy(t),this.v.set(0,0,14),this.t=0,this.cool=2,this.diving=!1,this.near=0,this.lvl=t.y}step(e,t,n,r,i){if(this.mode===`off`)return 0;this.t+=e,this.cool=Math.max(0,this.cool-e);let a=15,o=.8,s=0,c=0,l=this.p.distanceTo(n.pos),u=this.to;switch(this.mode){case`patrol`:this.ang+=e*.16,u.set(r.x+700+Math.cos(this.ang)*260,0,r.z+350+Math.sin(this.ang)*260),u.y=W(u.x,u.z)+210;break;case`steal`:{let e=B(l/34,0,2.2);u.copy(n.pos).addScaledVector(n.vel,e*.8),a=l>200?30:V(19,27.5,H(20,170,l)),o=1.25,c=1,this.p.y>n.pos.y+25&&(a+=5),(this.t>26||!n.carry&&this.t>3)&&(this.mode=`leave`,this.t=0);break}case`leave`:u.copy(this.p).sub(r).setY(0).normalize().multiplyScalar(400).add(this.p),u.y=W(u.x,u.z)+260,a=20,c=.7,this.t>20&&(this.mode=`off`);break;case`raid`:if(this.ang+=e*.55,this.diving)u.copy(r).add(l2.set(-3,2,0)),a=20,o=1.7,this.p.distanceTo(r)<24&&(s=1,this.talons=1,a=7,this.near+=e),(this.t>13||this.near>5.5)&&(this.diving=!1,this.t=0,this.near=0);else{let s=Math.hypot(n.vel.x,n.vel.z)||1,l=n.vel.x/s,d=n.vel.z/s,f=Math.sin(this.ang)*45,p=Math.hypot(this.p.x-n.pos.x,this.p.z-n.pos.z);u.set(n.pos.x+l*g2+d*f,0,n.pos.z+d*g2-l*f);let m=r.x-110,h=u.x-m,g=u.z-r.z,_=Math.hypot(h,g);_>210&&(u.x=m+h/_*210,u.z=r.z+g/_*210),n.tuck<.3&&n.vel.y>-12?this.lvl=B(n.pos.y-42,r.y+4,r.y+78):this.brave>.7&&u.copy(n.pos),this.brave=n.tuck>.3?this.brave+e:0,u.y=this.lvl+Math.sin(t*.4)*4,a=n.tuck>.3?11.5:V(25,13,H(g2*.53,g2,p)),o=1,c=.35,this.t>20&&(this.diving=!0,this.t=0,i(`eagleDive`))}break;case`rage`:u.copy(n.pos).addScaledVector(n.vel,B(l/40,0,1.4)),a=25,o=1.35,c=1,this.t>7&&(this.mode=`raid`,this.t=0,this.diving=!1);break;case`stunned`:this.v.y-=7*e,this.p.addScaledVector(this.v,e),this.bank+=e*5,this.v.multiplyScalar(Math.exp(-.3*e)),this.t>1.5&&(this.bank=0,this.mode=this.hp>0?`rage`:`leave`,this.t=0,this.v.y=2)}if(this.mode!==`stunned`){let t=W(u.x,u.z)+8;u.y<t&&(u.y=t),this.bank=U(this.bank,d2(this.p,this.v,u,a,o,9,e),5,e);let n=W(this.p.x,this.p.z)+5;this.p.y<n&&(this.p.y=n,this.v.y=Math.max(this.v.y,3))}let d=c2.copy(n.pos).sub(this.p).normalize().dot(l2.copy(this.v).normalize());if(this.talons=U(this.talons,l<26&&d>.3||this.diving&&s?1:0,4,e),this.flap=U(this.flap,c,3,e),this.phase+=e*V(4,15,this.flap),this.tuck=U(this.tuck,this.v.y<-9?.55:0,3,e),l<(n.speed>30-8*this.soft&&n.pos.y>this.p.y?4.6+this.ease:2.9)&&this.cool<=0&&this.mode!==`leave`&&this.mode!==`stunned`&&n.invuln<=0){let e=c2.copy(n.vel).sub(this.v).length(),t=n.pos.y>this.p.y-.5||n.vel.y<-8;n.speed>30-8*this.soft&&e>20-7*this.soft&&t?(this.hp--,this.mode=`stunned`,this.t=0,this.cool=3,n.invuln=1.5,this.v.addScaledVector(n.vel,.22),i(`eagleHit`,this.hp)):this.mode!==`patrol`&&(this.cool=5,n.invuln=1.5,n.stamina=Math.max(0,n.stamina-.26),n.air.multiplyScalar(.6),i(`eagleGrab`),this.mode===`steal`&&(this.mode=`leave`,this.t=0))}return s*e}},v2=class{birds=[];mode=`off`;t=0;home=new s2;constructor(e=7){for(let t=0;t<e;t++)this.birds.push({p:new s2,v:new s2(0,0,9),bank:0,phase:t,o:t,cool:t*.5})}place(e,t){this.mode=`roost`,this.t=0,this.home.set(e,W(e,t)+34,t);for(let e of this.birds)e.p.copy(this.home).add(c2.set(Math.cos(e.o)*14,e.o,Math.sin(e.o)*14)),e.v.set(Math.sin(e.o)*8,0,Math.cos(e.o)*8)}step(e,t,n,r){if(this.mode===`off`)return;this.t+=e;let i=this.home.distanceTo(n.pos);this.mode===`roost`&&i<230&&!n.perched&&this.t>6&&(this.mode=`mob`,this.t=0,r(`crows`)),this.mode===`mob`&&(this.t>24||n.speed>30&&this.birds.every(e=>e.p.distanceTo(n.pos)>30)||n.perched)&&(this.mode=`leave`,this.t=0,r(`crowsGone`)),this.mode===`leave`&&this.t>12&&(this.mode=`roost`,this.t=-80);for(let i of this.birds){let a=t*(.5+i.o*.03)+i.o*.9;this.mode===`mob`?u2.set(Math.cos(a*2)*3.2,1.6+Math.sin(a*3)*1.4,Math.sin(a*2.3)*3.2).add(n.pos).addScaledVector(n.vel,.35):u2.copy(this.home).add(l2.set(Math.cos(a)*26,Math.sin(a*1.7)*5,Math.sin(a)*26));let o=i.p.distanceTo(n.pos),s=this.mode===`mob`?B(10+o*.35,12,21.5):10;i.bank=U(i.bank,d2(i.p,i.v,u2,s,2.2,10,e),6,e),i.phase+=e*V(12,20,+(this.mode===`mob`))/6.283,i.cool-=e;let c=W(i.p.x,i.p.z)+3;i.p.y<c&&(i.p.y=c),this.mode===`mob`&&o<2.3&&i.cool<=0&&n.invuln<=0&&(i.cool=2.4,n.stamina=Math.max(0,n.stamina-.03),r(`peck`,i),i.v.addScaledVector(c2.copy(i.p).sub(n.pos).normalize(),9))}}},y2=9.81,b2=1.2,x2=class{pos=new L;air=new L(0,0,15);vel=new L;wind=new L;bank=0;tuck=0;brake=0;stamina=1;staminaMax=1;load=1;flapping=0;phase=0;stall=0;carry=0;lift=0;thermal=0;ridge=0;perched=!1;alpha=.05;turn=0;agl=100;dist=0;invuln=0;tired=0;tuckPower=1;wallT=0;boon=0;calm=0;scrape=0;boost=0;tail=new L;sprint=0;safe=0;mod={drag:1,dive:1,turn:1,tire:1};aim=null;aimK=0;get speed(){return this.air.length()}reset(e,t,n=14){this.pos.copy(e),this.air.copy(t).normalize().multiplyScalar(n),this.bank=this.tuck=this.brake=this.sprint=this.flapping=this.stall=this.tired=this.wallT=this.scrape=0,this.wind.set(0,0,0),this.perched=!1,this.load=1,this.invuln=1.5,this.stamina=this.staminaMax,this.vel.copy(this.air)}step(e,t,n,r={}){if(this.invuln=Math.max(0,this.invuln-e),this.wallT=Math.max(0,this.wallT-e),this.scrape=Math.max(0,this.scrape-e*.3),this.perched){this.stamina=Math.min(this.staminaMax,this.stamina+e/5),this.load=1,this.flapping=U(this.flapping,0,6,e),this.tuck=U(this.tuck,0,6,e),this.brake=U(this.brake,0,6,e),this.bank=U(this.bank,0,6,e);return}let i=o2(this.pos,n);i.v.y+=Math.max(i.thermal,0)*this.boon,i.v.add(this.tail),this.wind.lerp(i.v,1-Math.exp(-2.2*e)),this.thermal=U(this.thermal,i.thermal,4,e),this.ridge=U(this.ridge,i.ridge,4,e),this.tuck=U(this.tuck,+!!t.tuck,t.tuck?6:7.5,e),this.brake=U(this.brake,t.brake&&!t.tuck?1:0,7,e);let a=this.air,o=Math.max(a.length(),.5),s=this.tuck,c=.9+this.carry*.18,l=.5*b2*o*o,u=V(.13,.034,s),d=V(1.65,1.05,s)+this.brake*.35,f=Math.min(l*u*d,9.5*c*y2),p=Math.asin(B(a.y/o,-1,1)),m=Math.atan2(a.x,a.z),h=B(t.y,-1,1),g,_=-.108*H(27,17,o)-.3*H(9.5,6,o);g=h>=0?_+h*V(.44,1.32,H(17,46,o)):_+h*.95;let v=h>0?-1.1+h*.95:-1.1+h*.36;g=V(g,v,s),g=V(g,Math.min(g,.05),this.brake*.6);let y=t.hug!==void 0;y&&(g=B(t.hug,-.55,.8));let b=t.x*this.mod.turn*(y?1.3:1)*V(16,38,H(15,62,o))*(1-.35*s)*V(1,.8,this.brake),x=B((g-p)*V(2.4,3,s),-1.5,V(1.7,1.15,this.calm));if(this.aim&&this.aimK>0){let e=S2.copy(this.aim).normalize(),n=Math.asin(B(e.y,-1,1))-p,r=l0(Math.atan2(e.x,e.z)-m),i=this.aimK;x=V(x,B(n*5,-2.4,2.4)+h*.45,i),b=V(b,B(-r*5*o*Math.cos(p),-70,70)+t.x*12,i)}let S=Math.max(0,f/c),C=B(o*x+y2*Math.cos(p),-.45*S,1e9),w=b,T=Math.hypot(C,w),E=0;if(T>S){E=T/Math.max(S,.1)-1;let e=S/T;C*=e,w*=e}this.stall=U(this.stall,o<10.5?B(E*1.2):0,6,e);let D=c*Math.hypot(C,w);this.load=U(this.load,D/(c*y2),9,e),this.turn=w/o;let ee=V(1.05,.36,s),O=l*(V(.0042*this.mod.drag,.00118,s)*(1+.62*H(90,109,o))+this.brake*.075+this.stall*.03+this.carry*.0016)+D*D/(l*Math.PI*ee*ee*.84+.05)*V(1,.55,s),k=this.stamina>.015&&!t.tuck&&this.tired<=0;this.sprint=U(this.sprint,y&&t.sprint&&k?1:0,5,e);let te=y?k?.72+.28*this.sprint:.42:k&&(h>.18&&o<24||o<10||p<-.02&&o<11.5)?B(.45+Math.max(h,0)*.75+(o<10?.3:0)):0;this.flapping=U(this.flapping,te,7,e);let ne=Math.min(this.flapping*4.1,56*this.flapping/o)*(1+.95*this.sprint+.9*this.boost);y?(this.stamina+=e*(this.sprint>.3?-this.sprint*this.mod.tire/11:1/26),this.stamina<=.015&&(this.stamina=0,this.tired=2.2)):this.flapping>.1?(this.stamina-=e*this.flapping*this.mod.tire*(1+this.carry*.08)*(1-.5*this.boost)/40,this.stamina<=.015&&(this.stamina=0,this.tired=2.5)):this.stamina+=e/(this.thermal>1||this.ridge>1?18:38)*(s>.5?.5:1),this.tired=Math.max(0,this.tired-e),this.stamina=B(this.stamina,0,this.staminaMax);let re=this.phase;this.phase+=e*V(9,30,this.flapping)*(1+.22*this.sprint)*(.75+.25*this.flapping),this.flapping>.25&&Math.floor((re+1.6)/6.283)!==Math.floor((this.phase+1.6)/6.283)&&r.flap?.();let A=C2.copy(a).divideScalar(o),ie=w2.set(-A.z,0,A.x);ie.lengthSq()<1e-6&&ie.set(-1,0,0),ie.normalize();let ae=T2.crossVectors(ie,A).normalize(),oe=V(1,1.4*this.tuckPower*this.mod.dive,s*H(-.25,-.7,p));a.addScaledVector(ae,C*e).addScaledVector(ie,w*e).addScaledVector(A,(ne-O)/c*e),a.y-=y2*e*V(1,oe,1);let j=Math.atan2(w,Math.max(C,y2*.55));this.bank=U(this.bank,B(j,-1.45,1.45),5.5,e),this.alpha=U(this.alpha,B(D/Math.max(l*u,.3)*.16,-.1,.42)+this.brake*.35,8,e),this.vel.copy(a).add(this.wind),this.pos.addScaledVector(this.vel,e),this.dist+=this.vel.length()*e,this.lift=this.vel.y,this.ground(r)}ground(e){let t=this.pos,n=wv(t.x,t.z),r=Math.max(n,0);if(this.agl=t.y-r,this.agl>.35)return;if(t.y=r+.35,n<0){if(-this.vel.y>24){e.crash?.(`撞上海面`);return}this.air.y=Math.max(Math.abs(this.air.y)*.3,3.2)-Math.min(this.wind.y,0),this.air.x*=.84,this.air.z*=.84,this.invuln<=0&&(this.stamina=Math.max(0,this.stamina-.08),this.invuln=1,e.splash?.()),this.stamina<=0&&this.speed<9&&e.crash?.(`體力耗盡，落入海中`);return}let i=Tv(t.x,t.z,3,E2),a=-this.vel.dot(i);if(this.speed<12.5&&i.y>.62&&this.invuln<=0){this.perched=!0,this.air.multiplyScalar(.01),this.vel.set(0,0,0),e.perch?.();return}let o=a>17&&this.speed>21&&this.invuln<=0&&this.safe!==1;if(o&&!this.safe&&(a>30||this.stamina<.4))e.crash?.(`撞上地面`);else if(a>0){if(this.air.addScaledVector(i,a*1.35+1.5).multiplyScalar(.8),t.addScaledVector(i,.3),i.y<.62){let e=Math.hypot(i.x,i.z)||1,t=i.x/e,n=i.z/e,r=this.air.x*t+this.air.z*n;r<9&&(this.air.x+=t*(9-r),this.air.z+=n*(9-r)),this.air.y=Math.max(this.air.y,1.5),this.wallT=1.4}this.invuln<=0&&a>3&&(this.stamina=Math.max(0,this.stamina-(o?.4:.1/(1+this.scrape))),this.scrape=Math.min(4,this.scrape+1),this.invuln=o?1.6:.8,e.bump?.(a))}}takeoff(e){this.perched=!1,this.air.copy(e).setY(0).normalize().multiplyScalar(11),this.air.y=3.4,this.pos.y+=.5,this.invuln=1.2,this.flapping=1,this.wind.set(0,0,0)}brush(e,t){this.air.multiplyScalar(Math.exp(-e*1.6*t)),this.stamina=Math.max(0,this.stamina-e*.16*t)}},S2=new L,C2=new L,w2=new L,T2=new L,E2=new L,e4=L,t4={speed:e=>({id:`speed`,icon:`tuck`,v:`${e}`,text:`俯衝時速超過 ${e} 公里（從 ${Math.round(e*e/3e3)*10} 公尺高收翅）`,ok:t=>t.topSpeed*3.6>=e}),first:(e=0)=>({id:`first`,icon:`aim`,v:e?`≤ ${e}`:`0`,text:e?`出手落空不超過 ${e} 次`:`每次出手都命中`,ok:t=>t.st.miss<=e}),clean:(e=0)=>({id:`clean`,icon:`tree`,v:e?`≤ ${e}`:`0`,text:e?`碰到樹枝或地面不超過 ${e} 次`:`全程不碰到樹枝和地面`,ok:t=>t.st.bumps<=e}),quick:e=>({id:`quick`,icon:`clock`,v:`${e}:00`,text:`${e} 分鐘內完成`,ok:t=>t.t0<=e*60}),save:e=>({id:`save`,icon:`wing`,v:`≤ ${e}`,text:`拍翅不超過 ${e} 秒`,ok:t=>t.st.flap<=e}),low:()=>({id:`low`,icon:`low`,v:``,text:`高速俯衝後，在離地 15 公尺內拉起`,ok:e=>e.st.low>0}),safe:()=>({id:`safe`,icon:`crow`,v:`0`,text:`不被烏鴉或金鵰碰到`,ok:e=>e.st.hurt===0}),style:e=>({id:`style`,icon:`quill`,v:`${e}`,text:`花式分數達到 ${e}`,ok:t=>t.st.style>=e}),skim:()=>({id:`skim`,icon:`wave`,v:``,text:`貼著水面掠過一次`,ok:e=>e.st.skim>0}),splits:e=>({id:`splits`,icon:`swarm`,v:`× ${e}`,text:`衝散鳥群 ${e} 次`,ok:t=>t.st.splits>=e})},n4=(e,t,n,r,i,a,o=18)=>{let s=Math.hypot(n,r)||1;n/=s,r/=s;let c=t.y+a;for(let e=0;e<=i+60;e+=20)c=Math.max(c,W(t.x-n*e,t.z-r*e)+30);e.falcon.reset(new e4(t.x-n*i,c,t.z-r*i),new e4(n,.02,r),o)},r4=(e,t,n,r,i,a=.6)=>{e.flock.spawn(n,t);let o=e.flock.cv,s=Math.atan2(-o.x,-o.z)+a;n4(e,e.flock.c.clone().addScaledVector(o,3.5),Math.sin(s),Math.cos(s),r,i)},i4=(e,t,n,r)=>{e.runner.spawn(new e4(t,0,n),r+e.tries*13,e.radius);let i=e.runner.q;n4(e,i.p,i.v.x,i.v.z,195,26)},a4=(e,t)=>{r4(e,`pigeon`,t,420,82,Math.PI);let n=e.falcon,r=n.vel.clone().normalize();e.mate.spawn(n.pos.clone().addScaledVector(r,96).add(new e4(r.z*-17,-7,r.x*17))),e.mate.v.copy(r).multiplyScalar(13)},o4=e=>{e.murmur.spawn(-690,380),n4(e,e.murmur.c,-1,-.15,310,78)},s4=(e,t=!0)=>({id:`home`,cp:!0,carry:t,text:e,marker:e=>e.clearMark(e.nest,`nest`),run:e=>{if(t&&!e.held)e.goto(e.fallen?`pick`:`seek`);else return e.landed}}),c4=(e=`接住獵物`,t=`飛過去就能抓起`)=>({id:`pick`,text:e,hint:t,marker:e=>e.fallen?{p:e.fallen.p,kind:`prey`}:null,run:e=>{if(e.held)return!0;e.fallen||e.goto(`seek`)}}),l4=(e=`pigeon`,t=6)=>{let n=()=>f2[e??`pigeon`];return[{id:`seek`,cp:!0,text:e?`飛到${n().name}上空`:`找一群獵物，飛到牠們上空`,hint:`高度就是速度`,hunt:!0,enter:n=>n.ensure(e??[`pigeon`,`duck`,`pigeon`,`snipe`][n.flights++%4],e?t:-1),marker:e=>e.overMark(),run:e=>{let t=e.lock?.p??e.flock.c,n=e.falcon.pos,r=n.y-t.y;return r>(e.flock.k.id===`duck`?88-32*e.help:46-14*e.help)&&Math.hypot(t.x-n.x,t.z-n.z)<r*2.7+60||!!e.held||!!e.fallen}},{id:`dive`,text:e?`對準落單的${n().who}，按住收翅俯衝`:`對準落單的那隻，按住收翅俯衝`,hint:n().tip,hunt:!0,marker:e=>e.lock?null:e.flockMark(),run:(e,t)=>{if(e.fallen||e.held)return!0;e.acc=!e.input.tuck&&e.falcon.tuck<.3&&e.falcon.pos.y<(e.lock?.p??e.flock.c).y+(e.flock.k.id===`duck`?40:20)?e.acc+t:0,e.acc>2.5&&e.goto(`seek`)}},c4()]},u4=e=>[{id:`seek`,cp:!0,text:`飛進河谷，找那隻林鴿`,enter:t=>{t.runner.on||t.runner.spawn(t.falcon.pos,e+t.tries*13,t.radius)},marker:e=>({p:e.runner.q.p,kind:`prey`}),run:e=>e.runner.run},{id:`chase`,text:`貼著樹冠咬住牠`,hint:`sprint`,chase:!0,marker:e=>e.falcon.pos.distanceTo(e.runner.q.p)>34?{p:e.runner.q.p,kind:`prey`}:null,bar:e=>1-e.runner.wind,run:e=>!!e.held}],d4=()=>[{id:`seek`,cp:!0,text:`黃昏的鳥群在山谷上空，飛到牠們上方`,enter:e=>{e.murmur.on||e.murmur.spawn(-690,380),e.flock.off()},marker:e=>e.over(e.murmur.c,64,`swarm`),run:e=>e.murmur.c.distanceTo(e.falcon.pos)<330&&e.falcon.pos.y>e.murmur.c.y+55||e.st.splits>0},{id:`split`,text:`收翅衝進去，把牠們衝散`,hint:`時速要過 90`,marker:e=>e.help>.5?{p:e.murmur.c,kind:`swarm`}:e.falcon.pos.y<e.murmur.c.y+30&&e.falcon.tuck<.3||e.murmur.c.distanceTo(e.falcon.pos)>90?e.over(e.murmur.c,40,`swarm`):null,run:e=>e.flock.active&&e.flock.birds.some(e=>e.st===`flee`)},{id:`dive`,text:`有幾隻落單了，趁現在`,hint:f2.starling.tip,hunt:!0,marker:e=>e.lock?null:e.lone(),run:e=>{if(e.fallen||e.held)return!0;e.stepT>1&&!e.flock.birds.some(e=>!e.hide&&e.st!==`gone`)&&e.goto(`split`)}},c4()],f4=(e=6)=>[{id:`join`,cp:!0,text:`飛到伴侶身邊`,hint:`牠在崖頂上空等你`,enter:t=>{t.ensure(`pigeon`,e),(t.mate.mode===`off`||!t.mate.has&&t.mate.p.distanceTo(t.falcon.pos)>420)&&t.mate.spawn(new e4(t.nest.x+170,t.nest.y+95,t.nest.z+190))},marker:e=>({p:e.mate.p,kind:`mate`}),run:e=>(e.stepT>8&&e.mate.mode===`circle`&&e.mate.set(`escort`),e.falcon.pos.distanceTo(e.mate.p)<42)},{id:`seek`,text:`爬到鴿群上空，等伴侶把牠們趕出來`,hint:`高過鴿群 75 公尺`,enter:t=>{t.ensure(`pigeon`,e),t.flock.loiter(),t.mate.set(`escort`),t.emit(`mateCall`)},marker:e=>e.over(e.flock.c,84,`flock`),bar:e=>Math.max(0,Math.min(1,(e.falcon.pos.y-e.flock.c.y)/75))*H(520,330,e.falcon.pos.distanceTo(e.flock.c)),run:(e,t)=>(e.acc=e.falcon.pos.y>e.flock.c.y+75&&Math.hypot(e.falcon.pos.x-e.flock.c.x,e.falcon.pos.z-e.flock.c.z)<300?e.acc+t:0,e.acc>.5||!!e.fallen||!!e.held)},{id:`dive`,text:`伴侶衝下去了，盯住被趕上來的那隻`,hint:`十秒的機會`,hunt:!0,wait:e=>e.mate.mode===`drive`,enter:e=>{!e.fallen&&!e.held&&(e.mate.set(`drive`),e.emit(`mateCall`))},marker:e=>e.lock?null:e.lone()??e.flockMark(),run:(e,t)=>{if(e.fallen||e.held)return!0;e.acc=!e.input.tuck&&e.falcon.tuck<.3&&e.falcon.pos.y<(e.lock?.p??e.flock.c).y+15?e.acc+t:0,e.stepT>6&&e.mate.mode===`circle`&&(e.acc>3||!e.lock&&!e.flock.birds.some(e=>e.st===`driven`))&&(e.emit(`retryDrive`),e.goto(`seek`))}},p4(`伴侶接走了，飛到牠正下方`,!1),c4(`接住牠拋下的獵物`,`保持在下方，迎上去`)];function p4(e,t){return{id:`pass`,cp:t,text:e,hint:`保持在下方二十公尺內`,enter:e=>{if(t){e.mate.mode===`off`&&e.mate.spawn(new e4(e.nest.x-60,e.nest.y+70,e.nest.z+90));let t=e.spare();e.mate.has=t,t.st=`held`,t.limp=1,e.mate.set(`bring`),e.emit(`mateCall`)}else e.fallen&&e.mate.set(`fetch`)},marker:e=>({p:e.mate.p,kind:`mate`}),bar:e=>Math.min(1,e.mate.hold/.8),run:e=>{if(e.held)return!0;if(!(e.mate.has||e.mate.mode!==`circle`)){if(e.fallen)return!0;t?e.give():e.goto(`seek`)}}}}var m4=e=>[...e?[]:[p4(`伴侶又帶回一隻，飛到牠下方接住`,!0)],{id:`pick`,cp:e,text:e?`帶上巢裡的存糧`:`接住獵物`,hint:`飛過去就能抓起`,enter:t=>{e&&!t.held&&!t.fallen&&t.give()},marker:e=>e.fallen?{p:e.fallen.p,kind:`prey`}:null,run:e=>{if(e.held)return!0;e.fallen||(e.give(),e.emit(`newFood`))}},{id:`lift`,text:`爬高，孩子會跟上來`,hint:`離地 100 公尺以上`,marker:()=>null,bar:e=>e.above/(100-40*e.help),run:e=>{if(!e.held)e.goto(`pick`);else return e.above>100-40*e.help&&!!e.kids.learner&&e.kids.learner.p.distanceTo(e.falcon.pos)<70+60*e.help}},{id:`drop`,text:`按「放手」，讓牠在空中接住`,act:`drop`,run:e=>{if(e.above<60-25*e.help)e.goto(`lift`);else return!e.held}},{id:`watch`,text:`看牠追上去`,run:e=>{if(e.kids.birds.some(e=>e.st===`eat`))return!0;!e.kids.target&&e.stepT>.5&&e.goto(`pick`)}}],h4=()=>[`飛到金鵰上方，收翅撞擊`,`別讓牠靠近巢，再一次`,`最後一擊`].map((e,t)=>({id:`eagle`,cp:!0,text:e,hint:t?``:`速度要超過 110`,marker:e=>e.over(e.eagle.p,32,`eagle`),run:e=>e.eagle.hp<=2-t,bar:e=>(3-e.eagle.hp)/3})),g4=e=>{e.danger=0,e.falcon.reset(e.nest.clone().add(new e4(70,66,0)),new e4(-1,.02,0),16),e.eagle.hp=3,e.eagle.spawn(`raid`,e.nest.clone().add(new e4(-200,26,14))),e.eagle.v.set(15,0,0),e.emit(`eagleSteal`)},_4=e=>{e.danger>=1&&e.fail(`金鵰攻占了巢穴`,`從牠上方收翅俯衝，速度夠快才擊得退`)},v4=290,y4=[{name:`乘風`,look:1,sub:`學會不拍翅膀也能飛高`,mood:`day`,season:`spring`,reward:`領地擴大到河谷`,rewardSub:`鷹眼開啟：能鎖定遠處的獵物`,easy:.85,par:200,goals:[t4.speed(200),t4.save(25)],start:e=>e.falcon.reset(new e4(e.nest.x-330,400,e.nest.z+420),new e4(.12,.02,-1),17),steps:[{id:`steer`,cp:!0,text:`左右推動，傾身轉彎`,hint:`steer`,enter:e=>e.meet(),run:(e,t)=>(e.acc+=Math.abs(e.input.x)>.45?t:0,e.acc>.9&&e.stepT>2.6||e.stepT>5.5),bar:e=>e.acc/.9},{id:`stoop`,cp:!0,text:`按住收翅，俯衝抓住牠`,hint:`tuck`,enter:e=>e.meet(),run:e=>!!e.held,bar:e=>e.giftK},{...s4(`把牠帶回巢`,!1),carry:!0,enter:e=>e.sweep()},{id:`find`,cp:!0,text:`往海鷗盤旋的地方飛`,hint:`牠們腳下有上升的熱空氣`,enter:e=>e.nearThermal(),marker:e=>({p:e.thermalMark(),kind:`thermal`}),run:e=>e.inThermal>.5},{id:`climb`,text:`繞著圈，讓熱氣流托你上去`,hint:`circle`,enter:e=>{e.baseY=e.falcon.pos.y,e.topY=Math.max(e.nest.y+55,Math.min(v4,e.baseY+120),e.baseY+45)},marker:e=>e.inThermal>.3?null:{p:e.thermalMark(),kind:`thermal`},run:e=>e.falcon.pos.y>e.topY,bar:e=>(e.falcon.pos.y-e.baseY)/Math.max(e.topY-e.baseY,20)},s4(`飛回巢`,!1)]},{name:`第一次俯衝`,look:1,sub:`雛鳥餓了，帶一隻鴿子回家`,mood:`warm`,season:`spring`,reward:`雛鳥長出羽毛`,rewardSub:`俯衝更快，領地延伸到森林。每日飛行也開啟了`,easy:.85,par:240,goals:[t4.first(),t4.speed(220)],start:e=>{e.crows.place(-640,330),r4(e,`pigeon`,1,235,52)},steps:[...l4(`pigeon`,6),s4(`帶獵物回巢`)]},{name:`風雨`,look:2,sub:`暴風雨來了，雛鳥等不了太久`,mood:`storm`,season:`summer`,reward:`雛鳥站上了崖邊`,rewardSub:`體力更持久，領地直到山脈`,easy:.7,par:420,food:!0,goals:[t4.quick(6),t4.safe()],start:e=>{e.crows.place(-560,420),e.food=.72,r4(e,`pigeon`,7,235,52,-.6)},always:(e,t)=>{if(e.food=Math.max(0,e.food-t/620),e.food<=0&&e.fail(`雛鳥撐不下去了`,`早點俯衝，節省拍翅的時間`),e.held&&e.eagle.mode===`off`&&e.stolen<1&&e.falcon.pos.distanceTo(e.nest)>260&&e.stepT>1.2){e.stolen++;let t=e.falcon;e.eagle.spawn(`steal`,t.pos.clone().addScaledVector(t.vel.clone().setY(0).normalize(),-210).add(new e4(40,70,30))),e.emit(`eagleSteal`)}},steps:[...l4(`pigeon`,7),s4(`帶獵物回巢`),...l4(`pigeon`,6),s4(`把第二隻帶回家`)]},{name:`守巢`,look:3,sub:`金鵰盯上了你的孩子`,mood:`dusk`,season:`summer`,reward:`牠們準備好了`,rewardSub:``,easy:.55,par:200,raid:!0,goals:[t4.quick(4),t4.speed(250)],start:g4,always:_4,steps:[...h4(),s4(`回到孩子身邊`,!1)]},{name:`樹冠線`,look:4,sub:`牠貼著樹梢逃，你也只能貼著樹梢追`,mood:`warm`,season:`autumn`,reward:`翅膀記住了森林`,rewardSub:`孩子們離巢了，下一章在河口的晨霧裡`,easy:.7,par:240,goals:[t4.clean(4),t4.quick(4)],start:e=>{i4(e,-62,846,3),e.kids.spawn(2,e.falcon.pos)},steps:[...u4(3),s4(`帶獵物回巢`)]},{name:`晨霧河口`,look:4,sub:`鴨群飛得又低又快，而且離不開水`,mood:`mist`,season:`autumn`,reward:`河口也是你的獵場`,rewardSub:`冬天快到了，伴侶在崖頂等你`,easy:.7,par:220,goals:[t4.speed(240),t4.low()],start:e=>r4(e,`duck`,15,285,86),steps:[...l4(`duck`,6),s4(`帶獵物回巢`)]},{name:`並肩`,look:4,sub:`雪停了，兩隻隼一起狩獵`,mood:`clear`,season:`winter`,reward:`默契`,rewardSub:`黃昏時，山谷裡會聚集上千雙翅膀`,easy:.75,par:330,goals:[t4.first(1),t4.quick(6)],start:e=>a4(e,6),steps:[...f4(6),s4(`一起回到崖上`)]},{name:`萬翅`,look:4,sub:`上千隻椋鳥像一團會呼吸的雲`,mood:`dusk`,season:`autumn`,reward:`牠們學會了`,rewardSub:``,easy:.75,par:480,goals:[t4.splits(3),t4.style(500)],start:e=>{o4(e),e.kids.spawn(2,e.falcon.pos)},steps:[...d4(),s4(`帶獵物回巢`),...m4(!0),...m4(!1),s4(`回到崖上，看牠們飛`,!1)]}],b4={name:`自由翱翔`,sub:`這片天空是你的`,mood:`warm`,season:`summer`,easy:.7,par:0,goals:[],start:e=>{e.crows.place(-640,330),e.eagle.spawn(`patrol`,new e4(200,420,300));let t=e.life;t.i===4&&e.kids.spawn(3,e.nest),t.i>=4&&(e.mate.spawn(new e4(e.nest.x+120,e.nest.y+90,e.nest.z+100)),t.i===5&&e.mate.set(`escort`)),t.s!==`summer`&&e.murmur.spawn(-690,380)},always:e=>{e.held&&e.eagle.mode===`patrol`&&e.stolen<1&&e.stepT>6&&e.falcon.pos.distanceTo(e.nest)>400&&(e.stolen=1,e.eagle.mode=`steal`,e.eagle.t=0,e.emit(`eagleSteal`)),e.held||(e.stolen=0,e.eagle.mode===`off`&&(e.eagle.mode=`patrol`))},steps:[...l4(null),s4(`帶獵物回巢`)]},x4={pigeon:{place:`河谷`,what:`從鴿群裡帶一隻回來`,par:150,no:[],start:(e,t)=>r4(e,`pigeon`,t%10,240,52),steps:e=>l4(`pigeon`,4+e%5)},duck:{place:`河口`,what:`攔下離不開水的綠頭鴨`,par:170,no:[],start:(e,t)=>r4(e,`duck`,13+t%4,290,86),steps:e=>l4(`duck`,3+e%8)},snipe:{place:`溼草地`,what:`跟上田鷸左右急轉的節奏`,par:170,no:[],start:(e,t)=>r4(e,`snipe`,t%6,220,52),steps:e=>l4(`snipe`,e%6)},chase:{place:`樹冠線`,what:`貼著樹梢追到林鴿`,par:180,no:[`save`,`low`,`speed`],start:(e,t)=>i4(e,[-62,130,322][t%3],[846,826,742][t%3],t),steps:e=>u4(e)},murmur:{place:`鳥群`,what:`衝散椋鳥，帶一隻回來`,par:190,no:[`save`],start:o4,steps:()=>d4()},pair:{place:`崖頂`,what:`和伴侶一趕一撲`,par:230,no:[`save`],start:(e,t)=>a4(e,[6,1,3,8][t%4]),steps:e=>f4(4+e%5)},teach:{place:`山坡`,what:`教孩子在空中接食`,par:200,no:[`first`,`save`],start:e=>e.kids.spawn(2,e.nest),steps:()=>[...m4(!0),...m4(!1)]},eagle:{place:`巢崖`,what:`趕走盯上巢的金鵰`,par:190,no:[`safe`,`first`,`save`],start:g4,steps:()=>h4()}},S4=`falcon-sky-1`,C4=[`岩角`,`海霧`,`長風`,`赤楊`,`早潮`,`星礁`,`白浪`,`松影`,`遠汀`,`初雪`,`流雲`,`石南`,`晚霞`,`細雨`,`北岬`,`銀波`,`青嵐`,`野莓`,`孤帆`,`月灣`,`雷聲`,`雲杉`,`飛沫`,`朝露`],w4=[{at:0,s:`spring`,look:0,name:`春・抱卵`,now:`三顆蛋，靜靜地等著`,next:`雛鳥破殼`},{at:3,s:`spring`,look:1,name:`春・絨毛`,now:`雛鳥睜開眼睛了`,next:`長大一圈`},{at:7,s:`summer`,look:2,name:`夏・長羽`,now:`絨毛底下冒出了羽管`,next:`站上崖邊`},{at:10,s:`summer`,look:3,name:`夏・練翅`,now:`幼鳥在崖邊拍著翅膀`,next:`第一次離巢`},{at:14,s:`autumn`,look:4,name:`秋・學飛`,now:`孩子們離巢了，跟著你學打獵`,next:`各自遠行`},{at:21,s:`winter`,look:4,name:`冬・相守`,now:`孩子們飛遠了，崖上剩下你和伴侶`,next:`新的春天`}];function T4(e){let t=Math.floor(e/28),n=e-t*28,r=w4.length-1;for(;w4[r].at>n;)r--;let i=w4[r],a=w4[r+1]?.at??28;return{...i,i:r,year:t+1,left:a-n,k:(n-i.at)/(a-i.at),from:i.at/28,all:n/28}}function E4(e,t){let n=T4(e.pts),r=[];for(let n=0;n<t;n++){e.pts++;let t=T4(e.pts),n=T4(e.pts-1);if((t.i!==n.i||t.year!==n.year)&&(r.push(t.i===0?`第 ${t.year} 年的春天`:t.now),t.i===4))for(let n=0;n<3;n++)e.fam.push({n:e.fam.length%C4.length,y:t.year})}return{from:n,to:T4(e.pts),news:r}}var e3=(e,t)=>n=>[Math.min(n.cnt[e]??0,t),t],t3=[{name:`野鴿的次級飛羽`,how:`帶回 3 隻鴿子`,icon:`flock`,kind:`pigeon`,cell:2,have:e3(`pigeon`,3)},{name:`綠頭鴨的翼鏡`,how:`帶回 2 隻綠頭鴨`,icon:`flock`,kind:`duck`,cell:2,have:e3(`duck`,2)},{name:`田鷸的尾羽`,how:`帶回 2 隻田鷸`,icon:`flock`,kind:`snipe`,cell:4,have:e3(`snipe`,2)},{name:`林鴿的初級飛羽`,how:`貼著樹冠追到 2 隻林鴿`,icon:`tree`,kind:`pigeon`,cell:0,have:e3(`runner`,2)},{name:`椋鳥的星點羽`,how:`從大群裡帶回 1 隻椋鳥`,icon:`swarm`,kind:`starling`,cell:4,have:e3(`starling`,1)},{name:`金鵰的初級飛羽`,how:`擊中金鵰 3 次`,icon:`eagle`,kind:`eagle`,cell:0,have:e3(`eagle`,3)},{name:`海鷗的初級飛羽`,how:`貼著水面掠過 5 次`,icon:`wave`,kind:`gull`,cell:0,have:e3(`skim`,5)},{name:`烏鴉的次級飛羽`,how:`甩開烏鴉群 2 次`,icon:`crow`,kind:`crow`,cell:2,have:e3(`crows`,2)},{name:`伴侶的尾羽`,how:`空中接食 2 次`,icon:`mate`,kind:`falcon`,cell:4,have:e3(`pass`,2)},{name:`孩子換下的第一根羽`,how:`教會 2 隻幼鳥空中接食`,icon:`family`,kind:`juvenile`,cell:0,have:e3(`teach`,2)},{name:`自己的初級飛羽`,how:`俯衝時速達到 320 公里`,icon:`tuck`,kind:`falcon`,cell:0,have:e=>[Math.min(Math.round(e.best),320),320]},{name:`走過四季的次級飛羽`,how:`陪家族走完一整年`,icon:`day`,kind:`falcon`,cell:2,have:e=>[Math.min(e.pts,28),28]}];function n3(e){let t=[];return t3.forEach((n,r)=>{if(e.fe>>r&1)return;let[i,a]=n.have(e);i>=a&&(e.fe|=1<<r,t.push(n))}),t}var r3=e=>t3.map((t,n)=>({f:t,i:n,h:t.have(e)})).filter(t=>!(e.fe>>t.i&1)).sort((e,t)=>t.h[0]/t.h[1]-e.h[0]/e.h[1])[0]??null,i3=[{name:`長翼`,sub:`滑翔省力，轉彎稍慢`,icon:`wLong`,up:`wing`,dn:`steer`,mod:{drag:.8,dive:.98,turn:.92,tire:.78}},{name:`尖翼`,sub:`俯衝更快，拍翅較累`,icon:`wSharp`,up:`tuck`,dn:`wing`,mod:{drag:1,dive:1.16,turn:1,tire:1.12}},{name:`闊尾`,sub:`轉彎靈活，俯衝稍慢`,icon:`wBroad`,up:`steer`,dn:`tuck`,mod:{drag:1.04,dive:.93,turn:1.24,tire:1}}],a3=L;function o3(e,t){let n=wv(e,t);return n<6||n>330||Ev(e,t)>.1?!1:Math.abs(wv(e+7,t)-wv(e-7,t))<6.5&&Math.abs(wv(e,t+7)-wv(e,t-7))<6.5}var s3=class{sheep=[];hares=[];doves=[];c=new a3;cv=new a3(1,0,0);on=!1;burst=0;S={x:0,z:0,on:!1,run:0,a:0};H={x:0,z:0,on:!1,a:0,run:0,w:0};r=u0(2027);t=0;look=0;give=0;side=1;fa=0;constructor(){let e=this.r,t=(t,n)=>{let r=e()*6.283,i=Math.sqrt(e())*t;return{x:0,y:-99,z:0,a:e()*6.283,v:0,h:0,ph:e()*6.283,ox:Math.cos(r)*i*1.5,oz:Math.sin(r)*i,size:.88+e()*.26,tone:n>.5&&e()<.12?.34:.86+e()*.14}};for(let e=0;e<36;e++)this.sheep.push(t(26,1));for(let e=0;e<9;e++)this.hares.push(t(17,0));for(let t=0;t<22;t++){let n=t*2.4,r=Math.sqrt(t/22)*13;this.doves.push({p:new a3,v:new a3(1,0,0),o:new a3(Math.cos(n)*r*1.3,(e()-.5)*7,Math.sin(n)*r),ph:e(),bank:0})}}get herdOn(){return this.S.on}get hareOn(){return this.H.on}get beat(){return this.t}reset(){this.S.on=this.H.on=this.on=!1,this.look=this.give=this.burst=0}site(e,t,n,r,i){let a=Math.atan2(e.vel.x,e.vel.z),o=this.r;for(let s=0;s<16;s++){let s=a+(o()-.5)*2*r,c=V(t,n,o()),l=e.pos.x+Math.sin(s)*c,u=e.pos.z+Math.cos(s)*c,d=0;for(let e=0;e<5;e++)o3(l+[0,16,-16,0,0][e],u+[0,0,0,16,-16][e])&&d++;if(d>=i)return[l,u]}return null}away(e,t,n,r){let i=t-e.pos.x,a=n-e.pos.z,o=Math.hypot(i,a),s=Math.hypot(e.vel.x,e.vel.z)||1;return o>r||o>90&&(i*e.vel.x+a*e.vel.z)/(o*s)<-.25}step(e,t,n,r){this.t+=e;let i=this.S,a=this.H,o=this.r,s=t.pos.y-W(t.pos.x,t.pos.z);if((this.look-=e)<0){if(this.look=.5,i.on&&this.away(t,i.x,i.z,760)&&(i.on=!1),a.on&&this.away(t,a.x,a.z,620)&&(a.on=!1),!i.on){let e=this.site(t,190,520,.5,3);if(e){i.on=!0,i.x=e[0],i.z=e[1],i.run=0,i.a=o()*6.283;for(let e of this.sheep)e.x=i.x+e.ox,e.z=i.z+e.oz,e.y=o3(e.x,e.z)?W(e.x,e.z):-99,e.v=e.h=0}}if(!a.on){let e=this.site(t,120,330,.42,3);if(e){a.on=!0,a.x=e[0],a.z=e[1],a.run=0,a.a=Math.atan2(t.vel.x,t.vel.z)+(o()-.5);for(let e of this.hares)e.x=a.x+e.ox,e.z=a.z+e.oz,e.y=W(e.x,e.z),e.v=e.h=0,e.a=a.a}}let e=wv(t.pos.x+t.vel.x*6,t.pos.z+t.vel.z*6)>8;this.on&&(n||this.away(t,this.c.x,this.c.z,620))&&(this.on=!1),!this.on&&!n&&e&&this.launch(t)}if(i.on){let n=i.x-t.pos.x,a=i.z-t.pos.z;Math.hypot(n,a,s)<95&&i.run<=0&&(i.run=3.2,i.a=Math.atan2(n,a)+(o()-.5)*.5,r(`herd`,{x:i.x,z:i.z})),i.run=Math.max(0,i.run-e);let c=H(0,.8,i.run);for(let t of this.sheep){if(t.y<-90)continue;let n=c>.05?i.a+Math.sin(t.ph*3)*.35:t.a+Math.sin(this.t*.13+t.ph*5)*.3*e,r=c>.05?6.4*c*(.8+.2*Math.sin(t.ph)):Math.sin(this.t*.21+t.ph*4)>.55?.32:0;t.v=U(t.v,r,3,e),t.a+=B(l0(n-t.a),-3.4*e,3.4*e),this.walk(t,e),t.h=t.v>1.5?Math.abs(Math.sin(this.t*11+t.ph))*.16:0}i.x+=Math.sin(i.a)*6*c*e,i.z+=Math.cos(i.a)*6*c*e}if(a.on){let n=a.x-t.pos.x,r=a.z-t.pos.z,i=Math.hypot(n,r),s=Math.hypot(t.vel.x,t.vel.z);i<230&&(a.run=2.5),a.run=Math.max(0,a.run-e);let c=H(0,1,a.run);if(a.w-=e,a.w<0){a.w=1+o()*1.3,this.side=-this.side,a.a=Math.atan2(t.vel.x,t.vel.z)+this.side*(.25+o()*.5);for(let e=1;e<7&&!o3(a.x+Math.sin(a.a)*45,a.z+Math.cos(a.a)*45);e++)a.a+=(e&1?1:-1)*e*.5}let l=B(s*.92-(i-70)*.05,11,21);for(let t of this.hares){t.v=U(t.v,l*c*(.93+.07*Math.sin(t.ph*7)),2.4,e),t.a+=B(l0(a.a+Math.sin(this.t*1.7+t.ph)*.16-t.a),-5*e,5*e),this.walk(t,e);let n=Math.sin(this.t*13+t.ph);t.h=t.v>2?Math.max(0,n)*.34:0}let u=0,d=0;for(let e of this.hares)u+=e.x,d+=e.z;a.x=u/this.hares.length,a.z=d/this.hares.length}if(this.on){let n=this.c,i=n.distanceTo(t.pos),a=Math.atan2(t.vel.x,t.vel.z);this.burst=Math.max(0,this.burst-e),this.give=i>34&&((n.x-t.pos.x)*t.vel.x+(n.z-t.pos.z)*t.vel.z)/(Math.hypot(n.x-t.pos.x,n.z-t.pos.z)*Math.hypot(t.vel.x,t.vel.z)+1)<.5?this.give+e:0,this.give>1.8&&this.burst<=0&&(this.on=!1,this.look=Math.min(this.look,.1)),this.fa+=e*.42;let o=Math.sin(this.fa)*1.1,s=t.pos.x+Math.sin(a+o*.42)*72,c=t.pos.z+Math.cos(a+o*.42)*72,l=Math.max(W(n.x+this.cv.x*3,n.z+this.cv.z*3),0),u=B(t.pos.y-17,l+14,l+190),d=12+B(Math.hypot(s-n.x,c-n.z)*.13,0,11),f=Math.hypot(s-n.x,u-n.y,c-n.z)||1;c3.set((s-n.x)/f,B((u-n.y)/f,-.45,.34),(c-n.z)/f).multiplyScalar(d),this.cv.lerp(c3,1-Math.exp(-1.3*e)),n.addScaledVector(this.cv,e),n.y<l+5&&(n.y=U(n.y,l+9,3,e)),i<26&&this.burst<=0&&(this.burst=4.5,r(`doves`,{p:n.clone(),v:t.speed,dive:t.speed>26||t.tuck>.4,near:!0}));let p=Math.atan2(this.cv.x,this.cv.z),m=Math.cos(p),h=Math.sin(p),g=1+2.6*H(0,1.2,this.burst)*H(4.5,3.6,this.burst)+1.3*H(0,2.5,this.burst);for(let r of this.doves){let i=r.o.x*g,a=r.o.z*g;c3.set(n.x+i*m+a*h,n.y+r.o.y*g+Math.sin(this.t*1.1+r.ph*9)*1.1,n.z-i*h+a*m).sub(r.p);let o=c3.length();if(c3.multiplyScalar(1.5),this.burst>3.2){l3.copy(r.p).sub(t.pos);let e=l3.length()||1;c3.addScaledVector(l3,26/e*H(34,8,e))}c3.addScaledVector(this.cv,1);let s=c3.length();s>25&&c3.multiplyScalar(25/s);let c=Math.atan2(r.v.x,r.v.z);r.v.lerp(c3,1-Math.exp(-(o>40?1.2:2.6)*e)),r.v.lengthSq()<36&&r.v.setLength(6),r.p.addScaledVector(r.v,e),r.bank=U(r.bank,B(l0(Math.atan2(r.v.x,r.v.z)-c)/Math.max(e,.001)*-.6,-1,1),5,e),r.ph+=e*(this.burst>0?2.1:1.45);let l=W(r.p.x,r.p.z)+.5;r.p.y<l&&(r.p.y=l)}}}launch(e){let t=Math.atan2(e.vel.x,e.vel.z),n=0,r=0,i=0;for(let a=0;a<8&&i<6;a++){let a=t+(this.r()-.5)*.8,o=150+this.r()*120;n=e.pos.x+Math.sin(a)*o,r=e.pos.z+Math.cos(a)*o,i=wv(n,r)}if(i<6)return;this.on=!0,this.burst=0,this.fa=this.r()*6.28,this.c.set(n,Math.max(i+1,e.pos.y-46),r);let a=Math.atan2(e.vel.x,e.vel.z);this.cv.set(Math.sin(a)*9,5,Math.cos(a)*9);for(let e of this.doves){e.p.set(n+e.o.x*.8,this.c.y+e.o.y*.3,r+e.o.z*.8);let t=W(e.p.x,e.p.z)+.4;e.p.y<t&&(e.p.y=t),e.v.copy(this.cv)}}walk(e,t){if(e.v<.02)return;let n=e.x+Math.sin(e.a)*e.v*t,r=e.z+Math.cos(e.a)*e.v*t,i=W(n,r);i<2||i-e.y>1.6*e.v*t+.4?e.a+=2.5*t:(e.x=n,e.z=r,e.y=i)}},c3=new a3,l3=new a3,u3=L,d3=class{motes=Array.from({length:5},()=>({p:new u3,on:!1,t:0}));lost=0;show=0;run=0;got=0;to=new u3;key=``;best=0;t=0;back=0;on=!1;wait=0;h=0;yaw=0;reset(){for(let e of this.motes)e.on=!1;this.lost=this.show=this.run=this.got=this.t=this.wait=0,this.key=``,this.on=!1}step(e,t){let n=t.falcon,r=t.cur,i=t.marker,a=t.mi+`:`+t.step,o=t.mi<=1&&!t.save.done,s=i&&(i.kind!==`mate`||r.id!==`pass`)&&!t.chasing&&!t.lock&&!t.fallen&&!n.perched?i.p:null,c=s?Math.hypot(s.x-n.pos.x,s.z-n.pos.z):0,l=r.id===`climb`&&n.thermal>.25,u=Math.atan2(n.vel.x,n.vel.z);if(this.yaw=U(this.yaw,B(l0(u-this.h)/Math.max(e,.001),-2,2),8,e),this.h=u,a!==this.key){this.key=a,this.best=c,this.t=0,this.on=!1;for(let e of this.motes)e.on=!1}s&&c>130?(c<this.best-15?(this.best=c,this.t=0):c>this.best+260?this.best=c-40:this.t+=c>this.best+25?e*2:e,this.t>5&&!this.on&&(this.on=!0,this.best=c)):this.t=0;let d=!!s&&i.kind===`eagle`&&r.id===`eagle`;if(d){let r=t.eagle.p,i=r.x-n.pos.x,a=r.z-n.pos.z,o=(i*n.vel.x+a*n.vel.z)/(Math.hypot(i,a)*Math.hypot(n.vel.x,n.vel.z)+.001);this.back=o<.72?this.back+e:0,this.on=this.back>1||this.on&&o<.93}else this.back=0;!d&&this.on&&(!s||c<130||c<this.best*.55&&this.t<1)&&(this.on=!1),this.lost=U(this.lost,+!!this.on,this.on?d?2.6:1.2:1.6,e),l?this.to.set(t2[0].x+n.vel.x*1.6,n.pos.y+62,t2[0].z+n.vel.z*1.6):s&&this.to.copy(s);let f=!!s&&c>45||l;this.show=U(this.show,l?.7:f?this.on?1:o||t.help>.4?.55:0:0,1.5,e);let p=0,m=null,h=Math.max(n.speed,9),g=5+6*Math.max(t.help,o?.45:0);for(let r of this.motes){if(!r.on)continue;r.t+=e;let i=f3.copy(r.p).sub(n.pos),a=i.length(),o=i.dot(n.vel)/h;a<g+h*e?(r.on=!1,this.run++,this.got++,n.stamina=Math.min(n.staminaMax,n.stamina+.06),t.emit(`mote`,{p:r.p.clone(),n:this.run}),this.wait=1):(a<g+13&&r.p.addScaledVector(i,-Math.min(1,e*2.6)),o<-6||r.t>16||!f?(r.on=!1,o<-6&&(this.run=0)):o>a*.77&&a<165&&(p++,a<h*2.4&&(m=r)))}if(this.wait-=e,!f||p>1||this.wait>0)return;this.wait=p?.5:.8;let _=t2[0],v=l&&Math.hypot(_.x-n.pos.x,_.z-n.pos.z)<26,y=l?B(h*1.9,32,62):B(h*2.6,40,80),b=B(n.vel.y/h,-.6,.4),x=l?0:B(this.to.y,n.pos.y-c*.5,n.pos.y+c*.22),S=B(this.yaw/h,-.045,.045),C=l?1/(Math.max(40,h*h/12)*(v?1.5:1)):1/46,w=this.h,T=n.pos.x,E=n.pos.z,D=0,ee=!1,O=this.motes.filter(e=>e!==m);for(let e of O)e.on=!1;O.forEach((e,t)=>{if(ee||l&&t>3)return;let r=h*1.25+y*(m?t+1:t);for(;D<r;){let e=(l?_.x:this.to.x)-T,t=(l?_.z:this.to.z)-E,n=l0(Math.atan2(e,t)-w);if(!l&&Math.hypot(e,t)<22){ee=!0;return}w+=V(S,B(n*.05,-C,C),H(h*.5,h*2.4,D))*5,T+=Math.sin(w)*5,E+=Math.cos(w)*5,D+=5}let i=B(D/Math.max(c,1)),a=b*Math.min(D,h*1.6)*.8;D<380&&this.put(e,T,l?n.pos.y+a+D*.16:V(n.pos.y-1+a,x,H(0,1,i)),E,l?10:15)})}put(e,t,n,r,i){e.p.set(t,Math.max(n,W(t,r)+i),r),e.on=!0,e.t=0}},f3=new u3,p3=L,m3=new p3,h3=new p3,g3=new p3,_3=e=>({id:e,k:`pigeon`,p:new p3,v:new p3(0,0,10),slot:new p3,r:[0,0,0],st:`gone`,phase:0,bank:0,limp:0,alert:0,jink:0,jv:1,cool:0,t:0,hide:!0,spin:0}),v3=class{q=_3(100);on=!1;run=!1;wind=1;close=0;lost=0;i=0;path=[];r=u0(7);spawn(e,t,n){this.r=u0(t+1);let r=Sv.river,i=this.r()*6.28,a=0,o=1e9;r.forEach((t,n)=>{if(t[0]<-1e3||t[0]>900)return;let r=Math.hypot(t[0]-e.x,t[1]-e.z);r<o&&(o=r,a=n)});let s=r[a][0]<-200?1:-1;this.path=[];let c=a,l=s;for(let e=0;e<46;e++){let t=r[B(c,1,r.length-2)],a=r[B(c+1,1,r.length-1)],o=r[B(c-1,0,r.length-2)],s=a[0]-o[0],u=a[1]-o[1],d=Math.hypot(s,u)||1,f=Math.sin(e*.85+i)*(78+46*Math.sin(e*.31+i*2));this.path.push([t[0]-u/d*f,t[1]+s/d*f]),c+=l*3,(t[0]<-1050&&l<0||t[0]>1e3&&l>0||Math.hypot(t[0]-Sv.nest[0],t[1]-Sv.nest[2])>n&&l>0&&t[0]>-600)&&(l=-l)}let u=this.q;u.p.set(this.path[0][0],W(this.path[0][0],this.path[0][1])+22,this.path[0][1]),u.v.set(this.path[1][0]-this.path[0][0],0,this.path[1][1]-this.path[0][1]).setLength(12),u.st=`run`,u.hide=!1,u.limp=u.jink=0,u.cool=1.5,u.t=0,this.i=1,this.on=!0,this.run=!1,this.wind=1,this.lost=this.close=0}off(){this.on=this.run=!1,this.q.st===`run`&&(this.q.hide=!0,this.q.st=`gone`)}get tired(){return this.wind<=0}step(e,t,n){let r=this.q;if(!this.on||r.st!==`run`)return;r.t+=e;let i=r.p.distanceTo(t.pos);if(!this.run){let t=r.t*.55,a=this.path[0];g3.set(a[0]+Math.cos(t)*30,0,a[1]+Math.sin(t)*30),g3.y=W(g3.x,g3.z)+24,r.bank=U(r.bank,d2(r.p,r.v,g3,11,1.2,8,e),6,e),r.phase+=e*3.4,i<135&&(this.run=!0,r.t=0,n(`flush`));return}let a=this.path[this.i];Math.hypot(a[0]-r.p.x,a[1]-r.p.z)<42&&(this.i=(this.i+1)%this.path.length);let o=Math.sin(r.t*1.5)*9+Math.sin(r.t*.67+2)*8;g3.set(a[0]-r.p.x,0,a[1]-r.p.z).normalize();let s=-g3.z,c=g3.x;g3.multiplyScalar(34).add(r.p),g3.x+=s*o,g3.z+=c*o;let l=Math.hypot(r.v.x,r.v.z)||1,u=r.v.x/l,d=r.v.z/l;g3.y=Math.max(e2(r.p.x+u*10,r.p.z+d*10),e2(r.p.x+u*26,r.p.z+d*26),e2(r.p.x+u*42,r.p.z+d*42)-3)+(this.tired?6.5:5.5),this.close=U(this.close,H(46,12,i),4,e),this.wind=B(this.wind+e*(i<46?-(.014+.056*H(46,10,i)):.01)),this.wind<=0&&r.alert<1&&(r.alert=1,n(`runnerTired`));let f=this.tired?18.5:26.2+B((30-i)*.17,0,3.4)-B((i-55)*.09,0,7);r.cool-=e,r.jink=Math.max(0,r.jink-e),!this.tired&&i<15&&r.cool<=0&&(r.jink=.5,r.jv=this.r()<.5?-1:1,r.cool=2.7+this.r(),n(`jink`,r));let p=d2(r.p,r.v,g3,f,1.35,10,e);if(r.jink>0){let t=r.v.length();h3.set(-r.v.z,0,r.v.x).normalize().multiplyScalar(r.jv*34*e),r.v.add(h3).setLength(t)}r.bank=U(r.bank,r.jink>0?r.jv*1.3:p,8,e),r.phase+=e*(this.tired?4.2:6.4);let m=W(r.p.x,r.p.z)+3;r.p.y<m&&(r.p.y=m,r.v.y=Math.max(r.v.y,2)),this.lost=i>210?this.lost+e:Math.max(0,this.lost-e*2)}},y3=class{soft=0;on=!1;n=1900;c=new p3;v=new p3;base=new p3;t=0;cool=0;splits=0;dense=0;p=new Float32Array(this.n*3);d=new Float32Array(this.n*3);s=new Float32Array(this.n*4);o=new Float32Array(this.n*3);ov=new Float32Array(this.n*3);q=new p3;B=new Float32Array(196);constructor(){let e=u0(77);for(let t=0;t<this.n;t++){let n=e()*2-1,r=e()*6.283,i=e()**.62,a=Math.sqrt(1-n*n);this.s.set([a*Math.cos(r)*i,n*i,a*Math.sin(r)*i,e()],t*4)}}spawn(e,t){this.base.set(e,W(e,t)+100,t),this.on=!0,this.t=0,this.cool=2,this.splits=0,this.o.fill(0),this.ov.fill(0),this.at(0,this.c),this.step(.001,null)}at(e,t){return t.set(this.base.x+Math.sin(e*.15)*105+Math.sin(e*.23+1)*30,this.base.y+Math.sin(e*.19)*15,this.base.z+Math.cos(e*.13)*92+Math.sin(e*.29)*24)}step(e,t,n){if(!this.on)return;this.t+=e,this.cool=Math.max(0,this.cool-e);let r=this.t;this.at(r-.75,this.v).sub(this.at(r-.85,this.c)).multiplyScalar(10);let i=0,a=t?H(9,32,t.speed):0,o=t?t.pos.x:1e6,s=t?t.pos.y:1e6,c=t?t.pos.z:1e6,l=t?t.vel.x:0,u=t?t.vel.y:0,d=t?t.vel.z:0,f=Math.exp(-1.3*e),p=this.B;for(let e=0;e<28;e++){let t=r-(e+.5)/28*1.7,n=this.at(t,this.q),i=e*7;p[i]=n.x,p[i+1]=n.y,p[i+2]=n.z,p[i+3]=25+11*Math.sin(t*.43),p[i+4]=9+6*Math.sin(t*.57+1),p[i+5]=17+8*Math.sin(t*.39+2),p[i+6]=t}for(let t=0;t<this.n;t++){let n=t*3,r=t*4,m=Math.min(27,this.s[r+3]*28|0)*7,h=p[m+6],g=p[m+3],_=p[m+4],v=p[m+5],y=h*.33+this.s[r]*.9,b=Math.cos(y),x=Math.sin(y),S=this.s[r]*g,C=this.s[r+1]*_+Math.sin(this.s[r]*3+h*1.7)*6,w=this.s[r+2]*v,T=p[m]+S*b-w*x+this.o[n],E=p[m+1]+C+this.o[n+1],D=p[m+2]+S*x+w*b+this.o[n+2],ee=T-o,O=E-s,k=D-c,te=ee*ee+O*O+k*k;if(te<1156){let t=Math.sqrt(te)+.1,r=(1-t/34)*(60+150*a)*e;this.ov[n]+=(ee/t+l*.012)*r,this.ov[n+1]+=(O/t*.8+u*.006)*r,this.ov[n+2]+=(k/t+d*.012)*r}let ne=ee-this.o[n],re=O-this.o[n+1],A=k-this.o[n+2];ne*ne+re*re+A*A<324&&i++;for(let t=0;t<3;t++)this.ov[n+t]=(this.ov[n+t]-this.o[n+t]*.75*e)*f,this.o[n+t]+=this.ov[n+t]*e;let ie=1/Math.max(e,.001),ae=(T-this.p[n])*ie,oe=(E-this.p[n+1])*ie,j=(D-this.p[n+2])*ie,se=Math.hypot(ae,oe,j);se>1&&se<120&&(this.d[n]+=(ae/se-this.d[n])*.2,this.d[n+1]+=(oe/se-this.d[n+1])*.2,this.d[n+2]+=(j/se-this.d[n+2])*.2),this.p[n]=T,this.p[n+1]=E,this.p[n+2]=D}this.dense=i,t&&n&&i>110-75*this.soft&&t.speed>25-12*this.soft&&this.cool<=0&&(this.cool=7,this.splits++,n(`split`,i))}},b3=class{p=new p3;v=new p3(0,0,13);bank=0;phase=0;flap=0;tuck=0;talons=0;mode=`off`;t=0;has=null;hold=0;soft=0;at=new p3;ang=0;spawn(e,t=`circle`){this.p.copy(e),this.v.set(0,0,13),this.at.copy(e),this.mode=t,this.t=0,this.has=null,this.hold=0}set(e){this.mode=e,this.t=0,this.hold=0}step(e,t,n,r,i,a){if(this.mode===`off`)return;this.t+=e;let o=14,s=1.1,c=0,l=g3;switch(this.mode){case`circle`:this.ang+=e*.32,l.set(this.at.x+Math.cos(this.ang)*44,this.at.y+Math.sin(this.t*.4)*4,this.at.z+Math.sin(this.ang)*44);break;case`escort`:{let e=Math.atan2(t.air.x,t.air.z);l.set(t.pos.x+Math.cos(e)*9+Math.sin(e)*5,t.pos.y+2.5,t.pos.z-Math.sin(e)*9+Math.cos(e)*5);let n=l.distanceTo(this.p);o=B(t.speed+(n-6)*.5,11,62),s=1.8,c=n>20?1:.3;break}case`drive`:{let e=this.p.distanceTo(n.c);l.copy(n.c).addScaledVector(n.cv,B(e/30,0,3)).setY(n.c.y-(e>60?16:0)),o=e>60?50:32,s=1.9,c=1,(e<24||this.t>16)&&(a(`driven`,n.drive(this.p)),this.at.copy(this.p).setY(Math.max(this.p.y,W(this.p.x,this.p.z)+50)),this.set(`circle`));break}case`fetch`:{if(!r||r.st===`held`||r.st===`gone`){this.at.copy(this.p),this.set(`circle`);break}let e=this.p.distanceTo(r.p);l.copy(r.p).addScaledVector(r.v,B(e/40,0,1.6)),r.st===`down`&&(l.y+=.4),o=V(16,46,H(8,120,e)),s=2.6,c=1,(e<2.6||e<6&&r.st===`down`)&&(r.st=`held`,r.limp=1,this.has=r,this.set(`bring`),a(`mateHas`));break}case`bring`:{this.ang+=e*.23,l.set(i.x-120+Math.cos(this.ang)*95,i.y+62,i.z+40+Math.sin(this.ang)*95),o=this.p.distanceTo(l)>160?21:13.5,c=.5;let n=this.p.distanceTo(t.pos),r=this.p.y-t.pos.y,s=this.has&&n<24+16*this.soft&&r>.5&&r<18+12*this.soft&&!t.perched;if(this.hold=s?this.hold+e:Math.max(0,this.hold-e*.7),this.hold>.8&&this.has){let e=this.has;e.st=`fall`,e.t=0,e.v.copy(this.v).multiplyScalar(.9),e.v.y=1,this.has=null,a(`passDrop`,e),this.at.copy(this.p),this.set(`circle`)}}}let u=W(l.x,l.z)+7;l.y<u&&(l.y=u),this.bank=U(this.bank,d2(this.p,this.v,l,o,s,this.mode===`escort`?22:14,e),6,e);let d=W(this.p.x,this.p.z)+3;this.p.y<d&&(this.p.y=d,this.v.y=Math.max(this.v.y,3)),this.flap=U(this.flap,Math.max(c,this.v.y>1.5?.8:0),4,e),this.phase+=e*V(8,29,this.flap),this.tuck=U(this.tuck,this.v.y<-11?.8:0,4,e),this.talons=U(this.talons,this.mode===`fetch`&&r&&this.p.distanceTo(r.p)<14?1:this.has?.2:0,6,e),this.has&&(this.has.p.copy(this.p),this.has.p.y-=.25,this.has.v.copy(this.v))}},x3=class{birds=[0,1,2].map(e=>({p:new p3,v:new p3(0,0,13),bank:0,phase:e*2,flap:0,st:`off`,t:0,has:null,fed:!1,id:e}));get n(){return this.birds.filter(e=>e.st!==`off`).length}off(){for(let e of this.birds)e.st=`off`,e.has=null,e.fed=!1}spawn(e,t){this.off();for(let n of this.birds)n.id<e&&(n.st=`follow`,n.t=0,n.p.copy(t).add(m3.set(-8-n.id*7,3+n.id*2,(n.id-1)*9)),n.v.set(-8,0,-9))}get learner(){return this.birds.find(e=>e.st===`follow`&&!e.fed)??null}step(e,t,n,r,i,a){for(let o of this.birds){if(o.st===`off`)continue;o.t+=e;let s=14,c=1.4,l=.3,u=g3;if(o.st===`follow`){let e=Math.atan2(n.air.x,n.air.z),i=[-1,1,-1.6][o.id]*(8+2.5*Math.sin(t*.5+o.id)),d=11+o.id*6;u.set(n.pos.x+Math.cos(e)*i-Math.sin(e)*d,n.pos.y+1.5+Math.sin(t*.8+o.id*2)*2,n.pos.z-Math.sin(e)*i-Math.cos(e)*d);let f=u.distanceTo(o.p);s=B((n.perched?12:n.speed)+(f-8)*.4,10,48),c=1.7,l=f>12||n.vel.y>1?1:.35,r&&r.st===`fall`&&!o.fed&&r===this.target&&o===this.pick&&(o.st=`catch`,o.t=0,a(`kidGo`,o))}else if(o.st===`catch`){let e=this.target;if(!e||e.st!==`fall`){o.st=`follow`,o.t=0,this.target=null,a(`kidMiss`,o);continue}let n=o.p.distanceTo(e.p);u.copy(e.p).addScaledVector(e.v,B(n/26,0,1.4)),u.x+=Math.sin(t*3+o.id)*B(n*.1,0,3),s=o.t<1?13:24,c=2.1,l=1,n<2.2&&(e.st=`held`,e.limp=1,o.has=e,o.st=`eat`,o.t=0,o.fed=!0,this.target=null,a(`kidCatch`,o))}else u.set(i.x-30,i.y+26,i.z+24),s=15,l=.8,(o.p.distanceTo(u)<45||o.t>45)&&(o.has&&=(o.has.st=`gone`,o.has.hide=!0,o.has.t=0,null),o.st=`follow`,o.t=0);let d=W(u.x,u.z)+9;u.y<d&&(u.y=d);let f=Math.sin(t*1.9+o.id*2.1)*.16;o.bank=U(o.bank,d2(o.p,o.v,u,s,c,15,e)+f,6,e);let p=W(o.p.x,o.p.z)+3;o.p.y<p&&(o.p.y=p,o.v.y=Math.max(o.v.y,3)),o.flap=U(o.flap,l,4,e),o.phase+=e*V(9,30,o.flap),o.has&&(o.has.p.copy(o.p),o.has.p.y-=.22)}}target=null;pick=null;drop(e){return this.target=e,this.pick=this.birds.filter(e=>e.st===`follow`&&!e.fed).sort((t,n)=>t.p.distanceToSquared(e.p)-n.p.distanceToSquared(e.p))[0]??null,this.pick}},S3=L,C3=[1500,2300,3100,3700],w3=()=>({flap:0,bumps:0,miss:0,hits:0,low:0,skim:0,hurt:0,splits:0,style:0}),T3=class{save;falcon=new x2;flock=new h2;eagle=new _2;crows=new v2;runner=new v3;murmur=new y3;mate=new b3;kids=new x3;extra=[_3(200),_3(201),_3(202)];input={x:0,y:0,tuck:!1,brake:!1};trail=new d3;meadow=new s3;topY=290;baseY=150;nest=new s2(Sv.nest[0]-6.5,Sv.nest[1],Sv.nest[2]);phase=`title`;t=0;real=0;phaseT=0;scale=1;slow=0;freeze=0;mission=y4[0];mi=0;plan=null;step=0;stepT=0;acc=0;landed=!1;delivered=0;food=.5;danger=0;stolen=0;flights=0;lock=null;cand=null;candT=0;held=null;fallen=null;lead=new S3;ttc=99;lockDist=0;eagleLock=!1;topSpeed=0;missT=0;out=0;failWhy=``;failTip=``;tries=0;leaves=0;near2=99;st=w3();chain=0;res=null;near=1e9;missC=0;wasBrake=!1;dive={on:!1,y0:0,min:99,top:0};skimT=0;chainT=0;brushT=0;threadT=0;fast=!1;soft=0;events=[];constructor(e){this.save=e,this.applyUpgrades()}emit=(e,t)=>{this.events.push([e,t])};get kmh(){return this.falcon.speed*3.6}get inThermal(){return this.falcon.thermal}get above(){let e=this.falcon.pos;return e.y-W(e.x,e.z)}get life(){return T4(this.save.pts)}t0=0;get cur(){return this.mission.steps[Math.min(this.step,this.mission.steps.length-1)]}get marker(){return this.phase===`fly`?this.cur.marker?.(this)??null:null}get radius(){return Math.max(this.mission.reach??0,C3[Math.min(this.save.stage,3)])}get free(){return this.mi===100}get daily(){return this.mi===101}get chasing(){return this.phase===`fly`&&!!this.cur.chase&&this.runner.run&&!this.held}missionOf(e){return e===101&&this.plan?this.plan.mission:y4[e]??b4}applyUpgrades(){let e=this.save.stage,t=this.falcon;t.staminaMax=e>=6?1.4:e>=3?1.3:e>=1?1.12:1,t.tuckPower=e>=7?1.18:e>=2?1.12:1,t.mod={...(this.save.done||this.mi>=100?i3[this.save.trait]??i3[1]:{mod:{drag:1,dive:1,turn:1,tire:1}}).mod},this.tire=t.mod.tire}tire=1;tm=new S3;mk=new S3;thermalMark(){let e=t2[0];return this.tm.set(e.x+12,Math.max(this.falcon.pos.y+14,wv(e.x,e.z)+90),e.z)}nearThermal(){let e=this.falcon,t=t2[0];if(!t)return;let n=Math.atan2(e.vel.x,e.vel.z),r=e.pos.x+B(e.vel.x*1.5,-70,70),i=e.pos.z+B(e.vel.z*1.5,-70,70),a=1e9,o=t.x,s=t.z;for(let t=0;t<21;t++)for(let c of[120,150,180,215,260]){let l=(t&1?-1:1)*Math.ceil(t/2)*.3,u=r+Math.sin(n+l)*c,d=i+Math.cos(n+l)*c,f=-99,p=-99;for(let e=0;e<8;e++){let t=e*.785;f=Math.max(f,W(u+Math.sin(t)*48,d+Math.cos(t)*48)),p=Math.max(p,W(u+Math.sin(t)*150,d+Math.cos(t)*150))}let m=Math.abs(l)*62+Math.abs(c-150)*.5+Math.max(0,f-e.pos.y+25)*3+(p<30?160:0)+(Math.hypot(u-this.nest.x,d-this.nest.z)>this.radius-200?400:0);m<a&&(a=m,o=u,s=d)}t.x=o,t.z=s}over(e,t,n){let r=this.falcon.pos,i=1-H(t,t+25,r.y-e.y),a=r.x-e.x,o=r.z-e.z,s=Math.hypot(a,o)||1,c=i*115/s;return{p:this.mk.set(e.x+a*c,e.y+(t+22)*i,e.z+o*c),kind:n}}clearMark(e,t){let n=this.falcon.pos,r=Math.hypot(e.x-n.x,e.z-n.z),i=e.y,a=0;if(r>130)for(let t=1;t<9;t++){let r=t/10,o=W(n.x+(e.x-n.x)*r,n.z+(e.z-n.z)*r)+20;a=Math.max(a,o),i=Math.max(i,n.y+(o-n.y)/r)}return{p:this.mk.set(e.x,Math.max(e.y,Math.min(i,a+14+40*H(200,900,r))),e.z),kind:t}}overMark(){return this.over(this.flock.c,this.flock.k.id===`duck`?105:62,`flock`)}flockMark(){return{p:this.flock.c,kind:`flock`}}lone(){let e=this.falcon.pos,t=null,n=1e9;for(let r of this.flock.birds)if(!r.hide&&(r.st===`driven`||r.st===`flee`)){let i=r.p.distanceTo(e);i<n&&(n=i,t=r)}return t?{p:t.p,kind:`prey`}:null}goto(e){e===`seek`&&this.cur.id===`dive`&&this.flub++;let t=Math.min(this.step,this.mission.steps.length-1);for(;t>0&&this.mission.steps[t].id!==e;)t--;this.mission.steps[t].id===e&&t!==this.step&&(this.step=t,this.enter())}enter(){this.stepT=this.acc=0,this.landed=!1,this.cur.enter?.(this),this.emit(`step`,this.cur)}ensure(e,t){let n=this.flock;n.active&&n.k.id===e&&n.birds.some(e=>!e.hide)||(n.off(),n.spawn(this.near0(e,t<0?Math.floor(Math.random()*9):t+this.tries),e))}near0(e,t){let n=f2[e].route,r=this.falcon.pos,i=n.map(e=>Math.hypot(e[0]-r.x,e[1]-r.z));return n.map((e,t)=>[Math.abs(i[t]-620)+(i[(t+1)%n.length]>i[t]?160:0),t]).sort((e,t)=>e[0]-t[0])[t%4][1]}spare(){let e=this.extra.find(e=>e.st===`gone`)??this.extra[0];return Object.assign(e,{st:`held`,hide:!1,limp:1,t:0}),e}gift=null;giftK=0;gr=new S3;giftS=!1;get prize(){return this.gift&&this.cur.id===`stoop`?this.gift:null}meet(){if(this.gift||this.held)return;let e=this.spare(),t=this.falcon;e.k=`pigeon`,e.st=`stray`,e.limp=0,this.gift=e,this.giftK=0,this.giftS=!1,E3.copy(t.vel).setY(0).normalize(),this.gr.set(E3.x*-7-E3.z*1.5,2.4,E3.z*-7+E3.x*1.5),e.p.copy(t.pos).add(this.gr),e.v.copy(t.vel)}lure(e){let t=this.gift;if(!t)return;let n=this.falcon,r=this.cur.id===`stoop`,i=E3.copy(n.vel).normalize(),a=Math.hypot(i.x,i.z)||1;r&&(this.giftK=Math.min(1,this.giftK+e/3*(n.tuck>.35?1:.4*H(3,6,this.stepT))));let o=this.giftK,s=(8.5+22*o)*(1-o)+.8,c=s*(1-H(.6,.95,o)),l=-i.z/a,u=i.x/a,d=Math.sin(this.t*1.5)*.17*c;e6.set(i.x/a,-.24,i.z/a).normalize().lerp(i,H(0,.45,o)).normalize().multiplyScalar(s),e6.x+=l*d,e6.z+=u*d,e6.y+=Math.sin(this.t*2.3)*.06*c;let f=t6.copy(this.gr);this.gr.lerp(e6,1-Math.exp(-(r||this.t0>.9?V(1.7,16,o*o):0)*e)),t.v.copy(n.vel).addScaledVector(f.sub(this.gr),-.6/Math.max(e,1e-4)),t.p.copy(n.pos).add(this.gr);let p=W(t.p.x,t.p.z)+3;t.p.y<p&&(t.p.y=p),t.phase+=e*V(5.2,8,o),t.bank=U(t.bank,-Math.cos(this.t*1.5)*.5*(1-o),5,e),r&&(o>.87&&!this.giftS&&(this.giftS=!0,this.slow=1.5,this.emit(`slowmo`)),o<1||(this.gift=null,t.st=`held`,t.limp=1,this.held=t,n.carry=1,n.invuln=1,this.slow=Math.max(this.slow,1),this.freeze=.1,this.save.prey++,this.st.hits++,this.count(`pigeon`),this.emit(`hit`,{p:n.pos.clone().addScaledVector(i,1.2),v:n.vel.clone().multiplyScalar(1.5),kmh:this.kmh,closing:14,k:`pigeon`,gift:!0}),this.emit(`grab`),this.style(`第一隻`,100)))}wind=0;glimT=0;sweep(){this.glimT=this.stepT===0&&this.slow>0?1.05:.01,this.wind=0}approach(){let e=this.falcon,t=this.nest,n=-Math.PI/2+B(l0(Math.atan2(e.pos.x-t.x,e.pos.z-t.z)+Math.PI/2),-.9,.9),r=Math.sin(n),i=Math.cos(n),a=t.y+46;for(let e=60;e<=200;e+=20)a=Math.max(a,W(t.x+r*e,t.z+i*e)+24);e.reset(E3.set(t.x+r*185,a,t.z+i*185),e6.set(-r,-.08,-i),21),e.carry=1,this.slow=this.freeze=0,this.scale=1,this.guard=this.demo=0,this.wind=1,this.trail.reset(),this.emit(`glimpse`)}give(){let e=this.spare();e.p.copy(this.falcon.pos),this.held=e,this.fallen=null,this.falcon.carry=1}begin(e,t=!1,n){this.mi!==e&&(this.tries=0),this.mi=e,this.mission=this.missionOf(e),this.phase=`fly`,this.phaseT=0,this.step=0,this.held=this.fallen=this.lock=this.cand=this.gift=null,this.giftK=0,this.delivered=0,this.food=.5,this.danger=0,this.stolen=0,this.topSpeed=0,this.slow=this.freeze=0,this.scale=1,this.out=0,this.missT=0,this.t0=0,this.falcon.dist=0,this.glimT=this.wind=0,this.st=w3(),this.chain=0,this.chainT=0,this.res=null,this.near=1e9,this.dive.on=!1,this.fast=!1,this.leaves=0,this.soft=0,this.help=this.idle=this.guard=this.downT=this.maxStep=this.hardT=this.flail=0,this.flub=this.swoop=this.nag=this.demo=this.demoX=this.noTuck=0,this.falls=Math.min(this.tries,2),this.flock.off(),this.eagle.mode=`off`,this.crows.mode=`off`,this.runner.off(),this.runner.q.st=`gone`,this.runner.q.hide=!0,this.murmur.on=!1,this.mate.mode=`off`,this.mate.has=null,this.kids.off(),this.kids.target=null;for(let e of this.extra)e.st=`gone`,e.hide=!0;this.applyUpgrades();let r=this.falcon;r.carry=0,r.reset(this.nest.clone().add(new S3(-14,9,0)),new S3(-.62,.1,-.78),t?15:13),r.flapping=1,function(){let e=t2[0];e&&r2.length&&(e.x=r2[0],e.z=r2[1])}(),this.trail.reset(),this.meadow.reset(),this.mission.start?.(this),this.emit(`mission`,this.mission),n&&this.resume(n),this.enter();{let e=this.marker?.p,n=this.nest;if(e&&r.pos.distanceTo(n)<40){let i=-Math.PI/2+B(l0(Math.atan2(e.x-n.x,e.z-n.z)+Math.PI/2),-1.25,1.25);r.reset(r.pos.clone(),new S3(Math.sin(i),.1,Math.cos(i)),t?15:13),r.flapping=1}}}resume(e){let t=this.mission.steps,n=B(Math.floor(e.s),0,t.length-1);for(;n>0&&!t[n].cp;)n--;if(this.step=this.maxStep=n,this.t0=Math.max(0,e.t),t[n].id===`home`&&(this.mi||n>2)&&this.falcon.reset(new S3(this.nest.x-330,this.nest.y+130,this.nest.z+420),new S3(.5,0,-.8),18),t[n].id===`find`&&this.falcon.reset(new S3(this.nest.x-200,this.nest.y+95,this.nest.z+330),new S3(.25,.02,-.95),17),t[n].carry&&(this.give(),this.delivered=t.slice(0,n).filter(e=>e.id===`home`).length),this.mission.raid){let e=t.slice(0,n).filter(e=>e.id===`eagle`).length;this.eagle.hp=3-e,e>2&&(this.eagle.mode=`off`)}}fail(e,t=``){this.phase===`fly`&&(this.phase=`fail`,this.phaseT=0,this.failWhy=e,this.failTip=t,this.tries++,this.emit(`fail`,e))}style(e,t){this.chain=this.chainT>0?Math.min(this.chain+1,5):1,this.chainT=9;let n=Math.round(t*(1+(this.chain-1)*.25));this.st.style+=n,this.emit(`style`,{name:e,p:n,chain:this.chain})}count(e,t=1){this.save.cnt[e]=(this.save.cnt[e]??0)+t}update(e){let t=Math.min(e,.05);if(this.real+=t,this.phaseT+=t,this.freeze>0)this.freeze-=t,this.scale=.02;else{let e=this.slow>0?.27:1;this.slow=Math.max(0,this.slow-t),this.scale=U(this.scale,e,this.slow>0?14:7,t)}this.glimT>0&&this.phase===`fly`&&(this.glimT-=t)<=0&&this.approach();let n=t*this.scale;if(this.t+=n,this.phase===`fly`){let e=Math.max(1,Math.ceil(n/.017));for(let t=0;t<e&&this.phase===`fly`;t++)this.tick(n/e)}else this.phase!==`title`&&(this.flock.active&&this.flock.step(n,this.t,this.falcon,null,99,1,this.emit),this.eagle.step(n,this.t,this.falcon,this.nest,()=>{}))}tick(e){if(this.downT>0){if((this.downT-=e)<=0)this.recover();else{this.flock.step(e,this.t,this.falcon,null,99,this.mission.easy,this.emit);return}}let t=this.falcon,n=this.input,r=this.st;this.stepT+=e,this.t0+=e,this.missC-=e,this.chainT-=e;let i={x:n.x,y:n.y,tuck:n.tuck,brake:n.brake},a=this.nest.x-t.pos.x,o=this.nest.z-t.pos.z,s=Math.hypot(a,o);if(s>this.radius){this.out+=e,this.out>0&&this.out-e<=0&&this.emit(`border`);let n=l0(Math.atan2(a,o)-Math.atan2(t.air.x,t.air.z));i.x=V(i.x,B(-n*2,-1,1),H(0,320,s-this.radius))}else this.out=Math.min(this.out,0);if(this.trail.step(e,this),this.guide(e,i),this.wind>0){let e=Math.max(s,20);i.x=B(-this.off(this.nest.x,this.nest.z)*2.2+n.x*.22,-1,1),i.y=B((Math.atan2(this.nest.y+12+e*.1-t.pos.y,e)-Math.asin(B(t.vel.y/Math.max(t.speed,1),-1,1)))*2.4+n.y*.12,-.6,1),i.tuck=i.brake=!1}t.pos.y>830&&(i.y=Math.min(i.y,V(1,-.2,H(830,880,t.pos.y)))),t.perched&&t.pos.distanceTo(this.nest)>20&&(Math.hypot(i.x,i.y)>.3||i.tuck)&&this.stepT>.3&&(t.takeoff(t.vel.lengthSq()>.1?t.vel:this.tm.set(-a,0,-o).lengthSq()>1?this.tm.set(a,0,o):this.tm.set(-1,0,0)),this.emit(`takeoff`)),this.cur.act===`drop`&&this.held&&(n.brake&&!this.wasBrake&&this.letGo(),i.brake=!1),this.wasBrake=n.brake;{let r=this.cur.id===`home`?s:this.cur.id===`seek`||this.cur.id===`find`?this.marker?.p.distanceTo(t.pos)??0:this.cur.id===`dive`&&!this.fallen&&!this.held?this.flock.c.distanceTo(t.pos)+200:0;t.boost=U(t.boost,H(this.cur.id===`home`?150:380,this.cur.id===`home`?380:620,r),2,e);let i=this.marker?.p??(this.cur.id===`dive`?this.lock?.p:null),a=i&&Math.hypot(i.x-t.pos.x,i.z-t.pos.z)||1;t.tail.set(i?(i.x-t.pos.x)/a:0,0,i?(i.z-t.pos.z)/a:0).multiplyScalar(this.wind>0?n.tuck?18:11:t.boost*(t.tuck>.3?0:9))}let c=this.cur;if(this.locking(e,i),t.boon=c.id===`climb`||c.id===`lift`?.35+this.help:this.help*.5,(c.id===`seek`||c.id===`dive`)&&this.flock.active&&!this.flock.stay&&this.stepT>12&&this.flock.c.distanceTo(t.pos)<800&&this.flock.loiter(),t.mod.tire=this.tire*(1-.8*this.help),t.safe=this.chasing?1:this.mission.raid&&t.pos.distanceToSquared(this.nest)<8100?2:0,this.chasing&&!t.perched?this.hug(i,e):this.soft=Math.max(0,this.soft-e),t.step(e,i,this.t,{crash:e=>this.crash(e),bump:e=>{r.bumps++,this.emit(`bump`,e)},splash:()=>this.emit(`splash`),perch:()=>this.emit(`perch`),flap:()=>this.emit(`flap`)}),this.phase!==`fly`||this.downT>0)return;this.lure(e),this.topSpeed=Math.max(this.topSpeed,t.speed),this.save.best=Math.max(this.save.best,this.kmh),t.flapping>.4&&(r.flap+=e),this.tricks(e),this.flock.step(e,this.t,t,this.lock,this.ttc,V(this.mission.easy,1.2,this.help*.85),this.emit),this.crows.step(e,this.t,t,this.emit),this.meadow.step(e,t,this.flock.active||this.murmur.on||this.chasing||!!this.mission.raid||!!this.held&&this.mi!==0||!!this.gift||!!this.fallen,this.emit),this.eagle.ease=Math.min(this.tries,3)*.8+this.help*3+(this.rookie?1.2:0),this.eagle.soft=this.mate.soft=this.murmur.soft=this.help,this.danger=B(this.danger+this.eagle.step(e,this.t,t,this.nest,this.emit)/(60+16*(3-this.eagle.hp)+22*Math.min(this.tries,3))-(this.eagle.mode===`raid`?0:e/60)),this.runner.step(e,t,this.emit),this.murmur.step(e,t,this.emit),this.murmur.on&&this.flock.k.id===`starling`&&this.flock.c.copy(this.murmur.c),this.mate.step(e,t,this.flock,this.fallen,this.nest,this.emit),this.kids.step(e,this.t,t,this.kids.target,this.nest,this.emit);for(let t of[...this.extra,this.runner.q])(t.st===`fall`||t.st===`down`)&&(t.t+=e,m2(t,e,this.t,this.emit));if(this.react(),this.prey(e),t.stamina<=0&&t.speed<7&&t.agl<2&&wv(t.pos.x,t.pos.z)<0&&this.crash(`體力耗盡，落入海中`),this.mission.always?.(this,e),this.phase!==`fly`)return;let l=Math.hypot(t.pos.x-this.nest.x,t.pos.z-this.nest.z),u=t.pos.y-this.nest.y,d=this.cur.id===`home`;l<50&&u>-32&&u<125&&d&&this.stepT>.5&&this.glimT<=0&&this.arrive(),this.phase===`fly`&&this.cur.run(this,e)&&this.next()}next(){this.step>=this.mission.steps.length-1||(this.step++,this.emit(`stepDone`),this.enter())}react(){for(let e=0;e<this.events.length;e++){let t=this.events[e];if(t[2])continue;t[2]=!0;let n=t[1];switch(t[0]){case`mateHas`:this.fallen=null;break;case`passDrop`:this.fallen=n;break;case`kidCatch`:this.count(`teach`),this.fallen=null,this.style(`學會了`,120);break;case`kidMiss`:if(!this.held&&n){let e=this.extra.concat(this.flock.birds,this.runner.q).find(e=>(e.st===`fall`||e.st===`down`)&&!e.hide);this.fallen=e??null}break;case`split`:this.st.splits++,this.style(`衝散鳥群`,60),this.cur.id===`split`&&this.flock.burst(this.falcon.pos,E3.copy(this.falcon.vel).setY(this.falcon.vel.y*.3).normalize());break;case`eagleDive`:this.flub+=.8;break;case`eagleHit`:this.flub*=.5,this.count(`eagle`),this.freeze=.07,this.style(`擊退金鵰`,100);break;case`eagleGrab`:if(this.st.hurt++,this.held){let e=this.held;e.st=`fall`,e.t=0,e.v.copy(this.falcon.vel).multiplyScalar(.4),this.held=null,this.fallen=e,this.falcon.carry=0,this.emit(`dropped`)}break;case`peck`:this.st.hurt++;break;case`doves`:n.dive&&this.style(`衝散野鴿`,40);break;case`crowsGone`:this.falcon.perched||this.count(`crows`)}}}letGo(){let e=this.held,t=this.falcon;e.st=`fall`,e.t=0,e.v.copy(t.vel).multiplyScalar(.55),this.held=null,t.carry=0,this.kids.drop(e)||(this.fallen=e),this.emit(`letGo`,e)}help=0;idle=0;guard=0;downT=0;falls=0;maxStep=0;hardT=0;flail=0;get dist2(){return this.runner.q.p.distanceTo(this.falcon.pos)}fx=0;fy=0;swoop=0;flub=0;nag=0;nagK=``;demo=0;demoX=0;noTuck=0;puff=!1;dip=0;wide=!1;guide(e,t){this.coach(e);let n=this.falcon,r=this.cur,i=Math.hypot(t.x,t.y)<.12&&!t.tuck&&!t.brake;this.idle=i?this.idle+e:0,this.step>this.maxStep?(this.maxStep=this.step,this.hardT*=.4,this.falls=Math.max(0,this.falls-1)):this.hardT+=e;{let t=this.input.x,n=this.input.y,r=Math.hypot(t,n);this.flail=Math.max(0,this.flail-e*.2),r>.4&&(t*this.fx+n*this.fy)/r<.3&&(this.fx=t/r,this.fy=n/r,this.flail=Math.min(this.flail+1,9))}let a=this.mi<=1&&!this.save.done;if(this.help=B(H(2,6,this.flail)*H(12,40,this.hardT)*.5+(a?.3:this.mi<=3&&!this.save.done?.12:0)+this.falls*.25+B((this.hardT-(a?18:45))/(a?50:100))*.6+Math.min(this.st.miss*.06+this.flub*.13,.5)),n.perched){this.idle>3&&this.stepT>3&&n.pos.distanceTo(this.nest)>20&&(t.x=.5);return}let o=this.help,s=(r.id===`pass`?n6.copy(this.mate.v).multiplyScalar(B(n.pos.distanceTo(this.mate.p)/22,.3,2.5)).add(this.mate.p).setY(this.mate.p.y-13):this.marker?.p)??this.lock?.p??(this.chasing?this.runner.q.p:null),c=H(1,2.4,this.idle),l=r.id===`dive`&&!this.fallen&&!this.held&&s?(this.flock.k.id===`duck`?66:this.flock.k.id===`starling`?16:46)*(1-H(.3,.9,-this.input.y)):0,u=this.trail.lost*(this.rookie||this.flail>2?.8:0),d=Math.max(c,u,o>.35?Math.min((o-.2)*1.2,.9):0);(o>.5||u>.5)&&t.tuck&&[`find`,`climb`,`seek`].includes(r.id)&&!(s&&n.pos.y>s.y+15)&&(t.tuck=!1),r.id===`climb`&&this.rookie?(t.y<0&&(t.y*=.35),this.dip=t.tuck?this.dip+e:Math.max(0,this.dip-e*.5),this.dip>.8&&(t.tuck=!1)):this.dip=0;let f=r.id===`dive`&&this.lock?this.lock.p:r.id===`eagle`&&this.eagleLock?this.eagle.p:null;if(o>(r.id===`eagle`?.3:.55)&&t.tuck&&f&&n.pos.y>f.y+12&&this.aimed(f,1.3)&&(this.swoop=7),this.swoop>0&&(this.swoop-=e,!f||t.brake&&r.id===`dive`||n.pos.y<f.y+3?this.swoop=0:(t.tuck=!0,t.x*=.15,t.y*=.15)),!t.tuck||this.chasing||r.id===`dive`&&this.lock&&n.pos.y>this.lock.p.y+28&&this.aimed(this.lock.p)?this.noTuck=0:this.noTuck>0&&this.swoop<=0&&(this.noTuck=n.agl<80?Math.max(this.noTuck-e,.1):this.noTuck-e,t.tuck=!1),this.prize&&t.tuck&&this.demo<=0&&this.guard<=0&&(this.demo=3.4),this.demo>0&&(this.demo-=e,this.guard>0||this.stepT<.1?this.demo=0:(t.tuck=!0,t.y*=.2)),this.chasing&&o>.6&&t.brake&&this.dist2>9&&(t.brake=!1),this.chasing&&o>.25&&(n.stamina<.1?this.puff=!0:n.stamina>.5&&(this.puff=!1),this.puff&&(t.tuck=!1)),this.demoX>0&&(this.demoX-=e,t.x=.6),!(this.swoop>0)){if(r.hint===`circle`&&n.thermal>.25&&(o>0||c>0))t.x=V(t.x,this.orbit(),Math.max(c,B(.45+o*.6)));else if(d>0){let e=null;if(s&&Math.hypot(s.x-n.pos.x,s.z-n.pos.z)>22&&(e=B(-this.off(s.x,s.z)*1.5,-1,1)),r.id===`dive`&&s&&!this.fallen&&!this.held&&this.flock.k.id!==`starling`){let t=Math.hypot(s.x-n.pos.x,s.z-n.pos.z),r=n.pos.y-s.y;this.wide=r>24?this.wide?t<r*1.25+25:t<r*.6:!1,this.wide&&(e=B(-this.off(2*n.pos.x-s.x,2*n.pos.z-s.z)*1.5,-1,1))}else this.wide=!1;e!==null&&(t.x=V(t.x,e,d));let i=r.id===`lift`?Math.max(c,B((o-.3)*1.4)):0;if(i>0&&(n.stamina<.15?this.puff=!0:n.stamina>.6&&(this.puff=!1),t.x=V(t.x,.35,i),t.y=V(t.y,this.puff?.05:.85,i),o>.45&&(t.tuck=t.brake=!1)),s&&!this.chasing&&(o>.25||u>.4||this.idle>2.4&&!this.mission.goals.some(e=>e.id===`save`))&&!t.tuck&&(this.marker?.kind!==`thermal`||s.y-n.pos.y>25)&&n.stamina>.12){let e=Math.max(Math.hypot(s.x-n.pos.x,s.z-n.pos.z),30),r=B((Math.atan2(s.y+l+6-n.pos.y,e)-Math.asin(B(n.vel.y/Math.max(n.speed,1),-1,1)))*2.4,-.5,1);s.y+l-n.pos.y>14&&n.stamina>.3&&(r=Math.max(r,.75)),t.y=V(t.y,r,Math.max(d*.8,c))}}}if(n.calm=0,this.chasing||!(o>0||c>0||this.rookie)){this.guard=0;return}let p=-1e9;for(let e of[0,.5,1,1.7,2.6]){let t=W(n.pos.x+n.vel.x*e,n.pos.z+n.vel.z*e)-n.vel.y*e*.25;t>p&&(p=t)}let m=Math.max(n.speed,8),h=-n.vel.y,g=n.pos.y-p;if(h>6&&g<Math.max(m*m/38,m/1.12)*(1-Math.sqrt(Math.max(0,1-(h/m)**2)))+h*.3+7&&!(this.lock&&(this.ttc<.55&&this.lead.y>p+5||this.swoop>0&&this.ttc<2.4&&this.lead.y>p+2.5&&g>3+h*.35))&&(this.guard=.45),this.guard=Math.max(0,this.guard-e),this.guard>0)t.tuck&&(this.noTuck=3.5),t.tuck=!1,t.y=1,n.calm=H(8,26,g);else if(!t.tuck&&(t.y>-.3||o>.5)&&r.act!==`drop`){let e=H(34,10,g)*(r.id===`home`&&Math.hypot(this.nest.x-n.pos.x,this.nest.z-n.pos.z)<160?.5:1);e>t.y&&(t.y=V(t.y,e,Math.min(1,e*3)))}}coach(e){let t=this.teach;t?(t!==this.nagK&&(this.nagK=t,this.nag=Math.min(this.nag,1)),this.demo>0||this.swoop>0||(this.nag+=e)<(this.cur.id===`dive`?this.idle>5?1.6:V(9,1.6,this.help):this.cur.id===`stoop`?3.5:9)||(this.nag=Math.min(this.nag,4),t===`tuck`?this.cur.id===`dive`&&this.lock?this.swoop=7:this.demo=this.chasing?2:3.6:t===`steer`||t===`circle`?this.demoX=1.6:t===`brake`&&this.cur.act===`drop`&&this.held&&this.letGo())):this.nag=Math.max(0,this.nag-e)}get pressing(){return(this.demo>0||this.swoop>0)&&!this.input.tuck}orbit(){let e=this.falcon,t=t2[0],n=(e.pos.y-120)*.1,r=t.x+n-e.pos.x,i=t.z+n*.16-e.pos.z,a=Math.hypot(r,i)||1,o=Math.sign(r*-e.vel.z+i*e.vel.x)||1,s=Math.atan2(r,i)+o*1.5708*B(1.9-a/42,0,1);return B(o*.42-l0(s-Math.atan2(e.vel.x,e.vel.z))*1.3,-1,1)}off(e,t){let n=this.falcon;return l0(Math.atan2(e-n.pos.x,t-n.pos.z)-Math.atan2(n.vel.x,n.vel.z))}crash(e){this.downT>0||(this.downT=.75,this.falls++,this.st.bumps++,this.chain=0,this.chainT=0,this.slow=0,this.lock=this.cand=null,this.guard=0,this.emit(`crash`,e))}recover(){let e=this.falcon,t=this.marker?.p??this.nest,n=E3.set(t.x-e.pos.x,0,t.z-e.pos.z);n.lengthSq()<400&&n.set(-.6,0,-.8),n.normalize();let r=0;for(let t=-1;t<9;t++)r=Math.max(r,W(e.pos.x+n.x*t*45,e.pos.z+n.z*t*45));e.reset(e6.set(e.pos.x,Math.min(r+95,700),e.pos.z),n,17),e.stamina=e.staminaMax*.85,e.invuln=2.5,this.dive.on=!1,this.emit(`recover`)}get teach(){if(this.phase!==`fly`||this.downT>0)return null;let e=this.falcon,t=this.input,n=this.cur.hint,r=this.marker;return this.guard>0&&!this.chasing?`pull`:n===`steer`?Math.abs(t.x)>.4?null:`steer`:n===`circle`?e.thermal>.4&&Math.abs(t.x)<.25?`circle`:null:n===`tuck`?t.tuck?null:`tuck`:n===`pull`?t.y>.4?null:`pull`:this.chasing?e.stamina>.5&&e.pos.distanceTo(this.runner.q.p)>30&&!t.tuck?`tuck`:null:this.cur.act===`drop`&&this.held?`brake`:!t.tuck&&this.rookie&&(this.eagleLock&&e.pos.y>this.eagle.p.y+34&&this.aimed(this.eagle.p)||this.cur.id===`dive`&&this.lock&&e.pos.y>this.lock.p.y+(this.lock.k===`duck`?58-25*this.help:this.lock.k===`starling`?6:26)&&this.aimed(this.lock.p)||this.cur.id===`split`&&e.pos.y>this.murmur.c.y+35&&this.aimed(this.murmur.c))?`tuck`:r?.kind===`nest`&&this.mi<=1&&r.p.distanceTo(e.pos)<170&&e.speed>24&&!t.brake?`brake`:null}get rookie(){return this.help>.2||this.save.prey<4||this.mi===3&&!this.save.done}aimed(e,t=1){let n=this.falcon.pos,r=Math.hypot(e.x-n.x,e.z-n.z),i=n.y-e.y;return Math.abs(this.off(e.x,e.z))<.5*t&&r<i*2.8*t+30&&r>i*.5}hug(e,t){let n=this.falcon,r=this.runner,i=r.q,a=Math.max(n.speed,12);this.soft=Math.min(1,this.soft+t),e.sprint=e.tuck,e.tuck=!1;let o=e=>e2(n.pos.x+n.vel.x*e,n.pos.z+n.vel.z*e),s=Math.max(o(.1)-1,o(.45),o(.9),o(1.4)-2)+5.2+(e.y>0?e.y*13:e.y*5);e.hug=Math.atan2(s-n.pos.y,a*V(1.6,.85,this.soft));let c=n.pos.distanceTo(i.p),l=e6.copy(i.p).sub(n.pos).normalize().dot(E3.copy(n.vel).normalize());c<36&&l>.75&&(n.aim=t6.copy(i.p).addScaledVector(i.v,Math.min(c/a,.8)).sub(n.pos).clone(),n.aimK=(r.tired?.62:.26)*H(36,9,c)*H(.75,.95,l)),c<(r.tired?3:1.9)+a*t&&n.speed>13?(r.tired||this.style(`直接擒住`,160),i.st=`held`,i.limp=1,this.held=i,r.on=r.run=!1,this.st.hits++,this.count(`runner`),this.save.prey++,this.freeze=.05,this.emit(`grab`),this.emit(`caught`)):r.lost>4.5&&(r.off(),this.st.miss++,this.emit(`runnerLost`),this.goto(`seek`))}tricks(e){let t=this.falcon,n=t.speed,r=this.dive,i=this.st,a=wv(t.pos.x,t.pos.z)<0;t.tuck>.5&&t.vel.y<-22&&(r.on||(r.on=!0,r.y0=t.pos.y,r.min=99,r.top=0),r.top=Math.max(r.top,n)),r.on&&(r.min=Math.min(r.min,t.agl),t.vel.y>-4?(r.on=!1,r.min<15&&r.top>40&&(i.low++,this.style(`低空拉起`,60+Math.round((15-r.min)*4)))):n<18&&(r.on=!1)),n>83.4&&!this.fast?(this.fast=!0,this.style(`時速三百`,80)):n<50&&(this.fast=!1),this.skimT=a&&t.agl<3&&n>19?this.skimT+e:0,this.skimT>.9&&(this.skimT=-4,i.skim++,this.count(`skim`),this.style(`掠水`,40)),this.brushT-=e,this.threadT-=e;let o=t.agl<32&&!t.perched?Ey(t.pos.x,t.pos.y,t.pos.z):null;this.leaves=o?.deep??0,this.near2=o?.gap??99,o&&o.deep>0?(t.brush(o.deep*(this.chasing?.8:1),e),this.brushT<=0&&(i.bumps++,this.chain=0,this.chainT=0,this.emit(`leaves`)),this.brushT=.8,this.threadT=1.4):o&&o.gap<1.5&&n>21&&this.threadT<=0&&(this.threadT=1.3,this.style(`貼樹掠過`,20))}locking(e,t){let n=this.falcon,r=E3.copy(n.vel).normalize(),i=!!this.cur.hunt&&!this.cur.wait?.(this)&&!this.held&&!this.fallen;if(n.aim=null,n.aimK=0,this.eagleLock=!1,this.ttc=99,this.fallen&&!t.tuck){let e=this.fallen,t=t6.copy(e.p).sub(n.pos);t.y+=e.st===`down`?3:.6;let i=t.length();t.addScaledVector(e.v,Math.min(i/Math.max(n.speed,8),2)).addScaledVector(n.wind,-Math.min(i/Math.max(n.speed,8),2));let a=e6.copy(t).normalize().dot(r);i<120&&a>.4&&(n.aim=t.clone(),n.aimK=.76*H(.4,.8,a))}if(this.mission.raid&&this.cur.id===`eagle`&&this.eagle.mode!==`off`&&this.eagle.mode!==`leave`&&this.eagle.hp>0){this.track(this.eagle.p,this.eagle.v,e,t,.55,this.rookie?1:.65),this.eagleLock=this.lockDist<420&&e6.copy(this.eagle.p).sub(n.pos).normalize().dot(r)>.55;return}if(this.cur.id===`split`&&t.tuck&&n.tuck>.3){let e=t6.copy(this.murmur.c).sub(n.pos),t=e.length()/Math.max(n.speed,28);e.addScaledVector(this.murmur.v,t).addScaledVector(n.wind,-t);let i=e6.copy(e).normalize().dot(r);i>.3&&(n.aim=e.clone(),n.aimK=.5*H(.3,.8,i))}if(!i){this.lock=this.cand=null;return}let a=this.flock.k;if(this.lock){let i=this.lock;e6.copy(i.p).sub(n.pos);let o=e6.length(),s=e6.divideScalar(o).dot(r);if(i.hide||i.st===`fall`||i.st===`gone`||i.st===`held`||o>640){this.lock=null;return}if(this.missT=s<.1?this.missT+e:i.p.y>n.pos.y+25&&o>90?this.missT+e*.4:0,this.missT>1.1){this.lock=null,this.missT=0,this.emit(`lostLock`);return}this.track(i.p,i.v,e,t,V(.5,.62,H(.6,.85,this.mission.easy))+.3*this.help,i.st===`stray`||i.st===`driven`||i.st===`flee`&&i.id<a.stray?1:.8);let c=t6.copy(n.vel).sub(i.v).length();o<a.hit*(1+this.help)+c*e?c>(a.id===`starling`?5:13-6*this.help)&&n.speed>a.need*(1-.4*this.help)?this.strike(i,c):o<1.4&&(i.alert=2,i.st=`flee`,i.t=0,i.cool=0,this.lock=null,this.st.miss++,this.emit(`tooSlow`),this.slow=0):o>this.near+2&&this.near<9&&s<0?(this.missC<=0&&(this.st.miss++,this.emit(`miss`)),this.missC=4,this.slow=0,this.near=1e9):this.near=s>0?o:Math.min(this.near,o);return}let o=null,s=1;if(n.pos.distanceTo(this.flock.c)<640)for(let e of this.flock.birds){if(e.hide||e.st===`fall`||e.st===`down`||e.st===`gone`||e.st===`held`)continue;e6.copy(e.p).sub(n.pos);let t=e6.length(),i=e6.divideScalar(t).dot(r);if(t>520||i<V(.42,.1,this.help))continue;let c=Math.acos(i)+t/900-(e.st===`driven`?.8:e.st===`stray`||a.id===`starling`?.42:0)+(e.p.y>n.pos.y?.4:0);c<s&&(s=c,o=e)}o===this.cand?o&&(this.candT+=e,this.candT>(o.st===`driven`||a.id===`starling`?.2:.45)&&(this.lock=o,this.near=1e9,this.missT=0,this.emit(`lock`,o))):(!o||!this.cand||this.candT>.25)&&(this.cand=o,this.candT=0)}track(e,t,n,r,i,a){let o=this.falcon;e6.copy(e).sub(o.pos);let s=this.lockDist=e6.length(),c=Math.max(o.speed,r.tuck?42:24),l=s/c;for(let e=0;e<4;e++)l=t6.copy(e6).addScaledVector(t,l).length()/c;this.lead.copy(e).addScaledVector(t,Math.min(l,3));let u=-t6.copy(t).sub(o.vel).dot(e6)/s;this.ttc=u>2?s/u:99;let d=t6.copy(this.lead).sub(o.pos).addScaledVector(o.wind,-Math.min(l,3)),f=d.clone().normalize().dot(E3.copy(o.air).normalize());o.tuck>.35&&r.tuck?(o.aim=d.clone(),o.aimK=Math.min(.92,i*a*H(.55,.93,f)*H(520,260,s)+this.help*.7*H(.3,.8,f)*H(300,160,s)),this.swoop>0&&(o.aimK=Math.max(o.aimK,.92*H(.1,.5,f))),this.ttc<.85&&u>19&&f>.9&&this.slow<=0&&this.near>25&&(this.slow=1.7,this.near=24,this.emit(`slowmo`))):s>60&&!r.tuck&&(this.near=1e9)}strike(e,t){this.flub=0;let n=this.falcon,r=this.dive.on?this.dive.y0-n.pos.y:0;e.st=`fall`,e.t=0,e.v.lerp(n.vel,.16),e.v.y=Math.min(e.v.y,-2),this.lock=this.cand=null,this.fallen=e,this.slow=Math.max(this.slow,.6),this.freeze=.085,this.near=1e9,this.save.prey++,this.st.hits++,this.count(e.k),n.invuln=.6,this.emit(`hit`,{p:e.p.clone(),v:e.v.clone(),kmh:this.kmh,closing:t,k:e.k}),r>220&&this.style(`高空一擊`,80),this.st.miss===0&&this.style(`一擊即中`,60)}prey(e){let t=this.falcon,n=this.fallen;this.held?(this.held.p.copy(t.pos),this.held.p.y-=.25,t.carry=1):(t.carry=0,n&&(n.st===`gone`||n.st===`held`?this.fallen=null:t.pos.distanceTo(n.p)<(n.st===`down`?9:3.9)+t.speed*e&&n.t>.45&&t.speed<60&&(n.st===`fall`&&(n.id>=200||this.mate.mode!==`off`?(this.count(`pass`),this.style(`空中接食`,100)):this.style(`半空接住`,50)),n.st=`held`,n.limp=1,this.held=n,this.fallen=null,this.emit(`grab`))))}arrive(){let e=this.falcon;this.phase=`nest`,this.phaseT=this.wind=0,this.landed=!0,e.perched=!0,e.air.set(0,0,0),e.vel.set(0,0,0),e.stamina=e.staminaMax,e.tuck=e.flapping=0,this.slow=0;let t=!!this.held,n=this.held?.k??`pigeon`;this.held&&(this.held.st=`gone`,this.held.hide=!0,this.held.t=0,this.held=null,e.carry=0,this.delivered++,this.food=B(this.food+.42)),this.eagle.mode===`steal`&&(this.eagle.mode=`leave`,this.eagle.t=0),this.crows.mode===`mob`&&(this.crows.mode=`leave`,this.crows.t=0);let r=this.free&&t?E4(this.save,1).news:[],i=n3(this.save);this.emit(`nest`,{fed:t,news:r,fe:i,kind:n})}get missionComplete(){return this.phase===`nest`&&!this.free&&this.step>=this.mission.steps.length-1}leaveNest(){if(this.phase!==`nest`)return;if(this.missionComplete){this.finish();return}this.phase=`fly`,this.phaseT=0,this.landed=!1;let e=this.falcon;e.perched=!1,this.flock.off(),this.mate.has=null,e.reset(this.nest.clone().add(new S3(-14,9,0)),new S3(-.62,.1,-.78),14),e.flapping=1,this.kids.n&&this.kids.spawn(this.kids.n,this.nest),this.step=this.free?0:this.step+1,this.enter(),this.emit(`takeoff`)}finish(){let e=this.save,t=this.mission,n=this.mi;this.phaseT=0;let r=1;t.goals.forEach((e,t)=>{e.ok(this)&&(r|=2<<t)});let i=Math.round(300+this.st.style+this.topSpeed*3.6+Math.max(0,t.par*1.4-this.t0)*1.5),a=0,o=0,s=0;if(this.daily&&this.plan){let t=e.today.k===this.plan.key?e.today:e.today={k:this.plan.key,bits:0,best:0,n:0};a=t.bits,o=t.best,a||(e.days++,s++),t.bits|=r,t.best=Math.max(o,i),t.n++,e.hist[t.k]=t.bits;let n=Object.keys(e.hist).sort();for(;n.length>60;)delete e.hist[n.shift()]}else if(a=e.stars[n]??0,o=e.cnt[`m`+n]??0,a||s++,e.stars[n]=a|r,e.cnt[`m`+n]=Math.max(o,i),e.stage=Math.max(e.stage,n+1),e.mission=Math.max(e.mission,n+1),n===3&&!e.done&&(e.done=!0,!e.fam.length))for(let t=0;t<3;t++)e.fam.push({n:t,y:0});let c=r&~a;for(let e=0;e<3;e++)c>>e&1&&s++;e.top=Math.max(e.top,i);let l=E4(e,s),u=n3(e);this.res={bits:r,fresh:c,score:i,best:o,record:i>o,pts:s,...l,feathers:u},this.phase=n===3||n===7?`outro`:`result`,this.applyUpgrades(),this.emit(`complete`,t)}},E3=new S3,e6=new S3,t6=new S3,n6=new S3,r6=e=>String(e).padStart(2,`0`),i6=e=>`${e.getFullYear()}-${r6(e.getMonth()+1)}-${r6(e.getDate())}`,a6=e=>Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5);function o6(e,t,n){let r=e.length,i=t=>{let i=u0(t*7919+n),a=e.map((e,t)=>t);for(let e=r-1;e>0;e--){let t=Math.floor(i()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return a},a=Math.floor(t/r),o=i(a);return r>2&&o[0]===i(a-1)[r-1]&&([o[0],o[1]]=[o[1],o[0]]),e[o[(t%r+r)%r]]}var s6={spring:[`day`,`mist`,`warm`,`storm`,`dusk`],summer:[`day`,`warm`,`storm`,`dusk`,`mist`],autumn:[`warm`,`mist`,`dusk`,`storm`,`clear`],winter:[`snow`,`clear`,`dusk`,`mist`,`snow`]},c6=[[`微風`,3.2],[`和風`,5],[`強風`,7.6]],l6=[`pigeon`,`chase`,`duck`,`pair`,`eagle`,`snipe`,`murmur`,`teach`],u6=[`pigeon`,`duck`,`chase`,`snipe`];function d6(e,t,n=0){let r=a6(e),i=u0(r*31+5),a=T4(t),o=Math.floor(i()*100),s=o6(l6,r,11);s===`teach`&&a.i!==4&&a.i!==3&&(s=`duck`),s===`murmur`&&a.s===`summer`&&(s=`snipe`),s===`pair`&&a.i<1&&(s=`pigeon`);let c=u6.filter(e=>e!==s),l=c[Math.floor(i()*c.length)],u=o6(c6,r,23),d=o6(s6[a.s],r,37);s===`murmur`&&(d=`dusk`);let f=new Set([...x4[s].no,...x4[l].no,...l===`chase`?[`clean`]:[]]),p=Math.max(x4[s].par,x4[l].par);(s===`chase`||l===`chase`)&&f.add(`speed`);let m=[t4.speed([240,260,280][o%3]),t4.first(1),t4.clean(2),t4.quick(Math.round(p/60+.5)),t4.save(80),t4.low(),t4.style([180,240,300][o%3]),t4.skim(),t4.safe()].filter(e=>!f.has(e.id)),h=o6(m,r,41),g=m.filter(e=>e!==h),_=[h,g[Math.floor(i()*g.length)]],v=i()<.5;n%2&&([s,l]=[l,s]);let y=x4[s],b=y.place,x={name:b,sub:y.what,mood:d,season:a.s,easy:.68,par:y.par,goals:_,wind:u[1],reach:3300,raid:s===`eagle`,start:e=>{(v||s===`pigeon`)&&e.crows.place(-640,330),y.start?.(e,o),a.i===4&&s!==`teach`&&e.kids.spawn(2,e.falcon.pos)},always:s===`eagle`?_4:void 0,steps:[...y.steps(o),s4(s===`teach`?`回到崖上`:s===`eagle`?`回巢看看孩子`:`帶獵物回巢`,s!==`teach`&&s!==`eagle`)]};return{key:i6(e),date:e,a:s,b:l,mood:d,wind:u,season:a.s,title:b,goals:_,mission:x}}var f6="(function(){let e=(e,t=0,n=1)=>e<t?t:e>n?n:e,t=(t,n,r)=>{let i=e((r-t)/(n-t));return i*i*(3-2*i)},n=/* @__PURE__ */ new Uint8Array(512);{let e=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(5),t=[...Array(256).keys()];for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)n[e]=t[e&255]}function r(e,t){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=(e,t)=>n[n[r+e&255]+(i+t&255)]/127.5-1;return(l(0,0)*(1-s)+l(1,0)*s)*(1-c)+(l(0,1)*(1-s)+l(1,1)*s)*c}let i=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],a=(e,n,i,a,o=0)=>{let s=Math.sin((e+Math.abs(n)*.035+o*r(e*9,n*2)*.02)*i*Math.PI*2)*.5+.5;return t(a-.16,a+.16,s)};function o(n){let o=n.size,s=new Uint8ClampedArray(o*o*4),c=o/8;for(let l=0;l<o;l++)for(let u=0;u<o;u++){let d=(l*o+u)*4,f=0,p=0,m=0,h=0;if(u<c*6){let a=Math.floor(u/c),s=e((1-l/o-.01)/.98),d=(u/c-a-.02)/.96,g=a>>1,_=(a&1)==1,v=g===0?.24+s*.05:g===1?.36:.46,y=d<v?(d-v)/v:(d-v)/(1-v),b=g===0?.62-n.pointed*.22:g===1?.82:.86,x=t(-.02,g===0?.2:.1,s)*.97;if(s>b){let e=(s-b)/(1-b);x*=Math.max(0,1-e**(g===0?1.75:2.4))**(g===0?.72:.55)}let S=r(d*3+a*9,(+s-Math.abs(y)*.055)*210),C=r(a*13.7+(y>0?5:0),(s-Math.abs(y)*.055)*34);x*=1-.035*Math.max(0,S)-(C>.72?(C-.72)*.75*t(.35,1,Math.abs(y)):0),h=t(x+.02,x-.03,Math.abs(y));let w=(g===0?n.pri:g===1?n.sec:n.tail)(s,y,_),T=.93+.13*S+.05*r(d*40,s*400);T*=1-.16*t(.75,1,Math.abs(y))*(y>0?1:.4);let E=Math.exp(-(((d-v)*c*(1024/o))**2)/(3.2+7*(1-s)));w=i([w[0]*T,w[1]*T,w[2]*T],_?[.8,.76,.68]:[.2,.18,.17],E*(_?.75:.85)),[f,p,m]=w}else{let e=((u-c*6)/(c*2)-.02)/.96,n=Math.floor(l/(o/4)),i=(1-(l/(o/4)-n)-.02)/.96,s=e*2-1,d=.97*t(-.25,.35,i)**.6;i>.5&&(d*=Math.sqrt(Math.max(0,1-((i-.5)/.5)**2.3)));let g=r(s*2.5+n*7,(i-Math.abs(s)*.22)*60);d*=1-.1*Math.max(0,g)*t(.3,1,i),h=t(d+.05,d-.08,Math.abs(s));let _=n===3?(.86+.17*g)*(.6+.42*t(.05,.7,i)):(.95+.055*g)*(.76+.26*t(.02,.75,i));_*=1+.1*Math.exp(-((s*14)**2)),n===1&&(_*=1-.7*a(i+.12,s*1.3,2.2,.66)),n===2&&(_*=1-.74*t(.25,.11,Math.hypot(s*.95,(i-.7)*1.15))),n===3&&(_*=1+.62*t(d-.34,d-.1,Math.abs(s)+(i>.6?(i-.6)*.5:0))*t(.4,.8,i)),f=p=m=_*.92}s[d]=e(f)*255,s[d+1]=e(p)*255,s[d+2]=e(m)*255,s[d+3]=h*255}let l=o*4,u=new Uint8Array(s.buffer),d=new Uint8Array(l);for(let e=0;e<o/2;e++){let t=e*l,n=(o-1-e)*l;d.set(u.subarray(t,t+l)),u.copyWithin(t,n,n+l),u.set(d,n)}return u}let s=(e,t,n)=>[e**2.2,t**2.2,n**2.2],c=e=>{let n=e.neck??1,r=e.long??0,i=e=>e+r*t(.04,.115,e);return[[-.168,.008,.008,.008,.004],[-.14,.019,.015,.016,.004],[-.105,.034*e.w,.025,.032*e.h,.003],[-.065,.046*e.w,.036,.048*e.h,.001],[-.02,.0535*e.w,.043,.057*e.h,0],[.025,.0545*e.w,.044,.056*e.h,.001],[.062,.047*e.w,.04,.047*e.h,.004],[.092,.0365*n,.0335,.036*n,.009],[.112,.0285*e.head,.0275*e.head,.0275*e.head,.0135],[.13,.0252*e.head,.0252*e.head,.0235*e.head,.0165],[.148,.0244*e.head,.0242*e.head,.0215*e.head,.0175],[.165,.0212*e.head,.02*e.head,.0178*e.head,.0165],[.177,.015*e.head,.013*e.head,.0125*e.head,.015],[.184,.0075*e.head,.007,.007,.0135]].map(e=>[i(e[0]),...e.slice(1)])},l={};function u(n){if(l[n])return l[n];let o;if(n===`falcon`||n===`juvenile`){let e=n===`juvenile`,l=e?[.33,.27,.22]:[.265,.305,.365],u=e?[.72,.6,.46]:[.8,.78,.75],d=e?[.2,.165,.14]:[.13,.145,.17],f=e?s(.36,.295,.24):s(.315,.345,.39),p=e?s(.3,.24,.2):s(.125,.135,.16),m=e?s(.86,.74,.58):s(.93,.885,.82),h=e?s(.4,.33,.27):s(.42,.455,.505);o={scale:1,headZ:[.088,.126],featherStep:.0098,profile:c({w:1,h:1,head:1}),tint:(n,a,o)=>{let c=Math.abs(a>Math.PI?2*Math.PI-a:a),l=r(n*90,a*5)*.07;if(n>.1){let e=1.42+t(.15,.11,n)*-.05,r=t(.0135,.009,Math.abs(n-.15+(c-1.5)*.006))*t(2.36,2.16,c+l),a=Math.max(t(e+.1,e-.06,c+l),r,t(.118,.104,n)*t(1.75,1.45,c+l),t(.168,.176,n)*t(2.1,1.8,c));return{c:i(m,p,a),cell:0}}let u=t(1.42,1.62,c+l+t(.05,.1,n)*.12),d=i(i(f,h,t(-.05,-.13,n)),p,t(.07,.1,n)*.75);return u<.5?{c:d,cell:e||n<.06&&r(n*300,a*9)>-.2?3:0}:{c:i(m,e?m:s(.8,.79,.78),t(.03,-.09,n)*.75),cell:e?2:n>.062?0:n>.03||c>2.9&&n>.01?2:1}},eye:{z:.153,x:.0218,y:.0225,r:.0058,ring:e?s(.62,.68,.66):s(.94,.76,.16),iris:[.018,.01,.006]},beak:{z:.1775,y:.0155,len:.019,w:.0078,h:.0082,hook:.62,base:e?s(.6,.66,.66):s(.9,.74,.2),tip:s(.13,.15,.18)},foot:{c:e?s(.6,.66,.58):s(.9,.7,.14),size:1,tarsus:.034},wing:{S:[.04,.02,.056],hum:.07,fore:.092,hand:.068,nPri:10,nSec:14,pri:[.128,.262,.252],sec:[.128,.116],width:.036,finger:.06,chord:.036},wingTint:{top:f,edge:i(f,p,.55),under:e?s(.72,.6,.47):s(.78,.76,.74),topCell:3,underCell:1},tail:{len:.168,w:.03,n:12,z:-.135,wedge:.1},plume:{size:1024,pointed:.55,pri:(e,n,r)=>r?i(i(u,d,a(e,n,8.5,.54)*t(1,.2,e*.9)*(n>-.25?.72:.15)),d,t(.62,1,e)*.82):i(i(d,l,.35),u,(1-a(e,n,8.5,.42))*(n>.15?.3:0)*t(.75,.3,e)),sec:(e,n,r)=>r?i(u,d,a(e,n,5.5,.52)*.62):i(i(l,d,.25+.32*a(e,n,5.5,.5)),u,t(.955,.985,e)*.7),tail:(n,r,o)=>{let s=a(n,r,7,.5)*(e?.7:.8),c=t(.8,.83,n)*t(.965,.95,n),f=t(.962,.975,n);return o?i(i(u,d,s*.7),d,c*.8):i(i(i(l,[.5,.54,.6],e?0:.5),d,Math.max(s*.85,c)),u,f)}}}}else if(n===`eagle`){let n=[.235,.165,.115],l=[.125,.09,.068],u=[.47,.42,.36],d=s(.265,.205,.155),f=s(.55,.415,.255),p=s(.215,.165,.128);o={scale:1.95,headZ:[.08,.12],featherStep:.0112,profile:c({w:1.04,h:1,head:1.02,neck:1.08}),tint:(e,n)=>{let a=Math.abs(n>Math.PI?2*Math.PI-n:n),o=t(.07,.115,e)*t(2.5,1.2,a);return{c:i(i(d,p,t(1.3,1.9,a)),f,o*.9),cell:r(e*260,n*8)>.25?3:0}},eye:{z:.1555,x:.0224,y:.0232,r:.004,ring:s(.42,.33,.14),iris:s(.62,.4,.1)},beak:{z:.176,y:.0145,len:.03,w:.0085,h:.0108,hook:.6,base:s(.88,.72,.22),tip:s(.12,.12,.14)},foot:{c:s(.88,.7,.2),size:1.18,tarsus:.026},wing:{S:[.04,.02,.052],hum:.088,fore:.112,hand:.07,nPri:10,nSec:16,pri:[.15,.245,.205],sec:[.148,.152],width:.042,finger:1,chord:.046},wingTint:{top:d,edge:i(d,f,.5),under:s(.265,.205,.16),topCell:3,underCell:3},tail:{len:.165,w:.036,n:12,z:-.135,wedge:.06},plume:{size:1024,pointed:.1,pri:(e,r,o)=>i(o?i(u,l,a(e,r,6,.6)*.5):n,l,t(.35,.62,e)*.85+(o?0:.3)),sec:(e,r,o)=>i(o?i(u,n,.35):n,l,a(e,r,5,.5)*.5+t(.8,.92,e)*.5),tail:(r,o,s)=>i(s?u:i(n,u,.3),l,e(a(r,o,5,.5)*.45+t(.7,.78,r)*.8))}}}else if(n===`pigeon`){let e=[.6,.63,.68],n=[.24,.25,.28],a=[.82,.83,.85],l=s(.62,.65,.7);o={scale:.8,headZ:[.085,.122],featherStep:.0135,profile:c({w:1.02,h:1.06,head:.8,neck:.82}),tint:(e,n)=>{let a=Math.abs(n>Math.PI?2*Math.PI-n:n),o=r(e*120,n*6),c=i(l,s(.55,.58,.64),t(1.2,2,a)),u=t(.045,.075,e)*t(.128,.108,e);return{c:i(i(c,o>0?s(.24,.44,.36):s(.42,.28,.46),u*.85),s(.4,.44,.51),t(.112,.13,e)),cell:0}},eye:{z:.149,x:.0172,y:.0215,r:.0036,ring:s(.7,.66,.62),iris:s(.85,.36,.1)},beak:{z:.1775,y:.014,len:.02,w:.0042,h:.0036,hook:.1,base:s(.84,.82,.8),tip:s(.2,.2,.22)},foot:{c:s(.72,.3,.28),size:.72,tarsus:.024},wing:{S:[.04,.02,.05],hum:.062,fore:.082,hand:.066,nPri:10,nSec:12,pri:[.12,.212,.206],sec:[.118,.112],width:.04,finger:.1,chord:.04},wingTint:{top:l,edge:s(.58,.61,.67),under:s(.86,.87,.89),topCell:0,underCell:0},tail:{len:.125,w:.034,n:10,z:-.125,wedge:.06},plume:{size:512,pointed:.3,pri:(r,o,s)=>i(s?a:e,n,t(.35,.9,r)*.8),sec:(r,o,s)=>i(s?a:e,n,Math.max(t(.8,.84,r),t(.46,.5,r)*t(.64,.6,r))*(s?.4:.92)),tail:(r,o,s)=>i(s?a:e,n,t(.74,.8,r)*t(1,.96,r))}}}else if(n===`gull`){let e=[.93,.93,.92],n=[.66,.7,.74],r=[.12,.12,.13],a=s(.66,.7,.75),l=s(.95,.95,.94);o={scale:1.15,headZ:[.085,.122],featherStep:.014,profile:c({w:.92,h:.92,head:.92,neck:.95}),tint:(e,n)=>{let r=Math.abs(n>Math.PI?2*Math.PI-n:n);return{c:i(l,a,t(1.3,1,r)*t(-.09,-.06,e)*t(.08,.05,e)),cell:0}},eye:{z:.152,x:.0205,y:.022,r:.0034,ring:s(.8,.3,.1),iris:s(.8,.75,.4)},beak:{z:.1765,y:.0135,len:.034,w:.0052,h:.0062,hook:.22,base:s(.92,.74,.2),tip:s(.85,.55,.15)},foot:{c:s(.8,.6,.5),size:.8,tarsus:.03},wing:{S:[.036,.02,.05],hum:.08,fore:.12,hand:.07,nPri:10,nSec:14,pri:[.12,.25,.24],sec:[.118,.112],width:.034,finger:.05,chord:.036},wingTint:{top:a,edge:s(.72,.75,.79),under:l,topCell:0,underCell:0},tail:{len:.12,w:.034,n:10,z:-.13,wedge:0},plume:{size:512,pointed:.45,pri:(a,o,s)=>i(s?e:n,r,t(.55,.7,a)*t(1,.97,a)*(s?.7:1)),sec:(r,a,o)=>i(o?e:n,e,t(.85,.9,r)),tail:()=>e}}}else if(n===`duck`){let e=[.47,.42,.37],n=[.24,.21,.19],a=[.1,.17,.4],l=[.93,.93,.92],u=s(.44,.4,.36),d=s(.74,.74,.73),f=s(.36,.215,.155),p=s(.05,.285,.19),m=s(.09,.09,.1);o={scale:1.3,headZ:[.105,.15],featherStep:.014,profile:c({w:1.12,h:1.1,head:.96,neck:.72,long:.036}),tint:(e,n)=>{let a=Math.abs(n>Math.PI?2*Math.PI-n:n),o=e+r(e*110,n*6)*.006;if(o>.128)return{c:i(p,s(.1,.16,.34),t(1.6,.4,a)*.35),cell:0};if(o>.118)return{c:s(.93,.93,.91),cell:0};let c=t(.04,.058,o)*t(.55,.95,a),l=i(i(u,d,t(1,1.35,a)),f,c);return{c:i(l,m,t(-.098,-.112,o)),cell:0}},eye:{z:.188,x:.0208,y:.0225,r:.0036,ring:s(.08,.16,.12),iris:[.02,.012,.008]},beak:{z:.21,y:.0125,len:.05,w:.0105,h:.0058,hook:.06,base:s(.8,.76,.24),tip:s(.74,.72,.26)},foot:{c:s(.92,.48,.12),size:.9,tarsus:.022},wing:{S:[.044,.02,.05],hum:.07,fore:.092,hand:.068,nPri:10,nSec:12,pri:[.112,.205,.2],sec:[.112,.106],width:.036,finger:.05,chord:.04},wingTint:{top:s(.5,.47,.44),edge:s(.44,.41,.39),under:s(.9,.89,.87),topCell:0,underCell:0},tail:{len:.092,w:.032,n:10,z:-.13,wedge:.22},plume:{size:512,pointed:.45,pri:(r,a,o)=>i(o?l:e,n,t(.4,.95,r)*.65),sec:(n,r,o)=>{if(o)return i(l,e,.15);let s=Math.max(t(.4,.43,n)*t(.52,.49,n),t(.9,.92,n)),c=t(.5,.53,n)*t(.9,.87,n);return i(i(e,a,c),l,s)},tail:(n,r,a)=>i(l,a?e:[.66,.63,.6],.35+.3*t(.2,.8,n))}}}else if(n===`snipe`){let e=[.44,.33,.235],n=[.17,.125,.095],l=[.86,.72,.5],u=[.93,.91,.87],d=s(.3,.215,.155),f=s(.84,.69,.47),p=s(.94,.92,.88);o={scale:.64,headZ:[.085,.122],featherStep:.0155,profile:c({w:1.02,h:1.02,head:.92,neck:.86}),tint:(e,n)=>{let a=Math.abs(n>Math.PI?2*Math.PI-n:n),o=r(e*150,n*7)*.08;if(e>.108){let e=Math.max(t(.16,.06,a+o),t(.16,.06,Math.abs(a-1.05+o)),t(.3,.1,Math.abs(a-1.85+o)),t(2.3,2.6,a));return{c:i(d,f,e),cell:0}}let s=Math.max(t(.11,.04,Math.abs(a-.42+o)),t(.12,.04,Math.abs(a-1.1+o))),c=i(d,f,s*.95);return t(1.35,1.7,a+o)<.5?{c,cell:s>.5?0:3}:{c:i(f,p,t(.05,-.01,e)),cell:e>.02?2:+(a<2.5)}},eye:{z:.15,x:.0205,y:.024,r:.0044,ring:s(.8,.7,.52),iris:[.014,.009,.006]},beak:{z:.176,y:.013,len:.108,w:.0046,h:.0042,hook:.05,base:s(.62,.5,.36),tip:s(.2,.16,.13)},foot:{c:s(.46,.5,.34),size:.72,tarsus:.03},wing:{S:[.04,.02,.05],hum:.06,fore:.08,hand:.062,nPri:10,nSec:12,pri:[.105,.215,.205],sec:[.108,.1],width:.034,finger:.05,chord:.036},wingTint:{top:s(.36,.27,.195),edge:s(.3,.22,.165),under:s(.62,.55,.46),topCell:3,underCell:1},tail:{len:.09,w:.028,n:10,z:-.132,wedge:.1},plume:{size:512,pointed:.5,pri:(e,t,r)=>i(r?[.6,.53,.45]:n,t<-.4?u:n,.4),sec:(r,o,s)=>i(i(s?[.62,.55,.46]:e,n,a(r,o,6,.5)*.6),u,t(.93,.96,r)),tail:(e,r)=>i(i(n,[.74,.38,.16],t(.48,.56,e)*t(.86,.82,e)),l,t(.9,.94,e))}}}else if(n===`starling`){let e=[.16,.15,.165],n=[.62,.5,.36],a=s(.13,.19,.17),l=s(.23,.14,.27);o={scale:.6,headZ:[.085,.122],featherStep:.017,profile:c({w:.98,h:.98,head:.94,neck:.9}),tint:(e,n)=>({c:i(a,l,t(-.3,.5,r(e*60,n*4)+t(.02,.1,e)*.5)),cell:e>.1?0:3}),eye:{z:.153,x:.0205,y:.0225,r:.0036,ring:s(.1,.1,.1),iris:[.012,.009,.007]},beak:{z:.176,y:.014,len:.04,w:.0056,h:.0056,hook:.1,base:s(.82,.7,.3),tip:s(.7,.58,.24)},foot:{c:s(.6,.36,.26),size:.8,tarsus:.032},wing:{S:[.036,.02,.05],hum:.058,fore:.074,hand:.058,nPri:10,nSec:10,pri:[.1,.192,.18],sec:[.104,.096],width:.036,finger:.05,chord:.036},wingTint:{top:a,edge:s(.3,.23,.17),under:s(.3,.27,.26),topCell:3,underCell:0},tail:{len:.085,w:.03,n:10,z:-.13,wedge:0},plume:{size:512,pointed:.5,pri:(r,a)=>i(e,n,t(.72,.95,Math.abs(a))*.45),sec:(r,a)=>i(e,n,Math.max(t(.74,.95,Math.abs(a)),t(.92,.97,r))*.6),tail:(r,a)=>i(e,n,t(.75,.95,Math.abs(a))*.5)}}}else{let e=[.115,.115,.135],t=s(.115,.12,.15);o={scale:1,headZ:[.085,.122],featherStep:.014,profile:c({w:.92,h:.92,head:.98,neck:.94}),tint:()=>({c:t,cell:0}),eye:{z:.153,x:.0215,y:.0225,r:.0036,ring:s(.1,.1,.11),iris:[.01,.008,.006]},beak:{z:.176,y:.014,len:.046,w:.007,h:.0085,hook:.16,base:s(.13,.13,.14),tip:s(.1,.1,.11)},foot:{c:s(.12,.12,.13),size:.9,tarsus:.036},wing:{S:[.036,.02,.05],hum:.066,fore:.088,hand:.06,nPri:10,nSec:12,pri:[.135,.22,.185],sec:[.14,.138],width:.042,finger:.7,chord:.038},wingTint:{top:t,edge:t,under:s(.15,.15,.17),topCell:0,underCell:0},tail:{len:.165,w:.036,n:10,z:-.13,wedge:.12},plume:{size:512,pointed:.1,pri:()=>e,sec:()=>e,tail:()=>e}}}return o.kind=n,l[n]=o}onmessage=e=>{for(let t of e.data){let e=o(u(t).plume);postMessage([t,e],{transfer:[e.buffer]})}}})();",p6=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,f6],{type:`text/javascript;charset=utf-8`});function m6(e){let t;try{if(!(t=p6&&(self.URL||self.webkitURL).createObjectURL(p6)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(f6),{name:e?.name})}}var h6={priT:0,priU:1,secT:2,secU:3,tailT:4,tailU:5},g6=(e,t,n)=>[(e+.02+B(t)*.96)*.125,.01+n*.98],_6=(e,t,n)=>[.75+(.02+t*.96)*.25,1-(e+1)*.25+(.02+n*.96)*.25],G=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],v6=(e,t,n,r,i=0)=>{let a=Math.sin((e+Math.abs(t)*.035+i*f0(e*9,t*2)*.02)*n*Math.PI*2)*.5+.5;return H(r-.16,r+.16,a)},K=(e,t,n)=>[e**2.2,t**2.2,n**2.2],y6=e=>{let t=e.neck??1,n=e.long??0;return[[-.168,.008,.008,.008,.004],[-.14,.019,.015,.016,.004],[-.105,.034*e.w,.025,.032*e.h,.003],[-.065,.046*e.w,.036,.048*e.h,.001],[-.02,.0535*e.w,.043,.057*e.h,0],[.025,.0545*e.w,.044,.056*e.h,.001],[.062,.047*e.w,.04,.047*e.h,.004],[.092,.0365*t,.0335,.036*t,.009],[.112,.0285*e.head,.0275*e.head,.0275*e.head,.0135],[.13,.0252*e.head,.0252*e.head,.0235*e.head,.0165],[.148,.0244*e.head,.0242*e.head,.0215*e.head,.0175],[.165,.0212*e.head,.02*e.head,.0178*e.head,.0165],[.177,.015*e.head,.013*e.head,.0125*e.head,.015],[.184,.0075*e.head,.007,.007,.0135]].map(e=>[(e=>e+n*H(.04,.115,e))(e[0]),...e.slice(1)])},b6={};function x6(e){if(b6[e])return b6[e];let t;if(e===`falcon`||e===`juvenile`){let n=e===`juvenile`,r=n?[.33,.27,.22]:[.265,.305,.365],i=n?[.72,.6,.46]:[.8,.78,.75],a=n?[.2,.165,.14]:[.13,.145,.17],o=n?K(.36,.295,.24):K(.315,.345,.39),s=n?K(.3,.24,.2):K(.125,.135,.16),c=n?K(.86,.74,.58):K(.93,.885,.82),l=n?K(.4,.33,.27):K(.42,.455,.505);t={scale:1,headZ:[.088,.126],featherStep:.0098,profile:y6({w:1,h:1,head:1}),tint:(e,t,r)=>{let i=Math.abs(t>Math.PI?2*Math.PI-t:t),a=f0(e*90,t*5)*.07;if(e>.1){let t=1.42+H(.15,.11,e)*-.05,n=H(.0135,.009,Math.abs(e-.15+(i-1.5)*.006))*H(2.36,2.16,i+a),r=Math.max(H(t+.1,t-.06,i+a),n,H(.118,.104,e)*H(1.75,1.45,i+a),H(.168,.176,e)*H(2.1,1.8,i));return{c:G(c,s,r),cell:0}}let u=H(1.42,1.62,i+a+H(.05,.1,e)*.12),d=G(G(o,l,H(-.05,-.13,e)),s,H(.07,.1,e)*.75);return u<.5?{c:d,cell:n||e<.06&&f0(e*300,t*9)>-.2?3:0}:{c:G(c,n?c:K(.8,.79,.78),H(.03,-.09,e)*.75),cell:n?2:e>.062?0:e>.03||i>2.9&&e>.01?2:1}},eye:{z:.153,x:.0218,y:.0225,r:.0058,ring:n?K(.62,.68,.66):K(.94,.76,.16),iris:[.018,.01,.006]},beak:{z:.1775,y:.0155,len:.019,w:.0078,h:.0082,hook:.62,base:n?K(.6,.66,.66):K(.9,.74,.2),tip:K(.13,.15,.18)},foot:{c:n?K(.6,.66,.58):K(.9,.7,.14),size:1,tarsus:.034},wing:{S:[.04,.02,.056],hum:.07,fore:.092,hand:.068,nPri:10,nSec:14,pri:[.128,.262,.252],sec:[.128,.116],width:.036,finger:.06,chord:.036},wingTint:{top:o,edge:G(o,s,.55),under:n?K(.72,.6,.47):K(.78,.76,.74),topCell:3,underCell:1},tail:{len:.168,w:.03,n:12,z:-.135,wedge:.1},plume:{size:1024,pointed:.55,pri:(e,t,n)=>n?G(G(i,a,v6(e,t,8.5,.54)*H(1,.2,e*.9)*(t>-.25?.72:.15)),a,H(.62,1,e)*.82):G(G(a,r,.35),i,(1-v6(e,t,8.5,.42))*(t>.15?.3:0)*H(.75,.3,e)),sec:(e,t,n)=>n?G(i,a,v6(e,t,5.5,.52)*.62):G(G(r,a,.25+.32*v6(e,t,5.5,.5)),i,H(.955,.985,e)*.7),tail:(e,t,o)=>{let s=v6(e,t,7,.5)*(n?.7:.8),c=H(.8,.83,e)*H(.965,.95,e),l=H(.962,.975,e);return o?G(G(i,a,s*.7),a,c*.8):G(G(G(r,[.5,.54,.6],n?0:.5),a,Math.max(s*.85,c)),i,l)}}}}else if(e===`eagle`){let e=[.235,.165,.115],n=[.125,.09,.068],r=[.47,.42,.36],i=K(.265,.205,.155),a=K(.55,.415,.255),o=K(.215,.165,.128);t={scale:1.95,headZ:[.08,.12],featherStep:.0112,profile:y6({w:1.04,h:1,head:1.02,neck:1.08}),tint:(e,t)=>{let n=Math.abs(t>Math.PI?2*Math.PI-t:t),r=H(.07,.115,e)*H(2.5,1.2,n);return{c:G(G(i,o,H(1.3,1.9,n)),a,r*.9),cell:f0(e*260,t*8)>.25?3:0}},eye:{z:.1555,x:.0224,y:.0232,r:.004,ring:K(.42,.33,.14),iris:K(.62,.4,.1)},beak:{z:.176,y:.0145,len:.03,w:.0085,h:.0108,hook:.6,base:K(.88,.72,.22),tip:K(.12,.12,.14)},foot:{c:K(.88,.7,.2),size:1.18,tarsus:.026},wing:{S:[.04,.02,.052],hum:.088,fore:.112,hand:.07,nPri:10,nSec:16,pri:[.15,.245,.205],sec:[.148,.152],width:.042,finger:1,chord:.046},wingTint:{top:i,edge:G(i,a,.5),under:K(.265,.205,.16),topCell:3,underCell:3},tail:{len:.165,w:.036,n:12,z:-.135,wedge:.06},plume:{size:1024,pointed:.1,pri:(t,i,a)=>G(a?G(r,n,v6(t,i,6,.6)*.5):e,n,H(.35,.62,t)*.85+(a?0:.3)),sec:(t,i,a)=>G(a?G(r,e,.35):e,n,v6(t,i,5,.5)*.5+H(.8,.92,t)*.5),tail:(t,i,a)=>G(a?r:G(e,r,.3),n,B(v6(t,i,5,.5)*.45+H(.7,.78,t)*.8))}}}else if(e===`pigeon`){let e=[.6,.63,.68],n=[.24,.25,.28],r=[.82,.83,.85],i=K(.62,.65,.7);t={scale:.8,headZ:[.085,.122],featherStep:.0135,profile:y6({w:1.02,h:1.06,head:.8,neck:.82}),tint:(e,t)=>{let n=Math.abs(t>Math.PI?2*Math.PI-t:t),r=f0(e*120,t*6),a=G(i,K(.55,.58,.64),H(1.2,2,n)),o=H(.045,.075,e)*H(.128,.108,e);return{c:G(G(a,r>0?K(.24,.44,.36):K(.42,.28,.46),o*.85),K(.4,.44,.51),H(.112,.13,e)),cell:0}},eye:{z:.149,x:.0172,y:.0215,r:.0036,ring:K(.7,.66,.62),iris:K(.85,.36,.1)},beak:{z:.1775,y:.014,len:.02,w:.0042,h:.0036,hook:.1,base:K(.84,.82,.8),tip:K(.2,.2,.22)},foot:{c:K(.72,.3,.28),size:.72,tarsus:.024},wing:{S:[.04,.02,.05],hum:.062,fore:.082,hand:.066,nPri:10,nSec:12,pri:[.12,.212,.206],sec:[.118,.112],width:.04,finger:.1,chord:.04},wingTint:{top:i,edge:K(.58,.61,.67),under:K(.86,.87,.89),topCell:0,underCell:0},tail:{len:.125,w:.034,n:10,z:-.125,wedge:.06},plume:{size:512,pointed:.3,pri:(t,i,a)=>G(a?r:e,n,H(.35,.9,t)*.8),sec:(t,i,a)=>G(a?r:e,n,Math.max(H(.8,.84,t),H(.46,.5,t)*H(.64,.6,t))*(a?.4:.92)),tail:(t,i,a)=>G(a?r:e,n,H(.74,.8,t)*H(1,.96,t))}}}else if(e===`gull`){let e=[.93,.93,.92],n=[.66,.7,.74],r=[.12,.12,.13],i=K(.66,.7,.75),a=K(.95,.95,.94);t={scale:1.15,headZ:[.085,.122],featherStep:.014,profile:y6({w:.92,h:.92,head:.92,neck:.95}),tint:(e,t)=>{let n=Math.abs(t>Math.PI?2*Math.PI-t:t);return{c:G(a,i,H(1.3,1,n)*H(-.09,-.06,e)*H(.08,.05,e)),cell:0}},eye:{z:.152,x:.0205,y:.022,r:.0034,ring:K(.8,.3,.1),iris:K(.8,.75,.4)},beak:{z:.1765,y:.0135,len:.034,w:.0052,h:.0062,hook:.22,base:K(.92,.74,.2),tip:K(.85,.55,.15)},foot:{c:K(.8,.6,.5),size:.8,tarsus:.03},wing:{S:[.036,.02,.05],hum:.08,fore:.12,hand:.07,nPri:10,nSec:14,pri:[.12,.25,.24],sec:[.118,.112],width:.034,finger:.05,chord:.036},wingTint:{top:i,edge:K(.72,.75,.79),under:a,topCell:0,underCell:0},tail:{len:.12,w:.034,n:10,z:-.13,wedge:0},plume:{size:512,pointed:.45,pri:(t,i,a)=>G(a?e:n,r,H(.55,.7,t)*H(1,.97,t)*(a?.7:1)),sec:(t,r,i)=>G(i?e:n,e,H(.85,.9,t)),tail:()=>e}}}else if(e===`duck`){let e=[.47,.42,.37],n=[.24,.21,.19],r=[.1,.17,.4],i=[.93,.93,.92],a=K(.44,.4,.36),o=K(.74,.74,.73),s=K(.36,.215,.155),c=K(.05,.285,.19),l=K(.09,.09,.1);t={scale:1.3,headZ:[.105,.15],featherStep:.014,profile:y6({w:1.12,h:1.1,head:.96,neck:.72,long:.036}),tint:(e,t)=>{let n=Math.abs(t>Math.PI?2*Math.PI-t:t),r=e+f0(e*110,t*6)*.006;if(r>.128)return{c:G(c,K(.1,.16,.34),H(1.6,.4,n)*.35),cell:0};if(r>.118)return{c:K(.93,.93,.91),cell:0};let i=H(.04,.058,r)*H(.55,.95,n);return{c:G(G(G(a,o,H(1,1.35,n)),s,i),l,H(-.098,-.112,r)),cell:0}},eye:{z:.188,x:.0208,y:.0225,r:.0036,ring:K(.08,.16,.12),iris:[.02,.012,.008]},beak:{z:.21,y:.0125,len:.05,w:.0105,h:.0058,hook:.06,base:K(.8,.76,.24),tip:K(.74,.72,.26)},foot:{c:K(.92,.48,.12),size:.9,tarsus:.022},wing:{S:[.044,.02,.05],hum:.07,fore:.092,hand:.068,nPri:10,nSec:12,pri:[.112,.205,.2],sec:[.112,.106],width:.036,finger:.05,chord:.04},wingTint:{top:K(.5,.47,.44),edge:K(.44,.41,.39),under:K(.9,.89,.87),topCell:0,underCell:0},tail:{len:.092,w:.032,n:10,z:-.13,wedge:.22},plume:{size:512,pointed:.45,pri:(t,r,a)=>G(a?i:e,n,H(.4,.95,t)*.65),sec:(t,n,a)=>{if(a)return G(i,e,.15);let o=Math.max(H(.4,.43,t)*H(.52,.49,t),H(.9,.92,t)),s=H(.5,.53,t)*H(.9,.87,t);return G(G(e,r,s),i,o)},tail:(t,n,r)=>G(i,r?e:[.66,.63,.6],.35+.3*H(.2,.8,t))}}}else if(e===`snipe`){let e=[.44,.33,.235],n=[.17,.125,.095],r=[.86,.72,.5],i=[.93,.91,.87],a=K(.3,.215,.155),o=K(.84,.69,.47),s=K(.94,.92,.88);t={scale:.64,headZ:[.085,.122],featherStep:.0155,profile:y6({w:1.02,h:1.02,head:.92,neck:.86}),tint:(e,t)=>{let n=Math.abs(t>Math.PI?2*Math.PI-t:t),r=f0(e*150,t*7)*.08;if(e>.108){let e=Math.max(H(.16,.06,n+r),H(.16,.06,Math.abs(n-1.05+r)),H(.3,.1,Math.abs(n-1.85+r)),H(2.3,2.6,n));return{c:G(a,o,e),cell:0}}let i=Math.max(H(.11,.04,Math.abs(n-.42+r)),H(.12,.04,Math.abs(n-1.1+r))),c=G(a,o,i*.95);return H(1.35,1.7,n+r)<.5?{c,cell:i>.5?0:3}:{c:G(o,s,H(.05,-.01,e)),cell:e>.02?2:+(n<2.5)}},eye:{z:.15,x:.0205,y:.024,r:.0044,ring:K(.8,.7,.52),iris:[.014,.009,.006]},beak:{z:.176,y:.013,len:.108,w:.0046,h:.0042,hook:.05,base:K(.62,.5,.36),tip:K(.2,.16,.13)},foot:{c:K(.46,.5,.34),size:.72,tarsus:.03},wing:{S:[.04,.02,.05],hum:.06,fore:.08,hand:.062,nPri:10,nSec:12,pri:[.105,.215,.205],sec:[.108,.1],width:.034,finger:.05,chord:.036},wingTint:{top:K(.36,.27,.195),edge:K(.3,.22,.165),under:K(.62,.55,.46),topCell:3,underCell:1},tail:{len:.09,w:.028,n:10,z:-.132,wedge:.1},plume:{size:512,pointed:.5,pri:(e,t,r)=>G(r?[.6,.53,.45]:n,t<-.4?i:n,.4),sec:(t,r,a)=>G(G(a?[.62,.55,.46]:e,n,v6(t,r,6,.5)*.6),i,H(.93,.96,t)),tail:(e,t)=>G(G(n,[.74,.38,.16],H(.48,.56,e)*H(.86,.82,e)),r,H(.9,.94,e))}}}else if(e===`starling`){let e=[.16,.15,.165],n=[.62,.5,.36],r=K(.13,.19,.17),i=K(.23,.14,.27);t={scale:.6,headZ:[.085,.122],featherStep:.017,profile:y6({w:.98,h:.98,head:.94,neck:.9}),tint:(e,t)=>({c:G(r,i,H(-.3,.5,f0(e*60,t*4)+H(.02,.1,e)*.5)),cell:e>.1?0:3}),eye:{z:.153,x:.0205,y:.0225,r:.0036,ring:K(.1,.1,.1),iris:[.012,.009,.007]},beak:{z:.176,y:.014,len:.04,w:.0056,h:.0056,hook:.1,base:K(.82,.7,.3),tip:K(.7,.58,.24)},foot:{c:K(.6,.36,.26),size:.8,tarsus:.032},wing:{S:[.036,.02,.05],hum:.058,fore:.074,hand:.058,nPri:10,nSec:10,pri:[.1,.192,.18],sec:[.104,.096],width:.036,finger:.05,chord:.036},wingTint:{top:r,edge:K(.3,.23,.17),under:K(.3,.27,.26),topCell:3,underCell:0},tail:{len:.085,w:.03,n:10,z:-.13,wedge:0},plume:{size:512,pointed:.5,pri:(t,r)=>G(e,n,H(.72,.95,Math.abs(r))*.45),sec:(t,r)=>G(e,n,Math.max(H(.74,.95,Math.abs(r)),H(.92,.97,t))*.6),tail:(t,r)=>G(e,n,H(.75,.95,Math.abs(r))*.5)}}}else{let e=[.115,.115,.135],n=K(.115,.12,.15);t={scale:1,headZ:[.085,.122],featherStep:.014,profile:y6({w:.92,h:.92,head:.98,neck:.94}),tint:()=>({c:n,cell:0}),eye:{z:.153,x:.0215,y:.0225,r:.0036,ring:K(.1,.1,.11),iris:[.01,.008,.006]},beak:{z:.176,y:.014,len:.046,w:.007,h:.0085,hook:.16,base:K(.13,.13,.14),tip:K(.1,.1,.11)},foot:{c:K(.12,.12,.13),size:.9,tarsus:.036},wing:{S:[.036,.02,.05],hum:.066,fore:.088,hand:.06,nPri:10,nSec:12,pri:[.135,.22,.185],sec:[.14,.138],width:.042,finger:.7,chord:.038},wingTint:{top:n,edge:n,under:K(.15,.15,.17),topCell:0,underCell:0},tail:{len:.165,w:.036,n:10,z:-.13,wedge:.12},plume:{size:512,pointed:.1,pri:()=>e,sec:()=>e,tail:()=>e}}}return t.kind=e,b6[e]=t}var S6=new Map,C6=new Map,w6=new Map,T6=e=>w6.get(e)??Promise.resolve(),E6=e=>{let t=S6.get(e.kind);return t||S6.set(e.kind,t=function(e){let t=e.size,n=new Uint8ClampedArray(t*t*4),r=t/8;for(let i=0;i<t;i++)for(let a=0;a<t;a++){let o=(i*t+a)*4,s=0,c=0,l=0,u=0;if(a<r*6){let n=Math.floor(a/r),o=B((1-i/t-.01)/.98),d=(a/r-n-.02)/.96,f=n>>1,p=(n&1)==1,m=f===0?.24+o*.05:f===1?.36:.46,h=d<m?(d-m)/m:(d-m)/(1-m),g=f===0?.62-e.pointed*.22:f===1?.82:.86,_=H(-.02,f===0?.2:.1,o)*.97;if(o>g){let e=(o-g)/(1-g);_*=Math.max(0,1-e**(f===0?1.75:2.4))**(f===0?.72:.55)}let v=f0(d*3+n*9,(+o-Math.abs(h)*.055)*210),y=f0(n*13.7+(h>0?5:0),(o-Math.abs(h)*.055)*34);_*=1-.035*Math.max(0,v)-(y>.72?(y-.72)*.75*H(.35,1,Math.abs(h)):0),u=H(_+.02,_-.03,Math.abs(h));let b=(f===0?e.pri:f===1?e.sec:e.tail)(o,h,p),x=.93+.13*v+.05*f0(d*40,o*400);x*=1-.16*H(.75,1,Math.abs(h))*(h>0?1:.4);let S=Math.exp(-(((d-m)*r*(1024/t))**2)/(3.2+7*(1-o)));b=G([b[0]*x,b[1]*x,b[2]*x],p?[.8,.76,.68]:[.2,.18,.17],S*(p?.75:.85)),[s,c,l]=b}else{let e=((a-r*6)/(r*2)-.02)/.96,n=Math.floor(i/(t/4)),o=(1-(i/(t/4)-n)-.02)/.96,d=e*2-1,f=.97*H(-.25,.35,o)**.6;o>.5&&(f*=Math.sqrt(Math.max(0,1-((o-.5)/.5)**2.3)));let p=f0(d*2.5+n*7,(o-Math.abs(d)*.22)*60);f*=1-.1*Math.max(0,p)*H(.3,1,o),u=H(f+.05,f-.08,Math.abs(d));let m=n===3?(.86+.17*p)*(.6+.42*H(.05,.7,o)):(.95+.055*p)*(.76+.26*H(.02,.75,o));m*=1+.1*Math.exp(-((d*14)**2)),n===1&&(m*=1-.7*v6(o+.12,d*1.3,2.2,.66)),n===2&&(m*=1-.74*H(.25,.11,Math.hypot(d*.95,(o-.7)*1.15))),n===3&&(m*=1+.62*H(f-.34,f-.1,Math.abs(d)+(o>.6?(o-.6)*.5:0))*H(.4,.8,o)),s=c=l=m*.92}n[o]=B(s)*255,n[o+1]=B(c)*255,n[o+2]=B(l)*255,n[o+3]=u*255}let i=t*4,a=new Uint8Array(n.buffer),o=new Uint8Array(i);for(let e=0;e<t/2;e++){let n=e*i,r=(t-1-e)*i;o.set(a.subarray(n,n+i)),a.copyWithin(n,r,r+i),a.set(o,r)}return a}(e.plume)),t};function eb(e){let t=C6.get(e.kind);return t||(t=new rc(E6(e),e.plume.size,e.plume.size),t.flipY=!1,t.colorSpace=_t,t.generateMipmaps=!0,t.minFilter=u,t.magFilter=c,t.anisotropy=8,t.needsUpdate=!0,C6.set(e.kind,t),t)}function tb(e,t){let n=x6(e),r=n.plume.size,i=E6(n),a=r/8,o=document.createElement(`canvas`);o.width=a,o.height=r;let s=o.getContext(`2d`),c=s.createImageData(a,r);for(let e=0;e<r;e++)for(let n=0;n<a;n++){let o=((r-1-e)*r+t*a+n)*4,s=(e*a+n)*4;for(let e=0;e<4;e++)c.data[s+e]=i[o+e]}return s.putImageData(c,0,0),o}var nb=`
vec3 withClouds(vec3 c, vec3 d, float lod){
  if (d.y < .015) return c;
  vec2 p = d.xz / (d.y + .10);
  vec2 w = uWind * uTime * .0016;
  // 高空卷雲
  float a = texture2D(tNoise, p * vec2(.055, .10) + w).r, b = texture2D(tNoise, p * vec2(.16, .30) - w * .6).g, e = texture2D(tNoise, p * .6 + w).b;
  float cir = smoothstep(.50, .86, a * .62 + b * .34 + e * .12) * smoothstep(.02, .3, d.y);
  float s = max(dot(d, uSunDir), 0.0);
  c = mix(c, mix(uHorizon * 1.25, uSunCol * .42, .35 + .5 * pow(s, 6.0)), cir * .50 * (1.0 - uStorm));
  // 暴風雨：低垂翻滾的雨層雲
  if (uStorm > .01) {
    vec2 q = d.xz / (d.y + .16) * .13;
    float n = texture2D(tNoise, q + w * 3.0).r * .55 + texture2D(tNoise, q * 2.7 - w * 4.0).g * .3 + texture2D(tNoise, q * 7.0 + w * 5.0).b * .15;
    vec3 k = mix(vec3(.115, .135, .16), vec3(.46, .50, .53), smoothstep(.30, .72, n)) + vec3(.9, .95, 1.1) * uFlash * smoothstep(.35, .7, n);
    c = mix(c, k, uStorm * smoothstep(.0, .20, d.y));
  }
  return c;
}`;function rb(){let e=new iu({uniforms:{...tv},side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; ${nv}
${nb}
void main(){ vec3 d = normalize(vD); vec3 c = skyBase(d);
  float s = dot(d, uSunDir);
  c = withClouds(c, d, 0.0);
  float disc = smoothstep(.99985, .99995, s) * 20.0 + pow(max(s, 0.0), 2600.0) * 1.1;
  c += uSunCol * disc * (1.0 - uStorm) * smoothstep(-.02, .02, d.y);
  if (d.y < 0.0) c = fogColor3(d);
  gl_FragColor = vec4(c, 1.0); }`}),t=new _s(new Cl(1,40,24),e);return t.frustumCulled=!1,t.renderOrder=5,t}var ib=class{mesh;data;attr;base=[];constructor(e,t){let n=u0(77),r=this.base;for(let e of t)r.push([e.x,940+n()*40,e.z,330+e.r*1.6,Math.floor(n()*2)*2,n()]);for(let e=0;e<46;e++){let e=n()*6.283,t=3600+Math.sqrt(n())*8e3;r.push([Math.cos(e)*t,960+n()*420,Math.sin(e)*t,560+n()*1100,[0,2,0,3][Math.floor(n()*4)],n()])}let i=new Sl(1,1),a=new Td;a.index=i.index,a.setAttribute(`position`,i.attributes.position),a.setAttribute(`uv`,i.attributes.uv),this.data=new Float32Array(r.length*6);let o=new pf(this.data,6);o.setUsage(Ct),a.setAttribute(`aP`,new bo(o,4,0)),a.setAttribute(`aK`,new bo(o,2,4)),this.attr=o,a.instanceCount=r.length;let s=new iu({uniforms:{...tv,tC:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP; attribute vec2 aK; varying vec2 vU; varying vec3 vW; varying float vF;
void main(){ vec3 c = aP.xyz; vec3 f = normalize(cameraPosition - c); vec3 r = normalize(cross(vec3(0.0,1.0,0.0), f)); vec3 u = normalize(mix(cross(f, r), vec3(0.0,1.0,0.0), .35));
  float fl = aK.y > .5 ? -1.0 : 1.0; vW = c + (r * position.x * fl + u * position.y * .82) * aP.w;
  float k = floor(aK.x + .1); vU = (uv * .985 + .0075 + vec2(mod(k, 2.0), 1.0 - floor(k / 2.0))) * .5;
  vF = smoothstep(aP.w * .25, aP.w * .75, distance(cameraPosition, c)); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`uniform sampler2D tC; varying vec2 vU; varying vec3 vW; varying float vF; ${nv}
void main(){ vec4 t = texture2D(tC, vU); if (t.a < .01) discard; vec3 ray = vW - cameraPosition; vec3 d = normalize(ray);
  float s = max(dot(d, uSunDir), 0.0); float l = t.r;
  vec3 lit = uSunCol * (.30 + .10 * pow(s, 4.0)) + uAmbSky * .34, shd = mix(vec3(dot(uHorizon, vec3(.33))), uHorizon, .5) * .74 + uSunCol * .035;
  vec3 c = mix(shd, lit, smoothstep(.12, .82, l));
  c += uSunCol * pow(s, 20.0) * t.a * (1.0 - t.a) * .25;         // 逆光銀邊；最外圈的薄霧不亮，不然會變成一個圓環
  c = mix(c, vec3(.20,.225,.25) * (.6 + .8 * l) , uStorm * .9) + vec3(.4,.45,.6) * uFlash * l;
  gl_FragColor = vec4(applyAtmos(c, ray * .62, cameraPosition), t.a * vF * mix(1.0, .55, uStorm)); }`});this.mesh=new _s(a,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}o=[];update(e){let t=this.base,n=this.o.length?this.o:this.o=t.map((e,t)=>t),r=t.map(t=>(t[0]-e.x)**2+(t[1]-e.y)**2+(t[2]-e.z)**2);n.sort((e,t)=>r[t]-r[e]);for(let e=0;e<n.length;e++)this.data.set(t[n[e]],e*6);this.attr.needsUpdate=!0}};function ab(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ob(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ob(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ob(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new no(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function sb(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}var cb=`
/** 季節：kind 0 雲杉、1 闊葉；r 是每棵樹自己的亂數 */
vec3 leafTone(vec3 a, vec3 n, float kind, float r, float m){
  float l = dot(a, vec3(.35, .55, .10));
  if (kind > .5) { vec3 f = l * mix(mix(vec3(3.9, 1.45, .22), vec3(3.5, 2.25, .34), smoothstep(.35, .8, r)), vec3(3.0, .72, .20), step(.86, r)); a = mix(a, f, uSeason.y * smoothstep(.10, .32, r + m * .2)); a = mix(a, l * vec3(1.75, 1.42, 1.16) + .012, uSeason.z); }
  float sn = uSeason.x * smoothstep(.40, .92, n.y + (m - .5) * 1.5 + (r - .5) * .22) * (kind > .5 ? .66 : .86);
  return mix(a, vec3(.70, .76, .84), sn);
}
vec3 treeLight(vec3 alb, vec3 N, vec3 V, vec3 w, float ao){
  float sun = auxAt(w.xz).r * cloudShade(w.xz);
  float nl = dot(N, uSunDir); float d = max(nl * .75 + .25, 0.0);
  float tr = pow(max(dot(-V, uSunDir), 0.0), 3.0) * .5;               // 逆光透葉
  vec3 c = alb * (uSunCol * (d + tr) * sun * ao * .3183 * 1.05 + mix(uAmbGround, uAmbSky, N.y * .5 + .5) * ao);
  return c * mix(1.0, .72, uWet);
}`,lb=class{group=new di;near=[];far;fr=new yc;pm=new ur;box=new la;lastP=new L(1e9,0,0);lastD=new L;nearR=120;farR=1500;shown=0;constructor(e,t){(function(){if(Cy.length)return;let e=u0(9);for(let t=0;t<Sy;t++)for(let n=0;n<Sy;n++){let r=n*128-fv/2,i=t*128-fv/2,a=[[],[]],o=1e9,s=-1e9,c=!1;for(let e=0;e<16&&!c;e+=2)for(let r=0;r<16;r+=2)if(xv[(t*16+e)*1024+n*16+r]>20){c=!0;break}if(!c)Cy.push(null);else{for(let t=0;t<13;t++)for(let n=0;n<13;n++){let c=r+(n+e())*128/13,l=i+(t+e())*128/13,u=Ev(c,l);if(e()>u*1.05-.04)continue;let d=wv(c,l),f=e()<.25+Math.min(Math.max((d-90)/330,0),.7)?0:1,p=(f?.75+e()*.55:.7+e()*.75)*(.72+.28*u);a[f].push(c,d-.4,l,p,e()*6.283,e()),o=Math.min(o,d),s=Math.max(s,d)}Cy.push(a[0].length+a[1].length?{x:r,z:i,y0:o,y1:s+26,d:Float32Array.from([...a[0],...a[1]]),n:[a[0].length/6,a[1].length/6]}:null)}}})();let n=function(){let e=u0(3),t=[mb(18.2,.24)];for(let n=0;n<14;n++){let r=n/13.2,i=1.9+r*15.5,a=(1-r)**.85*3.7+.7,o=n<4?6:5;for(let s=0;s<o;s++){let c=(s+e()*.5+n*.37)/o*6.283,l=-.14+r*.55+e()*.1,u=db(Math.cos(c),l,Math.sin(c)).normalize(),d=a*(.85+e()*.3),f=(s&1?1:-1)*(.45+e()*.4);t.push(fb(db(0,i+e()*.7,0),u,db(-Math.sin(c),0,Math.cos(c)).multiplyScalar(Math.cos(f)).add(db(-u.y*Math.cos(c),1,-u.y*Math.sin(c)).multiplyScalar(Math.sin(f))).normalize(),d,d*1.02,e=>db(e.x,1.2+(e.y-i)*.3+1.2,e.z).normalize(),.55+.45*r,!1,.2))}}for(let e=0;e<2;e++)t.push(fb(db(0,15.6,0),db(0,1,0),db(Math.cos(e*1.57),0,Math.sin(e*1.57)),3.5999999999999996,1.5,e=>db(e.x,.8,e.z).normalize(),1));return ab(t)}(),r=function(){let e=u0(8),t=[mb(9.5,.32)];for(let n=0;n<30;n++){let n=db(e()-.5,e()-.5,e()-.5).normalize(),r=.55+.45*Math.sqrt(e()),i=db(n.x*3.7*r,8.5+n.y*4.3*r,n.z*3.7*r),a=3.3+e()*1.5,o=n.clone().lerp(db(e()-.5,e()-.5,e()-.5),.75).normalize(),s=db(-o.z,.2,o.x).normalize(),c=o.clone().cross(s).normalize(),l=c.clone().cross(o).normalize();t.push(fb(i,l,c,a,a,e=>db(e.x,(e.y-7.4)*.95,e.z).normalize(),.5+.5*Math.min(1,r*.7+n.y*.35+.15),!0))}return ab(t)}(),i=[gb(t.spruce,0),gb(t.leaves,1)],a=function(e,t,n){let r=[],i=e.getRenderTarget(),a=e.getClearColor(new vi),o=e.getClearAlpha(),s=e.autoClear;for(let i=0;i<2;i++){let a=new sr(1024,256,{generateMipmaps:!0,minFilter:u,samples:4});e.setRenderTarget(a),e.setClearColor(i?8454016:1713168,0),e.clear(),e.autoClear=!1,t.forEach((t,r)=>{let o=new iu({uniforms:{t:{value:n[r]}},side:2,vertexShader:`attribute float ao; varying vec2 vU; varying vec3 vN; varying float vA; void main(){ vU = uv; vN = normal; vA = ao; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D t; varying vec2 vU; varying vec3 vN; varying float vA; void main(){ vec4 c = vU.x < -.5 ? vec4(.225,.20,.18,1.0) : texture2D(t, vU); if (c.a < .4) discard; gl_FragColor = ${i?`vec4(normalize(vN) * .5 + .5, vA)`:`vec4(c.rgb, 1.0)`}; }`}),s=new _s(t,o),c=new xi;c.add(s);let[l,u]=_b[r],d=new Sd(-l,l,u,0,-30,30),f=new Sd(-l,l,l,-l,-30,30);d.position.set(0,0,0),f.up.set(0,0,1),f.position.set(0,0,0),f.lookAt(0,-1,0),a.viewport.set(r*2*256,0,256,256),e.setRenderTarget(a),e.render(c,d),f.scale.x=-1,f.updateMatrixWorld(),a.viewport.set((r*2+1)*256,0,256,256),e.setRenderTarget(a),e.render(c,f),o.dispose()}),r.push(a.texture)}return e.setRenderTarget(i),e.setClearColor(a,o),e.autoClear=s,{col:r[0],nor:r[1]}}(e,[n,r],[t.spruce,t.leaves]);this.near=[new ub(n,i[0],700),new ub(r,i[1],1100)],this.far=new ub(function(){let e=[];for(let t=0;t<2;t++){let n=t*Math.PI/2+.3,r=db(Math.cos(n),0,Math.sin(n));e.push(pb([-r.x,0,-r.z,r.x,0,r.z,-r.x,1,-r.z,r.x,1,r.z],[,,,,].fill([0,1,0]).flat(),[0,0,1,0,0,1,1,1],[0,0,0,0],[0,1,2,1,3,2]))}return e.push(pb([-1,.42,-1,1,.42,-1,-1,.42,1,1,.42,1],[,,,,].fill([0,1,0]).flat(),[0,0,1,0,0,1,1,1],[1,1,1,1],[0,2,1,1,2,3])),ab(e)}(),new iu({uniforms:{...tv,tL:{value:a.col},tNr:{value:a.nor}},side:2,vertexShader:`attribute vec4 aP; attribute vec3 aK; attribute float ao; varying vec2 vU; varying vec3 vW; varying vec4 vA; varying float vTop, vK;
void main(){ vK = aK.z; float c = cos(aK.x), s = sin(aK.x); vec2 b = aK.z > .5 ? vec2(${_b[1][0].toFixed(1)}, ${_b[1][1].toFixed(1)}) : vec2(${_b[0][0].toFixed(1)}, ${_b[0][1].toFixed(1)});
  vec3 p = position * vec3(b.x, b.y, b.x) * aP.w; p.xz = mat2(c, -s, s, c) * p.xz; vW = aP.xyz + p;
  vU = vec2((uv.x + aK.z * 2.0 + ao) * .25, uv.y); vTop = ao; vA = vec4(c, s, aK.y, position.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`uniform sampler2D tL, tNr; varying vec2 vU; varying vec3 vW; varying vec4 vA; varying float vTop, vK; ${nv}
${cb}
void main(){ vec3 ray = vW - cameraPosition; float d = length(ray); vec3 V = -ray / d;
  if (vTop > .5 && abs(V.y) < .28) discard;
  vec4 t = texture2D(tL, vU); float m = texture2D(tNoise, vU * vec2(5.0, 1.4) + vA.z * 5.0).b; if (t.a < .38 || vK > .5 && uSeason.z > .3 && m > .56 && d < 500.0) discard;
  vec4 n4 = texture2D(tNr, vU); vec3 n = n4.xyz * 2.0 - 1.0; n.xz = mat2(vA.x, -vA.y, vA.y, vA.x) * n.xz; if (vTop < .5 && dot(n.xz, V.xz) < 0.0) n.xz = -n.xz * .4;
  vec3 a = t.rgb / max(t.a, .4); a = a * a * mix(vec3(.80, .88, .84), vec3(1.12, 1.0, .80), vA.z) * 1.75; a = leafTone(a, vTop > .5 ? vec3(0.0, .9, 0.0) : normalize(n + vec3(0.0, .25, 0.0)), vK, vA.z, m);
  gl_FragColor = vec4(applyAtmos(treeLight(a, normalize(n), V, vW, clamp(n4.a / max(t.a, .35), 0.0, 1.0)), ray, cameraPosition), 1.0); }`}),16e3),this.group.add(this.near[0].mesh,this.near[1].mesh,this.far.mesh)}b=new Float32Array(6);wide=new xd;dir=new L;bush(e,t,n){let r=this.b,i=e[t+4]*7.3,a=i%1>.35?2:1,o=Math.sqrt(n);for(let n=0;n<a;n++){let a=i*5+n*2.6,s=2.6+(i*3.7+n*.43)%1*3.4,c=e[t]+Math.cos(a)*s,l=e[t+2]+Math.sin(a)*s,u=(.22+(i*9.1+n*.31)%1*.22)*Math.min(1,(80-o)/22);if(r[0]=c,r[1]=wv(c,l)-u*6.4,r[2]=l,r[3]=u,r[4]=a,r[5]=(i*2.3+n*.5)%1,!this.near[1].push(r,0,0))return}}update(e,t=!1){let n=e.getWorldDirection(this.dir);if(!t&&this.lastP.distanceToSquared(e.position)<64&&this.lastD.dot(n)>.9985)return;this.lastP.copy(e.position),this.lastD.copy(n);let r=this.wide;r.fov=e.fov+9,r.aspect=e.aspect,r.near=e.near,r.far=e.far,r.updateProjectionMatrix(),this.pm.multiplyMatrices(r.projectionMatrix,e.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);for(let e of this.near)e.n=0;this.far.n=0;let i=e.position,a=this.nearR,o=[];for(let e of Cy){if(!e)continue;let t=Math.max(e.x-i.x,0,i.x-e.x-128),n=Math.max(e.z-i.z,0,i.z-e.z-128),r=Math.max(e.y0-i.y,0,i.y-e.y1),a=t*t+n*n+r*r;a>this.farR**2||(this.box.min.set(e.x,e.y0,e.z),this.box.max.set(e.x+128,e.y1,e.z+128),this.fr.intersectsBox(this.box)&&o.push([a,e]))}o.sort((e,t)=>e[0]-t[0]);for(let[e,t]of o){let n=e>(this.farR*.6)**2?2:1,r=0;for(let o=0;o<2;o++)for(let s=0;s<t.n[o];s++,r+=6){let c=t.d;if(e<a*a){let e=(c[r]-i.x)**2+(c[r+1]+8-i.y)**2+(c[r+2]-i.z)**2;if(e<a*a*1.1&&this.near[o].push(c,r,0)&&(e<6400&&this.bush(c,r,e),e<(a*.86)**2))continue}(n===1||s&1)&&this.far.push(c,r,o)}}for(let e of this.near)e.flush();this.far.flush(),this.shown=this.far.n+this.near[0].n+this.near[1].n}},ub=class{cap;mesh;n=0;a;ib;g;constructor(e,t,n){this.cap=n,this.a=new Float32Array(n*7),this.ib=new pf(this.a,7),this.ib.setUsage(Ct);let r=this.g=new Td;r.index=e.index;for(let t in e.attributes)r.setAttribute(t,e.attributes[t]);r.setAttribute(`aP`,new bo(this.ib,4,0)),r.setAttribute(`aK`,new bo(this.ib,3,4)),r.instanceCount=0,this.mesh=new _s(r,t),this.mesh.frustumCulled=!1}push(e,t,n){if(this.n>=this.cap)return!1;let r=this.n++*7,i=this.a;for(let n=0;n<6;n++)i[r+n]=e[t+n];return i[r+6]=n,!0}flush(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.ib.clearUpdateRanges(),this.ib.addUpdateRange(0,this.n*7),this.ib.needsUpdate=!0}},db=(e,t,n)=>new L(e,t,n);function fb(e,t,n,r,i,a,o,s=!1,c=0){let l=[],u=[],d=[],f=[],p=c?2:1;for(let m=0;m<=p;m++)for(let h of[-1,1]){let g=m/p,_=e.clone().addScaledVector(t,(s?g-.5:g)*r).addScaledVector(n,h*i/2);_.y-=c*g*g*r;let v=a(_);l.push(_.x,_.y,_.z),u.push(v.x,v.y,v.z),d.push(h*.5+.5,g),f.push(o*(.55+.45*g))}let m=[];for(let e=0;e<p;e++){let t=e*2;m.push(t,t+1,t+2,t+1,t+3,t+2)}return pb(l,u,d,f,m)}function pb(e,t,n,r,i){let a=new _o;return a.setAttribute(`position`,new R(e,3)),a.setAttribute(`normal`,new R(t,3)),a.setAttribute(`uv`,new R(n,2)),a.setAttribute(`ao`,new R(r,1)),a.setIndex(i),a}function mb(e,t){let n=[],r=[],i=[],a=[],o=[];for(let o=0;o<3;o++)for(let s=0;s<=6;s++){let c=s/6*6.283,l=o/2,u=t*(1-l*.85)*(o===0?1.35:1);n.push(Math.cos(c)*u,l*e,Math.sin(c)*u),r.push(Math.cos(c),0,Math.sin(c)),i.push(-1,l),a.push(.7)}for(let e=0;e<2;e++)for(let t=0;t<6;t++){let n=e*7+t;o.push(n,n+6+1,n+1,n+1,n+6+1,n+6+2)}return pb(n,r,i,a,o)}var hb=`attribute vec4 aP; attribute vec3 aK; attribute float ao; varying vec2 vU; varying vec3 vN, vW; varying vec2 vA; uniform float uTime, uStorm; uniform vec2 uWind;
void main(){ float c = cos(aK.x), s = sin(aK.x); vec3 p = position * aP.w; p.xz = mat2(c, -s, s, c) * p.xz; vec3 n = normal; n.xz = mat2(c, -s, s, c) * n.xz;
  float sw = position.y * position.y * .0016 * (1.0 + 2.2 * uStorm); float ph = uTime * 1.5 + aP.x * .13 + aP.z * .09;
  p.xz += uWind * sw * (sin(ph) + .7 + .35 * sin(uTime * 6.1 + position.x * 2.0 + aP.x));
  vW = aP.xyz + p; vN = n; vU = uv; vA = vec2(ao, aK.y); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`;function gb(e,t){return new iu({uniforms:{...tv,tL:{value:e},uKind:{value:t}},side:2,vertexShader:hb,fragmentShader:`uniform sampler2D tL; uniform float uKind; varying vec2 vU, vA; varying vec3 vN, vW; ${nv}
${cb}
void main(){ vec3 ray = vW - cameraPosition; float d = length(ray); vec4 t = vU.x < -.5 ? vec4(.225, .20, .18, 1.0) : texture2D(tL, vU);
  float m = texture2D(tNoise, vU * 2.3 + vA.y * 7.0).b; if (t.a < .42 || uKind > .5 && vU.x > -.5 && uSeason.z > .3 && m > .50 - .06 * uSeason.x) discard; if (d < 2.6) { if (fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23))) * 43758.5) > smoothstep(.8, 2.6, d)) discard; }
  vec3 a = t.rgb * t.rgb * mix(vec3(.80, .88, .84), vec3(1.12, 1.0, .80), vA.y) * 1.75;
  if (vU.x > -.5) { float hi = texture2D(tNoise, vU * vec2(6.0, 2.6) + vA.y * 3.0 + vW.y * .07).b, h2 = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * .11).b; a *= mix(.50, 1.62, smoothstep(.28, .74, hi)) * mix(.72, 1.28, h2) * mix(.66, 1.22, uKind > .5 ? .55 : vU.y); a.rg *= vec2(1.0 + (h2 - .5) * .35, 1.0); }   // 枝葉裡的明暗與新芽，近看才有層次
  if (vU.x > -.5) a = leafTone(a, normalize(vN), uKind, vA.y, m); else a *= .35 + 1.3 * texture2D(tNoise, vec2((vW.x - vW.z) * .55 + vN.x * .12, vW.y * .06)).b;   // 樹皮
  gl_FragColor = vec4(applyAtmos(treeLight(a, normalize(vN), -ray / d, vW, vA.x), ray, cameraPosition), 1.0); }`})}var _b=[[4.4,19.6],[6,14.2]],vb=class{r;rt;mat;sc=new xi;cam=new Sd(-1,1,1,-1,0,1);constructor(e,t){this.r=e,this.rt=new sr(4,4,{type:v,samples:t,depthBuffer:!0}),this.mat=new iu({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},uBlur:{value:0},uC:{value:new I(.5,.5)},uExp:{value:1},uSat:{value:1},uVig:{value:.3},uFade:{value:0},uDim:{value:0},uTaps:{value:8},uAsp:{value:1},uSlow:{value:0},uRed:{value:0},uTime:tv.uTime,uWet:tv.uWet,tNoise:tv.tNoise,uRush:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D t, tNoise; uniform vec2 uC; uniform float uBlur, uExp, uSat, uVig, uFade, uDim, uTaps, uAsp, uSlow, uRed, uTime, uWet, uRush; varying vec2 u;
#include <tonemapping_pars_fragment>
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 q = u, d = u - uC; float r = length(d * vec2(uAsp, 1.0));
  if (uWet > .5) { vec4 n = texture2D(tNoise, u * vec2(uAsp, 1.0) * 1.7 + vec2(0.0, uTime * .02)); float w = smoothstep(.74, .80, n.b) * smoothstep(.2, .7, r); q += (n.rg - .5) * w * .05; }
  vec3 c = vec3(0.0); float k = uBlur * smoothstep(.10, .85, r);
  if (k > .002) { float j = h(gl_FragCoord.xy + fract(uTime) * 61.0), s = 0.0; for (int i = 0; i < 12; i++) { if (float(i) >= uTaps) break; float a = (float(i) + j) / uTaps; float w = 1.0 - a * .5; c += texture2D(t, q - d * a * k).rgb * w; s += w; } c /= s; }
  else c = texture2D(t, q).rgb;
  c = min(c, vec3(60.0)) * uExp;
  float l = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(l), c, uSat), 0.0);
  c = AgXToneMapping(c);
  c = mix(c, c * c * (3.0 - 2.0 * c), .42);                       // AgX 偏平，補一點對比
  l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.22);
  c *= 1.0 - (uVig + uSlow * .25) * smoothstep(.35, 1.05, r);
  c = mix(c, c * vec3(1.0, .42, .36), uRed * smoothstep(.2, .8, r));
  if (uRush > .02) {   // 俯衝：畫面邊緣往外掠過的風線
    vec2 e = d * vec2(uAsp, 1.0); float a = atan(e.y, e.x) * 15.0, k0 = floor(a), n = h(vec2(k0, 7.0)), sp = fract(uTime * (1.3 + n * 1.5) + h(vec2(k0, 3.0))), r0 = mix(.34, 1.15, sp), len = .10 + .22 * n;
    float w = smoothstep(.5, .12, abs(fract(a) - .5) * r / max(r0, .3) * 2.6), s2 = smoothstep(r0 - len, r0, r) * smoothstep(r0 + .015, r0, r);
    c += vec3(.80, .88, .96) * w * s2 * step(.42, n) * smoothstep(.34, .62, r) * uRush * .46; }
  c = mix(c, vec3(0.0), uDim); c = mix(c, vec3(.94, .95, .96), uFade);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (h(gl_FragCoord.xy) - .5) / 255.0;
}`}),this.mat.uniforms.toneMappingExposure={value:1},this.mat.toneMapped=!1;let n=new _o;n.setAttribute(`position`,new R([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute(`uv`,new R([0,0,2,0,0,2],2));let r=new _s(n,this.mat);r.frustumCulled=!1,this.sc.add(r)}size(e,t){this.rt.setSize(e,t),this.mat.uniforms.uAsp.value=e/t}render(e,t){let n=this.r;n.setRenderTarget(this.rt),n.render(e,t),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.setRenderTarget(null),n.render(this.sc,this.cam)}calls=0;tris=0},yb=class{mesh;a=new Float32Array(3852);ib;P=[];i=0;seeds=[];motes=[];constructor(){for(let e=0;e<330;e++)this.P.push({p:new L,v:new L,t:9,life:1,s:0,k:0,r:0,w:0,c:1});for(let e=0;e<90;e++)this.seeds.push({p:new L(1e5,0,0),r:Math.random()*6});let e=new Sl(1,1),t=new Td;t.index=e.index,t.setAttribute(`position`,e.attributes.position),t.setAttribute(`uv`,e.attributes.uv),this.ib=new pf(this.a,9),this.ib.setUsage(Ct),t.setAttribute(`aP`,new bo(this.ib,4,0)),t.setAttribute(`aK`,new bo(this.ib,4,4)),t.setAttribute(`aC`,new bo(this.ib,1,8)),t.instanceCount=0,this.mesh=new _s(t,new iu({uniforms:{...tv},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 aP, aK; attribute float aC; varying vec2 vU; varying vec4 vK; varying vec3 vW; varying float vC;
void main(){ vec3 f = normalize(cameraPosition - aP.xyz), r = normalize(cross(vec3(0.0,1.0,0.0), f)), u = cross(f, r); float c = cos(aK.x), s = sin(aK.x); vec2 p = position.xy; if (aK.y < .5) p.x *= .42 * (.35 + .65 * abs(cos(aK.x * 1.7 + 1.0))); p = mat2(c, -s, s, c) * p; vW = aP.xyz + (r * p.x + u * p.y) * aP.w; vU = uv; vK = aK; vC = aC; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`varying vec2 vU; varying vec4 vK; varying vec3 vW; varying float vC; ${nv}
void main(){ vec2 q = vU * 2.0 - 1.0; float a = 0.0; vec3 c = vec3(.8); float k = vK.y;
  if (k < .5) { float w = .92 * sqrt(max(0.0, 1.0 - pow(abs(q.y), 2.6))) * (.55 + .45 * smoothstep(-1.0, .2, q.y)); a = smoothstep(w, w - .25, abs(q.x)) * (.82 + .18 * sin((q.y - abs(q.x) * .7) * 40.0)); c = mix(vec3(.42, .45, .50), vec3(.80, .81, .83), smoothstep(.2, -.6, q.y)) * vC; c *= 1.0 - .4 * smoothstep(.10, .0, abs(q.x)); }
  else if (k < 1.5) { a = exp(-dot(q, q) * 3.2) * .55 * (texture2D(tNoise, vU * .4 + vK.x).b * 1.3); c = vec3(.92, .95, .98); }
  else if (k < 2.5) { a = exp(-dot(q, q) * 3.0) * .4 * texture2D(tNoise, vU * .35 + vK.x).g; c = vec3(.45, .40, .32); }
  else if (k < 3.5) { a = smoothstep(.95, .8, length(q * vec2(1.7, 1.0))); c = mix(vec3(.16, .20, .06), mix(vec3(.62, .30, .05), vec3(.45, .12, .03), fract(vK.x * 3.1)), uSeason.y) * vC; }
  else if (k > 4.5) { vec2 z = vec2(q.x + q.y * q.y * .10, q.y) * vec2(2.7, 1.12); float w = .80 * sqrt(max(0.0, 1.0 - pow(abs(z.y), 2.4))) * (.6 + .4 * smoothstep(-1.0, .3, z.y)), f = smoothstep(w, w - .22, abs(z.x)); float gl = exp(-dot(q, q) * 4.2); a = max(f * .96, gl * .62);
    c = mix(vec3(1.0, .74, .34), vec3(1.0, .95, .82) * (.86 + .14 * sin((z.y - abs(z.x) * .7) * 34.0)) * (1.0 - .35 * smoothstep(.09, .0, abs(z.x))), f); gl_FragColor = vec4(applyAtmos(c * (uAmbSky * .9 + 1.0), (vW - cameraPosition) * .35, cameraPosition), a * vK.z); if (gl_FragColor.a < .01) discard; return; }
  else { a = exp(-dot(q, q) * 9.0) * .85 + .22 * smoothstep(1.0, .2, length(q)) * step(.86, fract(atan(q.y, q.x) * 2.2)); c = vec3(.95, .95, .9); }
  vec3 L = uSunCol * .30 * auxAt(vW.xz).r + uAmbSky * .75; gl_FragColor = vec4(applyAtmos(c * L, vW - cameraPosition, cameraPosition), a * vK.z); if (gl_FragColor.a < .01) discard; }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}emit(e,t,n,r,i,a,o,s=1){for(let c=0;c<r;c++){let r=this.P[this.i=(this.i+1)%this.P.length];r.p.copy(t).add(Sb(i*.12)),r.v.copy(n).add(Sb(i)),r.t=0,r.life=o*(.6+Math.random()*.8),r.s=a*(.5+Math.random()),r.k=e,r.r=Math.random()*6,r.w=(Math.random()-.5)*9,r.c=s*(.7+Math.random()*.5)}}update(e,t,n,r,i){let a=0,o=this.a,s=(e,t,n,r,i,s)=>{let c=a++*9;o[c]=e.x,o[c+1]=e.y,o[c+2]=e.z,o[c+3]=t,o[c+4]=n,o[c+5]=r,o[c+6]=i,o[c+7]=0,o[c+8]=s};for(let n of this.P){if(n.t>=n.life)continue;n.t+=e;let r=n.k===0||n.k===3?2.4:1.6,i=o2(n.p,t).v,a=1-Math.exp(-r*e);n.v.x+=(i.x-n.v.x)*a,n.v.z+=(i.z-n.v.z)*a,n.v.y+=(i.y-(n.k===0?.9:n.k===1?2.5:n.k===3?1.6:.2)-n.v.y)*a,n.p.addScaledVector(n.v,e),n.r+=n.w*e;let o=n.t/n.life;s(n.p,n.s*(n.k===1||n.k===2?1+o*3:1),n.r,n.k,Math.min(1,(1-o)*3)*(n.k===1||n.k===2?1-o:1),n.c)}for(let e of this.motes)if(e.on){let r=e.p.distanceTo(n);bb.copy(e.p),bb.y+=Math.sin(t*1.7+e.p.x)*.25,s(bb,Math.max(1.15,r*.062)*Math.min(1,e.t*3),Math.sin(t*1.3+e.p.z)*.5+.3,5,1,1)}if(i>0)for(let a of this.seeds){let o=a.p.distanceTo(n);if(o>62||bb.copy(a.p).sub(n).dot(r)<-8){a.p.copy(n).addScaledVector(r,14+Math.random()*42).add(Sb(30));let e=W(a.p.x,a.p.z)+1;a.p.y<e&&(a.p.y=e)}a.p.addScaledVector(o2(a.p,t).v,e),a.r+=e,s(a.p,.16,a.r,4,i*Math.min(1,o/9)*Math.min(1,(62-o)/20),1)}let c=this.mesh.geometry;c.instanceCount=a,this.mesh.visible=a>0,this.ib.clearUpdateRanges(),this.ib.addUpdateRange(0,a*9),this.ib.needsUpdate=!0}},bb=new L,xb=new L,Sb=e=>xb.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(e*2);function Cb(e=1500){let t=new Float32Array(e*6),n=new Float32Array(e*2);for(let r=0;r<e;r++){let e=[Math.random(),Math.random(),Math.random()];t.set(e,r*6),t.set(e,r*6+3),n[r*2]=0,n[r*2+1]=1}let r=new _o;r.setAttribute(`position`,new no(t,3)),r.setAttribute(`e`,new no(n,1));let i=new iu({transparent:!0,depthWrite:!1,uniforms:{...tv,uRel:{value:new L(0,-9,0)},uOff:{value:new L},uA:{value:0}},vertexShader:`attribute float e; uniform vec3 uRel, uOff; varying float vA; void main(){ vec3 B = vec3(26.0, 18.0, 26.0); vec3 p = (fract(position + uOff / B) - .5) * B; vec3 w = cameraPosition + p - uRel * e * .028; vA = (1.0 - e * .8) * smoothstep(13.0, 5.0, length(p)) * smoothstep(.6, 2.0, length(p)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform float uA; uniform vec3 uHorizon; varying float vA; void main(){ gl_FragColor = vec4(uHorizon * 1.6, vA * uA * .42); }`}),a=new al(r,i);return a.frustumCulled=!1,a.renderOrder=9,a.visible=!1,{mesh:a,update(e,t,n){a.visible=n>.02,i.uniforms.uA.value=n;let r=i.uniforms.uRel.value;r.set(9-t.x,-10-t.y,1.5-t.z),i.uniforms.uOff.value.addScaledVector(r,e)}}}function wb(e=900){let t=new Float32Array(e*3).map(()=>Math.random()),n=new _o;n.setAttribute(`position`,new no(t,3));let r=new iu({transparent:!0,depthWrite:!1,uniforms:{...tv,uOff:{value:new L},uH:{value:400},uA:{value:0}},vertexShader:`uniform vec3 uOff; uniform float uTime, uH; varying float vA; void main(){ vec3 B = vec3(30.0, 22.0, 30.0); vec3 q = position; vec3 p = (fract(q + uOff / B) - .5) * B; p.x += sin(uTime * 1.3 + q.y * 40.0) * .5; p.z += cos(uTime * 1.1 + q.x * 40.0) * .5; float d = length(p); vA = smoothstep(15.0, 9.0, d) * smoothstep(.8, 2.4, d); vec4 mv = viewMatrix * vec4(cameraPosition + p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp((.030 + .035 * fract(q.z * 91.0)) * uH * projectionMatrix[1][1] / max(-mv.z, .5), 1.5, 26.0); }`,fragmentShader:`uniform float uA; uniform vec3 uAmbSky, uSunCol; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.0; gl_FragColor = vec4(uAmbSky * 1.15 + uSunCol * .12, exp(-r * r * 3.2) * vA * uA); if (gl_FragColor.a < .02) discard; }`}),i=new dl(n,r);i.frustumCulled=!1,i.renderOrder=9,i.visible=!1;let a=new L;return{mesh:i,update(e,t,n,o){i.visible=n>.02,r.uniforms.uA.value=n,r.uniforms.uH.value=o*.5,r.uniforms.uOff.value.addScaledVector(a.set(2.4-t.x,-1.5-t.y,.6-t.z),e)}}}var Tb=class{mesh;u={p0:{value:new L},p1:{value:new L},p2:{value:new L},uA:{value:0},uT:{value:0}};a=0;constructor(e=11,t=22){let n=[],r=[],i=[];for(let i=0;i<e;i++)for(let e=0;e<=t;e++)for(let a of[-1,1])n.push(e/t,a,0),r.push(i,i*.618%1);for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)*2+e*2;i.push(r,r+1,r+2,r+1,r+3,r+2)}let a=new _o;a.setAttribute(`position`,new R(n,3)),a.setAttribute(`aI`,new R(r,2)),a.setIndex(i),this.mesh=new _s(a,new iu({uniforms:{...tv,...this.u},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec2 aI; uniform vec3 p0, p1, p2; uniform float uT; varying float vA, vS;
vec3 at(float t, float k){ vec3 b = mix(mix(p0, p1, t), mix(p1, p2, t), t), d = normalize(mix(p1 - p0, p2 - p1, t) + vec3(1e-4)), r = normalize(vec3(-d.z, 0.0, d.x)), u = cross(r, d);
  float a = k * 2.4, w = sin(t * 9.0 + k * 1.7 + uT * .8), sp = 1.0 - .55 * t; return b + r * (cos(a) * (2.2 + mod(k, 4.0) * 1.1) * sp + w * .55) + u * (sin(a) * (1.3 + mod(k, 3.0) * .7) * sp + cos(t * 7.0 + k) * .4); }
void main(){ float k = aI.x, c = fract(uT * (.20 + .09 * aI.y) + aI.y), len = .13, h = mix(-len, 1.0, c), t = clamp(h + position.x * len, 0.0, 1.0); vec3 q = at(t, k), e = at(min(t + .01, 1.01), k), d = normalize(e - q), v = normalize(cross(d, normalize(cameraPosition - q)));
  float dist = distance(cameraPosition, q); q += v * position.y * max(.03, dist * .0034) * sin(position.x * 3.1416); vS = position.y; vA = sin(position.x * 3.1416) * smoothstep(0.0, .12, t) * smoothstep(1.0, .75, t) * smoothstep(1.6, 4.0, dist); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }`,fragmentShader:`uniform float uA; uniform vec3 uHorizon, uSunCol; varying float vA, vS; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uHorizon, .3) * 2.0 + uSunCol * .1, vA * uA * (1.0 - vS * vS * .6)); if (gl_FragColor.a < .008) discard; }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}off(){this.a=0,this.mesh.visible=!1}update(e,t,n,r,i){if(this.a+=(i-this.a)*(1-Math.exp(-2.5*e)),this.u.uA.value=this.a*.8,this.u.uT.value+=e,this.mesh.visible=this.a>.02,!this.mesh.visible)return;let a=t.distanceTo(r),o=Math.min(a,120);bb.copy(n).normalize(),this.u.p0.value.copy(t).addScaledVector(bb,1.5),this.u.p1.value.copy(t).addScaledVector(bb,o*.42),this.u.p2.value.copy(r).sub(t).multiplyScalar(o/Math.max(a,1)).add(t),this.u.p2.value.y=Math.max(this.u.p2.value.y,W(this.u.p2.value.x,this.u.p2.value.z)+8)}},Eb=class{n;mesh;P=[[],[]];pos;al;amt=0;t=0;constructor(e=16){this.n=e;let t=new _o,n=[];this.pos=new Float32Array(e*4*3),this.al=new Float32Array(e*4*2);for(let t=0;t<2;t++)for(let r=0;r<e;r++){let i=(t*e+r)*2;this.al[i*2+1]=-1,this.al[i*2+3]=1,r<e-1&&n.push(i,i+1,i+2,i+1,i+3,i+2)}t.setAttribute(`position`,new no(this.pos,3).setUsage(Ct)),t.setAttribute(`aA`,new no(this.al,2).setUsage(Ct)),t.setIndex(n),this.mesh=new _s(t,new iu({transparent:!0,depthWrite:!1,side:2,uniforms:{...tv},vertexShader:`attribute vec2 aA; varying vec2 vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uHorizon, uSunCol; varying vec2 vA; void main(){ float a = vA.x * (1.0 - vA.y * vA.y); if (a < .006) discard; gl_FragColor = vec4(mix(uHorizon, vec3(1.0), .6) * 1.15 + uSunCol * .06, a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}off(){this.P[0].length=this.P[1].length=0,this.amt=0,this.mesh.visible=!1}update(e,t,n,r,i){this.t+=e,this.amt+=(i-this.amt)*(1-Math.exp(-5*e));let a=this.n;this.mesh.visible=this.amt>.02;for(let e=0;e<2;e++){let i=this.P[e],o=e?n:t;for(;i.length&&(this.t-i[i.length-1].t>.5||i.length>=a);)i.pop();!i.length||i[0].p.distanceToSquared(o)>.012?i.unshift({p:o.clone(),t:this.t}):i[0].p.copy(o);for(let t=0;t<a;t++){let n=i[Math.min(t,i.length-1)],s=i[Math.max(0,Math.min(t,i.length-1)-1)].p,c=i[Math.min(t+1,i.length-1)].p,l=(e*a+t)*2,u=n.p.distanceTo(r);e8.copy(s).sub(c),t8.copy(r).sub(n.p),e8.cross(t8);let d=e8.length()||1,f=Math.min(1,n.p.distanceTo(o)/.95),p=.005+.016*f+u*8e-4;e8.multiplyScalar(p/d),this.pos[l*3]=n.p.x+e8.x,this.pos[l*3+1]=n.p.y+e8.y,this.pos[l*3+2]=n.p.z+e8.z,this.pos[l*3+3]=n.p.x-e8.x,this.pos[l*3+4]=n.p.y-e8.y,this.pos[l*3+5]=n.p.z-e8.z;let m=t>=i.length?0:this.amt*(1-f)*(1-f)*Math.min(1,Math.max(0,(u-.4)/.8))*Math.min(1,f*14+.1);this.al[l*2]=this.al[l*2+2]=m}}let o=this.mesh.geometry;o.attributes.position.needsUpdate=!0,o.attributes.aA.needsUpdate=!0}},e8=new L,t8=new L;function n8(e,t=3,n=.7,r=[1,1,1]){let i=new xl(1,t);i.deleteAttribute(`uv`),i.deleteAttribute(`normal`),i=sb(i,1e-4);let a=i.attributes.position,o=new L;for(let t=0;t<a.count;t++){o.fromBufferAttribute(a,t);let i=f0(o.x*1.4+e*7,o.y*1.4+o.z)*.3+f0(o.z*2.7+e,o.x*2.7-o.y*2)*.16+p0(o.x*5+e,o.y*5+o.z*4,3)*.16,s=Math.round((o.y+i*.3)*4)/4;o.y=o.y*.6+s*.4,o.multiplyScalar(1+i),o.y*=n,a.setXYZ(t,o.x*r[0],o.y*r[1],o.z*r[2])}return i.computeVertexNormals(),i}function r8(e,t=900){let n=[],r=u0(91),i=[];for(let e=0;e<6e4&&i.length<t;e++){let e=-3300+r()*6600,t=-2e3+r()*1100,n=wv(t,e);if(n<-4||n>210)continue;let a=Math.hypot(wv(t+5,e)-wv(t-5,e),wv(t,e+5)-wv(t,e-5))/10,o=n<6;!(o&&r()<.75)&&(a<.7||a>1.25)||i.push([t,n,e,o?1.4+r()**3*7:1+r()**2*3.2,r()*6.283,a])}let a=new ui;for(let t=0;t<3;t++){let o=i.filter((e,n)=>n%3===t),s=new hc(n8(t+3,2,[.7,.95,.55][t]),e,o.length);o.forEach((e,t)=>{a.position.set(e[0],e[1]-e[3]*.32,e[2]),a.rotation.set((r()-.5)*.5,e[4],(r()-.5)*.5),a.scale.set(e[3]*(.8+r()*.6),e[3],e[3]*(.8+r()*.6)),a.updateMatrix(),s.setMatrixAt(t,a.matrix)});let c=s.instanceMatrix.array.slice(),l=new L(1e9,0,0),u=new L,d=new L;s.instanceMatrix.setUsage(Ct),s.frustumCulled=!1,n.push(Object.assign(s,{pick(e,t){if(e.getWorldDirection(u),l.distanceToSquared(e.position)<100&&d.dot(u)>.985)return;l.copy(e.position),d.copy(u);let n=0,r=s.instanceMatrix.array,i=e.position;for(let e=0;e<o.length;e++){let a=o[e],s=a[0]-i.x,l=a[1]-i.y,d=a[2]-i.z,f=Math.hypot(s,l,d);f>t*(.35+a[3]*.13)||f>30&&(s*u.x+l*u.y+d*u.z)/f<.3||r.set(c.subarray(e*16,e*16+16),n++*16)}s.count=n,s.visible=n>0,s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,n*16),s.instanceMatrix.needsUpdate=!0}}))}return n}var i8=class{mesh=new _s(new _o,new ou({alphaTest:.35,side:2,roughness:.8}));key=``;cv=document.createElement(`canvas`);tex;constructor(){this.cv.width=1024,this.cv.height=512;let e=this.tex=new ml(this.cv);e.colorSpace=_t,e.anisotropy=4,this.mesh.material.map=e;let t=this.mesh.geometry;for(let[e,n]of[[`position`,3],[`normal`,3],[`uv`,2]])t.setAttribute(e,new R(new Float32Array(3*n),n));t.setIndex([0,1,2]),this.mesh.visible=!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}set(e){let t=e.map(e=>e.kind+e.cell).join();if(t===this.key||(this.key=t,this.mesh.visible=e.length>0,!e.length))return;let n=[...new Set(e.map(e=>e.kind+`:`+e.cell))],r=this.cv.getContext(`2d`);r.clearRect(0,0,1024,512),n.slice(0,16).forEach((e,t)=>{let[n,i]=e.split(`:`),a=t*64,o=a+32;r.save(),r.beginPath(),r.moveTo(o-2,512),r.lineTo(o-2.5,440.32),r.bezierCurveTo(o-24,409.6,a+3,358.4,a+3,266.24),r.lineTo(a+4,102.4),r.bezierCurveTo(a+6,35.84,o-8,3,o+3,2),r.bezierCurveTo(o+14,4,a+64-7,51.2,a+64-4,122.88),r.lineTo(a+64-3,276.48),r.bezierCurveTo(a+64-3,368.64,o+20,414.72,o+2.5,445.44),r.lineTo(o+2,512),r.closePath(),r.clip(),r.drawImage(tb(n,+i),a,0,64,512);let s=r.createLinearGradient(o-3,0,o+3,0);s.addColorStop(0,`rgba(40,34,30,.55)`),s.addColorStop(.5,`rgba(238,230,214,.95)`),s.addColorStop(1,`rgba(40,34,30,.55)`),r.fillStyle=s,r.beginPath(),r.moveTo(o-3,512),r.lineTo(o+1,14),r.lineTo(o+3,512),r.fill(),r.restore()}),this.tex.needsUpdate=!0;let i=[],a=[],o=[],s=[],c=u0(31),l=new ui,u=new L,d=new L;l.rotation.order=`YXZ`,e.forEach((e,t)=>{let r=n.indexOf(e.kind+`:`+e.cell)/16,f=t<9,p=.215*({eagle:1.18,gull:1.05,duck:.95,crow:1,falcon:1,juvenile:1,pigeon:.95}[e.kind]??.7)*(.92+c()*.16),m=p*.165,h=i.length/3;if(f){let e=-2.32+[-1.02,.92,-.62,1.28,-.3,.6,-1.42,.24,-.04][t]+(c()-.5)*.12,n=.535+c()*.05;l.position.set(Math.sin(e)*n,.115+c()*.03,Math.cos(e)*n),l.rotation.set(.5+c()*.45,e+(c()-.5)*.9,(c()-.5)*.7)}else{let e=-2.32+(c()-.5)*1.9,t=.26+c()*.16;l.position.set(Math.sin(e)*t,.098,Math.cos(e)*t),l.rotation.set(Math.PI/2-.1-c()*.1,c()*6.283,0)}l.updateMatrix();let g=(c()-.3)*.16;for(let e=0;e<=4;e++)for(let t of[-1,1]){let n=e/4;u.set(t*m/2,n*p,n*n*g*p*2+Math.abs(t)*0).applyMatrix4(l.matrix),d.set(t*.35,0,1).normalize().transformDirection(l.matrix),i.push(u.x,u.y,u.z),a.push(d.x,d.y,d.z),o.push(r+(t>0?.985:.015)/16,n)}for(let e=0;e<4;e++){let t=h+e*2;s.push(t,t+1,t+2,t+1,t+3,t+2)}});let f=this.mesh.geometry;f.setAttribute(`position`,new R(i,3)),f.setAttribute(`normal`,new R(a,3)),f.setAttribute(`uv`,new R(o,2)),f.setIndex(s)}},a8=(e=0,t=0,n=0)=>new L(e,t,n),o8=(e,t,n)=>{let r=B(.5+.5*(t-e)/n);return V(t,e,r)-n*r*(1-r)},s8=(e,t)=>{let n=(e.x-t[0])/t[3],r=(e.y-t[1])/t[4],i=(e.z-t[2])/t[5],a=Math.hypot(n,r,i),o=Math.hypot(n/t[3],r/t[4],i/t[5]);return a*(a-1)/Math.max(o,1e-6)},c8=(e,t)=>n=>{let r=1;for(let i of e)r=r===1?s8(n,i):o8(r,s8(n,i),t);return r},l8=[.97,.97],u8=[[0,.06,-.004,.06,.06,.064],[0,.106,.008,.046,.046,.042],[0,.138,.016,.03,.03,.03],[.045,.036,.03,.025,.028,.036],[-.045,.036,.03,.025,.028,.036],[.056,.092,-.006,.015,.04,.024],[-.056,.092,-.006,.015,.04,.024],[0,.036,-.062,.02,.018,.026]],d8=[[0,.012,.004,.0315,.0305,.0345],[0,-.006,.012,.024,.022,.026],[0,.002,.03,.012,.011,.014]];function*f8(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=u0(31);t.lineCap=`round`;for(let e=0;e<4;e++){let r=e*128;t.save(),t.beginPath(),t.rect(r+1,0,126,256),t.clip();for(let e=0;e<150;e++){let e=(n()-.5)*1.15,i=120+n()*125*(1-Math.abs(e)*.7),a=(n()-.5)*60,o=205+n()*50|0;t.strokeStyle=`rgba(${o},${o},${o},${.45+n()*.5})`,t.lineWidth=.9+n()*1.5,t.beginPath(),t.moveTo(r+64+(n()-.5)*26,252),t.quadraticCurveTo(r+64+Math.sin(e)*i*.4,252-i*.55,r+64+Math.sin(e)*i*.62+a*.4,252-i),t.stroke()}t.restore(),yield}let r=t.getImageData(0,0,512,256).data;for(let e=0;e<r.length;e+=4){let t=r[e+3]?r[e]:235;r[e]=r[e+1]=r[e+2]=t}for(let e=0;e<14;e++)for(let t=482;t<512;t++){let n=(e*512+t)*4;r[n]=r[n+1]=r[n+2]=r[n+3]=255}let i=new rc(new Uint8Array(r.buffer.slice(0)),512,256,E);return i.flipY=!0,i.colorSpace=_t,i.generateMipmaps=!0,i.minFilter=u,i.magFilter=c,i.anisotropy=4,i.needsUpdate=!0,i}var p8=()=>({p:[],n:[],u:[],c:[],g:[],i:[]}),m8=(e,t,n,r,i,a,o)=>(e.p.push(t.x,t.y,t.z),e.n.push(n.x,n.y,n.z),e.u.push(r,i),e.c.push(...a),e.g.push(o),e.p.length/3-1);function h8(e){let t=new _o;return t.setAttribute(`position`,new R(e.p,3)),t.setAttribute(`normal`,new R(e.n,3)),t.setAttribute(`uv`,new R(e.u,2)),t.setAttribute(`color`,new R(e.c,3)),t.setAttribute(`aG`,new R(e.g,1)),t.setIndex(e.i),t.boundingSphere=new co(a8(),.4),t}function g8(e,t,n,r,i,a,o,s,c,l=.3){let u=a8().crossVectors(r,n).normalize();u.lengthSq()<.5&&u.set(1,0,0);let d=(s+.02)/4,f=(s+.98)/4,p=e.p.length/3,m=a8(),h=r.clone(),g=t.clone(),_=.84+c()*.26;for(let t=0;t<3;t++){let s=t/2,c=a*(t===0?.55:1)*.5,p=n.clone().multiplyScalar(.85).addScaledVector(r,.28).normalize(),v=_*V(.6,1.06,s);for(let t of[-1,1])m8(e,m.copy(g).addScaledVector(u,c*t),p,t<0?d:f,s*.97+.01,[o[0]*v,o[1]*v,o[2]*v],0);g.addScaledVector(h,i/2),h.y-=l*.5,h.addScaledVector(n,-l*.25).normalize()}for(let t=0;t<2;t++){let n=p+t*2;e.i.push(n,n+1,n+2,n+1,n+3,n+2)}}function*_8(e,t,n,r,i,a){let o=e.p.length/3,s=e=>{let r=.16,i=a8();for(let a=0;a<60;a++){i.copy(n).addScaledVector(e,r);let a=t(i);if(a<2e-4||(r-=a*.8)<0)break}let a=6e-4;return{p:i,n:a8(t(i.clone().setX(i.x+a))-t(i.clone().setX(i.x-a)),t(i.clone().setY(i.y+a))-t(i.clone().setY(i.y-a)),t(i.clone().setZ(i.z+a))-t(i.clone().setZ(i.z-a))).normalize()}};for(let t=0;t<=i;t++){for(let n=0;n<=r;n++){let o=t/i*Math.PI,c=n/r*6.28318,l=s(a8(Math.sin(o)*Math.cos(c),Math.cos(o),Math.sin(o)*Math.sin(c)));m8(e,l.p,l.n,...l8,a(l.p,l.n),0)}yield}for(let t=0;t<i;t++)for(let n=0;n<r;n++){let i=o+t*(r+1)+n;e.i.push(i,i+1,i+r+1,i+1,i+r+2,i+r+1)}return e=>{let t=1-2*e(),n=e()*6.283,r=Math.sqrt(1-t*t);return s(a8(r*Math.cos(n),t,r*Math.sin(n)))}}function v8(e,t,n,r,i,a=14){let o=e.p.length/3;for(let o=0;o<=a;o++)for(let s=0;s<=a;s++){let c=o/a*Math.PI,l=s/a*6.28318,u=a8(Math.sin(c)*Math.cos(l),Math.cos(c),Math.sin(c)*Math.sin(l));m8(e,u.clone().multiply(n).add(t),u,...l8,r,i)}for(let t=0;t<a;t++)for(let n=0;n<a;n++){let r=o+t*(a+1)+n;e.i.push(r,r+1,r+a+1,r+1,r+a+2,r+a+1)}}function y8(e,t,n,r,i,a=10){let o=e.p.length/3;t.forEach((o,s)=>{let c=t[Math.min(s+1,t.length-1)].clone().sub(t[Math.max(s-1,0)]).normalize(),l=a8(0,1,0).cross(c);l.lengthSq()<.01&&l.set(1,0,0),l.normalize();let u=c.clone().cross(l);for(let t=0;t<=a;t++){let c=t/a*6.28318,d=l.clone().multiplyScalar(Math.cos(c)).addScaledVector(u,Math.sin(c));m8(e,o.clone().addScaledVector(l,Math.cos(c)*n[s][0]).addScaledVector(u,Math.sin(c)*n[s][1]),d,...l8,r[s],i)}});for(let n=0;n<t.length-1;n++)for(let t=0;t<a;t++){let r=o+n*(a+1)+t;e.i.push(r,r+a+1,r+1,r+1,r+a+1,r+a+2)}}function*b8(){let e=yield*f8(),t=u0(57),n=(e=1)=>[.86*e,.84*e,.79*e],r=c8(u8,.022),i=c8(d8,.012),a=p8(),o=e=>H(.046,.056,Math.abs(e.x))*H(.05,.062,e.y)*H(.135,.118,e.y)*H(.03,.012,e.z),s=yield*_8(a,r,a8(0,.09,.006),28,24,e=>n(.62*V(.55,1,H(-.005,.05,e.y))));for(let e=0;e<1500;e++){e%24==0&&(yield);let{p:r,n:i}=s(t);if(r.y<.006||r.y>.15&&t()<.6)continue;let c=o(r),l=a8(0,-1,-.25-.3*B(r.y*6)),u=l.addScaledVector(i,-l.dot(i)).normalize().multiplyScalar(.9).addScaledVector(i,.55+t()*.35).add(a8(t()-.5,t()-.5,t()-.5).multiplyScalar(.55)).normalize(),d=V(.8,1.04,H(0,.07,r.y));c>.5&&t()<.3?g8(a,r,i,a8(0,-1,-.35).addScaledVector(i,.12).normalize(),.02+t()*.012,.0048,[.1,.11,.13],t()*4|0,t,.1):g8(a,r,i,u,.013+t()*.012,.0125+t()*.007,n(d*(.93+t()*.1)),t()*4|0,t)}let c=[.5,.37,.26],l=[.05,.05,.055];for(let e of[1,-1])for(let[t,n]of[[-.5,.036],[0,.042],[.5,.036]]){let r=a8(e*.044,.01,.056),i=a8(Math.sin(t+e*.25),0,Math.cos(t+e*.25)),o=(e,t)=>r.clone().addScaledVector(i,n*e).setY(t);y8(a,[o(-.25,.014),o(.25,.012),o(.55,.009),o(.85,.006)],[[.0052,.005],[.005,.0048],[.0044,.0042],[.0034,.0034]],[c,c,c,c],.25),y8(a,[o(.82,.007),o(1,.007),o(1.12,.001)],[[.0022,.0024],[.0015,.0016],[3e-4,3e-4]],[l,l,l],.6,6)}let u=p8(),d=e=>Math.hypot(Math.abs(e.x)-.0238,e.y-.0135,e.z-.0235),f=e=>H(.032,.039,e.z)*H(.014,.005,Math.abs(e.x))*H(-.016,-.004,e.y),p=yield*_8(u,i,a8(0,.008,.004),26,20,e=>{let t=H(.015,.0095,d(e)),n=Math.max(t*.8,f(e)*.55);return[V(.55,.3,n),V(.54,.32,n),V(.51,.33,n)]});for(let e=0;e<820;e++){e%24==0&&(yield);let{p:r,n:i}=p(t),a=d(r);if(a<.0106||f(r)>.55||r.y<-.018&&t()<.5)continue;let o=a8(0,-.35,-1),s=o.addScaledVector(i,-o.dot(i)).normalize().multiplyScalar(1).addScaledVector(i,.4+t()*.3).add(a8(t()-.5,t()-.5,t()-.5).multiplyScalar(.5)).normalize(),c=H(.008,.024,a)*V(1,.55,H(.016,.036,r.z)),l=V(.74,1.03,H(.009,.019,a));g8(u,r,i,s,(.0076+t()*.0066)*V(.55,1,c),.0092*V(.6,1,c),n(l),t()*4|0,t,.2)}yield;for(let e of[1,-1])v8(u,a8(e*.0196,.0135,.0232),a8(.0086,.0098,.0098),[.2,.25,.27],.25,18),v8(u,a8(e*.0212,.0135,.0246),a8(.0086,.0083,.0083),[.012,.009,.008],.93,20);let m=[.34,.44,.47],h=[.2,.25,.29],g=[.07,.08,.095],_=[],v=[],y=[];for(let e=0;e<9;e++){let t=e/8;_.push(a8(0,.0085-.017*t**2.5,.0325+.0205*Math.sin(Math.min(t*1.25,1.2)*1.25)));let n=(1-t)**.6+.02;v.push([.0092*n,.0098*n]),y.push(t<.3?m:t<.7?h:g)}y8(u,_,v,y,.55,14);for(let e of[1,-1])v8(u,a8(e*.0066,.012,.0372),a8(.0012,.0012,.0012),[.02,.02,.02],.1,6);v8(u,a8(0,5e-4,.031),a8(.0066,.0042,.0105),[.42,.09,.1],.35,10);let b=p8();y8(b,[0,.35,.7,1].map(e=>a8(0,-.0012*e,.0175*e)),[[.008,.0034],[.007,.0032],[.0048,.0026],[6e-4,6e-4]],[m,h,h,g],.5,12),v8(b,a8(0,.0014,.0055),a8(.0044,.0014,.0065),[.5,.13,.14],.4,10),yield;let x=h8(a);yield;let S=h8(u);return yield,{body:x,head:S,jaw:h8(b),tex:e,mat:function(e){let t=new ou({map:e,vertexColors:!0,roughness:1,metalness:0,side:2,alphaTest:.3,envMapIntensity:.8});return t.onBeforeCompile=e=>{rv(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aG; varying float vG; varying vec3 vWp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vG = aG;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vG; varying vec3 vWp;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
if (!gl_FrontFacing) { normal = -normal; }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(1.0, .10, vG);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
{ float sh = auxAt(vWp.xz).r; reflectedLight.directDiffuse *= sh; reflectedLight.directSpecular *= sh; float fz = 1.0 - vG; vec3 L = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float bk = pow(saturate(dot(-normalize(vViewPosition), L) * .5 + .5), 3.0), rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.0);
  reflectedLight.indirectDiffuse += diffuseColor.rgb * fz * (uSunCol * sh * (.055 * saturate(dot(normal, L) * .5 + .5) + .10 * rim * bk) + uAmbSky * rim * .25); }`)},t}(e)}}var x8=class{g=new di;head=new di;jaw;body;constructor(e){let t=t=>{let n=new _s(t,e.mat);return n.receiveShadow=!0,n};this.body=t(e.body),this.jaw=t(e.jaw),this.jaw.position.set(0,5e-4,.0325),this.head.add(t(e.head),this.jaw),this.g.add(this.body,this.head)}pose(e,t,n,r,i,a){this.head.position.set(0,.158+i*.02,.02+i*.01),this.head.rotation.set(-n-r*.45,e,t,`YXZ`),this.jaw.rotation.x=.06+r*.85,this.body.scale.set(1+a*.015,1+i*.06,1+a*.015)}};function*S8(e,t,n=260){let r=e.mesh.geometry,i=r.attributes.position,a=r.attributes.normal,o=r.attributes.skinIndex,s=r.attributes.skinWeight,c=u0(23),l=p8(),u=[],d=[],f=a8(),p=a8();for(let e=0,t=0;t<n&&e<6e4;e++){e%400==399&&(yield);let n=c()*i.count|0;if(o.getX(n)!==0)continue;f.fromBufferAttribute(i,n),p.fromBufferAttribute(a,n);let r=f.z>.125;if(Math.hypot(Math.abs(f.x)-.0218,f.y-.0225,f.z-.153)<.02||f.z>.172||f.z<-.13||f.y<-.01&&c()<.6||c()>(r&&f.y>.02?1:f.y>.012?.35:.22))continue;let m=a8(0,0,-1),h=m.addScaledVector(p,-m.dot(p)).normalize().addScaledVector(p,.5+c()*.5).add(a8(c()-.5,c()-.5,c()-.5).multiplyScalar(.6)).normalize(),g=l.p.length/3;g8(l,f,p,h,(.012+c()*.016)*(r?.7:1),.011+c()*.008,[.84,.81,.76],c()*4|0,c,.1);for(let e=g;e<l.p.length/3;e++)u.push(0,o.getY(n),0,0),d.push(s.getX(n),s.getY(n),0,0);t++}let m=h8(l);return m.setAttribute(`skinIndex`,new ro(u,4)),m.setAttribute(`skinWeight`,new R(d,4)),m}function*C8(){let e=u0(8),t=[];for(let n=0;n<3;n++){let r=new Cl(.026,36,24),i=r.attributes.position,a=new Float32Array(i.count*3);yield;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e),a=n/.026;i.setXYZ(e,t*(1-.1*a),n*1.26,r*(1-.1*a))}yield,r.computeVertexNormals(),yield,r.setAttribute(`color`,new no(a.fill(1),3)),r.rotateZ(1.35+e()*.3),r.rotateY(n*2.1+.4),r.translate([.03,-.028,.004][n],.042,[.012,.018,-.036][n]),t.push(r),yield}let n=document.createElement(`canvas`);n.width=256,n.height=128;let r=n.getContext(`2d`);r.fillStyle=`#8f6246`,r.fillRect(0,0,256,128);for(let t=0;t<2600;t++){let n=e()*128,i=e(),a=e()<.06;r.fillStyle=`rgba(${70+i*60|0},${26+i*26|0},${14+i*12|0},${.25+e()*.5})`,r.beginPath(),r.ellipse(e()*256,n,a?3+e()*5:.5+e()*1.5,a?2+e()*3:.5+e(),e()*3,0,7),r.fill(),t%400==399&&(yield)}let i=new ml(n);i.colorSpace=_t,i.wrapS=Tl,yield;let a=new _s(ab(t),new ou({map:i,color:0xb9b0a6,roughness:.74}));return a.castShadow=a.receiveShadow=!0,a}function w8(e,[t,n,r],[i,a,o],s,c,l,u=0){let d=e.p.length/3;for(let d=0;d<=l;d++)for(let f=0;f<=c;f++){let p=d/l*Math.PI,m=f/c*6.28318,h=Math.sin(p),g=h*Math.cos(m),_=Math.cos(p),v=h*Math.sin(m),y=1+u*Math.sin(f*2.51+d*1.9)*h,b=Math.hypot(g/i,_/a,v/o),x=.72+.28*(_*.5+.5)+u*.8*Math.sin(f*2.51+d*1.9);e.p.push(t+g*i*y,n+_*a*y,r+v*o*y),e.n.push(g/i/b,_/a/b,v/o/b),e.c.push(s[0]*x,s[1]*x,s[2]*x)}for(let t=0;t<l;t++)for(let n=0;n<c;n++){let r=d+t*(c+1)+n;t&&e.i.push(r,r+1,r+c+1),t<l-1&&e.i.push(r+1,r+c+2,r+c+1)}}function T8(e,t,n,r,i,a){let o=e.p.length/3;for(let o=0;o<3;o++){let s=o*2.094,c=Math.cos(s),l=Math.sin(s);e.p.push(t+c*i,r,n+l*i,t+c*i*.7,0,n+l*i*.7),e.n.push(c,0,l,c,0,l),e.c.push(...a,...a)}for(let t=0;t<3;t++){let n=o+t*2,r=o+(t+1)%3*2;e.i.push(n,r,n+1,r,r+1,n+1)}}var E8=class{group=new di;a=[];b=[];g=[];constructor(){let e=[36,9,72],t=[function(){let e={p:[],n:[],c:[],i:[]},t=[.8,.75,.65],n=[.085,.075,.07];w8(e,[0,.62,-.05],[.31,.3,.52],t,10,7,.06),w8(e,[0,.8,.48],[.12,.13,.2],n,7,5),w8(e,[0,.9,.38],[.13,.1,.12],t,6,4),w8(e,[0,.6,-.56],[.07,.13,.06],t,5,3);for(let t of[-.15,.15])T8(e,t,.28,.42,.045,n),T8(e,t,-.34,.42,.045,n),w8(e,[t*1.05,.86,.4],[.09,.025,.045],n,4,3);return e}(),function(){let e={p:[],n:[],c:[],i:[]},t=[.42,.29,.17],n=[.24,.16,.1];w8(e,[0,.17,-.02],[.1,.105,.27],t,9,6),w8(e,[0,.185,-.19],[.12,.125,.15],t,7,5),w8(e,[0,.27,.25],[.06,.065,.105],t,7,5),w8(e,[0,.24,-.35],[.045,.055,.04],[.9,.88,.84],5,3);for(let r of[-1,1])w8(e,[r*.032,.37,.13],[.02,.035,.115],n,5,4),T8(e,r*.055,.2,.13,.02,t),T8(e,r*.08,-.24,.13,.03,t),w8(e,[r*.08,.03,-.17],[.025,.025,.09],t,4,3);return e}(),null];for(let n=0;n<3;n++){let r=new Td,i=t[n];i?(r.setAttribute(`position`,new R(i.p,3)),r.setAttribute(`normal`,new R(i.n,3)),r.setAttribute(`color`,new R(i.c,3)),r.setIndex(i.i)):(r.setAttribute(`position`,new R([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),r.setIndex([0,2,1,0,3,2]));let a=new Float32Array(e[n]*8),o=new pf(a,8);o.setUsage(Ct),r.setAttribute(`iP`,new bo(o,4,0)),r.setAttribute(`iQ`,new bo(o,4,4)),r.instanceCount=0,this.a.push(a),this.b.push(o),this.g.push(r);let s=new _s(r,new iu(i?{uniforms:{...tv},vertexShader:`attribute vec3 color; attribute vec4 iP, iQ; varying vec3 vC, vN, vW;
void main(){ float c = cos(iP.w), s = sin(iP.w), d = distance(cameraPosition, iP.xyz), k = iQ.y * mix(${n?`1.35, 5.0`:`1.0, 2.8`}, smoothstep(18.0, 170.0, d)), pc = cos(iQ.w), ps = sin(iQ.w);
  vec3 p = position * k, n = normal; p.yz = vec2(p.y * pc - p.z * ps, p.y * ps + p.z * pc); n.yz = vec2(n.y * pc - n.z * ps, n.y * ps + n.z * pc); p.y += iQ.x * k;
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); vN = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s); vC = color * iQ.z; vW = iP.xyz + p; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`varying vec3 vC, vN, vW; ${nv}
void main(){ vec3 n = normalize(vN); float sh = auxAt(vW.xz).r * cloudShade(vW.xz), l = max(dot(n, uSunDir) * .8 + .2, 0.0); vec3 V = normalize(cameraPosition - vW); float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0) * max(dot(-V, uSunDir) * .5 + .5, 0.0);
  vec3 c = vC * (uSunCol * (l + rim * .5) * sh * .34 + mix(uAmbGround, uAmbSky, n.y * .5 + .5) * .95); gl_FragColor = vec4(applyAtmos(c, vW - cameraPosition, cameraPosition), 1.0); }`}:{uniforms:{...tv},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 iP, iQ; varying vec2 vU; varying vec2 vK; varying vec3 vW;
void main(){ vU = position.xz; vK = iQ.zw; float c = cos(iP.w), s = sin(iP.w); vec2 q = vec2(position.x * iQ.x, position.z * iQ.y); vW = iP.xyz + vec3(q.x * c + q.y * s, .05, q.y * c - q.x * s); vec4 v = viewMatrix * vec4(vW, 1.0); v.xyz *= 1.0 - min(1.4 / length(v.xyz), .5); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vU; varying vec2 vK; varying vec3 vW; ${nv}
void main(){ float a; if (vK.y < .5) a = smoothstep(1.0, .35, length(vU)); else { vec2 q = vU; float w = smoothstep(1.0, .72, abs(q.x)) * smoothstep(.30, .10, abs(q.y - .16 + abs(q.x) * .42)), b = smoothstep(1.0, .4, length(vec2(q.x * 7.0, q.y * 1.25))); a = max(w, b); }
  a *= vK.x * auxAt(vW.xz).r * cloudShade(vW.xz) * (1.0 - uStorm); if (a < .01) discard; gl_FragColor = vec4(applyAtmos(vec3(.012, .016, .012), vW - cameraPosition, cameraPosition), a); }`}));s.frustumCulled=!1,s.visible=!1,n===2&&(s.renderOrder=1),this.group.add(s)}}prime(e){for(let t=0;t<3;t++)this.a[t].set([e.x,e.y,e.z,0,t<2?0:1,1,1,0]),this.b[t].clearUpdateRanges(),this.b[t].needsUpdate=!0,this.g[t].instanceCount=1}off(){for(let e of this.group.children)e.visible=!1}update(e,t,n){let r=[0,0,0],i=tv.uSunDir.value,a=Math.min(1/Math.max(i.y,.2),3.2),o=Math.atan2(-i.x,-i.z),s=(e,t)=>{let n=r[e]*8;n+8>this.a[e].length||(this.a[e].set(t,n),r[e]++)},c=(t,r)=>{for(let c of r){if(c.y<-50||!n(ex.set(c.x,c.y,c.z)))continue;let r=c.v>2?Math.cos(e.beat*(t?13:11)+c.ph)*(t?.32:.14):0;s(t,[c.x,c.y-.02,c.z,c.a,c.h,c.size,c.tone,r]);let l=t?.3:.52,u=l*a*.8;s(2,[c.x-i.x*u*.6,c.y,c.z-i.z*u*.6,o,l,u+l*.4,.62,0])}};e.herdOn&&c(0,e.sheep),e.hareOn&&c(1,e.hares);let l=t.agl/Math.max(i.y,.2),u=0;for(let e=0;e<3;e++)u=wv(t.pos.x-i.x*l,t.pos.z-i.z*l),l=(t.pos.y-u)/Math.max(i.y,.2);if(u>1&&l>0&&l<260){let e=.62+l*.012,n=Math.max(.12,.8*(1-l/240));s(2,[t.pos.x-i.x*l,u,t.pos.z-i.z*l,Math.atan2(t.vel.x,t.vel.z),e*(1.15-.75*t.tuck),e,n,1])}for(let e=0;e<3;e++)this.g[e].instanceCount=r[e],this.group.children[e].visible=r[e]>0,r[e]&&(this.b[e].clearUpdateRanges(),this.b[e].addUpdateRange(0,r[e]*8),this.b[e].needsUpdate=!0)}},ex=new L,tx=()=>({phase:0,amp:0,fold:0,dihedral:.06,sweep:0,twist:0,spread:.1,tailPitch:0,tailRoll:0,legs:0,headYaw:0,headPitch:0,flutter:0,bend:0,brake:0,perch:0}),q=L,nx=class{p=[];n=[];uv=[];c=[];si=[];sw=[];ex=[];idx=[];get count(){return this.p.length/3}v(e,t,n,r,i,a=0,o=1,s=0,c=0){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(...n),this.c.push(...r),this.si.push(i,s,0,0),this.sw.push(1-c,c,0,0),this.ex.push(a,o),this.count-1}grid(e,t,n,r=!1){for(let i=0;i<n-1;i++)for(let n=0;n<t-1;n++){let a=e+i*t+n,o=a+1,s=a+t,c=s+1;r?this.idx.push(a,s,o,o,s,c):this.idx.push(a,o,s,o,c,s)}}auto(e,t,n){let r=e=>new q(this.p[e*3],this.p[e*3+1],this.p[e*3+2]),i=(e,t,n)=>{let i=r(e),a=r(t).sub(i).cross(r(n).sub(i)),o=new q;for(let r of[e,t,n])o.add(ax.set(this.n[r*3],this.n[r*3+1],this.n[r*3+2]));a.dot(o)>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)};for(let r=0;r<n-1;r++)for(let n=0;n<t-1;n++){let a=e+r*t+n,o=a+1,s=a+t,c=s+1;i(a,o,s),i(o,c,s)}}},rx=class e{sp;lod;mesh;pose=tx();M;skel;uni={uFl:{value:new ar},uLit:{value:0},uEdge:{value:0},uDim:{value:0}};nb=0;iHead;iLeg;iTail;iF=[];iC=[];stations=[];footPos=new q;tip=new q;constructor(e,t=0,n,r,i=!1){this.sp=e,this.lod=t;let a=e.wing;this.iHead=1,this.iLeg=2,this.iTail=4,this.nb=4+e.tail.n;let o=a.nPri+a.nSec;this.stations=[{s:0,seg:-1}];for(let e=0;e<a.nSec;e++)this.stations.push({s:(e+.5)/a.nSec,seg:0});for(let e=0;e<a.nPri;e+=2)this.stations.push({s:(e+.7)/a.nPri,seg:1});for(let e=0;e<2;e++)this.iF[e]=this.nb,this.nb+=o,this.iC[e]=this.nb,this.nb+=this.stations.length;r?(this.uni=r.uni,this.footPos.copy(r.footPos),this.rig(r.mesh.geometry,r.mesh.material)):i||m0(this.grow(n))}static*make(t,n=0){let r=new e(t,n,void 0,void 0,!0);return yield*r.grow(),r}*grow(e){let t=new nx,n=u0(4),r=this.sp;yield*this.body(t,n),this.head(t),yield,this.lod||(yield*this.legs(t));for(let e=0;e<2;e++)yield*this.wing(t,e,n),yield;this.tail(t),yield;let i=new _o;i.setAttribute(`position`,new R(t.p,3)),i.setAttribute(`normal`,new R(t.n,3)),i.setAttribute(`uv`,new R(t.uv,2)),i.setAttribute(`color`,new R(t.c,3)),yield,i.setAttribute(`skinIndex`,new ro(t.si,4)),i.setAttribute(`skinWeight`,new R(t.sw,4)),i.setAttribute(`aEx`,new R(t.ex,2)),i.setIndex(t.idx),yield,e??=new ou({map:eb(r),vertexColors:!0,roughness:.78,metalness:0,alphaTest:.42,envMapIntensity:1});let a=this.uni;e.onBeforeCompile=e=>{rv(e),Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aEx; uniform vec4 uFl; varying float vGl; varying vec3 vWp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ float f2 = aEx.x * aEx.x; float ph = float(skinIndex.x) * 2.4;
  transformed.y += f2 * (uFl.z + uFl.x * (sin(uFl.y * 61.0 + ph + aEx.x * 3.0) + .6 * sin(uFl.y * 97.0 + ph * 1.7 + position.x * 60.0))); vGl = aEx.y; }`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGl; varying vec3 vWp; uniform float uLit, uEdge, uDim;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(.14, roughnessFactor, vGl); roughnessFactor *= mix(1.0, .72, uWet * vGl);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
{ float sh = auxAt(vWp.xz).r; sh = mix(sh, 1.0, smoothstep(0.0, 120.0, vWp.y - 150.0)); reflectedLight.directDiffuse *= sh; reflectedLight.directSpecular *= sh;
  // 羽毛邊緣透光的柔光
  float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (uAmbSky * .5 + uSunCol * .06 * sh) * vGl;
  float e = 1.0 - saturate(dot(normal, normalize(vViewPosition))); reflectedLight.indirectDiffuse += uLit * (diffuseColor.rgb * uAmbSky * 1.1 + uHorizon * (e * e * .5 + .04));
  vec3 up = normalize((viewMatrix * vec4(uSunDir * .55 + vec3(0.0, .8, 0.0), 0.0)).xyz); reflectedLight.indirectDiffuse += uEdge * mix(.45, 1.0, sh) * uSunCol * pow(e, 4.0) * smoothstep(-.1, .5, dot(normal, up));
  reflectedLight.directDiffuse *= 1.0 - uDim; reflectedLight.indirectDiffuse *= 1.0 - uDim * .8; reflectedLight.directSpecular *= 1.0 - uDim * .6; }`)},this.rig(i,e)}rig(e,t){this.M=new Float32Array(this.nb*16);let n=Array.from({length:this.nb},()=>new nc);this.skel=new oc(n,n.map(()=>new ur)),this.skel.boneMatrices=this.M,this.skel.computeBoneTexture(),this.M=this.skel.boneMatrices,this.skel.update=()=>{this.skel.boneTexture&&(this.skel.boneTexture.needsUpdate=!0)},this.mesh=new tc(e,t),this.mesh.boundingSphere=new co(new q,1.2),this.mesh.bindMode=is,this.mesh.bind(this.skel,new ur),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.scale.setScalar(this.sp.scale),this.apply(0)}attach(e,t){let n=new tc(e,t);return n.boundingSphere=new co(new q,1.2),n.bindMode=is,n.bind(this.skel,new ur),n.frustumCulled=!1,this.mesh.add(n),n}footAt(e){return this.mesh.updateMatrix(),e.copy(this.footPos).applyMatrix4(ix.fromArray(this.M,this.iLeg*16)).applyMatrix4(this.mesh.matrix)}get tris(){return this.mesh.geometry.index.count/3}prof(e){let t=this.sp.profile,n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let r=t[Math.max(n-1,0)],i=t[n],a=t[n+1],o=t[Math.min(n+2,t.length-1)],s=B((e-i[0])/(a[0]-i[0]));return[1,2,3,4].map(e=>{let t=(a[e]-r[e])/(a[0]-r[0]||1)*(a[0]-i[0]),n=(o[e]-i[e])/(o[0]-i[0]||1)*(a[0]-i[0]),c=s*s,l=c*s;return(2*l-3*c+1)*i[e]+(l-2*c+s)*t+(3*c-2*l)*a[e]+(l-c)*n})}surf(e,t,n=new q){let[r,i,a,o]=this.prof(e),s=Math.cos(t),c=Math.sin(t);return n.set(Math.sign(c)*Math.abs(c)**.92*r,o+(s>0?i:a)*Math.sign(s)*Math.abs(s)**.92,e)}snorm(e,t){let n=this.surf(e+.002,t),r=this.surf(e-.002,t),i=this.surf(e,t+.03),a=this.surf(e,t-.03),o=n.sub(r).cross(i.sub(a)).normalize(),s=this.surf(e,t);return s.y-=this.prof(e)[3],o.dot(s.setZ(0))<0&&o.negate(),o}hw(e){return H(this.sp.headZ[0],this.sp.headZ[1],e)}*body(e,t){let n=this.sp.profile,r=n[0][0],i=n[n.length-1][0],a=this.lod>1?6:this.lod?12:36,o=this.lod>1?7:this.lod?15:58,s=e.count;for(let t=0;t<=o;t++){let n=V(r,i,1-(1-t/o)**1.35);for(let t=0;t<=a;t++){let r=t/a*Math.PI*2,i=this.surf(n,r),o=this.sp.tint(n,r,i.y);e.v(i,this.snorm(n,r),_6(0,.5,.62),o.c,0,0,1,this.iHead,this.hw(n))}t%6==5&&(yield)}if(e.auto(s,a+1,o+1),yield,this.lod)return;let c=this.sp.eye,l=this.sp.featherStep,u=this.sp.headZ[1]+.004;for(let n=i-.004,a=0;n>r+.012;a++){let o=n>u?.55:n>this.sp.headZ[0]?.78:1,s=l*o,[d,f,p]=this.prof(n),m=Math.PI*(d+(f+p)/2),h=Math.max(6,Math.round(m/(s*1.05)));for(let l=0;l<h;l++){let u=(l+(a&1)*.5+(t()-.5)*.3)/h*Math.PI*2,d=n+(t()-.5)*s*.4,f=s*(1.9+t()*.4),p=s*1.62,m=this.surf(d-f*.5,u);if(Math.hypot(m.y-c.y,m.z-c.z)<c.r*1.25+f*.42&&Math.abs(m.x)>c.x*.5)continue;let g=e.count,_=this.sp.tint(d-f*.45,u,this.surf(d-f*.45,u).y),v=.88+t()*.24;for(let n=0;n<3;n++)for(let a=0;a<3;a++){let s=n/2,c=B(d-s*f,r+.001,i-.001),l=Math.max(this.prof(c)[0],.006),m=u+(a-1)*p*.5/l,h=this.surf(c,m),g=this.snorm(c,m);h.addScaledVector(g,6e-4*o+s*.0021*o*(.7+t()*.5)+(a===1?5e-4:0)),e.v(h,g,_6(_.cell,a/2,s),[_.c[0]*v,_.c[1]*v,_.c[2]*v],0,s*.16*o,1,this.iHead,this.hw(c))}e.auto(g,3,3),l%12==11&&(yield)}n-=s*.92,yield}}ball(e,t,n,r,i,a,o=1,s=12){let c=e.count;for(let c=0;c<=s/2;c++)for(let l=0;l<=s;l++){let u=c/(s/2)*Math.PI,d=l/s*Math.PI*2,f=new q(Math.sin(u)*Math.cos(d),Math.cos(u),Math.sin(u)*Math.sin(d));e.v(f.clone().multiply(new q(n*o,n,n)).add(t),f,_6(0,.5,.62),r,i,0,a)}e.auto(c,s+1,s/2+1)}tube(e,t,n,r,i,a,o=8){let s=e.count,c=new q(0,1,0);t.forEach((s,l)=>{let u=t[Math.min(l+1,t.length-1)].clone().sub(t[Math.max(l-1,0)]).normalize(),d=Math.abs(u.y)>.95?new q(1,0,0):c.clone().cross(u).normalize(),f=u.clone().cross(d).normalize();for(let t=0;t<=o;t++){let c=t/o*Math.PI*2,u=d.clone().multiplyScalar(Math.cos(c)).addScaledVector(f,Math.sin(c));e.v(s.clone().addScaledVector(d,Math.cos(c)*n[l][0]).addScaledVector(f,Math.sin(c)*n[l][1]),u,_6(0,.5,.62),r[l],i,0,a)}}),e.auto(s,o+1,t.length)}head(e){let{eye:t,beak:n}=this.sp,r=this.iHead,i=this.lod;for(let a of[1,-1])if(!(i>1)){if(i)this.ball(e,new q((t.x+t.r*.3)*a,t.y,t.z),t.r*1.1,[.01,.008,.008],r,0,.7,6);else if(this.ball(e,new q((t.x+t.r*.1)*a,t.y,t.z),t.r*1.26,t.ring,r,.8,.42,18),this.ball(e,new q((t.x+t.r*.24)*a,t.y,t.z),+t.r,t.iris,r,0,.66,18),this.ball(e,new q((t.x+t.r*.44)*a,t.y,t.z),t.r*.66,[.004,.004,.005],r,0,.74,14),n.hook>.3){let n=this.sp.tint(t.z,.7,t.y).c;this.tube(e,[new q((t.x-t.r*.1)*a,t.y+t.r*.85,t.z-t.r*1.7),new q((t.x+t.r*.45)*a,t.y+t.r*1.22,t.z),new q((t.x-t.r*.2)*a,t.y+t.r*.75,t.z+t.r*1.7)],[[3e-4,3e-4],[t.r*.42,t.r*.3],[3e-4,3e-4]],[n,n,n],r,1,6)}}let a=[],o=[],s=[],c=i>1?3:i?4:9;for(let e=0;e<c;e++){let t=e/(c-1),r=n.len*Math.sin(Math.min(t*1.25,1.2)*1.25)*.98,i=-n.hook*n.len*t**2.6;a.push(new q(0,n.y+i,n.z+r));let l=(1-t)**.62+.015;o.push([n.w*l,n.h*l]);let u=H(.18,.34,t);s.push([V(n.base[0],n.tip[0],u),V(n.base[1],n.tip[1],u),V(n.base[2],n.tip[2],u)])}this.tube(e,a,o,s,r,.28,i>1?3:i?6:12),i||this.tube(e,[0,.4,.75,.95].map(e=>new q(0,n.y-n.h*.72,n.z+n.len*e*.72)),[0,.4,.75,.95].map(e=>[n.w*.62*(1-e*.85),n.h*.42*(1-e*.8)]),[n.base,n.tip,n.tip,n.tip],r,.35,10)}*legs(e){let t=this.sp.foot,n=-.012,r=-this.prof(n)[2]*.72+this.prof(n)[3];for(let i=0;i<2;i++){let a=i?-1:1,o=this.iLeg+i,s=new q(this.sp.profile[7][1]*.5*a,r,n),c=this.sp.tint(n,2.5,-1).c,l=s.clone().add(new q(.004*a,-.03*t.size,.008)),u=l.clone().add(new q(0,-t.tarsus,-.012));this.tube(e,[s.clone().add(new q(0,.02,0)),s.clone().lerp(l,.45),l,l.clone().lerp(u,.12)],[[.019*t.size,.021*t.size],[.017*t.size,.018*t.size],[.0085*t.size,.009*t.size],[.002,.002]],[c,c,c,c],o,1,10);for(let n=0;n<6;n++)for(let r=0;r<9;r++){let i=s.clone().lerp(l,n/6*.95-.08),a=s.clone().lerp(l,n/6*.95+.34),u=(r+(n&1)*.5)/9*Math.PI*2,d=V(.0192,.0098,n/6)*t.size,f=V(.0192,.0098,Math.min(1,n/6+.34))*t.size+.0022,p=e.count,m=.92+(r*7+n*3)%5*.035;for(let t=0;t<3;t++)for(let n=0;n<3;n++){let r=u+(n-1)*.44,s=new q(Math.cos(r),.15,Math.sin(r)).normalize(),l=V(d,f,t/2)+(n===1?6e-4:0);e.v(i.clone().lerp(a,t/2).addScaledVector(s,l),s,_6(1,n/2,t/2),[c[0]*m,c[1]*m,c[2]*m],o,t*.04,1)}e.auto(p,3,3)}this.tube(e,[l,l.clone().lerp(u,.5),u],[[.0038*t.size,.004*t.size],[.0032*t.size,.0036*t.size],[.0044*t.size,.0042*t.size]],[t.c,t.c,t.c],o,.55,8);for(let[n,r]of[[-.42,.85],[0,1],[.42,.85],[Math.PI,.62]]){let i=.042*t.size*r,a=new q(Math.sin(n),0,Math.cos(n)),s=(e,n)=>u.clone().addScaledVector(a,i*e).add(new q(0,n*t.size,0)),c=.003*t.size;this.tube(e,[s(0,0),s(.3,.001),s(.62,-.002),s(.85,-.01)],[[c,c],[c*1.12,c],[c*.95,c*.95],[c*.72,c*.72]],[t.c,t.c,t.c,t.c],o,.55,7),this.tube(e,[s(.82,-.009),s(.96,-.014),s(1,-.022),s(.96,-.028)],[[c*.7,c*.8],[c*.5,c*.55],[c*.3,c*.33],[1e-4,1e-4]],[[.02,.02,.022],[.02,.02,.022],[.03,.03,.03],[.03,.03,.03]],o,.25,6)}i||this.footPos.copy(u).setX(0),yield}}quill(e,t,n,r,i,a,o,s,c=[1,1,1],l=1){for(let u of[0,1]){let d=e.count,f=this.lod>1?1:this.lod?2:6,p=this.lod>1?2:3;for(let d=0;d<=f;d++)for(let m=0;m<p;m++){let h=d/f,g=m/(p-1),_=(g-.3)*r*s,v=-(1-Math.abs(g-.3)*1.6)*-.0016-h*h*n*.05,y=(g-.4)*.5*s*(u?-1:1);e.v(new q(_*a,o+v-(u?5e-4:0),-h*n),new q(-y*a*0+(g-.4)*.35*a*s,u?-1:1,0).normalize(),g6(i+u,g,h),c,t,h*l*Math.sqrt(n/.25))}e.auto(d,p,f+1)}}*wing(e,t,n){let r=t?-1:1,i=this.sp.wing,a=this.sp.wingTint;for(let n=0;n<i.nSec;n++){let a=n/(i.nSec-1);this.quill(e,this.iF[t]+n,V(i.sec[0],i.sec[1],a)*(n===0?.8:n===1?.9:n===2?.97:1),i.width*(1.25-.1*a),h6.secT,r,n*-35e-5,-1)}for(let n=0;n<i.nPri;n++){let a=n/(i.nPri-1),o=a<.86?V(i.pri[0],i.pri[1],(a/.86)**.92):V(i.pri[1],i.pri[2],(a-.86)/.14);this.quill(e,this.iF[t]+i.nSec+n,o,i.width*V(1.12,.92,a)*(1-i.finger*.25*a),h6.priT,r,-.0035-n*4e-4,-1)}if(yield,this.lod>1){let n=this.stations.map((e,t)=>t).filter((e,t,n)=>e%2==0||e===n.length-1),o=[[1,0],[.55,.8],[-.62,.1],[.4,-.18],[1,0]],s=e.count;n.forEach(n=>{let r=V(.0145,.0045,Math.min(1,n/(this.stations.length-1)*1.15))*(i.chord/.035);o.forEach(([i,o],s)=>e.v(new q(0,o*r,i),new q(0,s===0||s===4?0:s<3?1:-1,i>.7?.9:.1).normalize(),_6(0,.5,.62),s<3?s?a.top:a.edge:a.under,this.iC[t]+n))}),e.grid(s,o.length,n.length,r>0);return}let o=this.stations,s=o.length,c=[[1,0],[.96,.3],[.8,.62],[.55,.8],[.2,.72],[-.2,.45],[-.62,.16],[-.62,.04],[-.1,-.1],[.4,-.18],[.8,-.2],[.97,-.14],[1,0]],l=e.count;o.forEach((n,r)=>{let o=V(.0145,.0045,Math.min(1,r/(s-1)*1.15))*(i.chord/.035);c.forEach(([n,i],s)=>{let c=s<7,l=H(.72,1,n),u=c?[V(a.top[0],a.edge[0],l),V(a.top[1],a.edge[1],l),V(a.top[2],a.edge[2],l)]:a.under,d=s===0||s===12?0:c?1:-1;e.v(new q(0,i*o,n),new q(0,d,n>.7?.9:.1).normalize(),_6(0,.5,.62),u,this.iC[t]+r)})}),e.grid(l,c.length,s,r>0);let u=[[.93,.3,1],[.76,.34,1],[.58,.4,1],[.38,.48,1],[.14,.72,0]];for(let l=0;l<s-1;l++){yield;for(let d of[0,1])u.forEach(([u,f],p)=>{if(this.lod&&(d||p!==4&&p!==1)||l===0&&p===4)return;let m=this.lod?1:2;for(let h=0;h<m;h++){let g=(h+(p&1)*.5)/m,_=V(.0145,.0045,Math.min(1,(l+g)/(s-1)*1.15))*(i.chord/.035),v=o[l].seg===1,y=e.count,b=1-p/4*.22*!d,x=d?0:H(.7,1,u),S=d?a.under:[V(a.top[0],a.edge[0],x),V(a.top[1],a.edge[1],x),V(a.top[2],a.edge[2],x)],C=(.86+n()*.26)*b,w=[S[0]*C,S[1]*C,S[2]*C],T=f*(p===4&&v?1.25:1)*(.9+n()*.2),E=e=>{let t=0,n=d?c.slice(6).reverse():c.slice(0,7);for(;t<n.length-2&&e<n[t+1][0];)t++;let r=B((e-n[t][0])/(n[t+1][0]-n[t][0]));return V(n[t][1],n[t+1][1],r)*_};for(let n=0;n<3;n++)for(let i=0;i<3;i++){let o=n/2,s=u-o*T,c=g+(i/2-.5)*(p===4?.86:.78),f=(7e-4+o*.0017)*(d?-1:1),m=s>-.62?E(s):d?-.0012:.0016,h=B(c,0,1);e.v(new q(0,m+f,s),new q(r*(i-1)*.22,d?-1:1,u>.8?.5:.05).normalize(),_6(d?a.underCell:p>2?0:a.topCell,i/2,o),w,this.iC[t]+l,o*.14,1,this.iC[t]+l+1,h)}e.grid(y,3,3,r>0==!!d)}})}}tail(e){let t=this.sp.tail;for(let n=0;n<t.n;n++){let r=(n-(t.n-1)/2)/((t.n-1)/2),i=t.len*(1-t.wedge*Math.abs(r));this.quill(e,this.iTail+n,i,t.w,h6.tailT,r>=0?1:-1,(1-Math.abs(r))*.004,-1,[1,1,1],.55)}}snapshot(e,t,n=0){let r=this.mesh.geometry,i=r.attributes.position.array,a=r.attributes.normal.array,o=r.attributes.skinIndex.array,s=r.attributes.skinWeight.array,c=this.M,l=this.sp.scale;for(let r=0;r<i.length/3;r++)for(let u=0;u<3;u++){let d=0,f=0;for(let e=0;e<2;e++){let t=s[r*4+e];if(!t)continue;let n=o[r*4+e]*16+u;d+=t*(c[n]*i[r*3]+c[n+4]*i[r*3+1]+c[n+8]*i[r*3+2]+c[n+12]),f+=t*(c[n]*a[r*3]+c[n+4]*a[r*3+1]+c[n+8]*a[r*3+2])}e[n+r*4+u]=d*l,t[n+r*4+u]=f}}set(e,t,n,r,i,a,o=1){let s=this.M,c=e*16,l=a?-1:1;s[c]=t.x,s[c+1]=t.y*l,s[c+2]=t.z*l,s[c+3]=0,s[c+4]=n.x*l,s[c+5]=n.y,s[c+6]=n.z,s[c+7]=0,s[c+8]=r.x*l*o,s[c+9]=r.y*o,s[c+10]=r.z*o,s[c+11]=0,s[c+12]=i.x*l,s[c+13]=i.y,s[c+14]=i.z,s[c+15]=1}pivot(e,t,n){let r=ix.makeRotationFromEuler(n),i=ax.copy(t).applyMatrix4(r);r.elements[12]=t.x-i.x,r.elements[13]=t.y-i.y,r.elements[14]=t.z-i.z,r.toArray(this.M,e*16)}apply(e){let t=this.pose,n=this.sp,r=n.wing;ix.identity().toArray(this.M,0),this.uni.uFl.value.set(t.flutter*.0035,e,t.bend*.05,0),this.pivot(this.iHead,ox.set(0,n.profile[5][4],(n.headZ[0]+n.headZ[1])/2-.01),sx.set(-t.headPitch,t.headYaw,0,`YXZ`));let i=-.012,a=-this.prof(i)[2]*.55;for(let e=0;e<2;e++){this.pivot(this.iLeg+e,ox.set(0,a,i),sx.set(V(1.72,-.75,t.legs),0,0));let n=V(.42,1,H(0,.4,t.legs)),r=(this.iLeg+e)*16,o=this.M;for(let e=0;e<12;e++)o[r+e]*=n;o[r+13]=a+(o[r+13]-a)*n,o[r+14]=i+(o[r+14]-i)*n}let o=n.tail.n,s=t.tailPitch;for(let e=0;e<o;e++){let r=(e-(o-1)/2)/((o-1)/2),i=-r*(.05+t.spread*.62),a=t.tailRoll;ux.set(+Math.sin(i),s+Math.sin(-i)*Math.sin(a)-Math.abs(r)*t.spread*.1,Math.cos(i)).normalize(),lx.set(Math.sin(-a),1,0).addScaledVector(ux,0),cx.crossVectors(lx,ux).normalize(),lx.crossVectors(ux,cx),this.set(this.iTail+e,cx,lx,ux,dx.set(-r*-.008,.002,n.tail.z),!1)}let c=Math.max(0,Math.cos(t.phase))*t.amp,l=H(0,1,B(t.fold+c*.22)),u=t.dihedral+t.amp*Math.sin(t.phase),d=t.amp*.55*Math.sin(t.phase-1),f=V(0,-.8,l*l),p=V(u,0,l)+f,m=p+V(d+t.bend*.1,0,l),h=V(-.34-t.sweep*.5,-1.5,l),g=V(.42+t.sweep*.25,1.42,l),_=V(-.12-t.sweep*.75-t.brake*-.15,-1.54,l),v=fx.set(r.S[0],r.S[1],r.S[2]),y=(e,t,n)=>n.set(Math.cos(e)*Math.cos(t),Math.cos(e)*Math.sin(t),Math.sin(e));y(h,p,px),y(g,p,mx),y(_,m,hx),gx.copy(v).addScaledVector(px,r.hum),_x.copy(gx).addScaledVector(mx,r.fore),vx.copy(_x).addScaledVector(hx,r.hand);let b=r.nSec,x=r.nPri,S=t.twist;for(let e=0;e<b+x;e++){let n=e<b,i=n?e/(b-1):(e-b)/(x-1),a=n?V(p,m,i*.3):m,o=n?V(-1.62,-1.3,i):V(-1.24,-.3-r.finger*0-t.sweep*.72,i**.9);o=V(o,-1.545+(n?.05*i:.055-.05*i),l),n?e<3?dx.copy(v).lerp(gx,.3+e*.27):dx.copy(gx).lerp(_x,(e-3+.3)/(b-3)):dx.copy(_x).lerp(vx,(e-b+.3)/x),y(o,a,ux).negate(),yx.set(-Math.sin(a),Math.cos(a),0);let s=n?0:r.finger*i*(.16+t.bend*.1)*(1-l);ux.addScaledVector(yx,-s+S*(n?.5:1)+(l>.5?(e-b)*-6e-4:0)).normalize(),cx.crossVectors(yx,ux).normalize(),lx.crossVectors(ux,cx),dx.addScaledVector(yx,-.001),this.set(this.iF[0]+e,cx,lx,ux,dx,!1),this.set(this.iF[1]+e,cx,lx,ux,dx,!0)}this.tip.copy(dx).addScaledVector(ux,-r.pri[2]*.92);let C=this.stations;bx.copy(v).add(ax.set(.006,0,.022*(r.chord/.035)));for(let e=0;e<C.length;e++){let t=C[e],n=p;t.seg<0?(dx.copy(v).add(ax.set(-.012,0,-.03)),xx.copy(bx).add(ax.set(-.012,0,.004))):t.seg===0?(dx.copy(gx).lerp(_x,t.s),xx.copy(bx).lerp(_x,.12+.88*t.s),y(1.2,p,ax),xx.addScaledVector(ax,r.chord*.42)):(n=m,dx.copy(_x).lerp(vx,t.s),y(_+1.35,m,ax),xx.copy(dx).addScaledVector(ax,r.chord*V(.55,.22,t.s))),ux.copy(xx).sub(dx);let i=ux.length(),a=r.chord*.3;i<a&&(y(1.2,n,ux),i=a),ux.normalize(),i=Math.max(i,a),yx.set(-Math.sin(n),Math.cos(n),0),cx.crossVectors(yx,ux).normalize(),lx.crossVectors(ux,cx).normalize(),this.set(this.iC[0]+e,cx,lx,ux,dx,!1,i),this.set(this.iC[1]+e,cx,lx,ux,dx,!0,i)}}},ix=new ur,ax=new q,ox=new q,sx=new br,cx=new q,lx=new q,ux=new q,dx=new q,fx=new q,px=new q,mx=new q,hx=new q,gx=new q,_x=new q,vx=new q,yx=new q,bx=new q,xx=new q,Sx=12,Cx=13,wx=14,Tx=class{cap;mesh;n=0;a;ib;geo;static*bake(e,t,n){let r=yield*rx.make(e,n),i=r.mesh.geometry.attributes.position.count,a=new Float32Array(i*4*wx),o=new Float32Array(i*4*wx),s=r.pose;yield;for(let e=0;e<wx;e++)Object.assign(s,tx(),{dihedral:t.dihedral??.1,spread:.25}),e<Sx?(s.phase=e/Sx*Math.PI*2,s.amp=t.amp??.85):e===Cx&&(s.fold=.62,s.dihedral=.9,s.spread=.5),r.apply(0),r.snapshot(a,o,e*i*4),yield;let c=[];for(let e of[a,o]){let t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=Ta.toHalfFloat(e[n]),(n&16383)==16383&&(yield);let n=new rc(t,i,wx,E,v);n.needsUpdate=!0,c.push(n)}return{b:r,tP:c[0],tN:c[1]}}constructor(e,t,{b:n,tP:r,tN:i}){this.cap=t;let a=n.mesh.geometry,o=this.geo=new Td;o.boundingSphere=new co(new L,1.2),o.index=a.index,o.setAttribute(`position`,a.attributes.position),o.setAttribute(`normal`,a.attributes.normal),o.setAttribute(`uv`,a.attributes.uv),o.setAttribute(`color`,a.attributes.color),this.a=new Float32Array(t*11),this.ib=new pf(this.a,11),this.ib.setUsage(Ct),o.setAttribute(`iP`,new bo(this.ib,3,0)),o.setAttribute(`iR`,new bo(this.ib,4,3)),o.setAttribute(`iF`,new bo(this.ib,4,7)),o.instanceCount=0;let s=e===x6(`crow`)?`0.0`:`1.0`,c=new su({map:eb(e),vertexColors:!0,alphaTest:.42});c.onBeforeCompile=e=>{rv(e),e.uniforms.tP={value:r},e.uniforms.tN2={value:i},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 iP; attribute vec4 iR, iF; uniform highp sampler2D tP, tN2; varying vec3 vWp, vWn; varying float vFar;
vec3 qr(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 vat(sampler2D t){ float f = fract(iF.x) * 12.0; int a = int(f), b = (a + 1) % 12; vec3 fl = mix(texelFetch(t, ivec2(gl_VertexID, a), 0).xyz, texelFetch(t, ivec2(gl_VertexID, b), 0).xyz, fract(f));
  fl = mix(fl, texelFetch(t, ivec2(gl_VertexID, 12), 0).xyz, iF.y); return mix(fl, texelFetch(t, ivec2(gl_VertexID, 13), 0).xyz, iF.z); }`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = qr(iR, normalize(vat(tN2))); vWn = objectNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = iP + qr(iR, vat(tP)) * iF.w * mix(1.0, 4.4, clamp((distance(cameraPosition, iP) - 7.0) / 88.0, 0.0, 1.0));   // 遠處放大一點，才看得出是一隻鳥
 vFar = smoothstep(25.0, 110.0, distance(cameraPosition, iP)) * smoothstep(0.0, 14.0, cameraPosition.y - iP.y);
 vWp = transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp, vWn; varying float vFar;`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
{ float sh = mix(auxAt(vWp.xz).r, 1.0, smoothstep(0.0, 90.0, vWp.y - 170.0)) * cloudShade(vWp.xz); reflectedLight.directDiffuse *= sh;
  float back = max(-dot(normalize(vWn), uSunDir), 0.0);
  reflectedLight.indirectDiffuse += diffuseColor.rgb * (mix(uAmbGround, uAmbSky, normalize(vWn).y * .5 + .5) + uSunCol * .07 * back * sh) + vFar * ${s} * (uHorizon * .5 + uAmbSky * .3); }`)},this.mesh=new _s(o,c),this.mesh.frustumCulled=!1,this.mesh.visible=!1,a.dispose,n.mesh.material&&n.mesh.material.dispose()}get tris(){return this.geo.index.count/3}begin(){this.n=0}add(e,t,n,r=0,i=0,a=1){if(this.n>=this.cap)return;let o=this.a,s=this.n++*11;o[s]=e.x,o[s+1]=e.y,o[s+2]=e.z,o[s+3]=t.x,o[s+4]=t.y,o[s+5]=t.z,o[s+6]=t.w,o[s+7]=n,o[s+8]=r,o[s+9]=i,o[s+10]=a}end(){this.geo.instanceCount=this.n,this.mesh.visible=this.n>0,this.ib.clearUpdateRanges(),this.ib.addUpdateRange(0,this.n*11),this.ib.needsUpdate=!0}},Ex=class e{cap;static eye=new L;mesh=new di;far2;near;far;static*make(t,n,r={}){let i=yield*Tx.bake(t,r,1);yield;let a=yield*Tx.bake(t,r,2);return yield,new e(t,n,r,[i,a])}constructor(e,t,n={},r){this.cap=t,r??=[m0(Tx.bake(e,n,1)),m0(Tx.bake(e,n,2))],this.near=new Tx(e,t,r[0]),this.far=new Tx(e,t,r[1]),this.mesh.add(this.near.mesh,this.far.mesh);let i=e.wing;this.far2=(110*(i.S[0]+i.hum+i.fore+i.hand+i.pri[1])*e.scale)**2}get n(){return this.near.n+this.far.n}begin(){this.near.begin(),this.far.begin()}add(t,n,r,i=0,a=0,o=1){(t.distanceToSquared(e.eye)>this.far2?this.far:this.near).add(t,n,r,i,a,o)}end(){this.near.end(),this.far.end()}},e5=new L,t5=new L,n5=new L,r5=new ur;function i5(e,t,n,r=0){e5.copy(e).normalize(),n5.set(e5.z,0,-e5.x),n5.lengthSq()<1e-5&&n5.set(1,0,0),n5.normalize(),t5.crossVectors(e5,n5).normalize(),r&&(e5.multiplyScalar(Math.cos(r)).addScaledVector(t5,Math.sin(r)).normalize(),t5.crossVectors(e5,n5).normalize());let i=Math.cos(t),a=Math.sin(t),o=n5.x*i+t5.x*a,s=n5.y*i+t5.y*a,c=n5.z*i+t5.z*a;return t5.set(t5.x*i-n5.x*a,t5.y*i-n5.y*a,t5.z*i-n5.z*a),n5.set(o,s,c),n.setFromRotationMatrix(r5.makeBasis(n5,t5,e5))}var a5=class{cap;mesh;a;ib;geo=new Td;constructor(e){this.cap=e;let t=[[0,0,.62,0],[.13,0,.18,0],[-.13,0,.18,0],[0,.1,.12,0],[0,-.11,.1,0],[0,0,-.42,0],[.15,0,-.62,0],[-.15,0,-.62,0],[.5,0,.2,.5],[1,0,-.18,1],[.46,0,-.1,.5],[-.5,0,.2,.5],[-1,0,-.18,1],[-.46,0,-.1,.5],[.1,0,-.12,0],[-.1,0,-.12,0]],n=[0,1,3,0,3,2,0,4,1,0,2,4,1,5,3,3,5,2,1,4,5,2,5,4,5,6,7,1,8,10,1,10,14,8,9,10,2,13,11,2,15,13,11,13,12],r=this.geo;r.setAttribute(`position`,new R(t.flatMap(e=>e.slice(0,3)),3)),r.setAttribute(`aW`,new R(t.map(e=>e[3]),1)),r.setIndex(n),this.a=new Float32Array(e*7),this.ib=new pf(this.a,7),this.ib.setUsage(Ct),r.setAttribute(`iP`,new bo(this.ib,4,0)),r.setAttribute(`iD`,new bo(this.ib,3,4)),r.instanceCount=0,this.mesh=new _s(r,new iu({uniforms:{...tv},side:2,vertexShader:`attribute float aW; attribute vec4 iP; attribute vec3 iD; uniform float uTime; uniform vec3 uSunDir; varying vec3 vW; varying float vL;
void main(){ vec3 f = normalize(iD + vec3(1e-4)), r = normalize(cross(vec3(0.0, 1.0, 0.0), f)), u = cross(f, r); float s = .19 * mix(1.7, 6.5, smoothstep(24.0, 260.0, distance(cameraPosition, iP.xyz)));
  float ph = iP.w * 6.283, fl = sin(uTime * 62.0 + ph) * step(.25, fract(uTime * .45 + iP.w * 3.0)); vec3 p = position; p.y += aW * fl * .55; p.x *= 1.0 - abs(fl) * aW * .18; p.z *= 1.0;
  float bk = sin(uTime * .8 + iP.w * 9.0) * .4; vec3 r2 = r * cos(bk) + u * sin(bk), u2 = u * cos(bk) - r * sin(bk); vW = iP.xyz + (r2 * p.x + u2 * p.y + f * p.z) * s; vL = max(dot(u2, uSunDir), 0.0) * .8 + .2 + .9 * pow(max(dot(normalize(u2 + r2 * fl * .5), normalize(uSunDir + normalize(cameraPosition - iP.xyz))), 0.0), 12.0); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`varying vec3 vW; varying float vL; ${nv}
void main(){ vec3 c = vec3(.022, .019, .021) * (uSunCol * vL + uAmbSky * .9); gl_FragColor = vec4(applyAtmos(c, vW - cameraPosition, cameraPosition), 1.0); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(e,t,n,r,i,a){let o=0,s=this.a,c=i*i;for(let i=0;i<e;i++){let e=i*3,l=t[e],u=t[e+1],d=t[e+2],f=l-r.x,p=u-r.y,m=d-r.z;if(f*f+p*p+m*m<c&&a(i))continue;let h=o++*7;s[h]=l,s[h+1]=u,s[h+2]=d,s[h+3]=i*.618%1,s[h+4]=n[e],s[h+5]=n[e+1],s[h+6]=n[e+2]}this.geo.instanceCount=o,this.mesh.visible=o>0,this.ib.clearUpdateRanges(),this.ib.addUpdateRange(0,o*7),this.ib.needsUpdate=!0}off(){this.geo.instanceCount=0,this.mesh.visible=!1}},o5=L,s5=[{pr:1,msaa:0,lod:.62,near:48,far:800,shadow:512,taps:5,rain:600},{pr:1.35,msaa:2,lod:.82,near:78,far:1200,shadow:1024,taps:7,rain:1100},{pr:1.75,msaa:4,lod:.88,near:90,far:1600,shadow:2048,taps:10,rain:1500}],c5={lit:.15,edge:.24,gold:5,storm:3,wake:.75,dim:.72},l5=class{r;scene=new xi;cam=new xd(52,2,.35,17e3);post;tier=1;terrain;sea;river;sky;clouds;forest;nest;parts;rain;snow;falcon;eagle;juv;mate;prey;mates;swarm;crows;gulls;juvs;sun=new wd(0xffffff,1);pm;env=null;envScene=new xi;rocks=[];beasts=new E8;chicks=[];kidsN=[];fluff=[];eggs;t=0;view=`title`;shake=0;punch=0;flash=0;dim=0;dimTo=0;aim=new o5;fovAdd=0;stats={calls:0,tris:0};camDir=new o5(0,0,1);camP=new o5;camUp=new o5(0,1,0);D=2.7;roll=0;camQ=new mn;snap=!0;look=new o5;leafT=0;boom=0;hugK=0;breeze=new Tb;wake=new Eb;show={p:new o5,v:new o5(0,0,12),bank:0,phase:0,flap:0,t:0,k:0};constructor(e){(function(){let e=_f;e.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogRay;
#endif`,e.fog_vertex=`#ifdef USE_FOG
vFogRay = mvPosition.xyz * mat3(viewMatrix);
#endif`,e.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFogRay;
${nv}
#endif`,e.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb = applyAtmos(gl_FragColor.rgb, vFogRay, cameraPosition);
#endif`,Eo.prototype.onBeforeCompile=function(e){rv(e)}})(),uv(iv.day),this.r=new d1({canvas:e,antialias:!1,powerPreference:`high-performance`,alpha:!1,stencil:!1}),this.r.debug.checkShaderErrors=location.hash===`#check`,this.r.toneMapping=0,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.scene.fog=new bi(0)}async load(e,t){this.tier=e;let n=this.r,r=this.scene,i=s5[e];(function(){for(let e of[`falcon gull duck snipe starling pigeon`,`juvenile eagle crow`].map(e=>e.split(` `))){let t=new Map;for(let n of e)w6.set(n,new Promise(e=>t.set(n,e)));let n=null,r=()=>{n?.terminate(),clearTimeout(i);for(let e of t.values())e()},i=setTimeout(r,12e3);try{n=new m6,n.onerror=r,n.onmessage=n=>{S6.set(n.data[0],n.data[1]),t.get(n.data[0])(),e.every(e=>S6.has(e))&&r()},n.postMessage(e)}catch{r()}}})(),t(.05,`展開地形`),await ey(e=>t(e===`展開地形`?.1:.3,e)),function(){t2.length=0;let[e,,t]=Sv.nest;t2.push({x:e+330,z:t-470,r:78,w:6.2,top:840}),r2=[t2[0].x,t2[0].z];let n=u0(21);for(let e=0;e<400&&t2.length<15;e++){let e=-900+n()*4300,t=-3300+n()*6600;if(t2.some(n=>Math.hypot(n.x-e,n.z-t)<820))continue;let r=wv(e,t);r<20||r>420||t2.push({x:e,z:t,r:62+n()*46,w:4.4+n()*2.6,top:800+n()*80})}tv.uWind.value.copy(n2)}(),tv.tNoise.value=function(){let e=new Uint8Array(262144),t=[];for(let e=0;e<3;e++){let n=new Float32Array(65536),r=1;for(let t=0;t<5;t++){let i=(e===0?4:e===1?7:12)<<t;if(i>128)break;let a=u0(e*31+t*7+1),o=Float32Array.from({length:i*i},a);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let a=t/256*i,s=e/256*i,c=Math.floor(a),l=Math.floor(s),u=a-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(e,t)=>o[(l+t)%i*i+(c+e)%i];n[e*256+t]+=r*((f(0,0)*(1-u)+f(1,0)*u)*(1-d)+(f(0,1)*(1-u)+f(1,1)*u)*d)}r*=.55}let i=9,a=-9;for(let e of n)i=Math.min(i,e),a=Math.max(a,e);for(let e=0;e<n.length;e++)n[e]=(n[e]-i)/(a-i);t.push(n)}for(let n=0;n<65536;n++)e[n*4]=t[0][n]*255,e[n*4+1]=t[1][n]*255,e[n*4+2]=t[2][n]*255,e[n*4+3]=255;let n=new rc(e,256,256);return n.wrapS=n.wrapT=Tl,n.minFilter=u,n.magFilter=c,n.generateMipmaps=!0,n.needsUpdate=!0,n}(),function(e){let t=new rc(xv,pv,pv,O);t.needsUpdate=!0;let n=(n,r,i)=>{let a=new sr(n,n,r),o=new iu({depthTest:!1,depthWrite:!1,uniforms:{tH:{value:iy()},tF:{value:t}},vertexShader:ay,fragmentShader:`uniform highp usampler2D tH; uniform sampler2D tF;
${i}`});return ly(e,o,a),o.dispose(),a.texture};fy=n(dv,dy,`float hh(ivec2 p){ return float(texelFetch(tH, clamp(p, ivec2(0), ivec2(${dv-1})), 0).r); }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float nx = (hh(p - ivec2(1, 0)) - hh(p + ivec2(1, 0))) * .1, nz = (hh(p - ivec2(0, 1)) - hh(p + ivec2(0, 1))) * .1, il = 1.0 / sqrt(nx * nx + nz * nz + 64.0);
  gl_FragColor = vec4(nx * il * .5 + .5, nz * il * .5 + .5, texelFetch(tF, p >> 1, 0).r, min(8.0 * il, 1.0)); }`),py=n(pv,{...uy,minFilter:a,magFilter:a},`float hh(ivec2 p){ return float(texelFetch(tH, clamp(p, ivec2(0), ivec2(${pv-1})) * 2, 0).r) * .1 - 60.0; }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float h = hh(p), occ = 0.0;
  if (h > -5.0) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { if (i == 0 && j == 0) continue; ivec2 d = ivec2(i, j); float l = length(vec2(d));
    occ += max(0.0, atan(max((hh(p + d * 3) - h) / (24.0 * l), (hh(p + d * 12) - h) / (96.0 * l)))); }
  float curv = (hh(p + ivec2(2, 0)) + hh(p - ivec2(2, 0)) + hh(p + ivec2(0, 2)) + hh(p - ivec2(0, 2))) / 4.0 - h;
  gl_FragColor = vec4(1.0, 1.0 - occ / 9.2, (h + 32.0) / 64.0, .5 + curv * .05); }`),t.dispose()}(n),gy(n,tv.uSunDir.value);let o=new cd,s=(e,t=!1)=>o.loadAsync(`./tex/${e}.webp`).then(e=>(e.colorSpace=``,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Tl),e));t(.4,`鋪上岩石與草地`);let l=[`rock`,`grass`,`canopy`,`scree`,`shingle`,`rock2`],d=e===0?512:1024,[f,p,m,h,g,_]=await Promise.all([xy(l.map(e=>`./tex/${e}.webp`),d,n),xy(l.map(e=>`./tex/${e}_n.webp`),e===0?256:512,n),s(`water_n`,!0),s(`spruce`),s(`leaves`),s(`clouds`)]);tv.tWaterN.value=m,t(.6,`種下整片森林`),await ny(),this.terrain=new by({albedo:f,detail:p}),this.sea=function(e){let t=e>1?128:88,n=e>1?84:58,r=[0,0,0],i=[];for(let e=0;e<n;e++){let i=1.2*15e3**(e/(n-1))**.82;for(let n=0;n<t;n++){let a=(n+(e&1)*.5)/t*Math.PI*2;r.push(Math.cos(a)*i,0,Math.sin(a)*i)}}for(let e=0;e<t;e++)i.push(0,1+(e+1)%t,1+e);for(let e=0;e<n-1;e++)for(let n=0;n<t;n++){let r=1+e*t+n,a=1+e*t+(n+1)%t,o=r+t,s=a+t;i.push(r,a,o,a,s,o)}let a=new _o;a.setAttribute(`position`,new R(r,3)),a.setIndex(i);let o=new _s(a,new iu({uniforms:{...tv,uC:{value:new I},uAmp:{value:1}},vertexShader:`uniform vec2 uC; uniform float uTime, uAmp; uniform sampler2D tAux; varying vec3 vW; varying float vCrest;
vec3 gw(vec2 p, vec2 d, float L, float A, float sp){ float k = 6.28318 / L; float f = k * (dot(d, p) - sp * uTime); return vec3(d.x * A * cos(f), A * sin(f), d.y * A * cos(f)); }
void main(){ vec2 p = position.xz + uC; float r = length(position.xz);
  float fade = 1.0 - smoothstep(250.0, 1400.0, r);
  vec3 o = gw(p, normalize(vec2(1.0, .22)), 46.0, .55, 8.4) + gw(p, normalize(vec2(.8, -.5)), 27.0, .30, 6.4) + gw(p, normalize(vec2(.6, .75)), 14.5, .15, 4.7) + gw(p, normalize(vec2(1.0, -.1)), 8.0, .075, 3.5);
  vec2 au = clamp(p / 8192.0 + .5, 0.0, 1.0); float dep = p.x < -4090.0 ? 40.0 : 32.0 - texture2D(tAux, au).b * 64.0;   // 水淺的地方浪就平
  o *= uAmp * fade * smoothstep(3.5, 15.0, dep); vCrest = o.y; vW = vec3(p.x, 0.0, p.y) + o;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`varying vec3 vW; varying float vCrest; uniform sampler2D tWaterN; uniform float uAmp;
${nv}
${nb}
void main(){
  vec3 ray = vW - cameraPosition; float dist = length(ray); vec3 V = -ray / dist;
  vec2 u = vW.xz; float t = uTime;
  vec2 n1 = texture2D(tWaterN, u * .021 + vec2(-t * .028, t * .004)).xy * 2.0 - 1.0;
  vec2 n2 = texture2D(tWaterN, u.yx * vec2(-.047, .047) + vec2(t * .012, -t * .042)).yx * 2.0 - 1.0;
  vec2 n3 = texture2D(tWaterN, u * .0043 + vec2(-t * .006, 0.0)).xy * 2.0 - 1.0;
  vec2 n4 = texture2D(tWaterN, u * .19 + vec2(-t * .12, t * .05)).xy * 2.0 - 1.0;
  float far = smoothstep(150.0, 2600.0, dist);
  vec2 n = n1 * mix(.34, .10, far) + n2 * mix(.26, .05, far) + n3 * mix(.16, .22, far) + n4 * .22 * exp(-dist * .02);
  n *= .62 * mix(1.0, 1.55, uStorm);
  vec3 N = normalize(vec3(n.x, 1.0, n.y));
  // 遠處法線平均後等於變粗糙：把反射方向抬高
  vec3 R = reflect(-V, N); R.y = abs(R.y) + .05 * far; R = normalize(R);
  float f0 = .02, ndv = max(dot(N, V), 0.0);
  float fr = f0 + (1.0 - f0) * pow(1.0 - ndv, 5.0); fr = min(fr, mix(.9, .52, far));
  vec3 refl = skyBase(R); refl = mix(refl, withClouds(refl, R, 1.0), .8);
  // 水色：外海深藍綠，靠岸變淺
  vec4 ax = auxAt(u); float h = ax.b * 64.0 - 32.0; float out_ = step(-4090.0, u.x);
  float depth = mix(60.0, max(-h, 0.0), out_);
  float shal = exp(-depth * .22);
  float cs = cloudShade(u); float lit = mix(1.0, ax.r, out_) ;
  vec3 light = uSunCol * max(uSunDir.y, 0.0) * cs * lit * .42 + uAmbSky * .8;
  vec3 deep = vec3(.006, .032, .045), sh = vec3(.05, .19, .17);
  vec3 body = mix(deep, sh, shal * .8) * light * 1.5;
  body += vec3(.01, .09, .075) * light * smoothstep(.1, 1.1, vCrest) * .8;
  vec3 col = mix(body, refl * mix(.8, 1.0, cs), fr);
  // 太陽碎光
  vec3 H = normalize(V + uSunDir); float nh = max(dot(N, H), 0.0);
  float gl = pow(nh, mix(520.0, 170.0, far)) * mix(5.0, 1.5, far);
  float spk = texture2D(tNoise, u * .9 + t * .05).b; gl *= mix(.35 + 1.5 * spk, 1.0, smoothstep(30.0, 300.0, dist));
  col += uSunCol * gl * cs * lit * (1.0 - uStorm);
  // 浪花：岸邊推進的浪帶＋開闊海面的白沫
  float fn = texture2D(tNoise, u * .045 + n1 * .05).b * .6 + texture2D(tNoise, u * .17 - t * .015).g * .4;
  float band = sin(depth * 1.05 + t * .85 + texture2D(tNoise, u * .006).r * 9.0) * .5 + .5;
  float foam = smoothstep(.40, .75, fn + band * .28 * exp(-depth * .09) + exp(-depth * .55) * .42 - .06 * depth * .2) * exp(-depth * .13) * out_;
  float caps = smoothstep(mix(.70, .60, uStorm), mix(.80, .76, uStorm), texture2D(tNoise, u * vec2(.012, .03) + vec2(-t * .011, 0.0)).b * .62 + fn * .32 + vCrest * .07) * mix(.55, .82, uStorm) * (1.0 - far * .65) * (1.0 - .8 * smoothstep(260.0, 620.0, cameraPosition.y - 0.0));   // 飛很高時收掉，免得看到重複花紋
  foam = clamp(max(foam, caps), 0.0, 1.0);
  col = mix(col, (uSunCol * max(uSunDir.y, .1) * lit * cs * .5 + uAmbSky) * .78, foam * .88);
  gl_FragColor = vec4(applyAtmos(col, ray, cameraPosition), 1.0); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}(e),this.river=function(){let e=Sv.river.filter(e=>e[0]>-1440),t=[];for(let n=0;n<e.length;n++){let r=0,i=0;for(let t=-3;t<=3;t++){let a=e[Math.min(Math.max(n+t,0),e.length-1)];r+=a[1],i++}t.push([e[n][0],r/i,Math.max(e[n][2]-.15,.22)])}let n=[],r=[],i=[],a=0;for(let e=0;e<t.length;e++){let o=t[Math.max(e-1,0)],s=t[Math.min(e+1,t.length-1)],c=s[0]-o[0],l=s[1]-o[1],u=Math.hypot(c,l);e&&(a+=Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));for(let i=0;i<5;i++){let o=(i/4-.5)*96;n.push(t[e][0]-l/u*o,t[e][2],t[e][1]+c/u*o),r.push(o,a)}if(e)for(let t=0;t<4;t++){let n=(e-1)*5+t;i.push(n,n+1,n+5,n+1,n+6,n+5)}}let o=new _o;o.setAttribute(`position`,new R(n,3)),o.setAttribute(`uv`,new R(r,2)),o.setIndex(i);let s=new _s(o,new iu({uniforms:{...tv},side:2,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 vW; varying vec2 vU; void main(){ vW = position; vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vW; varying vec2 vU; uniform sampler2D tWaterN; ${nv}
void main(){ vec3 ray = vW - cameraPosition; float dist = length(ray); vec3 V = -ray / dist; float t = uTime;
  vec2 n = (texture2D(tWaterN, vU * vec2(.05, .025) + vec2(0.0, t * .05)).xy + texture2D(tWaterN, vU * vec2(.13, .07) + vec2(.3, t * .11)).xy - 1.0) * .35 * exp(-dist * .0012);
  vec3 N = normalize(vec3(n.x, 1.0, n.y)); vec3 R = reflect(-V, N); R.y = abs(R.y);
  float fr = .025 + .75 * pow(1.0 - max(dot(N, V), 0.0), 5.0); vec4 ax = auxAt(vW.xz); float cs = cloudShade(vW.xz);
  vec3 light = uSunCol * max(uSunDir.y, 0.0) * ax.r * cs * .4 + uAmbSky * .8;
  float mouth = smoothstep(200.0, 620.0, vU.y), edge = smoothstep(6.0, 30.0, abs(vU.x)) * mouth;
  vec3 col = mix(mix(vec3(.022, .062, .055), vec3(.10, .13, .09), edge) * light * 1.35, skyBase(R) * .85, fr);
  float fo = texture2D(tNoise, vU * vec2(.05, .012) + vec2(0.0, t * .03)).b * .6 + texture2D(tNoise, vU * vec2(.2, .05) + vec2(0.0, t * .08)).g * .4;
  float rap = smoothstep(.45, .75, texture2D(tNoise, vec2(.5, vU.y * .0011)).r); // 有些河段是急流
  col = mix(col, light * .55, smoothstep(.60 - rap * .1, .74, fo) * (.25 + .65 * rap));
  col += uSunCol * pow(max(dot(N, normalize(V + uSunDir)), 0.0), 380.0) * 2.5 * ax.r * cs;
  gl_FragColor = vec4(applyAtmos(col, ray, cameraPosition), mouth); }`}));return s.frustumCulled=!1,s.renderOrder=2,s}(),this.sky=rb(),this.clouds=new ib(_,t2),r.add(this.terrain.mesh,this.sea,this.river,this.sky,this.clouds.mesh),this.forest=new lb(n,{spruce:h,leaves:g,rock:h}),r.add(this.forest.group),t(.72,`堆起海崖`),await ny();let v=function(e,t){let n=new su({color:0xffffff});return n.onBeforeCompile=n=>{rv(n),n.uniforms.tAlb={value:e},n.uniforms.tDet={value:t},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW, vN2;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 wp4 = vec4(transformed, 1.0); vec3 nw = objectNormal;
#ifdef USE_INSTANCING
wp4 = instanceMatrix * wp4; nw = mat3(instanceMatrix) * nw;
#endif
vW = (modelMatrix * wp4).xyz; vN2 = normalize(mat3(modelMatrix) * nw);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW, vN2; uniform mediump sampler2DArray tAlb, tDet;`).replace(`#include <map_fragment>`,`vec3 gN = normalize(vN2), bw = pow(abs(gN), vec3(4.0)); bw /= bw.x + bw.y + bw.z; float k = .16;
#define TR(T, L) (texture(T, vec3(vW.zy * k, L)) * bw.x + texture(T, vec3(vW.xz * k, L)) * bw.y + texture(T, vec3(vW.xy * k, L)) * bw.z)
vec4 A = TR(tAlb, 0.0); vec3 D = TR(tDet, 0.0).rgb; k = .05; vec3 A2 = TR(tAlb, 5.0).rgb; k = .83; float nr = smoothstep(12.0, 2.0, distance(vW, cameraPosition)); vec3 A3 = TR(tAlb, 0.0).rgb, D3 = TR(tDet, 0.0).rgb; vec3 c = A.rgb * A.rgb * mix(vec3(1.0), A2 * 1.9, .6) * mix(vec3(1.0), A3 * 1.75, nr * .75) * vec3(1.30, 1.24, 1.13); D = mix(D, D3, nr * .6);
float gr = smoothstep(.62, .9, gN.y + (A.a - .5) * .5); vec3 gA = texture(tAlb, vec3(vW.xz * .22, 1.0)).rgb; c = mix(c, gA * gA * mix(vec3(.70, .72, .6), vec3(.95, .78, .42), max(uSeason.y * .8, uSeason.z)), gr * .5);
c = mix(c, vec3(.74, .79, .86), uSeason.x * smoothstep(.55, .85, gN.y + (A.a - .5) * .6 + (D.b - .5) * .3) * smoothstep(3.0, 20.0, vW.y));
c *= mix(1.0, .6, uWet * .8); diffuseColor.rgb = c;`).replace(`#include <normal_fragment_maps>`,`{ vec2 d2 = D.rg * 2.0 - 1.0; vec3 T = normalize(cross(vec3(0.0, 1.0, .01), gN)), B = cross(gN, T); normal = normalize((viewMatrix * vec4(normalize(gN + (T * d2.x + B * d2.y) * 1.1), 0.0)).xyz); }`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
reflectedLight.directDiffuse *= auxAt(vW.xz).r * cloudShade(vW.xz); reflectedLight.indirectDiffuse += diffuseColor.rgb * mix(uAmbGround, uAmbSky, gN.y * .5 + .5) * (.35 + .75 * D.b);`)},n}(f,p);this.rocks=r8(v,1300),r.add(...this.rocks),this.nest=function(e){let t=new di,n=u0(12),r=new ui,i=new yl(.45,1,1,4,3,!0),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getY(e);a.setX(e,a.getX(e)+Math.sin(t*5.5+1)*2.6),a.setZ(e,a.getZ(e)+Math.cos(t*4.2)*2.2+(t>.1?(t-.1)*5:0))}i.computeVertexNormals();let o=new hc(i,new ou({color:0xffffff,roughness:.95}),1040),s=new vi;for(let e=0;e<620;e++){let t=n()*6.283,i=n(),a=.4+i*.26+(n()-.5)*.1,c=.28+n()*.55,l=.0026+n()**2*.0062;r.position.set(Math.cos(t)*a,.03+(1-Math.abs(i-.55)*1.4)*.2*n()+.02,Math.sin(t)*a),r.rotation.set(0,0,0),r.rotateY(-t+(n()-.5)),r.rotateX(Math.PI/2+(n()-.5)*.5),r.scale.set(l,c,l),r.updateMatrix(),o.setMatrixAt(e,r.matrix);let u=.35+n()*.95,d=n();o.setColorAt(e,s.setRGB(.19*u,(.135+d*.025)*u,(.085+d*.05)*u))}for(let e=0;e<420;e++){let t=n()*6.283,i=Math.sqrt(n())*.47,a=.05+n()*.13,c=i/.58,l=.001+n()*.0016,u=n();if(r.position.set(Math.cos(t)*i,.034+.055*Math.sqrt(Math.max(0,1-c*c))+n()*.008,Math.sin(t)*i),r.rotation.set(Math.PI/2+(n()-.5)*.35,0,n()*6.283),r.scale.set(l,a,l),r.updateMatrix(),o.setMatrixAt(620+e,r.matrix),u>.9)s.setRGB(.62,.6,.55);else{let e=.5+n()*.9;s.setRGB(.3*e,.23*e,.125*e)}o.setColorAt(620+e,s)}o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1;let c=new _s(new Cl(.58,24,10,0,6.283,0,1.2),new ou({color:4865323,roughness:1}));c.scale.set(1,.1,1),c.position.y=.03,c.receiveShadow=!0,o.userData.twig=c.userData.twig=1,t.add(o,c);for(let[n,r,i,a,o,s,c]of[[.1,-.5,0,3.3,.6,3.2,14],[-1.9,-.66,1.7,2,.62,1.9,15],[-1.7,-.64,-2,2.1,.6,1.8,16],[-3,-.8,-.2,1.9,.66,2,17]]){let l=new _s(n8(c,10,.8,[a,o,s]),e);l.userData.rock=1,l.position.set(n,r,i),l.receiveShadow=!0,t.add(l)}for(let[n,r,i,a,o]of[[1.9,-.2,1.5,1,1],[2.3,-.1,-1.3,1.25,2],[-.6,-.55,2.2,.85,3],[.4,-.45,-2.3,.8,4],[3.6,.7,.2,2.4,5],[3.4,1,3,2.3,6],[3.6,1.1,-3.2,2.5,7],[-1.5,-.62,-1.2,.55,8],[-1.45,-.6,1,.5,9],[1,-.42,1.55,.4,2]]){let s=new _s(n8(o,a>2?9:5,.8),e);s.userData.rock=1,s.position.set(n,r,i),s.scale.setScalar(a),s.rotation.y=o*1.7,s.castShadow=s.receiveShadow=!0,t.add(s)}return t}(v),this.nest.position.set(Sv.nest[0],Sv.nest[1]+.13,Sv.nest[2]),r.add(this.nest),t(.8,`梳理羽毛`),await ny(),await T6(`falcon`),this.falcon=new rx(x6(`falcon`)),this.falcon.mesh.castShadow=this.falcon.mesh.receiveShadow=!0,r.add(this.falcon.mesh),await T6(`gull`),this.gulls=new Ex(x6(`gull`),26,{dihedral:.05,amp:.5}),this.parts=new yb,this.rain=Cb(i.rain),this.snow=wb(i.rain*.7|0),r.add(this.wake.mesh,this.beasts.group,this.gulls.mesh,this.parts.mesh,this.rain.mesh,this.snow.mesh,this.breeze.mesh),this.sun.castShadow=!0,r.add(this.sun,this.sun.target),this.pm=new fp(n),this.envScene.add(rb()),this.post=new vb(n,i.msaa),this.setTier(e),this.mood(`day`),t(.96,`起風了`),await ny(),await this.compile(r),this.warmup()}brood=!1;kinJob=null;firstJob=null;plumes=new i8;home=null;away=!1;get atNest(){return this.view===`nest`||this.view===`title`&&!!this.home&&this.brood}setHome(e){this.home=e,e&&(this.setNest(e.look,!1),this.snap=!0)}full=!1;hurry=!1;rest=null;more(){return this.rest??=this.others()}first(){return this.firstJob??=this.crowd(`pigeon`,32,{dihedral:.16,amp:.95}).then(e=>{this.prey={pigeon:e}})}kin(){return this.kinJob??=this.nestling()}async feathers(e){await Promise.all(e.map(e=>T6(e.kind))),this.plumes.set(e)}lim=()=>this.hurry?40:this.view===`title`?7:3;async bird(e){await T6(e);let t=await _0(rx.make(x6(e)),this.lim);return t.mesh.castShadow=!1,t.mesh.visible=!1,this.scene.add(t.mesh),await this.warm(t.mesh),t}async crowd(e,t,n){let r=this.nest.position;await T6(e);let i=await _0(Ex.make(x6(e),t,n),this.lim);return i.mesh.visible=!1,this.scene.add(i.mesh),i.begin(),i.add(r,m5.identity(),0),i.add(J.copy(r).setX(r.x+400),m5,0),i.end(),await this.warm(i.mesh),i.begin(),i.end(),i.mesh.visible=!0,i}async nestling(){this.juv=await this.bird(`juvenile`),this.mate=await this.bird(`falcon`),await _0(this.buildNestBirds(),this.lim);for(let e of[this.eggs,this.plumes.mesh,...this.chicks.map(e=>e.g)])await this.warm(e);for(let e of this.kidsN)await this.warm(e.mesh);this.eggs.position.set(0,0,0),this.nest.add(this.eggs,this.plumes.mesh,...this.chicks.map(e=>e.g)),this.eggs.visible=!1;for(let e of this.chicks)e.g.visible=!1;this.brood=!0}async others(){let e=this.scene,t=this.nest.position;await this.first(),await this.kin(),Object.assign(this.prey,{duck:await this.crowd(`duck`,16,{dihedral:.06,amp:.75}),snipe:await this.crowd(`snipe`,10,{dihedral:.02,amp:.85}),starling:await this.crowd(`starling`,52,{dihedral:.08,amp:.8})}),this.juvs=await this.crowd(`juvenile`,3,{dihedral:.08,amp:.6}),this.mates=await this.crowd(`falcon`,2,{dihedral:.06,amp:.6}),this.eagle=await this.bird(`eagle`),this.crows=await this.crowd(`crow`,8,{dihedral:.08,amp:.6}),await h0();let n=new a5(1900);n.update(1,new Float32Array([t.x,t.y,t.z]),new Float32Array([0,0,1]),t,0,()=>!1),n.mesh.visible=!1,e.add(n.mesh),await this.warm(n.mesh),n.off(),this.swarm=n,this.full=!0}async compile(e){let t=this.r,n=t.getRenderTarget();t.setRenderTarget(this.post.rt);let r=t.compileAsync(e,this.cam,this.scene);t.setRenderTarget(n),await r}async warm(...e){for(let t of e)await h0(),await this.compile(t);await h0();let t=this.scene,n=this.r,r=[];for(let n of t.children)!n.isLight&&!e.includes(n)&&(r.push([n,n.visible,n.frustumCulled]),n.visible=!1);for(let t of e)t.traverse(e=>{r.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1});n.setRenderTarget(this.post.rt),n.render(t,this.cam),n.setRenderTarget(null);for(let[e,t,n]of r)e.visible=t,e.frustumCulled=n}warmup(){let e=this.scene,t=this.cam,n=[],r=[this.gulls],i=new o5;t.position.set(Sv.nest[0]-9,Sv.nest[1]+6,Sv.nest[2]-9),t.lookAt(this.nest.position),t.updateMatrixWorld(),this.terrain.update(t),this.forest.update(t,!0);for(let e of this.rocks)e.pick(t,800);this.sun.position.copy(t.position),this.sun.target.position.copy(this.nest.position),this.sun.target.updateMatrixWorld(),i.copy(this.nest.position),i.y+=1,Ex.eye.copy(t.position),J.copy(i).addScaledVector(t.getWorldDirection(u5),150);for(let e of r)e.begin(),e.add(i,m5.identity(),0),e.add(J,m5,0),e.end();this.beasts.prime(i);for(let e=0;e<4;e++)this.parts.emit(e,i,b5,1,.1,.1,.1);this.parts.update(.001,0,t.position,t.getWorldDirection(u5),0),this.rain.update(0,b5,1),this.snow.update(0,b5,1,400),this.breeze.mesh.visible=this.wake.mesh.visible=!0,e.traverse(e=>{n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1}),this.post.render(e,t);for(let[e,t,r]of n)e.visible=t,e.frustumCulled=r;for(let e of r)e.begin(),e.end();this.beasts.off(),this.parts.update(9,0,t.position,u5,0),this.wake.off(),this.rain.update(0,b5,0),this.snow.update(0,b5,0,400),this.breeze.off(),this.snap=!0}*buildNestBirds(){let e=yield*b8(),t=yield*S8(this.juv,e),n=new Cl(1,12,8),r=new as({colorWrite:!1,depthWrite:!1}),i=(e,t)=>{for(let[i,a,o,s,c]of t){let t=new _s(n,r);t.position.set(0,i,a),t.scale.set(o,s,c),t.castShadow=!0,e.add(t)}};this.eggs=yield*C8();let a=e=>{e.visible=!1,e.position.copy(this.nest.position),this.scene.add(e)};a(this.eggs),yield;for(let n=0;n<3;n++){let n=new x8(e);i(n.g,[[.062,-.004,.064,.062,.064],[.17,.024,.034,.034,.038]]),this.chicks.push(n),a(n.g),yield;let r=new rx(this.juv.sp,0,void 0,this.juv);r.mesh.visible=!1,r.mesh.receiveShadow=!0,r.mesh.castShadow=!1,i(r.mesh,[[0,.02,.052,.05,.14],[.004,-.2,.034,.01,.14],[.03,.135,.028,.03,.034]]),this.kidsN.push(r),this.scene.add(r.mesh),this.fluff.push(r.attach(t,e.mat)),yield}}setTier(e){this.tier=e;let t=s5[e];this.r.setPixelRatio(Math.min(devicePixelRatio||1,t.pr)),this.terrain.rangeK=t.lod;let n=this.terrain.mesh.material,r=e===0;!!n.defines?.LOW!==r&&(n.defines??={},r?n.defines.LOW=1:delete n.defines.LOW,n.needsUpdate=!0),this.forest.nearR=t.near,this.forest.farR=t.far,this.post.mat.uniforms.uTaps.value=t.taps,this.post.rt.samples!==t.msaa&&(this.post.rt.dispose(),this.post.rt.samples=t.msaa);let i=this.sun.shadow;i.mapSize.x!==t.shadow&&(i.mapSize.set(t.shadow,t.shadow),i.map?.dispose(),i.map=null),this.resize(),this.forest.update(this.cam,!0)}resize(){let e=innerWidth,t=innerHeight;this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix();let n=this.r.getPixelRatio();this.post.size(Math.max(2,Math.floor(e*n)),Math.max(2,Math.floor(t*n)))}mood(e,t=ov){let n=ov;(function(e){ov=e,tv.uSeason.value.fromArray(av[e])})(t),sv.k===e&&n===t&&this.env||(uv(iv[e],1),sv.k=e,gy(this.r,tv.uSunDir.value),this.refreshEnv())}refreshEnv(){let e=this.env;this.env=this.pm.fromScene(this.envScene,0,.1,10),this.scene.environment=this.env.texture,this.scene.environmentIntensity=1,e?.dispose()}cut(){this.snap=!0;let e=this.post?.mat.uniforms;e&&(e.uBlur.value=e.uRush.value=0)}body(e,t,n,r,i){let a=e.pose,o=t.speed,s=t.tuck,c=e=>1-Math.exp(-e*n),l=(e,t,n=9)=>{a[e]+=(t-a[e])*c(n)};a.phase=t.phase,l(`amp`,t.flapping*.68,12),l(`fold`,s*V(.66,1,H(26,58,o)),10),l(`sweep`,V(.12,.85,H(13,42,o))*(1-t.brake*.9)+s*.3),l(`dihedral`,.05+.1*H(2,6,t.load)+t.brake*.22+t.stall*.2),l(`bend`,B((t.load-1)/4.5,-.3,1.5),12),l(`twist`,B(t.alpha*.45+t.brake*.25,-.1,.45)),l(`spread`,B(.1+t.brake*.85+H(13,8,o)*.6+Math.max(t.load-1.2,0)*.1,0,1)*(1-s)),l(`tailPitch`,t.brake*.5+B((t.load-1)*.05,-.05,.2),8),l(`tailRoll`,r*.5*(1-s),6),l(`legs`,t.brake*.8+(t.carry?.12:0),6),l(`flutter`,H(22,78,o)*(.35+.65*s)+B((t.load-2.5)/5)*.8,10),l(`brake`,t.brake);let u=r*-.45,d=0;i&&(g5.copy(e.mesh.quaternion).invert(),J.copy(i).sub(t.pos).applyQuaternion(g5).normalize(),u=B(Math.atan2(J.x,J.z),-1.1,1.1),d=B(Math.asin(B(J.y,-1,1)),-.7,.5)),l(`headYaw`,u,6),l(`headPitch`,d,6),t.perched?(a.fold=1,a.amp=0,a.legs=.36,a.headPitch=-.62,J.copy(t.air.lengthSq()>1e-6?t.air:this.camDir).setY(0),i5(J.lengthSq()<1e-6?J.set(0,0,1):J,0,e.mesh.quaternion,.8)):(i5(t.air,t.bank,m5,t.alpha*.45),e.mesh.quaternion.slerp(m5,this.snap?1:c(16))),e.mesh.position.copy(t.pos),e.apply(this.t)}frame(e,t,n,r=!0){let i=e*t.scale;this.t+=i,tv.uTime.value=this.t;let a=this.cam,o=t.falcon,s=this.view===`chase`,c=this.atNest;if(!c&&this.wasNest){for(let e of this.brood?[this.falcon,this.mate]:[this.falcon])e.mesh.scale.setScalar(e.sp.scale);for(let e of this.kidsN)e.mesh.visible=!1}if(c!==this.wasNest&&(this.terrain.rangeK=s5[this.tier].lod*(c?.55:1)),this.wasNest=c,!c&&(this.view===`title`||this.view===`outro`))this.showcase(e);else if(this.falcon.mesh.visible=!0,this.brood&&(this.juv.mesh.visible=!1),this.full&&this.view===`title`&&(this.juvs.begin(),this.juvs.end(),this.mates.begin(),this.mates.end()),s){let r=t.lock?.p??t.prize?.p??(t.eagleLock?t.eagle.p:null)??(t.chasing?t.runner.q.p:null)??t.fallen?.p??t.kids.target?.p??null;this.body(this.falcon,o,i,n.x,r),this.chase(e,t,r)}else this.nestCam(e,t);if(!r){this.snap=!1;return}a.getWorldDirection(v5);let l=e=>{let t=u5.copy(e).sub(a.position).length();return t<6||t<900&&u5.dot(v5)>t*.3};if(Ex.eye.copy(this.cam.position),this.gullsAt(a.position),s?this.beasts.update(t.meadow,o,l):this.beasts.off(),this.prey&&this.birds(t,i,l),tv.uFlash.value=this.flash=Math.max(0,this.flash-e*3.2)*(Math.random()<.25?.6:1),this.rain.update(i,s?o.vel:b5,sv.snow?0:sv.storm*(c?.8:1)),this.snow.update(i,s?o.vel:c?b5:this.show.v,sv.snow,this.post.rt.height),this.leafFall(e),s?(this.breeze.update(i,o.pos,o.vel,t.trail.to,t.trail.show*(1-S5(o.tuck))*(1-.4*sv.storm)),this.parts.motes=t.trail.motes):(this.breeze.off(),this.parts.motes=x5),s){let e=u5.copy(o.pos).sub(a.position).normalize(),t=e.y<-.03,n=t?Math.min(o.pos.y/-e.y,2600):700,r=+!!t,s=0;for(let t=1;t<=9;t++){let i=n*(t/9)**1.6;if(wv(o.pos.x+e.x*i,o.pos.z+e.z*i)>Math.max(o.pos.y+e.y*i,.5)){r=H(.5,.9,sv.storm),s=1-r;break}}this.behind=this.snapB?r:U(this.behind,r,3,i),this.dimK=this.snapB?s:U(this.dimK,s,s>this.dimK?7:1.6,i),this.snapB=!1;let c=H(.3,.6,this.dimK)*(1-this.pz);this.behind=Math.min(this.behind,1-c),this.falcon.uni.uDim.value=c5.dim*c;let l=this.falcon,u=l.mesh;J.copy(l.tip).multiplyScalar(l.sp.scale).applyQuaternion(u.quaternion).add(u.position),d5.copy(l.tip).setX(-l.tip.x).multiplyScalar(l.sp.scale).applyQuaternion(u.quaternion).add(u.position),this.wake.update(i,J,d5,a.position,o.perched?0:c5.wake*Math.max(this.behind*H(.5,.9,sv.storm),H(1.6,3.6,o.load)*.8,o.tuck*.3)*H(10,17,o.speed))}else this.snapB=!0,this.wake.off(),this.falcon.uni.uDim.value=0;{let e=H(.5,.9,sv.storm),t=c5.edge*(.12+.88*this.behind);this.falcon.uni.uLit.value=s?Math.max(sv.storm*(1+.7*this.behind),sv.snow?0:sv.k===`mist`?.4*this.behind:0,o.tuck*.42,.03+c5.lit*this.behind):0,this.falcon.uni.uEdge.value=s?V((1-sv.storm)*(sv.snow?.3:1)*t,c5.storm*this.behind,e):0}this.parts.update(i,t.t,a.position,a.getWorldDirection(u5),s?B(o.thermal*.4+o.ridge*.2)*(1-sv.storm):0),this.shake=Math.max(0,this.shake-e*1.8);let u=this.shake*this.shake*.05+(s?H(42,95,o.speed)*.006+o.sprint*this.hugK*.0022+B((o.load-4)/5)*.008:0);if(u>0){let e=performance.now()*.001;a.rotateX(f0(e*21,3)*u),a.rotateY(f0(e*19,9)*u),a.rotateZ(f0(e*17,5)*u*.8)}a.updateMatrixWorld(),this.lights(),this.terrain.update(a),this.forest.update(a);{let e=a.position.distanceTo(this.nest.position);this.nest.visible=e<900;for(let t of this.nest.children)t.userData.twig&&(t.visible=e<70);if(!this.wasNest&&this.brood){this.eggs.visible=!1;for(let e of this.chicks)e.g.visible=!1}}for(let e of this.rocks)e.pick(a,s5[this.tier].far*(this.wasNest?.32:1));this.sea.material.uniforms.uC.value.set(a.position.x,a.position.z),this.sea.material.uniforms.uAmp.value=1+sv.storm*1.3,this.clouds.update(a.position);let d=this.post.mat.uniforms;this.dim=U(this.dim,this.dimTo,9,e),d.uDim.value=this.dim,d.uExp.value=sv.exposure,d.uSlow.value=U(d.uSlow.value,+(t.slow>0),8,e),d.uSat.value=U(d.uSat.value,.97-.26*d.uSlow.value-sv.storm*.08,6,e),d.uBlur.value=U(d.uBlur.value,s?H(38,96,o.speed)*.2*(1-t.slow*.3)+this.punch*.1+o.sprint*this.hugK*.1:0,9,e),this.punch=Math.max(0,this.punch-e*2.5),d.uRed.value=U(d.uRed.value,s&&o.stamina<.12?.5+.3*Math.sin(performance.now()*.008):0,5,e),d.uVig.value=.24+(s?H(40,95,o.speed)*.22*(1-o.tuck*.7)+B((o.load-4)/5)*.3:.08),d.uRush.value=U(d.uRush.value,s?H(30,62,o.speed)*o.tuck:0,6,e),s?(J.copy(o.vel).normalize().multiplyScalar(200).add(o.pos).project(a),J.z<1&&d.uC.value.lerp(y5.set(B(J.x*.5+.5),B(J.y*.5+.5)),1-Math.exp(-6*e))):d.uC.value.set(.5,.5),this.snap=!1,this.post.render(this.scene,a),this.stats.calls=this.post.calls,this.stats.tris=this.post.tris}birds(e,t,n){let r=this.cam,i=e.falcon,a=this.prey,o=this.view!==`title`&&this.view!==`outro`;for(let e in a)a[e].begin();let s=t=>{t.hide||t.st===`gone`||(t===e.held?this.view===`chase`&&(J.copy(this.falcon.footPos).applyQuaternion(this.falcon.mesh.quaternion).add(i.pos),J.y-=.1,i5(i.vel,i.bank*.5,m5,-.15),a[t.k].add(J,m5,0,0,1)):n(t.p)&&(t.st===`fall`?(_5.set(t.spin*1.3,t.spin*.8,t.spin),m5.setFromEuler(_5)):t.st===`down`?(_5.set(-.2+t.spin*.3,t.id,2.6),m5.setFromEuler(_5)):i5(t.v,t.bank,m5,t.st===`held`?-.15:.1),a[t.k]?.add(t.p,m5,t.phase%1,t.st===`run`&&e.runner.tired?.25:0,t.limp,t===e.gift?1.75-.75*H(.9,1,e.giftK):1)))};if(this.view===`nest`&&this.fed){let e=this.nest.position;_5.set(-.1,.35,2.75),m5.setFromEuler(_5),J.set(e.x+Math.cos(-2.32)*.27+Math.sin(-2.32)*.2,e.y+.165,e.z-Math.sin(-2.32)*.27+Math.cos(-2.32)*.2),a[this.food].add(J,m5,0,0,1)}if(!this.full){if(o)for(let t of e.extra)s(t);for(let e in a)a[e].end();return}if(o){if(e.flock.active)for(let t of e.flock.birds)s(t);for(let t of e.extra)s(t);if(s(e.runner.q),e.meadow.on&&!e.flock.active&&this.view===`chase`)for(let t of e.meadow.doves)n(t.p)&&(i5(t.v,t.bank,m5,.1),a.pigeon.add(t.p,m5,t.ph%1,0))}if(o&&e.murmur.on){let t=e.murmur;this.swarm.update(t.n,t.p,t.d,r.position,24,e=>a.starling.n>=46?!1:(J.fromArray(t.p,e*3),n(J)&&(u5.fromArray(t.d,e*3),i5(u5,Math.sin(this.t*.8+e)*.5,m5,.05),a.starling.add(J,m5,(this.t*9+e*.618)%1,e%4?0:.6)),!0))}else this.swarm.off();for(let e in a)a[e].end();o&&this.family(e,t);let c=this.crows;if(c.begin(),e.crows.mode!==`off`&&this.view!==`title`)for(let t of e.crows.birds)n(t.p)&&(i5(t.v,t.bank,m5,.08),c.add(t.p,m5,t.phase%1,0));c.end();let l=e.eagle,u=l.mode!==`off`&&this.view!==`title`&&this.view!==`outro`;if(this.eagle.mesh.visible=u,u){let e=this.eagle.pose;e.phase=l.phase;let n=H(14,90,l.p.distanceTo(r.position));e.amp=l.flap*.55+n*.3,e.fold=l.tuck*.8+(l.mode===`stunned`?.35:0),e.dihedral=.16,e.spread=.35+l.talons*.5,e.legs=l.talons,e.twist=l.talons*.3,e.flutter=.2,e.headPitch=-l.talons*.3,i5(l.v,l.bank*(1-n*.5)+n*.22*Math.sin(this.t*1.15),m5,.05+l.talons*.55),J.set(0,1,0).applyQuaternion(m5),u5.copy(r.position).sub(l.p).normalize().multiplyScalar(1.1*n).add(J).normalize(),m5.premultiply(h5.setFromUnitVectors(J,u5)),this.eagle.mesh.quaternion.slerp(m5,1-Math.exp(-8*t)),this.eagle.mesh.position.copy(l.p),this.eagle.mesh.scale.setScalar(this.eagle.sp.scale*V(1,6,n));let i=l.p.distanceTo(r.position),a=H(12,42,i),o=H(.36,.2,tv.uSunDir.value.y)*a*H(-.475,-.445,(r.position.y-l.p.y)/-i);this.eagle.uni.uLit.value=V(.6,c5.gold,a)*(1-o),this.eagle.uni.uEdge.value=V(.25,1.3,a)*(1-sv.storm)*(1-o),this.eagle.mesh.material.color.setScalar(V(1+c5.gold*.5*a,.2,o)),this.eagle.apply(this.t)}}family(e,t){this.mate.mesh.castShadow=!1;let n=this.cam.position,r=e.mate,i=1-Math.exp(-9*t),a=r.mode!==`off`&&this.view===`chase`,o=a&&r.p.distanceTo(n)<34;if(this.mates.begin(),this.view===`chase`&&(this.mate.mesh.visible=o),o&&this.mate.mesh.scale.setScalar(this.mate.sp.scale),a){if(i5(r.v,r.bank,m5,.04+r.talons*.3),o){let e=this.mate,t=e.pose;Object.assign(t,tx()),t.phase=r.phase,t.amp=r.flap*.62,t.fold=r.tuck,t.sweep=.15+r.tuck*.3,t.spread=.15+r.talons*.5,t.legs=Math.max(r.talons,r.has?.25:0),t.dihedral=.06,t.flutter=.15,t.headYaw=B(-r.bank*.5,-.6,.6),e.mesh.quaternion.slerp(m5,i),e.mesh.position.copy(r.p),e.apply(this.t)}else this.mates.add(r.p,m5,r.phase/6.283%1,1-r.flap)}this.mates.end();let s=-1,c=14;e.kids.birds.forEach((e,t)=>{if(e.st!==`off`){let r=e.p.distanceTo(n);r<c&&(c=r,s=t)}}),this.juvs.begin(),this.juv.mesh.visible=s>=0&&this.view===`chase`,this.view===`chase`&&e.kids.birds.forEach((e,t)=>{if(e.st!==`off`){if(i5(e.v,e.bank,m5,.05),t===s){let n=this.juv,r=n.pose;Object.assign(r,tx()),r.phase=e.phase,r.amp=e.flap*.6,r.dihedral=.1,r.spread=.3,r.sweep=.1,r.legs=e.has?.3:0,r.flutter=.1,this.kidId===t?n.mesh.quaternion.slerp(m5,i):n.mesh.quaternion.copy(m5),this.kidId=t,n.mesh.position.copy(e.p),n.apply(this.t)}else this.juvs.add(e.p,m5,e.phase/6.283%1,1-e.flap)}}),this.juvs.end()}kidId=-1;lights(){let e=this.sun,t=this.atNest,n=e.shadow.camera,r=t?3.2:1.35,i=t?J.set(Sv.nest[0],Sv.nest[1]+.3,Sv.nest[2]):this.falcon.mesh.position;e.color.copy(tv.uSunCol.value),e.target.position.copy(i),e.position.copy(i).addScaledVector(tv.uSunDir.value,t?12:4),(n.right!==r||n.far!==(t?30:110))&&(n.left=n.bottom=-r,n.right=n.top=r,n.near=.5,n.far=t?30:110,n.updateProjectionMatrix(),e.shadow.bias=t?-6e-4:-6e-5,e.shadow.normalBias=t?.02:.005),e.target.updateMatrixWorld()}pz=0;dimK=0;chase(e,t,n){let r=t.falcon,i=this.cam,a=r.speed,o=r.tuck,s=+(t.slow>0),c=this.pz=U(this.pz,t.prize&&o>.25?1:0,3.5,e),l=this.hugK=U(this.hugK,+!!t.chasing,2.5,e),u=t=>this.snap?1:1-Math.exp(-t*e);if(J.copy(r.vel),J.lengthSq()<4&&J.copy(this.camDir),J.normalize(),J.y=B(J.y>0?J.y*.55:J.y,-.88,.8),J.normalize(),n){let e=u5.copy(n).sub(r.pos),i=e.length();e.divideScalar(Math.max(i,.1));let a=e.dot(J);a>(t.eagleLock?-.1:.25)&&J.lerp(e,(t.fallen?.42:t.eagleLock||t.chasing?.55:o>.4?.24:.4)*H(4,30,i)*H(t.eagleLock?-.1:.25,.6,a)).normalize()}{let e=t.trail.lost*(1-o)*(n?0:t.rookie?1:.5);if(e>.02){let n=B(l0(Math.atan2(t.trail.to.x-r.pos.x,t.trail.to.z-r.pos.z)-Math.atan2(J.x,J.z)),-.62,.62)*e*.85,i=Math.cos(n),a=Math.sin(n);J.set(J.x*i+J.z*a,J.y,J.z*i-J.x*a)}}this.camDir.lerp(J,u(V(3.4,6.5,B(o+H(25,60,a))))).normalize();let d=V(2.3,1.04,o)+B((r.load-1)*.12,-.2,.6)*(1-o*.7)+r.brake*.3-s*V(.35,.06,o)+c*.95+l*(.55-.5*r.sprint)+this.boom;this.D+=(d-this.D)*u(4),this.roll+=(B(-r.bank*.24,-.17,.17)-this.roll)*u(2.8),this.boom=U(this.boom,0,2,e),f5.set(-this.camDir.z,0,this.camDir.x).normalize(),p5.crossVectors(f5,this.camDir).normalize(),this.camP.copy(r.pos).addScaledVector(this.camDir,-this.D).addScaledVector(p5,V(.92+sv.storm*.2,.56,o)+l*.3-c*.04).addScaledVector(f5,s*.42*(1-o*.4)+o*(1-s)*.2+c*.28);let f=W(this.camP.x,this.camP.z)+.9;this.camP.y<f&&(this.camP.y=f),i.position.copy(this.camP),this.look.copy(r.pos).addScaledVector(this.camDir,9).addScaledVector(p5,V(-2,-2.85,o)),(s||c>.02)&&n&&(J.copy(r.pos).sub(this.camP).normalize(),u5.copy(n).sub(this.camP).normalize(),this.look.lerp(v5.copy(this.camP).addScaledVector(J,5.2).addScaledVector(u5,4.8),.85*Math.max(s,c))),this.camUp.copy(p5).multiplyScalar(Math.cos(this.roll)).addScaledVector(f5,-Math.sin(this.roll)),i.up.copy(this.camUp),i.lookAt(this.look),i.up.set(0,1,0),this.snap?this.camQ.copy(i.quaternion):(this.camQ.rotateTowards(i.quaternion,e*(t.chasing?2.4:1.9)),i.quaternion.copy(this.camQ));let p=V(50,V(82,70,o),H(18,92,a))-s*(24+6*c)+this.punch*8+l*(9+9*r.sprint);this.fovAdd=0,i.fov+=(p-i.fov)*u(4.5),i.near=.35,i.updateProjectionMatrix(),t.leaves>0?(this.leafT-=e,this.leafT<0&&(this.leafT=.04,this.parts.emit(3,r.pos,J.copy(r.vel).multiplyScalar(.4),4,3,.1,1.4))):t.near2<1.6&&a>18&&Math.random()<e*22&&this.parts.emit(3,r.pos,J.copy(r.vel).multiplyScalar(.15),1,2,.08,1.2),r.agl<5&&wv(r.pos.x,r.pos.z)<0&&a>16&&Math.random()<e*14&&this.parts.emit(1,J.copy(r.pos).setY(.2),u5.copy(r.vel).multiplyScalar(.25),1,1.5,.5,.9)}leafFall(e){if(tv.uSeason.value.y<.5||this.wasNest)return;let t=this.cam.position;Math.random()>e*16||t.y-W(t.x,t.z)>70||Ev(t.x,t.z)<.15||(this.cam.getWorldDirection(J),J.multiplyScalar(12+Math.random()*26).add(t),J.x+=(Math.random()-.5)*30,J.z+=(Math.random()-.5)*30,J.y=Math.min(J.y+4,e2(J.x,J.z)+7*Math.random()+1),this.parts.emit(3,J,u5.set(1.5,-.4,.3),1,1.5,.15,4))}coast(e){let t=Sv.nest[0]-420;for(;t<Sv.nest[0]+500&&W(t,e)<45;)t+=7;return t}resetShow(e=Sv.nest[2]-760){let t=this.show;t.p.set(this.coast(e)-60,120,e),t.v.set(0,0,12),t.t=0,t.k=0,this.snap=!0}showcase(e){let t=this.show,n=this.cam;t.t+=e,t.p.z>3e3&&this.resetShow(-3e3);let r=this.coast(t.p.z+30),i=this.coast(t.p.z+90),a=Math.min(r,i)-46,o=B(W(r+40,t.p.z+30)+16,105,190),s=B((a-t.p.x)*.1-t.v.x*.55,-3.2,3.2),c=B((o-t.p.y)*.1-t.v.y*.7,-1.4,1.4);t.v.x+=s*e,t.v.y+=c*e,t.v.z=12.5,t.p.addScaledVector(t.v,e),t.bank=U(t.bank,+-Math.atan(s/9.8)+Math.sin(this.t*.6)*.1,2,e);let l=this.t%9;t.flap=U(t.flap,+(l<2.3||c>.9),4,e),t.phase+=e*V(8,25,t.flap);let u=this.falcon,d=u.pose;Object.assign(d,tx()),d.phase=t.phase,d.amp=t.flap*.6,d.sweep=.18,d.dihedral=.05,d.spread=.16,d.twist=.03,d.flutter=.12,d.bend=.08,d.headYaw=Math.sin(this.t*.5)*.5,d.headPitch=-.12+Math.sin(this.t*.33)*.1,u.mesh.visible=!0,i5(t.v,t.bank,m5,.03),u.mesh.quaternion.slerp(m5,this.snap?1:1-Math.exp(-6*e)),u.mesh.position.copy(t.p),u.apply(this.t);let f=this.view===`outro`,p=this.full,m=p&&(f||this.company===1),h=p&&!f&&this.company===2;if(p&&(this.juv.mesh.visible=m,this.mate.mesh.visible=h,this.juvs.begin(),this.mates.begin(),this.mates.end()),h){let e=this.t*.5,n=this.mate;Object.assign(n.pose,tx()),n.pose.phase=t.phase*.97+1.4,n.pose.amp=t.flap*.55,n.pose.sweep=.15,n.pose.spread=.14,n.pose.flutter=.1,n.pose.headYaw=.4,J.copy(t.p).add(u5.set(1.5+Math.sin(e)*.4,.3+Math.sin(e*1.3)*.25,-2.3+Math.cos(e*.7)*.5)),i5(t.v,t.bank+Math.sin(e*1.1)*.12,m5,.03),n.mesh.quaternion.copy(m5),n.mesh.position.copy(J),n.apply(this.t)}if(m)for(let e=0;e<3;e++){let n=this.t*1.1+e*2,r=t.t<6?V(-14,0,H(0,6,t.t)):0;J.copy(t.p).add(u5.set([1.25,-1.35,.5][e]+Math.sin(n)*.22,[-.15,.2,.55][e]+Math.sin(n*1.3)*.2,(f?[-1,-1.5,-2.6]:[-2,-2.9,-3.8])[e]+r+Math.sin(n*.7)*.3));let i=t.bank+Math.sin(n*1.7)*.28;if(i5(t.v,i,m5,.06),e===0){let e=this.juv;Object.assign(e.pose,tx()),e.pose.phase=t.phase*1.12+1,e.pose.amp=.35+.3*Math.sin(n*.8),e.pose.dihedral=.1,e.pose.spread=.3,e.pose.sweep=.1,e.mesh.position.copy(J),e.mesh.quaternion.copy(m5),e.apply(this.t)}else this.juvs.add(J,m5,(t.phase*1.08+e)/6.283%1,.35+.35*Math.sin(n*.6))}p&&this.juvs.end();let g=f?-2.35+Math.sin(t.t*.1)*.5:-.95+Math.sin(t.t*.085)*.62,_=f?4.6:1.45,v=f?.16:.13+Math.sin(t.t*.11)*.16;n.position.copy(t.p).add(J.set(Math.sin(g)*Math.cos(v)*_,Math.sin(v)*_,Math.cos(g)*Math.cos(v)*_));let y=W(n.position.x,n.position.z)+1;n.position.y<y&&(n.position.y=y),u5.copy(t.p).sub(n.position).normalize(),f5.set(-u5.z,0,u5.x).normalize(),n.up.set(0,1,0),n.lookAt(J.copy(t.p).addScaledVector(f5,f?0:-.44).add(u5.set(0,f?.2:.06,0))),n.fov=f?46:44,n.near=.2,n.updateProjectionMatrix()}feed=-1;stage=0;fed=!1;company=0;setNest(e,t,n=`pigeon`){this.raise=0,this.away=!1,this.stage=e,this.fed=t,this.feed=0,this.food=n}raise=0;behind=0;snapB=!0;food=`pigeon`;wasNest=!1;perch(e,t,n,r={}){let i=e.pose,a=r.bow??0,o=r.wing??0,s=e.sp.scale*(r.size??1),c=(r.up??.95)-a*.62;Object.assign(i,tx()),i.fold=1-o,i.amp=o*.55,i.phase=r.wave??0,i.dihedral=.2*o,i.legs=(1.72-c)/2.47,i.spread=.1+o*.5,i.headYaw=r.hy??0,i.headPitch=-c*.84+(r.hp??0)-a*.75,i.flutter=.03+o*.3,i.tailPitch=-.05;let l=e.mesh;l.visible=!0,l.scale.set(s*1.12,s*1.12,s),_5.set(-c,n,0,`YXZ`),l.quaternion.setFromEuler(_5),l.position.set(0,0,0),e.apply(this.t),e.footAt(d5),l.position.copy(t).sub(d5).setY(t.y-d5.y)}nestCam(e,t){let n=this.cam,r=this.nest.position,i=this.stage;this.feed+=e;let a=this.view===`title`,o=a?this.home.k:.5,s=-2.32+(a?Math.sin(this.feed*.07)*.12:Math.sin(this.feed*.12)*.1),c=a?2.12:1.62+.3*Math.exp(-this.feed*.5);n.position.set(r.x+Math.sin(s)*c,r.y+(a?this.home.look?.56:.82:.6),r.z+Math.cos(s)*c);let l=W(n.position.x,n.position.z)+.25;n.position.y<l&&l<r.y+1&&(n.position.y=l),n.up.set(0,1,0);{let e=a?-.6:0;n.lookAt(r.x+.02+Math.cos(s)*e,r.y+.24+this.raise+(a?.06:0),r.z+.1-Math.sin(s)*e)}n.fov=40,n.near=.08,n.updateProjectionMatrix();let u=-2.32,d=f5.set(Math.cos(u),0,-Math.sin(u)),f=p5.set(Math.sin(u),0,Math.cos(u)),p=this.feed,m=(e,t,n)=>J.set(r.x+d.x*e+f.x*n,r.y+t,r.z+d.z*e+f.z*n);if(!this.brood)return;let h=this.fed&&i>0&&i<4?H(.8,1.4,p%1.9)*H(1.85,1.45,p%1.9):i===0?.25+.2*Math.sin(p*.5):0;this.perch(this.falcon,m(.47,.15,-.1),-3.37+h*-.25,{hy:.75+Math.sin(p*.7)*.35*(1-h),hp:Math.sin(p*.43)*.1,bow:h,size:1.02}),this.falcon.mesh.receiveShadow=!0,this.away&&(this.falcon.mesh.visible=!1),this.mate.mesh.visible=!1,this.mate.mesh.castShadow=i===4,i===4&&this.perch(this.mate,m(-.4,.16,-.16),-1.7699999999999998,{hy:-.5+Math.sin(p*.6+2)*.4,size:.92}),this.eggs.visible=i===0,this.eggs.position.y=.066,this.chicks.forEach((e,t)=>{let n=i===1;if(e.g.visible=n,!n)return;let r=p*4.2+t*1.9,a=!this.fed||p<9?H(-.1,.35,Math.sin(r))*H(-1,.2,Math.sin(p*.9+t*2.1)):0;e.g.position.set(d.x*[-.33,-.13,.09][t]+f.x*[.02,.13,.03][t],.072,d.z*[-.33,-.13,.09][t]+f.z*[.02,.13,.03][t]),e.g.rotation.y=u+[.35,.12,.3][t]+Math.sin(p*.5+t)*.06,e.g.scale.setScalar([1.04,1.12,.98][t]*V(.84,1.14,o)),e.g.rotation.z=Math.sin(p*1.1+t*2)*.03,e.pose(Math.sin(p*.8+t*2.2)*.55*(1-a)+.35*a,Math.sin(p*.6+t*1.7)*.16,.1*Math.sin(p*.9+t)+a*.15,a,.3*Math.sin(p*.7+t)+a*.7,Math.sin(p*5+t))}),this.kidsN.forEach((e,t)=>{let n=i===2||i===3;if(e.mesh.visible=n,this.fluff[t].visible=i===2,!n)return;let r=i===3,a=r&&t===Math.floor(p/5)%3?H(.4,1.1,p%5)*H(3.6,2.8,p%5):0,s=this.fed&&p<8?H(.2,.7,Math.sin(p*3.1+t*2)):0;this.perch(e,m([-.42,-.15,.13][t],r?.13:.085,[-.02,.15,.02][t]),u+[.3,.05,-.1][t],{hy:Math.sin(p*.7+t*2.3)*.7,hp:.1*Math.sin(p*.5+t)+s*.3,size:(r?[.9,.95,.88][t]:[.74,.79,.72][t])*V(.95,1.05,o),wing:a*.85,wave:p*17,up:.92-a*.25})})}gullsAt(e){let t=this.gulls;if(t.begin(),sv.storm<.5){let n=t2.map(t=>[Math.hypot(t.x-e.x,t.z-e.z),t]).filter(e=>e[0]<1500).sort((e,t)=>e[0]-t[0]).slice(0,2);for(let[r,i]of n){let n=Math.max(W(i.x,i.z),0),a=H(650,300,r),o=V(n+75,B(e.y-6,n+34,n+260),a),s=V(26,9,a);for(let e=0;e<8;e++){let n=this.t*(.26+e*.012)+e*2.4,r=i.r*(.42+e%4*.13),a=o+e*s+Math.sin(this.t*.1+e)*s*.54,c=(a-120)*.1;J.set(i.x+c+Math.cos(n)*r,a,i.z+c*.16+Math.sin(n)*r),u5.set(-Math.sin(n),.05,Math.cos(n)),i5(u5,.42,m5);let l=Math.sin(this.t*.7+e*3)>.82;t.add(J,m5,(this.t*2.6+e*.37)%1,+!l)}}for(let e=0;e<8;e++){let n=Sv.nest[2]+((e*311+this.t*11*(e&1?1:-1))%1600+1600)%1600-800,r=this.coastC(n)-26-e%3*16,i=W(r+60,n)*.55+34+e%4*11+Math.sin(this.t*.5+e)*4;J.set(r,i,n),u5.set(Math.sin(this.t*.4+e)*.2,0,e&1?1:-1),i5(u5,Math.sin(this.t*.5+e)*.3,m5),t.add(J,m5,(this.t*2.4+e*.3)%1,Math.sin(this.t*.5+e*2)>.5?0:1)}}t.end()}cc=new Map;coastC(e){let t=Math.floor(e/40),n=e=>{let t=this.cc.get(e);return t===void 0&&(t=this.coast(e*40),this.cc.set(e,t)),t};return V(n(t),n(t+1),e/40-t)}project(e,t=46){let n=innerWidth,r=innerHeight;J.copy(e).project(this.cam),u5.copy(e).applyMatrix4(this.cam.matrixWorldInverse);let i=u5.z>0,a=J.x,o=J.y;i&&(a=-a,o=-o);let s=1-t/n*2*1.5,c=1-t/r*2,l=(a*.5+.5)*n,u=(.5-o*.5)*r,d=i||Math.abs(a)>s||Math.abs(o)>c||t>40&&(l<Math.max(282,n*.335)&&(u<78||u>r*.39)||l>n-270&&u>r-178||l>n-200&&u<158||l>n-370&&u<100);if(d){i&&Math.hypot(a,o)<.2&&(o=-1);let e=Math.max(Math.abs(a)/s,Math.abs(o)/c,.001);a/=e,o=Math.max(o/e,-.4)}let f=(a*.5+.5)*n,p=(.5-o*.5)*r;return d&&(f>n-370?p=B(p,f>n-200?158:100,f>n-270?r-178:r):(f<250&&(p=Math.max(p,104)),t>40&&(p=Math.min(p,V(Math.max(r*.39,106),r,H(n*.35,n*.46,f)))))),{x:f,y:p,off:d,ang:Math.atan2(a*n,o*r)}}},J=new o5,u5=new o5,d5=new o5,f5=new o5,p5=new o5,m5=new mn,h5=new mn,g5=new mn,_5=new br,v5=new o5,y5=new I,b5=new o5,x5=[],S5=e=>H(.2,.6,e),C5=4096,w5=8,T5=`#5f8a99`,E5=[{n:`西海`,x:-3050,z:-250,r:1e4,k:`sea`},{n:`北礁`,x:-2150,z:-1640,r:420,k:`sea`},{n:`鷗礁`,x:-2260,z:-470,r:380,k:`sea`},{n:`南礁`,x:-2110,z:1240,r:420,k:`sea`},{n:`雙礁`,x:-1980,z:2360,r:420,k:`sea`},{n:`巢崖`,x:-1290,z:-190,r:330},{n:`北崖`,x:-1640,z:-1500,r:900},{n:`長風草原`,x:-1050,z:-2950,r:1e3,k:`big`},{n:`崖頂草坡`,x:-820,z:-900,r:620},{n:`河口`,x:-1230,z:440,r:330},{n:`背風林`,x:-640,z:330,r:520},{n:`溼草地`,x:-480,z:900,r:520},{n:`河谷`,x:300,z:700,r:640},{n:`深谷`,x:560,z:120,r:620},{n:`雲杉林`,x:150,z:-1500,r:1e3,k:`big`},{n:`南崖`,x:-1370,z:2200,r:800},{n:`南岸森林`,x:80,z:2350,r:1150,k:`big`},{n:`東谷`,x:2050,z:220,r:900},{n:`赤楊坡`,x:1350,z:880,r:800},{n:`雪冠嶺`,x:2250,z:-2100,r:1500,k:`big`},{n:`白脊山`,x:2650,z:1900,r:1500,k:`big`},{n:`北林`,x:700,z:-3150,r:900}],e7=new Map;function t7(e,t){let n=e7.get(e+t);return n||(n=new Image,n.src=`data:image/svg+xml;utf8,`+encodeURIComponent(C0[e].replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" `).replace(/currentColor/g,t)),e7.set(e+t,n)),n}var n7={nest:`#ffd9a0`,prey:`#ffd9a0`,eagle:`#ffb08a`,mate:`#d6f5e2`,family:`#d6f5e2`};function r7(e,t,n,r,i,a=!1){let o=n7[i]??`#ffffff`,s=t7(i,o);e.beginPath(),e.arc(t,n,r,0,7),e.fillStyle=`#0b1620d8`,e.fill(),e.lineWidth=a?2.2:1.3,e.strokeStyle=a?`#ffd9a0`:o,e.stroke(),s.complete&&s.naturalWidth&&e.drawImage(s,t-r*.72,n-r*.72,r*1.44,r*1.44)}var i7=new Path2D(`M12 2.6C13.1 2.6 13.7 3.6 13.8 5.2C15.6 4.9 17.5 5.6 18.6 7.4C20.6 10.4 21.6 14 21.8 18.4C19.6 14.6 17.2 12.4 14 12L13.5 15.6L14 21C13.4 21.5 12.6 21.6 12 21.6C11.4 21.6 10.6 21.5 10 21L10.5 15.6L10 12C6.8 12.4 4.4 14.6 2.2 18.4C2.4 14 3.4 10.4 5.4 7.4C6.5 5.6 8.4 4.9 10.2 5.2C10.3 3.6 10.9 2.6 12 2.6Z`);function a7(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(r),e.scale(i,i),e.translate(-12,-12),e.lineJoin=`round`,e.lineWidth=3.4,e.strokeStyle=`#0b1620`,e.stroke(i7),e.fillStyle=`#fff`,e.fill(i7),e.restore()}var o7=class{isOpen=!1;img=new Image;cv;g;box;lastT=-1;name=``;cx=0;cz=0;k=.1;raf=0;constructor(){this.img.decoding=`async`,this.img.src=`./tex/map.webp`;for(let e of[`nest`,`prey`,`flock`,`eagle`,`mate`,`swarm`,`thermal`,`family`])t7(e,n7[e]??`#ffffff`)}mount(e){this.box=e,this.cv=e.querySelector(`canvas`),this.g=this.cv.getContext(`2d`)}mini(e,t){if(!e.you||Math.abs(t-this.lastT)<.07)return;this.lastT=t;let n=this.cv,r=n.clientWidth||(t<0?92:0);if(!r)return;let i=Math.min(devicePixelRatio||1,2),a=Math.round(r*i);n.width!==a&&(n.width=n.height=a);let o=this.g,s=r/2,c=s-1.5,l=e.you.a,u=c/560,d=e.you.x,f=e.you.z;o.setTransform(i,0,0,i,0,0),o.clearRect(0,0,r,r),o.save(),o.beginPath(),o.arc(s,s,c,0,7),o.clip(),o.fillStyle=T5,o.fillRect(0,0,r,r),o.translate(s,s),o.rotate(-l),o.save(),o.scale(u*w5,u*w5),this.img.complete&&this.img.naturalWidth&&o.drawImage(this.img,-(d+C5)/w5,-(f+C5)/w5,1024,1024),o.restore(),o.beginPath(),o.setLineDash([5,4]),o.lineWidth=1.6,o.strokeStyle=`#ffb27acc`,o.arc((e.nest.x-d)*u,(e.nest.z-f)*u,e.radius*u,0,7),o.stroke(),o.setLineDash([]),this.path(o,e.trail,(e,t)=>[(e-d)*u,(t-f)*u],1.4),o.restore();let p=Math.sin(-l),m=Math.cos(-l),h=(e,t,n)=>{let r=(e-d)*u,i=(t-f)*u,a=r*m-i*p,o=r*p+i*m,c=Math.hypot(a,o),l=c>n?n/c:1;return[s+a*l,s+o*l,+(c>n)]};for(let e of t2){let[t,n,r]=h(e.x,e.z,c-7);r||(o.globalAlpha=.9,r7(o,t,n,6.5,`thermal`),o.globalAlpha=1)}for(let t of e.pins){let[e,n,r]=h(t.x,t.z,c-8);r||r7(o,e,n,7,t.kind)}{let[t,n]=h(e.nest.x,e.nest.z,c-8);Math.hypot(t-s,n-s)>10&&r7(o,t,n,8,`nest`)}if(e.target&&e.target.kind!==`nest`){let[t,n]=h(e.target.x,e.target.z,c-9);r7(o,t,n,9,e.target.kind,!0)}o.beginPath(),o.arc(s,s,c,0,7),o.lineWidth=1.6,o.strokeStyle=`#ffffffb0`,o.stroke();let g=s+Math.sin(-l)*(c-8),_=s-Math.cos(-l)*(c-8);o.beginPath(),o.arc(g,_,6.5,0,7),o.fillStyle=`#fff`,o.fill(),o.fillStyle=`#16222e`,o.font=`700 10px "Noto Sans TC","Microsoft JhengHei",sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(`北`,g,_+.5),a7(o,s,s,0,.92);let v=function(e,t){let n=wv(e,t)<0&&e<-1150,r=n?`西海`:`荒野`,i=n?1:9;for(let a of E5){if(a.k===`sea`!==n||a.r>5e3)continue;let o=Math.hypot(a.x-e,a.z-t)/a.r;o<i&&(i=o,r=a.n)}return r}(d,f);if(v!==this.name){this.name=v;let e=this.box.querySelector(`b`);e.textContent=v,e.classList.remove(`nw`),e.offsetWidth,e.classList.add(`nw`)}}path(e,t,n,r){e.fillStyle=`#ffffff`;for(let i=0;i<t.length;i+=2){let[a,o]=n(t[i],t[i+1]);e.globalAlpha=.25+.6*i/t.length,e.beginPath(),e.arc(a,o,r,0,7),e.fill()}e.globalAlpha=1}open(e,t){this.isOpen=!0;let n=e.querySelector(`canvas`),r=n.getContext(`2d`),i=t.you,a=new Map,o=0,s=()=>{let e=[t.nest,...i?[i]:[],...t.target?[t.target]:[]],n=Math.min(...e.map(e=>e.x)),r=Math.max(...e.map(e=>e.x)),a=Math.min(...e.map(e=>e.z)),o=Math.max(...e.map(e=>e.z));if(this.k=B(Math.min(innerWidth*.5/(r-n+1),innerHeight*.5/(o-a+1)),.085,.24),this.cx=(n+r)/2+900-innerWidth*.09/this.k,this.cz=(a+o)/2,i){let t=Math.max(...e.map(e=>Math.abs(e.x-i.x)),1),n=Math.max(...e.map(e=>Math.abs(e.z-i.z)),1);this.k=B(Math.min(innerWidth*.4/t,innerHeight*.38/n),.075,.24),this.cx=i.x,this.cz=i.z}},c=(e,t=innerWidth/2,n=innerHeight/2)=>{let r=B(this.k*e,.06,.4),i=this.cx+(t-innerWidth/2)/this.k,a=this.cz+(n-innerHeight/2)/this.k;this.k=r,this.cx=i-(t-innerWidth/2)/r,this.cz=a-(n-innerHeight/2)/r};s(),n.onpointerdown=e=>{n.setPointerCapture(e.pointerId),a.set(e.pointerId,[e.clientX,e.clientY]),o=0},n.onpointermove=e=>{let t=a.get(e.pointerId);if(t&&(a.size===1&&(this.cx-=(e.clientX-t[0])/this.k,this.cz-=(e.clientY-t[1])/this.k),t[0]=e.clientX,t[1]=e.clientY,a.size===2)){let[e,t]=[...a.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);o&&c(n/o,(e[0]+t[0])/2,(e[1]+t[1])/2),o=n}},n.onpointerup=n.onpointercancel=e=>{a.delete(e.pointerId),o=0},n.onwheel=e=>c(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY);let l=e=>{this.isOpen&&(this.raf=requestAnimationFrame(l),this.big(r,n,t,e/1e3))};cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(l)}close(){this.isOpen=!1,cancelAnimationFrame(this.raf)}big(e,t,n,r){let i=innerWidth,a=innerHeight,o=Math.min(devicePixelRatio||1,2);(t.width!==Math.round(i*o)||t.height!==Math.round(a*o))&&(t.width=Math.round(i*o),t.height=Math.round(a*o)),this.cx=B(this.cx,-4096,C5),this.cz=B(this.cz,-4096,C5);let s=this.k,c=e=>(e-this.cx)*s+i/2,l=e=>(e-this.cz)*s+a/2;e.setTransform(o,0,0,o,0,0),e.fillStyle=T5,e.fillRect(0,0,i,a),(c(C5)<i||l(-4096)>0||l(C5)<a)&&(e.fillStyle=`#8c8f8a`,e.fillRect(c(-1500),0,i,a)),e.imageSmoothingQuality=`high`,this.img.complete&&this.img.naturalWidth&&e.drawImage(this.img,c(-4096),l(-4096),s7*s,s7*s),e.beginPath(),e.rect(0,0,i,a),e.moveTo(c(n.nest.x)+n.radius*s,l(n.nest.z)),e.arc(c(n.nest.x),l(n.nest.z),n.radius*s,0,Math.PI*2,!0),e.fillStyle=`#0b162066`,e.fill(),e.beginPath(),e.setLineDash([9,7]),e.lineWidth=2,e.strokeStyle=`#ffcf9ad0`,e.arc(c(n.nest.x),l(n.nest.z),n.radius*s,0,7),e.stroke(),e.setLineDash([]);let u=[],d=(e,t,n,r)=>{let i=[e-n/2-4,t-r/2-2,e+n/2+4,t+r/2+2];return!u.some(e=>i[0]<e[2]&&i[2]>e[0]&&i[1]<e[3]&&i[3]>e[1])&&(u.push(i),!0)};this.path(e,n.trail,(e,t)=>[c(e),l(t)],1.8);let f=n.target,p=n.you;f&&p&&(e.beginPath(),e.setLineDash([3,6]),e.lineCap=`round`,e.lineWidth=2.4,e.strokeStyle=`#ffd9a0`,e.moveTo(c(p.x),l(p.z)),e.lineTo(c(f.x),l(f.z)),e.stroke(),e.setLineDash([]),e.lineCap=`butt`),p&&d(c(p.x),l(p.z),34,34),f&&f.kind!==`nest`&&(d(c(f.x),l(f.z),32,32),p&&((t,n,r,i=!1)=>{e.font=`600 ${i?14:12.5}px "Noto Sans TC","Microsoft JhengHei",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;let a=e.measureText(r).width+14;(d(t,n,a,20)||i)&&(e.beginPath(),e.roundRect?e.roundRect(t-a/2,n-10,a,20,10):e.rect(t-a/2,n-10,a,20),e.fillStyle=i?`#fff6e6`:`#0b1620c8`,e.fill(),e.fillStyle=i?`#1b2733`:`#fff`,e.fillText(r,t,n+.5))})(c(f.x),l(f.z)-27,`${Math.round(Math.hypot(f.x-p.x,f.z-p.z)/10)*10}`,!0)),d(c(n.nest.x),l(n.nest.z),30,30);for(let e of n.pins)d(c(e.x),l(e.z),26,26);for(let t of t2){let n=c(t.x),r=l(t.z);n>-20&&n<i+20&&r>-20&&r<a+20&&(d(n,r,20,20),e.globalAlpha=.92,r7(e,n,r,s>.11?11:8,`thermal`),e.globalAlpha=1)}for(let t of E5){if(t.r<500&&s<.16&&t.n!==`河口`)continue;let n=t.k===`sea`,r=t.r>5e3?24:t.k===`big`?18:15.5,o=c(t.x),u=l(t.z);if(s<.07&&!t.k||o<-60||o>i+60||u<-20||u>a+20)continue;e.font=`700 ${r}px "Noto Serif TC","Songti TC","PMingLiU",serif`,e.textAlign=`center`,e.textBaseline=`middle`;let f=r*.16;e.letterSpacing=f+`px`;let p=e.measureText(t.n).width,m=u;!d(o,m,p,r)&&(m=u+34,!d(o,m,p,r)&&(m=u-34,!d(o,m,p,r)))||(e.lineJoin=`round`,e.lineWidth=3.6,e.strokeStyle=n?`#1f4a5cb0`:`#fbf5e2d0`,e.strokeText(t.n,o+f/2,m),e.fillStyle=n?`#e9f6f8`:`#2b2a1f`,e.fillText(t.n,o+f/2,m)),e.letterSpacing=`0px`}for(let t of n.pins)r7(e,c(t.x),l(t.z),13,t.kind);if(r7(e,c(n.nest.x),l(n.nest.z),15,`nest`,f?.kind===`nest`),f&&f.kind!==`nest`&&r7(e,c(f.x),l(f.z),16,f.kind,!0),p){let t=r*.8%1;e.beginPath(),e.arc(c(p.x),l(p.z),14+t*20,0,7),e.lineWidth=2.4,e.strokeStyle=`rgba(255,255,255,${.9*(1-t)})`,e.stroke(),a7(e,c(p.x),l(p.z),p.a,1.55)}}},s7=C5*2,c7=()=>{try{localStorage.setItem(S4,JSON.stringify(Y))}catch{}},l7=(()=>{try{return localStorage.getItem(S4)}catch{return null}})(),Y=function(e){let t={v:2,mission:0,stage:0,best:0,prey:0,dist:0,done:!1,invert:!1,quality:-1,music:.7,sfx:1,vol:1,tips:0,pts:0,days:0,today:{k:``,bits:0,best:0,n:0},hist:{},stars:[],fam:[],fe:0,cnt:{},trait:0,top:0},n;try{n=JSON.parse(e??`{}`)}catch{return t}if(!n||typeof n!=`object`)return t;let r={...t,...n,today:{...t.today,...n.today},hist:{...n.hist},cnt:{...n.cnt},stars:Array.isArray(n.stars)?n.stars:[],fam:Array.isArray(n.fam)?n.fam:[],v:2};for(let e of[`mission`,`stage`,`best`,`prey`,`dist`,`pts`,`days`,`fe`,`trait`,`top`,`tips`,`vol`])Number.isFinite(r[e])||(r[e]=t[e]);let i=n.at;if(r.at=i&&[i.i,i.s,i.n,i.t].every(Number.isFinite)&&i.i===r.mission&&i.s>0&&i.s<i.n?{i:i.i,s:i.s,n:i.n,t:i.t,v:Number.isFinite(i.v)?i.v:0,st:Object.fromEntries(Object.entries(i.st??{}).filter(e=>Number.isFinite(e[1])))}:void 0,e&&!n.v&&r.mission>0){for(let e=0;e<Math.min(r.mission,4);e++)r.stars[e]=1;r.prey&&(r.cnt.pigeon=r.prey),r.done&&(r.mission=Math.max(r.mission,4),r.stage=Math.max(r.stage,4),r.fam=[0,1,2].map(e=>({n:e,y:0})),r.cnt.eagle=3),r.pts=Math.min(r.mission,4)*2}return r}(l7),X=new ev,Z=new b0,Q=new l5(document.getElementById(`c`)),u7=new x0(X.pad,X.stick,X.knob,X.tuck,X.brake),d7=matchMedia(`(pointer: coarse)`).matches||g1.isNativePlatform(),$,f7=!1,p7=!1,m7=!1,h7=null,g7=Y.quality<0,_7=!1,v7=()=>new Date,y7=()=>{Z.volume(Y.music*Y.vol,Y.sfx*Y.vol),u7.invert=Y.invert,document.body.classList.toggle(`inv`,Y.invert)};X.click=()=>{Z.start(),Z.tick()},addEventListener(`pointerdown`,()=>Z.start(),{capture:!0});var b7=e=>new Promise(t=>setTimeout(t,e)),x7=Promise.resolve();function S7(e){return x7=x7.then(async()=>{m7=!0,Q.dimTo=1,X.bye(),await b7(330),Q.dim=1;try{await e()}catch(e){console.error(e)}finally{await b7(70),Q.dimTo=0,m7=!1}})}var C7={spring:`day`,summer:`day`,autumn:`warm`,winter:`clear`},w7=()=>Y.mission>=2,T7=[`thermal`,`tuck`,`storm`,`eagle`,`tree`,`wave`,`mate`,`swarm`],E7=0;function e9(){if(!Y.prey&&!Y.mission)return null;let e=Y.mission,t=$.life;return e<4?{look:y4[e].look,k:B([.1,.5,.3,.5][e]+Y.prey*.08)}:{look:t.look,k:t.k}}function t9(){let e=t3.filter((e,t)=>Y.fe>>t&1).map(e=>({kind:e.kind,cell:e.cell}));for(let t of[`pigeon`,`duck`,`snipe`,`starling`])for(let n=0;n<Math.min((Y.cnt[t]??0)*2,6)&&e.length<18;n++)e.push({kind:t,cell:[1,3,5][n%3]});return e}var n9=0;function r9(){f7=!1,E7=0;let e=$.life,t=!w7();$.phase=`title`,Q.view=`title`,Q.company=!t&&e.i===4?1:!t&&e.i===5?2:0,Q.setHome(e9()),Q.feathers(t9()),n9=1.6,Q.resetShow(),Q.mood(C7[e.s],t?`spring`:e.s),X.show(!1),X.clearCaption(),u7.enabled=!1,u7.release(),Z.play(`home`);let n=Math.min(Y.mission,y4.length),r=n>=y4.length,i=w7()?i9():null,a=i&&Y.today.k===i.key&&Y.today.bits,o=i?{t:`今日飛行`,icon:`day`,done:!!a,go:o9}:null,s={t:`起飛`,icon:`wSharp`,go:()=>u9(n,!0)},c=Y.done?[{t:`自由翱翔`,icon:`wLong`,go:()=>u9(100)}]:[];try{localStorage.setItem(`falcon-sky-sky`,t?`spring`:e.s)}catch{}X.title({main:r?{...o,t:`起飛`,icon:`wSharp`}:s,more:[...r||!o?[]:[o],...c],page:+(n>=4),settings:()=>function(e){X.settings({v:Y,set:(e,t)=>{Y[e]=t,e===`quality`&&(g7=t<0,t>=0&&Q.setTier(t),xS=0),y7(),c7()},btns:[{t:`返回`,main:!0,icon:`play`,go:()=>{X.hidePanel(),e()}}]})}(r9),map:_9,missions:y4.map((e,t)=>({n:e.name,icon:T7[t],open:t<=Y.mission,cur:t===n,bits:Y.stars[t]??0,at:t===n&&Y.at?.i===t?[Y.at.s,Y.at.n]:void 0,go:()=>u9(t,t===n)})),life:w7()?{name:e.name,k:e.all,go:l9}:null})}function i9(){let e=d6(v7(),Y.pts);return Y.today.k!==e.key&&(Y.today={k:e.key,bits:0,best:0,n:0,p:Y.pts},c7()),d6(v7(),Y.today.p??Y.pts,Y.today.n)}var a9=(e,t,n=!1)=>({icon:e.icon,v:e.v,t:e.text,on:t,fresh:n});function o9(){$.plan=i9(),u9(101)}var s9={pigeon:`flock`,duck:`wave`,snipe:`flock`,chase:`tree`,murmur:`swarm`,pair:`mate`,teach:`family`,eagle:`eagle`},c9={day:`sun`,warm:`sun`,mist:`mist`,storm:`storm`,dusk:`day`,clear:`sun`,snow:`snow`};function l9(){let e=$.life;X.show(!1),X.family({year:e.year,k:e.all,names:Y.fam.slice(-9).map(e=>C4[e.n%C4.length]),feathers:t3.map((e,t)=>({c:tb(e.kind,e.cell),n:e.name,how:e.how,icon:e.icon,h:e.have(Y),have:!!(Y.fe>>t&1)})),next:r3(Y)?.i??-1,stats:[[`day`,`${Y.days}`,`飛行的日子`],[`prey`,`${Y.prey}`,`帶回巢的獵物`],[`tuck`,`${Math.round(Y.best)}`,`最快俯衝時速`],[`quill`,`${Y.top}`,`最高得分`]],traits:Y.done?i3.map(e=>({n:e.name,s:e.sub,icon:e.icon,up:e.up,dn:e.dn})):null,trait:Y.trait,pick:e=>{Y.trait=e,c7()},back:r9})}function u9(e,t=!1){e===101&&!$.plan&&($.plan=i9()),S7(async()=>{X.hidePanel(),await h0(),Q.hurry=!0,await(e?Q.more():Q.first()),Q.hurry=!1;let n=$.missionOf(e),r=$.life;Q.mood(e===100?C7[r.s]:n.mood,e===100?r.s:n.season),sv.wind=n.wind?n.wind:sv.storm>.5?6:5,await h0();let i=t&&Y.at?.i===e?Y.at:void 0;$.begin(e,!1,i),i&&(Object.assign($.st,i.st),$.topSpeed=i.v??0),p9=[],lS=``,(E7=n.raid&&!i&&$.tries===0?2.7:0)?(Q.setNest(n.look??r.look,!1),Q.raise=.17,Q.view=`nest`):Q.view=`chase`,Q.cut(),X.show(!E7),X.flash(`transparent`),u7.touched=0,f7=!1,u7.release(),u7.enabled=!E7,T9=bS=0})}function d9(){f7||$.phase!==`fly`&&$.phase!==`nest`||m7||(f7=!0,u7.enabled=!1,u7.release(),c7(),X.show(!1),X.clearCaption(),X.pause({vol:Y.vol,set:e=>{Y.vol=e,y7(),c7()},go:()=>{X.hidePanel(),b9()},map:$.phase===`fly`&&!E7?_9:null,retry:()=>u9($.mi),home:()=>void S7(r9)}))}var f9=new o7;f9.mount(X.miniBox);var p9=[],m9=0,h9={thermal:`上升氣流`,nest:`巢`,prey:`獵物`,eagle:`金鵰`,mate:`伴侶`,swarm:`椋鳥群`};function g9(){let e=$,t=e.falcon,n=e.phase===`fly`,r=n?e.marker:null,i=r?.p??(n&&e.lock?e.lock.p:n&&e.eagleLock?e.eagle.p:null),a=[],o=f2[e.flock.k?.id??`pigeon`].name,s=(e,t,n,r)=>{e&&!(i&&Math.hypot(t.x-i.x,t.z-i.z)<60)&&a.push({x:t.x,z:t.z,kind:n,name:r})};if(n){s(e.flock.active,e.flock.c,`flock`,o),s(e.murmur.on,e.murmur.c,`swarm`,`椋鳥群`),s(e.mate.mode!==`off`,e.mate.p,`mate`,`伴侶`),s(![`off`,`leave`].includes(e.eagle.mode),e.eagle.p,`eagle`,`金鵰`);let t=e.kids.birds.find(e=>e.st!==`off`);t&&s(!0,t.p,`family`,`孩子`)}return{you:n?{x:t.pos.x,z:t.pos.z,a:Math.atan2(t.vel.x,-t.vel.z)}:null,nest:{x:e.nest.x,z:e.nest.z},radius:e.radius,trail:p9,pins:a,target:i?{x:i.x,z:i.z,kind:r?.kind??(e.eagleLock?`eagle`:`flock`),name:r?.kind===`flock`||!r&&!e.eagleLock?o:h9[r?.kind??`eagle`]}:null}}function _9(){if(!p7||m7||f9.isOpen||$.phase!==`fly`&&$.phase!==`title`)return;let e=$.phase===`fly`;e&&!f7&&(f7=!0,u7.enabled=!1,u7.release(),c7(),X.show(!1),X.clearCaption());let t=X.mapPanel(y9);if(f9.open(t,g9()),!e)return;let n=t.querySelector(`.x`),r=()=>{clearTimeout(v9),n.classList.remove(`idle`),n.offsetWidth,i<=0&&(n.classList.add(`idle`),v9=window.setTimeout(()=>{f9.isOpen&&y9()},5e3))},i=0;t.addEventListener(`pointerdown`,()=>{i++,r()});for(let e of[`pointerup`,`pointercancel`])t.addEventListener(e,()=>{i=Math.max(0,i-1),r()});t.addEventListener(`wheel`,r,{passive:!0}),r()}var v9=0;function y9(){clearTimeout(v9),f9.close(),X.hidePanel(),$.phase===`fly`?b9():r9()}function b9(){f7=!1;let e=$.phase===`fly`&&!E7;u7.enabled=e,X.show(e),bS=0}function x9(){let e=$;X.clearCaption(),u7.enabled=!1,u7.release(),Z.lose(),Z.play(null),setTimeout(()=>{$.phase===`fail`&&(X.show(!1),X.result({ok:!1,title:e.failWhy,tip:e.tries>1?e.failTip:``,btns:[{t:`再試一次`,main:!0,icon:`retry`,go:()=>u9(e.mi,!0)},{t:`回標題`,icon:`home`,go:()=>void S7(r9)}]}))},900)}function S9(){let e=$.res,t=$.mission.goals,n=$.daily?Y.today.bits:Y.stars[$.mi]??0;return{ok:!0,score:{n:e.score,rec:e.record&&e.best>0},goals:t.map((t,r)=>a9(t,!!((e.bits|n)&2<<r),!!(e.fresh&2<<r))),life:w7()||$.mi>0?{a:e.from.year===e.to.year?e.from.all:0,b:e.to.all}:void 0,feathers:e.feathers.map(e=>({c:tb(e.kind,e.cell),n:e.name}))}}function C9(){let e=$.mi,t=$.mission;if(Y.at?.i===e&&(Y.at=void 0),c7(),Z.win(),u7.enabled=!1,X.show(!1),e===3||e===7){let t=e===3;S7(()=>{Q.view=`outro`,Q.resetShow(-700),Q.mood(t?`warm`:`dusk`,t?`summer`:`autumn`),Z.play(t?`soar`:`dusk`),X.hidePanel()}).then(async()=>{let e=async(e,t)=>{$.phase===`outro`&&(e&&X.caption(e,t-700),await b7(t))};await b7(1400),t?(await e(`第四十二天`,5200),Z.beg(.05),await e(``,3600),await e(`牠們飛起來了`,6200)):(await e(``,3200),Z.kak(4,.06),await e(`再見，孩子們`,5600),await e(``,1800),await e(`明年春天見`,5e3)),$.phase===`outro`&&X.result({...S9(),title:t?`牠們準備好了`:`牠們學會了`,btns:[t?{t:`第二季`,main:!0,icon:`wSharp`,go:()=>u9(4)}:{t:`今日飛行`,main:!0,icon:`day`,go:o9},{t:`回標題`,icon:`home`,go:()=>void S7(r9)}]})})}else if($.daily){let e=v7();e.setDate(e.getDate()+1);let n=d6(e,Y.pts);X.result({...S9(),title:t.name,next:[s9[n.a],c9[n.mood]],btns:[{t:`回到崖上`,main:!0,icon:`home`,go:()=>void S7(r9)},{t:`再飛一次`,icon:s9[i9().a],go:o9}]})}else X.result({...S9(),title:t.reward,btns:[{t:`下一章`,main:!0,icon:`wSharp`,go:()=>u9(e+1)},{t:`回標題`,icon:`home`,go:()=>void S7(r9)}]})}function w9(){return p7?f9.isOpen?(y9(),!0):f7?(X.hidePanel(),b9(),!0):$.phase===`fly`||$.phase===`nest`?(d9(),!0):$.phase===`title`?document.querySelector(`#panel.res`)?(r9(),!0):!1:(S7(r9),!0):!0}X.miniBox.addEventListener(`click`,()=>{X.click(),_9()}),X.onPause(()=>{X.click(),d9()}),g1.isNativePlatform()&&c0.addListener(`backButton`,()=>{w9()||c0.exitApp()}),u7.onKey=e=>e===`Escape`||e===`KeyP`?(w9(),!0):e===`KeyM`?(f9.isOpen?y9():_9(),!0):(e===`Enter`||e===`Space`)&&!p7?(document.getElementById(`go`)?.click(),!0):(e===`Enter`||e===`Space`)&&document.querySelector(`#panel .bt.main`)&&!document.querySelector(`#panel.hide`)?(document.querySelector(`#panel .bt.main`).click(),!0):!1;var T9=0,E9=!1,eS=0,tS=3,nS=2,rS=e=>Y.tips&e?!1:(Y.tips|=e,c7(),!0),iS=e=>{try{d7&&navigator.vibrate?.(e)}catch{}},aS=()=>$.mission.look??$.life.look;function oS(){let e=$.falcon,t=Q.parts,n=$.events.splice(0);for(let[r,i]of n)switch(r){case`mission`:X.caption(i.name,2e3,E7||$.mi===0&&!Y.mission?[]:i.goals.map(e=>a9(e,!1)));break;case`step`:T9=0,$.mi===Y.mission&&$.mi<y4.length&&(Y.at=$.step?{i:$.mi,s:$.step,n:$.mission.steps.length,t:Math.round($.t0),v:$.topSpeed,st:{...$.st}}:void 0,c7());break;case`mote`:Z.spark((i.n-1)%5+1),iS(10),t.emit(4.9,i.p,e.vel.clone().multiplyScalar(.7),7,3,.16,.9);break;case`stepDone`:Z.step(),iS(18),X.pop();break;case`style`:Z.spark(i.chain),X.style(i.name,i.p,i.chain),(i.name===`時速三百`||i.name===`低空拉起`)&&(Z.boom(),Q.shake=Math.max(Q.shake,.5)),i.name===`貼樹掠過`&&Z.rustle();break;case`lock`:Z.lock();break;case`lostLock`:Z.tick();break;case`slowmo`:Z.slowmo();break;case`hit`:Z.hit(),iS([30,20,60]),Q.shake=1,Q.punch=1,X.flash(`#ffffff66`,300),t.emit(0,i.p,i.v.clone().multiplyScalar(.5),i.k===`duck`?60:46,5,.075,3.4,i.k===`starling`?.35:i.k===`pigeon`?1:.75),i.gift?t.emit(1,i.p,i.v.clone().multiplyScalar(.7),4,1.2,.16,.5,.7):t.emit(1,i.p,i.v.clone().multiplyScalar(.3),5,1.5,.55,.7,.7),i.k===`duck`&&Z.quack(.12);break;case`miss`:Z.tuck();break;case`tooSlow`:Z.thud(.4),X.note(`up`,!0);break;case`alert`:Z.flap(.5),i.k===`duck`&&Z.quack(.16),i.k===`snipe`&&Z.scape();break;case`jink`:Z.flap(.9),i.k===`snipe`&&Z.scape(.1),($.lock||$.chasing)&&t.emit(0,i.p,i.v.clone().multiplyScalar(.3),3,2,.05,1.6);break;case`sheltered`:i.k===`duck`?(Z.splash(),t.emit(1,i.p,pS,10,3,.5,1)):i.k===`starling`?Z.murmur(.1):Z.rustle();break;case`landed`:wv(i.p.x,i.p.z)<0?Z.splash():Z.thud(.4),t.emit(wv(i.p.x,i.p.z)<0?1:2,i.p,pS,6,2,.5,1);break;case`grab`:Z.grab(),iS(25),Q.shake=Math.max(Q.shake,.4),t.emit(0,e.pos,e.vel.clone().multiplyScalar(.6),8,2,.05,2);break;case`dropped`:X.note(`prey`,!0);break;case`glimpse`:Q.brood&&(E7=1.8,Q.setNest(aS(),!1),Q.away=!0,Q.view=`nest`,Q.dim=1,u7.enabled=!1,u7.release(),X.show(!1),eS=.1),Q.cut();break;case`doves`:Z.flap(1),(i.near||i.dive)&&(Z.rustle(),t.emit(0,i.p,pS,i.dive?12:5,4,.06,2));break;case`herd`:Z.rustle();break;case`flush`:Z.flap(1),Z.rustle(),t.emit(0,$.runner.q.p,pS,6,3,.06,2);break;case`runnerTired`:Z.spark(3),X.note(`prey`);break;case`caught`:Z.hit(),iS([30,20,60]),Q.shake=1,Q.punch=.7,t.emit(0,e.pos,e.vel.clone().multiplyScalar(.6),34,4,.07,3);break;case`leaves`:Z.rustle(),iS(20),Q.shake=Math.max(Q.shake,.5);break;case`split`:Z.whoosh(.9),Z.murmur(.16),iS(30),Q.shake=Math.max(Q.shake,.7),Q.punch=.8;break;case`mateCall`:Z.kak(4,.07);break;case`driven`:Z.kak(5,.1),Z.flap(1);break;case`mateHas`:Z.grab(),Z.kak(3,.06);break;case`passDrop`:Z.flap(.8),X.note(`prey`);break;case`letGo`:Z.open(),iS(20);break;case`kidGo`:Z.beg(.12);break;case`kidCatch`:Z.grab(),Z.beg(.14),Z.spark(4),X.note(`family`);break;case`kidMiss`:$.cur.id===`watch`&&X.note(`prey`,!0);break;case`crows`:Z.caw(.3),setTimeout(()=>Z.caw(.26),420),X.note(`crow`,!0);break;case`peck`:Z.caw(.34),Z.thud(.4),iS(20),Q.shake=Math.max(Q.shake,.55),t.emit(0,e.pos,e.vel.clone().multiplyScalar(.7),5,2,.06,1.8,.7);break;case`eagleSteal`:Z.eagle(),X.note(`eagle`,!0);break;case`eagleDive`:Z.eagle(.2),Z.kak(4,.07),X.note(`nest`,!0);break;case`eagleHit`:Z.hit(),Z.eagle(.12),iS([40,20,80]),Q.shake=1.2,Q.punch=1,X.flash(`#fff6`),t.emit(0,$.eagle.p,$.eagle.v.clone().multiplyScalar(.5),30,5,.15,3.2,.35);break;case`eagleGrab`:Z.thud(1),Z.kak(3,.1),iS(90),Q.shake=1.2,X.flash(`#a0301860`,420),t.emit(0,e.pos,e.vel.clone().multiplyScalar(.5),16,3,.06,2.4);break;case`border`:X.note(`nest`);break;case`bump`:Z.thud(.8),iS(40),Q.shake=Math.max(Q.shake,.8),t.emit(2,e.pos,pS,8,3,.5,1);break;case`splash`:Z.splash(),iS(30),Q.shake=Math.max(Q.shake,.6),t.emit(1,e.pos,e.vel.clone().multiplyScalar(.2),14,3.5,.5,1.1);break;case`flap`:Z.flap(B(e.flapping+e.sprint*.4));break;case`takeoff`:Z.flap(1);break;case`nest`:{X.show(!1),u7.enabled=!1,u7.release(),c7(),E9=!1,Z.play(`home`);let e=aS();$.mission.food,S7(async()=>{Q.brood||(Q.hurry=!0,await Q.kin(),Q.hurry=!1),Q.feathers(t9()),Q.setNest(e,i.fed,i.kind),Q.view=`nest`}),i.fe.length&&setTimeout(()=>X.toast(i.fe[0].name,!1,2600),1200);break}case`crash`:/海/.test(i)?Z.splash():Z.thud(1),iS(90),Q.shake=1.2,t.emit(/海/.test(i)?1:2,e.pos,pS,16,4,.6,1.2),X.lead(null),Q.dimTo=1;break;case`recover`:Q.cut(),Q.dimTo=0,X.note(`up`);break;case`fail`:iS(160),Q.shake=1.3,x9();break;case`complete`:C9()}}var sS={steer:`steer`,find:`thermal`,climb:`up`,stoop:`tuck`,pull:`up`,home:`nest`,dive:`tuck`,pick:`prey`,chase:`sprint`,split:`tuck`,join:`mate`,pass:`mate`,lift:`up`,drop:`drop`,watch:`family`,eagle:`eagle`},cS=e=>$.mission.steps.map((t,n)=>sS[t.id]??(n===$.step&&e?e.kind:`flock`)),lS=``,uS=0,dS=0,fS=0,pS=new L,mS=new L,hS=0,gS=!1,_S=!1;function vS(e){let t=$.falcon;if($.phase!==`fly`){X.marker(null),X.lead(null),X.teach(null);return}let n=$.cur,r=$.marker,i=$.chasing;X.mode(i,n.act===`drop`&&!!$.held,$.mi===0&&!Y.mission&&$.step<3),X.objective(cS(r),$.step,n.text),X.bar(n.bar?n.bar($):null),X.lite($.mi||Y.mission?0:$.step<3?2:1),X.gauge(t.vel.length()*3.6,Math.max(t.pos.y-W(t.pos.x,t.pos.z),0),t.stamina,t.staminaMax,t.lift,t.tired>0,t.tuck>.35&&t.speed>24||t.speed>42);let a=$.prize,o=a?a.p:$.lock?$.lock.p:$.eagleLock?$.eagle.p:i?$.runner.q.p:null,s=o?o.distanceTo(t.pos):0,c=r??(o&&!i?{p:o,kind:$.eagleLock?`eagle`:`prey`}:null),l=a&&$.giftK<.87||o&&s>7&&(i?s<(_S?60:48):s<($.eagleLock?175:125)+(_S?35:0)&&(t.tuck>.3||n.id!==`seek`&&t.pos.y>o.y+(_S?12:20)))?Q.project(i||a?o:mS.copy(o).lerp($.lead,B(.7/Math.max(Math.min($.ttc,3),.7))**2),12):null;if(_S=!!l&&!l.off,X.lead(_S?{...l,k:a?1.15+(1-$.giftK)*1.3:i?B(s/22,1,2.6):B(1+$.ttc*.45,1,2.8),good:a?$.giftK>.3:i?$.runner.tired:mS.copy($.lead).sub(t.pos).normalize().dot(yS.copy(t.vel).normalize())>.985}:null),c&&!_S&&!a){let e=Q.project(c.p,58);X.marker({...e,kind:c.kind,dist:c.p.distanceTo(t.pos)})}else X.marker(null);!f7&&(m9-=e)<0&&(m9=1,p9.push(t.pos.x,t.pos.z),p9.length>240&&p9.splice(0,2)),f9.mini(g9(),$.t),$.t0>14&&$.mi!==0&&rS(16)&&X.hintMap();let u=$.mi+`:`+$.step,d=n.bar?-n.bar($)*600:c?c.p.distanceTo(t.pos):0;u!==lS||d<uS-25?(u!==lS&&(fS=0),lS=u,uS=d,dS=0):(dS+=e)>20&&fS<2&&(dS=0,fS++,X.toast(n.text,!1,3600)),X.side(`food`,$.mission.food?$.food:null),X.side(`danger`,$.mission.raid&&n.id===`eagle`?$.danger:null),T9+=e;let f=$.teach;X.teach(f&&T9>.6?f:null,$.nag>3.5),X.press($.pressing),X.nudge(!!c&&dS>5),t.stall>.5&&t.stamina>.1&&rS(2)&&X.note(`tuck`,!0),t.stamina<.3&&!t.carry&&!i&&rS(4)&&X.note(`thermal`,!0)}var yS=new L,bS=0,xS=0,SS=16,CS=0,wS=1;function TS(e){if(!f7&&E7>0&&$.phase===`fly`){if(oS(),X.cover||(E7-=e)>0)return;E7=0,Q.view=`chase`,Q.cut(),Q.dim=1,X.show(!0),u7.enabled=!0}else f7||(u7.update(e),h7?h7.drive($):Object.assign($.input,{x:u7.x,y:u7.y,tuck:u7.tuck,brake:u7.brake}),$.update(e),oS(),$.phase===`nest`&&!E9&&$.phaseT>($.missionComplete?4.6:4.2)&&(E9=!0,$.missionComplete?$.leaveNest():S7(()=>{$.leaveNest(),Q.view=`chase`,Q.cut(),X.show(!0),u7.enabled=!0,X.clearCaption()})))}function ES(e){if(requestAnimationFrame(ES),!p7||document.hidden||_7)return;let t=bS?e-bS:16.7;bS=e;let n=Math.min(t/1e3,.1);if(t<250&&function(e){SS+=(e-SS)*.05,!g7||f7||document.hidden||++CS<90||(xS=SS>27?xS+e:Math.max(0,xS-e*.5))>3e3&&Q.tier>0&&(CS=xS=0,Q.setTier(Q.tier-1))}(t),!f9.isOpen){for(let e=0;e<wS;e++)TS(n);vS(n),function(e){let t=$.falcon,n=Q.cam.position,r=Q.view,i=r===`chase`&&$.phase===`fly`;hS+=((wv(n.x,n.z)>0?Ev(n.x,n.z):0)-hS)*(1-Math.exp(-2*e));let a=B(1-(n.x+1150)/420),o=sv.snow?0:sv.storm;if(Z.frame({v:i?t.speed:r===`nest`?6:13,tuck:t.tuck,load:i?t.load:1,flap:t.flapping,seaAlt:n.y,coast:a,forest:sv.snow?0:hS*B(1-(n.y-W(n.x,n.z))/160),storm:o,lift:t.lift,slow:+($.slow>0),leaves:i?$.leaves:0,quiet:r===`nest`||f7},e),i&&(u7.tuck!==gS&&(u7.tuck?Z.tuck():t.speed>30&&(Z.open(),Q.shake=Math.max(Q.shake,.25)),gS=u7.tuck),Z.play($.mission.raid&&$.cur.id===`eagle`?`storm`:$.chasing?`chase`:$.lock||$.eagle.mode===`steal`||$.crows.mode===`mob`?`hunt`:o>.5?`storm`:sv.k===`dusk`||$.murmur.on?`dusk`:`soar`,2.2),$.murmur.on&&!f7)){nS-=e;let n=$.murmur.c.distanceTo(t.pos);nS<0&&n<190&&(nS=.5+Math.random()*.8,Z.murmur(.1*B(1.15-n/190)),n<70&&Z.whoosh(.18))}if(o>.5&&!f7&&(tS-=e)<0){tS=5+Math.random()*9;let e=Math.random();Q.flash=.5+e*.5,Z.thunder(.45+e*.55)}if(r===`nest`){eS-=e;let t=aS();eS<0&&(eS=.5+Math.random()*.9,t>0&&t<4?Z.beg(.09):Math.random()<.3&&Z.kak(2,.035))}}(n),Q.frame(f7?0:n,$,$.input),n9>0&&$.phase===`title`&&Q.home&&!m7&&(n9-=n)<=0&&function(){let e=JSON.stringify([Q.home,Y.fe,Y.prey,$.life.s]);try{if(localStorage.getItem(`falcon-sky-home-k`)===e)return}catch{return}let t=document.createElement(`canvas`),n=Q.r.domElement;t.width=896,t.height=Math.round(896*n.height/n.width),t.getContext(`2d`).drawImage(n,0,0,t.width,t.height),t.toBlob(t=>{if(!t||t.size>26e4)return;let n=new FileReader;n.onload=()=>{try{localStorage.setItem(`falcon-sky-home`,n.result),localStorage.setItem(`falcon-sky-home-k`,e)}catch{}},n.readAsDataURL(t)},`image/webp`,.74)}()}}document.addEventListener(`visibilitychange`,()=>{document.hidden?(c7(),p7&&d9(),Z.suspend()):(bS=0,Z.ctx&&Z.resume())}),addEventListener(`resize`,()=>p7&&Q.resize()),addEventListener(`pagehide`,c7),Q.r.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),p7=!1,c7(),u7.enabled=!1,Z.suspend(),setTimeout(()=>{X.show(!1),X.clearCaption(),X.result({ok:!1,title:`畫面中斷了`,btns:[{t:`重新載入`,main:!0,icon:`retry`,go:()=>location.reload()}]})},1500)}),Q.r.domElement.addEventListener(`webglcontextrestored`,()=>location.reload()),Object.assign(window,{__game:{get sim(){return $},at:(e,t)=>[W(e,t),Ev(e,t)],map:f9,openMap:_9,closeMap:y9,longest:g0,RIM:c5,stage:Q,audio:Z,ctl:u7,hud:X,save:Y,MISSIONS:y4,TIERS:s5,DAILY:101,FREE:100,start:u9,toTitle:r9,goDaily:o9,family:l9,planFor:d6,life:T4,grow:E4,YEAR:28,pause:d9,resume:b9,get ready(){return p7},date(e){v7=()=>new Date(e)},events(){oS()},stats:()=>{let e=Q.r.info.memory;return{calls:Q.stats.calls,tris:Q.stats.tris,geometries:e.geometries,textures:e.textures,trees:Q.forest.shown,tier:Q.tier,frameMs:+SS.toFixed(1),size:[Q.post.rt.width,Q.post.rt.height]}},async bot(e=!0){h7=e?new(await(s0(async()=>{let{Bot:e}=await import(`./bot-Bmn0RTt9.js`);return{Bot:e}},[],import.meta.url))).Bot:null},turbo(e){wS=e},set(e){Object.assign(Y,e),c7(),$.applyUpgrades()},reset(){localStorage.removeItem(S4),location.reload()},step(e,t=1/60,n){_7=!0;let r=0;for(;r<e&&(TS(t),$.phase===`fly`&&Q.view===`chase`&&Q.frame(t,$,$.input,e-r<.3),!n?.($));r+=t);return e>4&&X.clearCaption(),vS(t),Q.frame(t,$,$.input),r},frame(e=1/60){Q.frame(e,$,$.input)},manual(e){_7=e,bS=0}}}),async function(){try{y7(),X.prime(!0);let e=Y.quality>=0?Y.quality:d7?1:2;await Q.load(e,e=>X.progress(e)),$=new T3(Y);let t=l7?n3(Y).length:0;l7&&c7(),e9()&&(Q.hurry=!0,await Q.kin(),await Q.feathers(t9()),Q.hurry=!1),X.prime(!1),r9(),t&&setTimeout(()=>X.note(`quill`,!1,`+${t}`),1600),Q.frame(.016,$,$.input),X.progress(1),p7=!0,requestAnimationFrame(ES),window.__go?(X.go(),x7.then(()=>X.loaded(!0))):X.loaded(),setTimeout(()=>void _0(Z.prep(),()=>$.phase===`title`?6:2).then(()=>Q.more()),200),setTimeout(()=>{$.phase===`title`&&f9.mini({...g9(),you:{x:$.nest.x,z:$.nest.z,a:0}},-9)},1100),screen.orientation?.lock?.(`landscape`).catch(()=>{})}catch(e){console.error(e),X.progress(0,`這台裝置沒辦法開啟 3D 畫面，請更新瀏覽器或系統後再試一次`)}}();export{l0 as a,B as i,Ey as n,v1 as o,W as r,L as s,t2 as t};