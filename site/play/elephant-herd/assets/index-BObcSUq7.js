(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cc=1e3,al=1001,ol=1002,sl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,te=35840,F=35841,I=35842,ne=35843,L=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,at=2302,R=2303,ot=2400,st=2401,ct=2402,z=3200,lt=`srgb`,ut=`srgb-linear`,B=`linear`,dt=`srgb`,ft=7680,pt=35044,mt=35048,ht=2e3;function gt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var _t={};function vt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=yt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=yt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bt(...e){let t=e.join(` `);t in _t||(_t[t]=!0,V(...e))}var xt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},St=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ct=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+`-`+Ct[t&255]+Ct[t>>8&255]+`-`+Ct[t>>16&15|64]+Ct[t>>24&255]+`-`+Ct[n&63|128]+Ct[n>>8&255]+`-`+Ct[n>>16&255]+Ct[n>>24&255]+Ct[r&255]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]).toLowerCase()}function en(e,t,n){return Math.max(t,Math.min(n,e))}function tn(e,t,n){return(1-n)*e+n*t}function nn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function rn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var U=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return on.copy(this).projectOnVector(e),this.sub(on)}reflect(e){return this.sub(on.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},on=new W,sn=new an,G=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cn.makeScale(e,t)),this}rotate(e){return bt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cn.makeRotation(-e)),this}translate(e,t){return bt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cn=new G,ln=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),un=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dn=function(){let e={enabled:!0,workingColorSpace:ut,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?B:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return bt(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return bt(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ut]:{primaries:t,whitePoint:r,transfer:B,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=gt(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new W,xn=class e extends St{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=al,i=al,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=Et(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cc:e.x-=Math.floor(e.x);break;case al:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cc:e.y-=Math.floor(e.y);break;case al:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends St{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=new xn({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sl,this.minFilter=sl,this.wrapR=al,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},En=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sl,this.minFilter=sl,this.wrapR=al,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new W,nr=new er,rr=new W(0,0,0),ir=new W(1,1,1),ar=new W,or=new W,sr=new W,cr=new er,lr=new an,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-en(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(en(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new W,mr=new an,hr=new er,gr=new W,_r=new W,vr=new W,yr=new an,br=new W(1,0,0),xr=new W(0,1,0),Sr=new W(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},ei=class e extends St{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ur,r=new an,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new er},normalMatrix:{value:new G}}),this.matrix=new er,this.matrixWorld=new er,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ei.DEFAULT_UP=new W(0,1,0),ei.DEFAULT_MATRIX_AUTO_UPDATE=!0,ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends ei{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ni={type:`move`},ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ni)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ii={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ci=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,dn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=si(i,r,e+1/3),this.g=si(i,r,e),this.b=si(i,r,e-1/3)}return dn.colorSpaceToWorking(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=ii[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return dn.workingToColorSpace(li.copy(this),e),Math.round(en(li.r*255,0,255))*65536+Math.round(en(li.g*255,0,255))*256+Math.round(en(li.b*255,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(li.copy(this),t);let n=li.r,r=li.g,i=li.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=lt){dn.workingToColorSpace(li.copy(this),e);let t=li.r,n=li.g,r=li.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(oi);let n=tn(ai.h,oi.h,t),r=tn(ai.s,oi.s,t),i=tn(ai.l,oi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new ci;ci.NAMES=ii;var ui=class extends ei{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new W,fi=new W,pi=new W,mi=new W,hi=new W,gi=new W,_i=new W,vi=new W,yi=new W,bi=new W,xi=new Sn,Si=new Sn,Ci=new Sn,wi=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){di.subVectors(r,t),fi.subVectors(n,t),pi.subVectors(e,t);let a=di.dot(di),o=di.dot(fi),s=di.dot(pi),c=fi.dot(fi),l=fi.dot(pi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mi)!==null&&mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mi.x),s.addScaledVector(a,mi.y),s.addScaledVector(o,mi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xi.setScalar(0),Si.setScalar(0),Ci.setScalar(0),xi.fromBufferAttribute(e,t),Si.fromBufferAttribute(e,n),Ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xi,i.x),a.addScaledVector(Si,i.y),a.addScaledVector(Ci,i.z),a}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),fi.subVectors(e,t),di.cross(fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),di.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hi.subVectors(r,n),gi.subVectors(i,n),vi.subVectors(e,n);let s=hi.dot(vi),c=gi.dot(vi);if(s<=0&&c<=0)return t.copy(n);yi.subVectors(e,r);let l=hi.dot(yi),u=gi.dot(yi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(hi,a);bi.subVectors(e,i);let f=hi.dot(bi),p=gi.dot(bi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _i.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_i,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hi,a).addScaledVector(gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ea):ea.fromBufferAttribute(r,t),ea.applyMatrix4(e.matrixWorld),this.expandByPoint(ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ea),ea.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),la.subVectors(this.max,ca),na.subVectors(e.a,ca),ra.subVectors(e.b,ca),ia.subVectors(e.c,ca),aa.subVectors(ra,na),oa.subVectors(ia,ra),sa.subVectors(na,ia);let t=[0,-aa.z,aa.y,0,-oa.z,oa.y,0,-sa.z,sa.y,aa.z,0,-aa.x,oa.z,0,-oa.x,sa.z,0,-sa.x,-aa.y,aa.x,0,-oa.y,oa.x,0,-sa.y,sa.x,0];return!fa(t,na,ra,ia,la)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,na,ra,ia,la))?!1:(ua.crossVectors(aa,oa),t=[ua.x,ua.y,ua.z],fa(t,na,ra,ia,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new W,new W,new W,new W,new W,new W,new W,new W],ea=new W,ta=new Ti,na=new W,ra=new W,ia=new W,aa=new W,oa=new W,sa=new W,ca=new W,la=new W,ua=new W,da=new W;function fa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){da.fromArray(e,a);let o=i.x*Math.abs(da.x)+i.y*Math.abs(da.y)+i.z*Math.abs(da.z),s=t.dot(da),c=n.dot(da),l=r.dot(da);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pa=new W,ma=new U,ha=0,ga=class extends St{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ha++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pt,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix4(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyNormalMatrix(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.transformDirection(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},_a=class extends ga{constructor(e,t,n){super(new Uint16Array(e),t,n)}},va=class extends ga{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends ga{constructor(e,t,n){super(new Float32Array(e),t,n)}},ya=new Ti,ba=new W,xa=new W,Sa=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ya.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ba,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(xa)),this.expandByPoint(ba.copy(e.center).sub(xa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ca=0,wa=new er,Ta=new ei,Ea=new W,eo=new Ti,to=new Ti,no=new W,ro=class e extends St{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?va:_a)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wa.makeRotationFromQuaternion(e),this.applyMatrix4(wa),this}rotateX(e){return wa.makeRotationX(e),this.applyMatrix4(wa),this}rotateY(e){return wa.makeRotationY(e),this.applyMatrix4(wa),this}rotateZ(e){return wa.makeRotationZ(e),this.applyMatrix4(wa),this}translate(e,t,n){return wa.makeTranslation(e,t,n),this.applyMatrix4(wa),this}scale(e,t,n){return wa.makeScale(e,t,n),this.applyMatrix4(wa),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];eo.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,eo.min),this.boundingBox.expandByPoint(no),no.addVectors(this.boundingBox.max,eo.max),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(eo.min),this.boundingBox.expandByPoint(eo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(eo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];to.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(eo.min,to.min),eo.expandByPoint(no),no.addVectors(eo.max,to.max),eo.expandByPoint(no)):(eo.expandByPoint(to.min),eo.expandByPoint(to.max))}eo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)no.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(no));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)no.fromBufferAttribute(a,t),o&&(Ea.fromBufferAttribute(e,t),no.add(Ea)),r=Math.max(r,n.distanceToSquared(no))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ga(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let c=new W,l=new W,u=new W,d=new U,f=new U,p=new U,m=new W,h=new W;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new W,y=new W,b=new W,x=new W;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ga(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)no.fromBufferAttribute(e,t),no.normalize(),e.setXYZ(t,no.x,no.y,no.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ga(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=pt,this.updateRanges=[],this.version=0,this.uuid=Et()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},ao=new W,oo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix4(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyNormalMatrix(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.transformDirection(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),i=rn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){vt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ga(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},so=new W,co=new W,lo=new G,uo=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=so.subVectors(n,t).cross(co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(so),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lo.getNormalMatrix(e),r=this.coplanarPoint(so).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fo=0,po=class extends St{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ft,this.stencilZFail=ft,this.stencilZPass=ft,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ci().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new uo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},mo=new W,ho=new W,go=new W,_o=new W,vo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mo.copy(this.origin).addScaledVector(this.direction,t),mo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ho.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(ho);let i=e.distanceTo(t)*.5,a=-this.direction.dot(go),o=_o.dot(this.direction),s=-_o.dot(go),c=_o.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ho).addScaledVector(go,d),f}intersectSphere(e,t){if(e.radius<0)return null;mo.subVectors(e.center,this.origin);let n=mo.dot(this.direction),r=mo.dot(mo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,I=E-ee*D,ne=O-P*A,L=k-ee*A,re=j-P*N,ie=M-ee*N,ae=re*L-ie*ne,oe=F*ie-I*re,se=ne*I-L*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yo=class extends po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ci(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bo=new er,xo=new vo,So=new Sa,Co=new W,wo=new W,To=new W,Eo=new W,es=new W,ts=new W,ns=new W,rs=new W,is=class extends ei{constructor(e=new ro,t=new yo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ts.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(es.fromBufferAttribute(s,e),a?ts.addScaledVector(es,r):ts.addScaledVector(es.sub(t),r))}t.add(ts)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(i),xo.copy(e.ray).recast(e.near),So.containsPoint(xo.origin)===!1&&(xo.intersectSphere(So,Co)===null||xo.origin.distanceToSquared(Co)>(e.far-e.near)**2)||(bo.copy(i).invert(),xo.copy(e.ray).applyMatrix4(bo),(n.boundingBox===null||xo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=as(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=as(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=as(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=as(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function as(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,wo),e.getVertexPosition(c,To),e.getVertexPosition(l,Eo);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rs.copy(s),rs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rs);return c<n.near||c>n.far?null:{distance:c,point:rs.clone(),object:e}}(e,t,n,r,wo,To,Eo,ns);if(u){let e=new W;wi.getBarycoord(ns,wo,To,Eo,e),i&&(u.uv=wi.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=wi.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=wi.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};wi.getNormal(wo,To,Eo,t.normal),u.face=t,u.barycoord=e}return u}var os=class extends xn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=sl,l=sl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ss=class extends ga{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new er,ls=new er,us=[],ds=new Ti,fs=new er,ps=new is,ms=new Sa,hs=class extends is{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),ds.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(ds)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),ms.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),e.ray.intersectsSphere(ms)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cs),ls.multiplyMatrices(n,cs),ps.matrixWorld=ls,ps.raycast(e,us);for(let e=0,n=us.length;e<n;e++){let n=us[e];n.instanceId=i,n.object=this,t.push(n)}us.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new Sa,_s=new U(.5,.5),vs=new W,ys=class{constructor(e=new uo,t=new uo,n=new uo,r=new uo,i=new uo,a=new uo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ht,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476+_s.distanceTo(e.center),gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vs.x=r.normal.x>0?e.max.x:e.min.x,vs.y=r.normal.y>0?e.max.y:e.min.y,vs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bs=class extends xn{constructor(e,t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},xs=class extends bs{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=al,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ss=class extends bs{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Cs=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends xn{constructor(e,t,n=m,r,i,a,o=sl,s=sl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ts=class extends ws{constructor(e,t=m,n=301,r,i,a=sl,o=sl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Es=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ec=class e extends ro{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tc=class e extends ro{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nc=class e extends ro{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rc=class e extends ro{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ic=class e extends rc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ac=class e extends ro{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},oc=class e extends ro{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function sc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lc(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function e(e){let t={};for(let n=0;n<e.length;n++){let r=sc(e[n]);for(let e in r)t[e]=r[e]}return t}function lc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}var dc={clone:sc,merge:e},fc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mc=class extends po{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fc,this.fragmentShader=pc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ci().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hc=class extends mc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gc=class extends po{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ci(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_c=class extends po{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new ci(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vc=class extends po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cc=class extends Sc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wc=class extends Sc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Tc=class extends Sc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends Sc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nl(n,t,g,y,r);i[p]=el(x,o,_,b,m)}return i}};function el(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=el(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xc(e.settings)&&(n.settings={inTangents:bc(e.settings.inTangents,Array),outTangents:bc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case R:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return R}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xc(this.settings)&&(il(this.settings.inTangents,e),il(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function il(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rl.prototype.ValueTypeName=``,rl.prototype.TimeBufferType=Float32Array,rl.prototype.ValueBufferType=Float32Array,rl.prototype.DefaultInterpolation=it;var t=class extends rl{constructor(e,t,n){super(e,t,n)}};t.prototype.ValueTypeName=`bool`,t.prototype.ValueBufferType=Array,t.prototype.DefaultInterpolation=rt,t.prototype.InterpolantFactoryMethodLinear=void 0,t.prototype.InterpolantFactoryMethodSmooth=void 0;var n=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}};n.prototype.ValueTypeName=`color`;var r=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`number`;var cl=class extends Sc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)an.slerpFlat(i,0,a,c-o,a,c,s);return i}},ll=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};ll.prototype.ValueTypeName=`quaternion`,ll.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends rl{constructor(e,t,n){super(e,t,n)}};ul.prototype.ValueTypeName=`string`,ul.prototype.ValueBufferType=Array,ul.prototype.DefaultInterpolation=rt,ul.prototype.InterpolantFactoryMethodLinear=void 0,ul.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}};dl.prototype.ValueTypeName=`vector`;var fl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(pl(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!pl(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function pl(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ml=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hl=class{constructor(e){this.manager=e===void 0?ml:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var gl={},_l=class extends Error{constructor(e,t){super(e),this.response=t}},vl=class extends hl{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=fl.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(gl[e]!==void 0){gl[e].push({onLoad:t,onProgress:n,onError:r});return}gl[e]=[],gl[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=gl[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new _l(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{fl.add(`file:${e}`,t);let n=gl[e];delete gl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=gl[e];if(n===void 0)throw this.manager.itemError(e),t;delete gl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yl=class extends ei{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ci(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bl=new er,xl=new W,Sl=new W,Cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xl.setFromMatrixPosition(e.matrixWorld),t.position.copy(xl),Sl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bl,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new W,Tl=new an,El=new W,eu=class extends ei{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new er,this.projectionMatrix=new er,this.projectionMatrixInverse=new er,this.coordinateSystem=ht,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tu=new W,nu=new U,ru=new U,iu=class extends eu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tu.x,tu.y).multiplyScalar(-e/tu.z),tu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tu.x,tu.y).multiplyScalar(-e/tu.z)}getViewSize(e,t){return this.getViewBounds(e,nu,ru),t.subVectors(ru,nu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},au=class extends eu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends Cl{constructor(){super(new au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},su=class extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cu=class extends ro{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},lu=-90,uu=1,du=class extends ei{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new iu(lu,uu,e,t);r.layers=this.layers,this.add(r);let i=new iu(lu,uu,e,t);i.layers=this.layers,this.add(i);let a=new iu(lu,uu,e,t);a.layers=this.layers,this.add(a);let o=new iu(lu,uu,e,t);o.layers=this.layers,this.add(o);let s=new iu(lu,uu,e,t);s.layers=this.layers,this.add(s);let c=new iu(lu,uu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fu=class extends iu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},pu=RegExp(`[\\[\\]\\.:\\/]`,`g`),mu=`[^\\[\\]\\.:\\/]`,hu=`((?:WC+[\\/:])*)`.replace(`WC`,mu),gu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mu),_u=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mu),vu=RegExp(`^`+hu+`([^\\[\\]:\\/]+)?`+gu+_u+`$`),yu=[`material`,`materials`,`bones`,`map`],bu=class{constructor(e,t,n){let r=n||xu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pu,``)}static parseTrackName(e){let t=vu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xu.Composite=bu,xu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xu.prototype.GetterByBindingType=[xu.prototype._getValue_direct,xu.prototype._getValue_array,xu.prototype._getValue_arrayElement,xu.prototype._getValue_toArray],xu.prototype.SetterByBindingTypeAndVersioning=[[xu.prototype._setValue_direct,xu.prototype._setValue_direct_setNeedsUpdate,xu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xu.prototype._setValue_array,xu.prototype._setValue_array_setNeedsUpdate,xu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xu.prototype._setValue_arrayElement,xu.prototype._setValue_arrayElement_setNeedsUpdate,xu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xu.prototype._setValue_fromArray,xu.prototype._setValue_fromArray_setNeedsUpdate,xu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Su=class extends io{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Cu=new er,wu=class{constructor(e,t,n=0,r=1/0){this.ray=new vo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Cu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(e,t=!0,n=[]){return Eu(e,this,n,t),n.sort(Tu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Eu(e[r],this,n,t);return n.sort(Tu),n}};function Tu(e,t){return e.distance-t.distance}function Eu(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Eu(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var ed=new U,td=class{constructor(e=new U(1/0,1/0),t=new U(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ed.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ed).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function nd(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case te:case I:return Math.max(e,8)*Math.max(t,8)/2;case L:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function rd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function id(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ci(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},ad={basic:{uniforms:e([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:e([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new ci(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:e([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new ci(0)},specular:{value:new ci(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:e([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:e([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new ci(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:e([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:e([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:e([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:e([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:e([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:e([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:e([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:e([J.lights,J.fog,{color:{value:new ci(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ad.physical={uniforms:e([ad.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new ci(0)},specularColor:{value:new ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var od={r:0,b:0,g:0},sd=new er,cd=new G;cd.set(-1,0,0,0,1,0,0,0,1);function ld(e,t,n,r,i,a){let o=new ci(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(od,uc(e)),n.buffers.color.setClear(od.r,od.g,od.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new is(new ec(1,1,1),new mc({name:`BackgroundCubeMaterial`,uniforms:sc(ad.backgroundCube.uniforms),vertexShader:ad.backgroundCube.vertexShader,fragmentShader:ad.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cd),l.material.toneMapped=dn.getTransfer(i.colorSpace)!==dt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new is(new ac(2,2),new mc({name:`BackgroundMaterial`,uniforms:sc(ad.background.uniforms),vertexShader:ad.background.vertexShader,fragmentShader:ad.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dn.getTransfer(i.colorSpace)!==dt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ud(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function dd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new uo,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var md=4,hd=6,gd=20,_d=256,vd=new au,yd=new ci,bd=null,xd=0,Sd=0,Cd=!1,wd=new W,Td=new W,Ed=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wd}=i;bd=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bd,xd,Sd),this._renderer.xr.enabled=Cd,e.scissorTest=!1,tf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bd=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:ut,depthBuffer:!1},r=ef(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-md+1+hd;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Td.set(1,r,n):e===1?Td.set(-n,1,-r):e===2?Td.set(-n,r,1):e===3?Td.set(-1,r,-n):e===4?Td.set(-n,-1,r):Td.set(n,r,-1),Td.toArray(l,(e*6+t)*3)}}let u=new ro;u.setAttribute(`position`,new ga(c,3)),u.setAttribute(`outputDirection`,new ga(l,3)),n.push(new is(u,null)),r>md&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new mc({name:`SphericalGaussianBlur`,defines:{SAMPLES:gd,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:af(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new mc({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:_d,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:af(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new is(new ro,e);this._renderer.compile(t,vd)}_sceneToCubeUV(e,t,n,r,i){let a=new iu(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(yd),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new is(new ec,new yo({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(yd),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;tf(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;tf(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,vd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-md?n-d+md:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,tf(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,vd),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,tf(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,vd)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];tf(t,3*l*(r>this._lodMax-md?r-this._lodMax+md:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,vd)}};function ef(e,t,n){let r=new wn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function tf(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function nf(){return new mc({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function rf(){return new mc({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function af(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var of=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ec(5,5,5),i=new mc({name:`CubemapFromEquirect`,uniforms:sc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new is(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new du(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function sf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Ed(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Ed(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new of(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function cf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lf(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?va:_a)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function uf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function df(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function ff(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function pf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var mf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hf(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new ro;l.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let u=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new is(l,u),f=new au(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},dn.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=mf[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var gf=new xn,_f=new ws(1,1),vf=new Tn,yf=new En,bf=new Cs,xf=[],Sf=[],Cf=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function Ef(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xf[i];if(a===void 0&&(a=new Float32Array(i),xf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ep(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function np(e,t){let n=Sf[t];n===void 0&&(n=new Int32Array(t),Sf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ip(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ep(n,t))return;e.uniform2fv(this.addr,t),tp(n,t)}}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ep(n,t))return;e.uniform3fv(this.addr,t),tp(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ep(n,t))return;e.uniform4fv(this.addr,t),tp(n,t)}}function sp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ep(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tp(n,t)}else{if(ep(n,r))return;Tf.set(r),e.uniformMatrix2fv(this.addr,!1,Tf),tp(n,r)}}function cp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ep(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tp(n,t)}else{if(ep(n,r))return;wf.set(r),e.uniformMatrix3fv(this.addr,!1,wf),tp(n,r)}}function lp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ep(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tp(n,t)}else{if(ep(n,r))return;Cf.set(r),e.uniformMatrix4fv(this.addr,!1,Cf),tp(n,r)}}function up(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ep(n,t))return;e.uniform2iv(this.addr,t),tp(n,t)}}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ep(n,t))return;e.uniform3iv(this.addr,t),tp(n,t)}}function pp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ep(n,t))return;e.uniform4iv(this.addr,t),tp(n,t)}}function mp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ep(n,t))return;e.uniform2uiv(this.addr,t),tp(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ep(n,t))return;e.uniform3uiv(this.addr,t),tp(n,t)}}function _p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ep(n,t))return;e.uniform4uiv(this.addr,t),tp(n,t)}}function vp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(_f.compareFunction=n.isReversedDepthBuffer()?518:515,a=_f):a=gf,n.setTexture2D(t||a,i)}function yp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yf,i)}function bp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||bf,i)}function xp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vf,i)}function Sp(e,t){e.uniform1fv(this.addr,t)}function Cp(e,t){let n=Ef(t,this.size,2);e.uniform2fv(this.addr,n)}function wp(e,t){let n=Ef(t,this.size,3);e.uniform3fv(this.addr,n)}function Tp(e,t){let n=Ef(t,this.size,4);e.uniform4fv(this.addr,n)}function Ep(e,t){let n=Ef(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function em(e,t){let n=Ef(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function tm(e,t){let n=Ef(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nm(e,t){e.uniform1iv(this.addr,t)}function rm(e,t){e.uniform2iv(this.addr,t)}function im(e,t){e.uniform3iv(this.addr,t)}function am(e,t){e.uniform4iv(this.addr,t)}function om(e,t){e.uniform1uiv(this.addr,t)}function sm(e,t){e.uniform2uiv(this.addr,t)}function cm(e,t){e.uniform3uiv(this.addr,t)}function lm(e,t){e.uniform4uiv(this.addr,t)}function um(e,t,n){let r=this.cache,i=t.length,a=np(n,i),o;ep(r,a)||(e.uniform1iv(this.addr,a),tp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_f:gf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dm(e,t,n){let r=this.cache,i=t.length,a=np(n,i);ep(r,a)||(e.uniform1iv(this.addr,a),tp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yf,a[e])}function fm(e,t,n){let r=this.cache,i=t.length,a=np(n,i);ep(r,a)||(e.uniform1iv(this.addr,a),tp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||bf,a[e])}function pm(e,t,n){let r=this.cache,i=t.length,a=np(n,i);ep(r,a)||(e.uniform1iv(this.addr,a),tp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vf,a[e])}var mm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rp;case 35664:return ip;case 35665:return ap;case 35666:return op;case 35674:return sp;case 35675:return cp;case 35676:return lp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return hp;case 36295:return gp;case 36296:return _p;case 35678:case 36198:case 36298:case 36306:case 35682:return vp;case 35679:case 36299:case 36307:return yp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return xp}}(t.type)}},hm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Sp;case 35664:return Cp;case 35665:return wp;case 35666:return Tp;case 35674:return Ep;case 35675:return em;case 35676:return tm;case 5124:case 35670:return nm;case 35667:case 35671:return rm;case 35668:case 35672:return im;case 35669:case 35673:return am;case 5125:return om;case 36294:return sm;case 36295:return cm;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}(t.type)}},gm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_m=/(\w+)(\])?(\[|\.)?/g;function vm(e,t){e.seq.push(t),e.map[t.id]=t}function ym(e,t,n){let r=e.name,i=r.length;for(_m.lastIndex=0;;){let a=_m.exec(r),o=_m.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vm(n,l===void 0?new mm(s,e,t):new hm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gm(s),vm(n,e)),n=e}}}var bm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ym(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sm=37297,Cm=0,wm=new G;function Tm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Em={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},eh=new W;function th(e){return e!==``}function nh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ih=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(e){return e.replace(ih,sh)}var oh=new Map;function sh(e,t){let n=q[t];if(n===void 0){let e=oh.get(t);if(e!==void 0)n=q[e],V(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return ah(n)}var ch=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(e){return e.replace(ch,uh)}function uh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dh(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var fh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ph={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},mh={302:`ENVMAP_MODE_REFRACTION`},hh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:ph[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:mh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hh[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(th).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(th).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(th).join(`
`)).length>0&&(_+=`
`)):(g=[dh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(th).join(`
`),_=[dh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Em[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){dn._getMatrix(wm,dn.workingColorSpace,e);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(e)){case B:return[t,`LinearTransferOETF`];case dt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dn.getLuminanceCoefficients(eh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eh.x.toFixed(4)}, ${eh.y.toFixed(4)}, ${eh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(th).join(`
`)),o=ah(o),o=nh(o,n),o=rh(o,n),s=ah(s),s=nh(s,n),s=rh(s,n),o=lh(o),s=lh(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=xm(i,i.VERTEX_SHADER,y),S=xm(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Tm(i,x,`vertex`),n=Tm(i,S,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new bm(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Sm)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cm++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var _h=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}},yh=class{constructor(e){this.id=_h++,this.code=e,this.usedTimes=0}};function bh(e,t,n,r,i,a){let o=new dr,s=new vh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=ad[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=h.isInstancedMesh===!0,ee=h.isBatchedMesh===!0,te=!!i.map,F=!!i.matcap,I=!!S,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=he&&!!i.transmissionMap,tt=he&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,R=!!i.extensions,ot=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ee,batchingColor:ee&&h._colorsTexture!==null,instancing:P,instancingColor:P&&h.instanceColor!==null,instancingMorph:P&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:dn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:F,envMap:I,envMapMode:I&&S.mapping,envMapCubeUVHeight:C,aoMap:ne,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:te&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:L&&m(i.lightMap.channel),bumpMapUv:re&&m(i.bumpMap.channel),normalMapUv:ie&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:oe&&m(i.emissiveMap.channel),metalnessMapUv:se&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:et&&m(i.transmissionMap.channel),thicknessMapUv:tt&&m(i.thicknessMap.channel),alphaMapUv:rt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ie||le),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(te||rt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&dn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&dn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=ad[t];n=dc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function xh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Sh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ch(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Sh),r.length>1&&r.sort(t||Ch),i.length>1&&i.sort(t||Ch)}}}function Th(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wh,e.set(t,[i])):n>=r.length?(i=new wh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Eh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new ci};break;case`SpotLight`:n={position:new W,direction:new W,color:new ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new ci,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new ci,groundColor:new ci};break;case`RectAreaLight`:n={color:new ci,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var eg=0;function tg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ng(e){let t=new Eh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new er,o=new er;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(tg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=eg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function rg(e){let t=new ng(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function ig(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rg(e),t.set(n,[a])):r>=i.length?(a=new rg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`,sg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],cg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],lg=new er,ug=new W,dg=new W;function fg(e,t,n){let r=new ys,i=new U,a=new U,s=new Sn,c=new vc,l=new yc,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new mc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:ag,fragmentShader:og}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ro;v.setAttribute(`position`,new ga(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new is(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){V(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new wn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ws(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=sl,f.map.depthTexture.magFilter=sl}else u.isPointLight?(f.map=new of(i.x),f.map.depthTexture=new Ts(i.x,m)):(f.map=new wn(i.x,i.y),f.map.depthTexture=new ws(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=sl,f.map.depthTexture.magFilter=sl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ug.setFromMatrixPosition(u.matrixWorld),e.position.copy(ug),dg.copy(e.position),dg.add(sg[t]),e.up.copy(cg[t]),e.lookAt(dg),e.updateMatrixWorld(),n.makeTranslation(-ug.x,-ug.y,-ug.z),lg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(lg,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=C(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)w(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pg(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new Sn().fromArray(ee),I=new Sn().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function mg(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new U,h=new WeakMap,g=new Set,_,v=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):gt(`canvas`)}function x(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=b(n,a));let o=t?b(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?B:dn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(t),t.isVideoTexture&&h.delete(t),t.isHTMLTexture&&g.delete(t)}function A(t){let n=t.target;n.removeEventListener(`dispose`,A),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{L(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let P={[cc]:e.REPEAT,[al]:e.CLAMP_TO_EDGE,[ol]:e.MIRRORED_REPEAT},ee={[sl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,P[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,l.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function I(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ne(e,t,n){return Math.floor(Math.floor(e/n)/t)}function L(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=I(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=x(i.image,!1,l.maxTextureSize);t=de(i,t);let r=u.convert(i.format,i.colorSpace),f=u.convert(i.type),p=T(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);F(o,i);let m,h=i.mipmaps,_=i.isVideoTexture!==!0,v=d.__version===void 0||s===!0,y=c.dataReady,b=O(i,t);if(i.isDepthTexture)p=D(i.format===E,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ne(n.start,r.width,4),c=ne(t.start,r.width,4);n.start<=i+1&&a===c&&ne(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(_){if(y){if(i.layerUpdates.size>0){let t=nd(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=nd(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),g.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&v){let t=fe(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(_){if(v){let r=fe(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);S(i)&&C(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function re(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=T(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,le(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=T(a.internalFormat,o,s,a.normalized,a.colorSpace);ue(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);if(s.__renderTarget=i,s.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),o){if(s.__webglInit===void 0&&(s.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,k)),s.__webglTexture===void 0){s.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),F(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=u.convert(i.depthTexture.format),r=u.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else N(i.depthTexture,0);let c=s.__webglTexture,l=le(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,c,0);else if(i.depthTexture.format===1027)ue(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ae(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ae(i.__webglFramebuffer[0],t,0):ae(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ie(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ie(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let se=[],ce=[];function le(e){return Math.min(l.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=I(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=de(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=T(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,w=s.dataReady,E=O(i,h),D;if(F(e.TEXTURE_CUBE_MAP,i),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&E++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(i)&&C(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&re(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&oe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ue(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)re(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else re(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)&&C(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),F(l,o),re(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),S(o)&&C(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),F(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)re(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else re(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)&&C(r),n.unbindTexture()}t.depthBuffer&&oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(se.length=0,ce.length=0,se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(se.push(c),ce.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ue,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function hg(e,t){return{convert:function(n,r=``){let i,a=dn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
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

}`,vg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Es(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mc({vertexShader:gg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new is(new ac(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yg=class extends St{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new vg,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new U,k=null,A=null,j=new iu;j.viewport=new Sn;let M=new iu;M.viewport=new Sn;let N=[j,M],P=new fu,ee=null,te=null;function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ws(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let L=new W,re=new W;function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);a.length===2?function(e,t,n){L.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=L.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(P,j,M):P.projectionMatrix.copy(j.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new rd;oe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new iu,o.layers.enable(n),o.viewport=new Sn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Es,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},bg=new er,xg=new G;xg.set(-1,0,0,0,1,0,0,0,1);function Sg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Cg(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return H(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tg=null,Eg=class{constructor(e={}){let{canvas:t=function(){let e=gt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M=new W,N=null,P=null,ee=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,ie=null,ae=null;this._outputColorSpace=lt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new Sn,fe=new Sn,pe=null,me=new ci(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Sn(0,0,ge,_e),Se=new Sn(0,0,ge,_e),Ce=!1,we=new ys,Te=!1,Ee=!1,et=new er,tt=new W,nt=new Sn,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return ce===null?ve:1}let R=n;function ot(e,n){return t.getContext(e,n)}let st,ct,z,ut,B,dt,ft,pt,mt,_t,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,U;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,G,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),R===null){let t=`webgl2`;if((R=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),H(`WebGLRenderer: `+e.message),e}function an(){st=new cf(R),st.init(),nn=new hg(R,st),ct=new fd(R,st,e,nn),z=new pg(R,st),ct.reversedDepthBuffer&&b&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),ut=new df(R),B=new xh,dt=new mg(R,st,z,B,ct,nn,ut),ft=new sf(I),pt=new id(R),rn=new ud(R,pt),mt=new lf(R,pt,ut,rn),_t=new pf(R,mt,pt,rn,ut),Et=new ff(R,ct,dt),Ct=new pd(B),yt=new bh(I,ft,st,ct,rn,Ct),bt=new Sg(I,B),xt=new Th,St=new ig(st),Tt=new ld(I,ft,z,_t,S,u),wt=new fg(I,_t,ct),U=new Cg(R,ut,ct,z),en=new dd(R,st,ut),tn=new uf(R,st,ut),ut.programs=yt.programs,I.capabilities=ct,I.extensions=st,I.properties=B,I.renderLists=xt,I.shadowMap=wt,I.state=z,I.info=ut}C!==1009&&(F=new hf(C,t.width,t.height,s,r,i));let on=new yg(I,R);function sn(e){e.preventDefault(),vt(`WebGLRenderer: Context Lost.`),ne=!0}function G(){vt(`WebGLRenderer: Context Restored.`),ne=!1;let e=ut.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;an(),ut.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function cn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),B.remove(e)}(t)}function un(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Te===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=on,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){on.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(de.copy(xe).multiplyScalar(ve).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(fe.copy(Se).multiplyScalar(ve).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),Tt.dispose(),xt.dispose(),St.dispose(),B.dispose(),ft.dispose(),_t.dispose(),rn.dispose(),U.dispose(),yt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,pn),on.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),dt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:dn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ft.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=P.state.lights;if(Te===!0&&(Ee===!0||e!==ue)){let t=e===ue&&r.id===le;Ct.setState(r,e,t)}let S=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version?S=!0:b.outputColorSpace===c?i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.toneMapping===_&&b.morphTargetsCount===y?!!b.lightProbeGrid!=P.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,b.__version=r.version);let C=b.currentProgram;S===!0&&(C=xn(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,C,b));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=b.uniforms;if(z.useProgram(C.program)&&(E=T=w=!0),r.id!==le&&(le=r.id,T=!0),b.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];M.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(M))return n}return null}(P.state.lightProbeGridArray,i);b.lightProbeGrid!==e&&(b.lightProbeGrid=e,T=!0)}if(w||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(R,`projectionMatrix`,e.projectionMatrix),D.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(R,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&D.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,E=T=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&D.setValue(R,`sunShadowMap`,x.state.sunShadowMap,dt),x.state.directionalShadowMap.length>0&&D.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,dt),x.state.spotShadowMap.length>0&&D.setValue(R,`spotShadowMap`,x.state.spotShadowMap,dt),x.state.pointShadowMap.length>0&&D.setValue(R,`pointShadowMap`,x.state.pointShadowMap,dt)),i.isSkinnedMesh){D.setOptional(R,i,`bindMatrix`),D.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(R,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(D.setOptional(R,i,`batchingTexture`),D.setValue(R,`batchingTexture`,i._matricesTexture,dt),D.setOptional(R,i,`batchingIdTexture`),D.setValue(R,`batchingIdTexture`,i._indirectTexture,dt),D.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(R,`batchingColorTexture`,i._colorsTexture,dt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Et.update(i,n,C),(T||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(Tg===null&&(Tg=new os(wg,16,16,k,g),Tg.name=`DFG_LUT`,Tg.minFilter=o,Tg.magFilter=o,Tg.wrapS=al,Tg.wrapT=al,Tg.generateMipmaps=!1,Tg.needsUpdate=!0),Tg)),T){if(D.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,E),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,ve,_e,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.lightProbeGrid){let e=b.lightProbeGrid;O.probesSH.value=e.texture,O.probesMin.value.copy(e.boundingBox.min),O.probesMax.value.copy(e.boundingBox.max),O.probesResolution.value.copy(e.resolution)}bm.upload(R,Cn(b),O,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bm.upload(R,Cn(b),O,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(R,`center`,i.center),D.setValue(R,`modelViewMatrix`,i.modelViewMatrix),D.setValue(R,`normalMatrix`,i.normalMatrix),D.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];U.update(n,C),U.bind(n,C)}}return C}(e,t,n,r,i);z.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=mt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;rn.setup(i,r,c,n,l);let _,v=en;if(l!==null&&(_=pt.get(l),(v=tn).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*at()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*at()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?pt.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),P=St.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),L!==null&&L.updateLights(P.state.lightsArray),Ee=this.localClippingEnabled,(Te=Ct.init(this.clippingPlanes,Ee))===!0&&Ct.setGlobalState(this.clippingPlanes,t),L!==null&&wt.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),P=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new rd;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)P.pushLightProbeGrid(e);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(we)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=_t.update(e),a=e.material;a.visible&&N.push(e,i,a,n,nt.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(we))){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,nt.z,s,t)}}else a.visible&&N.push(e,i,a,n,nt.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Te===!0&&Ct.setGlobalState(I.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(me),(he=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),it&&Tt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Te===!0&&Ct.setGlobalState(I.clippingPlanes,r),yn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(me,he),p!==void 0&&(r.viewport=p),I.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function xn(e,t,n){t.isScene!==!0&&(t=rt);let r=B.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=yt.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=P.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,pn),on.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),P=St.get(e,te.length),P.init(t),P.state.textureUnits=dt.getTextureUnits(),te.push(P),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),we.setFromProjectionMatrix(et,ht,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ct.init(this.clippingPlanes,Ee),N=xt.get(e,ee.length),N.init(),ee.push(N),on.enabled===!0&&on.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,I.sortObjects)}gn(e,t,0,I.sortObjects),N.finish(),L!==null&&L.updateLights(P.state.lightsArray),I.sortObjects===!0&&N.sort(ye,be),(it=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&Tt.addToRenderList(N,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ct.beginShadows();let i=P.state.shadowsArray;if(wt.render(i,e,t),Te===!0&&Ct.endShadows(),(r&&F.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);it&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(N,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),it&&Tt.render(e),_n(N,e,t)}ce!==null&&se===0&&(dt.updateMultisampleRenderTarget(ce),dt.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rn.resetDefaultState(),le=-1,ue=null,te.pop(),te.length>0?(P=te[te.length-1],dt.setTextureUnits(P.state.textureUnits),Te===!0&&Ct.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{let e=ce===null?null:B.get(ce).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=En(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nn.convert(l),nn.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=ce===null?null:B.get(ce).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ht}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}},Y={uTime:{value:0},tHorizon:{value:null},uEnv:{value:0},uSunDir:{value:new W(.5,.5,.5).normalize()},uSunC:{value:new W(4,3,2)},uAmb:{value:Array.from({length:6},()=>new W(.4,.42,.45))},uFogCol:{value:new ci(.7,.66,.58)},uFogSun:{value:new ci(1,.78,.5)},uFogP:{value:new Sn(.0035,.03,0,.95)},uWind:{value:new W(.8,.6,.35)},uWet:{value:0},uGreen:{value:0},uBloom:{value:new Sn(0,0,-1,12)},uPush:{value:Array.from({length:17},()=>new Sn(0,-999,0,.001))}},e_=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  #include <shadowmap_pars_vertex>
  uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  float getShadow(sampler2DShadow sm,vec2 size,float strength,float bias,float radius,vec4 coord){
    vec3 p=coord.xyz/coord.w;
    p.z+=bias;
    if(any(lessThan(p.xy,vec2(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
    vec4 o=vec4(.38,.92,-.92,.38)*(radius/size.x);
    float v=texture(sm,vec3(p.xy+o.xy,p.z))+texture(sm,vec3(p.xy+o.zw,p.z))
           +texture(sm,vec3(p.xy-o.xy,p.z))+texture(sm,vec3(p.xy-o.zw,p.z));
    return mix(1.,.25*v,strength);
  }
#endif`,t_=`uniform vec3 uAmb[6]; vec3 amb6( vec3 n ) { vec3 q = n * n; return q.x * uAmb[ n.x > 0.0 ? 0 : 1 ] + q.y * uAmb[ n.y > 0.0 ? 2 : 3 ] + q.z * uAmb[ n.z > 0.0 ? 4 : 5 ]; }`,n_=`uniform sampler2D tHorizon; uniform float uEnv;
vec3 habitat(vec3 R,float rough){
  if(uEnv==0.)return amb6(R);
  vec2 uv=vec2(atan(R.x,abs(R.z)<1e-7?1e-7:R.z)*.15915494+.5,asin(clamp(R.y,-1.,1.))*.31830989+.5);
  vec3 c=textureLod(tHorizon,uv,rough*4.4).rgb;
  return uEnv==1.?4.*c*c:mix(amb6(R),4.*c*c,uEnv);
}`,r_=`
#if defined( RE_IndirectDiffuse )
{ vec3 wN_ = inverseTransformDirection( geometryNormal, viewMatrix );
  #if defined( RE_IndirectSpecular )
    iblIrradiance += PI * amb6( wN_ ); radiance += habitat(inverseTransformDirection(reflect(-geometryViewDir, geometryNormal),viewMatrix),material.roughness);
  #else
    irradiance += PI * amb6( wN_ );
  #endif
}
#endif`,i_=`uniform vec3 uSunDir, uFogSun, uFogCol; uniform vec4 uFogP;
vec3 fogged( vec3 col, vec3 wp ) { vec3 fv = wp - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-4);
  float b = uFogP.y, h0 = max(cameraPosition.y - uFogP.z, -20.0), dy = fv.y, k = abs(dy * b) < 1e-3 ? 1.0 : (1.0 - exp(-dy * b)) / (dy * b);
  float amt = uFogP.w * (1.0 - exp(-uFogP.x * fd * exp(-h0 * b) * k)); float sg = max(dot(fdir, uSunDir), 0.0); sg *= sg; sg *= sg * sg;
  return mix(col, mix(uFogCol, uFogSun, sg * 0.85), clamp(amt, 0.0, 1.0)); }`,a_=`
  vec3 V=normalize(vViewPosition), L=mat3(viewMatrix)*uSunDir;
  float nv=saturate(dot(normal,V)), sunK=saturate(dot(normal,L));
  vec3 gradient=max(abs(dFdx(nonPerturbedNormal)),abs(dFdy(nonPerturbedNormal)));
  float r=min(1.,max(roughnessFactor,.0525)+max(max(gradient.x,gradient.y),gradient.z));
  vec2 fab=texture2D(dfgLUT,vec2(r,nv)).rg;
  float energy=fab.x+fab.y, single=.04*fab.x+fab.y;
  float loss=(1.-energy)*(.04+.96*.047619);
  float multi=single*loss/(1.-loss);
  vec3 N=inverseTransformDirection(normal,viewMatrix);
  vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
  vec3 outgoingLight=amb6(N)*(diffuseColor.rgb*(1.-single-multi)+multi)
                    +habitat(R,r)*single+totalEmissiveRadiance;
  float nl=sunK;`,o_=`
  if(sunK>0.){
    vec3 H=normalize(L+V);
    float F=F_Schlick(.04,1.,saturate(dot(V,H)));
    float a2=pow2(pow2(r)), denom=pow2(saturate(dot(normal,H)))*(a2-1.)+1.;
    float gv=nl*sqrt(a2+(1.-a2)*nv*nv), gl=nv*sqrt(a2+(1.-a2)*nl*nl);
    float spec=F*(.5/max(gv+gl,EPSILON))*(a2/pow2(denom))*(.96+.04/energy);
    outgoingLight+=uSunC*(sunK*RECIPROCAL_PI)*(diffuseColor.rgb*(1.-F)+spec);
  }`;function s_(e,t={}){let n=!!e.isMeshStandardMaterial||!!e.isMeshLambertMaterial;e.onBeforeCompile=r=>{Object.assign(r.uniforms,Y,t.uniforms),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vFogW; uniform float uTime; uniform vec3 uWind;
${t.vertPars??``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${t.vertNormal??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vert??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 w_ = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
 w_ = instanceMatrix * w_;
#endif
 vFogW = (modelMatrix * w_).xyz; }`),t.field&&(r.fragmentShader=function(e,t){let n=e===`dielectric`;return`
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphatest_pars_fragment>
uniform vec3 uSunC;
${n?`uniform float roughness;
uniform sampler2D dfgLUT;
varying vec3 vViewPosition;
#include <normal_pars_fragment>
#include <normalmap_pars_fragment>`:`varying vec3 vNormal;`}
${t?`uniform bool receiveShadow;
`+e_:``}
void main(){
  vec4 diffuseColor=vec4(1.);
  vec3 totalEmissiveRadiance=vec3(0.);
  #include <map_fragment>
  ${n?`#include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>`:``}
  #include <emissivemap_fragment>
  ${n?a_:e===`grass`?`vec3 ambient=vLight.rgb;float sunK=vLight.a;`:`
    vec3 wn=${e===`ground`?`gN`:`inverseTransformDirection(normal,viewMatrix)`};
    vec3 ambient=amb6(wn);
    float sunK=saturate(dot(wn,uSunDir));`}
  ${t?`
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    if(receiveShadow && sunK>0.){
      DirectionalLightShadow sh=directionalLightShadows[0];
      sunK*=getShadow(directionalShadowMap[0],sh.shadowMapSize,sh.shadowIntensity,sh.shadowBias,sh.shadowRadius,vDirectionalShadowCoord[0]);
    }
  #endif`:``}
  ${n?o_:`vec3 outgoingLight=diffuseColor.rgb*(ambient+uSunC*(sunK*RECIPROCAL_PI))+totalEmissiveRadiance;`}
  #include <opaque_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}(t.field,!t.noShadow)),t.noShadow&&(r.vertexShader=r.vertexShader.replace(`#include <shadowmap_vertex>`,``).replace(`#include <shadowmap_pars_vertex>`,``));let i=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vFogW; uniform float uTime, uWet;
${i_}
${n?t_+(t.field&&t.field!==`dielectric`?``:n_):``}
${t.fragPars??``}`);!t.field&&e instanceof gc&&!e.metalness&&!e.metalnessMap&&(i=i.replace(`#include <metalnessmap_fragment>`,`const float metalnessFactor=0.;`).replace(`#include <transmission_pars_fragment>`,``).replace(`#include <transmission_fragment>`,``)),n&&!t.field&&(i=i.replace(`#include <lights_fragment_maps>`,r_).replace(`#include <lights_pars_begin>`,q.lights_pars_begin.replace(`#include <lightprobes_pars_fragment>`,``)).replace(`#include <shadowmap_pars_fragment>`,e_).replace(`#include <lights_fragment_begin>`,q.lights_fragment_begin.replace(`directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap`,`directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow( directionalShadowMap`))),i=i.replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb = fogged(gl_FragColor.rgb, vFogW);
#include <tonemapping_fragment>`);for(let[e,n]of t.frag??[])i.includes(e)||console.warn(`shader anchor missing`,e),i=i.replace(e,n);r.fragmentShader=i};let r=(t.key??``)+`|fx`;return e.customProgramCacheKey=()=>r,e}var X=(e,t=0,n=1)=>e<t?t:e>n?n:e,c_=(e,t,n)=>e+(t-e)*n,l_=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),u_=(e,t,n)=>{let r=X((n-e)/(t-e));return r*r*(3-2*r)},d_=e=>((e=(e+Math.PI)%(Math.PI*2))<0?e+Math.PI*2:e)-Math.PI,f_=Math.PI*2;function p_(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var m_=`srgb`,h_=`srgb-linear`,g_=`linear`,__={};function v_(...e){e=function(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function y_(...e){let t=e.join(` `);t in __||(__[t]=!0,v_(...e))}var b_=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return y_(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(x_.makeScale(e,t)),this}rotate(e){return y_(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(x_.makeRotation(-e)),this}translate(e,t){return y_(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(x_.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},x_=new b_,S_=new b_().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C_=new b_().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),w_=function(){let e={enabled:!0,workingColorSpace:h_,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=T_(e.r),e.g=T_(e.g),e.b=T_(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=E_(e.r),e.g=E_(e.g),e.b=E_(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?g_:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return y_(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return y_(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[h_]:{primaries:t,whitePoint:r,transfer:g_,toXYZ:S_,fromXYZ:C_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:m_},outputColorSpaceConfig:{drawingBufferColorSpace:m_}},[m_]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:S_,fromXYZ:C_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:m_}}}),e}();function T_(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function E_(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}function e1(e,t){return{convert:function(n,r=``){let i,a=w_.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t1=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},n1=0x3b9b9cf1,r1=0x3b9b9cf4,i1=0x3b9b9cf5,a1=0x3b9bcbd4,o1=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var s1=[171,75,84,88,32,50,48,187,13,10,26,10];function c1(e){return new TextDecoder().decode(e)}var l1,u1,d1,f1={env:{emscripten_notify_memory_growth:function(e){d1=new Uint8Array(u1.exports.memory.buffer)}}},p1=class{init(){return l1||=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+m1).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,f1)).then(this._init):WebAssembly.instantiate(Buffer.from(m1,`base64`),f1).then(this._init)}_init(e){u1=e.instance,f1.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!u1)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=u1.exports.malloc(n);d1.set(e,r),t||=Number(u1.exports.ZSTD_findDecompressedSize(r,n));let i=u1.exports.malloc(t),a=u1.exports.ZSTD_decompress(i,t,r,n),o=d1.slice(i,i+a);return u1.exports.free(r),u1.exports.free(i),o}},m1=`AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ`,h1=`display-p3`,g1=`display-p3-linear`;({...dn.spaces[lt]});var _1=new URL(new URL(`basis_transcoder-VXdx5NbI.wasm`,import.meta.url).href,``+import.meta.url).toString(),v1=new URL(new URL(`basis_transcoder-o4Hde_L7.js`,import.meta.url).href,``+import.meta.url).toString(),y1=new WeakMap,b1=0,x1,S1=class e extends hl{constructor(e){super(e),this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new t1,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new vl(this.manager);t.setWithCredentials(this.withCredentials);let n=new vl(this.manager),r,i;n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(v1),i=n.loadAsync(_1)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),b1>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),b1++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new vl(this.manager);i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(y1.has(e))return y1.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:s,format:l,type:u,dfdFlags:d}}=e,f;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)f=new Ss(i,l,u);else{let e=i[0].mipmaps;f=t.layerCount>1?new xs(e,a,s,t.layerCount,l,u):new bs(e,a,s,l,u)}return f.minFilter=i[0].mipmaps.length===1?o:c,f.magFilter=o,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=t0(t),f.premultiplyAlpha=!!(d&1),f}async _createTexture(e,t={}){let n=function(e){let t=new Uint8Array(e.buffer,e.byteOffset,s1.length);if(t[0]!==s1[0]||t[1]!==s1[1]||t[2]!==s1[2]||t[3]!==s1[3]||t[4]!==s1[4]||t[5]!==s1[5]||t[6]!==s1[6]||t[7]!==s1[7]||t[8]!==s1[8]||t[9]!==s1[9]||t[10]!==s1[10]||t[11]!==s1[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new o1(e,s1.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new o1(e,s1.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new o1(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new o1(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=c1(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=c1(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new o1(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,j=A+T,M=j+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+j,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+M,D)},n}(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return e0(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return y1.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),b1--}};S1.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},S1.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},S1.EngineFormat={RGBAFormat:w,RGBA_ASTC_4x4_Format:le,RGB_BPTC_UNSIGNED_Format:Te,RGBA_BPTC_Format:Ce,RGBA_ETC2_EAC_Format:ie,RGBA_PVRTC_4BPPV1_Format:I,RGBA_S3TC_DXT5_Format:ee,RGB_ETC1_Format:L,RGB_ETC2_Format:re,RGB_PVRTC_4BPPV1_Format:te,RGBA_S3TC_DXT1_Format:N},S1.EngineType={UnsignedByteType:l,HalfFloatType:g,FloatType:h},S1.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(t){let r=new n.KTX2File(new Uint8Array(t)),a;function s(){r.close(),r.delete()}if(!r.isValid())throw s(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(r.isUASTC())a=o.UASTC;else if(r.isETC1S())a=o.ETC1S;else if(r.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let c=r.getWidth(),l=r.getHeight(),p=r.getLayers()||1,m=r.getLevels(),h=r.getFaces(),g=r.getHasAlpha(),_=r.getDFDFlags(),{transcoderFormat:v,engineFormat:y,engineType:b}=function(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||d(n)&&d(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}(a,c,l,g);if(!c||!l||!m)throw s(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!r.startTranscoding())throw s(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let x=[],S=[];for(let e=0;e<h;e++){let t=[];for(let n=0;n<m;n++){let a=[],o,c;for(let t=0;t<p;t++){let l=r.getImageLevelInfo(n,t,e);e===0&&n===0&&t===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),m>1?(o=l.origWidth,c=l.origHeight):(o=l.width,c=l.height);let u=new Uint8Array(r.getImageTranscodedSizeInBytes(n,t,0,v)),d=r.transcodeImage(u,n,t,e,v,0,-1,-1);if(b===i.HalfFloatType&&(u=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!d)throw s(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);a.push(u)}let l=f(a);t.push({data:l,width:o,height:c}),S.push(l.buffer)}x.push({mipmaps:t,width:c,height:l,format:y,type:b})}return s(),{faces:x,buffers:S,width:c,height:l,hasAlpha:g,dfdFlags:_,format:y,type:b}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(e){return e<=2||!(e&e-1)&&e!==0}function f(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var C1=new Set([w,C,k,D]),w1=new Set([91]),T1={109:w,103:k,100:D,97:w,83:k,76:D,91:w,43:w,37:w,22:k,16:k,15:D,9:D,123:C,122:C,152:ie,148:re,153:ae,154:oe,155:se,156:ce,1000066e3:le,158:le,157:le,[a1]:pe,166:pe,165:pe,134:N,133:N,132:M,131:M,138:ee,137:ee,140:et,139:Ee,142:nt,141:tt,146:Ce,145:Ce,[i1]:I,[n1]:I,[r1]:ne,1000054e3:ne},E1={109:h,103:h,100:h,97:g,83:g,76:g,91:f,43:l,37:l,22:l,16:l,15:l,9:l,123:b,122:x,152:l,148:l,153:l,154:l,155:l,156:l,1000066e3:g,158:l,157:l,[a1]:g,166:l,165:l,134:l,133:l,132:l,131:l,138:l,137:l,140:l,139:l,142:l,141:l,146:l,145:l,[i1]:l,[n1]:l,[r1]:l,1000054e3:l};async function e0(e){let{vkFormat:t}=e,n;if(T1[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);E1[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(x1||=new Promise(async e=>{let t=new p1;await t.init(),e(t)}),n=await x1);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=E1[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):E1[t]===1016||E1[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):E1[t]===35902||E1[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let a=e.levelCount===0||r.length>1,s;if(C1.has(T1[t]))s=e.pixelDepth===0?new os(r[0].data,e.pixelWidth,e.pixelHeight):new En(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),s.minFilter=a?i:sl,s.magFilter=sl,s.generateMipmaps=e.levelCount===0,s.normalized=w1.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);s=new bs(r,e.pixelWidth,e.pixelHeight),s.minFilter=a?c:o,s.magFilter=o}return s.mipmaps=r,s.type=E1[t],s.format=T1[t],s.colorSpace=t0(e),s.needsUpdate=!0,Promise.resolve(s)}function t0(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?lt:ut:t.colorPrimaries===10?t.transferFunction===2?h1:g1:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var n0=20,r0=0,i0=0,a0=new Set,o0=()=>{r0=0,globalThis.__idle=0};function s0(e,t){return new Promise((n,r)=>{let i=()=>{a0.delete(a),a0.size||(clearInterval(i0),i0=0)},a=()=>{i(),t?.(),r(Error(`載入卡住`))};a0.add(a),i0||=(r0=0,setInterval(()=>{if(++r0>n0){r0=0;for(let e of[...a0])e()}},1e3)),e.then(e=>{i(),o0(),n(e)},e=>{i(),r(e)})})}var c0=class extends Error{};async function l0(e,t){let n=await fetch(e,{signal:t});if(n.status>=400&&n.status<500&&n.status!==408&&n.status!==429||(n.headers.get(`content-type`)??``).includes(`text/html`))throw new c0(e);if(!n.ok)throw Error(`${n.status} ${e}`);o0();let r=n.body?.getReader();if(!r)return n.arrayBuffer();let i=[],a=0;for(;;){let{done:e,value:t}=await r.read();if(e)break;i.push(t),a+=t.byteLength,o0()}if(i.length===1&&i[0].byteLength===i[0].buffer.byteLength)return i[0].buffer;let o=new Uint8Array(a),s=0;for(let e of i)o.set(e,s),s+=e.byteLength;return o.buffer}async function u0(e,t=5){for(let n=0;;n++)try{let t=new AbortController,n=await s0(l0(e,t.signal),()=>t.abort());if(e.endsWith(`.bin`)&&n.byteLength>=2&&new DataView(n).getUint16(0,!0)===35615){let t=n;for(let e=0;e<2&&t.byteLength>=2&&new DataView(t).getUint16(0,!0)===35615;e++)t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer();if(e===`world/ground.bin`){let e=new Uint32Array(t,0,206082);for(let t=0;t<103041;t++)e[103041+t]^=e[t]}return t}return n}catch(e){if(e instanceof c0||n>=t)throw e;await new Promise(e=>setTimeout(e,800*(n+1)))}}var d0,f0=()=>d0,p0=new Map,m0=e=>{let t=p0.get(e);if(!t){t=u0(e).then(e=>s0(new Promise((t,n)=>d0.parse(e,t,n)))),p0.set(e,t);let n=()=>{p0.delete(e)};t.then(n,n)}return t};function h0(e,t,n=4096){let r=new bs([],1,1);return r.colorSpace=t?lt:``,r.anisotropy=4,r.minFilter=c,r.magFilter=o,{t:r,ready:m0(e).then(e=>{let t=e.mipmaps.map(e=>({...e})),i=e.image.width,a=e.image.height;for(;t.length>1&&t[0].width>n;)t.shift(),i=t[0].width,a=t[0].height;return r.mipmaps=t,r.image={width:i,height:a},r.format=e.format,r.type=e.type,r.needsUpdate=!0,_0(r)})}}var g0=(e,t,n=4096)=>h0(e,t,n).ready,_0=e=>(e.userData.bytes=e.mipmaps.reduce((e,t)=>e+t.data.byteLength,0),e.onUpdate=()=>{e.mipmaps=[],e.onUpdate=null},e);async function v0(e,t,n){let r=await Promise.all(e.map(e=>g0(e,t,n))),i=r[0];if(r.some(e=>e.format!==i.format||e.image.width!==i.image.width||e.image.height!==i.image.height||e.mipmaps.length!==i.mipmaps.length))throw Error(`KTX2 array format mismatch`);let a=new xs(i.mipmaps.map((e,t)=>{let n=e.data.byteLength,i=new Uint8Array(n*r.length);return r.forEach((e,r)=>{let a=e.mipmaps[t].data;i.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),r*n)}),{data:i,width:e.width,height:e.height}}),i.mipmaps[0].width,i.mipmaps[0].height,r.length,i.format,i.type);return a.wrapS=a.wrapT=cc,a.minFilter=c,a.magFilter=o,a.anisotropy=2,a.colorSpace=t?lt:``,a.needsUpdate=!0,_0(a)}var y0=458752;function*b0(e,t,n,r=!1){let i=r?1:4,a=Math.ceil(t/i),o=n/a,s=Math.floor(y0/o);if(!Number.isInteger(o)||s<1)throw Error(`invalid block pitch`);for(let e=0;e<a;e+=s){let n=Math.min(a-e,s);yield{y:e*i,h:Math.min(t-e*i,n*i),start:e*o,length:n*o}}}var x0=[{name:`high`,pr:2,cv:2,samples:4},{name:`mid`,pr:1.55,cv:2,samples:2},{name:`low`,pr:1.1,cv:1.5,samples:2}],S0=class{since=-1;last=-1;reset(){this.since=this.last=-1}sample(e,t,n=e){return!(t>1e3/55)||!Number.isFinite(t)?(this.reset(),!1):((this.since<0||n-this.last>450||e<=this.last)&&(this.since=n),this.last=e,e-this.since<3e3?!1:(this.reset(),!0))}},C0=class{start=-1;last=-1;frames=0;pressure=new S0;recovered=0;steps=0;get scale(){return(20-this.steps)/20}reset(){this.start=this.last=-1,this.frames=this.recovered=0,this.pressure.reset()}frame(e){if(this.last<0||e<=this.last||e-this.last>450)return this.reset(),this.start=this.last=e,!1;this.last=e;let t=e-this.start;if(this.frames++,t<1e3)return!1;let n=this.frames*1e3/t,r=this.pressure.sample(e,t/this.frames,this.start);if(this.frames=0,this.start=e,this.recovered=n>=58?this.recovered+t:0,r&&this.steps<5)this.steps++;else if(this.recovered>=5e3&&this.steps>0)this.steps--;else return!1;return this.recovered=0,!0}},w0=class{gl;ext;pending=null;active=!1;at=-1e6;ms=null;constructor(e){this.gl=e,this.ext=e.getExtension(`EXT_disjoint_timer_query_webgl2`)}reset(){this.pending&&this.gl.deleteQuery(this.pending),this.pending=null}begin(e){let t=this.gl,n=this.ext;if(!(!n||`__gpuProbe`in globalThis)){if(this.pending){if(!t.getQueryParameter(this.pending,t.QUERY_RESULT_AVAILABLE))return;let e=t.getParameter(n.GPU_DISJOINT_EXT),r=t.getQueryParameter(this.pending,t.QUERY_RESULT)/1e6;if(t.deleteQuery(this.pending),this.pending=null,e){this.ms=null;return}this.ms=r}e-this.at<100||t.getQuery(n.TIME_ELAPSED_EXT,t.CURRENT_QUERY)||(this.pending=t.createQuery(),this.pending&&(this.at=e,t.beginQuery(n.TIME_ELAPSED_EXT,this.pending),this.active=!0))}}end(){this.active&&=(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),!1)}},T0=`varying vec2 vUv;
void main(){vUv=.5*position.xy+.5;gl_Position=vec4(position.xy,0.,1.);}`,E0=`varying vec2 vUv; uniform sampler2D src; uniform vec2 px;
uniform vec4 region;
vec2 srcUV(vec2 offset){return min(vUv*region.xy+offset,region.zw);}`,ev=E0+`
vec4 tap(vec2 d){
  vec3 c=min(texture2D(src,srcUV(d*px)).rgb,vec3(12.));
  float y=dot(c,vec3(.24,.68,.08));
  return vec4(c,max(y-1.15,0.)*smoothstep(1.15,2.,y));
}
void main(){gl_FragColor=.25*(tap(vec2(1))+tap(vec2(-1))+tap(vec2(-1,1))+tap(vec2(1,-1)));}`,tv=E0+`
void main(){
  vec2 uv=vUv*region.xy;
  vec4 c=texture2D(src,uv)*.2;
  vec2 d=px*1.17;
  c+=.15*(texture2D(src,srcUV(d))+texture2D(src,srcUV(-d))+texture2D(src,srcUV(vec2(-d.x,d.y)))+texture2D(src,srcUV(vec2(d.x,-d.y))));
  c+=.05*(texture2D(src,srcUV(vec2(2.6*px.x,0)))+texture2D(src,srcUV(-vec2(2.6*px.x,0)))+texture2D(src,srcUV(vec2(0,2.6*px.y)))+texture2D(src,srcUV(-vec2(0,2.6*px.y))));
  gl_FragColor=c;
}`,nv=E0+`
uniform sampler2D depthTex,soft; uniform vec4 softRegion;
uniform vec4 lens;
uniform vec2 grade;
uniform bool effects; uniform vec2 heat;
void main(){
  vec2 uv=srcUV(vec2(0.));
  float d=1.;
  if(effects || heat.x>.01)d=texture2D(depthTex,uv).r;
  if(heat.x>.01 && d>.997 && d<.99999){
    float wave=sin(vUv.y*360.+heat.y*3.+sin(vUv.x*31.+heat.y*1.7));
    uv.y+=px.y*wave*heat.x*smoothstep(.997,.9994,d)*1.25;
  }
  vec3 c=texture2D(src,min(uv,region.zw)).rgb;
  if(effects){
    float z=lens.x*lens.y/(lens.y-d*(lens.y-lens.x));
    float coc=max(0.,abs(z-lens.z)-grade.x)/max(z,.05);
    vec4 b=texture2D(soft,min(vUv*softRegion.xy,softRegion.zw));
    float k=smoothstep(.23,.85,coc)*lens.w*(d>=.99999?.14:1.);
    c=mix(c,b.rgb,k)+min(b.a,2.)*.18*b.rgb/max(.4,max(b.r,max(b.g,b.b)));
  }
  vec2 q=vUv-.5;
  c*=(1.-.37*dot(q,q))*mix(vec3(1.),vec3(.94,.99,1.075),grade.y);
  // ACES fitted transform in linear light, with one final display transfer.
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,rv=class{r;screen=new ui;camera=new eu;tri=new is(new ro().setAttribute(`position`,new K([-1,-1,0,3,-1,0,-1,3,0],3)),new mc);make(e){return new mc({vertexShader:T0,fragmentShader:e,depthTest:!1,depthWrite:!1,uniforms:{region:{value:new Sn},softRegion:{value:new Sn},src:{value:null},px:{value:new U},depthTex:{value:null},soft:{value:null},lens:{value:new Sn},grade:{value:new U},effects:{value:!0},heat:{value:new U}}})}down=this.make(ev);filter=this.make(tv);output=this.make(nv);target;a;b;samples;spent;depthOnly;hdr;tier=0;heat=new U;focus=4;focusRadius=1;aperture=.68;rain=0;constructor(e){this.r=e;let t=e.getContext();this.spent=[t.COLOR_ATTACHMENT0,t.DEPTH_ATTACHMENT],this.depthOnly=[t.DEPTH_ATTACHMENT];let n=t.getExtension(`EXT_color_buffer_float`);this.hdr=!!(n||t.getExtension(`EXT_color_buffer_half_float`));let r=this.hdr?g:l,i=e=>Array.from(t.getInternalformatParameter(t.RENDERBUFFER,e,t.SAMPLES)??[]),a=n?i(t.R11F_G11F_B10F):[],o=a.includes(4);this.samples=o?a:i(this.hdr?t.RGBA16F:t.RGBA8),this.target=new wn(1,1,{type:o?x:r,format:o?C:w,depthTexture:new ws(1,1,m)}),this.a=new wn(1,1,{type:r,depthBuffer:!1}),this.b=this.a.clone(),this.tri.frustumCulled=!1,this.screen.add(this.tri)}resize(e,t,n,r){this.tier=r;let{width:i,height:a,canvas:o}=function(e,t,n,r){let i=x0[r],a=Math.min(i.pr,n);return{width:Math.max(1,Math.round(e*a)),height:Math.max(1,Math.round(t*a)),canvas:Math.min(i.cv,n)}}(e,t,n,r);this.r.setPixelRatio(o),this.r.setSize(e,t,!1);let s=x0[r].samples,c=this.target,l=this.samples.includes(s)?s:this.samples.find(e=>e<=4)??0;c.samples!==l&&(c.dispose(),c.samples=l),c.setSize(i,a);for(let e of[this.a,this.b])e.setSize(Math.max(1,i>>2),Math.max(1,a>>2))}setScale(e){for(let t of[this.target,this.a,this.b])t.viewport.set(0,0,Math.ceil(t.width*e),Math.ceil(t.height*e)),t.scissor.copy(t.viewport),t.scissorTest=e<1}region(e,t){let{z:n,w:r}=t.viewport;e.set(n/t.width,r/t.height,(n-.5)/t.width,(r-.5)/t.height)}pass(e,t,n){this.tri.material=e,e.uniforms.src.value=t.texture,this.region(e.uniforms.region.value,t),e.uniforms.px.value.set(1/t.width,1/t.height),this.r.setRenderTarget(n),this.r.render(this.screen,this.camera)}render(e,t,n){let r=this.target,i=this.r,a=this.output.uniforms,o=this.tier!==2&&this.hdr,s=o||this.heat.x>.01||n;r.resolveDepthBuffer=s,i.setRenderTarget(r),i.render(e,t);let c=r.samples>0&&i.properties.get(r).__webglMultisampledFramebuffer;if(c||!s){let e=i.getContext();e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,c?this.spent:this.depthOnly)}o&&(this.pass(this.down,r,this.a),this.pass(this.filter,this.a,this.b)),this.region(a.softRegion.value,this.b),a.soft.value=o?this.b.texture:r.texture,a.depthTex.value=s?r.depthTexture:null,a.heat.value=this.heat,a.effects.value=o,a.lens.value.set(t.near,t.far,this.focus,this.aperture),a.grade.value.set(this.focusRadius,this.rain),this.pass(this.output,r,null)}},iv=(e,t)=>{if(typeof e!=`string`||!/^[a-z0-9_/-]+\.[a-z0-9]+$/i.test(e)||!e.endsWith(t))throw Error(`invalid scan path`);return`scan/`+e},av=[`soil`,`turf`,`mudcrack`,`bole`,`stone`];async function ov(e,t={},n){let r=e?`tex/lo/`:`tex/`,i=(e,n)=>t[e]?iv(t[e][n?`color`:`normal`],`.ktx2`):r+e+(n?`_c`:e===`bole`||e===`stone`?`_n`:`_nr`)+`.ktx2`,a=e=>(e.wrapS=e.wrapT=cc,e.anisotropy=2,e),o=async e=>{let t=await n;return t?e?t.col:t.nrm:v0(av.slice(0,3).map(t=>i(t,e)),e,1024)},[s,c,l,u,d,f,p,m]=await Promise.all([o(!0),o(!1),g0(i(`bole`,!0),!0),g0(i(`bole`,!1),!1),g0(i(`stone`,!0),!0),g0(i(`stone`,!1),!1),g0(r+`acacia.ktx2`,!0),g0(r+`hide.ktx2`,!1)]);if(!e&&[s,c,l,u,d,f].some(e=>e.image.width!==1024||e.image.height!==1024))throw Error(`scan size`);return{col:s,nrm:c,bark:a(l),barkN:a(u),stone:a(d),stoneN:a(f),leaf:p,hide:a(m)}}var sv={tCol:{value:null},tNrm:{value:null},tBark:{value:null},tBarkN:{value:null},tStone:{value:null},tStoneN:{value:null},tDet:{value:null}};function cv(e){sv.tCol.value=e.col,sv.tNrm.value=e.nrm,sv.tBark.value=e.bark,sv.tBarkN.value=e.barkN,sv.tStone.value=e.stone,sv.tStoneN.value=e.stoneN,sv.tDet.value=e.hide}var lv=`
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
`;function uv(){let e=URL.createObjectURL(new Blob([lv],{type:`text/javascript`})),t;try{t=new Worker(e)}finally{URL.revokeObjectURL(e)}let n=new Map,r=0,i=!1;function a(){i=!0,t.terminate();for(let e of n.values())e()}return t.onerror=e=>{e.preventDefault(),a()},t.onmessage=({data:e})=>n.get(e.id)?.(e.result),{decode:function(e,o,s){return new Promise((c,l)=>{if(i)return l();let u=++r,d=setTimeout(a,4e4);n.set(u,e=>{clearTimeout(d),n.delete(u),e==null?l():c(e)});try{t.postMessage({id:u,bytes:e,block:o,kind:s},[e])}catch{a()}})},dispose:a}}function dv(e,t){return new Promise((n,r)=>{let i=f0();if(!i)return r();let a=setTimeout(r,4e4);try{i.parse(e,e=>{clearTimeout(a),e.isCompressedTexture?(e.colorSpace=t?lt:``,e.wrapS=e.wrapT=cc,e.minFilter=c,e.magFilter=o,e.needsUpdate=!0,n(e)):(e.dispose(),r())},()=>{clearTimeout(a),r()})}catch{clearTimeout(a),r()}})}var fv=()=>new Promise(e=>setTimeout(e,0));async function pv(e){let t=e[0],n=[];if(e.some(e=>e.format!==t.format||e.type!==t.type||e.mipmaps?.length!==t.mipmaps?.length))throw Error();let r=performance.now();for(let[i,a]of t.mipmaps.entries()){let t=a.data.byteLength,o=new Uint8Array(t*e.length);for(let[n,s]of e.entries()){let e=s.mipmaps[i];if(e.width!==a.width||e.height!==a.height||e.data.byteLength!==t)throw Error();let c=new Uint8Array(e.data.buffer,e.data.byteOffset,t);for(let e=0;e<t;e+=131072)o.set(c.subarray(e,e+131072),n*t+e),performance.now()-r>3&&(await fv(),r=performance.now())}n.push({data:o,width:a.width,height:a.height})}let i=new xs(n,n[0].width,n[0].height,e.length,t.format,t.type);return i.colorSpace=t.colorSpace,i.wrapS=i.wrapT=cc,i.minFilter=c,i.magFilter=o,i.needsUpdate=!0,i}function mv(e){let t;return async(n,r)=>{let i=n+r;if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(r)||r<1||r>67108864)throw Error();if(!t){let a=await fetch(e,{headers:{Range:`bytes=`+n+`-`+(i-1)},signal:AbortSignal.timeout(4e4)});if(a.status===206){let e=a.headers.get(`Content-Range`);if(e&&!e.startsWith(`bytes `+n+`-`+(i-1)+`/`))throw Error();let o=await a.arrayBuffer();if(o.byteLength<r)throw Error();return o.byteLength===r?o:(n===0&&(t=o),o.slice(0,r))}if(a.status!==200)throw Error();t=await a.arrayBuffer()}if(i>t.byteLength)throw Error();return t.slice(n,i)}}function hv(e,t,n,r){let i=new Map(e.slots.map(e=>[e.name,e])),a=new Map,o=new Set,s=!1;function c(e){if(s)throw e.dispose(),Error();return o.add(e),e}function l(e,t){return s?Promise.reject():(a.has(e)||a.set(e,t().catch(t=>{throw a.delete(e),t})),a.get(e))}async function u(i,a){let o=e.blocks[i];if(!o||o.size<1||o.size>67108864||o.offset<0)throw Error();return r.decode(await n(t+o.offset,o.length),o,a)}function d(e){let t=i.get(e);if(!t)throw Error(e);return function(e){let t=(e,t)=>l(`t`+e,async()=>c(await dv(await u(e,`texture`),t)));return Promise.all([t(e.color,!0),t(e.data,!1)])}(t)}return{slots:i,mesh:async function(e,t){let n=i.get(e)?.lod[t];if(n===void 0)throw Error(e);return l(`g`+n,async()=>{var e,t;return c((e=await u(n,`mesh`),(t=new ro).setAttribute(`position`,new ga(e.pos,3)),t.setAttribute(`normal`,new ga(e.normal,3,!0)),t.setAttribute(`uv`,new ga(e.uv,2)),t.setAttribute(`wind`,new ga(e.wind,1,!0)),t.setIndex(new ga(e.index,1)),t))})},mapsFor:d,groundMaps:async function(e){let t=await Promise.all(e.map(d));return{col:c(await pv(t.map(e=>e[0]))),nrm:c(await pv(t.map(e=>e[1])))}},dispose:function(){s=!0,r.dispose();for(let e of o)e.dispose();o.clear(),a.clear()},finish:r.dispose}}async function gv(e){let t;try{let n=mv(e),r=new DataView(await n(0,16)),i=r.getUint32(4,!0);if(r.getUint32(0)!==0x53434e31||i>1048576)return null;t=uv();let a={offset:0,length:i,seed:r.getUint32(8,!0),crc:r.getUint32(12,!0),size:0},o=await t.decode(await n(16,i),a,`index`);if(!Array.isArray(o.slots)||!Array.isArray(o.blocks))throw Error();return hv(o,16+i,n,t)}catch{return t?.dispose(),null}}var Z={birth:[-150,128],mom:[-141,118],twig:[-133,107],grass0:[-122,96],pond:[-62,58],mudbath:[-76,72],ring:[8,96],knoll:[74,62],lost:[124,84],dig:[126,22],fordN:[58,-86],fordS:[54,-103],snag:[-14,-156],tree:[-66,-172]},_v={pond:-1.15,river:-2.35},vv=e=>-104+Math.sin(e*.018+.4)*11+Math.sin(e*.041)*4,yv=e=>116+Math.sin(e*.03+.4)*9+Math.sin(e*.071)*3,bv=(()=>{let e=p_(5315),t=new Uint8Array(512);for(let e=0;e<256;e++)t[e]=e;for(let n=255;n>0;n--){let r=e()*(n+1)|0;[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<256;e++)t[e+256]=t[e];return t})(),xv=[1,1,-1,-1,1.4,-1.4,0,0],Sv=[1,-1,1,-1,0,0,1.4,-1.4];function Cv(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=n&255,s=r&255,c=i*i*i*(i*(i*6-15)+10),l=a*a*a*(a*(a*6-15)+10),u=bv[bv[o]+s]&7,d=bv[bv[o+1]+s]&7,f=bv[bv[o]+s+1]&7,p=bv[bv[o+1]+s+1]&7,m=xv[u]*i+Sv[u]*a,h=xv[d]*(i-1)+Sv[d]*a,g=xv[f]*i+Sv[f]*(a-1),_=xv[p]*(i-1)+Sv[p]*(a-1),v=m+(h-m)*c;return v+(g+(_-g)*c-v)*l}var wv=(e,t,n=4)=>{let r=1,i=0,a=0;for(let o=0;o<n;o++)i+=r*Cv(e,t),a+=r,r*=.5,e=e*2.03+11.3,t=t*2.03+7.7;return i/a},Tv=(e,t,n,r,i)=>1-u_(r,i,Math.hypot(e-n[0],t-n[1]));function Ev(e,t){let n=wv(e*.0075,t*.0075,3)*7+wv(e*.035+9,t*.035,3)*.9+Cv(e*.16,t*.16)*.12+1.2;n+=Tv(e,t,Z.knoll,4,34)*5.5;for(let r of[Z.birth,Z.ring,Z.lost,Z.tree])n=c_(n,1.2+(n-1.2)*.25,Tv(e,t,r,14,44));{let r=Math.hypot((e-Z.pond[0])*.86,t-Z.pond[1])+Cv(e*.11,t*.11)*2.2;n=c_(n,.1,1-u_(18,42,r)),n-=(1-u_(4,19,r))*2.6}{let r=Math.abs(t-vv(e))+Cv(e*.09,t*.09+5)*1.6;n=c_(n,.4,1-u_(20,46,r));let i=Tv(e,t,[55,-104],10,26);n-=(1-u_(7-i*2,19+i*5,r))*c_(4.6,3.7,i)}{let r=(1-u_(13,24,Math.abs(e-52)))*u_(97,102,-t)*(1-u_(111,118,-t));n=c_(n,-1.95+2.3*u_(105,109.4,-t)+Cv(e*.5,t*.5)*.1,r)}if(t>-112&&t<70){let r=Math.abs(e-yv(t))+Cv(e*.12,t*.12+8)*1.4,i=u_(70,40,t);n=c_(n,.9,(1-u_(16,40,r))*i),n-=(1-u_(6,14,r))*2*i}return n+=u_(190,256,Math.max(Math.abs(e),Math.abs(t)))*(10+wv(e*.02,t*.02,2)*9)}var ey=new Float32Array(263169),ty=new Uint8Array(1052676);function ny(e,t){let n=X(e+256,0,511.999),r=X(t+256,0,511.999),i=n|0,a=r|0,o=n-i,s=r-a,c=a*513+i,l=ey[c],u=ey[c+1],d=ey[c+513],f=ey[c+513+1];return o+s<=1?l+(u-l)*o+(d-l)*s:f+(d-f)*(1-o)+(u-f)*(1-s)}var ry=(e,t)=>ty[(X(Math.round(t+256),0,512)*513+X(Math.round(e+256),0,512))*4+3]/255*1.8;function iy(e,t,n){let r=ny(e,t);if(Math.hypot(e-Z.pond[0],t-Z.pond[1])<40)return Math.max(0,_v.pond-r);if(Math.abs(t-vv(e))<26)return Math.max(0,_v.river-r);if(n){for(let i of n)if(Math.hypot(e-i.x,t-i.z)<i.r)return Math.max(0,i.level-r)}return 0}function ay(e,t,n,r){let i=!1,a=Math.floor(e+256-n),o=Math.floor(t+256-n);for(let s=o;s<=o+2*n+1;s++)for(let o=a;o<=a+2*n+1;o++){if(o<0||s<0||o>=513||s>=513)continue;let a=Math.hypot(o-256-e,s-256-t);if(a>n)continue;let c=(s*513+o)*4,l=r*(1-a/n);ty[c+2]<118&&(ty[c+2]=Math.min(118,ty[c+2]+l*60+.5),i=!0),ty[c+3]>26&&(ty[c+3]=Math.max(26,ty[c+3]-l*90-.5),i=!0)}return i}function oy(e,t,n,r){let i=Math.floor(e+256-n),a=Math.floor(t+256-n);for(let o=a;o<=a+2*n+1;o++)for(let a=i;a<=i+2*n+1;a++){if(a<1||o<1||a>=512||o>=512)continue;let i=Math.hypot(a-256-e,o-256-t);i<n&&(ey[o*513+a]-=r*(1-u_(n*.35,n,i)))}}var sy=[],cy=[Z.tree[0]-9,Z.tree[1]-5],ly=[Z.birth,Z.mom,Z.twig,Z.grass0,Z.mudbath,Z.pond,[-30,80],Z.ring,[40,82],Z.knoll,[100,84],Z.lost,[122,60],[124,44],Z.dig,[100,-50],Z.fordN,Z.fordS,[54,-116],[9,-146],Z.snag,[-40,-166],Z.tree],uy=(e,t)=>{let n=1e9;for(let r=0;r+1<ly.length;r++){let[i,a]=ly[r],[o,s]=ly[r+1],c=o-i,l=s-a,u=X(((e-i)*c+(t-a)*l)/(c*c+l*l));n=Math.min(n,Math.hypot(e-i-c*u,t-a-l*u))}return n},dy=(e,t)=>Math.hypot(e-Z.pond[0],t-Z.pond[1])<25||Math.abs(t-vv(e))<21||t>-100&&t<66&&Math.abs(e-yv(t))<15,fy=new Map;async function py(e){return fy.has(e)||fy.set(e,g0(`tex/`+e+`.ktx2`,!0).then(e=>(e.wrapS=ol,e)).catch(t=>{throw fy.delete(e),t})),fy.get(e)}var my=`uniform sampler2D tSkyA, tSkyB; uniform vec4 uSky; /* 混合、A 增益、B 增益、漂移 */
vec3 skyCol( vec3 d, float bias ) { float az = atan( d.x, abs(d.z)<1e-7?1e-7:d.z ) / 3.14159265, a2 = az < 0.0 ? az + 2.0 : az; if ( fwidth( az ) > fwidth( a2 ) ) az = a2; /* 接縫兩側的取樣層級才會一致 */ float el = asin( clamp( d.y, -1.0, 1.0 ) ) * 0.7162; vec2 uv = vec2( az, clamp( el, 0.004, 0.985 ) ); vec2 u2 = vec2( uv.x + uSky.w, uv.y );
  vec3 photo=vec3(0.);
  if(uSky.x<1.)photo=texture2D(tSkyA,u2,bias).rgb*(uSky.y*(1.-uSky.x));
  if(uSky.x>0.)photo+=texture2D(tSkyB,u2,bias).rgb*(uSky.z*uSky.x);
  // A failed transcode or incomplete compressed texture must never produce a black dome.
  float h=smoothstep(.01,.73,d.y);
  vec3 zenith=mix(vec3(.085,.25,.54),vec3(.19,.17,.31),1.-smoothstep(.19,.48,uSunDir.y));
  zenith=mix(zenith,vec3(.20,.27,.36),uWet);
  vec3 air=mix(uFogCol,zenith,sqrt(h));
  if(!(dot(photo,vec3(.333))>.003)){
    vec2 p=d.xz/max(.12,d.y)+vec2(uSky.w*12.,0.);
    float cloud=sin(p.x*2.3+sin(p.y*3.))+sin(p.y*2.7+.5*sin(p.x*6.))+.32*sin(dot(p,vec2(8.,5.)));
    return mix(air,uFogCol*1.23,smoothstep(.35,1.67,cloud)*.67);
  }
  return max(mix(photo,air,.14),air*.18); }`,hy={tSkyA:{value:null},tSkyB:{value:null},uSky:{value:new Sn(0,1,1,0)}},gy=class{mesh;want=``;k=0;gA=1;gB=1;constructor(){let e=new mc({side:1,depthWrite:!1,uniforms:{...Y,...hy},vertexShader:`varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position, 1.0 ); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform vec3 uSunDir, uSunC, uFogCol, uFogSun; uniform float uTime,uWet; ${my}
        float ridge( float a, float s ) { return sin( a * 3.0 + s ) * 0.5 + sin( a * 7.0 + s * 2.3 ) * 0.28 + sin( a * 17.0 + s * 4.1 ) * 0.11 + sin( a * 41.0 + s ) * 0.045 + sin( a * 97.0 ) * 0.018; }
        void main() { vec3 d = normalize( vD ); vec3 c = skyCol( d, 0.0 ); float s = clamp( dot( d, uSunDir ), 0.0, 1.0 ), lum = dot( c, vec3( 0.33 ) );
          c += uFogSun * ( pow( s, 7.0 ) * 0.22 + pow( s, 60.0 ) * 0.45 ) * ( 0.4 + lum ); c += uSunC * smoothstep( 0.99955, 0.99978, s ) * 2.2;
          float az = atan( d.x, abs(d.z)<1e-7?1e-7:d.z ), el = d.y; vec3 fogc = mix( uFogCol, uFogSun, pow( s, 8.0 ) * 0.85 );
          c = mix( fogc, c, smoothstep( -0.01, 0.20, el ) );
          /* 遠山：兩層丘陵，西南方一座帶雪的平頂大山 */
          // Even the highest peak plus its soft edge is below .15.
          if(el<.15){
          float h1 = 0.084 + 0.036 * ridge( az, 1.0 ), h2 = 0.049 + 0.020 * ridge( az * 2.0, 4.0 ); float ma = abs( az + 2.35 ); float mt = 0.150 / ( 1.0 + pow( max( ma - 0.055, 0.0 ) / 0.20, 1.7 ) ) + 0.0035 * ridge( az * 7.0, 2.0 ) - 0.012; float mk = 1.0-smoothstep(mt-.0016,mt+.0016,el);
          vec3 blue = mix( uFogCol * 0.72, vec3( dot( uFogCol, vec3( 0.33 ) ) ) * vec3( 0.62, 0.72, 0.92 ), 0.6 ); float snow = smoothstep( 0.100, 0.132, el + 0.010 * ridge( az * 9.0, 1.0 ) + 0.005 * ridge( az * 33.0, 3.0 ) ); c = mix( c, mix( mix( fogc, blue, 0.62 ), uFogCol * 0.35 + vec3( 0.62, 0.64, 0.70 ) * ( 0.5 + 0.5 * dot( uFogCol, vec3( 0.33 ) ) ), snow * 0.55 ), mk * smoothstep( 0.0, 0.10, el ) * 0.80 );
          c = mix( c, mix( fogc, blue * 0.92, 0.42 ), 1.0-smoothstep(h1-.0014,h1+.0014,el) ); c = mix( c, mix( fogc, blue * 0.68, 0.67 ), 1.0-smoothstep(h2-.0014,h2+.0014,el) );
          c = mix( c, fogc, 1.0-smoothstep(-.005,.028,el) );
          }
          if(uWet>.01 && el<.34){
            float drift=az+.009*uTime+.12*el;
            float curtain=smoothstep(-.28,.7,ridge(drift*3.,2.)+.19*ridge(drift*17.,3.));
            c=mix(c,uFogCol*vec3(.88,.98,1.12),curtain*uWet*(1.-smoothstep(.04,.34,el))*.63);
          }
          gl_FragColor = vec4( c, 1.0 );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new is(new oc(1,24,16),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.matrixAutoUpdate=!1}set(e,t,n=!1){return this.want===e?(this.gB=t,Promise.resolve()):(this.want=e,py(e).catch(()=>null).then(r=>{this.want===e&&(r?n||!hy.tSkyB.value?(hy.tSkyA.value=hy.tSkyB.value=r,this.gA=this.gB=t,this.k=1):(this.k<.5||(hy.tSkyA.value=hy.tSkyB.value,this.gA=this.gB),hy.tSkyB.value=r,this.gB=t,this.k=0):this.want=``)}))}update(e){this.k=X(this.k+e/5);let t=this.k*this.k*(3-2*this.k),n=hy.uSky.value;n.x=t,n.y=this.gA,n.z=this.gB,n.w=Y.uTime.value*22e-5}},_y=new Float32Array(526338),vy=new os(_y,513,513,k,h),yy=new os(ty,513,513,w,l);yy.minFilter=yy.magFilter=o;var by={uScanned:{value:0},tH:{value:vy},tLand:{value:yy},uBodyN:{value:0},uBody:{value:Array.from({length:17},()=>new Sn(0,0,1,0))},uRing:{value:Array.from({length:4},()=>new Sn(0,0,0,0))},uHush:{value:0},uWell:{value:Array.from({length:4},()=>new Sn(0,0,0,-99))}},xy=`uniform sampler2D tLand; uniform float uGreen; uniform vec4 uBloom;
vec4 landAt( vec2 p ) { return texture( tLand, ( p + 256.5 ) / 513.0 ); }
float h21( vec2 p ) { p = fract( p * vec2( 123.34, 345.45 ) ); p += dot( p, p + 34.345 ); return fract( p.x * p.y ); }
/** 這裡多綠：全域季節、從某處擴散的雨後新綠 */
float greenAt( vec2 p ) { if(uBloom.z<0. && (uGreen==0. || uGreen==1.))return uGreen; float n = sin( p.x * 0.21 + sin( p.y * 0.17 ) * 2.0 ) * sin( p.y * 0.19 + sin( p.x * 0.13 ) * 2.0 ); float b = uBloom.z < 0.0 ? 0.0 : 1.0 - smoothstep( uBloom.z - uBloom.w, uBloom.z, distance( p, uBloom.xy ) + n * 4.0 ); return clamp( max( uGreen + n * 0.16 * uGreen * ( 1.0 - uGreen ) * 4.0, b ), 0.0, 1.0 ); }`,Sy=`
uniform highp sampler2D tH;
${xy}
vec2 hAt( vec2 p ) { vec2 q = clamp( p + 256.0, 0.0, 512.0 - 0.01 ); ivec2 i = ivec2( q ); vec2 f = q - vec2( i ); vec2 b = texelFetch( tH, i + ivec2( 1, 0 ), 0 ).xy, c = texelFetch( tH, i + ivec2( 0, 1 ), 0 ).xy;
  bool high=f.x+f.y>=1.;
  vec2 corner=texelFetch(tH,i+(high?ivec2(1):ivec2(0)),0).xy;
  if(high)f=1.-f.yx;
  return corner+(b-corner)*f.x+(c-corner)*f.y; }
`,Cy=`vec3 grassTint( float g, float v ) { return mix( mix( vec3( 0.52, 0.355, 0.130 ), vec3( 0.66, 0.50, 0.235 ), v ), mix( vec3( 0.118, 0.168, 0.034 ), vec3( 0.250, 0.300, 0.078 ), v ), g ); }`,wy=ty.slice(),Ty;new td,new U;var Ey=e=>{Ty=e};function e2(e,t,n,r){let i=Math.max(0,Math.floor(e+256)-1),a=Math.max(0,Math.floor(t+256)-1),o=Math.min(512,Math.ceil(n+256)+1),s=Math.min(512,Math.ceil(r+256)+1),c=o-i+1,l=s-a+1;if(c<1||l<1)return;if(c*l>256&&Ty.properties.get(yy).__webglTexture){for(let e=a;e<=s;e+=12)for(let t=i;t<=o;t+=12)e2(t-256+1,e-256+1,Math.min(t+11,o)-256-1,Math.min(e+11,s)-256-1);return}let u=!1,d=!1;for(let e=a;e<=s;e++)for(let t=i;t<=o;t++){let n=e*513+t,r=n*4;if((wy[r+2]!==ty[r+2]||wy[r+3]!==ty[r+3])&&(wy[r+2]=ty[r+2],wy[r+3]=ty[r+3],d=!0),_y[n*2]!==ey[n]){u=!0,_y[n*2]=ey[n];let e=ey[n-1]??0,t=ey[n+1]??0,r=ey[n-513]??0,i=ey[n+513]??0,a=t-e,o=i-r,s=1/Math.hypot(a,2,o);ty[n*4]=Math.round((-a*s*.5+.5)*255),ty[n*4+1]=Math.round((-o*s*.5+.5)*255)}}if(!u&&!d)return;let f=Ty.getContext();for(let[e,t,n,r]of[[vy,_y,f.RG,f.FLOAT],[yy,ty,f.RGBA,f.UNSIGNED_BYTE]]){if(e===vy&&!u)continue;let o=Ty.properties.get(e).__webglTexture;o?(Ty.state.activeTexture(f.TEXTURE0),Ty.state.bindTexture(f.TEXTURE_2D,o),f.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,!1),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.pixelStorei(f.UNPACK_ROW_LENGTH,513),f.pixelStorei(f.UNPACK_SKIP_PIXELS,i),f.pixelStorei(f.UNPACK_SKIP_ROWS,a),f.texSubImage2D(f.TEXTURE_2D,0,i,a,c,l,n,r,t),f.pixelStorei(f.UNPACK_ROW_LENGTH,0),f.pixelStorei(f.UNPACK_SKIP_PIXELS,0),f.pixelStorei(f.UNPACK_SKIP_ROWS,0)):e.needsUpdate=!0}}var t2=[[1,32,0],[2,64,32],[4,128,64],[8,192,128],[16,448,192]],n2=class{mesh;mat;constructor(){let e=[],t=[],n=[];for(let[r,i,a]of t2){let o=i*2/r,s=new Map,c=(n,a)=>{let c=a*(o+1)+n,l=s.get(c);if(l===void 0){l=e.length/3,s.set(c,l),e.push(-i+n*r,0,-i+a*r);let u=(n===0||n===o)&&a%2?[0,r]:(a===0||a===o)&&n%2?[r,0]:[0,0];t.push(u[0],u[1])}return l};for(let e=0;e<o;e++)for(let t=0;t<o;t++){let o=-i+(t+.5)*r,s=-i+(e+.5)*r;if(Math.max(Math.abs(o),Math.abs(s))<a)continue;let l=c(t,e),u=c(t+1,e),d=c(t,e+1),f=c(t+1,e+1);n.push(l,d,u,u,d,f)}}let r=new ro;r.setAttribute(`position`,new K(e,3)),r.setAttribute(`aD`,new K(t,2)),r.setIndex(n),r.setAttribute(`normal`,new K(new Float32Array(e.length),3)),r.boundingSphere=new Sa(new W,1e5);let i=this.mat=new _c({color:0xffffff});s_(i,{key:`terrain`,field:`ground`,uniforms:{...by,...sv,...hy,uOrg:this.org},vertPars:`${Sy} attribute vec2 aD; uniform vec2 uOrg; uniform vec4 uBody[17]; uniform int uBodyN; varying float vSh;`,vertNormal:`objectNormal = vec3(0.0, 1.0, 0.0);`,vert:`vec2 w = position.xz + uOrg; ivec2 cell=ivec2(w)+ivec2(256), ofs=ivec2(aD); vec2 hh=texelFetch(tH,clamp(cell+ofs,ivec2(0),ivec2(512)),0).xy; if(aD.x+aD.y>0.)hh=.5*(hh+texelFetch(tH,clamp(cell-ofs,ivec2(0),ivec2(512)),0).xy); transformed = vec3( w.x, hh.x, w.y ); vSh = hh.y;
        for ( int i = 0; i < uBodyN; i ++ ) { vec4 b = uBody[ i ]; vec2 d = w - b.xy; float q = dot( d, d ) / ( b.z * b.z ); vSh *= 1.0 - b.w * max( 0.0, 1.0 - q ); }`,fragPars:`${xy} ${Cy} ${my} uniform mediump sampler2DArray tCol, tNrm; uniform vec4 uRing[4]; uniform float uHush,uScanned; uniform vec4 uWell[4]; varying float vSh; vec3 gN;`,frag:[[`#include <map_fragment>`,`
        vec2 p = vFogW.xz; vec4 L = landAt( p ); float dist = length( vFogW - cameraPosition ); vec2 warp=vec2(sin(p.y*.87+p.x*.17),cos(p.x*.7-p.y*.33));
        vec2 u1=(p+.19*warp)/2.9, u2=mat2(.8,.6,-.6,.8)*p/11.7;
        vec2 dx=dFdx(u1),dy=dFdy(u1);
        vec3 macro=texture(tCol,vec3(u2,0.)).rgb;
        float big=clamp(dot(macro,vec3(.68,1.4,.6)),.18,1.4);
        float bz=L.b*1.7+(big-.53)*.27;
        float gr=greenAt(p)*(1.-.32*smoothstep(.25,.7,bz));
        // A clearing with short grass is still turf. Only worn trails and banks expose mud.
        float bare=smoothstep(.34,.70,bz+.055*warp.x);
        float wl = p.y < -60.0 ? ${_v.river} : p.x < 0.0 ? ${_v.pond} : -9.0;
        float wetB=1.-smoothstep(.02,.72,vFogW.y-wl);
        for(int i=0;i<4;i++)if(uWell[i].z>0.){
          float q=distance(p,uWell[i].xy)/uWell[i].z;
          wetB=max(wetB,(1.-smoothstep(.74,1.19,q+.035*warp.x))*.98);
        }
        float mud=max(wetB*smoothstep(.44,.73,bz),smoothstep(1.02,1.44,bz)*(.17+.83*uWet));
        bare=max(bare,smoothstep(.0,.32,mud));
        // A single C + NR pair on uninterrupted plains. Only transition bands read a second pair.
        float layer=mud>.001?2.:1.;
        float base=layer==1.?bare:1.-mud;
        float hS=.5,hC=.5;vec3 soil=macro,cover=macro; vec4 nS=vec4(.5,.5,.8,.5),nC=nS;
        if(base>.005){
          vec4 dry=textureGrad(tCol,vec3(u1,0.),dx,dy);soil=dry.rgb;hS=dry.a;
          nS=textureGrad(tNrm,vec3(u1,0.),dx,dy);
        }
        if(base<.995){
          float sc=layer==1.?1.38:.94;
          vec4 top=textureGrad(tCol,vec3(u1*sc,layer),dx*sc,dy*sc);cover=top.rgb;hC=top.a;
          nC=textureGrad(tNrm,vec3(u1*sc,layer),dx*sc,dy*sc);
        }
        base=clamp(base+mix(nS.a-nC.a,hS-hC,uScanned)*base*(1.-base)*1.2,0.,1.);
        vec4 ns=mix(nC,nS,base);
        gr = max( gr, ( 1.0 - smoothstep( 0.4, 2.4, vFogW.y - wl ) ) * 0.55 );
        float tl=dot(cover,vec3(.92,1.66,.42));
        vec3 turf=grassTint(gr,clamp(tl*.58,0.,1.))*(.33+.58*tl);
        turf=mix(turf,cover*mix(vec3(1.12,1.02,.91),vec3(.61,1.06,.44),gr),uScanned*.78);
        vec3 c=mix(layer==1.?turf:cover*vec3(.86,.77,.68),soil*vec3(.97,.88,.78),base);
        c*=(.76+.39*big)*mix(.82+.32*ns.a,.44+.56*ns.a,uScanned);
        float w_ = max( wetB, uWet * 0.75 ); c *= mix( vec3( 1.0 ), vec3( 0.42, 0.36, 0.32 ), w_ * ( 0.4 + 0.6 * max( bare, mud ) ) );
        vec2 nd = ns.rg * 2.0 - 1.0; float nk = 1.0 - smoothstep( 6.0, 60.0, dist ); vec2 nl = L.rg * 2.0 - 1.0; gN = normalize( vec3( nl.x + nd.x * 0.75 * nk, sqrt( max( 0.05, 1.0 - dot( nl, nl ) ) ), nl.y + nd.y * 0.75 * nk ) );
        float pool=0.;
        if(uWet>.01 && dist<48.)pool=uWet*smoothstep(.24,.54,bare*.25+(1.-big)*.58+.14*warp.x+.08*warp.y-.09*ns.a)
          *(1.-smoothstep(.06,.18,length(nl)))*(1.-smoothstep(22.,48.,dist));
        if(pool>.01){
          vec2 cell=p*1.36;
          float seed=h21(floor(cell)),age=fract(uTime*1.23+seed*19.);
          vec2 r=fract(cell)-.5+.13*vec2(sin(seed*41.),cos(seed*62.));
          float radius=length(r),band=(radius-age*.34)*66.;
          float ripple=sin(band)*(1.-smoothstep(.0,6.,abs(band)))*(1.-age);
          vec2 tilt=r*(ripple*.19/max(radius,.035))+.018*nd;
          gN=normalize(mix(gN,vec3(tilt.x,1.,tilt.y),pool*.98));
          c+=vec3(.11,.12,.13)*max(0.,ripple)*pool;
          c*=1.-.5*pool;
        }
        diffuseColor.rgb = c * vSh;`],[`#include <emissivemap_fragment>`,`{ vec3 V_ = normalize( cameraPosition - vFogW ), H_ = normalize( V_ + uSunDir ); if(w_>0.){float sp = pow( max( dot( gN, H_ ), 0.0 ), mix(150.,24.,ns.b) ) * w_ * ( 0.4 + bare ) * 0.35; totalEmissiveRadiance += uFogSun * sp; totalEmissiveRadiance += uFogCol * w_ * max( bare, mud ) * 0.10 * pow( 1.0 - max( dot( V_, gN ), 0.0 ), 4.0 );}
          if(pool>.01){
            vec3 ref=reflect(-V_,gN);ref.y=abs(ref.y);
            vec3 env=mix(uFogCol,skyCol(ref,2.),smoothstep(.02,.27,ref.y));
            totalEmissiveRadiance+=env*pool*(.21+.56*pow(1.-saturate(dot(V_,gN)),3.))*vSh;
          }
          for ( int i = 0; i < 4; i ++ ) if ( uRing[ i ].w > 0.0 ) { float q = distance( p, uRing[ i ].xy ) - uRing[ i ].z; totalEmissiveRadiance += vec3( 1.0, 0.72, 0.36 ) * uRing[ i ].w * ( exp( - q * q * 9.0 ) + 0.35 * exp( - ( q + 0.9 ) * ( q + 0.9 ) * 9.0 ) ) * ( 0.65 + 0.7 * ns.a ); } }`]]});let a=this.mesh=new is(r,i);a.frustumCulled=!1,a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.renderOrder=2}org={value:new U};update(e,t){this.org.value.set(Math.round(e/16)*16,Math.round(t/16)*16)}},r2={uEyeA:{value:new W},uEyeB:{value:new W},uPushN:{value:0}},i2=[{n:2180,R:17,blades:9,seg:2,w:.0055,near:0,far:8.5,push:!0,fwd:5.4},{n:3480,R:46,blades:7,seg:1,w:.012,near:7,far:23,push:!0,fwd:15},{n:2520,R:120,blades:4,seg:1,w:.046,near:20,far:60,push:!1,fwd:40}],a2=class{q;seeds;push={value:Y.uPush.value.slice()};pushN={value:0};x=0;z=0;rx=0;rz=0;fx=0;fz=0;span=0;count=-1;heads=new Int16Array(12);next;ids;constructor(e,t){this.q=e,this.seeds=t,this.next=new Int16Array(e.n),this.ids=new ss(new Uint16Array(e.n),1).setUsage(mt)}update(e,t,n){let{R:r,far:i,near:a}=this.q,{x:o,z:s}=e.position,c=e.matrixWorldInverse.elements;if(this.q.push){let e=0;for(let t=0;t<r2.uPushN.value;t++){let n=Y.uPush.value[t],r=n.w+.66,c=(n.x-o)**2+(n.z-s)**2;c<=(i+r)**2&&c>=Math.max(0,a*.8-r)**2&&(this.push.value[e++]=n)}this.pushN.value=e}let l=c[0],u=c[8],d=-c[2],f=-c[10],p=1.15/e.projectionMatrix.elements[0],m=i*.07;if(t===this.count&&p===this.span&&Math.hypot(o-this.x,s-this.z)+i*Math.max(Math.hypot(l-this.rx,u-this.rz),Math.hypot(d-this.fx,f-this.fz))<m)return;this.x=o,this.z=s,this.rx=l,this.rz=u,this.fx=d,this.fz=f,this.span=p,this.count=t;let h=m+.01,g=i-h,_=(i+h)**2,v=Math.max(0,a*.8-h)**2,y=this.ids,b=this.seeds,x=this.heads,S=this.next;x.fill(-1);for(let e=t-1;e>=0;e--){let t=b[4*e]*r-o,n=b[4*e+1]*r-s;t-=r*Math.round(t/r),n-=r*Math.round(n/r);let a=t*t+n*n;if(a>_||a<v)continue;if(Math.abs(t)<g&&Math.abs(n)<g){let e=t*d+n*f+h;if(e<-2.5||Math.abs(t*l+n*u)>Math.max(0,e)*p+2.5+h)continue}let c=Math.min(x.length-1,Math.floor(Math.sqrt(a)*x.length/i));S[e]=x[c],x[c]=e}let C=0;for(let e=0;e<x.length;e++)for(let t=x[e];t>=0;t=S[t])y.array[C++]=t;n.instanceCount=C,y.clearUpdateRanges(),C&&(y.addUpdateRange(0,C),y.needsUpdate=!0)}},o2=class{scanned=!1;candidates=[];group=new ti;cen=[];meshes=[];geo=[];constructor(){i2.forEach((e,t)=>{let n=p_(31+t),r=[],i=[],a=[];for(let o=0;o<e.blades;o++){let o=n()*6.283,s=Math.sqrt(n())*[.16,.34,.95][t],c=o+(n()-.5)*1.6,l=r.length/3,u=.4+n()*.75,d=+(n()<.28);for(let t=0;t<=e.seg;t++){let n=t/e.seg,f=t===e.seg;for(let e of f?[0]:[-1,1])r.push(e*(1-n*.86),n,d),i.push(Math.cos(o)*s,Math.sin(o)*s,c,u);if(t>0){let e=l+(t-1)*2;f?a.push(e,e+1,e+2):a.push(e,e+1,e+2,e+2,e+1,e+3)}}}if(t===0){let e=r.length/3;for(let[e,t]of[[0,.78],[-1.8,.88],[1.8,.9],[0,1.035]])r.push(e,t,2),i.push(i[0],i[1],i[2],i[3]);a.push(e,e+1,e+2,e+1,e+3,e+2)}let o=new cu;o.setAttribute(`position`,new K(r,3)),o.setAttribute(`normal`,new K(new Float32Array(r.length).map((e,t)=>+(t%3==1)),3)),o.setAttribute(`aB`,new K(i,4)),o.setIndex(a);let s=new Float32Array(i.length/2);for(let e=0;e<i.length;e+=4){let t=Math.fround(i[e+2]);s[e/2]=Math.cos(t),s[e/2+1]=Math.sin(t)}o.setAttribute(`aHeading`,new ga(s,2));let c=Math.ceil(e.n/128),l=new Float32Array(128*c*4),u=Math.ceil(Math.sqrt(e.n));for(let t=0;t<e.n;t++)l[t*4]=(t%u+.1+n()*.8)/u,l[t*4+1]=(Math.floor(t/u)+.1+n()*.8)/Math.ceil(e.n/u),l[t*4+2]=n(),l[t*4+3]=n();for(let t=e.n-1;t>0;t--){let e=n()*(t+1)|0;for(let n=0;n<4;n++){let r=l[t*4+n];l[t*4+n]=l[e*4+n],l[e*4+n]=r}}let d=new os(l,128,c,w,h);d.needsUpdate=!0;let f=new a2(e,l);this.candidates.push(f),o.setAttribute(`aSeed`,f.ids),o.instanceCount=0,o.boundingSphere=new Sa(new W,1e5);let p={value:new U};this.cen.push(p);let m=new _c({side:2}),g=`grassTint(clamp(vG.y-(vG.z-.5)*.22*step(.02,vG.y),0.,1.),vG.z)`,_=`flat varying vec4 vLight; flat varying vec3 vGN; varying vec4 vG; varying float vFl; ${t===0?`flat varying vec3 vTint;`:``}`;s_(m,{key:`grass`+t,field:`grass`,noShadow:t!==0,uniforms:{...by,...r2,uCen:p,tSeeds:{value:d},uPush:f.push,uPushN:f.pushN},vertPars:`${Sy} ${t_} ${_} ${t===0?Cy:``} uniform vec3 uSunDir; attribute vec4 aB; attribute vec2 aHeading; attribute float aSeed; uniform highp sampler2D tSeeds; uniform vec2 uCen; uniform vec4 uPush[17]; uniform vec3 uEyeA, uEyeB; uniform int uPushN;`,vertNormal:``,vert:`
          int seedId = int( aSeed ); vec4 aI = texelFetch( tSeeds, ivec2( seedId % 128, seedId / 128 ), 0 );
          const float R = ${e.R.toFixed(1)}; vec2 c0 = aI.xy * R; c0 += floor( ( uCen - c0 ) / R + 0.5 ) * R; float d0 = distance( c0, cameraPosition.xz );
          /* 看不到的草叢（鏡頭外、太遠、太近）整叢跳過，後面的計算都省下 */ vec3 vc = ( viewMatrix * vec4( c0.x, cameraPosition.y, c0.y, 1.0 ) ).xyz; bool on_ = -vc.z > -2.5 && abs( vc.x ) < max( 0.0, -vc.z ) / projectionMatrix[ 0 ][ 0 ] * 1.15 + 2.5 && d0 < ${e.far.toFixed(1)}${e.near>0?` && d0 > ${(e.near*.8).toFixed(1)}`:``};
          vLight=vec4(0.); vG = vec4( 0.0 ); vFl = 0.0; vGN = vec3( 0.0, 1.0, 0.0 ); vNormal = vec3( 0.0, 1.0, 0.0 ); transformed = vec3( 0.0, -500.0, 0.0 ); if ( on_ ) {
          vec4 L = landAt( c0 ); float g_ = greenAt( c0 ); L.a = max( L.a, 0.26 * g_ * (1.0-smoothstep(.42,.60,L.b)) ); float gh = L.a * 1.8;
          float hh = gh * ( 0.55 + 0.75 * aI.z ) * aB.w * ( 1.0 + 0.45 * g_ ); hh *= smoothstep( 0.03, 0.12, L.a ) * ${e.near>0?`smoothstep( ${(e.near*.8).toFixed(1)}, ${(e.near*1.25).toFixed(1)}, d0 )`:`1.0`} * ( 1.0 - smoothstep( ${(e.far*.75).toFixed(1)}, ${e.far.toFixed(1)}, d0 ) );
          hh *= step( 0.35 - gh, aI.w );
          /* 視線和踩踏只會壓低葉片，已經過矮的不用再取樣地形、算風和推力 */
          if ( hh >= 0.0199 ) {
          float tall = smoothstep( 0.9, 1.5, gh ); vec2 p0 = c0 + aB.xy * ( 1.0 + gh * 0.5 ); vec2 hs = ${t===2?`texelFetch(tH,clamp(ivec2(p0+256.5),ivec2(0),ivec2(512)),0).rg`:`hAt(p0)`};
          /* 視線：鏡頭到主角中間的草不高過那條線 */
          vec2 ab = uEyeB.xz - uEyeA.xz; float ta = clamp( dot( p0 - uEyeA.xz, ab ) / max( dot( ab, ab ), 1e-3 ), 0.0, 1.0 ), da = distance( p0, uEyeA.xz + ab * ta ), lim = max( 0.05, mix( uEyeA.y - 0.25, uEyeB.y, ta ) - hs.x ); hh = mix( min( hh, lim ), hh, smoothstep( 0.45, 1.25, da ) ); hh *= smoothstep( 0.25, 0.9, d0 );
          float t = position.y, wv = sin( dot( p0, uWind.xy ) * 0.42 - uTime * 1.7 + aI.z * 1.4 ) * 0.5 + 0.5, gst = sin( dot( p0, uWind.xy ) * 0.07 - uTime * 0.55 ) * 0.5 + 0.5; vec2 bend = uWind.xy * uWind.z * ( 0.18 + 0.75 * wv * gst ) + aHeading * ( 0.22 + 0.30 * aI.w );
          ${e.push?`for ( int i = 0; i < uPushN; i ++ ) { vec4 b = uPush[ i ]; vec2 e = p0 - b.xz; float l2=dot(e,e); if(l2<b.w*b.w){ float f=1.-smoothstep(.26*b.w*b.w,b.w*b.w,l2); bend+=e*inversesqrt(max(l2,.0025))*f*2.6; hh *= 1.0 - 0.45 * f; } }`:``}
          float cv = t * t; vec2 off = bend * cv * hh * 0.62; float yy = hh * t * ( 1.0 - 0.32 * cv * min( dot(bend,bend), 2.2 ) );
          float sw = ${e.w.toFixed(3)} * ( 0.75 + 0.5 * aI.z ) * ( 1.0 + gh * 0.35 ) * (1.0+.12*tall); vec2 toC = normalize( cameraPosition.xz - p0 ), sd = vec2( - toC.y, toC.x ); sd = normalize( mix( sd, vec2(-aHeading.y,aHeading.x), 0.45 ) );
          transformed = vec3( p0.x + off.x + sd.x * position.x * sw, hs.x + yy - 0.02, p0.y + off.y + sd.y * position.x * sw ); if ( hh < 0.02 ) transformed = vec3( 0.0, -500.0, 0.0 );
          vG = vec4( t, g_, fract( aI.z * 7.13 + aB.z ), hs.y * mix( 0.40 + 0.18 * float( ${t} ), 1.0, smoothstep( 0.0, 0.85, t ) ) ); vec2 nl = L.rg * 2.0 - 1.0; vFl = position.z>1.5 ? .43+.23*sin(89.*t) : step( 0.80, aI.w ) * position.z * smoothstep( 0.72, 0.95, g_ ) * step( 0.9, t ); vGN = normalize( vec3( nl.x, 1.0, nl.y ) + vec3( bend.x, 0.0, bend.y ) * 0.35 + vec3( sd.y, 0.0, - sd.x ) * ( aI.w - 0.5 ) * 0.9 ); vLight=vec4(amb6(vGN),saturate(dot(vGN,uSunDir)));
          } }
          ${t===0?`vTint=`+g+`;`:``}`,fragPars:`${t===0?``:Cy} ${_}`,frag:[[`#include <map_fragment>`,`vec3 gc = ${t===0?`vTint`:g}; gc = mix( gc, gc * vec3( 1.22, 1.08, 0.86 ) + 0.03, smoothstep( 0.55, 1.0, vG.x ) * ( 1.0 - vG.y * 0.7 ) ); gc = mix( gc, mix( vec3( 0.80, 0.78, 0.66 ), vec3( 0.80, 0.52, 0.10 ), step( 0.55, vG.z ) ), smoothstep( 0.25, 0.55, vFl ) ); diffuseColor.rgb = gc * vG.w * mix( 1.0, 0.72, uWet );`],[`#include <emissivemap_fragment>`,`{ vec3 vd = normalize( vFogW - cameraPosition ); float b = pow( max( dot( vd, uSunDir ), 0.0 ), 4.0 ); float rough=mix(.76,.38,uWet)*(.86+.14*vG.z); totalEmissiveRadiance+=uFogSun*pow(saturate(dot(vGN,normalize(uSunDir-vd))),mix(36.,9.,rough))*.045*vG.x; totalEmissiveRadiance += diffuseColor.rgb * uFogSun * b * smoothstep( 0.1, 0.9, vG.x ) * 1.1; }`]]});let v=new is(o,m);v.frustumCulled=!1,v.receiveShadow=t===0,v.matrixAutoUpdate=!1,v.renderOrder=-2+t,this.meshes.push(v),this.geo.push(o),this.group.add(v)})}update(e,t,n,r,i,a){for(let o=0;o<i2.length;o++){let s=this.scanned&&o===0?.16:1,c=i2[o];this.cen[o].value.set(t+r*c.fwd,n+i*c.fwd),this.candidates[o].update(e,Math.floor(c.n*s*this.k*(o?1:a)),this.geo[o])}}tier(e){this.k=[1,.7,.45][e]??.45}k=1},s2=[`dried_muddy_ground_3dc6`,`savanna_dry_grass_4d36`,`muddy_ground_a64a`],c2=[`tall_grass_d0e4`,`tall_grass_cce0`,`granite_rock_01d4`,`grassland_african_ground_formation_sand_large_b120`,`horse_manure_1a0e`,`animal_skull_9d01`,`dead_tree_1b9a`],l2=[11,12,48,24,15,16,75],u2=[65,101,26,6,5,3,8],d2=[19500,2e4,13500,5600,4700,6800,8800],f2=(e,t,n,r,i,a=0)=>({id:e,x:t,z:n,s:r,yaw:i,tilt:a,d:0,lod:2});function p2(e,t){let n=p_(Math.imul(e,19349663)^Math.imul(t,73856093)^121),r=[],i=()=>n()*8,a=e*8,o=t*8;function s(e,t,i,a){iy(t,i)>.015||r.push(f2(e,t,i,a,n()*f_,(n()-.5)*(e===2?.46:.12)))}for(let e=0;e<12;e++){let e=a+i(),t=o+i(),r=n()*f_,c=2+Math.floor(n()*4);for(let i=0;i<c;i++){let a=Math.sqrt(n())*.97,o=e+Math.cos(r+i*2.4)*a,c=t+Math.sin(r+i*2.4)*a;ry(o,c)>.045&&s(n()<.38?0:1,o,c,.48+n()*.69)}}if(n()<.77){let e=a+i(),t=o+i(),r=.1+.19*n(),c=n()*f_;s(2,e,t,r);for(let i=1;i<5;i++){let a=.15+n()**2*1.3;s(2,e+Math.cos(c+i*2.4)*a,t+Math.sin(c+i*2.4)*a,r*(.12+.65*n()))}n()<.55&&s(3,e+.52,t-.33,.34+.46*n())}return r}var m2=class{tris;cells=new Map;fixed=function(){let e=[],t=p_(7521),n=[Z.birth,Z.mom,Z.twig,Z.grass0,Z.mudbath,[-72,65],[-30,80],Z.ring,[40,82],[63,55],Z.knoll,Z.lost,[122,60],Z.dig,[100,-50],Z.fordN,Z.fordS,[9,-146],Z.snag,Z.tree];for(let r=1;r<n.length;r++){let[i,a]=n[r-1],o=n[r][0]-i,s=n[r][1]-a,c=Math.hypot(o,s);for(let n=1+t()*2;n<c;n+=5+t()*8){let r=(t()<.5?-1:1)*(2.1+t()*2.5),l=i+(o*n-s*r)/c,u=a+(s*n+o*r)/c;if(iy(l,u)>.01)continue;let d=t()<.32?5:4;e.push(f2(d,l,u,.78+t()*.58,t()*f_,.18*(t()-.5))),t()<.54&&e.push(f2(3,l-.57,u+.41,.45+t()*.44,t()*f_))}}for(let n of sy)if(n.k===`rock`||n.k===`mound`){e.push(f2(2,n.x,n.z,n.S,n.yaw,.28*(t()-.5)));for(let r=0;r<3;r++){let r=t()*f_,i=n.S*(.6+t()*.65);e.push(f2(2,n.x+i*Math.sin(r),n.z+i*Math.cos(r),n.S*(.15+.31*t()),r,.12))}}for(let[n,r]of[[-143,126],[-117,99],[-77,66],[14,101],[69,59],[130,26],[62,-89],[4,-151],[-41,-192]])e.push(f2(6,n,r,.52+.43*t(),t()*f_,(t()-.5)*.35));return e}();candidates=c2.map(()=>[]);selected=[];constructor(e){this.tris=e}update(e,t,n,r){this.selected.length=0;for(let e of this.candidates)e.length=0;let i=i=>{let a=i.x-e,o=i.z-t,s=a*a+o*o,c=i.id;if(s>l2[c]**2)return;let l=Math.sqrt(s);a*n+o*r<l*.42-(c===6?4:c===3?3:1.6)||(i.d=l,this.candidates[c].push(i))},a=Math.floor(e/8),o=Math.floor(t/8);this.cells.size>165&&this.cells.clear();for(let e=a-3;e<=a+3;e++)for(let t=o-3;t<=o+3;t++){let n=e*1024+t,r=this.cells.get(n);r||(r=p2(e,t),this.cells.set(n,r));for(let e of r)i(e)}for(let e of this.fixed)i(e);for(let e=0;e<c2.length;e++){let t=this.candidates[e];t.sort((t,n)=>e===2?t.d-(t.s>=.35?16:0)-(n.d-(n.s>=.35?16:0)):t.d-n.d);let n=0,r=0;for(let i of t){let t=i.d/Math.max(.36,i.s),a=t<(e===6?11:3.4)?0:t<(e===6?23:5.3)?1:2;for(;a<2&&n+this.tris[e][a]>d2[e]*.62;)a++;if(n+this.tris[e][a]>d2[e]||r>=u2[e])break;n+=this.tris[e][a],r++,i.lod=a,this.selected.push(i)}}return this.selected}};function h2(e,[t,n],r){let i=e<2;return s_(new gc({map:t,normalMap:n,side:i?2:0,alphaTest:i?.26:0,alphaToCoverage:i,roughness:1}),{key:`savanna-`+e,field:i?`dielectric`:void 0,uniforms:{...by,...r2,tCol:{value:r}},vertPars:Sy+`
      attribute float wind; varying vec3 vBase;
      uniform vec4 uPush[17];uniform int uPushN;uniform vec3 uEyeA,uEyeB;`,vert:`
      vec3 root=instanceMatrix[3].xyz;
      vec3 world=(instanceMatrix*vec4(position,1.)).xyz;
      float h=hAt(world.xz).x;
      float seed=h21(root.xz);
      vBase=vec3(world.y-h,seed,greenAt(root.xz));
      `+(i?`
        vec4 land=landAt(root.xz);
        float growth=clamp(max(land.a*1.51,vBase.z*.38*(1.-smoothstep(.4,.69,land.b))),.09,1.05);
        vec2 line=uEyeB.xz-uEyeA.xz;
        float t=clamp(dot(root.xz-uEyeA.xz,line)/max(dot(line,line),.001),0.,1.);
        float nearLine=distance(root.xz,uEyeA.xz+line*t);
        float d=distance(root.xz,cameraPosition.xz);
        growth*=smoothstep(.48,1.42,d)*(1.-smoothstep(7.4,11.,d))*mix(.16,1.,smoothstep(.35,1.34,nearLine));
        float wave=sin(dot(root.xz,uWind.xy)*1.9-uTime*2.+seed*.8);
        vec2 bend=uWind.xy*uWind.z*(.27+.17*wave+.07*sin(uTime*3.+world.z*6.));
        for(int i=0;i<uPushN;i++){
          vec4 b=uPush[i];vec2 offset=world.xz-b.xz;
          float q=dot(offset,offset),reach=b.w*b.w+.22;
          if(q>=reach)continue;
          float hit=1.-smoothstep(.09,reach,q);
          bend+=offset*inversesqrt(max(q,.01))*hit*.89;
          growth*=1.-.81*hit;
        }
        // Collapse the whole clump at the visibility limit, including its wind offset.
        if(growth<.035){transformed=vec3(0.,-20.,0.);bend=vec2(0.);}
        transformed.y*=max(.1,growth);
        transformed.y+=clamp(h-root.y,-.18,.18)/max(.01,length(instanceMatrix[1].xyz))-.025;
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,bend),dot(instanceMatrix[2].xz,bend))*wind*wind*min(1.,growth*2.);
        vBase.x=transformed.y;
      `:e===3?`
        vec2 edge=position.xz/vec2(3.,1.15);
        float skirt=smoothstep(.36,.94,max(abs(edge.x),abs(edge.y)));
        float relief=position.y*.51-.057-.105*skirt;
        transformed.y=(h-root.y)/length(instanceMatrix[1].xyz)+relief;
        vBase.x=relief;
      `:e===4?`
        transformed.y+=(h-root.y)/max(.01,length(instanceMatrix[1].xyz))-.019;
        vBase.x=transformed.y;
      `:``),fragPars:(e===3?Sy:``)+`varying vec3 vBase;uniform highp sampler2DArray tCol;`,frag:[[`#include <map_fragment>`,`#include <map_fragment>
        float base=smoothstep(-.02,${i?`.36`:e===3||e===4?`.054`:`.145`},vBase.x);
        diffuseColor.rgb*=(.87+.23*vBase.y)*(1.-.36*uWet);
        `+(i?`
          // The two cutouts have dark, prefiltered RGB at their margins. Retain
          // the scan's tonal detail, but light thin leaves from both sides.
          float bladeLight=dot(diffuseColor.rgb,vec3(.22,.68,.10));
          float vitality=clamp(.15+.76*vBase.z+.18*(vBase.y-.5),0.,1.);
          vec3 straw=mix(vec3(.53,.378,.112),vec3(.195,.306,.062),vitality);
          diffuseColor.rgb=straw*(.56+min(1.2,5.8*bladeLight))*(.69+.31*base)*(1.-.28*uWet);
        `:e===3?`
          vec2 p=vFogW.xz;
          vec2 warp=vec2(sin(p.y*.87+p.x*.17),cos(p.x*.7-p.y*.33));
          vec2 st=(p+.19*warp)/2.9;
          vec2 dx=dFdx(st),dy=dFdy(st);
          float bare=smoothstep(.34,.70,landAt(p).b*1.7);
          vec3 local=vec3(0.);
          if(bare>0.)local=bare*textureGrad(tCol,vec3(st,0.),dx,dy).rgb*vec3(.97,.88,.78);
          if(bare<1.)local+=(1.-bare)*textureGrad(tCol,vec3(st*1.38,1.),dx*1.38,dy*1.38).rgb*vec3(1.12,1.02,.91);
          float sand=clamp(dot(diffuseColor.rgb,vec3(2.,5.,1.)),.82,1.14);
          diffuseColor.rgb=local*mix(.92,sand,base*.32)*(1.-.43*uWet);
        `:`
          if(base<.995){
            vec3 soil=textureLod(tCol,vec3(vFogW.xz/2.9,0.),2.).rgb;
            diffuseColor.rgb=mix(soil*vec3(.64,.53,.44),diffuseColor.rgb,.38+.62*base);
          }
        `)+(e===5?`diffuseColor.rgb*=vec3(.73,.65,.53);`:e===6?`
          float rub=(1.-smoothstep(.23,.57,abs(vBase.x-1.26+.11*sin(vFogW.x*15.)+.09*sin(vFogW.z*22.))));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.188,.075),rub*.42);
        `:``)],[`#include <roughnessmap_fragment>`,`
        vec4 detail=texture2D(normalMap,vNormalMapUv);
        float roughnessFactor=clamp(detail.b*(1.-uWet*.48),.18,1.);
        diffuseColor.rgb*=.46+.54*detail.a;`],[`#include <normal_fragment_maps>`,`
        vec2 xy=(detail.rg*2.-1.)*${i?`.23`:e===3?`.18`:`1.`};
        normal=normalize(tbn*vec3(xy,sqrt(max(.02,1.-dot(xy,xy)))));
        ${i?`normal=normalize(normal*.42+mat3(viewMatrix)*vec3(0.,.86,0.));`:``}`]]})}var g2=new er,_2=new ur,v2=new W,y2=new er,b2=class{batches;group=new ti;distribution;contacts;x=1e6;z=1e6;dx=0;dz=0;tilt=-1;constructor(e){this.batches=e,this.distribution=new m2(e.map(e=>e.map(e=>e.geometry.index.count/3)));let t=new mc({uniforms:{...by},transparent:!0,depthWrite:!1,vertexShader:Sy+`varying vec2 p;void main(){
        p=position.xz;vec4 w=instanceMatrix*vec4(position,1.);w.y=hAt(w.xz).x+.009;
        gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 p;void main(){
        float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.042,.022,.012,a*a*.55);}`});this.contacts=new hs(new ac(2,2,3,3).rotateX(-Math.PI/2),t,64);for(let t of[...e.flat(),this.contacts])t.frustumCulled=!1,t.count=0,t.visible=!1,this.group.add(t)}update(e,t,n,r,i,a=!1){let o=i?.lean??-1;if(!(!a&&o===this.tilt&&Math.abs(e-this.x)+Math.abs(t-this.z)<.34&&Math.abs(n-this.dx)+Math.abs(r-this.dz)<.07)){this.x=e,this.z=t,this.dx=n,this.dz=r,this.tilt=o;for(let e of this.group.children)e.count=0;for(let i of this.distribution.update(e,t,n,r)){let e=i.id,t=this.batches[e][i.lod],n=i.s,r=e===2?.52:e===6?.19:e===5?.042:e<2?.035:0;if(g2.makeRotationFromEuler(_2.set(0,i.yaw,e===3?0:i.tilt,`YXZ`)).scale(v2.setScalar(n)),g2.setPosition(i.x,ny(i.x,i.z)-r*n,i.z),t.setMatrixAt(t.count++,g2),e>=2&&e!==3){let t=n*(e===2?1.29:e===6?.63:e===4?.39:.23);g2.makeRotationY(i.yaw).scale(v2.set(t,1,t*(e===5?1.89:.86))).setPosition(i.x,0,i.z),this.contacts.setMatrixAt(this.contacts.count++,g2)}}if(i){let e=this.batches[6][0];g2.makeRotationY(i.yaw).scale(v2.setScalar(i.S)),g2.premultiply(y2.makeRotationAxis(v2.set(Math.cos(i.yaw),0,-Math.sin(i.yaw)),i.lean)),g2.setPosition(i.x,i.y-.1,i.z),e.setMatrixAt(e.count++,g2)}for(let e of this.group.children)e.visible=e.count>0,e.visible&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0)}}};async function x2(e){let t=await gv(`./scan/elephant-herd.pak`);if(!t)return null;try{let n=await t.groundMaps(s2);await e(n.col),await e(n.nrm);let r=[];for(let[i,a]of c2.entries()){let[o,s]=await Promise.all([t.mapsFor(a),Promise.all([0,1,2].map(e=>t.mesh(a,e)))]);if(await e(o[0]),await e(o[1]),i===6){let e=s[0].attributes.position,t=0,n=0,r=0;for(let i=0;i<e.count;i++)e.getY(i)<.36&&(t+=e.getX(i),n+=e.getZ(i),r++);if(r)for(let e of s)e.translate(-t/r,0,-n/r)}let c=h2(i,o,n.col);r.push(s.map(e=>{let t=new hs(e,c,u2[i]+1);return t.receiveShadow=!0,t.castShadow=(i===6||i===2)&&e!==s[2],t}))}return{maps:n,view:new b2(r)}}catch{return t.dispose(),null}finally{t.finish()}}var S2=[[`gravel`,350,0x9f9382,.082],[`clod`,143,8942167,.057],[`litter`,90,7951933,.053],[`twig`,61,8542257,.195],[`dung`,14,6898720,.14]];function C2(e){if(e===`twig`)return new nc(.025,.061,1.9,4,1,!0).rotateZ(1.48).translate(0,.055,0);if(e===`litter`){let e=new ro,t=[],n=[],r=[];for(let e=0;e<5;e++){let i=e/4,a=[.016,.26,.33,.23,.008][e],o=e*3;for(let e of[-1,0,1])t.push(e*a+.16*i*i,.02+.42*i**4+Math.abs(e)*a*(e<0?.34:.72),2*i-1),n.push(.5+.5*e,i);if(e)for(let e=o;e<o+2;e++)r.push(e-3,e,e+1,e-3,e+1,e-2)}return e.setAttribute(`position`,new K(t,3)),e.setAttribute(`uv`,new K(n,2)),e.setIndex(r),e.computeVertexNormals(),e}if(e===`gravel`||e===`clod`){let t=new oc(1,7,2,0,2*Math.PI,0,1.84),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=1+.13*r*a+.08*a;n.setXYZ(t,r*o+.14*i,(e===`clod`?.37:.31)*i-.032,a*(.69+.09*r))}return t.computeVertexNormals(),t}let t=new ic(1),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e);n.setXYZ(e,t+i*.23+r*.13,r*.71+.22,i*.8+t*.18)}return t.computeVertexNormals(),t}var w2=`
  attribute vec4 aSeed; uniform vec2 centre;
  varying vec3 vGrain;
  vec2 spin(vec2 p){float s=sin(aSeed.w),c=cos(aSeed.w);return mat2(c,s,-s,c)*p;}
`,T2=`
  vec2 root=aSeed.xy+floor((centre-aSeed.xy)/18.+.5)*18.;
  float d=distance(root,cameraPosition.xz);
  float scale=aSeed.z*(1.-smoothstep(6.4,8.8,d));
  vec2 p=root+spin(position.xz)*scale;
`,E2=()=>new ac(2,2).rotateX(-Math.PI/2);function e4(e,t){let n=new cu;for(let t of[`position`,`normal`,`uv`])n.setAttribute(t,e.attributes[t]);return n.setIndex(e.index),n.setAttribute(`aSeed`,new ss(new Float32Array(t),4)),n.instanceCount=t.length/4,n}var t4=class{group=new ti;centre={value:new U};lots=new Map;contact={value:Array.from({length:68},()=>new Sn)};pads;prints;cursor=0;clock=0;elapsed={value:0};level=-1;constructor(){let e=p_(795),t=[],n=(e,t)=>{let n=new is(e,t);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.renderOrder=1,this.group.add(n),n},r={...by,...sv,centre:this.centre};for(let[i,a,o,s]of S2){let c=[];for(let n=0;n<a;n++){let n=e()*6.28,r=e()*18,a=e()*18,o=s*(.34+e()**2*1.16);c.push(r,a,o,n),(i===`twig`||i===`litter`)&&t.push(r,a,o*(i===`twig`?.46:1.05),n)}let l=i===`gravel`||i===`clod`,u=new _c({color:o,side:2});u.forceSinglePass=!0,s_(u,{key:`debris-`+i,uniforms:r,vertPars:Sy+w2,vertNormal:`objectNormal=vec3(spin(normal.xz),normal.y).xzy;`,vert:T2+`
          vec2 h=hAt(p);
          float rise=${l?`position.y*scale*(.69+.48*fract(aSeed.w*2.73))`:`position.y*scale+.004`};
          transformed=vec3(p.x,h.x+rise,p.y);
          vGrain=vec3(uv,fract(aSeed.w*.83)*h.y);
        `,fragPars:`uniform sampler2D tStone,tStoneN; varying vec3 vGrain;`,frag:[[`#include <map_fragment>`,`
          vec2 grainUV=vGrain.xy*.37+vGrain.z;
          vec4 stone=texture2D(tStoneN,grainUV);
          diffuseColor.rgb*=texture2D(tStone,grainUV).rgb*(2.4+2.1*vGrain.z)*(1.-.41*uWet);
        `+(i===`litter`?`
          vec2 leaf=vGrain.xy-vec2(.5);
          float vein=1.-smoothstep(.012,.065,abs(leaf.x));
          float rib=pow(abs(cos((leaf.y-abs(leaf.x)*.38)*32.)),14.);
          diffuseColor.rgb*=vec3(.94,.95,.92)*(.84+.14*vein+.08*rib);
          stone.r+=.13*vein;stone.b=.82;
        `:i===`twig`?`
          diffuseColor.rgb*=.86+.28*abs(sin(vGrain.x*37.+stone.a*2.));
        `:i===`dung`?`
          diffuseColor.rgb*=.74+.65*stone.a;
          stone.b=.9-.3*uWet;
        `:``)],[`#include <normal_fragment_maps>`,`normal=normalize(normal+vec3(stone.xy-.5,0.)*.55);`],[`#include <emissivemap_fragment>`,`vec3 h=normalize(normalize(cameraPosition-vFogW)+uSunDir);
          totalEmissiveRadiance+=uFogSun*pow(saturate(dot(normal,mat3(viewMatrix)*h)),mix(35.,8.,stone.b))*(.012+.078*uWet);`]]}),this.lots.set(i,{obj:n(e4(C2(i),c),u),seeds:c})}let i=e=>new mc({uniforms:{...by,centre:this.centre,feet:this.contact},depthWrite:!1,transparent:!0,vertexShader:Sy+w2+`uniform vec4 feet[68]; varying vec2 offset;
      void main(){
        `+(e?`vec4 pad=feet[gl_InstanceID];vec2 p=pad.xy+position.xz*pad.z;float alpha=pad.w;`:T2+`float alpha=.39;`)+`
        offset=position.xz;vGrain.z=alpha;
        gl_Position=projectionMatrix*viewMatrix*vec4(p.x,hAt(p).x+.008,p.y,1.);
      }`,fragmentShader:`varying vec3 vGrain; varying vec2 offset;
        void main(){float a=max(0.,1.-dot(offset,offset));gl_FragColor=vec4(.036,.019,.013,a*a*vGrain.z);}`});n(e4(E2(),t),i(!1)),this.prints=e4(new ac(2,2,3,3).rotateX(-Math.PI/2),Array(384).fill(0)),this.prints.setAttribute(`heading`,new ss(new Float32Array(96),1)),this.prints.instanceCount=0,n(this.prints,new mc({uniforms:{...by,elapsed:this.elapsed,tStoneN:sv.tStoneN},transparent:!0,depthWrite:!1,vertexShader:Sy+w2+`
        attribute float heading; uniform float elapsed;varying vec2 pad;varying float strength;
        void main(){
          pad=position.xz;
          float c=cos(heading),s=sin(heading);
          vec2 p=aSeed.xy+mat2(c,-s,s,c)*(pad*vec2(.242,.312)*aSeed.z);
          strength=(1.-smoothstep(20.,35.,elapsed-aSeed.w))*(.47+.53*landAt(p).b);
          gl_Position=projectionMatrix*viewMatrix*vec4(p.x,hAt(p).x+.011,p.y,1.);
        }`,fragmentShader:`varying vec2 pad;varying float strength;uniform sampler2D tStoneN;
        void main(){
          vec4 grit=texture2D(tStoneN,pad*.33);
          vec2 q=pad+vec2(.07*pad.y*pad.y,.037*sin(8.*pad.x))+.14*(grit.rg-.5);
          float r=length(q*vec2(1.12-.12*q.y,1.04));
          float toe=length(vec2(fract(q.x*3.45+.5)-.5,(q.y-.65+.44*q.x*q.x)*3.8));
          float toes=(1.-smoothstep(.26,.49,toe))*(1.-smoothstep(.42,.59,abs(q.x)));
          float crack=1.-smoothstep(.008,.045,abs(q.y+.25*q.x+.055*sin(q.x*17.)+grit.r*.21));
          float loose=smoothstep(.62,.86,r)*smoothstep(.4,.68,grit.a);
          float imprint=(.19+.13*q.y+.11*crack+.29*loose+.20*toes)*(1.-smoothstep(.67,.98,r));
          gl_FragColor=vec4(.046,.026,.014,strength*imprint);
        }`})),this.pads=e4(E2(),Array(272).fill(0)),n(this.pads,i(!0))}useScans(){this.lots.get(`dung`).obj.visible=!1}replace(e){for(let[t,{obj:n,seeds:r}]of this.lots)e[t]&&(n.geometry.dispose(),n.geometry=e4(e[t],r))}update(e,t,n,r,i){this.centre.value.set(e+n*.15,t+r*.15),(i.level!==this.level||i.time<this.clock||i.mode===`home`)&&(this.cursor=0,this.prints.instanceCount=0,this.level=i.level),this.elapsed.value=this.clock=i.time;let a=this.prints.attributes.aSeed;for(let e of i.fx)if(e.footprint){let t=!1;for(let n=0;n<this.prints.instanceCount;n++){if(i.time-a.getW(n)>35)continue;let r=.265*(e.footprint+a.getZ(n));if((a.getX(n)-e.x)**2+(a.getY(n)-e.z)**2<r*r){t=!0;break}}if(t)continue;let n=this.cursor++%96,r=this.prints.attributes.heading;r.setX(n,(e.heading??0)+.115*Math.sin(e.x*18+e.z*31)),r.addUpdateRange(n,1),r.needsUpdate=!0,a.setXYZW(n,e.x,e.z,e.footprint,i.time),a.addUpdateRange(4*n,4),a.needsUpdate=!0,this.prints.instanceCount=Math.min(96,this.cursor)}let o=0;for(let n of i.actors)if(!(!n.on||(n.el.x-e)**2+(n.el.z-t)**2>400))for(let e=0;e<4&&o<68;e++){let t=n.el.feet[e];this.contact.value[o++].set(t.x,t.z,n.S*(t.front?.41:.37),.18+.62*n.el.pressure[e])}this.pads.instanceCount=o}};async function n4(e,t=2048,n=!1,r=`ele/`){let i=async(e,t)=>{let n=new xn(await createImageBitmap(await(await fetch(e)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}));return n.flipY=!1,n.colorSpace=t?lt:``,n.anisotropy=4,n.needsUpdate=!0,n},[a,o,s]=await Promise.all([u0(`ele/${e}.bin`),n?i(`/art/tex_src/ele/${e}_c.webp`,!0):g0(`${r}${e}_c.ktx2`,!0,t),n?i(`/art/tex_src/ele/${e}_n.webp`,!1):g0(`${r}${e}_n.ktx2`,!1,t)]);return r4(e,a,o,s,n)}function r4(e,t,n,r,i=!1){let a=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,a))),s=o.verts,c=4+a,l=new Uint16Array(t,c,s*4);c+=s*8;let u=new Int8Array(t,c,s*4);c+=s*4;let d=new Uint16Array(t,c,s*2);c+=s*4;let f=new Uint8Array(t,c,s*4);c+=s*4;let p=new Uint8Array(t,c,s*4);c+=s*4;let m={position:new ga(l,4,!0),normal:new ga(u,4,!0),uv:new ga(d,2,!0),aBi:new ga(f,4),aBw:new ga(p,4,!0)},h=o.idx,g=new Uint16Array(h.reduce((e,t)=>e+t,0)),_=[],v=0;for(let e of h)g.set(new Uint16Array(t,c,e),v),_.push([v,e]),v+=e,c+=(e+e%2)*2;let y=g;if(e===`adult`){let e=p_(703),t=[],n=o.scale/65535;for(let e=0;e<s;e++){let r=e*4;f[r]===5&&p[r]>245&&u[r+1]>54&&Math.abs(l[r]*n+o.min[0])<.29&&l[r+1]*n+o.min[1]>o.meta.eye[1]+.16&&l[r+2]*n+o.min[2]>o.meta.eye[2]-.42&&t.push(e)}let r=Math.min(65,t.length),i=r*3;for(let e of Object.keys(m)){let t=m[e],n=new t.array.constructor((s+i)*t.itemSize);n.set(t.array),m[e]=new ga(n,t.itemSize,t.normalized)}(y=new Uint16Array(g.length+i)).set(g,i);for(let i=0;i<r;i++){let r=Math.floor(e()*t.length),a=t[r];t[r]=t[t.length-1],t.pop();let o=a*4,c=e()*6.28,f=(.022+.04*e())/n;for(let e=0;e<3;e++){let t=s+i*3+e,r=(e-1)*.0028/n,p=e===1?f:-.002/n;m.position.setXYZW(t,(l[o]+Math.cos(c)*r+p*u[o]/127)/65535,(l[o+1]+p*u[o+1]/127)/65535,(l[o+2]+Math.sin(c)*r+p*(u[o+2]/127-.33))/65535,1),m.normal.setXYZW(t,u[o]/127,u[o+1]/127,u[o+2]/127,0),m.uv.setXY(t,(d[a*2]+e)/65535,(d[a*2+1]+(e===1?2:0))/65535),m.aBi.setXYZW(t,5,0,0,255),m.aBw.setXYZW(t,1,0,0,0),y[i*3+e]=t}}h[0]+=i,_[0][1]+=i;for(let e=1;e<_.length;e++)_[e][0]+=i}if(o.meta.earOut){let t=m.position.count,n=new Float32Array(t*4),r=new Float32Array(64),[i,a,s]=o.bones[35].t,c=o.meta.earOut*Math.PI/180,l=(o.bones[36].t[0]-i)/Math.sin(c)/.42,u=(e,t)=>Math.floor((Math.atan2(t+.12,e-.47)+Math.PI)*32/Math.PI)&63;for(let d=0;d<t;d++){let t=Math.abs(m.position.getX(d)*o.scale+o.min[0]),f=m.position.getY(d)*o.scale+o.min[1],p=m.position.getZ(d)*o.scale+o.min[2],h=4*d;m.aBi.getX(d)===5&&m.aBw.getX(d)>.999&&p>o.meta.eye[2]+.11&&f<o.meta.eye[1]-.24&&(n[h+3]=Math.max(.01,Math.min(1,(p-o.meta.eye[2]-.14)/(e===`adult`?.78:.3))));let g=n[h]=((t-i)*Math.sin(c)-(p-s)*Math.cos(c))/l,_=n[h+1]=(f-a)/l,v=m.aBi.getX(d);if(v>=35&&v<=38){let e=u(g,_);r[e]=Math.max(r[e],Math.hypot(g-.47,_+.12))}}for(let e=0;e<n.length;e+=4){let t=n[e],i=n[e+1],a=u(t,i);n[e+2]=Math.hypot(t-.47,i+.12)/Math.max(.35,r[a],r[a+1&63],r[a+63&63])}Object.assign(m,{aAnatomy:new ga(n,4)})}else Object.assign(m,{aAnatomy:new ga(new Uint8Array(s*4),4)});return{name:e,skel:function(e){let t=e.bones.map(e=>e.n),n={};t.forEach((e,t)=>{n[e]=t});let r=new Int16Array(t.length),i=new Float32Array(t.length*3);return e.bones.forEach((e,t)=>{r[t]=e.p?n[e.p]:-1,i.set(e.t,t*3)}),{names:t,idx:n,parent:r,rest:i,n:t.length,meta:e.meta}}(o),at:m,index:new ga(y,1),ranges:_,tris:h.map(e=>e/3),map:n,nrm:r,min:o.min,scale:o.scale,webp:i}}var i4=`
attribute vec4 aBi,aBw,aRow; uniform highp isampler2D tBone;
uniform vec4 uDq; uniform vec2 uSoles; varying vec3 vBd; varying float vKind;
varying vec4 vRegion;
attribute vec4 aAnatomy;varying vec4 vPart;
vec3 individual(vec3 p,float ear,float id){
  if(ear==0. && aAnatomy.w==0.)return p;
  float side=sign(p.x),seed=fract(id*.618+.31*side+.47);
  float notch=1.-smoothstep(.005,.087,abs(aAnatomy.y+.48-seed*.84));
  float cut=notch*smoothstep(.81,.99,aAnatomy.z)*smoothstep(.64,.84,aAnatomy.x)*ear;
  p.x-=side*cut*(.034+.066*seed);
  p.z+=cut*.035;
  p.z+=aAnatomy.w*(seed-.5)*.34;
  p.x+=side*aAnatomy.w*(seed-.56)*.066;
  return p;
}
mat4 bm_(float i){
  int r=int(aRow.x+.5), c=int(i+.5)*2+2;
  vec4 q=vec4(texelFetch(tBone,ivec2(c,r),0))/32767.;
  vec4 t=vec4(texelFetch(tBone,ivec2(c+1,r),0))/4096.;
  vec3 d=2.*q.xyz;
  return mat4(vec4(t.w*vec3(1.-d.y*q.y-d.z*q.z,d.x*q.y+d.z*q.w,d.x*q.z-d.y*q.w),0.),
    vec4(t.w*vec3(d.x*q.y-d.z*q.w,1.-d.x*q.x-d.z*q.z,d.y*q.z+d.x*q.w),0.),
    vec4(t.w*vec3(d.x*q.z+d.y*q.w,d.y*q.z-d.x*q.w,1.-d.x*q.x-d.y*q.y),0.),vec4(t.xyz,1.));
}
mat4 sk_(out float id) {
  mat4 skin = bm_(aBi.x) * aBw.x;
  if (aBw.y > 0.0) skin += bm_(aBi.y) * aBw.y;
  if (aBw.z > 0.0) skin += bm_(aBi.z) * aBw.z;
  if (aBw.w > 0.0) skin += bm_(aBi.w) * aBw.w;
  int r=int(aRow.x+.5);
  vec4 origin=vec4(texelFetch(tBone,ivec2(0,r),0));id=origin.w;
  skin[3].xyz+=origin.xyz+vec3(texelFetch(tBone,ivec2(1,r),0).xyz)/16384.;
  return skin;
}`,a4=class{a;cap;opacity;fading;group=new ti;tex;data;stride;rows=[];geos=[];meshes=[];count=0;mat;uDet={value:1};constructor(e,t,n,r=1){this.a=e,this.cap=t;let i=e.skel.n;this.stride=i*12,this.data=new Float32Array(i*3*t*4),this.tex=new os(new Int16Array((i+1)*8*t),(i+1)*2,t,j,d),this.tex.needsUpdate=!0;let a=e.skel.rest,o=e.skel.idx,s=e=>a[3*o[e]+2],c={uYouth:{value:e.name===`calf`?1:e.name===`juv`?.46:0},uSoles:{value:new U(s(`fc.L`)||.73,s(`hc.L`)||-.95)},tBone:{value:this.tex},uDq:{value:new Sn(e.min[0],e.min[1],e.min[2],e.scale)},uDet:this.uDet,tDet:sv.tDet,uEye:{value:new W().fromArray(e.skel.meta.eye??[0,0,0])}},l=this.mat=new gc({map:e.map,normalMap:e.nrm,roughness:1,metalness:0,side:2});l.normalScale.setScalar(n?.63:1.1),s_(l,{key:`beast`+(e.webp?`w`:``)+(n?`d`:``),field:n?`dielectric`:void 0,uniforms:c,vertPars:i4+`
        #ifdef FADING
          attribute float aOpacity; varying float vOpacity;
        #endif
      `,vertNormal:`float animalId;mat4 S_ = sk_(animalId); objectNormal = mat3(S_) * normal.xyz;`,vert:`vBd=position.xyz*uDq.w+uDq.xyz;vKind=aRow.y;
        #ifdef FADING
          vOpacity=aOpacity;
        #endif
        vec4 ear=step(vec4(34.5),aBi)*(1.-step(vec4(38.5),aBi));
        vec4 trunk=step(vec4(22.5),aBi)*(1.-step(vec4(34.5),aBi));
        vec4 eyes=step(vec4(38.5),aBi)*(1.-step(vec4(40.5),aBi));
        vRegion=vec4(dot(ear,aBw),dot(trunk,aBw),dot(eyes,aBw),aBi.w>254.?-2.:aRow.z);
        vPart=aAnatomy;
        vec3 pos=individual(vBd,vRegion.x,animalId);
        if(aRow.w>0. && pos.y<.28 && abs(pos.z)<1.55){
          int id=(pos.z>0.?2:0)+(pos.x<0.?1:0);
          float pressure=float((int(aRow.w)>>(id*4))&15)/15.;
          vec2 center=vec2(sign(pos.x)*.35,pos.z>0.?uSoles.x:uSoles.y);
          pos.xz+=(pos.xz-center)*pressure*.087*(1.-smoothstep(.06,.28,pos.y));
        }
        transformed=(S_*vec4(pos,1.)).xyz;`,fragPars:`varying vec4 vPart;varying vec3 vBd; varying float vKind; uniform float uDet,uYouth; uniform sampler2D tDet; varying vec4 vRegion;uniform vec3 uEye;
        #ifdef FADING
          varying float vOpacity;
        #endif
      `,frag:[[`#include <map_fragment>`,`#include <map_fragment>
          #ifdef FADING
            diffuseColor.a=vOpacity;
          #endif
          float wet_ = max(uWet, clamp(vKind,0.,1.)); diffuseColor.rgb *= 1.32 * mix(vec3(1.0), vec3(0.64, 0.62, 0.61), wet_);`],[`#include <roughnessmap_fragment>`,(e.webp?`vec4 gN0 = texture2D(normalMap, vNormalMapUv); vec3 gNt = vec3(gN0.rg, gN0.b);`:`vec4 gN0 = texture2D(normalMap, vNormalMapUv); vec3 gNt = vec3(gN0.r, gN0.a, clamp(0.698 + gN0.b - gN0.r, 0.05, 1.0));`)+` float roughnessFactor = roughness * gNt.b * (1.0 - 0.34 * wet_);`],[`#include <normal_fragment_maps>`,`{ vec2 nxy = (gNt.rg * 2.0 - 1.0) * normalScale;
          ${n?`float dk=uDet*(1.-smoothstep(4.,12.,length(vViewPosition)));
          float eye=vRegion.z,ear=vRegion.x,trunk=vRegion.y;
          float ivory=step(.005,vPart.w);
          // Suppress the baked crack network in both albedo and normals. Keep
          // eyes, tusks and ear outlines sharp, including on the low tier.
          float body=(1.-eye)*(1.-ivory)*(1.-ear);
          vec3 broad=texture2D(map,vMapUv,2.35).rgb*1.32*mix(vec3(1.),vec3(.64,.62,.61),wet_);
          diffuseColor.rgb=mix(diffuseColor.rgb,broad,body*(.67+.19*uYouth));
          nxy*=mix(.26-.14*uYouth,.12,ear);
          if(ear>.01){
            vec2 p=vPart.xy;
            float channel=p.y+.13*p.x+.043*sin(7.*p.x)+.009*sin(24.*p.x);
            float upper=channel-.58*max(0.,p.x-.23)+.032*sin(p.x*12.);
            float lower=channel+.91*max(0.,p.x-.38)+.019*sin(16.*p.x);
            float fork=upper-.87*max(0.,p.x-.59)+.012*sin(p.x*20.);
            float twig=lower+.58*max(0.,p.x-.56)-.01*sin(p.x*26.);
            float vein=max(1.-smoothstep(.001,.011,abs(channel)),.65*(1.-smoothstep(.001,.008,min(abs(upper),abs(lower)))));
            vein=max(vein,.44*(1.-smoothstep(.001,.006,min(abs(fork),abs(twig))))*smoothstep(.54,.61,p.x));
            float l=dot(diffuseColor.rgb,vec3(.24,.65,.11));
            vec3 hide=vec3(1.08,.98,.88)*clamp(.065+.54*l,.072,.205);
            diffuseColor.rgb=mix(diffuseColor.rgb,hide*(1.-.16*vein),ear);
            nxy.y+=ear*.048*vein;
          }
          if(ivory>.5){
            float seam=abs(sin(vBd.x*143.+vBd.y*17.+.3*sin(vBd.z*63.)));
            float crack=(1.-smoothstep(.01,.095,seam))*smoothstep(.52,.97,sin(vBd.z*24.+vBd.y*5.));
            diffuseColor.rgb*=vec3(.97,.92,.82)*(1.-.29*crack);
            roughnessFactor=mix(.52,.24,vPart.w);nxy.x+=crack*.075;
          }
          float skin=dk*(1.-eye)*(1.-ivory);
          if(vRegion.w< -1.){diffuseColor.rgb=vec3(.034,.022,.013);skin=0.;}
          else diffuseColor.rgb*=vec3(1.+vRegion.w,1.+vRegion.w*.74,1.+vRegion.w*.54);
          vec2 duv=vNormalMapUv*17.,dx_=dFdx(duv),dy_=dFdy(duv);
          if(skin>.01){
            vec4 dd=textureGrad(tDet,duv,dx_,dy_);
            float y=vBd.y,side=abs(vBd.x);
            float leg=(1.-smoothstep(1.14,1.66,y))*step(.13,side);
            // Evaluate both patterns only in the original blend bands.
            float longFold=0.,wrinkle=0.;
            if(leg<1.){
              float path=vBd.z+.14*sin(2.3*y+vBd.x)+.014*dd.a;
              longFold=sin(path*21.+y*4.)*.58+sin(path*43.+y*9.+sin(y*5.))*.24;
            }
            if(leg>0.){
              float knee=1.-smoothstep(.08,.25,abs(y-(vBd.z>0.?1.17:1.05)-.32*(uEye.y-2.24)));
              float ankle=1.-smoothstep(.06,.21,abs(y-.34));
              float fold=max(knee,ankle)*(1.-trunk)*(1.-smoothstep(1.17,1.39,abs(vBd.z)));
              float phase=y*74.+side*6.+dd.a*1.4;
              wrinkle=sin(phase)*(.29+.71*fold)+sin(phase*1.71+dd.a)*.19;
            }
            wrinkle=mix(longFold,wrinkle,leg);
            if(trunk>0.)wrinkle=mix(wrinkle,sin((y-vBd.z*.28)*119.+dd.a*1.7),trunk);
            wrinkle*=1.-ear;
            float depth=skin*(1.-.66*uYouth);
            nxy+=(dd.rg-.5)*skin*.092;
            nxy.x+=longFold*depth*.13*(1.-leg)*(1.-ear);
            nxy.y+=depth*wrinkle*.19;
            vec2 mudUV=vBd.zy*.31+vec2(side*.24,vRegion.w);
            float silt=0.;
            if(y<2.3)silt=smoothstep(.53,.67,textureLod(tDet,mudUV,2.).a+.11*dd.a+.13*(1.-y));
            silt*=1.-smoothstep(.4,2.3,y);
            float tear=(1.-smoothstep(.008,.042,abs(vBd.z-uEye.z+.018+.04*(uEye.y-y)+.016*dd.a)))
              *smoothstep(.025,.09,uEye.y-y)*(1.-smoothstep(.21,.38,uEye.y-y))*smoothstep(.18,.27,side);
            float run=0.;
            if(wet_>0.)run=wet_*smoothstep(.84,.99,sin((vBd.z+.67*vBd.x)*102.+dd.a*1.9))
              *smoothstep(.2,.95,sin(8.*y+uTime*4.+vBd.z*17.));
            diffuseColor.rgb*=1.+skin*((dd.b-.58)*.065-.069*(1.-.61*uYouth)*max(0.,wrinkle)-tear*.55-run*.24);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.21,.124,.062)*(.65+.5*dd.b),skin*silt*.65*(1.-.74*wet_));
            roughnessFactor=clamp(roughnessFactor+skin*(.12*silt-.28*tear-.31*run),.12,1.);
          }
          roughnessFactor=mix(roughnessFactor,.085,eye);
          nxy*=1.-eye*.94;`:``}
          vec3 mapN = vec3(nxy, sqrt(max(0.02, 1.0 - dot(nxy, nxy)))); normal = normalize(tbn * mapN); }`],[`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          { vec3 V_ = normalize(vViewPosition); float e_ = pow(1.0 - saturate(dot(V_, normal)), 3.0); vec3 L_ = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
            ${n?`float back=smoothstep(.28,.91,dot(-V_,L_))*saturate(dot(-normal,L_));
            float rim=smoothstep(.86,.995,vPart.z);
            // Warm, broken grazing sheen around the calf's existing fine hair.
            float fuzz=uYouth*e_*(1.-vRegion.z)*(1.-step(.005,vPart.w));
            totalEmissiveRadiance+=vec3(.102,.079,.051)*fuzz*(.4+back);
            totalEmissiveRadiance+=vRegion.x*vec3(.135,.036,.014)*back*rim;
            totalEmissiveRadiance+=uFogSun*e_*smoothstep(.58,.94,dot(-V_,L_))*.17;
            totalEmissiveRadiance+=vRegion.z*vec3(1.6,1.8,2.)*pow(saturate(dot(normal,normalize(V_+L_))),220.);`:``}
            totalEmissiveRadiance += diffuseColor.rgb * uFogSun * e_ * (0.25 + 0.75 * saturate(dot(L_, normal) + 0.35)) * 0.55; }`]]});let u=new vc({side:2});u.onBeforeCompile=e=>{Object.assign(e.uniforms,c),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+i4).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 ears=step(vec4(34.5),aBi)*(1.-step(vec4(38.5),aBi)); float animalId;mat4 skin=sk_(animalId);transformed=(skin*vec4(individual(position.xyz*uDq.w+uDq.xyz,dot(ears,aBw),animalId),1.)).xyz;`)},u.customProgramCacheKey=()=>`beastDepth`,(n?[...e.ranges,e.ranges[Math.min(1,e.ranges.length-1)]]:e.ranges).forEach(([n,i],a)=>{let o=new cu;for(let t in e.at)o.setAttribute(t,e.at[t]);o.setIndex(e.index),o.setDrawRange(n,i),o.boundingSphere=new Sa(new W,1e5);let s=new ss(new Float32Array(t*4),4);o.setAttribute(`aRow`,s),o.instanceCount=0;let c=new is(o,l);c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.receiveShadow=c.castShadow=!0,c.customDepthMaterial=u,c.visible=!1,c.renderOrder=-6+a;let[d,f]=e.ranges[Math.min(e.ranges.length-1,Math.max(a,a+(a<2?r:0)))];if(a===e.ranges.length){let e=this.fading=l.clone();e.onBeforeCompile=l.onBeforeCompile,e.customProgramCacheKey=l.customProgramCacheKey,e.defines={...e.defines,FADING:1},e.transparent=!0,e.depthWrite=!1,e.side=0,c.material=e,c.renderOrder=8,this.opacity=new ss(new Float32Array(t),1),o.setAttribute(`aOpacity`,this.opacity)}c.onBeforeShadow=()=>o.setDrawRange(d,f),c.onAfterShadow=()=>o.setDrawRange(n,i),this.rows.push(s),this.geos.push(o),this.meshes.push(c),this.group.add(c)})}setMaps(e,t){this.mat.map?.dispose(),this.mat.normalMap?.dispose(),this.mat.map=e,this.mat.normalMap=t,this.fading&&(this.fading.map=e,this.fading.normalMap=t)}nl=[0,0,0,0];rowDirty=[!1,!1,!1,!1];bonesDirty=!1;cache=[];begin(){this.count=0,this.nl.fill(0),this.rowDirty.fill(!1),this.bonesDirty=!1}row(e,t,n=0,r=0){let i=this.count++,a=Math.min(e,this.geos.length-1),o=this.rows[a].array,s=this.nl[a]++*4;return t=Math.fround(t),n=Math.fround(n),(o[s]!==i||o[s+1]!==t||o[s+2]!==n||o[s+3]!==r)&&(o[s+2]=n,o[s+3]=r,o[s]=i,o[s+1]=t,this.rowDirty[a]=!0),i}add(e,t=0){this.bonesDirty=!0;let n=this.row(e,t);return this.cache[n]&&(this.cache[n].revision=-1),n*this.stride}elephant(e,t,n,r=0,i=0,a=0){a>0&&this.opacity&&(t=this.a.ranges.length,this.opacity.setX(this.nl[t],1-a),this.opacity.needsUpdate=!0);let o=0;for(let t=0;t<4;t++)o|=Math.round(e.pressure[t]*15)<<4*t;let s=this.row(t,n,r,o),c=this.cache[s]??={el:e,revision:-1,x:0,y:0,z:0,yaw:0,S:0};(c.el!==e||c.revision!==e.revision||c.x!==e.x||c.y!==e.y||c.z!==e.z||c.yaw!==e.yaw||c.S!==e.S)&&(c.el=e,c.revision=e.revision,c.x=e.x,c.y=e.y,c.z=e.z,c.yaw=e.yaw,c.S=e.S,e.write(this.data,s*this.stride),this.pack(s,e.pose.g,e.x,e.y,e.z,e.yaw,e.S),this.tex.image.data[s*(this.a.skel.n+1)*8+3]=i,this.bonesDirty=!0)}pack(e,t,n,r,i,a,o){let s=this.tex.image.data,c=this.a.skel.n,l=e*(c+1)*8,u=Math.sin(a*.5),d=Math.cos(a*.5);s[l]=Math.trunc(n),s[l+1]=Math.trunc(r),s[l+2]=Math.trunc(i),s[l+4]=(n-s[l])*16384,s[l+5]=(r-s[l+1])*16384,s[l+6]=(i-s[l+2])*16384;for(let a=0,f=l+8,p=e*this.stride;a<c;a++,f+=8,p+=12){let e=a*4,c=t[e],l=t[e+1],m=t[e+2],h=t[e+3];s[f]=(d*c+u*m)*32767,s[f+1]=(d*l+u*h)*32767,s[f+2]=(d*m-u*c)*32767,s[f+3]=(d*h-u*l)*32767,s[f+4]=(this.data[p+3]-n)*4096,s[f+5]=(this.data[p+7]-r)*4096,s[f+6]=(this.data[p+11]-i)*4096,s[f+7]=o*4096}this.tex.addUpdateRange(l,(c+1)*8)}end(){for(let e=0;e<this.geos.length;e++)this.geos[e].instanceCount=this.nl[e],this.meshes[e].visible=this.nl[e]>0,this.rowDirty[e]&&(this.rows[e].clearUpdateRanges(),this.rows[e].addUpdateRange(0,this.nl[e]*4),this.rows[e].needsUpdate=!0);this.bonesDirty&&(this.tex.needsUpdate=!0)}},o4=class{s;l;g;p;fixed;constructor(e){this.s=e,this.l=new Float32Array(e.n*4),this.g=new Float32Array(e.n*4),this.p=new Float32Array(e.n*3),this.fixed=new Uint8Array(e.n),this.clear()}clear(){this.l.fill(0);for(let e=3;e<this.l.length;e+=4)this.l[e]=1;this.fixed.fill(0)}e(e,t,n,r){let i=Math.sin(t/2),a=Math.cos(t/2),o=Math.sin(n/2),s=Math.cos(n/2),c=Math.sin(r/2),l=Math.cos(r/2),u=e*4,d=this.l;d[u]=i*s*l+a*o*c,d[u+1]=a*o*l-i*s*c,d[u+2]=a*s*c-i*o*l,d[u+3]=a*s*l+i*o*c}axis(e,t,n,r,i){let a=Math.sin(i/2),o=e*4;this.l[o]=t*a,this.l[o+1]=n*a,this.l[o+2]=r*a,this.l[o+3]=Math.cos(i/2)}fix(e,t,n,r,i){let a=e*4;this.g[a]=t,this.g[a+1]=n,this.g[a+2]=r,this.g[a+3]=i,this.fixed[e]=1}solve(e=0,t=this.s.n,n=0,r=0,i=0){let{parent:a,rest:o}=this.s,s=this.l,c=this.g,l=this.p;for(let u=e;u<t;u++){let e=a[u],t=u*4,d=u*3;if(e<0){this.fixed[u]||(c[t]=s[t],c[t+1]=s[t+1],c[t+2]=s[t+2],c[t+3]=s[t+3]),l[d]=o[d]+n,l[d+1]=o[d+1]+r,l[d+2]=o[d+2]+i;continue}let f=e*4,p=c[f],m=c[f+1],h=c[f+2],g=c[f+3];if(!this.fixed[u]){let e=s[t],n=s[t+1],r=s[t+2],i=s[t+3];c[t]=g*e+p*i+m*r-h*n,c[t+1]=g*n-p*r+m*i+h*e,c[t+2]=g*r+p*n-m*e+h*i,c[t+3]=g*i-p*e-m*n-h*r}let _=e*3,v=o[d]-o[_],y=o[d+1]-o[_+1],b=o[d+2]-o[_+2],x=m*b-h*y+g*v,S=h*v-p*b+g*y,C=p*y-m*v+g*b;l[d]=l[_]+v+2*(m*C-h*S),l[d+1]=l[_+1]+y+2*(h*x-p*C),l[d+2]=l[_+2]+b+2*(p*S-m*x)}}point(e,t,n,r,i){let a=this.g,o=e*4,s=e*3,c=a[o],l=a[o+1],u=a[o+2],d=a[o+3],f=this.s.rest;t-=f[s],n-=f[s+1],r-=f[s+2];let p=l*r-u*n+d*t,m=u*t-c*r+d*n,h=c*n-l*t+d*r;return i[0]=this.p[s]+t+2*(l*h-u*m),i[1]=this.p[s+1]+n+2*(u*p-c*h),i[2]=this.p[s+2]+r+2*(c*m-l*p),i}write(e,t,n,r,i,a,o){let s=Math.sin(a),c=Math.cos(a),{rest:l,n:u}=this.s,d=this.g,f=this.p;for(let a=0;a<u;a++){let u=a*4,p=a*3,m=d[u],h=d[u+1],g=d[u+2],_=d[u+3],v=1-2*(h*h+g*g),y=2*(m*h-g*_),b=2*(m*g+h*_),x=2*(m*h+g*_),S=1-2*(m*m+g*g),C=2*(h*g-m*_),w=2*(m*g-h*_),T=2*(h*g+m*_),E=1-2*(m*m+h*h),D=l[p],O=l[p+1],k=l[p+2],A=f[p]-(v*D+y*O+b*k),j=f[p+1]-(x*D+S*O+C*k),M=f[p+2]-(w*D+T*O+E*k);e[t++]=o*(c*v+s*w),e[t++]=o*(c*y+s*T),e[t++]=o*(c*b+s*E),e[t++]=o*(c*A+s*M)+n,e[t++]=o*x,e[t++]=o*S,e[t++]=o*C,e[t++]=o*j+r,e[t++]=o*(c*w-s*v),e[t++]=o*(c*T-s*y),e[t++]=o*(c*E-s*b),e[t++]=o*(c*M-s*A)+i}}};function s4(e,t,n,r,i,a,o){let s=1/(Math.sqrt((e*e+t*t+n*n)*(r*r+i*i+a*a))||1),c=1+(e*r+t*i+n*a)*s,l=(t*a-n*i)*s,u=(n*r-e*a)*s,d=(e*i-t*r)*s,f=1/(Math.sqrt(l*l+u*u+d*d+c*c)||1);return o[0]=l*f,o[1]=u*f,o[2]=d*f,o[3]=c*f,o}var c4=[0,0,0],l4=[0,0,0,1],u4=[[0,.5,.25,.75],[0,.5,.5,0],[0,.12,.5,.62]],d4=class{k;ground;p;x=0;y=0;z=0;yaw=0;S=1;act=`stand`;look=null;i;L=[];ph=Math.random();px=0;pz=0;sp=0;vx=0;vz=0;fresh=!0;t=Math.random()*50;low=0;dr=0;hy=0;gy=0;gp=0;H;cat;pyaw=0;turn=0;am=0;constructor(e,t,n){this.k=e,this.ground=t,this.p=new o4(e),this.cat=n,this.H=e.meta.hip;let r=this.i=e.idx,i=e.rest,a=e=>[i[r[e]*3],i[r[e]*3+1],i[r[e]*3+2]];for(let e of[`h`,`f`])for(let t of[`.L`,`.R`]){let n=a(e+`a`+t),i=a(e+`b`+t),o=a(e+`c`+t),s=o[1];this.L.push({u:r[e+`a`+t],l:r[e+`b`+t],f:r[e+`c`+t],front:e===`f`,sx:t===`.L`?1:-1,L1:Math.hypot(i[1]-n[1],i[2]-n[2],i[0]-n[0]),L2:Math.hypot(o[1]-i[1],o[2]-i[2],o[0]-i[0]),a:[i[0]-n[0],i[1]-n[1],i[2]-n[2]],b:[o[0]-i[0],o[1]-i[1],o[2]-i[2]],c:[0,s,0],hx:o[0],hz:o[2],x:0,y:0,z:0,fx:0,fy:0,fz:0,s:0,down:!0,done:!1})}}place(e,t,n){this.x=this.px=e,this.z=this.pz=t,this.yaw=this.pyaw=n,this.fresh=!0,this.sp=this.vx=this.vz=0}update(e){if(e<=0)return;e=Math.min(e,.06),this.t+=e;let{S:t,H:n,i:r,p:i}=this,a=n*t,o=this.t,s=Math.sin(this.yaw),c=Math.cos(this.yaw);this.fresh&&(this.px=this.x,this.pz=this.z,this.pyaw=this.yaw);let l=1-Math.exp(-16*e);this.vx+=((this.x-this.px)/e-this.vx)*l,this.vz+=((this.z-this.pz)/e-this.vz)*l,this.px=this.x,this.pz=this.z,this.sp=Math.hypot(this.vx,this.vz),this.turn=l_(this.turn,d_(this.yaw-this.pyaw)/e,9,e),this.pyaw=this.yaw;let u=this.sp+Math.abs(this.turn)*a*.35,d=u>a*.08,f=u/Math.sqrt(9.81*a),p=f<.75?0:f<1.35?1:2,m=c_(.66,.34,u_(.5,2.2,f)),h=a*X(1.5+f*1.25,1.5,4.6),g=d?u/h:0;this.ph=(this.ph+g*e)%1,this.am=l_(this.am,+!!d,7,e),this.low=l_(this.low,+(this.act===`crouch`),4,e),this.dr=l_(this.dr,+(this.act===`drink`),2.2,e);let _=0,v=0;this.L.forEach((n,r)=>{let i=this.x+(n.hx*c+n.hz*s)*t,o=this.z+(n.hz*c-n.hx*s)*t;this.fresh&&(n.x=i,n.z=o,n.y=this.ground(i,o),n.down=!0,n.done=!1);let l=(this.ph+1-u4[p][r])%1,u=d&&l>=m;if(n.down){u||(n.done=!1);let e=(n.x-i)**2+(n.z-o)**2,t=!0;if(!d)for(let e of this.L)e.down||(t=!1);(u&&!n.done||!d&&t&&e>(.12*a)**2||e>(1.1*a)**2)&&(n.down=!1,n.s=0,n.fx=n.x,n.fy=n.y,n.fz=n.z)}if(!n.down){let t=d?X((1-m)/Math.max(g,.1),.09,.7):.26;n.s=Math.min(1,n.s+e/t);let r=n.s,s=d?(1-r)*t+m/Math.max(g,.1)*.5:0,c=i+this.vx*s,l=o+this.vz*s,p=r*r*(3-2*r);n.x=c_(n.fx,c,p),n.z=c_(n.fz,l,p),n.y=c_(n.fy,this.ground(c,l),p)+Math.sin(Math.PI*r)*a*(.1+.14*u_(.5,1.8,f)),r>=1&&(n.down=!0,n.done=u)}let h=this.ground(i,o);n.front?_+=h/2:v+=h/2});let y=(this.L[2].hz-this.L[0].hz)*t;this.gy=this.fresh?(_+v)/2:l_(this.gy,(_+v)/2,12,e),this.y=this.gy,this.gp=l_(this.gp,X(-Math.atan2(_-v,y),-.5,.5),8,e),this.fresh=!1;let b=this.ph*f_,x=this.am,S=u_(1.2,2,f),C=Math.sin(o*2.2);i.clear();let w=x*n*(.012*Math.cos(2*b)*(1-S)+.05*Math.sin(b)*S),T=S*x*.1*Math.sin(b+1.2),E=this.low*n*.3+this.dr*n*(this.cat?.12:.03);i.e(r.root,this.gp+T+this.dr*(this.cat?.16:.1),0,0),i.e(r.pelvis,S*x*-.22*Math.sin(b),-x*.05*Math.sin(b),0),i.e(r.chest,S*x*.16*Math.sin(b)+C*.006,X(this.turn*.15,-.2,.2),0);let D=X(this.turn*.35,-.6,.6);this.look?D=X(d_(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.1,1.1):d||(D=Math.sin(o*.37)*Math.sin(o*.13)*.8*(1-this.dr)),this.hy=l_(this.hy,D,4,e);let O=(this.cat?.75:1.28)*this.dr+this.low*(this.cat?.3:0)+x*Math.sin(2*b+.6)*.03-T;i.e(r.neck,O*.75,this.hy*.45,0),i.e(r.neck2,O*.55,this.hy*.3,0),i.e(r.head,-this.low*.32-this.dr*(this.cat?-.1:.45)-this.gp*.6,this.hy*.4,0),i.e(r.jaw,this.dr*.06*(1+Math.sin(o*7)),0,0);let k=Math.max(0,Math.sin(o*1.9+2))**12;i.e(r[`ear.L`],this.low*-.5,k*.5,0),i.e(r[`ear.R`],this.low*-.5,-k*.3,0);for(let e=0;e<3;e++)i.e(r[`tail`+(e+1)],-S*.35-(this.cat?.15*e*(1-this.low):0),0,Math.sin(o*(this.cat?1.4:3.1)-e*.8)*(this.cat?.22:.16)*(.4+.6*Math.max(0,Math.sin(o*.5))));i.solve(0,i.s.n,0,w-E,0);let A=i.p;for(let e of this.L){let r=e.u*3,a=e.x-this.x,o=e.z-this.z;c4[0]=(a*c-o*s)/t,c4[1]=(e.y-this.y)/t,c4[2]=(a*s+o*c)/t;let l=e.down?0:Math.sin(Math.PI*e.s)*(.7+.5*S),u=X((c4[2]-A[r+2])*.5/n,-.45,.45),d=l*(e.front?.9:.6)-u*.7,f=c4[0],p=c4[1]+e.c[1]*Math.cos(d),m=c4[2]-e.c[1]*Math.sin(d),h=f-A[r],g=p-A[r+1],_=m-A[r+2],v=Math.hypot(h,g,_),y=X(v,Math.abs(e.L1-e.L2)+.01,(e.L1+e.L2)*.997),b=y/v;h*=b,g*=b,_*=b;let x=(e.L1*e.L1-e.L2*e.L2+y*y)/(2*y),C=Math.sqrt(Math.max(0,e.L1*e.L1-x*x)),w=h/y,T=g/y,E=_/y,D=e.front?-1:1,O=e.sx*.12,k=0,j=D,M=O*w+j*E;O-=w*M,k-=T*M,j-=E*M;let N=C/Math.hypot(O,k,j),P=w*x+O*N,ee=T*x+k*N,te=E*x+j*N;s4(e.a[0],e.a[1],e.a[2],P,ee,te,l4),i.fix(e.u,l4[0],l4[1],l4[2],l4[3]),s4(e.b[0],e.b[1],e.b[2],h-P,g-ee,_-te,l4),i.fix(e.l,l4[0],l4[1],l4[2],l4[3]),i.fix(e.f,Math.sin(d/2),0,0,Math.cos(d/2))}i.solve(0,i.s.n,0,w-E,0)}write(e,t){this.p.write(e,t,this.x,this.y,this.z,this.yaw,this.S)}},f4=class{cap;mesh;g;n=0;constructor(e=24){this.cap=e;let t=[],n=[],r=[],i=[],a=[.8,.79,.75],o=[.75,.48,.1],s=[.1,.09,.07],c=(e,a,o,s)=>{let c=t.length/3;e.forEach(([e,l,u,d],f)=>{for(let i=0;i<a;i++){let c=i/a*6.2832;t.push(Math.cos(c)*u*(d??1),e+Math.sin(c)*u,l),n.push(0,s),r.push(...o)}if(f)for(let e=0;e<a;e++){let t=c+(f-1)*a+e,n=c+(f-1)*a+(e+1)%a;i.push(t,n,t+a,n,n+a,t+a)}})};c([[.33,-.2,.004],[.335,-.1,.045],[.36,0,.065],[.39,.09,.045],[.44,.13,.022],[.5,.12,.017],[.56,.15,.019],[.575,.19,.016]],6,a,0),c([[.575,.19,.01],[.56,.27,.002]],4,o,0);for(let e of[-1,1])for(let a of[!1,!0]){let o=t.length/3;for(let[i,o]of[[.33,0],[.17,-.022],[0,.012]])for(let c of[-.008,.008])t.push(e*.027+(a?0:c),i,o+(a?c:0)),n.push(0,1),r.push(...s);i.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4,o+3,o+5,o+4)}for(let e of[-1,1]){let o=t.length/3;for(let i=0;i<=4;i++){let o=i/4,s=e*(.04+o*.44);t.push(s,.4,.09-o*o*.05,s,.4,-.1+o*.02-(o===1?-.1:0)),n.push(e*o,2,e*o,2),r.push(...a,...a)}for(let e=0;e<4;e++){let t=o+e*2;i.push(t,t+1,t+2,t+2,t+1,t+3)}}let l=this.g=new cu;l.setAttribute(`position`,new K(t,3)),l.setAttribute(`aK`,new K(n,2)),l.setAttribute(`color`,new K(r,3)),l.setIndex(i),l.computeVertexNormals(),l.setAttribute(`aT`,new ss(new Float32Array(e*4),4)),l.setAttribute(`aF`,new ss(new Float32Array(e*4),4)),l.instanceCount=0;let u=new _c({vertexColors:!0,side:2});s_(u,{key:`birds`,vertPars:`attribute vec2 aK; attribute vec4 aT, aF; varying vec2 vQuill;`,vertNormal:`float sn=sin(aT.w),cs=cos(aT.w);objectNormal.xz=mat2(cs,-sn,sn,cs)*objectNormal.xz;`,fragPars:`varying vec2 vQuill;`,frag:[[`#include <normal_fragment_maps>`,`
        float bands=sin(vQuill.x*83.+vQuill.y*16.)*sin(vQuill.y*142.);
        float fine=bands*(1.-smoothstep(.002,.03,fwidth(vQuill.y)));
        normal=normalize(normal+vec3(.08*fine,.04*fine,0.));
        diffuseColor.rgb*=(.96+.065*fine)*(1.-.18*uWet);`],[`#include <emissivemap_fragment>`,`
          vec3 Hq=normalize(uSunDir+normalize(cameraPosition-vFogW));
          float rough=.76+.12*fine-.32*uWet;
          totalEmissiveRadiance+=uFogSun*pow(saturate(dot(normal,mat3(viewMatrix)*Hq)),mix(37.,8.,rough))*.057;`]],vert:`vQuill=vec2(abs(position.x)+position.y*.2,position.z);/* aF：飛行 0..1、拍翅相位、低頭、大小 */ vec3 p = position; float f = aF.x; if ( aK.y > 1.5 ) { float s = sign( p.x ), t = abs( aK.x ); float a = sin( aF.y - t * 0.9 ) * 0.75 * t + 0.10; vec3 q = vec3(s*(.04+cos(a)*t*.44),.40+sin(a)*t*.44,p.z);
        vec3 c=vec3(s*(.052-.024*t),.365+.43*p.z-.041*t,p.z*.83-.14*t); p = mix( c, q, f ); } else if ( aK.y > 0.5 ) p = mix( p, vec3(p.x,.33-.13*(.33-p.y),p.z*.24-(.33-p.y)), f ); else { // Fold the neck forward without pulling the head through the breast.
        float n=smoothstep(.39,.565,p.y),bend=aF.z*(1.-f);
        p.y-=n*(f*.105+bend*.31);
        p.z+=n*(f*.04+bend*.13);
        p.y-=bend*.08*smoothstep(.06,.15,p.z); } p *= aF.w; float s_ = sin( aT.w ), c_ = cos( aT.w ); transformed = aT.xyz + vec3( p.x * c_ + p.z * s_, p.y, p.z * c_ - p.x * s_ );`}),this.mesh=new is(l,u),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.castShadow=!1,this.mesh.visible=!1}begin(){this.n=0}add(e,t,n,r,i,a,o,s){if(this.n>=this.cap)return;let c=this.n++;this.g.attributes.aT.setXYZW(c,e,t,n,r),this.g.attributes.aF.setXYZW(c,i,a,o,s)}end(){if(this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(let e of[`aT`,`aF`]){let t=this.g.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}}},p4=()=>({P:[],N:[],U:[],K:[],I:[]}),Q=(e=0,t=0,n=0)=>new W(e,t,n);function m4(e,t,n,r,i,a=0,o=0,s=0,c=Math.random){let l=t.length,u=e.P.length/3,d=Q(),f=Q(),p=Q(),m=[0];for(let e=1;e<l;e++)m.push(m[e-1]+t[e].distanceTo(t[e-1]));let h=Q(1,0,0);for(let g=0;g<l;g++){p.copy(t[Math.min(l-1,g+1)]).sub(t[Math.max(0,g-1)]).normalize(),f.copy(h).addScaledVector(p,-h.dot(p)).normalize(),h=f.clone(),d.crossVectors(p,f);let _=g/(l-1),v=n+(r-n)*_**.8;for(let r=0;r<=i;r++){let l=r/i*f_,p=Math.cos(l),h=Math.sin(l),y=f.x*p+d.x*h,b=f.y*p+d.y*h,x=f.z*p+d.z*h,S=r===i?0:(c()-.5)*s*v;if(r===i){let t=u+g*(i+1);e.P.push(e.P[t*3],e.P[t*3+1],e.P[t*3+2])}else e.P.push(t[g].x+y*(v+S),t[g].y+b*(v+S),t[g].z+x*(v+S));e.N.push(y,b,x),e.U.push(r/i*Math.max(1,Math.round(n*6)),m[g]*.9),e.K.push(0,a+(o-a)*_)}}for(let t=0;t<l-1;t++)for(let n=0;n<i;n++){let r=u+t*(i+1)+n,a=r+i+1;e.I.push(r,r+1,a,a,r+1,a+1)}}function h4(e,t,n,r,i,a,o){let s=e.P.length/3,c=(a&1)*.5,l=(a>>1)*.5;for(let[a,s]of[[-1,-1],[1,-1],[-1,1],[1,1]]){e.P.push(t.x+n.x*a+r.x*s,t.y+n.y*a+r.y*s,t.z+n.z*a+r.z*s);let u=i.clone().addScaledVector(n,a*.35).addScaledVector(r,s*.35).normalize();e.N.push(u.x,u.y,u.z),e.U.push(c+.006+(a+1)*.247,l+.006+(s+1)*.247),e.K.push(1,o)}e.I.push(s,s+1,s+2,s+2,s+1,s+3)}function g4(e,t,n,r,i,a,o){for(let s=0;s<r;s++){let r=a()*f_,c=s%3==2?.25+a()*.3:.85+a()*.5,l=Q(Math.cos(r),0,Math.sin(r)),u=Q(-Math.sin(r)*Math.cos(c),Math.sin(c),Math.cos(r)*Math.cos(c)),d=t.clone().add(Q((a()-.5)*n*1.1,(a()-.5)*n*o,(a()-.5)*n*1.1)),f=d.clone().sub(i);f.y=Math.abs(f.y)*1.5+1.2,f.normalize();let p=n*(.75+a()*.5);h4(e,d,l.multiplyScalar(p),u.multiplyScalar(p*(o<.3?.52:.9)),f,a()*4|0,1)}}var _4=(e,t,n,r,i,a,o=.12)=>{let s=[e.clone()],c=e.clone(),l=t.clone().normalize();for(let e=1;e<=i;e++)l.add(Q((a()-.5)*o,r/i+(a()-.5)*o*.6,(a()-.5)*o)).normalize(),c.addScaledVector(l,n/i),s.push(c.clone());return s};function v4(e,t,n=!1){let r=p_(500+e*17),i=p4(),a=[2.3,1.7,2.9][e],o=[4.6,4.1,4.4][e],s=[5.9,5,6.8][e],c=t===0?8:t===1?5:3,l=Q((r()-.5)*.3,1,(r()-.5)*.3),u=_4(Q(0,-.35,0),l,a+.35,.05,t?2:5,r,.16),d=p_(9+e),f=p_(138+e);if(m4(i,u,.33,.19,c,0,.02,t?0:.22,d),t===0)for(let e=0;e<5;e++){let e=r()*f_;m4(i,[Q(Math.cos(e)*.12,.5,Math.sin(e)*.12),Q(Math.cos(e)*.36,.08,Math.sin(e)*.36),Q(Math.cos(e)*.75,-.16,Math.sin(e)*.75)],.17,.05,5,0,0,.1,d)}let p=u[u.length-1].clone().lerp(u[u.length-2],t?.16:.75),m=Q(0,s-1.6,0),h=4+ +(e===2),g=[];for(let e=0;e<h;e++){let c=e/h*f_+r()*.7,l=o*(.42+r()*.2),u=_4(p,Q(Math.cos(c)*.95,1.15+r()*.35,Math.sin(c)*.95),Math.hypot(l,s-a-.9)+.25,-.18,t?2:4,r,.22);m4(i,u,.185,.075,t===2?3:t?4:6,.02,.25,t?0:.15,d);let m=u[u.length-1];for(let e=0;e<3;e++){let a=c+(e-1)*.75+(r()-.5)*.4,l=_4(m,Q(Math.cos(a),.42+r()*.3,Math.sin(a)),o*(.36+r()*.2),.05,t?1:3,r,.25);if(!n){let e=l[l.length-1],t=s-.28+.17*Math.sin(e.x*1.7+e.z)-.2*Math.hypot(e.x,e.z)/o-e.y;for(let e=1;e<l.length;e++)l[e].y+=t*e/(l.length-1)}if((t<2||n)&&m4(i,l,.07,.02,t?3:4,.25,.6,0,d),g.push(l[l.length-1],l[Math.floor(l.length/2)]),t===0)for(let e=0;e<2;e++)m4(i,_4(l[2],Q(f()-.5,.2+f()*.5,f()-.5),.7+f()*.6,.1,2,f,.5),.025,.006,3,.5,.8,0,d)}}if(!n){let n=p_(70+e),r=[.72,1.04,1.49][t];for(let e=0;e<g.length;e++){let a=g[e],o=e%2;o&&e%6==3||(o&&(a.y=Math.min(s-.72,a.y+.13)),g4(i,a,r*(o?.81:1),[6,3,1][t],m,n,.24))}for(let e=0;e<[12,8,5][t];e++){let e=n()*f_,a=Math.sqrt(n())*o*.74;g4(i,Q(Math.cos(e)*a,s+.11+.13*Math.cos(3*e),Math.sin(e)*a),r,[5,3,1][t],m,n,.19)}}return x4(i)}function y4(e,t){let n=p_(900+e),r=p4(),i=Q(0,.3,0);if(!t)for(let e=0;e<6;e++){let e=n()*f_;m4(r,_4(Q(0,-.1,0),Q(Math.cos(e)*.8,1,Math.sin(e)*.8),.9+n()*.5,0,2,n,.4),.03,.008,3,0,.6)}let a=t?5:13;for(let e=0;e<a;e++){let e=n()*f_,a=Math.sqrt(n())*.8;g4(r,Q(Math.cos(e)*a,.35+(1-a)*.75*n()+.15,Math.sin(e)*a),t?.6:.42,t?2:4,i,n,.7)}return x4(r)}function b4(e,t){let n=p_(300+e),r=new ic(1,t?4:2).attributes.position,i=p4(),a=new Map,o=Array.from({length:11},()=>({n:Q(n()-.5,n()-.35,n()-.5).normalize(),d:.62+n()*.3})),s=Q(),c=Array.from({length:5},()=>({x:(n()-.5)*.75,z:(n()-.5)*.75,h:.9+n()*1.5,w:.2+n()*.12}));c[0].x=c[0].z=0,c[0].h=2.9,c[0].w=.34;for(let n=0;n<r.count;n++){s.fromBufferAttribute(r,n).normalize();let l=s.toArray().map(e=>e.toFixed(4)).join(),u=a.get(l);if(u===void 0){u=i.P.length/3,a.set(l,u);let n=s.clone();if(t){let t=s.y;n.set(s.x*.85,0,s.z*.85);let r=0;for(let e of c)r=Math.max(r,e.h*Math.exp(-((n.x-e.x)**2+(n.z-e.z)**2)/(e.w*e.w)));let i=Math.sin(s.x*13+e)*Math.sin(s.z*11)*.06;n.y=t>0?.25*t+r*(.9+i*2):t*.4,n.x+=i*.6}else{let t=1;for(let e of o){let n=s.dot(e.n);n>0&&(t=Math.min(t,e.d/n))}n.multiplyScalar(t*(1+Math.sin(s.x*9+e)*Math.sin(s.y*8)*Math.sin(s.z*10)*.05)),n.y=n.y*.72+.12}i.P.push(n.x,n.y,n.z),i.N.push(0,0,0),i.U.push(n.x*.6+n.z*.35,n.y*.6+n.z*.3),i.K.push(t?2:3,0)}i.I.push(u)}let l=x4(i);return l.computeVertexNormals(),l}var x4=e=>{let t=new ro;return t.setAttribute(`position`,new K(e.P,3)),t.setAttribute(`normal`,new K(e.N,3)),t.setAttribute(`uv`,new K(e.U,2)),t.setAttribute(`aK`,new K(e.K,2)),t.setIndex(e.I),t},S4=(e,t)=>{let n=new cu;for(let t in e.attributes)n.setAttribute(t,e.attributes[t]);return n.setIndex(e.index),n.setAttribute(`aT`,new ss(new Float32Array(t*4),4)),n.setAttribute(`aR`,new ss(new Float32Array(t*4),4)),n.instanceCount=0,n.boundingSphere=new Sa(new W,1e5),n},C4=class{scanned=!1;group=new ti;lots=new Map;mat;dm;tris={};constructor(e){let t=`attribute vec2 aK; attribute vec4 aT, aR; varying vec4 vK; uniform vec4 uBloom; uniform float uGreen;
      vec3 plc_( vec3 p ) { /* aR：轉向、倒下角度、倒下方向、亂數 */ float s = sin( aR.x ), c = cos( aR.x ); p *= aT.w; p = vec3( p.x * c + p.z * s, p.y, p.z * c - p.x * s ); if ( aR.y > 0.0 ) { vec2 d = vec2( sin( aR.z ), cos( aR.z ) ); float h = dot( p.xz, d ), a = sin( aR.y ), b = cos( aR.y ); float h2 = h * b + p.y * a, y2 = p.y * b - h * a; p.xz += d * ( h2 - h ); p.y = y2; } return p; }`,n=`vec3 q_ = plc_( position ); q_.xz += uWind.xy * uWind.z * aK.y * ( 0.10 + 0.10 * sin( uTime * 1.3 + aT.x + q_.y * 0.7 ) ) + vec2( sin( uTime * 3.1 + q_.x * 2.0 + aT.z ), cos( uTime * 2.7 + q_.z * 2.0 ) ) * aK.y * 0.018; transformed = q_ + aT.xyz;`,r=this.mat=new _c({map:e,side:2,alphaTest:.45,alphaToCoverage:!0}),i=sv;s_(r,{key:`flora`,field:`flora`,uniforms:i,vertPars:t,vertNormal:`objectNormal = normalize( plc_( normal ) );`,vert:n+` vK = vec4( aK.x, max( uGreen, uBloom.z < 0.0 ? 0.0 : 1.0 - smoothstep( uBloom.z - uBloom.w, uBloom.z, distance( aT.xz, uBloom.xy ) ) ), aR.w, position.y );`,fragPars:`varying vec4 vK; uniform sampler2D tBark,tBarkN,tStone,tStoneN;`,frag:[[`#include <map_fragment>`,`vec2 st=vMapUv,dx=dFdx(st),dy=dFdy(st);
          vec4 nr=vec4(.5,.5,.64,1.);
          if(vK.x>1.5){
            vec3 so=textureGrad(tStone,st,dx,dy).rgb;
            nr=textureGrad(tStoneN,st,dx,dy);
            diffuseColor.rgb=so*(vK.x>2.5?vec3(.85,.87,.92):vec3(1.27,.79,.55))*(.89+.26*vK.z);
          }
          else if ( vK.x > 0.5 ) {
            vec4 lf=textureGrad(map,st,dx,dy);
            // Same alpha-to-coverage curve, before tint, lighting and fog.
            float alpha=lf.a*1.04;
            float coverage=smoothstep(alphaTest,alphaTest+max(1e-6,fwidth(alpha)),alpha);
            if(coverage==0.)discard;
            nr.xy+=.25*(lf.rg-.17);nr.b=.51+.18*lf.g;
            float lum = dot( lf.rgb, vec3( 0.3, 0.6, 0.1 ) ); vec3 dry = mix( lf.rgb, lum * vec3( 1.28, 1.05, 0.52 ), 0.62 ) * 1.18; vec3 c = mix( dry, lf.rgb * vec3( 0.95, 1.25, 0.75 ) * 1.2, vK.y ); diffuseColor = vec4( c * ( 0.68 + 0.52 * vK.z + .12*sin(vFogW.x*2.+vFogW.z) ) * ( vK.w > 3.0 ? mix( 0.42, 0.92, smoothstep( 4.0, 6.2, vK.w ) ) : 0.7 ), coverage ); }
          else {
            vec2 uvB=st*vec2(.62,.42);
            vec3 bk=textureGrad(tBark,uvB,dx*vec2(.62,.42),dy*vec2(.62,.42)).rgb;
            nr=textureGrad(tBarkN,uvB,dx*vec2(.62,.42),dy*vec2(.62,.42));
            float rub=(1.-smoothstep(.28,.62,abs(vK.w-1.46+.22*sin(st.x*8.+vK.z*27.)+.22*nr.a)))
              *smoothstep(.34,.68,sin(st.x*6.28+vK.z*17.)+.34*nr.a);
            bk=mix(bk,vec3(.34,.192,.091)*(.78+.35*nr.a),rub*.68);
            nr.xy=mix(nr.xy,vec2(.5),rub*.65);
            diffuseColor.rgb=bk*(.79+.34*nr.a)*(.93+.17*sin(vK.w*3.+vK.z*17.));
          } diffuseColor.rgb *= mix( 1.0, 0.6, uWet * ( vK.x > 0.5 && vK.x < 1.5 ? 0.35 : 1.0 ) );
          float faceDirection = gl_FrontFacing || ( vK.x > 0.5 && vK.x < 1.5 ) ? 1.0 : -1.0; vec3 normal = normalize( vNormal ) * faceDirection; normal=normalize(normal+vec3(nr.xy-.5,0.)*.78);`],[`#include <emissivemap_fragment>`,`vec3 Hf=normalize(uSunDir+normalize(cameraPosition-vFogW));float spec=pow(saturate(dot(normal,mat3(viewMatrix)*Hf)),mix(38.,9.,nr.b));totalEmissiveRadiance+=uFogSun*spec*(.024+.09*uWet);if ( vK.x > 0.5 && vK.x < 1.5 ) { vec3 vd = normalize( vFogW - cameraPosition ); totalEmissiveRadiance += diffuseColor.rgb * uFogSun * pow( max( dot( vd, uSunDir ), 0.0 ), 3.0 ) * 0.9; totalEmissiveRadiance+=diffuseColor.rgb*vec3(.72,.89,.29)*saturate(dot(-normal,mat3(viewMatrix)*uSunDir)); }`]]});let a=this.dm=new vc({map:e,alphaTest:.4,side:2});a.onBeforeCompile=e=>{Object.assign(e.uniforms,Y,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime; uniform vec3 uWind; `+t).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+n+` vK = vec4( aK.x );`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vK;`).replace(`#include <map_fragment>`,`diffuseColor.a = vK.x > 0.5 && vK.x < 1.5 ? texture2D( map, vMapUv ).a : 1.0;`)},a.customProgramCacheKey=()=>`floraDepth`;for(let e=0;e<3;e++){for(let t=0;t<3;t++)this.lot(`tree${e}_${t}`,v4(e,t),[8,16,60][t],t===0);for(let t=0;t<2;t++)this.lot(`bush${e}_${t}`,y4(e,t),[14,70][t],t===0);this.lot(`rock`+e,b4(e,!1),24,!0)}this.lot(`baobab`,function(){let e=p4(),t=p_(124),n=Q(0,5,0),r=[Q(0,-.3,0),Q(0,.32,0),Q(.08,1.4,.06),Q(.06,2.9,.09),Q(-.07,3.65,.15),Q(0,4,.08)];m4(e,r,.71,.4,20,0,0,.16,t);for(let n=0;n<12;n++){let r=n*2.4,i=Math.sin(r),a=Math.cos(r);m4(e,[Q(i*.94,-.14,a*.94),Q(i*.58,.32,a*.58),Q(i*.49,1.3,a*.49),Q(i*.32,2.9,a*.32)],.215,.055,5,0,0,.26,t)}for(let i=0;i<7;i++){let a=i*2.4,o=Math.sin(a),s=Math.cos(a),c=_4(r[4],Q(o,.68+t(),s),2.5+t(),.38,4,t,.46);m4(e,c,.27,.095,6,.01,.12,.17,t);for(let r=-1;r<=1;r++){let i=_4(c[4],Q(o+s*r,.6+t(),s-o*r),.95+t()*.7,.5,3,t,.54);m4(e,i,.1,.014,4,.12,.62,.16,t),g4(e,i[3],.68,7,n,t,.68)}}return x4(e)}(),1,!0),this.lot(`mound0`,b4(7,!0),16,!0),this.lot(`snag`,v4(1,0,!0),4,!0),this.lot(`twig`,this.twig(),6,!0);{let e=p4(),t=p_(3);m4(e,_4(Q(-1.1,.16,0),Q(1,.05,.1),2.2,0,4,t,.15),.19,.13,7,0,0,.2,t),this.lot(`log`,x4(e),6,!0)}}leaf(e){this.mat.map=this.dm.map=e}replace(e){for(let t of this.lots.values()){let n=t.key===`baobab`?`baobab`:/^tree\d_0$/.test(t.key)?`acacia`:/^rock/.test(t.key)?`boulder`:t.key===`mound0`?`mound`:/^bush\d_0$/.test(t.key)?`bush`:null;if(!n||!e[n])continue;let r=t.g;t.g=S4(e[n],t.cap),t.m.geometry=t.g,r.dispose(),this.tris[t.key]=t.g.index.count/3,this.fr=0}}twig(){let e=p4(),t=p_(12),n=_4(Q(-.45,.03,0),Q(1,.06,0),.95,0,4,t,.2);m4(e,n,.022,.008,5,0,0,0,t);for(let t=1;t<5;t++)for(let r of[-1,1])h4(e,n[t].clone().add(Q(.05,.03,r*.12)),Q(.16,.02,.05*r),Q(-.03,.05,.16),Q(0,1,0),(t+r+4)%4,0);return x4(e)}lot(e,t,n,r){let i=S4(t,n),a=new is(i,this.mat);a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.castShadow=r,a.receiveShadow=r,a.customDepthMaterial=this.dm,a.visible=!1,a.renderOrder=r?0:3,this.tris[e]=t.index.count/3,this.lots.set(e,{key:e,g:i,m:a,n:0,cap:n}),this.group.add(a)}put(e,t,n,r,i,a,o,s,c){if(e.n>=e.cap)return;let l=e.n++*4,u=e.g.attributes.aT.array,d=e.g.attributes.aR.array;(u[l]!==Math.fround(t)||u[l+1]!==Math.fround(n)||u[l+2]!==Math.fround(r)||u[l+3]!==Math.fround(i)||d[l]!==Math.fround(a)||d[l+1]!==Math.fround(o)||d[l+2]!==Math.fround(s)||d[l+3]!==Math.fround(c))&&(e.firstChange??=l,e.endChange=l+4,u[l]=t,u[l+1]=n,u[l+2]=r,u[l+3]=i,d[l]=a,d[l+1]=o,d[l+2]=s,d[l+3]=c)}fr=0;dyn=[];update(e,t,n,r,i=!1){if(i||this.fr++%6==0){for(let e of this.lots.values())e.key!==`snag`&&e.key!==`twig`&&e.key!==`log`&&(e.n=0);for(let i of sy){if(this.scanned&&(i.k===`rock`||i.k===`mound`))continue;let a=i.x-e,o=i.z-t,s=Math.hypot(a,o),c=i.k===`tree`?7*i.S:2;s>c+26&&a*n+o*r<s*.52-c||s>235||i.k===`bush`&&s>93||i.k===`rock`&&s>110||this.put(this.pick(i,s),i.x,i.y-.05,i.z,i.S,i.yaw,0,0,Math.abs(i.x*.37+i.z*.71)%1)}for(let e of this.lots.values())this.flush(e)}if(this.dyn.length||this.had){for(let e of[`snag`,`twig`,`log`]){let t=this.lots.get(e);t.n=0;for(let n of this.dyn)n.kind===e&&!(this.scanned&&e===`snag`)&&this.put(t,n.x,n.y,n.z,n.S,n.yaw,n.lean,n.dir,.4);this.flush(t)}this.had=this.dyn.length>0}}had=!1;pick(e,t){let n=e=>this.lots.get(e);if(e.x===cy[0]&&e.z===cy[1]&&t<160)return n(`baobab`);if(e.k===`tree`){let r=n(`tree${e.v}_${t<21?0:t<55?1:2}`);return r.n<r.cap?r:n(`tree${e.v}_2`)}if(e.k===`bush`){let r=n(`bush${e.v}_${t<16?0:1}`);return r.n<r.cap?r:n(`bush${e.v}_1`)}return n(e.k===`mound`?`mound0`:`rock`+e.v)}flush(e){if(e.g.instanceCount=e.n,e.m.visible=e.n>0,e.firstChange!==void 0&&e.endChange!==void 0){for(let t of[`aT`,`aR`]){let n=e.g.attributes[t];n.clearUpdateRanges(),n.addUpdateRange(e.firstChange,e.endChange-e.firstChange),n.needsUpdate=!0}e.firstChange=e.endChange=void 0}}},w4=class{mesh;wells;wg;rip={value:Array.from({length:8},()=>new Sn(0,0,0,-99))};ri=0;constructor(e){let t=[],n=[],r=[];{let e=Z.pond[0],i=Z.pond[1],a=_v.pond,o=t.length/3;t.push(e,a,i),n.push(0);for(let s=0;s<28;s++){let c=s/28*Math.PI*2;t.push(e+Math.cos(c)*29,a,i+Math.sin(c)*29),n.push(0),r.push(o,o+1+(s+1)%28,o+1+s)}}for(let e=0;e<=64;e++){let i=-330+e*10.3,a=vv(i),o=t.length/3;t.push(i,_v.river,a-24,i,_v.river,a+24),n.push(1,1),e<64&&r.push(o,o+1,o+2,o+2,o+1,o+3)}let i=new ro;i.setAttribute(`position`,new K(t,3)),i.setAttribute(`aF`,new K(n,1)),i.setIndex(r);let a=t=>s_(new yo({transparent:!0,depthWrite:!1}),{key:`water`+(t?`w`:``),uniforms:{...by,...hy,tWN:{value:e},uRip:this.rip,uSunC:Y.uSunC},vertPars:`${t?`attribute vec4 aW; varying vec2 vBasin;`:`attribute float aF;`} varying float vFl;`,vert:t?`vBasin=position.xz; transformed = vec3( aW.x + position.x * aW.z, aW.y, aW.w + position.z * aW.z ); vFl = 0.0;`:`vFl = aF;`,fragPars:`${Sy} ${my} ${t?`varying vec2 vBasin;`:``} uniform sampler2D tWN; uniform vec4 uRip[8]; uniform vec3 uSunC; uniform vec3 uAmb[6]; varying float vFl;`,frag:[[`#include <map_fragment>`,`vec2 p = vFogW.xz; float dep = vFogW.y - hAt( p ).x; if ( dep < 0.0 ) discard; vec3 V = cameraPosition - vFogW; float dist = length( V ); V /= dist;
        vec2 fl = vec2( - uTime * 0.55 * vFl, 0.0 ); vec2 a = texture2D( tWN, ( p - fl ) * 0.21 + uTime * 0.012 ).xy, b = texture2D( tWN, ( p - fl * 1.25 ) * vec2( 0.47, 0.55 ) - uTime * vec2( 0.017, 0.011 ) ).xy; vec2 n2 = ( a + b - 1.0 ) * ( 0.16 + 0.20 * vFl + 0.4 * uWet ) * mix( 1.0, 0.4, smoothstep( 10.0, 80.0, dist ) );
        for ( int i = 0; i < 8; i ++ ) { float t = uTime - uRip[ i ].w; if ( t > 0.0 && t < 3.0 ) { vec2 e = p - uRip[ i ].xy; float l = length( e ), q = l - t * 1.5; float w = exp( - q * q * 5.0 ) * sin( q * 14.0 ) * uRip[ i ].z * ( 1.0 - t / 3.0 ); n2 += e / max( l, 0.05 ) * w * 0.8; } }
        if ( uWet > 0.05 ) { vec2 c = floor( p * 3.0 ), f = fract( p * 3.0 ) - 0.5; float r = h21( c ), t = fract( uTime * 1.3 + r * 7.0 ), l = length( f ); n2 += f / max( l, 0.03 ) * exp( - (l-t*.45)*(l-t*.45)*256.0 ) * ( 1.0 - t ) * uWet * 1.1 * step( dist, 30.0 ); }
        vec3 N = normalize( vec3( n2.x, 1.0, n2.y ) ); float fr = 0.03 + 0.97 * pow( 1.0 - max( dot( N, V ), 0.0 ), 5.0 ); vec3 R = reflect( - V, N ); R.y = abs( R.y ) + 0.02; vec3 rc = mix( uFogCol, skyCol( normalize( R ), 1.5 ), smoothstep( 0.0, 0.2, R.y ) );
        float cl = 1.0 - exp( - dep * 2.3 ); vec3 body = mix( vec3( 0.250, 0.190, 0.110 ), vec3( 0.060, 0.070, 0.045 ), cl ) * ( uAmb[ 2 ] * 1.2 + uSunC * max( uSunDir.y, 0.05 ) * 0.30 );
        float sp = pow( max( dot( R, uSunDir ), 0.0 ), mix(420.,140.,uWet) ); vec3 c = mix( body, rc, clamp( fr * 0.92, 0.0, 1.0 ) ) + uSunC * sp * 0.9;
        float foam = (1.0-smoothstep(0.0,0.10,dep+(a.x-.5)*.12)) * 0.22; c += foam * uAmb[ 2 ]; diffuseColor = vec4( c, clamp( smoothstep( 0.0, 0.09, dep ) * mix( 0.55, 0.97, cl ) + fr * 0.4, 0.0, 1.0 ) * smoothstep( 0.0, 0.05, dep ) );
        ${t?`
          // Round pool inside the metre-spaced ground grid. Break up the muddy lip.
          float radius=length(vBasin)+.042*(a.x+b.y-1.);
          float edge=max(smoothstep(.69,.96,radius),1.-smoothstep(.015,.16,dep));
          vec3 silt=vec3(.18,.108,.058)*(.8+.4*b.x)*(uAmb[2]+uSunC*.24);
          vec3 reflection=mix(body,rc,.14+.33*fr)+uSunC*sp*.28;
          diffuseColor=vec4(mix(reflection,silt,edge),(.83+.12*fr)
            *smoothstep(0.,.036,dep)*(1.-smoothstep(.86,1.,radius)));
        `:``}`]]});this.mesh=new is(i,a(!1)),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=6;let o=new tc(1,36).rotateX(-Math.PI/2),s=this.wg=new cu;s.setAttribute(`position`,o.attributes.position),s.setAttribute(`normal`,o.attributes.normal),s.setIndex(o.index),s.setAttribute(`aW`,new ss(new Float32Array(16),4)),s.instanceCount=0,this.wells=new is(s,a(!0)),this.wells.frustumCulled=!1,this.wells.matrixAutoUpdate=!1,this.wells.renderOrder=6}ripple(e,t,n){this.rip.value[this.ri++&7].set(e,t,Math.min(1,.25+n*.5),Y.uTime.value)}setWells(e){let t=this.wg.attributes.aW,n=Math.min(4,e.length);for(let r=0;r<4;r++){let i=e[r],a=by.uWell.value[r];r<n?(t.setXYZW(r,i.x,i.level,i.r*.73,i.z),a.set(i.x,i.z,i.r,i.level)):a.z=0}this.wg.instanceCount=n,this.wells.visible=n>0,n&&(t.needsUpdate=!0)}},T4=144,E4=15,e3=class{group=new ti;d=new Float32Array(2160);n=0;geo;at;mesh;markers=new ui;guideDepth={value:null};viewport={value:new U};rain;uRain={value:0};path;pg;ring;uRingA={value:new Sn};uLight={value:1};uFade={value:1};constructor(e){let t=this.geo=new cu;t.setAttribute(`position`,new K([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,2,1,3]);let n=this.at=new Su(new Float32Array(1728),12);n.setUsage(mt),t.setAttribute(`aP`,new oo(n,4,0)),t.setAttribute(`aC`,new oo(n,4,4)),t.setAttribute(`aQ`,new oo(n,4,8)),t.instanceCount=0;let r=new yo({transparent:!0,depthWrite:!1,map:e});s_(r,{key:`puffs`,uniforms:{guideDepth:this.guideDepth,viewport:this.viewport},vertPars:`attribute vec4 aP, aC, aQ; varying vec4 vC; varying vec3 vQ; varying vec2 localP;`,vert:`vec3 cp = aP.xyz; vec3 toC = normalize( cameraPosition - cp ), rt = normalize( cross( vec3( 0.0, 1.0, 0.0 ), toC ) ), up = cross( toC, rt ); float s = sin( aQ.x ), c = cos( aQ.x ); vec2 k = vec2( position.x * c - position.y * s, position.x * s + position.y * c ) * aP.w; if ( aQ.z != 0.0 || aQ.w != 0.0 ) { /* 水滴沿著飛的方向拉長 */ vec2 v = vec2( aQ.z, aQ.w ); float l = length( v ); v /= l; k = v * position.y * aP.w * ( 1.0 + min( l * 0.28, 2.2 ) ) + vec2( v.y, -v.x ) * position.x * aP.w; } localP=position.xy;
      if(aQ.y<1.5)k*=vec2(1.51,.92);
      transformed = cp + rt * k.x + up * k.y; vC = aC; vQ = vec3( ( position.xy * 0.5 + 0.5 ) * 0.496 + 0.002 + vec2( mod( aQ.y, 2.0 ), 1.0 - floor( aQ.y * 0.5 ) ) * 0.5, aQ.y );`,fragPars:`varying vec4 vC; varying vec3 vQ; varying vec2 localP; uniform sampler2D guideDepth; uniform vec2 viewport; uniform vec3 uSunC, uAmb[6];`,frag:[[`#include <map_fragment>`,`vec4 t = texture2D( map, vQ.xy );
        float z=texture2D(guideDepth,gl_FragCoord.xy/viewport).r;
        float gap=.06/(1.-z*(1.-.06/900.))-1./gl_FragCoord.w;
        if(gap<=0. || (vQ.z>=1.5 && dot(localP,localP)>=.9801))discard;
        vec3 li = vQ.z > 2.5 ? vec3( 1.0 ) : uAmb[ 2 ] * 0.75 + uAmb[ 0 ] * 0.45 + uSunC * 0.17 * ( 0.4 + t.r ); vec3 bk = uFogSun * pow( max( dot( normalize( vFogW - cameraPosition ), uSunDir ), 0.0 ), 5.0 ) * (0.5+1.15*(1.-smoothstep(.19,.52,uSunDir.y))); diffuseColor = vec4( vC.rgb * ( li + ( vQ.z > 2.5 ? vec3( 0.0 ) : bk ) ) * ( vQ.z > 2.5 ? 1.0 : 0.55 + 0.75 * t.r ), t.g * vC.a );
        if(vQ.z<1.5){
          vec2 p=localP;
          vec2 wr=vec2(sin(p.y*7.+p.x*3.),cos(p.x*9.-p.y*4.));
          vec2 q=p+.115*wr+.068*sin(p.yx*16.+wr);
          float fade=1.-smoothstep(.54,.99,max(abs(p.x),abs(p.y)));
          float mist=exp(-3.6*dot(q,q))*(.37+.48*t.r+.15*wr.y);
          diffuseColor.a=vC.a*fade*mist*smoothstep(0.,.24,gap);
        }else{
          diffuseColor.a*=smoothstep(0.,.045,gap)*(1.-smoothstep(.61,.99,length(localP)));
        }`]]}),r.depthTest=!1,this.mesh=new is(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.matrixAutoUpdate=!1;{let e=new cu;e.setAttribute(`position`,new K([-1,0,0,1,0,0,0,1,0],3)),e.setIndex([0,1,2]);let t=new Float32Array(6e3);for(let e=0;e<t.length;e++)t[e]=Math.random();e.setAttribute(`aI`,new ss(t,4)),e.instanceCount=1500;let n=new mc({transparent:!0,depthWrite:!1,uniforms:{...Y,uRain:this.uRain},vertexShader:`attribute vec4 aI; uniform float uTime, uRain; uniform vec3 uWind; varying float vA; void main() { vec3 B = vec3( 18.0, 11.0, 18.0 ); vec3 c = cameraPosition; vec3 v = vec3( uWind.x * uWind.z * 3.2, -13.0, uWind.y * uWind.z * 3.2 ); vec3 p = aI.xyz * B + v * ( uTime + aI.w ); p = c + ( fract( ( p - c ) / B ) - 0.5 ) * B; float d = distance( p, c );
        if(d<=1.15 || aI.w-.035>=uRain){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}
        vec3 dir = normalize( v ), sd = normalize( cross( dir, c - p ) ); float farDrop=smoothstep(2.,10.,d);
        float streak=(.13+.19*aI.z)*(1.-.42*farDrop);
        p+=sd*position.x*(.00085+.00042*d)+dir*position.y*streak;
        vA=smoothstep(1.15,2.65,d)*(1.-.68*farDrop)*(.24-.19*position.y)
          *smoothstep(aI.w-.035,aI.w+.035,uRain);
        gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 ); }`,fragmentShader:`uniform vec3 uFogCol; varying float vA; void main() { gl_FragColor = vec4( uFogCol * 1.16 + 0.07, vA );
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.rain=new is(e,n),this.rain.frustumCulled=!1,this.rain.renderOrder=9,this.rain.matrixAutoUpdate=!1,this.rain.visible=!1}{let e=this.pg=new ro;e.setAttribute(`position`,new ga(new Float32Array(384),3).setUsage(mt)),e.setAttribute(`uv`,new ga(new Float32Array(256),2).setUsage(mt));let t=[];for(let e=0;e<63;e++)t.push(e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3);e.setIndex(t),e.setDrawRange(0,0);let n=new mc({transparent:!0,depthWrite:!1,side:2,uniforms:{...Y,uL:this.uLight},vertexShader:`varying vec2 vU; varying float vD; void main() { vU = uv; vec4 p = viewMatrix * vec4( position, 1.0 ); vD = -p.z; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 vU; varying float vD; uniform float uTime, uL; void main() {
        float s=(vU.y-uTime*1.5)/1.12;
        vec2 q=vec2(vU.x-.5,fract(s)-.5);
        float dart=abs(q.y-.11+.66*abs(q.x));
        float aa=min(.16,fwidth(dart));
        float a=(1.-smoothstep(.028,.104+aa,dart))*(1.-smoothstep(.16,.35,abs(q.x)));
        a*=smoothstep(.6,1.8,vU.y)*(1.-smoothstep(18.,40.,vD));
        gl_FragColor=vec4(1.,.83,.42,a*.83);
#include <colorspace_fragment>
}`});this.path=new is(e,n),this.path.frustumCulled=!1,this.path.renderOrder=7,this.path.matrixAutoUpdate=!1}{let e=new nc(1,1,1,40,1,!0).translate(0,.5,0),t=new mc({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{...Y,uT:this.uRingA,uL:this.uLight,uF:this.uFade},vertexShader:`varying vec2 vU; uniform vec4 uT; void main() { vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4( uT.x + position.x * uT.w, uT.y + position.y * 0.42, uT.z + position.z * uT.w, 1.0 ); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uL, uF; void main() { float a = pow( 1.0 - vU.y, 3.0 ) * ( 0.17 + 0.07 * sin( uTime * 3.2 ) ) + (1.0-smoothstep(0.0,0.10,vU.y)) * 0.26; gl_FragColor = vec4( vec3( 1.0, 0.74, 0.36 ) * a * uL * uF * smoothstep(.08,.9,.5+.5*sin(vU.x*37.699-uTime*1.9)), 1.0 );
#include <colorspace_fragment>
}`});this.ring=new is(e,t),this.ring.frustumCulled=!1,this.ring.renderOrder=7,this.ring.matrixAutoUpdate=!1}this.group.add(this.rain),this.markers.add(this.path,this.ring,this.mesh);for(let e of[this.path,this.ring]){let t=e.material;t.depthTest=!1,t.forceSinglePass=!0,Object.assign(t.uniforms,{guideDepth:this.guideDepth,viewport:this.viewport}),t.fragmentShader=`uniform sampler2D guideDepth; uniform vec2 viewport; `+t.fragmentShader.replace(`void main() {`,`void main() { float sceneZ=texture2D(guideDepth,gl_FragCoord.xy/viewport).r;float contact=smoothstep(-.025,.045,.06/(1.-sceneZ*(1.-.06/900.))-1./gl_FragCoord.w);`).replace(`#include <colorspace_fragment>`,e===this.path?`gl_FragColor.a*=contact;
#include <colorspace_fragment>`:`gl_FragColor.rgb*=contact;
#include <colorspace_fragment>`)}}add(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=(this.n<T4?this.n++:Math.random()*T4|0)*E4,m=this.d;m[p]=e,m[p+1]=t,m[p+2]=n,m[p+3]=r,m[p+4]=i,m[p+5]=a,m[p+6]=o,m[p+7]=s,m[p+8]=0,m[p+9]=c,m[p+10]=l,m[p+11]=Math.random()*6.28,m[p+12]=u,m[p+13]=d,m[p+14]=f}spawn(e){let t=Math.random,n=e=>(t()-.5)*e,r=e.p,i=Math.hypot(e.dx,e.dy,e.dz),a=Y.uGreen.value,o=Y.uWet.value;if(e.k===`dust`){let i=Math.min(4,1+r*2.2)*(1-o*.8)|0;for(let o=0;o<i;o++)this.add(e.x+n(.4),e.y+.05,e.z+n(.4),e.dx*.3+n(.7),.15+t()*.45*(.5+r),e.dz*.3+n(.7),.05+t()*.07+Math.min(1,r)*.09,.26+Math.min(1,r)*.4,.7+t()*.7,0,.62,.43-a*.05,.27)}else if(e.k===`sand`)for(let r=0;r<16;r++){let i=.75+t()*.5;this.add(e.x,e.y,e.z,e.dx*i+n(1.5),e.dy*i+n(1.1),e.dz*i+n(1.5),.1+t()*.1,.75,.8+t()*.6,r%3?0:1,.74,.54,.34)}else if(e.k===`spray`){let a=Math.min(44,20+r*18)|0;for(let r=0;r<a;r++){let r=.65+t()*.55;this.add(e.x+n(.05),e.y,e.z+n(.05),e.dx*r+n(i*.22),e.dy*r+n(i*.18),e.dz*r+n(i*.22),.01+t()*t()*.03,.01,.9+t()*.5,2,1.25,1.35,1.45)}t()<.6&&this.add(e.x,e.y,e.z,e.dx*.7+n(.9),e.dy*.7,e.dz*.7+n(.9),.07,.6,.6,0,.85,.92,.97)}else if(e.k===`splash`){let i=Math.min(22,5+r*14)|0;for(let n=0;n<i;n++){let n=t()*6.28,i=.6+t()*1.4*(.6+r);this.add(e.x+Math.cos(n)*.15,e.y,e.z+Math.sin(n)*.15,Math.cos(n)*i,1.2+t()*2.4*(.5+r),Math.sin(n)*i,.01+t()*t()*.028,0,.8+t()*.4,2,1.15,1.22,1.28)}for(let t=0;t<3;t++)this.add(e.x+n(.3),e.y+.05,e.z+n(.3),n(.6),.7,n(.6),.07,.4,.5,0,.62,.66,.7)}else if(e.k===`mud`)for(let r=0;r<14;r++)this.add(e.x+n(.2),e.y+.1,e.z+n(.2),e.dx+n(2.2),e.dy+1.4+t()*2.2,e.dz+n(2.2),.03+t()*.05,0,.9+t()*.4,2,.2,.13,.075);else if(e.k===`leaf`)for(let r=0;r<4;r++)this.add(e.x+n(.8),e.y+n(.5),e.z+n(.8),n(1.6),.6+t(),n(1.6),.018+t()*.016,0,2+t(),4,.21,.13,.066);else if(e.k===`joy`)for(let n=0;n<12;n++){let n=t()*6.28;this.add(e.x+Math.cos(n)*.25,e.y,e.z+Math.sin(n)*.25,Math.cos(n)*.8,.9+t()*.9,Math.sin(n)*.8,.05+t()*.05,0,.9+t()*.6,3,1.6,1.15,.55)}}ps=``;pathY=new Float32Array(64);guide(e,t,n){let r=e.target;if(r&&(this.uFade.value=X((t-r.r)/1.5,.12,1)),this.ring.visible=n&&!!r,this.path.visible=n&&e.n>1,r&&this.uRingA.value.set(r.x,ny(r.x,r.z)+iy(r.x,r.z)+.03,r.z,r.r),e.n>1){let t=Math.min(64,e.n),n=this.pg.attributes.position,r=this.pg.attributes.uv,i=n.array,a=r.array,o=e.path,s=`${t},${o[0].toFixed(1)},${o[1].toFixed(1)},${o[t*2-2].toFixed(1)},${o[t*2-1].toFixed(1)},${o[t&-2].toFixed(1)}`;if(s!==this.ps){this.ps=s;let e=0;for(let n=0;n<t;n++){let r=o[n*2],s=o[n*2+1],c=Math.max(0,n-1),l=Math.min(t-1,n+1),u=o[l*2]-o[c*2],d=o[l*2+1]-o[c*2+1],f=Math.hypot(u,d)||1;u/=f,d/=f,n&&(e+=Math.hypot(r-o[n*2-2],s-o[n*2-1]));let p=this.pathY[n]=ny(r,s)+.07+Math.min(.55,ry(r,s)*.55);i[n*6]=r-d*.4,i[n*6+1]=p,i[n*6+2]=s+u*.4,i[n*6+3]=r+d*.4,i[n*6+4]=p,i[n*6+5]=s-u*.4,a[n*4]=0,a[n*4+1]=e,a[n*4+2]=1,a[n*4+3]=e}n.clearUpdateRanges(),n.addUpdateRange(0,t*6),r.clearUpdateRanges(),r.addUpdateRange(0,t*4),n.needsUpdate=r.needsUpdate=!0,this.pg.setDrawRange(0,(t-1)*6)}}}update(e,t,n,r){this.uRain.value=t,this.rain.visible=t>.01,this.uLight.value=X(r,.45,1.2);let i=this.d,a=this.at.array,o=Y.uWind.value,s=n.matrixWorldInverse.elements,c=0;for(let t=0;t<this.n;){let n=t*E4,r=i[n+10];if(i[n+8]+=e,i[n+8]>=i[n+9]){this.n--,t<this.n&&i.copyWithin(n,this.n*E4,this.n*E4+E4);continue}if(r===2)i[n+4]-=9.8*e;else if(r===4){i[n+4]-=2.4*e;let t=Math.exp(-2.2*e);i[n+3]*=t,i[n+4]*=t,i[n+5]*=t}else if(r===3)i[n+4]-=.5*e;else{let t=Math.exp(-2.6*e);i[n+3]=i[n+3]*t+o.x*o.z*1.1*e,i[n+4]=i[n+4]*t-(r===1?3.5*e:0),i[n+5]=i[n+5]*t+o.y*o.z*1.1*e}i[n]+=i[n+3]*e,i[n+1]+=i[n+4]*e,i[n+2]+=i[n+5]*e,i[n+6]+=i[n+7]*e;let l=i[n+8]/i[n+9],u=c++*12,d=i[n+3],f=i[n+4],p=i[n+5];a[u]=i[n],a[u+1]=i[n+1],a[u+2]=i[n+2],a[u+3]=i[n+6],a[u+4]=i[n+12],a[u+5]=i[n+13],a[u+6]=i[n+14],a[u+7]=r===0?.42*Math.min(1,l*8)*(1-l)*(1-l*.4):r===1?.8*(1-l):r===2?.75*Math.min(1,(1-l)*4):1-l,a[u+8]=i[n+11]+(r===4?i[n+8]*4:i[n+8]*.3),a[u+9]=r===4?2:r,r===2?(a[u+10]=s[0]*d+s[4]*f+s[8]*p,a[u+11]=s[1]*d+s[5]*f+s[9]*p):a[u+10]=a[u+11]=0,t++}this.geo.instanceCount=c,this.mesh.visible=c>0,c&&(this.at.clearUpdateRanges(),this.at.addUpdateRange(0,c*12),this.at.needsUpdate=!0)}},t3={dawn:{az:62,el:15,sun:[5.6,3.35,1.75],up:[.5,.55,.68],side:[.58,.5,.47],down:[.34,.24,.15],fog:[.8,.56,.39],glow:[1.25,.72,.34],den:.0029,ex:.98,sky:`sky_dawn`,gain:1,wind:.22},morning:{az:42,el:27,sun:[5.9,4.45,2.9],up:[.52,.58,.69],side:[.72,.66,.6],down:[.38,.28,.17],fog:[.78,.68,.55],glow:[1.15,.84,.52],den:.0037,ex:.95,sky:`sky_dawn`,gain:1.08,wind:.28},dusk:{az:262,el:13,sun:[4.6,2.55,1.35],up:[.38,.37,.53],side:[.47,.39,.42],down:[.25,.175,.125],fog:[.6,.375,.295],glow:[1.25,.62,.3],den:.0026,ex:1.05,sky:`sky_dusk`,gain:.85,wind:.3},dry:{az:150,el:47,sun:[6.3,5.4,4.05],up:[.493,.616,.829],side:[.667,.667,.667],down:[.486,.344,.189],fog:[.72,.66,.56],glow:[1,.86,.64],den:.002,ex:.8,sky:`sky_day`,gain:1,wind:.34},cloudy:{az:205,el:38,sun:[3.9,3.35,2.7],up:[.578,.64,.735],side:[.65,.663,.663],down:[.377,.293,.182],fog:[.6,.6,.57],glow:[.86,.76,.6],den:.0024,ex:.95,sky:`sky_after`,gain:.82,wind:.45},storm:{az:318,el:24,sun:[2.1,1.75,1.35],up:[.414,.471,.552],side:[.478,.507,.536],down:[.246,.217,.16],fog:[.36,.37,.37],glow:[.75,.58,.36],den:.0034,ex:1.12,sky:`sky_storm`,gain:1.05,wind:.8},clear:{az:328,el:27,sun:[6,4.6,2.95],up:[.42,.54,.72],side:[.58,.59,.55],down:[.26,.29,.14],fog:[.74,.68,.54],glow:[1.25,.88,.5],den:.0017,ex:.95,sky:`sky_after`,gain:1,wind:.32}},n3=(e,t=new W)=>{let n=e.az*Math.PI/180,r=e.el*Math.PI/180;return t.set(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r))},r3=new Map;function i3(e){return r3.has(e)||r3.set(e,fetch(`./env/`+e+`.bin`).then(async e=>{if(!e.ok)throw Error(`environment`);let t=await e.arrayBuffer(),n=[],r=0;for(let e=0;e<8;e++){let i=128>>e,a=Math.max(1,64>>e),o=4*i*a;n.push({width:i,height:a,data:new Uint8Array(t,r,o)}),r+=o}let i=new os(n[0].data,128,64);return i.mipmaps=n,i.wrapS=cc,i.magFilter=o,i.minFilter=c,i.needsUpdate=!0,i})),r3.get(e)}var a3=[`adult`,`juv`,`calf`],o3={adult:14,juv:5,calf:5},s3=()=>new W,c3=s3(),l3=s3(),u3=new wu,d3=new U,f3=class{canvas;r;s=new ui;cam=new iu(50,2,.06,900);sun=new su(0xffffff,1);herds;skels;terrain;grass;flora;sky;water;puffs;birds;wild={};surface;post;timer;uncap=!1;scaling=new C0;mobile=navigator.maxTouchPoints>0;scans;scatter;live=!1;m=(e=>JSON.parse(JSON.stringify(e)))(t3.dawn);mood=``;tierN=0;W=1;Hh=1;first=!0;dpr=devicePixelRatio||1;ready=!1;constructor(e){this.canvas=e;let t=this.r=new Eg({canvas:e,antialias:!1,depth:!1,powerPreference:`high-performance`,alpha:!1,stencil:!1});t.toneMapping=4,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,function(e){d0=new S1().setTranscoderPath(`./basis/`).setWorkerLimit((navigator.hardwareConcurrency??4)>=6?3:2).detectSupport(e);let t=d0.workerConfig;t.astcSupported&&!function(e){if(!e.getExtension(`WEBGL_compressed_texture_astc`))return!0;let t=e.TEXTURE_2D_ARRAY,n=e.getParameter(e.TEXTURE_BINDING_2D_ARRAY),r=e.createTexture();for(let t=0;t<9&&e.getError();t++);e.bindTexture(t,r),e.compressedTexImage3D(t,0,37808,4,4,2,0,new Uint8Array(32));let i=e.getError()===0;return e.bindTexture(t,n),e.deleteTexture(r),i}(e.getContext())&&(t.astcSupported=!1,t.astcHDRSupported=!1,t.etc2Supported&&(t.bptcSupported=!1)),d0.init()}(t),Ey(t),this.post=new rv(t),this.timer=new w0(t.getContext()),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1536,1536),this.sun.shadow.radius=1.6,this.sun.shadow.normalBias=.03,this.sun.shadow.bias=-4e-4,this.s.add(this.sun,this.sun.target),this.s.matrixWorldAutoUpdate=!0,this.resize()}async load(e=()=>{}){let t=0,n=n=>n.then(n=>(e(++t/6),n));(function(){for(let e=0;e<513;e++)for(let t=0;t<513;t++)ey[e*513+t]=Ev(t-256,e-256);for(let e=0;e<513;e++)for(let t=0;t<513;t++){let n=t-256,r=e-256,i=(e*513+t)*4,a=ey[e*513+Math.min(512,t+1)]-ey[e*513+Math.max(0,t-1)],o=ey[Math.min(512,e+1)*513+t]-ey[Math.max(0,e-1)*513+t],s=1/Math.hypot(a,2,o);ty[i]=Math.round((-a*s*.5+.5)*255),ty[i+1]=Math.round((-o*s*.5+.5)*255);let c=Math.hypot((n-Z.pond[0])*.86,r-Z.pond[1]),l=Math.abs(r-vv(n)),u=r>-100&&r<66?Math.abs(n-yv(r)):99,d=wv(n*.05,r*.05,3),f=Cv(n*.23,r*.23),p=u_(.12,.42,d+f*.18)*.42;p=Math.max(p,1-u_(13,27,c+f*4),1-u_(8,19,l+f*3),1-u_(8,14,u+f*2));let m=Math.max(1-u_(9,17,c+f*3),1-u_(6,12,u+f*2),1-u_(7,13,l+f*2));for(let e of[Z.ring,Z.birth,Z.tree,Z.twig])p=Math.max(p,Tv(n,r,e,3,15)*.42);p=Math.max(p,(1-u_(13,22,Math.abs(n-52)+f*6))*u_(98,101,-r)*(1-u_(110,115,-r+f*3))),ty[i+2]=Math.round(m>.02?150+m*105:Math.min(1,p)*150);let h=.34+wv(n*.022+4,r*.022,2)*.34+f*.08;{let e=Z.grass0[0],t=Z.grass0[1],i=Z.pond[0]-16,a=Z.pond[1]+14,o=X(((n-e)*(i-e)+(r-t)*(a-t))/((i-e)**2+(a-t)**2)),s=Math.hypot(n-c_(e,i,o),r-c_(t,a,o));h=Math.max(h,(1-u_(9,19,s))*(.86+f*.1))}h*=1-Tv(n,r,Z.birth,5,18)*.62,h*=1-Tv(n,r,Z.ring,9,22)*.6,h*=1-Tv(n,r,Z.twig,3.5,9)*.86,h*=1-Tv(n,r,Z.tree,10,34)*.4,h*=1-Tv(n,r,Z.knoll,3,12)*.55,ty[i+3]=Math.round(X(h*(1-u_(.45,.9,p)))*255)}})(),function(){sy.length=0;let e=p_(77),t=(t,n,r,i,a,o=e()*3|0)=>sy.push({k:t,v:o,x:n,y:ny(n,r),z:r,yaw:e()*6.283,S:i,r:a});t(`tree`,cy[0],cy[1],1.55,.75,0);for(let[e,n,r]of[[-9,7,1.05],[3,13,.9],[-14,-6,1.15],[13,9,.95],[-4,-15,.8]])t(`tree`,Z.birth[0]+e,Z.birth[1]+n,r,.45*r);for(let[e,n,r]of[[Z.pond[0]-23,Z.pond[1]-18,1.2],[Z.pond[0]+27,Z.pond[1]+6,1],[Z.ring[0]-22,Z.ring[1]+13,1.1],[Z.ring[0]+25,Z.ring[1]-14,.9],[Z.knoll[0]+9,Z.knoll[1]-11,1],[Z.lost[0]+14,Z.lost[1]+12,1.2],[Z.dig[0]+21,Z.dig[1]+9,1.1],[Z.dig[0]-20,Z.dig[1]-13,.95],[Z.fordN[0]+23,Z.fordN[1]+9,1.15],[Z.fordS[0]-21,Z.fordS[1]-9,1.05]])t(`tree`,e,n,r,.45*r);let n=(n,r,i,a,o,s,c)=>{for(let l=0,u=0;l<r&&u<r*30;u++){let r=(e()*2-1)*c,u=(e()*2-1)*c;if(dy(r,u)||uy(r,u)<a||n===`tree`&&Cv(r*.02+3,u*.02)<-.12+e()*.2)continue;let d=!0;for(let e of sy)if(Math.hypot(e.x-r,e.z-u)<(e.k===`tree`&&n===`tree`?i:i*.4)){d=!1;break}if(!d)continue;let f=o();t(n,r,u,f,s*f),l++}};return n(`tree`,74,17,13,()=>.7+e()*.6,.45,248),n(`bush`,130,6,5,()=>.6+e()*.8,0,236),n(`rock`,46,7,7,()=>.35+e()*e()*1.3,.7,226),n(`mound`,16,20,9,()=>.8+e()*.8,.8,226),sy}(),this.sky=new gy;let[r,i,a,o]=await Promise.all([Promise.all(a3.map(e=>n(n4(e,2048,!1,`ele/lo/`)))),n(ov(!0)),n(g0(`tex/water_n.ktx2`,!1)),n(g0(`tex/puff.ktx2`,!1))]);this.surface=i,cv(i),a.wrapS=a.wrapT=cc,function(){for(let e=0;e<263169;e++)_y[e*2]=ey[e],_y[e*2+1]=1;for(let e of sy){let t=e.k===`tree`?4.6*e.S:e.k===`bush`?1.5*e.S:1.5*e.S+.5,n=e.k===`tree`?.42:.5,r=e.x+256,i=e.z+256;for(let e=Math.max(0,Math.floor(i-t));e<=Math.min(512,i+t);e++)for(let a=Math.max(0,Math.floor(r-t));a<=Math.min(512,r+t);a++){let o=Math.hypot(a-r,e-i)/t;if(o<1){let t=(e*513+a)*2+1;_y[t]*=1-n*(1-o*o)}}}}(),wy.set(ty),vy.needsUpdate=!0,yy.needsUpdate=!0,this.skels={},this.herds={},a3.forEach((e,t)=>{this.skels[e]=r[t].skel,this.herds[e]=new a4(r[t],o3[e],i.hide,2),this.s.add(this.herds[e].group)}),this.terrain=new n2,this.grass=new o2,this.flora=new C4(i.leaf),this.water=new w4(a),this.puffs=new e3(o),this.birds=new f4,this.s.add(this.birds.mesh),this.scatter=new t4,this.s.add(this.scatter.group),this.s.add(this.terrain.mesh,this.grass.group,this.flora.group,this.sky.mesh,this.water.mesh,this.water.wells,this.puffs.group),this.ready=!0}async homeSky(e){let t=t3[e];await this.sky.set(t.sky,t.gain,!0)}loading;loadHi(){return this.loading??=this.prepare()}async prepare(){let e=()=>new Promise(e=>requestAnimationFrame(()=>e())),t=function(e){let t=e.getContext(),n=new e1(t,e.extensions),r=Promise.resolve(),i=0;async function a(e){e>i&&(await new Promise(e=>requestAnimationFrame(()=>e())),i=y0),i-=e}async function o(r){let i=e.properties.get(r);if(i.__webglTexture)return;if(!(r instanceof bs)){let t=r.image;await a(t.width*t.height*8),e.initTexture(r);return}let o=r instanceof xs,s=o?r.image.depth:1,c=o?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D,l=n.convert(r.format,r.colorSpace),u=Number(r.format)===w;if(!l)throw Error(`unsupported texture`);let d=r.onUpdate,f=r.mipmaps;if(!f.length)throw Error(`missing texture storage after upload`);r.onUpdate=null,r.source.dataReady=!1;try{e.initTexture(r)}finally{r.source.dataReady=!0,r.onUpdate=d}let p=i.__webglTexture;if(!p)throw Error(`no texture storage`);for(let[n,r]of f.entries()){let i=r.data.byteLength/s;for(let d=0;d<s;d++)for(let s of b0(r.width,r.height,i,u)){await a(s.length);let f=new Uint8Array(r.data.buffer,r.data.byteOffset+d*i+s.start,s.length);e.state.activeTexture(t.TEXTURE0),e.state.bindTexture(c,p),u?o?t.texSubImage3D(c,n,0,s.y,d,r.width,s.h,1,l,t.UNSIGNED_BYTE,f):t.texSubImage2D(c,n,0,s.y,r.width,s.h,l,t.UNSIGNED_BYTE,f):o?t.compressedTexSubImage3D(c,n,0,s.y,d,r.width,s.h,1,l,f):t.compressedTexSubImage2D(c,n,0,s.y,r.width,s.h,l,f)}}d?.(r)}return e=>{let t=r.then(()=>o(e));return r=t.catch(()=>{}),t}}(this.r),n=x2(t).catch(()=>null),r=Promise.allSettled(Object.keys(t3).map(async e=>{let n=await i3(e);await t(n)})),i=[],a=[...a3.map(async e=>{let[n,r]=await Promise.all([g0(`ele/`+e+`_c.ktx2`,!0),g0(`ele/`+e+`_n.ktx2`,!1)]);await t(n),await t(r),i.push(()=>this.herds[e].setMaps(n,r))}),ov(!1,{},n.then(e=>e?.maps)).then(async e=>{for(let n of Object.values(e))await t(n);i.push(()=>{let t=this.surface;cv(e),this.surface=e,this.flora.leaf(e.leaf);for(let e of Object.values(t))e.dispose()})}),...Array.from(new Set(Object.values(t3).map(e=>e.sky)),e=>py(e).then(t)),this.loadWild(t)];for(let e of await Promise.allSettled(a))e.status===`rejected`&&console.warn(`detail`,e.reason);let o=await n;await r;let s=new wn(1,1);if(o){let t=o.view.group;for(let e of t.children)e.visible=!0;let n=this.r,r=n.getRenderTarget(),a=this.post.target;n.setRenderTarget(a);let c=n.compileAsync(t,this.cam,this.s);n.setRenderTarget(r),await c;for(let e of t.children)e.visible=!1;let l=new ui,u=new su;u.shadow.map=this.sun.shadow.map,u.castShadow=!!u.shadow.map?.depthTexture?.compareFunction,l.add(t,u);for(let r of t.children){await e();let t=n.getRenderTarget();try{r.visible=!0,r.count=1,n.setRenderTarget(s),n.render(l,this.cam)}finally{r.visible=!1,r.count=0,n.setRenderTarget(t)}}u.shadow.map=null,u.dispose(),i.push(()=>{this.scans=o.view,this.s.add(t),this.surface.col!==o.maps.col&&(this.surface.col.dispose(),this.surface.nrm.dispose()),Object.assign(this.surface,o.maps),cv(this.surface),by.uScanned.value=1,this.flora.scanned=this.grass.scanned=!0,this.scatter.useScans(),this.first=!0})}for(let e of i)e();let c=[];this.s.traverse(e=>{e.visible||=(c.push(e),!0)});let l=this.r,u=l.getRenderTarget();try{l.setRenderTarget(s),l.render(this.s,this.cam)}finally{l.setRenderTarget(u),s.dispose();for(let e of c)e.visible=!1}this.live=!0,this.mood&&this.setEnvironment(this.mood)}async loadWild(e=async e=>this.r.initTexture(e)){let t=await Promise.allSettled([`lion`,`zebra`,`impala`].map(async t=>{if(this.wild[t])return;let n=await n4(t),r=new a4(n,7,null,2),i=this.r,a=i.getRenderTarget(),o;i.setRenderTarget(this.post.target);try{o=i.compileAsync(r.group,this.cam,this.s)}finally{i.setRenderTarget(a)}await Promise.all([o,e(n.map),e(n.nrm),e(r.tex)]),this.s.add(r.group),this.wild[t]={h:r,q:[],t:[]},t!==`lion`&&this.s.add(function(e,t){let n=e.a,r=new ro,[i,a]=n.ranges.at(-1);for(let e of[`position`,`normal`,`uv`])r.setAttribute(e,n.at[e]);r.setIndex(n.index),r.setDrawRange(i,a);let o=s_(new _c({map:n.map}),{key:`distant-herd`,uniforms:{rest:{value:new Sn(...n.min,n.scale)}},vertPars:`uniform vec4 rest; varying float haze;`,vert:`transformed=position.xyz*rest.w+rest.xyz;
      float d=distance(instanceMatrix[3].xz,cameraPosition.xz);
      float fade=smoothstep(39.,57.,d)*(1.-smoothstep(130.,165.,d));
      transformed.y*=fade;haze=smoothstep(45.,164.,d);
      if(fade<.01)transformed=vec3(0.,-500.,0.);`,fragPars:`varying float haze;`,frag:[[`#include <map_fragment>`,`#include <map_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb*.54,vec3(.073,.056,.041),.54);`],[`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,uFogCol,.18+.61*haze);
      #include <opaque_fragment>`]]}),s=p_(t?179:462),c=new hs(r,o,15),l=t?[[-92,80],[66,102],[-97,-142]]:[[-101,57],[72,19],[-35,-134]],u=0;for(let[e,t]of l)for(let n=0;n<5;n++){let n=e+(s()-.5)*18,r=t+(s()-.5)*11,i=.79+s()*.34;c.setMatrixAt(u++,new er().makeRotationY(s()*2.5-1.5).scale(new W(i,i,i)).setPosition(n,ny(n,r)-.02,r))}return c.frustumCulled=!1,c}(r,t===`zebra`))}));for(let e of t)e.status===`rejected`&&console.warn(`wildlife`,e.reason)}beasts(e,t,n,r,i,a){this.odd8++,this.birds.begin();for(let e in this.wild)this.wild[e].h.begin();let o={lion:0,zebra:0,impala:0};for(let s=0;s<e.beasts.length;s++){let c=e.beasts[s];if(c.kind===`egret`){if(!c.on||Math.hypot(c.x-n,c.z-r)<2.6)continue;let e=+(c.act===`fly`||c.act===`flee`);this.birds.add(c.x,e?c.y:Math.max(c.y,ny(c.x,c.z)),c.z,c.yaw,e,c.t*13+s,e?0:Math.max(0,Math.sin(c.t*.9+s*2))**3,c.S*1.15);continue}let l=this.wild[c.kind];if(!l)continue;let u=o[c.kind]++;if(!c.on||u>=7){l.q[u]&&(l.q[u].x=1e9);continue}let d=l.q[u];d||=l.q[u]=new d4(l.h.a.skel,ny,c.kind===`lion`),d.S=c.S,Math.hypot(d.x-c.x,d.z-c.z)>3&&d.place(c.x,c.z,c.yaw),d.x=c.x,d.z=c.z,d.yaw=c.yaw,d.act=c.act,d.look=c.kind===`lion`?(this.lk[0]=e.me.el.x,this.lk[1]=e.me.el.z,this.lk):null;let f=c.x-n,p=c.z-r,m=Math.hypot(f,p),h=m<1.5+1.95*c.S||m>6&&f*i+p*a<m*.4-1.5||m>150;if(l.t[u]=(l.t[u]??0)+t,h&&this.odd8+u&3||(d.update(Math.min(.1,l.t[u])),l.t[u]=0),h)continue;c.y>d.y&&(d.y=c.y);let g=l.h.add(m<5?0:m<13?1:2);d.write(l.h.data,g),l.h.pack(g/l.h.stride,d.p.g,d.x,d.y,d.z,d.yaw,d.S)}this.birds.end();for(let e in this.wild)this.wild[e].h.end()}odd8=0;lk=[0,0];async warm(){let e=[];for(let t of[this.s,this.puffs.markers])t.traverse(t=>{e.push([t,t.visible]),t.visible=!0});this.r.setRenderTarget(this.post.target);try{await this.r.compileAsync(this.s,this.cam)}catch{this.r.compile(this.s,this.cam)}this.fresh=!0,this.render();for(let[t,n]of e)t.visible=n}resize(){let e=this.W=innerWidth,t=this.Hh=innerHeight;this.post.resize(e,t,this.dpr,this.tierN),this.scaling.reset(),this.post.setScale(this.scaling.scale),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.timer.reset()}setEnvironment(e){i3(e).then(t=>{this.mood===e&&(Y.tHorizon.value=t,Y.uEnv.value=1)}).catch(()=>{this.mood===e&&(Y.uEnv.value=0)})}applyMood(e,t){let n=t3[e.mood.sky],r=this.m,i=this.first,a=i?1:1-Math.exp(-.7*t);this.mood!==e.mood.sky&&(this.mood=e.mood.sky,this.live&&this.setEnvironment(e.mood.sky),this.sky.set(n.sky,n.gain,i).catch(()=>{this.mood=``}));let o=n.az-r.az;o=(o+540)%360-180,r.az+=o*a,r.el=c_(r.el,n.el,a),r.den=c_(r.den,n.den,a),r.ex=c_(r.ex,n.ex,a),r.wind=c_(r.wind,n.wind,a);for(let e of[`sun`,`up`,`side`,`down`,`fog`,`glow`])for(let t=0;t<3;t++)r[e][t]=c_(r[e][t],n[e][t],a);let s=e.mood.hush,c=1-s*.55,l=e.mood.rain;n3(r,Y.uSunDir.value),this.sun.color.setRGB(r.sun[0],r.sun[1],r.sun[2]).multiplyScalar(c),this.sun.intensity=1,Y.uSunC.value.set(r.sun[0],r.sun[1],r.sun[2]).multiplyScalar(c);let u=Y.uAmb.value,d=Y.uSunDir.value.x,f=Y.uSunDir.value.z,p=(e,t)=>{let n=1+t*.22;u[e].set(r.side[0]*n,r.side[1]*n,r.side[2]*(1+t*.08)).multiplyScalar(c)};p(0,d),p(1,-d),u[2].set(r.up[0],r.up[1],r.up[2]).multiplyScalar(c),u[3].set(r.down[0],r.down[1],r.down[2]).multiplyScalar(c),p(4,f),p(5,-f),Y.uFogCol.value.setRGB(r.fog[0],r.fog[1],r.fog[2]).multiplyScalar(c),Y.uFogSun.value.setRGB(r.glow[0],r.glow[1],r.glow[2]).multiplyScalar(c),Y.uFogP.value.set(r.den*(1+l*.9),.028,0,.96),Y.uWet.value=l_(Y.uWet.value,+(l>.05),l>.05?.35:.05,i?99:t),Y.uWind.value.set(.82,.57,r.wind),Y.uGreen.value=e.mood.green,Y.uBloom.value.set(e.mood.bloom[0],e.mood.bloom[1],e.mood.bloom[2],14),by.uHush.value=s,this.r.toneMappingExposure=r.ex}ringI=0;ringT=[9,9,9,9];update(e,t){this.poseTime!==e.time&&(this.poseTime=e.time,this.odd++);let n=e.cam,r=this.cam;Y.uTime.value=(Y.uTime.value+t)%3600,this.applyMood(e,t);let i=n.shake,a=Y.uTime.value;r.position.set(n.x+Math.sin(a*41)*i*.03,n.y+Math.sin(a*53)*i*.03,n.z),r.lookAt(n.tx,n.ty,n.tz),Math.abs(r.fov-n.fov)>.01&&(r.fov=n.fov,r.updateProjectionMatrix()),r.updateMatrixWorld(),r.getWorldDirection(c3);let o=c3.x,s=c3.z,c=Math.hypot(o,s)||1;o/=c,s/=c;let l=n.x,u=n.z,d=Math.hypot(e.me.el.x-l,e.me.el.z-u);for(let e of a3)this.herds[e].begin();let f=0,p=0,m=0,h=by.uBody.value,g=Y.uPush.value;for(let t of e.actors){if(!t.on)continue;let n=t.el,r=n.x-l,i=n.z-u,a=Math.hypot(r,i),c=2.6*t.S;if(a<60&&f<h.length){let e=Math.max(0,1-Math.max(0,n.y-ny(n.x,n.z)));h[f++].set(n.x,n.z,1.75*t.S,.5*e)}a<45&&p<g.length&&g[p++].set(n.x,n.y,n.z,Math.max(.42,1.25*t.S));let d=a*.43-c;if(t!==e.me&&(t.fade===1||a>150||a>c+3&&r*o+i*s<d))continue;let _=this.herds[t.kind];if(_.count>=_.cap)continue;let v=a/t.S;_.elephant(n,t===e.me||v<6.5&&m++<1?0:v<14?1:2,t.wet,t.tint,t.id,t.fade)}for(let e of a3)this.herds[e].end();by.uBodyN.value=f,r2.uPushN.value=p,this.beasts(e,t,l,u,o,s);let _=this.flora.dyn;_.length=0;for(let t of e.props)t.on&&_.push({kind:t.kind===`fruit`?`twig`:t.kind,x:t.x,y:t.y,z:t.z,S:t.S,yaw:t.yaw,lean:t.kind===`snag`?t.lean*1.5:0,dir:t.yaw});e.dirty&&e2(e.dirty[0],e.dirty[1],e.dirty[2],e.dirty[3]);let v=e.me.el;this.terrain.update(l+o*12,u+s*12),this.grass.update(r,l,u,o,s,e.me.S<.5?1:e.me.S<.8?.75:.5),r2.uEyeA.value.set(l,n.y,u),r2.uEyeB.value.set(v.x,v.y+.55*v.H*e.me.S,v.z),this.flora.update(l,u,o,s,this.first),this.water.setWells(e.wells);for(let t of e.fx)if(t.k===`rumble`){let e=this.ringI++&3;by.uRing.value[e].set(t.x,t.z,0,1),this.ringT[e]=0}else t.k===`ripple`?this.water.ripple(t.x,t.z,t.p):(this.puffs.spawn(t),t.k===`splash`&&iy(t.x,t.z,e.wells)>0&&this.water.ripple(t.x,t.z,t.p));for(let e=0;e<4;e++){let n=this.ringT[e]+=t,r=by.uRing.value[e];r.z=n*5.5,r.w=Math.max(0,1-n/2.6)*.9}let y=(Y.uSunC.value.x*Y.uSunDir.value.y+Y.uAmb.value[2].x)*.32;this.puffs.guide(e.guide,e.guide.target?Math.hypot(e.guide.target.x-v.x,e.guide.target.z-v.z):9,e.mode===`play`&&!e.acting),this.puffs.update(t,e.mood.rain,r,y),this.sky.update(t);let b=X(9+e.me.S*15+Math.max(0,n.y-v.y-2)*1.2,12,34),x=v.x+o*b*.45,S=v.z+s*b*.45,C=this.sun.shadow.camera,w=b*2/this.sun.shadow.mapSize.x*4;(Math.abs(C.right-b)>.6||this.first)&&(C.left=C.bottom=-b,C.right=C.top=b,C.near=1,C.far=130,C.updateProjectionMatrix()),this.sun.target.position.set(Math.round(x/w)*w,Math.round(v.y/w)*w,Math.round(S/w)*w),this.sun.position.copy(this.sun.target.position).addScaledVector(Y.uSunDir.value,65),this.sun.updateMatrixWorld(),this.sun.target.updateMatrixWorld(),this.scans?.update(l,u,o,s,_.find(e=>e.kind===`snag`),this.first),this.scatter.update(l,u,o,s,e),l3.set(v.x,v.y+v.H*v.S*.68,v.z).applyMatrix4(r.matrixWorldInverse);let T=e.guide.target;this.post.focus=Math.max(.3,-l3.z),this.post.focusRadius=v.S*(.96+.85*Math.abs(o*Math.sin(v.yaw)+s*Math.cos(v.yaw)));let E=T?Math.hypot(T.x-v.x,T.z-v.z):0;this.post.aperture=c_(.68,.13,X(Math.max((E-6)/18,(d-6)/10,(n.y-v.y-4)/6))),this.post.rain=e.mood.rain,this.post.heat?.set(X((this.m.el-38)/9)*(1-Y.uWet.value),a),this.first=!1}cut(){this.first=this.fresh=!0}fresh=!0;poseTime=-1;odd=0;render(){let e=this.r;if(this.live&&!this.uncap){let e=performance.now();this.mobile&&this.scaling.frame(e)&&this.post.setScale(this.scaling.scale),this.timer.begin(e)}try{(this.fresh||this.odd>=3)&&(e.shadowMap.needsUpdate=!0,this.odd=0);let t=this.puffs.markers.children.some(e=>e.visible);if(this.fresh=!1,e.info.reset(),this.post.render(this.s,this.cam,t),t){this.puffs.guideDepth.value=this.post.target.depthTexture;let t=this.post.target;this.puffs.viewport.value.set(this.canvas.width*t.width/t.viewport.z,this.canvas.height*t.height/t.viewport.w),e.autoClear=!1,e.render(this.puffs.markers,this.cam),e.autoClear=!0}}finally{e.autoClear=!0,this.timer.end()}}project(e,t,n,r){c3.set(e,t,n).applyMatrix4(this.cam.matrixWorldInverse);let i=c3.z<-.05;return c3.applyMatrix4(this.cam.projectionMatrix),r.x=(c3.x*.5+.5)*this.W,r.y=(-c3.y*.5+.5)*this.Hh,i}ray(e,t){d3.set(e/this.W*2-1,-(t/this.Hh)*2+1),u3.setFromCamera(d3,this.cam);let n=u3.ray.origin,r=u3.ray.direction;for(let e=.3,t=.3;e<160;e+=t,t*=1.06){let t=n.x+r.x*e,i=n.z+r.z*e;if(n.y+r.y*e<ny(t,i))return{x:t,z:i}}return null}stats(){let e=this.r.info,{viewport:{z:t,w:n},samples:r,texture:i}=this.post.target,a=x0[this.tierN];return{quality:a.name,q:a.name,tier:this.tierN,width:t,height:n,px:t+`x`+n,canvas:[this.canvas.width,this.canvas.height],res:Math.min(a.pr,this.dpr)*this.scaling.scale,scale:this.scaling.scale,packedHDR:i.type===x,samples:r,hdr:this.post.hdr,gpuMs:this.timer.ms,prepared:this.live,scans:!!this.scans,calls:e.render.calls,tris:e.render.triangles,programs:e.programs?.length??0,textures:e.memory.textures,dpr:this.r.getPixelRatio()}}};function p3(){return{version:1,stamp:0,progress:1,leaves:[0,0,0,0,0,0],family:[`gran`,`mom`,`sis`],learned:[],road:``,wells:[],checkpoint:null,settings:{leftHand:!1,music:.45,sound:.8,assist:!0}}}var m3=new WeakSet;function h3(e){m3.add(e)}var g3=class{base=ty.slice();grid=new Uint8Array(16384);mark(e,t){let n=Math.round(e+256),r=Math.round(t+256);if(n<0||r<0||n>=512||r>=512)return;let i=(r*513+n)*4+2,a=(r>>2)*128+(n>>2),o=Math.max(ty[i]-this.base[i],(this.base[i+1]-ty[i+1])*2/3);this.grid[a]=Math.max(this.grid[a],Math.min(15,Math.ceil(o/8)))}encode(){let e=``;for(let t=0;t<this.grid.length;t+=2)e+=String.fromCharCode(this.grid[t]*16+this.grid[t+1]);return btoa(e)}restore(e){let t=``;try{t=atob(e.road)}catch{}if(t.length===8192)for(let e=0;e<this.grid.length;e++){let n=this.grid[e]=t.charCodeAt(e>>1)>>(e%2?0:4)&15;n&&ay(e%128*4-254,(e>>7)*4-254,3.1,n*8/60)}for(let t of e.wells)oy(t.x,t.z,t.r,.72)}},_3=class{stick={x:0,y:0};pressed=!1;tapped=!1;x=0;z=0;touched=!1;id=-1;cx=0;cy=0;swap=!1;enabled=!1;keys=new Set;points=new Map;press(){this.pressed=this.touched=!0}tap(e,t){this.tapped=this.touched=!0,this.x=e,this.z=t}consume(){this.touched=this.tapped=this.pressed=!1}reset(){this.consume(),this.keys.clear(),this.points.clear(),this.id=-1,this.stick.x=this.stick.y=0}bind(e,t,n){e.addEventListener(`pointerdown`,t=>{!this.enabled||t.clientX<28&&Math.abs(t.clientY-innerHeight/2)<29||(this.touched=!0,e.setPointerCapture(t.pointerId),this.points.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.id<0&&t.clientX<innerWidth/2!==this.swap&&(this.id=t.pointerId,this.cx=t.clientX,this.cy=t.clientY))}),e.addEventListener(`pointermove`,e=>{let t=this.points.get(e.pointerId);if(t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>9&&this.points.delete(e.pointerId),e.pointerId!==this.id)return;let n=e.clientX-this.cx,r=e.clientY-this.cy,i=Math.hypot(n,r),a=i<4?0:Math.min(1,(i-4)/41)/i;this.stick.x=n*a,this.stick.y=r*a});let r=e=>{if(e.pointerId===this.id&&(this.id=-1,this.stick.x=this.stick.y=0),this.points.delete(e.pointerId)&&this.enabled&&e.type===`pointerup`){let n=t(e.clientX,e.clientY);n&&this.tap(n.x,n.z)}};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r);let i=e=>{if(e.repeat)return;let t=e.type===`keydown`;if(e.code===`Escape`&&t){n();return}if(!this.enabled)return;if(e.code===`Space`){e.preventDefault(),t&&this.press();return}if(!/^Key[WASD]$/.test(e.code))return;t?(this.touched=!0,this.keys.add(e.code)):this.keys.delete(e.code);let r=+this.keys.has(`KeyD`)-this.keys.has(`KeyA`),i=+this.keys.has(`KeyS`)-this.keys.has(`KeyW`),a=Math.max(1,Math.hypot(r,i));this.stick.x=r/a,this.stick.y=i/a};addEventListener(`keydown`,i),addEventListener(`keyup`,i),addEventListener(`blur`,()=>this.reset())}},v3=(e,t,n,r=1.2,i=.45,a=!1)=>({step:e,icon:t,at:n,r,duration:i,press:a}),y3=(e,t,n,r=1.7,i=1.5)=>v3(e,t,n,r,i,!0),$=1/60,b3=e=>Math.max(0,Math.min(1,e)),x3=e=>Math.atan2(Math.sin(e),Math.cos(e)),S3=(e,t)=>Math.max(-t,Math.min(t,e)),C3=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),w3=[0,.34,.36,.4,.62,.72,.96,.96],T3=[0,.06,.28,.45,.66,.8,1,1],E3={idle:[-.1,-.12,-.11,-.08,-.04,0,.03,.06,.1,.15,.2,.22],curl:[.22,.2,.16,.14,.16,.2,.28,.36,.46,.55,.62,.6],up:[.5,.46,.38,.3,.2,.1,.02,-.06,-.1,-.12,-.1,0],hose:[.36,.34,.26,.2,.12,.06,.02,0,-.02,-.04,-.04,0],mouth:[.05,.02,-.05,-.12,-.2,-.34,-.46,-.54,-.55,-.45,-.3,-.2],ground:[-.04,-.02,0,0,0,0,.02,.05,.12,.3,.42,.3],back:[.55,.55,.5,.42,.34,.3,.3,.3,.28,.2,.1,.1]},e6=class{pose;c=new Float32Array(12);w=new Float32Array(12);vc=new Float32Array(12);vw=new Float32Array(12);tc=new Float32Array(12);tw=new Float32Array(12);act=`idle`;skill=1;target=[0,0,3];amt=1;hold=0;t=Math.random()*50;first;P=[0,0,0];hd;seg=[];px=new Float32Array(39);floor=0;lift=0;sway=0;swing=0;err=9;constructor(e){this.pose=e,this.first=e.s.idx.tr1,this.hd=e.s.idx.head;let t=e.s.rest,n=this.first;for(let r=0;r<12;r++){let i=(n+r)*3,a=r<11?(n+r+1)*3:-1,o=a<0?e.s.meta.tip:[t[a],t[a+1],t[a+2]];this.seg.push(o[0]-t[i],o[1]-t[i+1],o[2]-t[i+2])}}update(e,t,n,r){let i=this.skill;this.t+=e;let a=this.t,o=this.act,s=this.tc,c=this.tw,l=E3.idle,u=o===`reach`||o===`flail`?l:E3[o];this.sway=l_(this.sway,X(n,-2,2),4,e),this.swing=l_(this.swing,X(t,-4,4),6,e);for(let e=0;e<12;e++){let t=e/11,n=o===`idle`?1:.35,d=c_(l[e],u[e],this.amt)+n*(Math.sin(a*.8-t*2.4)*.028+Math.sin(a*.37+1+t*1.2)*.03)*(.4+t)+r*.02*Math.sin(t*3),f=n*(Math.sin(a*.53-t*1.9)*.03+Math.sin(a*.21+2)*.02)*(.3+t);if(o===`idle`&&e>6){let e=t*t*Math.max(0,Math.sin(a*1.27-.5))**2;f+=.076*e*Math.sin(a*3.1+t*2),d+=.053*e*Math.cos(a*3.9-t*3)}if(o===`idle`){let t=Math.max(0,Math.sin(a*.23+4))**3;d+=t*(e<4?.16:e>7?.12:.02),f+=t*Math.sin(a*.9)*.05}o===`flail`&&(d=.1+Math.sin(a*7.5-t*3.2)*.34*(.3+t),f=Math.sin(a*5.3-t*2.6+1)*.3*(.3+t)),this.hold&&e>7&&(d+=this.hold*.42);let p=(1-i)*(1-i);d+=p*.07*Math.sin(a*3.1+e*.7)*(.3+t),f+=p*.08*Math.sin(a*2.3+e*.9+2)*(.3+t),s[e]=d,c[e]=f}o===`reach`&&this.reach(),this.lift=l_(this.lift,+(this.low()<0),9,e);let d=Math.min(e,.05)/2,f=o===`idle`?.55:1;for(let e=0;e<2;e++)for(let e=0;e<12;e++){let t=e/11,n=c_(46,150,i)*c_(1,.5,t)*f,r=2*Math.sqrt(n)*c_(.17,.86,i)*(o===`idle`?1.3:1),a=.25+t*1.3,l=s[e]+this.lift*(e>5?.17:.04)-this.swing*.035*a,u=c[e]-this.sway*.075*a;this.vc[e]+=(n*(l-this.c[e])-r*this.vc[e])*d,this.vw[e]+=(n*(u-this.w[e])-r*this.vw[e])*d,this.c[e]=X(this.c[e]+this.vc[e]*d,-.75,.75),this.w[e]=X(this.w[e]+this.vw[e]*d,-.6,.6)}for(let e=0;e<12;e++)this.pose.e(this.first+e,-this.c[e],this.w[e],0)}kick(e,t){for(let n=0;n<12;n++){let r=n/12;this.vc[n]+=e*(.3+r),this.vw[n]+=t*(.3+r)}}low(){let e=this.pose.p,t=this.first,n=9;for(let r=5;r<12;r++)n=Math.min(n,e[(t+r)*3+1]-this.floor-.1);return n}reach(){let e=this.pose,t=this.hd*4,n=e.g,r=this.first*3,i=this.tc,a=this.tw,o=-n[t],s=-n[t+1],c=-n[t+2],l=n[t+3],u=this.target[0]-e.p[r],d=this.target[1]-e.p[r+1],f=this.target[2]-e.p[r+2],p=s*f-c*d+l*u,m=c*u-o*f+l*d,h=o*d-s*u+l*f,g=u+2*(s*h-c*m),_=d+2*(c*p-o*h),v=f+2*(o*m-s*p),y=Math.hypot(g,Math.max(.25,v)),b=X(Math.atan2(g,Math.max(.25,v+.35)),-1.1,1.1),x=this.seg,S=this.px;for(let e=0;e<12;e++)a[e]+=b*(e<6?.155:.012);let C=v<.2?v:y*Math.cos(X(Math.abs(b),0,.3)*.3);for(let e=0;e<7;e++){let e=0,t=0,n=0;for(let r=0;r<12;r++){S[r*3]=t,S[r*3+1]=n,e+=i[r];let a=Math.cos(e),o=Math.sin(e),s=x[r*3+1],c=x[r*3+2];t+=a*s+o*c,n+=a*c-o*s}let r=t,a=n;if(this.err=Math.hypot(r-_,a-C),this.err<.02)break;for(let e=10;e>=0;e--){let t=S[e*3],n=S[e*3+1],o=Math.atan2(a-n,-(r-t)),s=Math.atan2(C-n,-(_-t))-o;s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),s=X(s,-.16,.16);let c=X(i[e]+s,-.42,.6);s=c-i[e],i[e]=c;let l=Math.cos(s),u=Math.sin(s),d=r-t,f=a-n;r=t+l*d+u*f,a=n+l*f-u*d}}for(let e=0;e<12;e++)i[e]=c_(E3.idle[e],i[e],this.amt),a[e]*=this.amt}},t6=[0,0,0],n6=[0,0,0,1],r6=class{skel;ground;revision=0;pressure=new Float32Array(4);get feet(){return this.legs}pose;trunk;x=0;y=0;z=0;yaw=0;S=1;speed=0;vx=0;vz=0;phase=Math.random();amp=0;legs=[];px=0;pz=0;pyaw=0;turn=0;acc=0;t=Math.random()*60;fresh=!0;alert=0;al=0;lie=0;rock=0;roll=0;pitch=0;lookYaw=0;lookPitch=0;hy=0;hp=0;jaw=0;shut=0;blink=1+Math.random()*4;eyeR=0;onStep;ex=[0,0];ev=[0,0];tail=[0,0,0,0,0,0,0,0];belly=0;bv=0;gy=0;gp=0;gr=0;i;H;wet=0;kneel=0;constructor(e,t,n,r=1){this.skel=e,this.ground=n,this.pose=new o4(e),this.trunk=new e6(this.pose),this.trunk.skill=r,this.S=t,this.H=e.meta.hip;let i=this.i=e.idx,a=e.rest,o=e=>[a[i[e]*3],a[i[e]*3+1],a[i[e]*3+2]];for(let[e,t,n]of[[`h`,0,!1],[`f`,.16,!0]])for(let[r,a]of[[`.L`,0],[`.R`,.5]]){let s=o(e+`a`+r),c=o(e+`b`+r),l=o(e+`c`+r);this.legs.push({u:i[e+`a`+r],l:i[e+`b`+r],f:i[e+`c`+r],off:t+a,front:n,sx:Math.sign(s[0]),L1:Math.hypot(c[0]-s[0],c[1]-s[1],c[2]-s[2]),L2:Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]),a:[c[0]-s[0],c[1]-s[1],c[2]-s[2]],b:[l[0]-c[0],l[1]-c[1],l[2]-c[2]],home:[l[0],0,l[2]],ank:l,x:0,y:0,z:0,fx:0,fy:0,fz:0,swing:0,down:!0,done:!1,q1:[0,0,0,1],q2:[0,0,0,1],tilt:0})}}place(e,t,n){this.x=this.px=e,this.z=this.pz=t,this.yaw=this.pyaw=n,this.fresh=!0,this.speed=this.vx=this.vz=this.turn=0}toModel(e,t,n,r){let i=Math.sin(this.yaw),a=Math.cos(this.yaw),o=(e-this.x)/this.S,s=(n-this.z)/this.S;return r[0]=o*a-s*i,r[1]=(t-this.y)/this.S,r[2]=o*i+s*a,r}toWorld(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw),i=e[0],a=e[1],o=e[2];return t[0]=this.x+(i*r+o*n)*this.S,t[1]=this.y+a*this.S,t[2]=this.z+(o*r-i*n)*this.S,t}tip(e){let t=this.skel.meta.tip;return this.pose.point(this.i.tr12,t[0],t[1],t[2],e),this.toWorld(e,e)}tailTip(e){let t=this.i.tail4*3,n=this.skel.rest;return this.pose.point(this.i.tail4,n[t],n[t+1]-.25,n[t+2],e),this.toWorld(e,e)}bone(e,t){let n=this.i[e]*3,r=this.pose.p;return t[0]=r[n],t[1]=r[n+1],t[2]=r[n+2],this.toWorld(t,t)}update(e,t=!1){if(e<=0)return;e=Math.min(e,.1),this.t+=e;let{S:n,H:r,i,pose:a}=this,o=r*n,s=this.t;this.fresh&&(this.px=this.x,this.pz=this.z,this.pyaw=this.yaw);let c=1-Math.exp(-14*e),l=this.vx,u=this.vz;this.vx+=((this.x-this.px)/e-this.vx)*c,this.vz+=((this.z-this.pz)/e-this.vz)*c,this.px=this.x,this.pz=this.z;let d=Math.sin(this.yaw),f=Math.cos(this.yaw);this.vx*d+this.vz*f,this.speed=Math.hypot(this.vx,this.vz),this.acc=l_(this.acc,((this.vx-l)*d+(this.vz-u)*f)/e/n,8,e),this.turn=l_(this.turn,d_(this.yaw-this.pyaw)/e,8,e),this.pyaw=this.yaw;let p=this.speed+Math.abs(this.turn)*o*.42,m=p>o*.05&&this.lie<.35,h=p*p/(9.81*o),g=u_(.25,1.1,h),_=c_(.76,.56,g),v=Math.min(X(1.66*Math.max(h,1e-4)**.24,.5,2),(.8-.065*X(Math.abs(this.turn)))/_)*o,y=m?p/v:0;this.amp=l_(this.amp,+!!m,5,e),this.phase=(this.phase+y*e)%1;let b=0,x=0,S=0,C=0,w=1-this.lie;for(let t of this.legs){let r=t.home[0],i=t.home[2]+(this.lie>.01?(t.front?.55:.42)*this.lie:0),a=this.x+(r*f+i*d)*n,s=this.z+(i*f-r*d)*n;this.fresh&&(t.x=a,t.z=s,t.y=this.ground(a,s),t.down=!0,t.swing=0,t.done=!1);let c=(this.phase+1-t.off)%1,l=m&&c>=_;if(t.down){t.y=l_(t.y,this.ground(t.x,t.z),6,e);let n=(t.x-a)**2+(t.z-s)**2;l||(t.done=!1);let r=!0;if(!m)for(let e of this.legs)e.down||(r=!1);l&&!t.done||!m&&r&&n>(.1*o)**2?(t.down=!1,t.swing=0,t.fx=t.x,t.fy=t.y,t.fz=t.z):n>(.95*o)**2&&(t.x=a,t.z=s,t.y=this.ground(a,s))}if(!t.down){let n=m?X((1-_)/Math.max(y,.05),.1,1.2):.3*Math.sqrt(o)+.12;t.swing=Math.min(1,t.swing+e/n);let r=t.swing,i=(1-r)*n,c=m?i+_/Math.max(y,.05)*.5:0,u=this.vx*c,d=this.vz*c,f=.62*o+this.speed*i,p=Math.hypot(u,d);p>f&&(u*=f/p,d*=f/p);let h=this.turn*c*.8,v=a-this.x,b=s-this.z,x=a+u+b*h,S=s+d-v*h,C=this.ground(x,S),w=r*r*(3-2*r);if(t.x=c_(t.fx,x,w),t.z=c_(t.fz,S,w),t.y=c_(t.fy,C,w)+Math.sin(Math.PI*r**.8)*o*c_(.055,.125,g)*(m?1:.7),r>=1){t.down=!0,t.done=l,t.y=C;let e=X(.35+this.speed/(o*1.6));this.bv-=e*.8,this.onStep?.(t.x,t.y,t.z,e,t.front)}}let u=t.down?t.y:this.ground(a,s);t.front?b+=u/2:x+=u/2,t.sx>0?S+=u/2:C+=u/2}for(let t=0;t<4;t++){let n=this.legs[t];this.pressure[t]=l_(this.pressure[t],+!!n.down,n.down?24:14,e)}let T=(b+x)/2;this.gy=this.fresh?T:l_(this.gy,T,9,e),this.y=this.gy;let E=(this.legs[2].home[2]-this.legs[0].home[2])*n;if(this.gp=l_(this.gp,X(-Math.atan2(b-x,E),-.5,.5),6,e),this.gr=l_(this.gr,X((C-S)/(o*.7),-.25,.25),5,e),this.fresh=!1,t)return;let D=this.phase*f_,O=this.amp,k=Math.sin(s*1.15/Math.sqrt(n)),A=this.lie;this.bv+=(-this.belly*70-this.bv*7)*e,this.belly+=this.bv*e;let j=O*r*c_(.01,.02,g)*Math.cos(2*D+1.2),M=A*(r-.86)+this.kneel,N=O*Math.sin(D+.5)*c_(.022,.03,g);a.clear();let P=this.rock*(1-Math.abs(A-.5)*.4);a.e(i.root,this.gp*.9+this.pitch+P*.42,0,this.gr+this.roll+N),a.e(i.pelvis,0,-O*Math.sin(D)*.05,-O*Math.sin(D+.9)*.035),a.e(i.spine,-j*.4+k*.004,X(this.turn*.16,-.16,.16),0),a.e(i.chest,k*.005,X(this.turn*.16,-.16,.16)+O*Math.sin(D)*.04,O*Math.sin(D+2.3)*.03),this.hy=l_(this.hy,X(this.lookYaw+this.turn*.25,-.9,.9),3.5,e),this.hp=l_(this.hp,X(this.lookPitch,-.6,.7),3.5,e);let ee=O*Math.sin(2*D+.4)*c_(.028,.05,g),te=-(this.gp*.7+this.pitch*.8+P*.3);a.e(i.neck,this.hp*.45+ee+te*.5,this.hy*.45,-N*.6),a.e(i.head,this.hp*.55+ee*.8+te*.5+k*.006,this.hy*.55,-N*.5-this.hy*.08),a.e(i.jaw,-.1+this.jaw*.5+Math.max(0,Math.sin(s*.31))*.02,0,0),this.al=l_(this.al,this.alert,5,e);let F=c_(2.6,1.5,u_(.3,1,n)),I=Math.max(0,Math.sin(s*.33+this.S*9))*.5+.5;for(let[t,n,r,o]of[[0,`ea.L`,`eb.L`,1],[1,`ea.R`,`eb.R`,-1]]){let c=c_(-.34+Math.sin(s*F+t*(.37+.22*Math.sin(s*.73)))*.24*I*(1-this.al*.75),.42,this.al)-O*g*.12+this.belly*.5;this.ev[t]+=((c-this.ex[t])*55-this.ev[t]*6.5)*e,this.ex[t]+=this.ev[t]*e,a.e(i[n],0,this.ex[t]*o,0),a.e(i[r],0,X(-this.ev[t]*.085+this.ex[t]*.25,-.5,.5)*o,0)}for(let t=0;t<4;t++){let n=Math.sin(s*1.7+1-t*.6)*(.05+.05*Math.max(0,Math.sin(s*.41+3)))+O*Math.sin(D-t*.5)*.06-this.turn*.05,r=this.tail[t+4]+=((n-this.tail[t])*60-this.tail[t+4]*7)*e;this.tail[t]+=r*e,a.e(i[`tail`+(t+1)],-(.03+g*.2*(t===0?2:.4)),0,this.tail[t])}this.blink-=e,this.blink<-.16&&(this.blink=1.8+Math.random()*4.5);let ne=Math.max(this.shut,this.blink<0?1-Math.abs(this.blink+.08)/.08:0),L=this.skel.meta.lidAxis;this.eyeR=l_(this.eyeR,ne,40,e),a.axis(i[`lid.L`],L[0],L[1],L[2],this.eyeR*1.35),a.axis(i[`lid.R`],L[0],-L[1],-L[2],this.eyeR*1.35);let re=-M+j+this.belly*.05*r+k*.003;a.solve(0,a.s.n,0,re,0);let ie=-9;for(let e of this.legs)this.leg(e,w,e=>{ie=Math.max(ie,e)});this.kneel=l_(this.kneel,X(this.kneel+ie,0,r*.35),ie>0?24:9,e),this.trunk.floor=(this.ground(this.x+d*o*.9,this.z+f*o*.9)-this.y)/n,this.trunk.update(e,this.acc,this.turn,O*Math.sin(2*D)),a.solve(i[`fa.L`],i[`hc.R`]+1),a.solve(i.tr1,i.tr12+1),this.revision++}leg(e,t,n){let r=this.pose,i=r.p,a=e.u*3,o=i[a],s=i[a+1],c=i[a+2],l=this.toModel(e.x,e.y,e.z,t6),u=e.down?0:Math.sin(Math.PI*e.swing),d=e.down?0:Math.max(0,1-e.swing*2.2),f=(e.front?.75:.5)*u*(.4+this.amp*.6)+d*.15,p=1-t;e.tilt=f;let m=e.ank[1],h=o-l[0],g=s-l[1],_=c-l[2],v=.78*t/Math.hypot(h,g,_);h*=v*.6,g=g*v+1-.78*t,_*=v;let y=m/Math.hypot(h,g,_),b=Math.atan2(_,g),x=l[0]+h*y,S=l[1]+g*y*(1-.2*u)+p*.02,C=l[2]+_*y-Math.sin(f)*m*.35+p*(e.front?-.5:-.3),w=x-o,T=S-s,E=C-c,D=Math.sqrt(w*w+T*T+E*E),O=(e.L1+e.L2)*.9985;e.down&&n(D-O-.035);let k=X(D,Math.abs(e.L1-e.L2)+.02,O);if(D>k){let e=k/D;w*=e,T*=e,E*=e}let A=(e.L1*e.L1-e.L2*e.L2+k*k)/(2*k),j=Math.sqrt(Math.max(0,e.L1*e.L1-A*A)),M=w/k,N=T/k,P=E/k,ee=e.front?-1:1,te=e.sx*.1,F=0,I=ee,ne=te*M+F*N+I*P;te-=M*ne,F-=N*ne,I-=P*ne;let L=1/Math.hypot(te,F,I),re=M*A+te*L*j,ie=N*A+F*L*j,ae=P*A+I*L*j;s4(e.a[0],e.a[1],e.a[2],re,ie,ae,n6),r.fix(e.u,n6[0],n6[1],n6[2],n6[3]),s4(e.b[0],e.b[1],e.b[2],w-re,T-ie,E-ae,n6),r.fix(e.l,n6[0],n6[1],n6[2],n6[3]);let oe=(f+b)/2;r.fix(e.f,Math.sin(oe),0,0,Math.cos(oe))}write(e,t){this.pose.write(e,t,this.x,this.y,this.z,this.yaw,this.S)}},i6=[`me`,`gran`,`mom`,`sis`,`bro`,`aunt`,`cousin`,`friend`,`newborn`],a6=[1,1,.94,.62,.3,.9,.55,.88,.3],o6=[0,5.2,-4.6,-2.6,2.1,7.6,-7.8,-10.5,-1.7],s6=[0,-3.6,-1.2,2.4,1.6,1.4,-4.6,.6,1.9],c6=o6.map((e,t)=>Math.hypot(e,s6[t])),l6=[`fc.L`,`fc.R`,`hc.L`,`hc.R`],u6=[0,0,0];function d6(e,t,n,r){e.trunk.act=`reach`,e.toModel(t,n,r,e.trunk.target)}function f6(e,t){let n=x3(t-e.yaw);e.yaw+=S3(n,$*(e.S>=.8?.6:e.S>.5?1.35:2.5)),e.lookYaw=S3(n,.68)}function p6(e,t,n,r,i=.1){let a=t-e.x,o=n-e.z,s=Math.hypot(a,o);if(s<=i)return;let c=Math.atan2(a,o);f6(e,c);let l=Math.min(s-i,$*r*Math.max(0,Math.cos(c-e.yaw)));e.x+=a/s*l,e.z+=o/s*l}function m6(e,t,n){let r=Math.sin(e.yaw)*t+Math.cos(e.yaw)*n;return e.S/Math.sqrt(1.56-1.18*r*r)}function h6(e,t,n){let r=e.el,i=t.el,a=i.x-r.x,o=i.z-r.z;if(Math.abs(a)>3.4||Math.abs(o)>3.4)return;if(n){for(let e=0;e<4;e++){i.bone(l6[e],u6),a=u6[0]-r.x,o=u6[2]-r.z;let t=Math.hypot(a,o)||.001,n=(.24*i.S+.68*r.S-t)/t;n>0&&(r.x-=a*n,r.z-=o*n)}return}let s=Math.sqrt(a*a+o*o);s<1e-5&&(a=1e-4,o=0,s=1e-4),a/=s,o/=s;let c=m6(r,a,o)+m6(i,a,o)-s;if(c<=0)return;let l=e.id===0?0:t.id===0?1:i.S/(r.S+i.S);r.x-=a*c*l,r.z-=o*c*l,i.x+=a*c*(1-l),i.z+=o*c*(1-l)}var g6=class{g;assets;actors=[];orders=new Uint8Array(17);delay=new Float32Array(17);constructor(e,t){this.g=e,this.assets=t}reset(e,t,n,r,i=!1){let a=this.actors;a.length=0;for(let o=0;o<(e===6&&!i?17:9);o++){let s=o===0?w3[e]:a6[o]??.79+o%4*.055,c=s<.5?`calf`:s<.8?`juv`:`adult`,l=i6[o]??`friend`,u=o===0||o<9&&(i?this.g.save.family.includes(l):o<=3||o<=5&&e>=3||o<=7&&e>=4||e>=6),d=new r6(this.assets[c],s,ny,o===0?T3[e]:Math.min(1,s*1.2)),f={id:o,name:l,S:s,kind:c,on:u,el:d,wet:0,tint:(o*17%7-3)*.025},p=o6[o]??0,m=s6[o]??0;d.place(t+p*Math.cos(r)-m*Math.sin(r),n-p*Math.sin(r)-m*Math.cos(r),r),d.onStep=(e,t,n,r,i)=>this.g.foot(f,e,t,n,r,i),a.push(f)}this.delay.fill(0)}hold(e){return this.orders[e]=1,this.actors[e].el}lead(e,t,n,r=1.18,i=.18){let a=this.hold(e);return p6(a,t,n,Math.min(r,a.S<.5?2.3:3.9),i),a}prepare(){this.orders.fill(0);for(let e=0;e<this.actors.length;e++){let t=this.actors[e].el;t.alert=t.rock=t.roll=t.pitch=t.lookPitch=t.lookYaw=t.jaw=t.shut=t.trunk.hold=0,t.trunk.act=`idle`,t.trunk.amt=1}}update(e,t=!1){let n=this.g,r=n.me.el,i=this.actors,a=Math.sin(r.yaw),o=Math.cos(r.yaw);for(let e=1;e<i.length;e++){let t=i[e],s=t.el;if(!t.on||this.orders[e]||e>=9)continue;let c=C3(s,r),l=n.time*.34+e*2.7;if(n.mode!==`home`&&(r.speed>.18||c>c6[e]+3.5)){let n=r.x+o6[e]*o-s6[e]*a,i=r.z-o6[e]*a-s6[e]*o;p6(s,n,i,Math.min(t.kind===`calf`?2.3:3.9,(t.kind===`calf`?.9:1.15)+Math.max(0,Math.hypot(n-s.x,i-s.z)-.8)*.42),.7)}else if(c<3.6*s.S+1)f6(s,Math.atan2(r.x-s.x,r.z-s.z)),s.lookPitch=.32,d6(s,r.x,r.y+2.05*r.S,r.z);else{let t=i[1+e%Math.min(7,i.length-1)];t.on&&C3(s,t.el)<3.4&&Math.sin(l)>.45?(f6(s,Math.atan2(t.el.x-s.x,t.el.z-s.z)),d6(s,t.el.x,t.el.y+1.6*t.S,t.el.z)):(s.lookYaw=.42*Math.sin(l),s.yaw+=Math.sin(l*.7)*$*.11,Math.cos(l)>.04&&ry(s.x,s.z)>.06&&(s.trunk.act=`ground`,s.lookPitch=.3,s.jaw=.3+.28*Math.sin(l*10)))}}for(let e=0;e<3;e++)for(let e=0;e<i.length;e++)if(i[e].on)for(let t=e+1;t<i.length;t++)i[t].on&&h6(i[e],i[t],e===0&&t===2&&n.under);for(let r=0;r<i.length;r++){let a=i[r],o=a.el;if(!a.on)continue;let s=(o.x-n.cam.x)**2+(o.z-n.cam.z)**2,c=n.camera.yaw,l=(o.x-n.cam.x)*Math.sin(c)+(o.z-n.cam.z)*Math.cos(c),u=r>0&&s>9&&l<Math.sqrt(s)*.35-2.8*o.S,d=s>2500?4:u?3:s>484?2:1;if(this.delay[r]+=$,!t&&(e+r)%d!==0)continue;let f=iy(o.x,o.z,n.wells);a.wet=o.wet=Math.max(a.wet-this.delay[r]*.017,Math.min(1,f/(1.5*a.S))),f>1.12*a.S&&o.trunk.act===`idle`&&(o.trunk.act=`up`),o.update(this.delay[r]),this.delay[r]=0}}};function _6(e,t,n,r,i,a){let o=t.el,s=t.S,c=o.x-e.x,l=o.z-e.z;if(c*c+l*l>(i+2.5*s+.2)**2)return i;let u=Math.sin(o.yaw)*s,d=Math.cos(o.yaw)*s,f=i;for(let t=-1;t<=1;t++){let p=c+u*t*1.1,m=l+d*t*1.1,h=p*n+m*r;if(h<.22*e.S||h>i+1.25*s+.2)continue;let g=(s*(t===1?.93:1.02)+.14)**2-(p*r-m*n)**2;if(g<=0)continue;let _=e.y+1.65*e.S;_+(a-_)*Math.min(1,h/i)>o.y+3.25*s+.12||(f=Math.min(f,Math.max(0,h-Math.sqrt(g))))}return f}var v6=class{heading=0;orbit=0;get yaw(){return this.heading+this.orbit}set yaw(e){this.heading=e,this.orbit=0}boom=0;side=0;sign=1;cue=``;choose(e,t){let n=e.me.el,r=1e9;for(let i of[1,-1]){let a=n.yaw+i*e.view,o=Math.sin(a),s=Math.cos(a),c=i===this.sign?-.4:0;for(let r of e.actors)if(r.on&&r.id){let e=n.x-r.el.x,i=n.z-r.el.z,a=e*o+i*s;if(a>-r.S&&a<t+2*r.S){let t=Math.abs(e*s-i*o);t<2*r.S&&(c+=(2-t/r.S)*r.S)}}for(let e of sy){let r=n.x-e.x,i=n.z-e.z,a=r*o+i*s;e.r&&a>0&&a<t+2&&Math.abs(r*s-i*o)<e.r+.8&&(c+=2)}c<r&&(r=c,this.sign=i)}}update(e,t=!1){let n=e.me.el,r=e.cam,i=e.guide.target,a=e.mode===`home`,o=e.mode===`scene`||e.mode===`result`,s=e.growth>0,c=i?i.x-n.x:0,l=i?i.z-n.z:0,u=Math.hypot(c,l),d=n.S<.5?2.6:n.S<.8?5:9,f=e.mode===`play`&&e.view>0&&(e.acting||e.near&&e.cue.press),p=f?e.level+`/`+e.index:``;p&&p!==this.cue&&this.choose(e,d),this.cue=p,this.side=t?+f:this.side+(+!!f-this.side)*$*2.4;let m=f?n.yaw+this.sign*e.view:u>.75?Math.atan2(c,l):this.heading;a&&(m=n.yaw+2.35+Math.sin(e.time*.09)*.38),s&&(m=n.yaw+1.48),o&&(m=e.level===6?-1.9+e.sceneTime*.055:n.yaw+.95),t?this.yaw=m:this.heading+=S3(x3(m-this.heading)*$*(f?2.6:e.away>3?3:1.65),$*(f||e.away>3?1.5:.95));let h=b3((e.sceneTime-2)/8),g=o&&e.level===6?h*h*(3-2*h):0,_=a?9:o?d*(n.S<.5?1.2:1.43)+g*5:d*(1-this.side*.13),v=n.skel.meta.eye[1]*n.S,y=a?2.25:o?v*1.3+g*1.6:v*(1-.49*n.lie)+.06,b=b3(e.intro/1.8),x=b*b*(3-2*b)*Math.min(1,d*.12/(u||1)),S=n.x+c*x,C=n.z+l*x,w=ny(S,C),T=a||o?0:d*.17*(1-this.side),E=n.S*1.25*this.side,D=Math.sin(n.yaw)*E,O=Math.cos(n.yaw)*E,k=t=>{let r=this.heading+t,i=Math.sin(r),a=Math.cos(r),o=S-n.x-i*_-a*T+D,s=C-n.z-a*_+i*T+O,c=Math.hypot(o,s)||.001,l=c;for(let t of e.actors)t.on&&t!==e.me&&(l=Math.min(l,_6(n,t,o/c,s/c,c,w+y)));return l/c},A=0,j=a?1:k(0),M=j;if(j<1)for(let e of[.32,-.32,.65,-.65,1.03,-1.03]){if(Math.abs(e)>.7&&!(f||o))break;let t=k(e);if(j===1&&t<1)continue;let n=t-.11*Math.abs(e)-.12*Math.abs(e-this.orbit);(t===1&&j<1||n>M)&&(M=n,A=e,j=t)}this.orbit=t?A:this.orbit+S3((A-this.orbit)*$*6,$*(A?1.32:.72));let N=Math.sin(this.yaw),P=Math.cos(this.yaw),ee=-P*T+D,te=N*T+O,F=1.53+2.12*n.S;if(j<1){let e=Math.max(F,_*j);_=Math.min(_,t?e:Math.max(e,this.boom-$*d*2.4))}for(let t of[Z.tree,Z.snag]){if(t===Z.snag&&(e.level!==6||e.index>3))continue;let r=n.x-t[0],i=n.z-t[1],a=r*N+i*P;a>0&&a<_+1.45&&Math.abs(r*P-i*N)<1.45&&(_=Math.min(_,Math.max(d*.52,a-1.45)))}for(let e=0;e<sy.length;e++){let t=sy[e];if(!t.r||Math.abs(n.x-t.x)>_+2||Math.abs(n.z-t.z)>_+2)continue;let r=n.x-t.x,i=n.z-t.z,a=r*N+i*P;a>0&&Math.abs(r*P-i*N)<t.r+.25&&(_=Math.min(_,Math.max(d*.5,a-t.r-.25)))}this.boom=t?_:Math.min(_,this.boom+$*d*.8);let I=this.boom;r.x=S-N*I+ee,r.z=C-P*I+te;let ne=Math.hypot(r.x-n.x,r.z-n.z);if(ne<F){let e=ne>.001?(r.x-n.x)/ne:-N,t=ne>.001?(r.z-n.z)/ne:-P;r.x=n.x+e*F,r.z=n.z+t*F}let L=ny(r.x,r.z)+Math.max(.31,iy(r.x,r.z,e.wells)+.16);for(let e=1;e<5;e++){let t=e*.2,i=ny(n.x+(r.x-n.x)*t,n.z+(r.z-n.z)*t);L=Math.max(L,w+(i+.16-w-n.S*1.6*(1-t))/t)}r.y=Math.max(L,w+y),a||(r.y=Math.max(L,Math.min(r.y,n.y+.56*Math.max(ne,F))));let re=Math.max(ne,F),ie=(r.x-n.x)/re,ae=(r.z-n.z)/re;for(let i of e.actors){if(!i.on||i===e.me||a){i.fade=0;continue}let o=_6(n,i,ie,ae,re,r.y)<re-.015,s=+!!o,c=i.fade??0;i.fade=t?s:c+S3(s-c,$*(o?7:3.5))}if(r.tx=S+N*d*.32+ee,r.tz=C+P*d*.32+te,a)r.ty=w+n.S*1.92;else{let e=Math.atan2(r.y-n.y,(n.x-r.x)*N+(n.z-r.z)*P),t=Math.max(.162-.025*this.side,Math.tan(Math.min(.26,e-.41)));r.ty=r.y-Math.hypot(r.tx-r.x,r.tz-r.z)*t}r.fov=a?45:52,r.shake*=.87}},y6=y3(2,`twig`,Z.twig,1.48,1.04),b6={title:`站起來`,sky:`dawn`,start:Z.birth,steps:[`stand`,`mom`,`twig`],big:5,ending:8,cues:[v3(0,`stand`,[-149,127],2,4.8),v3(0,`stand`,[-149,127],2,5.1),v3(1,`mom`,Z.mom,2.9,5.6),y6,y6,{...y6,duration:2.3}],setup(e){e.place(1,-148.4,129.2,-.7),e.place(2,...Z.mom,-2.25),e.place(3,-151.4,127.5,1.4),e.prop(`twig`,...Z.twig),e.animal(`egret`,-144,121)},enter(e){if(e.p.lie=+(e.index<2),e.index>=3){let t=e.props[0];t.held=-1,t.x=Z.twig[0]+(e.index===4?.22:0),t.z=Z.twig[1],t.y=ny(t.x,t.z)+.04,e.aim(t.x,t.z,.1)}},frame(e){let t=e.p,n=e.index;if(n<3){let r=e.herd.hold(2);if(n<2)e.herd.hold(1),e.herd.hold(3);else{let n=e.distance;e.acting||f6(r,Math.atan2(t.x-r.x,t.z-r.z)),n<4&&(r.lookPitch=.35,d6(r,t.x,t.y+.8,t.z)),t.roll=.07*Math.sin(e.time*5)+.26*Math.exp(-((n-7)**2)*3),t.rock=.32*Math.exp(-((n-7)**2)*6)}}if(n>2&&e.acting)for(let n=1;n<=3;n++){let r=e.herd.hold(n);f6(r,Math.atan2(t.x-r.x,t.z-r.z)),r.alert=.5}},act(e,t){let n=e.p,r=e.el(2),i=e.props[0];e.index<2?(n.lie=e.index===0?1-.61*Math.sin(Math.PI*b3(t*1.22)):1-b3(t*1.12),n.rock=(.36*Math.sin(t*10)+.052*Math.sin(t*82))*Math.sin(Math.PI*t),n.roll=.075*Math.sin(t*47),n.shut=+(e.index===0&&t>.77),e.index===0&&t>.78&&!e.state[0]&&(e.state[0]=1,e.sound?.(`sneeze`),e.emit(`dust`,n.x,n.y,n.z))):e.index===2?(e.under=!0,f6(r,-2.36),p6(n,r.x+1.75,r.z-1.86,1.08),r.lookPitch=.42,d6(r,n.x,n.y+.74,n.z)):e.index===3?(n.trunk.act=t<.55?`flail`:`mouth`,n.shut=+(t>.46&&t<.8),n.alert=n.shut,t>.48&&!e.state[1]&&(e.state[1]=1,n.trunk.kick(15,-5),e.sound?.(`sneeze`)),i.x=Z.twig[0]+b3((t-.5)*2)*.22,i.y=ny(i.x,i.z)+.05):(n.trunk.act=t<.48||e.index===4?`curl`:`up`,n.trunk.hold=1,t>.12&&(i.held=0),e.index===4&&t>.64&&(i.held=-1,i.y=Math.max(ny(i.x,i.z)+.04,i.y-.07),n.trunk.hold=0))},finish(e){e.index===2&&(e.under=!1),e.index===5&&e.sound?.(`rumble`)},end(e,t){e.p.trunk.act=`up`,e.p.trunk.hold=1;for(let n=1;n<=3;n++){let r=e.herd.hold(n);r.trunk.act=`up`,t>1.3&&p6(r,Z.grass0[0]+n*2,Z.grass0[1],1.16),Math.abs(t-n*.6)<.0084&&e.sound?.(`rumble`)}}},x6=[-71.6,65],S6=[-99,84],C6=[-76,71],w6=y3(1,`suck`,x6,.62,2.35);function T6(e,t,n){let r=e.el(t),i=e.el(n);f6(r,Math.atan2(i.x-r.x,i.z-r.z)),r.trunk.act=`hose`,r.tip(e.tmp),e.frame%4==0&&e.emit(`spray`,e.tmp[0],e.tmp[1],e.tmp[2],1,(i.x-r.x)*1.6,3.6,(i.z-r.z)*1.6),e.actors[n].wet=1}var E6={title:`牽尾巴`,sky:`morning`,start:Z.grass0,steps:[`tail`,`suck`,`spray`],big:7,ending:9,cues:[y3(0,`tail`,[-119,94],1.3),v3(0,`tail`,S6,1.4,1.8),y3(0,`tail`,S6,1.3),v3(0,`tail`,C6,1.3,1.15),w6,w6,y3(2,`spray`,[-78,66],2.45,3.4),y3(2,`spray`,[-72,74],3,2.2)],setup(e){e.place(3,-118,93.6,2.06),e.animal(`egret`,...S6),e.animal(`egret`,-77,71)},enter(e){e.index>=2&&(e.beasts[0].act=`fly`),e.index===4&&e.sound?.(`water`),(e.index===4||e.index===5)&&(e.face={x:Z.pond[0],z:Z.pond[1]})},frame(e){let t=e.index,n=e.p,r=e.herd.hold(3);if(t===0||t===2)e.aim(r.x-Math.sin(r.yaw)*1.1,r.z-Math.cos(r.yaw)*1.1,.62);else if(t===1||t===3){let i=t===1?S6:C6;C3(r,n)<3.3&&!e.acting&&p6(r,i[0]+1.9,i[1]-1,1.37),C3(r,n)>3.4&&!e.acting&&p6(r,n.x,n.z,1.8,2.25),r.tailTip(e.tmp),d6(n,e.tmp[0],e.tmp[1],e.tmp[2]),n.trunk.hold=1,e.acting&&t===1&&(n.trunk.act=`flail`,n.alert=1,n.roll=.13*Math.sin(e.action*9))}else{p6(r,-78,66,1.65);let n=e.herd.lead(2,-72,74,2.5);if(t>=6){let i=t===6?r:n;e.aim(i.x,i.z,2.6*i.S)}}},begin(e){e.index===1&&(e.beasts[0].act=`fly`,e.sound?.(`trumpet`)),e.index>=4&&e.sound?.(e.index<6?`suck`:`spray`)},act(e,t){let n=e.index,r=e.p;(n===0||n===2)&&(e.el(3).tailTip(e.tmp),d6(r,e.tmp[0],e.tmp[1],e.tmp[2]),r.trunk.hold=t),(n===4||n===5)&&(r.trunk.act=t<.55?`ground`:n===4?`back`:`curl`,n===4&&t>.55&&(r.shut=1,e.me.wet=1,e.frame%7==0&&e.emit(`splash`,r.x-Math.sin(r.yaw)*.25,r.y+.95,r.z-Math.cos(r.yaw)*.25,.7),e.state[0]||(e.state[0]=1,e.sound?.(`sneeze`)))),n===6&&(t<.52?T6(e,0,3):T6(e,3,0)),n===7&&T6(e,0,2)},end(e,t){let n=e.herd.hold(2);if(t<5)e.herd.hold(3),T6(e,2,3),T6(e,3,0),T6(e,0,2),e.frame%66==0&&e.sound?.(`spray`);else{e.actors[4].on||(e.actors[4].on=!0,e.place(4,n.x+1.28,n.z,n.yaw),e.sound?.(`rumble`));let r=e.herd.hold(4);r.lie=Math.max(0,1-(t-5)*.52),d6(n,r.x,r.y+.7,r.z)}}},[eb,tb]=Z.ring,nb=[1,2,3,5,7],rb=[.628,4.398,1.885],ib=rb.map(e=>y3(1,`sand`,[eb+Math.sin(e)*3.15,tb+Math.cos(e)*3.15],1.1,3.7)),ab={title:`圍成一圈`,sky:`dusk`,start:[eb-17,tb-21],steps:[`ring`,`sand`,`charge`],big:4,ending:8,cues:[v3(0,`ring`,Z.ring,1.45,2.4),...ib,y3(2,`charge`,[eb,tb+2.9],1.6,3.6)],setup(e){e.place(4,eb+1,tb-.7,2.4),e.actors[7].on=!0;for(let t=0;t<5;t++){let n=t*Math.PI*.4;e.place(nb[t],eb+Math.sin(n)*7,tb+Math.cos(n)*7,n)}for(let t=0;t<3;t++)e.animal(`lion`,eb+11*Math.sin(rb[t]),tb+11*Math.cos(rb[t]))},enter(e){for(let t=0;t<3;t++)e.beasts[t].on=!0;e.index>0&&e.index<4&&(e.face=e.beasts[e.index-1],e.view=.72,e.sound?.(`lion`)),e.index===4&&(e.view=.9)},frame(e){let t=e.herd.hold(4);t.roll=.04*Math.sin(e.time*27);for(let t=0;t<5;t++){let n=t*Math.PI*.4,r=nb[t],i=e.index===4&&t===0?10:4.2,a=e.herd.hold(r),o=eb+Math.sin(n)*i,s=tb+Math.cos(n)*i;if(t===0&&e.index===4)p6(a,o,s,e.age<1?.86:3),e.frame%5==0&&e.emit(`dust`,a.x,a.y,a.z,2);else{let e=Math.min(1,.02/(Math.hypot(o-a.x,s-a.z)||1));a.x+=(o-a.x)*e,a.z+=(s-a.z)*e,f6(a,n)}a.alert=1}for(let t=0;t<3;t++){let n=e.beasts[t],r=e.index===t+1,i=rb[t]+(r?0:.5*Math.sin(e.time*.35+t)),a=r?10.5-3.6*b3(e.age/3)+6*b3(e.action/2):10.5+Math.sin(t+e.time*.4);n.act=r&&e.acting?`flee`:`crouch`,n.speed=r?1.7:.7,n.x=eb+Math.sin(i)*a,n.z=tb+Math.cos(i)*a,n.y=ny(n.x,n.z),n.yaw=i+(n.act===`flee`?.44*Math.sin(e.action*24):Math.PI),e.index===4&&(n.on=!0)}},begin(e){if(e.index===4){e.sound?.(`roar`);return}if(!e.index)return;let t=rb[e.index-1],n=e.p;e.sound?.(`sand`),e.emit(`sand`,n.x,n.y+.56,n.z,2,Math.sin(t)*4,2,Math.cos(t)*4),n.trunk.kick(9,4)},act(e,t){if(e.index===4)e.p.trunk.act=`up`,e.p.jaw=1,e.p.alert=1,e.cam.shake=.03*(1-t);else if(e.index){let n=e.helping?e.el(nb[e.index-1]):e.p;n.trunk.act=t<.2?`ground`:`up`,n.rock=.22*Math.sin(t*Math.PI*2),e.helping&&t<.4&&e.emit(`dust`,n.x,n.y,n.z,1)}},end(e,t){for(let t of e.beasts)t.act=`flee`,t.speed=5,t.yaw=Math.atan2(t.x-eb,t.z-tb),t.x+=Math.sin(t.yaw)*$*5,t.z+=Math.cos(t.yaw)*$*5,t.y=ny(t.x,t.z);for(let n=0;n<5;n++){let r=e.herd.hold(nb[n]);p6(r,eb,tb,1.65,2.7),t>2&&d6(r,e.p.x,e.p.y+.8,e.p.z)}t>6&&(e.actors[7].on=!1)}},ob=y3(0,`listen`,Z.knoll,1.8,2.55),sb=y3(2,`dig`,Z.dig,2.2,2.15),[cb,lb]=Z.dig,ub={title:`奶奶的記憶`,sky:`dry`,start:[63,55],steps:[`listen`,`family`,`dig`],big:7,ending:8,cues:[v3(0,`listen`,Z.knoll,1.65),ob,ob,ob,v3(1,`family`,Z.lost,2,3.6),sb,sb,sb],setup(e){e.place(1,67,58,.99),e.place(6,Z.lost[0]+2,Z.lost[1],-2),e.place(7,Z.lost[0]+1,Z.lost[1]+3,-2),e.add(`aunt`);for(let t=0;t<12;t++){let n=t*2.4,r=8+t%3;e.animal(t%3==0?`zebra`:t%3==1?`impala`:`egret`,cb+r*Math.sin(n),lb+r*Math.cos(n),.85+t%4*.07)}for(let t=0;t<3;t++)e.animal(`impala`,121+t*4,56-t*3,.9+t*.06)},enter(e){if(e.index>4){e.add(`cousin`),e.add(`friend`);let t=e.index-5;!e.wells.length&&e.excavated<t&&(oy(cb,lb,3,(t-e.excavated)*.3),e.excavated=t,e.dirt(cb,lb,4))}},frame(e){if(e.index<4&&e.herd.lead(1,76,64,1.6),e.index<=4)for(let t=6;t<=7;t++){let n=e.herd.hold(t),r=e.p;e.index===4&&e.distance<11&&(n.alert=.7+.3*Math.sin(e.time*9),p6(n,r.x+(t===6?-1:1),r.z,2.8,1.9),d6(n,r.x,r.y+1.25,r.z))}e.index===4&&e.frame%90==0&&e.emit(`rumble`,Z.lost[0],ny(...Z.lost),Z.lost[1],2),e.mood.hush=Math.max(0,e.mood.hush-.02);for(let t=12;t<15;t++){let n=e.beasts[t];n.act===`stand`&&Math.hypot(n.x-e.p.x,n.z-e.p.z)<13&&(n.act=`run`),n.act===`run`&&(n.yaw=1.2+t*.2,n.speed=8,n.x+=Math.sin(n.yaw)*8*$,n.z+=Math.cos(n.yaw)*8*$,n.y=ny(n.x,n.z),Math.hypot(n.x-e.p.x,n.z-e.p.z)>45&&(n.act=`drink`))}},begin(e){e.index===4?e.sound?.(`rumble`):e.index>4?e.sound?.(`mud`):e.index&&e.sound?.(`call`)},act(e,t){let n=e.p,r=e.index;if(r>0&&r<4){n.trunk.act=`ground`,n.lookPitch=.34,e.mood.hush=Math.min(1,Math.sin(t*Math.PI)*1.7);let i=(1-t)*(6+9*r),a=n.x+i*.915,o=n.z+i*.403;e.frame%13==0&&e.emit(`rumble`,a,ny(a,o),o,r*.65)}else r===4?(e.el(7).tip(e.tmp),d6(n,e.tmp[0],e.tmp[1],e.tmp[2]),n.trunk.hold=.6):r>4&&(n.trunk.act=t<.52?`ground`:`curl`,n.rock=.21*Math.sin(t*Math.PI*4),e.frame%6==0&&e.emit(`mud`,cb,ny(cb,lb),lb,1,1,2,-1),t>.44&&e.state[r]===0&&(e.state[r]=1,!e.save.wells.length&&e.excavated<r-4&&(oy(cb,lb,3,.3),e.excavated++,e.dirt(cb,lb,4))))},finish(e){if(e.index<5||e.save.wells.length)return;let t=ny(cb,lb)+(e.index===5?-.3:.02);e.wells.length||e.wells.push({x:cb,z:lb,r:3,level:t}),e.wells[0].level=t,e.wells[0].r=e.index===5?1.5:e.index===6?2.2:3,e.index===7&&e.save.wells.push({x:cb,z:lb,r:3,level:t+.6})},end(e,t){let n=e.wells[0];if(n.level=ny(cb,lb)+b3(t/4)*.58,e.frame%47==0){let t=e.beasts[(e.frame/47|0)%Math.max(1,e.beasts.length)],r=t?Math.atan2(t.x-cb,t.z-lb):Math.atan2(e.p.x-cb,e.p.z-lb);e.emit(`ripple`,cb+Math.sin(r)*1.9,n.level,lb+Math.cos(r)*1.9,.1)}for(let n=0;n<e.beasts.length;n++){let r=e.beasts[n],i=e.beasts.length,a=Math.atan2(e.p.x-cb,e.p.z-lb)+1.05+(n+.5)/i*4.18,o=r.kind===`egret`?2.7:r.kind===`zebra`?4.1:3.6,s=cb+Math.sin(a)*o,c=lb+Math.cos(a)*o,l=Math.hypot(s-r.x,c-r.z)>.35,u=r.yaw=l?Math.atan2(s-r.x,c-r.z):a+Math.PI;t<(n%3==0?1.5:0)||(r.speed=l?2.3:0,r.act=r.speed?`walk`:`drink`,r.x+=Math.sin(u)*r.speed*$,r.z+=Math.cos(u)*r.speed*$,r.y=ny(r.x,r.z))}}},db=[4,6,5,1],fb=[49,55,44,60],pb=db.map((e,t)=>y3(2,`push`,[fb[t],-104.2],2.25,3.35)),mb={title:`過河`,sky:`cloudy`,start:[60,-67],steps:[`wade`,`lift`,`push`],big:6,ending:8.5,cues:[v3(0,`wade`,Z.fordN,1.55,2.2),y3(1,`lift`,[55,-94],2.65,2.2),v3(1,`lift`,Z.fordS,2.4,1.5),...pb],setup(e){e.place(1,61,-80,Math.PI),e.place(4,55,-94,3),e.place(6,59,-82,3),e.animal(`egret`,59,-78)},frame(e){let t=e.index,n=e.p,r=e.herd.hold(4);if(t<3)e.herd.lead(1,62,-97,1.48),e.herd.lead(2,62,-90,2),e.herd.lead(7,62,-94,2),t<2&&(r.roll=.26*Math.sin(e.time*4),r.trunk.act=`up`),t===1&&e.aim(r.x,r.z,1.15),t===2&&(p6(r,n.x-1.3,n.z-1.22,1.9),d6(n,r.x,r.y+.9,r.z),n.trunk.hold=.52),iy(n.x,n.z)>.65&&t!==2&&(n.trunk.act=`up`),t===2&&n.z<-89&&(e.herd.lead(1,60,-106,2.7),e.herd.lead(5,44,-106,2.7),e.herd.lead(6,55,-106,2.7));else{for(let r=0;r<4;r++){let i=t>3+r,a=t===3+r,o=e.herd.hold(db[r]),s=i?-115.5:-106.3+.34*Math.sin(e.time*3+r);a&&e.acting||(p6(o,fb[r],s,2.45,.1),i?o.z<-112&&(f6(o,Math.atan2(n.x-o.x,n.z-o.z)),o.lookPitch=.3,r===t-4&&d6(o,n.x,n.y+2.4*n.S,n.z)):o.pitch=.1*Math.sin(e.time*4),a&&e.aim(o.x,o.z+1.5,.62))}e.herd.lead(7,63,t===6?-104.5:-102,3)}},begin(e){e.sound?.(e.index<3?`splash`:`rumble`)},act(e,t){let n=e.index,r=e.p;if(n===1){let n=e.el(4);d6(r,n.x,n.y+.84,n.z),r.trunk.hold=t}if(n<3)return;let i=e.el(db[n-3]);r.pitch=.28*Math.sin(Math.PI*t),r.trunk.act=`curl`,i.pitch=-.2,i.z-=.039,r.z-=.011,n===6&&(e.el(7).pitch=r.pitch,e.el(7).z-=.034),e.frame%5==0&&e.emit(`mud`,i.x,i.y,i.z,1.35,0,2,2),e.cam.shake=.018*Math.sin(Math.PI*t)},end(e,t){for(let n=0;n<8;n++){let r=e.herd.hold(n);if(n===0){p6(r,54,-112.5,1.5),r.alert=.6,r.trunk.act=`up`;continue}let i=42+n*3.3+(n>3?2:0),a=-116-n%3;Math.hypot(i-r.x,a-r.z)>.8?p6(r,i,a,2.6):(f6(r,Math.atan2(e.p.x-r.x,e.p.z-r.z)),d6(r,e.p.x,e.p.y+2.4*e.p.S,e.p.z)),r.alert=1,Math.abs(t-n*.56)<.0083&&e.sound?.(n%2?`trumpet`:`rumble`)}}},hb=y3(0,`snag`,Z.snag,3.3,3.15),gb=y3(2,`baby`,[-62,-170],3.4,3.15),_b=[b6,E6,ab,ub,mb,{title:`大雨`,sky:`storm`,start:[9,-146],steps:[`snag`,`tree`,`baby`],big:7,ending:13,cues:[v3(0,`snag`,[1,-150],1.6,1.2),hb,hb,hb,v3(1,`tree`,Z.tree,5.4,1.8),gb,gb,gb],setup(e){e.place(1,5.5,-145,2.9),e.place(8,...gb.at,1.1),e.el(8).lie=1,e.prop(`snag`,...Z.snag),e.animal(`egret`,-33,-163);for(let t=0;t<11;t++)e.animal(t%2?`zebra`:`impala`,30+t%4*3,-150-t%3*3-(t&1)*17,.9+t%4*.05).on=!1;for(let t=9;t<17;t++)e.place(t,-100-t%4*3,-172+(t<13?1:-1)*(21+t%3*4),1.4)},enter(e){e.index>3&&(e.props[0].lean=1),e.index>=5&&(e.el(8).lie=e.index===7?.58:1)},frame(e){let t=e.p,n=e.herd.hold(8);if(e.index===0){let n=e.herd.hold(1);e.age<2?(t.bone(`head`,e.tmp),d6(n,e.tmp[0],e.tmp[1],e.tmp[2]),n.lookPitch=.18):p6(n,6,-141,1.1)}for(let n=1;n<e.beasts.length;n++){let r=e.beasts[n];if(e.index<4||e.index===4&&e.age<1+n*.22)continue;r.on||(r.on=!0,r.x=t.x+17+n%4*2,r.z=t.z+(n%2?-1:1)*(6+n%3*2.2));let i=Z.tree[0]-24+n*5,a=Z.tree[1]+(n%2?-15:15)-n%3*2;if(Math.hypot(i-r.x,a-r.z)>1.5){let t=Math.atan2(i-r.x,a-r.z);r.act=`run`,r.speed=8.2,r.yaw=t,r.x+=Math.sin(t)*8.2*$,r.z+=Math.cos(t)*8.2*$,(e.frame+n*7)%23==0&&e.emit(`dust`,r.x,r.y,r.z,.7)}else r.act=`drink`,r.speed=0;r.y=ny(r.x,r.z)}e.index===4&&e.frame%277==0&&e.sound?.(`rumble`,.48),e.index>=5&&e.aim(n.x,n.z,.84)},begin(e){e.index>=1&&e.index<=3&&e.sound?.(e.index===3?`fall`:`snap`),e.index>=5&&e.sound?.(`rumble`)},act(e,t){let n=e.p,r=e.index;if(r>=1&&r<=3&&(n.pitch=.26*Math.sin(Math.PI*t),n.trunk.act=`curl`,e.props[0].lean=r===3?b3(t*1.3)**2:.09*r*Math.sin(Math.PI*t),e.cam.shake=r*.01*Math.sin(Math.PI*t),e.frame%7==0&&e.emit(`leaf`,Z.snag[0],ny(...Z.snag)+2,Z.snag[1],1.5)),r>=5){let i=e.el(8);d6(n,i.x,i.y+.52+t*.32,i.z),i.lie=r===5?1-.62*Math.sin(t*Math.PI):r===6?1-.42*t:.58*(1-t),i.rock=.3*Math.sin(t*10),i.roll=.065*Math.sin(37*t),r===5&&t>.78&&!e.state[0]&&(e.state[0]=1,e.sound?.(`sneeze`))}},end(e,t){let n=e.herd.hold(8),r=e.mood;if(t===0){e.add(`newborn`),e.sound?.(`thunder`),e.emit(`ripple`,n.x,n.y,n.z),e.actors[7].on=!1;for(let t=9;t<17;t++)e.actors[t].on=!0}r.rain=b3(t/2.2),r.bloom[0]=n.x,r.bloom[1]=n.z,r.bloom[2]=200*b3(t/7),r.green=.18+.82*b3(t/7),t>5&&(r.sky=`clear`);for(let t=0;t<17;t++){let r=e.herd.hold(t);if(t>=9){let e=-1.9+(t-12.5)*.36,i=8+t%3*2.6,a=n.x+Math.sin(e)*i,o=n.z+Math.cos(e)*i;Math.hypot(a-r.x,o-r.z)>.7?p6(r,a,o,3.4,.5):f6(r,Math.atan2(n.x-r.x,n.z-r.z))}else t!==8&&f6(r,Math.atan2(n.x-r.x,n.z-r.z));r.trunk.act=`up`,r.alert=.72}e.frame%75==0&&e.sound?.(`rumble`)}},{title:`雨後的家`,sky:`clear`,start:[-60,-172],steps:[`drink`,`dig`,`tree`],big:0,ending:0,cues:[y3(0,`drink`,[-72,65],2),y3(1,`dig`,Z.dig,2.4),v3(2,`tree`,Z.tree,4),y3(0,`listen`,Z.knoll,2)],setup(e){e.animal(`egret`,-74,67)},begin(e){e.sound?.(e.index===0?`suck`:e.index===1?`mud`:`call`)},act(e,t){let n=e.p;n.trunk.act=e.index===2?`up`:t<.65?`ground`:`mouth`,e.index===3&&e.emit(`rumble`,n.x,n.y,n.z),e.index===1&&e.wells.length&&(e.wells[0].level=ny(...Z.dig)+.58+.08*t)}}],vb=new _3,yb=class{save;time=0;elapsed=0;level=1;index=0;mode=`home`;pause=!1;auto=!1;intro=0;growth=0;sceneTime=0;age=0;excavated=0;stars=0;bonus=0;assists=0;progress=0;idle=0;away=0;view=1.3;face=null;helping=!1;replay=!1;under=!1;action=0;acting=!1;accum=0;frame=0;best=1/0;prev=1/0;tapMove=!1;tx=0;tz=0;follow=!1;aidWalk=!1;returning=!1;moved=0;standHeld=!1;bonusTime=0;bonusType=`sand`;pool=Array.from({length:80},()=>({k:`dust`,x:0,y:0,z:0,p:0,dx:0,dy:0,dz:0}));bounds=[0,0,0,0];trails=new g3;target={x:0,y:0,z:0,r:1,icon:`stand`};btn={icon:`stand`,ready:!0};button=null;guide={target:null,path:new Float32Array(1024),n:0,step:0,steps:[`stand`,`mom`,`twig`],part:0,parts:1};cam={x:0,y:0,z:0,tx:0,ty:0,tz:0,shake:0,fov:52};mood={sky:`dawn`,green:.3,rain:0,bloom:[0,0,-1],hush:0};dirty=null;beasts=[];props=[];fx=[];wells;herd;actors;me;camera=new v6;script=b6;tmp=[0,0,0];state=new Float64Array(16);sound;changed;constructor(e,t){this.save=t,this.trails.restore(t),this.wells=t.wells.map(e=>({...e})),this.herd=new g6(this,e),this.actors=this.herd.actors,this.home()}get cue(){return this.script.cues[this.index]}get p(){return this.me.el}get distance(){return C3(this.p,this.target)}get near(){return this.distance<=this.target.r+.001}get op(){return this.cue.icon===`stand`?`stand`:this.near&&this.cue.press?this.cue.icon:`walk`}get hint(){return!this.acting&&(this.replay||this.idle>=3||!this.save.learned.includes(this.op)||this.age<1.6||this.helping)}get hero(){return this.save.checkpoint?.level??this.save.progress}get mainReady(){return this.cue.press&&this.near&&!this.acting}el(e){return this.actors[e].el}place(e,t,n,r=0){this.el(e).place(t,n,r)}add(e){this.save.family.includes(e)||this.save.family.push(e)}animal(e,t,n,r=1){let i={kind:e,x:t,y:ny(t,n),z:n,S:r,yaw:0,act:`stand`,speed:0,t:0,on:!0};return this.beasts.push(i),i}prop(e,t,n){let r={kind:e,x:t,z:n,y:ny(t,n),yaw:0,lean:0,held:-1,S:1,on:!0};return this.props.push(r),r}emit(e,t,n,r,i=1,a=0,o=0,s=0){let c=this.pool[this.fx.length];c&&(c.footprint=0,c.k=e,c.x=t,c.y=n,c.z=r,c.p=i,c.dx=a,c.dy=o,c.dz=s,this.fx.push(c))}dirt(e,t,n){let r=this.bounds;this.dirty||=(r[0]=r[2]=e,r[1]=r[3]=t,r),r[0]=Math.min(r[0],Math.floor(e-n)),r[1]=Math.min(r[1],Math.floor(t-n)),r[2]=Math.max(r[2],Math.ceil(e+n)),r[3]=Math.max(r[3],Math.ceil(t+n))}foot(e,t,n,r,i,a=!0){if(this.mode===`home`||this.mode===`result`)return;let o=(this.p.x-t)**2+(this.p.z-r)**2;if(ay(t,r,.9+e.S,.45*e.S)&&(this.trails.mark(t,r),this.dirt(t,r,2)),o>225)return;let s=iy(t,r,this.wells)>.03,c=this.fx.length;this.emit(s?`splash`:`dust`,t,n,r,i*e.S);let l=this.fx[c];l&&a&&!s&&(l.footprint=e.S,l.heading=e.el.yaw),this.sound?.(s?`splash`:`foot`,e.S*i/(1+o*.1))}season(){let e=new Date().getMonth();this.mood.green=Math.max(this.save.progress===7?.72:.1,.5+.45*Math.sin((e-2)*Math.PI/6)),this.mood.sky=this.mood.green>.65?`clear`:`dry`}home(){this.mode===`play`&&this.checkpoint(),this.mode===`scene`&&this.win(),this.pause=!1,this.mode=`home`,this.level=this.hero,this.button=null,this.under=!1,this.guide.target=null,this.guide.n=0,this.beasts.length=this.props.length=0,this.growth=this.intro=this.mood.hush=this.mood.rain=0,this.mood.bloom[2]=-1,this.season();let e=this.level===7?Z.tree:Z.birth;this.herd.reset(this.level,e[0]+4,e[1],2.3,!0),this.me=this.actors[0],this.herd.prepare(),this.herd.update(0,!0),this.camera.update(this,!0)}play(e=this.hero,t=!0){this.level=Math.min(7,Math.max(1,e|0)),this.script=_b[this.level-1];let n=this.script,r=n.start,i=n.cues[0].at;this.mode=`play`,this.pause=this.under=!1,this.accum=0,this.state.fill(0),this.elapsed=this.bonus=this.bonusTime=this.assists=this.sceneTime=this.growth=this.progress=0,this.standHeld=!1,this.frame=0,this.intro=1.8,this.index=0,this.mood.sky=n.sky,this.mood.green=this.level===2?.53:.18,this.mood.rain=this.mood.hush=0,this.mood.bloom[2]=-1,this.level===7&&this.season(),this.herd.reset(this.level,r[0],r[1],Math.atan2(i[0]-r[0],i[1]-r[1])),this.me=this.actors[0],this.beasts.length=this.props.length=this.fx.length=0,this.guide.steps=[...n.steps],this.level>=3&&this.add(`aunt`),n.setup(this);let a=t?this.save.checkpoint:null;if(a&&a.level===this.level&&n.cues[a.index]&&Number.isFinite(a.x+a.z+a.yaw)){this.index=a.index,this.bonus=a.bonus,this.assists=a.assists,this.elapsed=a.elapsed,this.intro=0;for(let e=0;e<a.positions.length&&e<this.actors.length*3;e+=3)this.place(e/3,a.positions[e],a.positions[e+1],a.positions[e+2]);this.place(0,a.x,a.z,a.yaw)}this.enter(),this.herd.prepare(),n.frame?.(this),this.herd.update(0,!0),this.route(),this.camera.update(this,!0)}next(){this.level>=6?this.home():(this.play(this.level+1,!1),this.growth=1.5,this.intro=0,this.p.S=this.me.S=w3[this.level-1],this.camera.update(this,!0))}checkpoint(){if(this.mode===`play`){let e=[];for(let t of this.actors)e.push(t.el.x,t.el.z,t.el.yaw);this.save.checkpoint={level:this.level,index:this.index,x:this.p.x,z:this.p.z,yaw:this.p.yaw,positions:e,bonus:this.bonus,assists:this.assists,elapsed:this.elapsed}}this.save.road=this.trails.encode(),this.changed?.()}jump(e,t=!1){h3(this.save),this.play(this.level,!1);let n=t?this.script.big:this.script.cues.findIndex(t=>t.step===Math.max(0,Math.min(2,e-1)));this.index=Math.max(0,n),this.intro=0;let r=this.cue.at;if(this.place(0,r[0],r[1]+this.cue.r*.9,Math.PI),this.index>0&&this.level!==3){for(let e=1;e<8;e++)this.actors[e].on&&(this.level===4&&this.index<=4&&e>=6||this.place(e,r[0]+(e%2?1:-1)*(2.8+e%3),r[1]+3+e*1.35,Math.PI));this.level===2&&(this.place(3,-78,66,2),this.place(2,-72,74,-2)),this.level===5&&(this.place(4,49,-106.4,Math.PI),this.place(6,55,-106.4,Math.PI),this.place(5,44,-106.4,Math.PI),this.place(1,60,-106.4,Math.PI))}this.herd.prepare(),this.enter(),this.script.frame?.(this),this.route(),this.herd.update(this.frame,!0),this.camera.update(this,!0),t&&(this.begin(!1),this.level!==3&&(this.script.act?.(this,1),this.advance()))}aim(e,t,n=0){let r=this.target;r.x=e,r.z=t,r.y=ny(e,t)+n}enter(){let e=this.cue,t=this.guide;this.acting=this.helping=this.aidWalk=this.returning=this.tapMove=this.follow=this.replay=!1,this.view=1.3,this.face=null,this.action=this.age=this.idle=this.away=this.moved=0,this.best=this.prev=1/0,this.button=null,t.target=this.target,t.step=e.step,t.steps[e.step]=this.target.icon=e.icon,this.target.r=e.r,this.aim(e.at[0],e.at[1]);let n=0,r=0;for(let t=0;t<this.script.cues.length;t++)this.script.cues[t].step===e.step&&(n++,t<this.index&&r++);t.parts=n,t.part=r/n,this.script.enter?.(this),this.route()}learn(e){this.save.learned.includes(e)||this.save.learned.push(e)}begin(e){this.acting=!0,this.action=0,this.tapMove=!1,this.button=null,this.progress++,this.helping=!e,e&&this.cue.icon===`stand`&&this.index===1&&this.learn(`stand`),e&&this.cue.press&&!(this.level===1&&this.index<5)&&(this.level!==2||this.index!==4)&&this.learn(this.cue.icon),e||this.assists++,this.script.begin?.(this)}advance(){this.script.finish?.(this),this.emit(`joy`,this.p.x,this.p.y+2*this.p.S,this.p.z),this.sound?.(`ok`),this.progress++,this.index+1<this.script.cues.length||this.level===7?(this.index=(this.index+1)%this.script.cues.length,this.enter(),this.checkpoint()):(this.acting=!1,this.mode=`scene`,this.sceneTime=0,this.guide.target=null,this.guide.n=0,this.script.end?.(this,0))}win(){this.mode=`result`,this.stars=1+Number(this.assists===0)+Number(this.bonus>0);let e=this.save;e.leaves[this.level-1]=Math.max(this.stars,e.leaves[this.level-1]),e.progress=Math.max(e.progress,this.level+1),e.checkpoint=null,this.level===2&&this.add(`bro`),this.level===3&&this.add(`aunt`),this.level===4&&(this.add(`friend`),this.add(`cousin`)),this.level===6&&this.add(`newborn`),this.sound?.(`win`),this.checkpoint()}route(){let e=this.guide,t=this.p,n=this.target;if(!e.target)return;let r=Z.pond[0],i=Z.pond[1],a=n.x-t.x,o=n.z-t.z,s=Math.hypot(a,o),c=b3(((r-t.x)*a+(i-t.z)*o)/(s*s||1)),l=Math.hypot(t.x+a*c-r,t.z+o*c-i)<11.8&&c>.01&&c<.99&&this.level<4,u=e.n=Math.min(64,Math.max(2,Math.ceil(s*1.1)+1)),d=a*(i-t.z)>o*(r-t.x)?1:-1;for(let n=0;n<u;n++){let r=n/(u-1),i=t.x+r*a,f=t.z+r*o;if(l&&n>0&&n<u-1){let e=Math.max(0,14-Math.abs((r-c)*s))*d;i+=o/s*e,f-=a/s*e}e.path[2*n]=i,e.path[2*n+1]=f}if(s>1)for(let n=0;n<sy.length;n++){let r=sy[n];if(!r.r)continue;let i=((r.x-t.x)*a+(r.z-t.z)*o)/s;if(i<0||i>s)continue;let c=((r.x-t.x)*o-(r.z-t.z)*a)/s,l=r.r+t.S*.8+.35;if(Math.abs(c)>=l)continue;let d=s/(u-1),f=Math.max(3*l,d*2);for(let t=Math.max(1,Math.floor((i-f)/d));t<u-1&&t*d<i+f;t++){let n=(l-Math.abs(c)+.3)*(c>0?-1:1)*b3(1-((t*d-i)/f)**2);e.path[2*t]+=o/s*n,e.path[2*t+1]-=a/s*n}}if(this.growth>0)e.n=0;else if(!this.acting){let e=this.extra();this.button=this.mainReady||e?this.btn:null,this.btn.icon=this.mainReady?this.cue.icon:e||this.cue.icon}}extra(){if(this.level===1||this.age<2||this.bonusTime>0||this.near||this.cue.icon===`stand`)return null;let e=this.p;if(iy(e.x,e.z,this.wells)>.01||Math.hypot(e.x+76,e.z-72)<3)return`mud`;for(let t=1;t<9;t++)if(this.actors[t].on&&C3(this.el(t),e)<2.5)return`family`;for(let t=0;t<this.beasts.length;t++){let n=this.beasts[t];if(n.kind===`egret`&&n.on&&C3(n,e)<3)return`walk`}return Math.sin(e.x*.86+e.z*.45)>.86?`sand`:null}playExtra(e){this.bonus++,this.bonusTime=1.4,this.bonusType=e;let t=this.p;if(e===`walk`)for(let e of this.beasts)e.kind===`egret`&&C3(t,e)<3&&(e.act=`fly`);this.emit(e===`mud`?`mud`:e===`sand`?`sand`:`joy`,t.x,t.y+t.S*2,t.z,1,0,2,0),this.sound?.(e===`mud`?`splash`:e===`sand`?`sand`:`trumpet`)}controls(e){let t=this.p,n=this.cue,r=this.target,i=this.distance,a=e.stick,o=Math.min(1,Math.hypot(a.x,a.y)),s=o>.02,c=e.tapped&&Math.hypot(e.x-r.x,e.z-r.z)<r.r+2.8;this.idle+=$,e.touched&&(this.returning=this.aidWalk=this.tapMove=!1,this.away=0),i<this.best-.22&&(this.best<1/0&&this.progress++,this.idle=0,this.best=i,this.away=0),i>this.prev+5e-4?this.away+=$:i<this.prev-5e-4&&(this.away=0),this.prev=i,this.near&&n.press&&this.best>r.r+.001&&(this.idle=0,this.best=i);let l=this.save.learned.includes(this.op),u=this.save.settings.assist!==!1,d=this.idle>=22,f=u&&l&&this.idle>=10&&(this.level!==1||n.icon!==`twig`);if(n.icon===`stand`){(o>=.24&&!this.standHeld||c||this.auto||d||f)&&(this.standHeld=o>=.24,this.begin(!this.auto&&!d&&!f));return}if(this.near){this.tapMove=!1;let o=this.face??r;if((this.face||i>.1)&&f6(t,Math.atan2(o.x-t.x,o.z-t.z)),!n.press){this.begin(!this.aidWalk&&!this.auto);return}if(e.pressed||c){this.begin(!0);return}if(this.auto||d||f){this.begin(!1);return}if(!s||a.y<-.25)return}e.pressed&&this.button&&!this.mainReady&&this.playExtra(this.button.icon),e.tapped&&(this.tapMove=!0,this.follow=c,this.tx=e.x,this.tz=e.z),s&&(this.tapMove=!1),u&&this.away>=6&&this.save.learned.includes(`walk`)&&(this.returning=!0),(d||u&&l&&this.idle>=6&&!s||this.returning)&&(this.aidWalk=!0),s&&!this.returning&&!d&&(this.aidWalk=!1);let p=this.level===2&&(this.index===1||this.index===3),m=p&&!s&&this.age>2&&this.save.learned.includes(`walk`);this.helping=this.aidWalk||this.auto;let h=0,g=0,_=o,v=this.guide.path[2]-t.x,y=this.guide.path[3]-t.z,b=Math.hypot(v,y)||1;if(this.helping||this.tapMove||m){if(this.tapMove&&!this.follow&&!this.helping){let e=this.tx-t.x,n=this.tz-t.z,r=Math.hypot(e,n);if(r<.12){this.tapMove=!1;return}h=e/r,g=n/r}else h=v/b,g=y/b;_=this.aidWalk?.68:1}else if(s){let e=Math.sin(this.camera.yaw),n=Math.cos(this.camera.yaw);h=(-a.x*n-a.y*e)/o,g=(a.x*e-a.y*n)/o,u&&((h*v+g*y)/b>.78||(h*(r.x-t.x)+g*(r.z-t.z))/(i||1)>.94)&&(h=v/b,g=y/b)}else return;let x=(h*v+g*y)/b;if(this.near&&x>0)return;let S=iy(t.x,t.z,this.wells),C=(t.S<.5?1.9:3)*_;this.level===1&&(C*=this.index===2?.285:.355),this.level===3&&(C*=.62),S>.1&&(C*=.56),p&&(C=Math.min(C,1.52)),this.level===5&&this.index===2&&(C=Math.min(1.15,C)),this.level===4&&this.index===0&&(C=Math.min(1.65,C));let w=t.x,T=t.z;this.away>3&&x<0&&u&&!this.aidWalk?(f6(t,Math.atan2(v,y)),this.away+=$):(p6(t,t.x+h*3,t.z+g*3,C),function(e,t){for(let n of sy)if(n.r>0){let r=e.x-n.x,i=e.z-n.z,a=n.r+t,o=r*r+i*i;if(o<a*a&&o>1e-6){let t=a/Math.sqrt(o);e.x=n.x+r*t,e.z=n.z+i*t}}}(t,t.S*.72),t.x=Math.max(-239,Math.min(239,t.x)),t.z=Math.max(-239,Math.min(239,t.z)),iy(t.x,t.z)>Math.max(S,2.4*t.S)&&(t.x=w,t.z=T),x>.48&&!this.helping&&!m&&(this.moved+=Math.hypot(t.x-w,t.z-T),this.moved>.45&&(this.save.learned.includes(`walk`)||(this.progress++,this.best=i,this.idle=0),this.learn(`walk`),this.replay=!1)))}tick(e,t=vb){if(this.fx.length=0,this.dirty=null,this.pause||this.mode===`result`)t.consume();else for(this.accum+=Math.min(.25,Math.max(0,e));this.accum>=$-1e-9;){if(this.accum-=$,this.time+=$,this.frame++,this.herd.prepare(),Math.hypot(t.stick.x,t.stick.y)<.02&&(this.standHeld=!1),(t.touched||t.stick.x||t.stick.y)&&(this.growth>0&&(this.p.S=this.me.S=w3[this.level],this.camera.yaw=this.p.yaw),this.intro=this.growth=0),this.mode===`play`){if(this.elapsed+=$,this.age+=$,this.intro=Math.max(0,this.intro-$),this.script.frame?.(this),this.growth>0){this.growth=Math.max(0,this.growth-$),this.growth||(this.camera.yaw=this.p.yaw);let e=b3(1-this.growth/1.5);this.p.S=this.me.S=w3[this.level-1]+(w3[this.level]-w3[this.level-1])*e*e*(3-2*e),this.p.x+=Math.sin(this.p.yaw)*$,this.p.z+=Math.cos(this.p.yaw)*$}else this.acting||this.controls(t);if(this.acting){this.action+=$;let e=b3(this.action/this.cue.duration),t=this.face??this.target;this.cue.press&&(this.face||this.distance>.2)&&f6(this.p,Math.atan2(t.x-this.p.x,t.z-this.p.z)),this.script.act?.(this,e),e>=1&&this.advance()}else this.bonusTime>0&&(this.bonusTime-=$,this.bonusType===`mud`&&(this.p.roll=.35*Math.sin(this.bonusTime*5)),this.p.trunk.act===`idle`&&(this.p.trunk.act=this.bonusType===`sand`?`back`:`up`))}else this.mode===`scene`&&(this.sceneTime+=$,this.script.end?.(this,this.sceneTime),this.sceneTime>=this.script.ending||this.sceneTime>3.5&&(t.pressed||t.tapped))&&this.win();for(let e=0;e<this.beasts.length;e++){let t=this.beasts[e];t.t+=$,t.act===`fly`&&(t.yaw=Math.atan2(3,-2),t.x+=$*3,t.z-=$*2,t.y=Math.max(ny(t.x,t.z),t.y+$*1.6),t.y>25&&(t.on=!1))}this.herd.update(this.frame);for(let e=0;e<this.props.length;e++){let t=this.props[e];t.held>=0&&(this.el(t.held).tip(this.tmp),t.x=this.tmp[0],t.y=this.tmp[1],t.z=this.tmp[2])}if(this.route(),this.camera.update(this),t.consume(),this.mode===`result`)break}}},bb=class{off=!1;raf=0;tick=1e3/60;drawn=-1e9;due=0;target=1e3/60;go(e){let t=e-this.raf;if(this.raf=e,this.off)return!0;if(t>0&&t<60){let e=Math.max(1,t);this.tick+=(e-this.tick)*(e<this.tick?.3:.004)}let n=this.target,r=Math.max(1,Math.round(n/this.tick))*this.tick;return r>n*.97&&r<n*1.12?e-this.drawn<r-this.tick*.5?!1:(this.drawn=e,this.due=e+n,!0):e<this.due-this.tick*.5?!1:(this.due=Math.max(this.due+n,e-n*.5),this.drawn=e,!0)}reset(){this.raf=this.due=0,this.drawn=-1e9}},xb=[[0,4,7,14],[5,9,12,16],[-3,0,4,7],[-5,0,2,7],[-2,2,5,9],[0,5,7,12]],Sb=e=>196*2**(e/12),Cb=class{g;c;noise;music;effects;muted=!1;next=0;note=0;birds=0;wind=0;ping=0;last=new Map;constructor(e){this.g=e,e.sound=(e,t)=>this.play(e,t)}start(){if(!this.muted){if(!this.c){if(!window.AudioContext)return;let e=this.c=new AudioContext;this.effects=e.createGain(),this.music=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,this.effects.connect(t),this.music.connect(t),t.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.sync(!1)}this.c.state===`suspended`&&this.c.resume().catch(()=>{})}}sync(e){this.muted=e;let t=this.c;if(!t)return;let n=this.g.save.settings;this.effects.gain.setTargetAtTime(n.sound,t.currentTime,.03),this.music.gain.setTargetAtTime(n.music,t.currentTime,.03),e?t.suspend().catch(()=>{}):t.resume().catch(()=>{})}env(e,t,n,r,i=!1,a=0){let o=this.c.createGain();return o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+r),a&&o.gain.linearRampToValueAtTime(n*.7,e+Math.max(r+.01,t*a)),o.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(i?this.music:this.effects),o}air(e,t,n,r,i=.75,a=0){let o=this.c,s=o.currentTime+a,c=o.createBufferSource(),l=o.createBiquadFilter();c.buffer=this.noise,c.loop=!0,l.type=`bandpass`,l.Q.value=i,l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(t,s+n),c.connect(l).connect(this.env(s,n,r,Math.min(.09,n*.18),!1,n>1?.55:0)),c.start(s,Math.random()),c.stop(s+n)}tone(e,t,n,r,i=.009,a=0,o=!1,s=`sine`){let c=this.c,l=c.currentTime+a,u=c.createOscillator();u.type=s,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(t,l+n),u.connect(this.env(l,n,r,i,o)),u.start(l),u.stop(l+n)}voice(e,t,n,r=!1){let i=this.c,a=i.currentTime,o=i.createOscillator(),s=new Float32Array(17),c=new Float32Array(17);for(let t=1;t<17;t++)c[t]=.06+Math.exp(-(((t*e-148)/65)**2))+.42*Math.exp(-(((t*e-258)/51)**2));o.setPeriodicWave(i.createPeriodicWave(s,c));let l=i.createGain();for(let n=0;n<=40;n++){let r=n/40;o.frequency.linearRampToValueAtTime(e*(.92+.15*Math.sin(4*r)+.04*Math.random()),a+r*t),l.gain.linearRampToValueAtTime(.55+Math.random()*.39+.12*Math.sin(n*2.4),a+r*t)}o.connect(l).connect(this.env(a,t,n,t*.27)),o.start(a),o.stop(a+t),this.air(r?630:235,90,t,n*(r?1.2:.48))}bugle(e,t=1.15){let n=this.c,r=n.currentTime,i=330+Math.random()*70,a=n.createGain(),o=n.createGain(),s=this.env(r,t,e,.07,!1,.72),c=n.createBiquadFilter(),l=n.createBiquadFilter();c.type=`bandpass`,c.frequency.setValueAtTime(700,r),c.frequency.linearRampToValueAtTime(1500,r+t*.3),c.frequency.linearRampToValueAtTime(620,r+t),c.Q.value=.8,l.type=`peaking`,l.frequency.value=2500,l.gain.value=9,l.Q.value=1.1;for(let e of[1,1.013,.503]){let o=n.createOscillator();o.type=`sawtooth`,o.frequency.setValueAtTime(i*.72*e,r),o.frequency.exponentialRampToValueAtTime(i*1.55*e,r+t*.2);for(let n=1;n<=12;n++)o.frequency.linearRampToValueAtTime(i*e*(1.55-.1*n/12+.05*Math.random()),r+t*(.2+.5*n/12));o.frequency.exponentialRampToValueAtTime(i*.62*e,r+t),o.connect(a),o.start(r),o.stop(r+t)}let u=n.createOscillator(),d=n.createGain();u.type=`triangle`,u.frequency.setValueAtTime(58,r),u.frequency.linearRampToValueAtTime(94,r+t),o.gain.value=.55,d.gain.value=.42,u.connect(d).connect(o.gain),u.start(r),u.stop(r+t),a.gain.value=.5,a.connect(o).connect(c).connect(l).connect(s),this.air(1500,700,t*.9,e*.35,1.2)}play(e,t=1){let n=this.c;if(!n||this.muted||t<.015)return;let r=n.currentTime;if(!(r-(this.last.get(e)??-10)<(e===`foot`?.085:.12)))switch(this.last.set(e,r),e){case`rumble`:case`call`:this.voice(20+Math.random()*9,2.9,.41*t),e===`call`&&this.tone(91,72,3,.17,.54);break;case`roar`:case`lion`:this.voice(e===`lion`?34:29,2.1,.54*t,!0),this.air(840,120,1.7,.38);break;case`trumpet`:this.bugle(.36+.1*Math.min(1,t),1+Math.random()*.4);break;case`sneeze`:this.air(440,2100,.32,.34),this.air(3100,320,.48,.52,.8,.2),this.tone(520,190,.42,.15,.018,.2);break;case`foot`:this.tone(124-40*t,48,.34,t*.36),this.air(380,82,.23,.3*t),this.air(1500,420,.13,.22*t,.6);break;case`suck`:this.air(300,1800,1.18,.5,2.4),this.tone(270,710,.55,.07,.16,.52);break;case`spray`:this.air(3100,810,1.6,.24),this.air(690,260,1.3,.2,1,.2);break;case`mud`:case`splash`:case`water`:this.air(890,180,.62,.6*t),this.air(3400,1500,.32,.3*t);break;case`sand`:this.air(5100,760,.91,.42);break;case`snap`:this.air(2500,190,.19,1.1),this.tone(400,90,.15,.3);break;case`fall`:this.play(`snap`),this.air(530,56,2,.73,1,.36),this.tone(115,38,1.5,.35,.04,1.05);break;case`thunder`:this.air(124,46,5,1.1),this.air(220,60,3,.65,1.3,.46);break;case`ok`:case`win`:for(let t=0;t<(e===`win`?4:2);t++)this.tone(Sb([7,14,16,19][t]),Sb([7,14,16,19][t]),.72,.1,.008,t*.13)}}update(){let e=this.c,t=this.g;if(!e||this.muted)return;let n=e.currentTime,r=t.level===6&&t.mode===`scene`;if(n>this.wind&&(this.wind=n+.56,t.mood.rain&&this.air(3400,1850,2.2,.16*t.mood.rain),iy(t.p.x,t.p.z,t.wells)>.05&&this.air(640,420,1.7,.09),t.p.speed>.2&&ry(t.p.x,t.p.z)>.18&&this.air(2700,1050,.76,.055)),n>this.birds){this.birds=n+3+Math.random()*5;for(let e=0;e<4;e++)this.tone(4300,4200,.14,.013,.035,e*.14);t.level!==3&&(this.tone(1650,2360,.25,.039,.06),this.tone(2380,1480,.34,.027,.04,.21))}if(n>this.ping&&t.mode===`play`&&!t.near&&t.distance<6&&(this.ping=n+.42+t.distance*.23,this.tone(790,785,.28,.023)),n<this.next)return;this.next=n+(r?.58:1.7+Math.random()*.55);let i=xb[(t.level-1+Math.floor(this.note/4))%6];if(this.note%4==0||r&&this.note%2==0)for(let e of i)this.tone(Sb(e-12),Sb(e-12)*1.005,r?3.3:9,.061,1.35,0,!0,`triangle`);let a=Sb(i[(this.note*3+t.level)%4]+(r?12:0));this.tone(a,a,1.4,.12,.006,0,!0),this.tone(a*3.96,a*3.96,.21,.031,.004,0,!0),this.note++}},wb;{let e=wb||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var Tb=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},Eb=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,e8=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?Eb(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new Tb(`"${e}" plugin is not implemented on ${c}`,wb.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new Tb(`"${e}.${t}()" is not implemented on ${c}`,wb.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=Tb,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},t8=(e=>e.Capacitor=e8(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),n8=t8.registerPlugin,r8=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new t8.Exception(e,wb.Unimplemented)}unavailable(e=`not available`){return new t8.Exception(e,wb.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},i8=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),a8=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),o8=class extends r8{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=a8(n).trim(),r=a8(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=i8(e.key),n=i8(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};n8(`CapacitorCookies`,{web:()=>new o8});var s8=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),c8=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},l8=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,u8=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=c8(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},d8=class extends r8{async request(e){let t=u8(e,e.webFetchExtra),n=l8(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await s8(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};n8(`CapacitorHttp`,{web:()=>new d8});var f8;{let e=f8||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var p8;{let e=p8||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var m8=class extends r8{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};n8(`SystemBars`,{web:()=>new m8});var h8=`modulepreload`,g8={},_8={},v8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},y8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return v8(g8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?_8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:h8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete _8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(_8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},b8=n8(`App`,{web:()=>((e,t,n)=>y8(e,t,n).then(e=>e?.()))(()=>import(`./web-B-WQitmN.js`).then(e=>()=>new e.AppWeb),[],import.meta.url)}),x8=window.top!==window;function S8(){x8&&parent.postMessage({type:`portal-home`},location.origin)}async function C8(){if(window.top===window){try{document.fullscreenElement||await document.documentElement.requestFullscreen?.()}catch{}try{await screen.orientation.lock(`landscape`)}catch{}}}var w8=class{g;input;sync;portal=!1;hidden=document.hidden;native=!1;get blocked(){return this.portal||this.hidden||this.native}constructor(e,t,n,r){this.g=e,this.input=t,this.sync=n,addEventListener(`message`,e=>{x8&&e.origin===location.origin&&e.source===parent&&e.data?.type===`portal-pause`&&typeof e.data.paused==`boolean`&&(this.portal=e.data.paused,this.change())}),document.addEventListener(`visibilitychange`,()=>{this.hidden=document.hidden,this.change()}),addEventListener(`pagehide`,()=>{this.hidden=!0,this.change()}),addEventListener(`pageshow`,()=>{this.hidden=document.hidden,this.change()}),t8.isNativePlatform()&&(b8.addListener(`appStateChange`,e=>{this.native=!e.isActive,this.change()}),b8.addListener(`backButton`,()=>{this.blocked||(e.mode===`home`&&!e.pause?b8.minimizeApp():r())}))}change(){this.input.reset(),this.blocked&&this.g.checkpoint(),this.sync()}},T8=`M8 36Q6 14 22 15Q29 6 39 15Q44 19 41 29Q38 39 44 36Q43 43 37 40Q34 38 35 25M22 16Q16 18 23 30Q33 31 32 17M34 20h.5M9 29L8 40H14L16 32L25 33L26 40H31V30M8 22Q3 26 5 34`,E8=`M6 36Q10 32 15 36T24 36T33 36T42 36M9 42Q13 39 17 42T26 42T35 42`,ex={play:`M16 8Q13 7 13 12V37Q13 41 17 39L39 26Q42 24 39 22Z`,pause:`M15 10V38H19V10ZM29 10V38H33V10Z`,home:`M5 23L24 6L43 23M10 20V41H20V29H28V41H38V20`,exit:`M29 9H11V39H29M20 24H42M34 15L43 24L34 33`,retry:`M12 17A16 16 0 1 1 10 31M12 6V18H24`,help:`M14 16C12 4 36 3 34 17C33 24 24 22 24 31M24 39v1`,swap:`M7 16H40L32 8M40 32H7L15 40`,sound:`M6 19H14L24 10V38L14 29H6ZM30 18Q36 24 30 30M35 12Q47 24 35 36`,music:`M18 35V13L38 8V30M18 35a6 5 0 1 1-1-3M38 30a6 5 0 1 1-1-3M18 19L38 14`,settings:`M7 14H20M30 14H41M7 34H13M23 34H41M30 14a5 5 0 1 1-10 0a5 5 0 1 1 10 0M23 34a5 5 0 1 1-10 0a5 5 0 1 1 10 0`,next:`M8 24H40M25 9L40 24L25 39`,yes:`M7 25L19 36L41 11`,no:`M10 10L38 38M10 38L38 10`,hand:`M15 28V8C15 3 22 3 22 8V22Q25 18 29 22Q34 20 36 25Q42 24 41 32L38 42H19L7 29Q6 24 12 26Z`,arrow:`M8 30L24 10L40 30L24 23Z`,leaf:`M7 40Q14 26 32 17M11 34Q4 11 41 6Q39 39 11 34M20 25L19 18M23 23L31 24`,stand:`M8 39Q10 29 14 29H33Q39 29 40 39M24 24V6M15 15L24 6L33 15M14 34V41M34 34V41`,walk:`M16 17a7 10 0 1 1-.1 0M33 5a6 9 0 1 1-.1 0M11 13v-1M16 11v-1M21 13v-1M29 27L33 33L37 27`,mom:T8,twig:`M6 39Q25 30 41 10M25 26L24 10M17 31L10 23M33 19L43 20M24 15Q14 12 15 5Q24 6 24 15`,tail:`M7 7Q29 2 28 21L27 39M18 13Q14 27 31 27Q43 26 40 15M13 22L10 33L17 29ZM18 39V33`,suck:`M9 6Q8 27 16 29Q26 33 29 24V10M22 16L29 8L36 16`+E8,spray:`M7 35Q21 37 20 22Q19 10 27 13L29 18Q26 18 26 23Q26 41 8 42M32 12L38 7M34 16L43 15M33 21L40 25`,mud:`M6 30Q10 16 20 22Q27 13 36 22L42 30M13 13L10 9M24 11V6M35 13L39 9`+E8,ring:`M18 8A17 17 0 1 0 30 8M24 5V25M16 17L24 25L32 17M20 33Q24 29 28 33`,sand:`M6 38Q16 24 27 34L42 38ZM10 29Q18 8 35 11M28 5L37 11L30 18M19 23h1M27 26h1M38 21h1M34 29h1`,lion:`M11 17Q3 7 16 9Q24 5 32 9Q45 7 37 17L40 26L32 39L24 43L16 39L8 26ZM16 21L19 23M32 21L29 23M20 28H28L24 32Z`,charge:`M6 34Q20 39 18 22Q16 11 27 11L29 18Q24 18 25 26Q26 43 6 41M34 11L39 7M35 17H44M34 23L40 28`,listen:`M9 6Q5 30 18 29Q24 29 23 23M5 39H43M29 12Q35 18 29 25M35 6Q47 18 35 31`,family:T8+`M7 11Q11 3 15 10Q22 4 22 10`,dig:`M6 33L15 34Q23 48 33 34L42 33M12 6Q9 28 24 27Q32 25 27 17M34 23L40 18M33 29L42 28`,drink:`M24 5Q6 26 24 30Q42 26 24 5ZM19 21Q19 25 23 25`+E8,wade:`M10 29V15Q20 7 30 16Q34 22 34 28Q41 28 40 10M18 24V30M25 19h1`+E8,lift:`M6 25Q8 42 27 40Q40 38 42 21M24 31V7M15 16L24 7L33 16`,push:`M5 24H32M22 13L33 24L22 35M40 7V41M10 15L6 11M10 33L6 37`,shore:`M6 39Q28 39 40 13M7 28L29 9M17 9H29V21`,snag:`M7 41L19 36L21 23L10 13L20 17L22 5L28 10L26 26L38 15L35 24L26 32L29 38L40 42`,tree:`M8 41Q23 41 21 26L14 19M39 41Q24 41 27 25L34 19M12 24Q2 22 7 15Q6 11 16 11Q22 1 33 11Q43 9 43 19Q42 24 31 24L23 22Z`,baby:`M14 15Q24 6 34 15Q47 9 43 27Q39 35 32 28Q35 43 24 41Q19 41 21 33Q27 35 25 29Q19 34 15 28Q2 34 5 16Q7 11 14 15ZM18 22h1M29 22h1`,rain:`M7 24Q1 13 14 13Q23 0 31 13Q44 9 43 24ZM14 30L10 39M25 30L21 42M36 30L32 39`};function tx(e){return`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="`+ex[e]+`"/></svg>`}function nx(e,t,n,r=``){return`<button type="button" class="`+r+`" id="`+e+`" aria-label="`+n+`">`+tx(t)+`</button>`}var rx=e=>document.getElementById(e);function ix(e,t){e.style.transform!==t&&(e.style.transform=t)}function ax(e,t){let n=``+t;e.style.opacity!==n&&(e.style.opacity=n)}function ox(e,t){e.hidden===t&&(e.hidden=!t)}function sx(e,t){e.dataset.glyph!==t&&(e.dataset.glyph=t,e.innerHTML=tx(t))}var cx=(e,t)=>`translate3d(`+Math.round(e)+`px,`+Math.round(t)+`px,0)`,lx=class{g;input;project;sync;prepare;panel=``;pending=``;point={x:0,y:0};lastSteps=``;down=new Map;ui=rx(`ui`);distance=-1;lastButton=``;anchorX=0;anchorY=0;arrow=0;blocked=!1;constructor(e,t,n,r,i){this.g=e,this.input=t,this.project=n,this.sync=r,this.prepare=i;let a=x8?nx(`portal`,`home`,`主頁`):``;this.ui.innerHTML=`<section id="home">`+nx(`play`,`play`,`玩`,`hero`)+nx(`settings`,`settings`,`設定`)+a+`</section><section id="game"><div id="steps"></div><div id="title"></div><div id="stick"><i></i></div><button id="marker" aria-label="目標"><b></b><span></span><i>`+tx(`arrow`)+`</i></button>`+nx(`action`,`twig`,`動作`,`hero`)+`<div id="hand">`+tx(`hand`)+`</div></section>`+nx(`pause`,`pause`,`暫停`)+`<section id="menu" class="shade"><div id="tools">`+nx(`back`,x8?`exit`:`home`,`回開頭`)+nx(`restart`,`retry`,`重來`)+nx(`demo`,`help`,`示範`)+nx(`volume`,`sound`,`音量`)+nx(`swap`,`swap`,`左右互換`)+nx(`assist`,`hand`,`自動幫忙`)+(x8?nx(`leave`,`home`,`主頁`):``)+`</div>`+nx(`resume`,`play`,`繼續`,`hero`)+`</section><section id="volumePage" class="shade"><div class="vol">`+nx(`sound`,`sound`,`音效`)+nx(`music`,`music`,`音樂`)+`</div>`+nx(`close`,`yes`,`確定`)+`</section><section id="confirm" class="shade"><strong></strong>`+nx(`cancel`,`no`,`取消`)+nx(`accept`,`yes`,`確定`)+`</section><section id="result"><div id="leaves"></div>`+nx(`next`,`next`,`下一關`,`hero`)+`</section>`,this.ui.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`button`);t&&!this.blocked&&(e.preventDefault(),t.setPointerCapture(e.pointerId),this.down.set(e.pointerId,t.id),this.input.touched=!0,t.id===`action`&&this.input.press())}),this.ui.addEventListener(`pointercancel`,e=>this.down.delete(e.pointerId)),this.ui.addEventListener(`pointerup`,n=>{let r=this.down.get(n.pointerId);if(this.down.delete(n.pointerId),r&&!this.blocked&&r!==`action`){if(r===`marker`){let n=e.guide.target;n&&t.tap(n.x,n.z)}else this.command(r)}}),this.refresh()}clear(){this.down.clear(),this.input.reset()}back(){this.blocked||(this.panel===`confirm`||this.panel===`volume`?this.command(`cancel`):this.g.pause?this.command(`resume`):this.g.mode===`result`?this.command(`next`):this.g.mode!==`home`&&this.command(`pause`))}command(e){let t=this.g,n=t.save.settings;switch(this.clear(),e){case`play`:if(C8(),rx(`play`).classList.contains(`loading`))return;rx(`play`).classList.add(`loading`),this.prepare().catch(console.warn).finally(()=>{rx(`play`).classList.remove(`loading`),!this.blocked&&t.mode===`home`&&!t.pause&&(t.play(),this.refresh(),this.sync())});return;case`next`:t.next();break;case`settings`:case`pause`:t.pause=!0,this.panel=`menu`,t.checkpoint();break;case`demo`:t.replay=!0,t.idle=0,t.pause=!1;break;case`resume`:t.pause=!1;break;case`swap`:n.leftHand=!n.leftHand,t.changed?.();break;case`assist`:n.assist=!n.assist,t.changed?.();break;case`volume`:this.panel=`volume`;break;case`sound`:case`music`:n[e]=n[e]>=.99?0:Math.min(1,n[e]+.25),t.changed?.();break;case`close`:case`cancel`:this.panel===`confirm`&&this.pending===`portal`?t.pause=!1:this.panel=`menu`;break;case`back`:case`restart`:case`leave`:case`portal`:this.pending=e,this.panel=`confirm`,t.pause=!0,sx(rx(`confirm`).querySelector(`strong`),e===`restart`?`retry`:e===`back`&&x8?`exit`:`home`);break;case`accept`:this.pending===`back`?t.home():this.pending===`restart`?(t.play(t.level,!1),t.checkpoint()):(t.checkpoint(),S8(),t.pause=!1)}this.refresh(),this.sync()}refresh(){let{g:e,input:t}=this,n=e.save.settings,r=e.mode===`home`,i=e.mode===`play`,a=!e.pause&&i&&e.growth<=0;e.pause||(this.panel=``),ox(rx(`game`),a),ox(rx(`home`),r&&!e.pause),ox(rx(`pause`),!e.pause&&(i||e.mode===`scene`)),ox(rx(`result`),e.mode===`result`&&!e.pause),ox(rx(`menu`),this.panel===`menu`),ox(rx(`confirm`),this.panel===`confirm`),ox(rx(`volumePage`),this.panel===`volume`);for(let e of[`back`,`restart`,`demo`])ox(rx(e),!r&&(e!==`demo`||i));for(let e of[`sound`,`music`]){let t=rx(e);t.dataset.value=Math.round(n[e]*100)+`%`,t.classList.toggle(`off`,!n[e])}rx(`assist`).classList.toggle(`off`,!n.assist),rx(`swap`).classList.toggle(`lit`,n.leftHand),t.swap=n.leftHand,this.ui.classList.toggle(`swap`,t.swap),t.enabled=i&&!e.pause&&!this.blocked,e.mode===`result`&&(rx(`leaves`).innerHTML=tx(`leaf`).repeat(e.stars),sx(rx(`next`),e.level===6?`home`:`next`)),rx(`title`).textContent=e.script.title,this.lastMode=e.mode+e.level+e.pause+(e.growth>0)}lastMode=``;update(){let{g:e,input:t}=this;if(this.lastMode!==e.mode+e.level+e.pause+(e.growth>0)&&this.refresh(),e.pause||e.mode!==`play`||e.growth>0)return;let n=e.guide.target;if(!n)return;let r=innerWidth,i=innerHeight,a=t.swap,o=e.guide,s=o.step+`/`+o.part+`/`+o.parts+`/`+o.steps.join(`,`);s!==this.lastSteps&&(this.lastSteps=s,rx(`steps`).innerHTML=o.steps.map((e,t)=>{let n=``;if(t===o.step&&o.parts>1)for(let e=0;e<o.parts;e++)n+=`<u class="`+(e<Math.round(o.part*o.parts)?`done`:``)+`"></u>`;return`<div class="`+(t===o.step?`now`:t<o.step?`past`:``)+`">`+tx(t<o.step?`yes`:e)+`<small>`+n+`</small></div>`}).join(``)),ax(rx(`title`),Math.round(10*Math.max(0,Math.min(1,(1.5-e.elapsed)*3)))/10);let c=rx(`stick`),l=t.id<0?a?r-91:91:t.cx,u=t.id<0?i-86:t.cy;ix(c,cx(l,u)),ix(c.firstElementChild,cx(t.stick.x*39,t.stick.y*39));let d=rx(`action`),f=e.button?.icon??``;f!==this.lastButton&&(ox(d,!!f),this.lastButton=f,f&&(sx(d,f),d.animate([{transform:`scale(.82)`},{transform:`scale(1.11)`},{transform:`scale(1)`}],{duration:250}))),f||ox(d,!1),d.classList.toggle(`extra`,!!f&&!e.mainReady);let p=this.point,m=this.project(n.x,n.y+.38*e.me.S,n.z,p),h=p.x,g=p.y-46,_=Math.atan2(n.x-e.p.x,n.z-e.p.z)-e.camera.yaw,v=-Math.sin(_),y=-Math.cos(_);m&&Number.isFinite(h+g)||(h=r/2+v*r,g=i/2+y*i);let b=h<57||h>r-54||g<40||g>i-47;this.arrow=Math.atan2(h-r/2,i/2-g),h=Math.max(61,Math.min(r-57,h)),g=Math.max(45,Math.min(i-55,g)),Math.abs(h-r/2)<111&&(g=Math.max(g,e.elapsed<1.5?128:107)),h>r-121&&(g=Math.max(g,115)),(h<174||h>r-174)&&(g=Math.min(g,i-180)),Math.abs(h-this.anchorX)>1.25&&(this.anchorX=h),Math.abs(g-this.anchorY)>1.25&&(this.anchorY=g);let x=rx(`marker`),S=x.querySelector(`i`);ix(x,cx(this.anchorX,this.anchorY)),sx(x.querySelector(`b`),n.icon),ox(S,b),b&&ix(S,`rotate(`+this.arrow+`rad)`);let C=Math.ceil(e.distance);C!==this.distance&&(x.querySelector(`span`).textContent=C+` m`,this.distance=C),ox(x,!e.acting),x.classList.toggle(`jump`,e.idle>=3||e.away>=3),x.classList.toggle(`near`,e.near);let w=rx(`hand`),T=e.mainReady;if(ox(w,e.hint),e.hint){let t=e.time%1.45/1.45,n=T?0:Math.min(1,t*2)*39;ix(w,cx(T?a?85:r-85:l+v*n,T?i-84:u+y*n)+` scale(`+(T?.92+.11*Math.cos(t*6.28):1)+`)`),ax(w,Math.min(1,(1-t)*4)),w.classList.toggle(`helping`,e.helping)}}},ux=document.querySelector(`#c`),dx=document.getElementById(`boot`),fx=dx.querySelector(`progress`),px={ready:!1};Object.assign(window,{__game:px}),async function(){let e=new f3(ux);await e.load(e=>{fx.value=e*.9});let t=function(e){try{let e=JSON.parse(localStorage.getItem(`elephant-herd-save`)||`null`);if(!e)return p3();if(e.version!==1||!Number.isSafeInteger(e.stamp)||!Number.isInteger(e.progress)||e.progress<1||e.progress>7||!Array.isArray(e.leaves)||e.leaves.length!==6||!Array.isArray(e.family)||!Array.isArray(e.learned)||!Array.isArray(e.wells)||!e.settings||typeof e.road!=`string`)throw Error(`unsupported save`);return e}catch{let e=p3();return h3(e),e}}(),n=new yb(e.skels,t),r=new bb,i=new _3,a=new Cb(n);n.changed=()=>{(function(e,t){if(m3.has(e))return!1;try{let t=localStorage;if((JSON.parse(t.getItem(`elephant-herd-save`)||`null`)?.stamp??0)!==e.stamp)return h3(e),!1;let n=Math.max(Date.now(),e.stamp+1);return t.setItem(`elephant-herd-save`,JSON.stringify({...e,stamp:n})),e.stamp=n,!0}catch{return!1}})(t)},(t.road||t.wells.length)&&(n.dirty=[-256,-256,256,256]),await e.homeSky(n.mood.sky),e.update(n,0),await e.warm(),e.render();let o=0,s=0,c=n.mode,l=n.level,u=new URLSearchParams(location.search);e.uncap=r.off=u.get(`uncap`)===`1`;let d=u.get(`cpu`)===`1`,f=0,p=0,m=0,h=0,g=0;function _(){e.timer.reset(),e.scaling.reset(),o=0,r.reset(),v.clear(),v.blocked=b.blocked,i.enabled=!b.blocked&&!n.pause&&n.mode===`play`,a.sync(n.pause||b.blocked)}let v=new lx(n,i,e.project.bind(e),_,()=>e.loadHi()),y=()=>v.back(),b=new w8(n,i,_,y);_(),i.bind(ux,e.ray.bind(e),y),addEventListener(`pointerdown`,()=>a.start(),!0),addEventListener(`keydown`,()=>a.start(),!0),addEventListener(`resize`,()=>{i.reset(),e.resize(),e.render()});let x=()=>{h3(t),e.loadHi(),i.reset(),n.pause=!1,e.cut()};function S(t){if(requestAnimationFrame(S),b.blocked||n.pause||!r.go(t))return;let u=o?Math.min(.12,(t-o)/1e3):1/60;o=t;let _=d?performance.now():0;n.tick(u,i),(n.level!==l||c!==n.mode)&&((l!==n.level||n.mode===`home`||n.mode===`play`)&&e.cut(),c=n.mode,l=n.level);let y=d?performance.now():0;e.update(n,u);let x=d?performance.now():0;e.render();let C=d?performance.now():0;v.update(),a.update(),d&&(p+=y-_,m+=x-y,h+=C-x,g+=performance.now()-C,f++),s++}Object.assign(px,{g:n,save:t,ready:!0,play(e){x(),n.play(e,!1),_()},step(e){x(),n.jump(e),_()},big(e){x(),n.play(e,!1),n.jump(3,!0),_()},tp(e,t,r=n.p.yaw){x(),n.p.place(e,t,r),n.intro=0,n.camera.update(n,!0)},auto(e){x(),n.auto=e,_()},stats(){return{...e.stats(),frames:s,uncap:r.off,cpuMs:function(){if(!f)return null;let e={frames:f,sim:p/f,update:m/f,render:h/f,ui:g/f,total:(p+m+h+g)/f};return f=p=m=h=g=0,e}(),level:n.level,step:n.guide.step+1,mode:n.mode}}}),fx.value=1,dx.hidden=!0,requestAnimationFrame(S)}().catch(e=>{console.error(`載入失敗`,e);let t=document.getElementById(`retry`);t.hidden=!1,t.addEventListener(`pointerdown`,e=>t.setPointerCapture(e.pointerId)),t.addEventListener(`pointerup`,()=>location.reload())});export{r8 as t};