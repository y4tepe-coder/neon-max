"use strict";var NeonGarten=(()=>{var na=Object.defineProperty;var Yh=Object.getOwnPropertyDescriptor;var Zh=Object.getOwnPropertyNames;var Jh=Object.prototype.hasOwnProperty;var $h=(i,e)=>{for(var t in e)na(i,t,{get:e[t],enumerable:!0})},Kh=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Zh(e))!Jh.call(i,r)&&r!==t&&na(i,r,{get:()=>e[r],enumerable:!(n=Yh(e,r))||n.enumerable});return i};var jh=i=>Kh(na({},"__esModule",{value:!0}),i);var i0={};$h(i0,{loadRoom:()=>ea,open:()=>qh,stage:()=>Qo,unloadRoom:()=>Ri});var Jl=0,Pa=1,$l=2;var Da=1,Kl=2,wn=3,mn=0,Ct=1,sn=2,Bn=0,li=1,La=2,Ua=3,Fa=4,jl=5,$n=100,Ql=101,ec=102,tc=103,nc=104,ic=200,rc=201,sc=202,oc=203,Es=204,As=205,ac=206,lc=207,cc=208,hc=209,uc=210,fc=211,dc=212,pc=213,mc=214,Xs=0,qs=1,Ys=2,ci=3,Zs=4,Js=5,$s=6,Ks=7,Na=0,gc=1,vc=2,zn=0,xc=1,_c=2,yc=3,Mc=4,bc=5,js=6,Sc=7;var Oa=300,Mi=301,bi=302,Qs=303,eo=304,Xr=306,hi=1e3,yn=1001,Cs=1002,wt=1003,wc=1004;var qr=1005;var gt=1006,to=1007;var on=1008,no=1008,Rt=1009,Ba=1010,za=1011,ar=1012,io=1013,Tn=1014,gn=1015,an=1016,ro=1017,so=1018,lr=1020,ka=35902,Va=35899,Ga=1021,Ha=1022,ln=1023,Ji=1026,cr=1027,hr=1028,oo=1029,Wa=1030,ao=1031;var lo=1033,Yr=33776,Zr=33777,Jr=33778,$r=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,vo=37808,xo=37809,_o=37810,yo=37811,Mo=37812,bo=37813,So=37814,wo=37815,To=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Io=37821,Po=36492,Do=36494,Lo=36495,Uo=36283,Fo=36284,No=36285,Oo=36286;var Dr=2300,Rs=2301,Ts=2302,wa=2400,Ta=2401,Ea=2402;var Tc=3200,Ec=3201;var Ac=0,Cc=1,vn="",Nt="srgb",ui="srgb-linear",Lr="linear",st="srgb";var ai=7680;var Aa=519,Rc=512,Ic=513,Pc=514,Xa=515,Dc=516,Lc=517,Uc=518,Fc=519,Ca=35044;var qa="300 es",pn=2e3,Ur=2001;var Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=1234567,Ir=Math.PI/180,$i=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Ya(i,e){return(i%e+e)%e}function Qh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function eu(i,e,t){return i!==e?(t-i)/(e-i):0}function Pr(i,e,t){return(1-t)*i+t*e}function tu(i,e,t,n){return Pr(i,e,1-Math.exp(-t*n))}function nu(i,e=1){return e-Math.abs(Ya(i,e*2)-e)}function iu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ru(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function su(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ou(i,e){return i+Math.random()*(e-i)}function au(i){return i*(.5-Math.random())}function lu(i){i!==void 0&&(Al=i);let e=Al+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cu(i){return i*Ir}function hu(i){return i*$i}function uu(i){return(i&i-1)===0&&i!==0}function fu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pu(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),h=o(t/2),l=s((e+n)/2),f=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),m=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*f,h*u,h*d,a*l);break;case"YZY":i.set(h*d,a*f,h*u,a*l);break;case"ZXZ":i.set(h*u,h*d,a*f,a*l);break;case"XZX":i.set(a*f,h*_,h*m,a*l);break;case"YXY":i.set(h*m,a*f,h*_,a*l);break;case"ZYZ":i.set(h*_,h*m,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ei={DEG2RAD:Ir,RAD2DEG:$i,generateUUID:ur,clamp:Ke,euclideanModulo:Ya,mapLinear:Qh,inverseLerp:eu,lerp:Pr,damp:tu,pingpong:nu,smoothstep:iu,smootherstep:ru,randInt:su,randFloat:ou,randFloatSpread:au,seededRandom:lu,degToRad:cu,radToDeg:hu,isPowerOfTwo:uu,ceilPowerOfTwo:fu,floorPowerOfTwo:du,setQuaternionFromProperEuler:pu,normalize:Ft,denormalize:Yi},Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let h=n[r+0],l=n[r+1],f=n[r+2],u=n[r+3],d=s[o+0],m=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=h,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(u!==g||h!==d||l!==m||f!==_){let p=1-a,c=h*d+l*m+f*_+u*g,y=c>=0?1:-1,x=1-c*c;if(x>Number.EPSILON){let A=Math.sqrt(x),E=Math.atan2(A,c*y);p=Math.sin(p*E)/A,a=Math.sin(a*E)/A}let v=a*y;if(h=h*p+d*v,l=l*p+m*v,f=f*p+_*v,u=u*p+g*v,p===1-a){let A=1/Math.sqrt(h*h+l*l+f*f+u*u);h*=A,l*=A,f*=A,u*=A}}e[t]=h,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],h=n[r+1],l=n[r+2],f=n[r+3],u=s[o],d=s[o+1],m=s[o+2],_=s[o+3];return e[t]=a*_+f*u+h*m-l*d,e[t+1]=h*_+f*d+l*u-a*m,e[t+2]=l*_+f*m+a*d-h*u,e[t+3]=f*_-a*u-h*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(n/2),f=a(r/2),u=a(s/2),d=h(n/2),m=h(r/2),_=h(s/2);switch(o){case"XYZ":this._x=d*f*u+l*m*_,this._y=l*m*u-d*f*_,this._z=l*f*_+d*m*u,this._w=l*f*u-d*m*_;break;case"YXZ":this._x=d*f*u+l*m*_,this._y=l*m*u-d*f*_,this._z=l*f*_-d*m*u,this._w=l*f*u+d*m*_;break;case"ZXY":this._x=d*f*u-l*m*_,this._y=l*m*u+d*f*_,this._z=l*f*_+d*m*u,this._w=l*f*u-d*m*_;break;case"ZYX":this._x=d*f*u-l*m*_,this._y=l*m*u+d*f*_,this._z=l*f*_-d*m*u,this._w=l*f*u+d*m*_;break;case"YZX":this._x=d*f*u+l*m*_,this._y=l*m*u+d*f*_,this._z=l*f*_-d*m*u,this._w=l*f*u-d*m*_;break;case"XZY":this._x=d*f*u-l*m*_,this._y=l*m*u-d*f*_,this._z=l*f*_+d*m*u,this._w=l*f*u+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],h=t[9],l=t[2],f=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-h)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(f-h)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(h+f)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(h+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,h=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+r*l-s*h,this._y=r*f+o*h+s*a-n*l,this._z=s*f+o*l+n*h-r*a,this._w=o*f-n*a-r*h-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(h),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*r-a*n),f=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+h*l+o*u-a*f,this.y=n+h*f+a*l-s*u,this.z=r+h*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=r*h-s*a,this.y=s*o-n*h,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new L,Cl=new Tt,Je=class i{constructor(e,t,n,r,s,o,a,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,h,l)}set(e,t,n,r,s,o,a,h,l){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=h,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],f=n[4],u=n[7],d=n[2],m=n[5],_=n[8],g=r[0],p=r[3],c=r[6],y=r[1],x=r[4],v=r[7],A=r[2],E=r[5],T=r[8];return s[0]=o*g+a*y+h*A,s[3]=o*p+a*x+h*E,s[6]=o*c+a*v+h*T,s[1]=l*g+f*y+u*A,s[4]=l*p+f*x+u*E,s[7]=l*c+f*v+u*T,s[2]=d*g+m*y+_*A,s[5]=d*p+m*x+_*E,s[8]=d*c+m*v+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*s*f+n*a*h+r*s*l-r*o*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],l=e[7],f=e[8],u=f*o-a*l,d=a*h-f*s,m=l*s-o*h,_=t*u+n*d+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=u*g,e[1]=(r*l-f*n)*g,e[2]=(a*n-r*o)*g,e[3]=d*g,e[4]=(f*t-r*h)*g,e[5]=(r*s-a*t)*g,e[6]=m*g,e[7]=(n*h-l*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let h=Math.cos(s),l=Math.sin(s);return this.set(n*h,n*l,-n*(h*o+l*a)+o+e,-r*l,r*h,-r*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ra=new Je;function Za(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nc(){let i=Fr("canvas");return i.style.display="block",i}var Rl={};function Ki(i){i in Rl||(Rl[i]=!0,console.warn(i))}function Oc(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Il=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mu(){let i={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===st&&(r.r=Un(r.r),r.g=Un(r.g),r.b=Un(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vn?Lr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ui]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var tt=mu();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,Is=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Fr("canvas")),Ui.width=e.width,Ui.height=e.height;let r=Ui.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Un(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gu=0,ji=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sa(r[o].image)):s.push(sa(r[o]))}else s=sa(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Is.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vu=0,oa=new L,Et=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,r=yn,s=gt,o=on,a=ln,h=Rt,l=i.DEFAULT_ANISOTROPY,f=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=ur(),this.name="",this.source=new ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Oa;Et.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,l=h[0],f=h[4],u=h[8],d=h[1],m=h[5],_=h[9],g=h[2],p=h[6],c=h[10];if(Math.abs(f-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(m+1)/2,A=(c+1)/2,E=(f+d)/4,T=(u+g)/4,R=(_+p)/4;return x>v&&x>A?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=E/n,s=T/n):v>A?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=R/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=T/s,r=R/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-_)*(p-_)+(u-g)*(u-g)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(u-g)/y,this.z=(d-f)/y,this.w=Math.acos((l+m+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ps=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Et(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ji(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Ps{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fi=class extends Et{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qi=class extends Et{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),os.copy(n.boundingBox)),os.applyMatrix4(e.matrixWorld),this.union(os)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),as.subVectors(this.max,wr),Fi.subVectors(e.a,wr),Ni.subVectors(e.b,wr),Oi.subVectors(e.c,wr),Hn.subVectors(Ni,Fi),Wn.subVectors(Oi,Ni),ii.subVectors(Fi,Oi);let t=[0,-Hn.z,Hn.y,0,-Wn.z,Wn.y,0,-ii.z,ii.y,Hn.z,0,-Hn.x,Wn.z,0,-Wn.x,ii.z,0,-ii.x,-Hn.y,Hn.x,0,-Wn.y,Wn.x,0,-ii.y,ii.x,0];return!aa(t,Fi,Ni,Oi,as)||(t=[1,0,0,0,1,0,0,0,1],!aa(t,Fi,Ni,Oi,as))?!1:(ls.crossVectors(Hn,Wn),t=[ls.x,ls.y,ls.z],aa(t,Fi,Ni,Oi,as))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new L,new L,new L,new L,new L,new L,new L,new L],un=new L,os=new Gt,Fi=new L,Ni=new L,Oi=new L,Hn=new L,Wn=new L,ii=new L,wr=new L,as=new L,ls=new L,ri=new L;function aa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ri.fromArray(i,s);let a=r.x*Math.abs(ri.x)+r.y*Math.abs(ri.y)+r.z*Math.abs(ri.z),h=e.dot(ri),l=t.dot(ri),f=n.dot(ri);if(Math.max(-Math.max(h,l,f),Math.min(h,l,f))>a)return!1}return!0}var xu=new Gt,Tr=new L,la=new L,Mn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Tr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(la)),this.expandByPoint(Tr.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},In=new L,ca=new L,cs=new L,Xn=new L,ha=new L,hs=new L,ua=new L,Kn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ca.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(ca);let s=e.distanceTo(t)*.5,o=-this.direction.dot(cs),a=Xn.dot(this.direction),h=-Xn.dot(cs),l=Xn.lengthSq(),f=Math.abs(1-o*o),u,d,m,_;if(f>0)if(u=o*h-a,d=o*a-h,_=s*f,u>=0)if(d>=-_)if(d<=_){let g=1/f;u*=g,d*=g,m=u*(u+o*d+2*a)+d*(o*u+d+2*h)+l}else d=s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*h)+l;else d=-s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*h)+l;else d<=-_?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-h),s),m=-u*u+d*(d+2*h)+l):d<=_?(u=0,d=Math.min(Math.max(-s,-h),s),m=d*(d+2*h)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-h),s),m=-u*u+d*(d+2*h)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ca).addScaledVector(cs,d),m}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),r=In.dot(In)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,h,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,h=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,h=(e.min.z-d.z)*u),n>h||a>r)||((a>n||n!==n)&&(n=a),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,s){ha.subVectors(t,e),hs.subVectors(n,e),ua.crossVectors(ha,hs);let o=this.direction.dot(ua),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,e);let h=a*this.direction.dot(hs.crossVectors(Xn,hs));if(h<0)return null;let l=a*this.direction.dot(ha.cross(Xn));if(l<0||h+l>o)return null;let f=-a*Xn.dot(ua);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,r,s,o,a,h,l,f,u,d,m,_,g,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,h,l,f,u,d,m,_,g,p)}set(e,t,n,r,s,o,a,h,l,f,u,d,m,_,g,p){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=r,c[1]=s,c[5]=o,c[9]=a,c[13]=h,c[2]=l,c[6]=f,c[10]=u,c[14]=d,c[3]=m,c[7]=_,c[11]=g,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*f,m=o*u,_=a*f,g=a*u;t[0]=h*f,t[4]=-h*u,t[8]=l,t[1]=m+_*l,t[5]=d-g*l,t[9]=-a*h,t[2]=g-d*l,t[6]=_+m*l,t[10]=o*h}else if(e.order==="YXZ"){let d=h*f,m=h*u,_=l*f,g=l*u;t[0]=d+g*a,t[4]=_*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=m*a-_,t[6]=g+d*a,t[10]=o*h}else if(e.order==="ZXY"){let d=h*f,m=h*u,_=l*f,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*f,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let d=o*f,m=o*u,_=a*f,g=a*u;t[0]=h*f,t[4]=_*l-m,t[8]=d*l+g,t[1]=h*u,t[5]=g*l+d,t[9]=m*l-_,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let d=o*h,m=o*l,_=a*h,g=a*l;t[0]=h*f,t[4]=g-d*u,t[8]=_*u+m,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=m*u+_,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*h,m=o*l,_=a*h,g=a*l;t[0]=h*f,t[4]=-u,t[8]=l*f,t[1]=d*u+g,t[5]=o*f,t[9]=m*u-_,t[2]=_*u-m,t[6]=a*f,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_u,e,yu)}lookAt(e,t,n){let r=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),qn.crossVectors(n,Yt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),qn.crossVectors(n,Yt)),qn.normalize(),us.crossVectors(Yt,qn),r[0]=qn.x,r[4]=us.x,r[8]=Yt.x,r[1]=qn.y,r[5]=us.y,r[9]=Yt.y,r[2]=qn.z,r[6]=us.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],f=n[1],u=n[5],d=n[9],m=n[13],_=n[2],g=n[6],p=n[10],c=n[14],y=n[3],x=n[7],v=n[11],A=n[15],E=r[0],T=r[4],R=r[8],M=r[12],b=r[1],C=r[5],D=r[9],F=r[13],O=r[2],k=r[6],z=r[10],$=r[14],V=r[3],ee=r[7],te=r[11],de=r[15];return s[0]=o*E+a*b+h*O+l*V,s[4]=o*T+a*C+h*k+l*ee,s[8]=o*R+a*D+h*z+l*te,s[12]=o*M+a*F+h*$+l*de,s[1]=f*E+u*b+d*O+m*V,s[5]=f*T+u*C+d*k+m*ee,s[9]=f*R+u*D+d*z+m*te,s[13]=f*M+u*F+d*$+m*de,s[2]=_*E+g*b+p*O+c*V,s[6]=_*T+g*C+p*k+c*ee,s[10]=_*R+g*D+p*z+c*te,s[14]=_*M+g*F+p*$+c*de,s[3]=y*E+x*b+v*O+A*V,s[7]=y*T+x*C+v*k+A*ee,s[11]=y*R+x*D+v*z+A*te,s[15]=y*M+x*F+v*$+A*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],h=e[9],l=e[13],f=e[2],u=e[6],d=e[10],m=e[14],_=e[3],g=e[7],p=e[11],c=e[15];return _*(+s*h*u-r*l*u-s*a*d+n*l*d+r*a*m-n*h*m)+g*(+t*h*m-t*l*d+s*o*d-r*o*m+r*l*f-s*h*f)+p*(+t*l*u-t*a*m-s*o*u+n*o*m+s*a*f-n*l*f)+c*(-r*a*f-t*h*u+t*a*d+r*o*u-n*o*d+n*h*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],l=e[7],f=e[8],u=e[9],d=e[10],m=e[11],_=e[12],g=e[13],p=e[14],c=e[15],y=u*p*l-g*d*l+g*h*m-a*p*m-u*h*c+a*d*c,x=_*d*l-f*p*l-_*h*m+o*p*m+f*h*c-o*d*c,v=f*g*l-_*u*l+_*a*m-o*g*m-f*a*c+o*u*c,A=_*u*h-f*g*h-_*a*d+o*g*d+f*a*p-o*u*p,E=t*y+n*x+r*v+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=y*T,e[1]=(g*d*s-u*p*s-g*r*m+n*p*m+u*r*c-n*d*c)*T,e[2]=(a*p*s-g*h*s+g*r*l-n*p*l-a*r*c+n*h*c)*T,e[3]=(u*h*s-a*d*s-u*r*l+n*d*l+a*r*m-n*h*m)*T,e[4]=x*T,e[5]=(f*p*s-_*d*s+_*r*m-t*p*m-f*r*c+t*d*c)*T,e[6]=(_*h*s-o*p*s-_*r*l+t*p*l+o*r*c-t*h*c)*T,e[7]=(o*d*s-f*h*s+f*r*l-t*d*l-o*r*m+t*h*m)*T,e[8]=v*T,e[9]=(_*u*s-f*g*s-_*n*m+t*g*m+f*n*c-t*u*c)*T,e[10]=(o*g*s-_*a*s+_*n*l-t*g*l-o*n*c+t*a*c)*T,e[11]=(f*a*s-o*u*s-f*n*l+t*u*l+o*n*m-t*a*m)*T,e[12]=A*T,e[13]=(f*g*r-_*u*r+_*n*d-t*g*d-f*n*p+t*u*p)*T,e[14]=(_*a*r-o*g*r-_*n*h+t*g*h+o*n*p-t*a*p)*T,e[15]=(o*u*r-f*a*r+f*n*h-t*u*h-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*h,l*h+r*a,0,l*a+r*h,f*a+n,f*h-r*o,0,l*h-r*a,f*h+r*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,l=s+s,f=o+o,u=a+a,d=s*l,m=s*f,_=s*u,g=o*f,p=o*u,c=a*u,y=h*l,x=h*f,v=h*u,A=n.x,E=n.y,T=n.z;return r[0]=(1-(g+c))*A,r[1]=(m+v)*A,r[2]=(_-x)*A,r[3]=0,r[4]=(m-v)*E,r[5]=(1-(d+c))*E,r[6]=(p+y)*E,r[7]=0,r[8]=(_+x)*T,r[9]=(p-y)*T,r[10]=(1-(d+g))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Bi.set(r[0],r[1],r[2]).length(),o=Bi.set(r[4],r[5],r[6]).length(),a=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fn.copy(this);let l=1/s,f=1/o,u=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=f,fn.elements[5]*=f,fn.elements[6]*=f,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=pn,h=!1){let l=this.elements,f=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r),_,g;if(h)_=s/(o-s),g=o*s/(o-s);else if(a===pn)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ur)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=pn,h=!1){let l=this.elements,f=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),m=-(n+r)/(n-r),_,g;if(h)_=1/(o-s),g=o/(o-s);else if(a===pn)_=-2/(o-s),g=-(o+s)/(o-s);else if(a===Ur)_=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bi=new L,fn=new je,_u=new L(0,0,0),yu=new L(1,1,1),qn=new L,us=new L,Yt=new L,Dl=new je,Ll=new Tt,nn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],h=r[1],l=r[5],f=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mu=0,Ul=new L,zi=new Tt,Pn=new je,fs=new L,Er=new L,bu=new L,Su=new Tt,Fl=new L(1,0,0),Nl=new L(0,1,0),Ol=new L(0,0,1),Bl={type:"added"},wu={type:"removed"},ki={type:"childadded",child:null},fa={type:"childremoved",child:null},rn=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new nn,n=new Tt,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Je}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(Nl,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Ul.copy(e).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(Nl,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fs.copy(e):fs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Er,fs,this.up):Pn.lookAt(fs,Er,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),zi.setFromRotationMatrix(Pn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bl),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wu),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bl),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Su,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,f=h.length;l<f;l++){let u=h[l];s(e.shapes,u)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(s(e.materials,this.material[h]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];r.animations.push(s(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){let h=[];for(let l in a){let f=a[l];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};rn.DEFAULT_UP=new L(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new L,Dn=new L,da=new L,Ln=new L,Vi=new L,Gi=new L,zl=new L,pa=new L,ma=new L,ga=new L,va=new ft,xa=new ft,_a=new ft,Jn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dn.subVectors(e,t),r.cross(dn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){dn.subVectors(r,t),Dn.subVectors(n,t),da.subVectors(e,t);let o=dn.dot(dn),a=dn.dot(Dn),h=dn.dot(da),l=Dn.dot(Dn),f=Dn.dot(da),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(l*h-a*f)*d,_=(o*f-a*h)*d;return s.set(1-m-_,_,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,r,s,o,a,h){return this.getBarycoord(e,t,n,r,Ln)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Ln.x),h.addScaledVector(o,Ln.y),h.addScaledVector(a,Ln.z),h)}static getInterpolatedAttribute(e,t,n,r,s,o){return va.setScalar(0),xa.setScalar(0),_a.setScalar(0),va.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),_a.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(va,s.x),o.addScaledVector(xa,s.y),o.addScaledVector(_a,s.z),o}static isFrontFacing(e,t,n,r){return dn.subVectors(n,t),Dn.subVectors(e,t),dn.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),dn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Vi.subVectors(r,n),Gi.subVectors(s,n),pa.subVectors(e,n);let h=Vi.dot(pa),l=Gi.dot(pa);if(h<=0&&l<=0)return t.copy(n);ma.subVectors(e,r);let f=Vi.dot(ma),u=Gi.dot(ma);if(f>=0&&u<=f)return t.copy(r);let d=h*u-f*l;if(d<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(n).addScaledVector(Vi,o);ga.subVectors(e,s);let m=Vi.dot(ga),_=Gi.dot(ga);if(_>=0&&m<=_)return t.copy(s);let g=m*l-h*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Gi,a);let p=f*_-m*u;if(p<=0&&u-f>=0&&m-_>=0)return zl.subVectors(s,r),a=(u-f)/(u-f+(m-_)),t.copy(r).addScaledVector(zl,a);let c=1/(p+g+d);return o=g*c,a=d*c,t.copy(n).addScaledVector(Vi,o).addScaledVector(Gi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Ya(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ya(o,s,e+1/3),this.g=ya(o,s,e),this.b=ya(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return tt.workingToColorSpace(Pt.copy(this),e),Math.round(Ke(Pt.r*255,0,255))*65536+Math.round(Ke(Pt.g*255,0,255))*256+Math.round(Ke(Pt.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,s=Pt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),h,l,f=(a+o)/2;if(a===o)h=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:h=(r-s)/u+(r<s?6:0);break;case r:h=(s-n)/u+2;break;case s:h=(n-r)/u+4;break}h/=6}return e.h=h,e.s=l,e.l=f,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Nt){tt.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ds);let n=Pr(Yn.h,ds.h,t),r=Pr(Yn.s,ds.s,t),s=Pr(Yn.l,ds.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new nt;nt.NAMES=Bc;var Tu=0,di=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=li,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Es,this.blendDst=As,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Aa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Es&&(n.blendSrc=this.blendSrc),this.blendDst!==As&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Aa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pi=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new L,ps=new Ge,Eu=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ca,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ca&&(e.usage=this.usage),e}};var tr=class extends Ot{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Nr=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Au=0,en=new je,Ma=new rn,Hi=new L,Zt=new Gt,Ar=new Gt,bt=new L,Bt=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Za(e)?Or:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(Zt.min,Ar.min),Zt.expandByPoint(bt),bt.addVectors(Zt.max,Ar.max),Zt.expandByPoint(bt)):(Zt.expandByPoint(Ar.min),Zt.expandByPoint(Ar.max))}Zt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],h=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)bt.fromBufferAttribute(a,l),h&&(Hi.fromBufferAttribute(e,l),bt.add(Hi)),r=Math.max(r,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let R=0;R<n.count;R++)a[R]=new L,h[R]=new L;let l=new L,f=new L,u=new L,d=new Ge,m=new Ge,_=new Ge,g=new L,p=new L;function c(R,M,b){l.fromBufferAttribute(n,R),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),_.fromBufferAttribute(s,b),f.sub(l),u.sub(l),m.sub(d),_.sub(d);let C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(C),a[R].add(g),a[M].add(g),a[b].add(g),h[R].add(p),h[M].add(p),h[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){let b=y[R],C=b.start,D=b.count;for(let F=C,O=C+D;F<O;F+=3)c(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new L,v=new L,A=new L,E=new L;function T(R){A.fromBufferAttribute(r,R),E.copy(A);let M=a[R];x.copy(M),x.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(E,M);let C=v.dot(h[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,M=y.length;R<M;++R){let b=y[R],C=b.start,D=b.count;for(let F=C,O=C+D;F<O;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,h=new L,l=new L,f=new L,u=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){let _=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(f),h.add(f),l.add(f),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(a,h){let l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(h.length*f),m=0,_=0;for(let g=0,p=h.length;g<p;g++){a.isInterleavedBufferAttribute?m=h[g]*a.data.stride+a.offset:m=h[g]*f;for(let c=0;c<f;c++)d[_++]=l[m++]}return new Ot(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let h=r[a],l=e(h,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let h=[],l=s[a];for(let f=0,u=l.length;f<u;f++){let d=l[f],m=e(d,n);h.push(m)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],f=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];f.push(m.toJSON(e.data))}f.length>0&&(r[h]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],u=s[l];for(let d=0,m=u.length;d<m;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kl=new je,si=new Kn,ms=new Mn,Vl=new L,gs=new L,vs=new L,xs=new L,ba=new L,_s=new L,Gl=new L,ys=new L,vt=class extends rn{constructor(e=new Bt,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){_s.set(0,0,0);for(let h=0,l=s.length;h<l;h++){let f=a[h],u=s[h];f!==0&&(ba.fromBufferAttribute(u,e),o?_s.addScaledVector(ba,f):_s.addScaledVector(ba.sub(t),f))}t.add(_s)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(s),si.copy(e.ray).recast(e.near),!(ms.containsPoint(si.origin)===!1&&(si.intersectSphere(ms,Vl)===null||si.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(kl.copy(s).invert(),si.copy(e.ray).applyMatrix4(kl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let p=d[_],c=o[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,A=x;v<A;v+=3){let E=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);r=Ms(this,c,e,n,l,f,u,E,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=_,c=g;p<c;p+=3){let y=a.getX(p),x=a.getX(p+1),v=a.getX(p+2);r=Ms(this,o,e,n,l,f,u,y,x,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let p=d[_],c=o[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(h.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,A=x;v<A;v+=3){let E=v,T=v+1,R=v+2;r=Ms(this,c,e,n,l,f,u,E,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let _=Math.max(0,m.start),g=Math.min(h.count,m.start+m.count);for(let p=_,c=g;p<c;p+=3){let y=p,x=p+1,v=p+2;r=Ms(this,o,e,n,l,f,u,y,x,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Cu(i,e,t,n,r,s,o,a){let h;if(e.side===Ct?h=n.intersectTriangle(o,s,r,!0,a):h=n.intersectTriangle(r,s,o,e.side===mn,a),h===null)return null;ys.copy(a),ys.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ys);return l<t.near||l>t.far?null:{distance:l,point:ys.clone(),object:i}}function Ms(i,e,t,n,r,s,o,a,h,l){i.getVertexPosition(a,gs),i.getVertexPosition(h,vs),i.getVertexPosition(l,xs);let f=Cu(i,e,t,n,gs,vs,xs,Gl);if(f){let u=new L;Jn.getBarycoord(Gl,gs,vs,xs,u),r&&(f.uv=Jn.getInterpolatedAttribute(r,a,h,l,u,new Ge)),s&&(f.uv1=Jn.getInterpolatedAttribute(s,a,h,l,u,new Ge)),o&&(f.normal=Jn.getInterpolatedAttribute(o,a,h,l,u,new L),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:h,c:l,normal:new L,materialIndex:0};Jn.getNormal(gs,vs,xs,d.normal),f.face=d,f.barycoord=u}return f}var bn=class i extends Bt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let h=[],l=[],f=[],u=[],d=0,m=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(u,2));function _(g,p,c,y,x,v,A,E,T,R,M){let b=v/T,C=A/R,D=v/2,F=A/2,O=E/2,k=T+1,z=R+1,$=0,V=0,ee=new L;for(let te=0;te<z;te++){let de=te*C-F;for(let he=0;he<k;he++){let Pe=he*b-D;ee[g]=Pe*y,ee[p]=de*x,ee[c]=O,l.push(ee.x,ee.y,ee.z),ee[g]=0,ee[p]=0,ee[c]=E>0?1:-1,f.push(ee.x,ee.y,ee.z),u.push(he/T),u.push(1-te/R),$+=1}}for(let te=0;te<R;te++)for(let de=0;de<T;de++){let he=d+de+k*te,Pe=d+de+k*(te+1),ze=d+(de+1)+k*(te+1),De=d+(de+1)+k*te;h.push(he,Pe,De),h.push(Pe,ze,De),V+=6}a.addGroup(m,V,M),m+=V,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Si(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=Si(i[t]);for(let r in n)e[r]=n[r]}return e}function Ru(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ja(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var zc={clone:Si,merge:Dt},Iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=Ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Br=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new L,Hl=new Ge,Wl=new Ge,St=class extends Br{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$i*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,Hl,Wl),t.subVectors(Wl,Hl)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/h,t-=o.offsetY*n/l,r*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wi=-90,Xi=1,nr=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new St(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let s=new St(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let o=new St(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let a=new St(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let h=new St(Wi,Xi,e,t);h.layers=this.layers,this.add(h);let l=new St(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,h]=t;for(let l of t)this.remove(l);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,h,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,d,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},zr=class extends Et{constructor(e=[],t=Mi,n,r,s,o,a,h,l,f){super(e,t,n,r,s,o,a,h,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bn(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:Bn});s.uniforms.tEquirect.value=t;let o=new vt(r,s),a=t.minFilter;return t.minFilter===on&&(t.minFilter=gt),new nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Jt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Du={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),c=this._getHandJoint(l,g);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Du)))}return a!==null&&(a.visible=r!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var mi=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var sr=class extends Et{constructor(e=null,t=1,n=1,r,s,o,a,h,l=wt,f=wt,u,d){super(null,o,a,h,l,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ht=class extends Ot{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qi=new je,Xl=new je,bs=[],ql=new Gt,Lu=new je,Cr=new vt,Rr=new Mn,gi=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ht(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Lu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),ql.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(ql)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Rr.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qi),Xl.multiplyMatrices(n,qi),Cr.matrixWorld=Xl,Cr.raycast(e,bs);for(let o=0,a=bs.length;o<a;o++){let h=bs[o];h.instanceId=s,h.object=this,t.push(h)}bs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ht(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(r*this.count),r,this.count,hr,gn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=r*e;s[h]=a,s.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sa=new L,Uu=new L,Fu=new Je,tn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sa.subVectors(n,t).cross(Uu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fu.getNormalMatrix(e),r=this.coplanarPoint(Sa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new Mn,Nu=new Ge(.5,.5),Ss=new L,Nn=class{constructor(e=new tn,t=new tn,n=new tn,r=new tn,s=new tn,o=new tn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],h=s[2],l=s[3],f=s[4],u=s[5],d=s[6],m=s[7],_=s[8],g=s[9],p=s[10],c=s[11],y=s[12],x=s[13],v=s[14],A=s[15];if(r[0].setComponents(l-o,m-f,c-_,A-y).normalize(),r[1].setComponents(l+o,m+f,c+_,A+y).normalize(),r[2].setComponents(l+a,m+u,c+g,A+x).normalize(),r[3].setComponents(l-a,m-u,c-g,A-x).normalize(),n)r[4].setComponents(h,d,p,v).normalize(),r[5].setComponents(l-h,m-d,c-p,A-v).normalize();else if(r[4].setComponents(l-h,m-d,c-p,A-v).normalize(),t===pn)r[5].setComponents(l+h,m+d,c+p,A+v).normalize();else if(t===Ur)r[5].setComponents(h,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){oi.center.set(0,0,0);let t=Nu.distanceTo(e.center);return oi.radius=.7071067811865476+t,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ss.x=r.normal.x>0?e.max.x:e.min.x,Ss.y=r.normal.y>0?e.max.y:e.min.y,Ss.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var On=class extends Et{constructor(e,t,n,r,s,o,a,h,l){super(e,t,n,r,s,o,a,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class extends Et{constructor(e,t,n=Tn,r,s,o,a=wt,h=wt,l,f=Ji,u=1){if(f!==Ji&&f!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,h,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kr=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vr=class i extends Bt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};let l=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],d=[],m=[],_=0,g=[],p=n/2,c=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(m,2));function y(){let v=new L,A=new L,E=0,T=(t-e)/n;for(let R=0;R<=s;R++){let M=[],b=R/s,C=b*(t-e)+e;for(let D=0;D<=r;D++){let F=D/r,O=F*h+a,k=Math.sin(O),z=Math.cos(O);A.x=C*k,A.y=-b*n+p,A.z=C*z,u.push(A.x,A.y,A.z),v.set(k,T,z).normalize(),d.push(v.x,v.y,v.z),m.push(F,1-b),M.push(_++)}g.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){let b=g[M][R],C=g[M+1][R],D=g[M+1][R+1],F=g[M][R+1];(e>0||M!==0)&&(f.push(b,C,F),E+=3),(t>0||M!==s-1)&&(f.push(C,D,F),E+=3)}l.addGroup(c,E,0),c+=E}function x(v){let A=_,E=new Ge,T=new L,R=0,M=v===!0?e:t,b=v===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,p*b,0),d.push(0,b,0),m.push(.5,.5),_++;let C=_;for(let D=0;D<=r;D++){let O=D/r*h+a,k=Math.cos(O),z=Math.sin(O);T.x=M*z,T.y=p*b,T.z=M*k,u.push(T.x,T.y,T.z),d.push(0,b,0),E.x=k*.5+.5,E.y=z*.5*b+.5,m.push(E.x,E.y),_++}for(let D=0;D<r;D++){let F=A+D,O=C+D;v===!0?f.push(O,O+1,F):f.push(O+1,O,F),R+=3}l.addGroup(c,R,v===!0?1:2),c+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ds=class i extends Bt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),f(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new L,v=new L,A=new L;for(let E=0;E<t.length;E+=3)m(t[E+0],x),m(t[E+1],v),m(t[E+2],A),h(x,v,A,y)}function h(y,x,v,A){let E=A+1,T=[];for(let R=0;R<=E;R++){T[R]=[];let M=y.clone().lerp(v,R/E),b=x.clone().lerp(v,R/E),C=E-R;for(let D=0;D<=C;D++)D===0&&R===E?T[R][D]=M:T[R][D]=M.clone().lerp(b,D/C)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){let b=Math.floor(M/2);M%2===0?(d(T[R][b+1]),d(T[R+1][b]),d(T[R][b])):(d(T[R][b+1]),d(T[R+1][b+1]),d(T[R+1][b]))}}function l(y){let x=new L;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(y),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function f(){let y=new L;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];let v=p(y)/2/Math.PI+.5,A=c(y)/Math.PI+.5;o.push(v,1-A)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],v=o[y+2],A=o[y+4],E=Math.max(x,v,A),T=Math.min(x,v,A);E>.9&&T<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function m(y,x){let v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function _(){let y=new L,x=new L,v=new L,A=new L,E=new Ge,T=new Ge,R=new Ge;for(let M=0,b=0;M<s.length;M+=9,b+=6){y.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),A.copy(y).add(x).add(v).divideScalar(3);let C=p(A);g(E,b+0,y,C),g(T,b+2,x,C),g(R,b+4,v,C)}}function g(y,x,v,A){A<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function c(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Gr=class i extends Ds{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Sn=class i extends Bt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),h=Math.floor(r),l=a+1,f=h+1,u=e/a,d=t/h,m=[],_=[],g=[],p=[];for(let c=0;c<f;c++){let y=c*d-o;for(let x=0;x<l;x++){let v=x*u-s;_.push(v,-y,0),g.push(0,0,1),p.push(x/a),p.push(1-c/h)}}for(let c=0;c<h;c++)for(let y=0;y<a;y++){let x=y+l*c,v=y+l*(c+1),A=y+1+l*(c+1),E=y+1+l*c;m.push(x,v,E),m.push(v,A,E)}this.setIndex(m),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class i extends Bt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),l=0,f=[],u=new L,d=new L,m=[],_=[],g=[],p=[];for(let c=0;c<=n;c++){let y=[],x=c/n,v=0;c===0&&o===0?v=.5/t:c===n&&h===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let E=A/t;u.x=-e*Math.cos(r+E*s)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(r+E*s)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),p.push(E+v,1-x),y.push(l++)}f.push(y)}for(let c=0;c<n;c++)for(let y=0;y<t;y++){let x=f[c][y+1],v=f[c][y],A=f[c+1][y],E=f[c+1][y+1];(c!==0||o>0)&&m.push(x,v,E),(c!==n-1||h<Math.PI)&&m.push(v,A,E)}this.setIndex(m),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ls=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Us=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _i=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fs=class extends _i{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wa,endingEnd:wa}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],h=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ta:s=e,a=2*t-n;break;case Ea:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ta:o=e,h=2*n-t;break;case Ea:o=1,h=n+r[1]-r[0];break;default:o=e-1,h=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-t)/(r-t),g=_*_,p=g*_,c=-d*p+2*d*g-d*_,y=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*_+1,x=(-1-m)*p+(1.5+m)*g+.5*_,v=m*p-m*g;for(let A=0;A!==a;++A)s[A]=c*o[f+A]+y*o[l+A]+x*o[h+A]+v*o[u+A];return s}},Ns=class extends _i{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,f=(n-t)/(r-t),u=1-f;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[h+d]*f;return s}},Os=class extends _i{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$t=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case Ts:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return Ts}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(r!==void 0&&Ou(r))for(let a=0,h=r.length;a!==h;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ts,s=e.length-1,o=1;for(let a=1;a<s;++a){let h=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(r)h=!0;else{let u=a*n,d=u-n,m=u+n;for(let _=0;_!==n;++_){let g=t[u+_];if(g!==t[d+_]||g!==t[m+_]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,l=0;l!==n;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=Rs;var jn=class extends $t{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Dr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};Bs.prototype.ValueTypeName="color";var zs=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};zs.prototype.ValueTypeName="number";var ks=class extends _i{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(r-t),l=e*a;for(let f=l+a;l!==f;l+=4)Tt.slerpFlat(s,0,o,l-a,o,l,h);return s}},Hr=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ks(this.times,this.values,this.getValueSize(),e)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends $t{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Dr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};Vs.prototype.ValueTypeName="vector";var Gs=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],_=l[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kc=new Gs,Hs=class{constructor(e){this.manager=e!==void 0?e:kc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=class extends Br{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,h=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ws=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $a="\\[\\]\\.:\\/",Bu=new RegExp("["+$a+"]","g"),Ka="[^"+$a+"]",zu="[^"+$a.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",Ka),Vu=/(WCOD+)?/.source.replace("WCOD",zu),Gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ka),Hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ka),Wu=new RegExp("^"+ku+Vu+Gu+Hu+"$"),Xu=["material","materials","bones","map"],Ra=class{constructor(e,t,n){let r=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bu,"")}static parseTrackName(e){let t=Wu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Xu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Ra;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s0=new Float32Array(1);var Yl=new je,Wr=class{constructor(e,t,n=0,r=1/0){this.ray=new Kn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yl),this}intersectObject(e,t=!0,n=[]){return Ia(e,this,n,t),n.sort(Zl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ia(e[r],this,n,t);return n.sort(Zl),n}};function Zl(i,e){return i.distance-e.distance}function Ia(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Ia(s[o],e,t,!0)}}var or=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function ja(i,e,t,n){let r=qu(n);switch(t){case Ga:return i*e;case hr:return i*e/r.components*r.byteLength;case oo:return i*e/r.components*r.byteLength;case Wa:return i*e*2/r.components*r.byteLength;case ao:return i*e*2/r.components*r.byteLength;case Ha:return i*e*3/r.components*r.byteLength;case ln:return i*e*4/r.components*r.byteLength;case lo:return i*e*4/r.components*r.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:case fo:return Math.max(i,16)*Math.max(e,8)/4;case co:case uo:return Math.max(i,8)*Math.max(e,8)/2;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Po:case Do:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qu(i){switch(i){case Rt:case Ba:return{byteLength:1,components:1};case ar:case za:case an:return{byteLength:2,components:1};case ro:case so:return{byteLength:2,components:4};case Tn:case io:case gn:return{byteLength:4,components:1};case ka:case Va:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Zu(i){let e=new WeakMap;function t(a,h){let l=a.array,f=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,l,f),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,l){let f=h.array,u=h.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<u.length;m++){let _=u[d],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];i.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:r,remove:s,update:o}}var Ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$u=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_f=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,Bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Gf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Zf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sd=`#if defined( USE_POINTS_UV )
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
#endif`,od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ud=`#ifdef USE_MORPHTARGETS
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
#endif`,fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xd=`#ifdef USE_NORMALMAP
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
#endif`,_d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Td=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ed=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ud=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Od=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bd=`#ifdef USE_SKINNING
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
#endif`,zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hd=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wd=`#ifdef USE_TRANSMISSION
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$d=`uniform sampler2D t2D;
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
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
}`,np=`#if DEPTH_PACKING == 3200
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
}`,ip=`#define DISTANCE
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
}`,rp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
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
}`,lp=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#define LAMBERT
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
}`,fp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dp=`#define MATCAP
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
}`,pp=`#define MATCAP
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
}`,mp=`#define NORMAL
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
}`,gp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vp=`#define PHONG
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
}`,xp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_p=`#define STANDARD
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
}`,yp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Mp=`#define TOON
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
}`,bp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sp=`uniform float size;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ep=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ap=`uniform float rotation;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ju,alphahash_pars_fragment:$u,alphamap_fragment:Ku,alphamap_pars_fragment:ju,alphatest_fragment:Qu,alphatest_pars_fragment:ef,aomap_fragment:tf,aomap_pars_fragment:nf,batching_pars_vertex:rf,batching_vertex:sf,begin_vertex:of,beginnormal_vertex:af,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:hf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:df,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:vf,color_vertex:xf,common:_f,cube_uv_reflection_fragment:yf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:bf,displacementmap_vertex:Sf,emissivemap_fragment:wf,emissivemap_pars_fragment:Tf,colorspace_fragment:Ef,colorspace_pars_fragment:Af,envmap_fragment:Cf,envmap_common_pars_fragment:Rf,envmap_pars_fragment:If,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Gf,envmap_vertex:Df,fog_vertex:Lf,fog_pars_vertex:Uf,fog_fragment:Ff,fog_pars_fragment:Nf,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Bf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:kf,lights_pars_begin:Vf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:qf,lights_physical_fragment:Yf,lights_physical_pars_fragment:Zf,lights_fragment_begin:Jf,lights_fragment_maps:$f,lights_fragment_end:Kf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:ed,logdepthbuf_vertex:td,map_fragment:nd,map_pars_fragment:id,map_particle_fragment:rd,map_particle_pars_fragment:sd,metalnessmap_fragment:od,metalnessmap_pars_fragment:ad,morphinstance_vertex:ld,morphcolor_vertex:cd,morphnormal_vertex:hd,morphtarget_pars_vertex:ud,morphtarget_vertex:fd,normal_fragment_begin:dd,normal_fragment_maps:pd,normal_pars_fragment:md,normal_pars_vertex:gd,normal_vertex:vd,normalmap_pars_fragment:xd,clearcoat_normal_fragment_begin:_d,clearcoat_normal_fragment_maps:yd,clearcoat_pars_fragment:Md,iridescence_pars_fragment:bd,opaque_fragment:Sd,packing:wd,premultiplied_alpha_fragment:Td,project_vertex:Ed,dithering_fragment:Ad,dithering_pars_fragment:Cd,roughnessmap_fragment:Rd,roughnessmap_pars_fragment:Id,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Dd,shadowmap_vertex:Ld,shadowmask_pars_fragment:Ud,skinbase_vertex:Fd,skinning_pars_vertex:Nd,skinning_vertex:Od,skinnormal_vertex:Bd,specularmap_fragment:zd,specularmap_pars_fragment:kd,tonemapping_fragment:Vd,tonemapping_pars_fragment:Gd,transmission_fragment:Hd,transmission_pars_fragment:Wd,uv_pars_fragment:Xd,uv_pars_vertex:qd,uv_vertex:Yd,worldpos_vertex:Zd,background_vert:Jd,background_frag:$d,backgroundCube_vert:Kd,backgroundCube_frag:jd,cube_vert:Qd,cube_frag:ep,depth_vert:tp,depth_frag:np,distanceRGBA_vert:ip,distanceRGBA_frag:rp,equirect_vert:sp,equirect_frag:op,linedashed_vert:ap,linedashed_frag:lp,meshbasic_vert:cp,meshbasic_frag:hp,meshlambert_vert:up,meshlambert_frag:fp,meshmatcap_vert:dp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:gp,meshphong_vert:vp,meshphong_frag:xp,meshphysical_vert:_p,meshphysical_frag:yp,meshtoon_vert:Mp,meshtoon_frag:bp,points_vert:Sp,points_frag:wp,shadow_vert:Tp,shadow_frag:Ep,sprite_vert:Ap,sprite_frag:Cp},ye={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},En={basic:{uniforms:Dt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Dt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new nt(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Dt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Dt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Dt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new nt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Dt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Dt([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Dt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Dt([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Dt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Dt([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Dt([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Dt([ye.lights,ye.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};En.physical={uniforms:Dt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Bo={r:0,b:0,g:0},wi=new nn,Rp=new je;function Ip(i,e,t,n,r,s,o){let a=new nt(0),h=s===!0?0:1,l,f,u=null,d=0,m=null;function _(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function g(x){let v=!1,A=_(x);A===null?c(a,h):A&&A.isColor&&(c(A,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,v){let A=_(v);A&&(A.isCubeTexture||A.mapping===Xr)?(f===void 0&&(f=new vt(new bn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Si(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),wi.copy(v.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(wi)),f.material.toneMapped=tt.getTransfer(A.colorSpace)!==st,(u!==A||d!==A.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,m=i.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new vt(new Sn(2,2),new At({name:"BackgroundMaterial",uniforms:Si(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(A.colorSpace)!==st,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,m=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function c(x,v){x.getRGB(Bo,Ja(i)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,v,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),h=v,c(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,c(a,h)},render:g,addToRenderList:p,dispose:y}}function Pp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(b,C,D,F,O){let k=!1,z=u(F,D,C);s!==z&&(s=z,l(s.object)),k=m(b,F,D,O),k&&_(b,F,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(b,C,D,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function h(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function u(b,C,D){let F=D.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let k=O[C.id];k===void 0&&(k={},O[C.id]=k);let z=k[F];return z===void 0&&(z=d(h()),k[F]=z),z}function d(b){let C=[],D=[],F=[];for(let O=0;O<t;O++)C[O]=0,D[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function m(b,C,D,F){let O=s.attributes,k=C.attributes,z=0,$=D.getAttributes();for(let V in $)if($[V].location>=0){let te=O[V],de=k[V];if(de===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),te===void 0||te.attribute!==de||de&&te.data!==de.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function _(b,C,D,F){let O={},k=C.attributes,z=0,$=D.getAttributes();for(let V in $)if($[V].location>=0){let te=k[V];te===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));let de={};de.attribute=te,te&&te.data&&(de.data=te.data),O[V]=de,z++}s.attributes=O,s.attributesNum=z,s.index=F}function g(){let b=s.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function p(b){c(b,0)}function c(b,C){let D=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;D[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),O[b]!==C&&(i.vertexAttribDivisor(b,C),O[b]=C)}function y(){let b=s.newAttributes,C=s.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==b[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function x(b,C,D,F,O,k,z){z===!0?i.vertexAttribIPointer(b,C,D,O,k):i.vertexAttribPointer(b,C,D,F,O,k)}function v(b,C,D,F){g();let O=F.attributes,k=D.getAttributes(),z=C.defaultAttributeValues;for(let $ in k){let V=k[$];if(V.location>=0){let ee=O[$];if(ee===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let te=ee.normalized,de=ee.itemSize,he=e.get(ee);if(he===void 0)continue;let Pe=he.buffer,ze=he.type,De=he.bytesPerElement,Y=ze===i.INT||ze===i.UNSIGNED_INT||ee.gpuType===io;if(ee.isInterleavedBufferAttribute){let W=ee.data,se=W.stride,ge=ee.offset;if(W.isInstancedInterleavedBuffer){for(let fe=0;fe<V.locationSize;fe++)c(V.location+fe,W.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<V.locationSize;fe++)p(V.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let fe=0;fe<V.locationSize;fe++)x(V.location+fe,de/V.locationSize,ze,te,se*De,(ge+de/V.locationSize*fe)*De,Y)}else{if(ee.isInstancedBufferAttribute){for(let W=0;W<V.locationSize;W++)c(V.location+W,ee.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let W=0;W<V.locationSize;W++)p(V.location+W);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let W=0;W<V.locationSize;W++)x(V.location+W,de/V.locationSize,ze,te,de*De,de/V.locationSize*W*De,Y)}}else if(z!==void 0){let te=z[$];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(V.location,te);break;case 3:i.vertexAttrib3fv(V.location,te);break;case 4:i.vertexAttrib4fv(V.location,te);break;default:i.vertexAttrib1fv(V.location,te)}}}}y()}function A(){R();for(let b in n){let C=n[b];for(let D in C){let F=C[D];for(let O in F)f(F[O].object),delete F[O];delete C[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let F=C[D];for(let O in F)f(F[O].object),delete F[O];delete C[D]}delete n[b.id]}function T(b){for(let C in n){let D=n[C];if(D[b.id]===void 0)continue;let F=D[b.id];for(let O in F)f(F[O].object),delete F[O];delete D[b.id]}}function R(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function Dp(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=f[_];t.update(m,n,1)}function h(l,f,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],f[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,f,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g]*d[g];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Lp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Rt&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gn&&!R)}function h(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=h(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function Up(i){let e=this,t=null,n=0,r=!1,s=!1,o=new tn,a=new Je,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||r;return r=d,n=u.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,m){let _=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,c=i.get(u);if(!r||_===null||_.length===0||s&&!p)s?f(null):l();else{let y=s?0:n,x=y*4,v=c.clippingState||null;h.value=v,v=f(_,d,x,m);for(let A=0;A!==x;++A)v[A]=t[A];c.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,m,_){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=h.value,_!==!0||p===null){let c=m+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<c)&&(p=new Float32Array(c));for(let x=0,v=m;x!==g;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}h.value=p,h.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Fp(i){let e=new WeakMap;function t(o,a){return a===Qs?o.mapping=Mi:a===eo&&(o.mapping=bi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qs||a===eo)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let l=new ir(h.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var dr=4,Vc=[.125,.215,.35,.446,.526,.582],Ai=20,Qa=new yi,Gc=new nt,el=null,tl=0,nl=0,il=!1,Ei=(1+Math.sqrt(5))/2,fr=1/Ei,Hc=[new L(-Ei,fr,0),new L(Ei,fr,0),new L(-fr,0,Ei),new L(fr,0,Ei),new L(0,Ei,-fr),new L(0,Ei,fr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Np=new L,Vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Np}=s;el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(el,tl,nl),this._renderer.xr.enabled=il,e.scissorTest=!1,zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:an,format:ln,colorSpace:ui,depthBuffer:!1},r=Wc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Op(s)),this._blurMaterial=Bp(s,e,t)}return r}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Qa)}_sceneToCubeUV(e,t,n,r,s){let h=new St(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Gc),u.toneMapping=zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new pi({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),p=new vt(new bn,g),c=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,c=!0):(g.color.copy(Gc),c=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(h.up.set(0,l[x],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+f[x],s.y,s.z)):v===1?(h.up.set(0,0,l[x]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+f[x],s.z)):(h.up.set(0,l[x],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+f[x]));let A=this._cubeSize;zo(r,v*A,x>2?A:0,A,A),u.setRenderTarget(r),c&&u.render(p,h),u.render(e,h)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Mi||e.mapping===bi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let h=this._cubeSize;zo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hc[(r-s-1)%Hc.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new vt(this._lodPlanes[r],l),d=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ai-1),g=s/_,p=isFinite(s)?1+Math.floor(f*g):Ai;p>Ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ai}`);let c=[],y=0;for(let T=0;T<Ai;++T){let R=T/g,M=Math.exp(-R*R/2);c.push(M),T===0?y+=M:T<p&&(y+=2*M)}for(let T=0;T<c.length;T++)c[T]=c[T]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=c,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-n;let v=this._sizeLods[r],A=3*v*(r>x-dr?r-x+dr:0),E=4*(this._cubeSize-v);zo(t,A,E,3*v,2*v),h.setRenderTarget(t),h.render(u,Qa)}};function Op(i){let e=[],t=[],n=[],r=i,s=i-dr+1+Vc.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let h=1/a;o>i-dr?h=Vc[o-i+dr-1]:o===0&&(h=0),n.push(h);let l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],m=6,_=6,g=3,p=2,c=1,y=new Float32Array(g*_*m),x=new Float32Array(p*_*m),v=new Float32Array(c*_*m);for(let E=0;E<m;E++){let T=E%3*2/3-1,R=E>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,g*_*E),x.set(d,p*_*E);let b=[E,E,E,E,E,E];v.set(b,c*_*E)}let A=new Bt;A.setAttribute("position",new Ot(y,g)),A.setAttribute("uv",new Ot(x,p)),A.setAttribute("faceIndex",new Ot(v,c)),e.push(A),r>dr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wc(i,e,t){let n=new Vt(i,e,t);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Bp(i,e,t){let n=new Float32Array(Ai),r=new L(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Xc(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function qc(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function dl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let h=a.mapping,l=h===Qs||h===eo,f=h===Mi||h===bi;if(l||f){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Vo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||f&&m&&r(m)?(t===null&&(t=new Vo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let h=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&h++;return h===l}function s(a){let h=a.target;h.removeEventListener("dispose",s);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ki("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Vp(i,e,t,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function h(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function l(u){let d=[],m=u.index,_=u.attributes.position,g=0;if(m!==null){let y=m.array;g=m.version;for(let x=0,v=y.length;x<v;x+=3){let A=y[x+0],E=y[x+1],T=y[x+2];d.push(A,E,E,T,T,A)}}else if(_!==void 0){let y=_.array;g=_.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let A=x+0,E=x+1,T=x+2;d.push(A,E,E,T,T,A)}}else return;let p=new(Za(d)?Or:Nr)(d,1);p.version=g;let c=s.get(u);c&&e.remove(c),s.set(u,p)}function f(u){let d=s.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:h,getWireframeAttribute:f}}function Gp(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function h(d,m){i.drawElements(n,m,s,d*o),t.update(m,n,1)}function l(d,m,_){_!==0&&(i.drawElementsInstanced(n,m,s,d*o,_),t.update(m,n,_))}function f(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,_);let p=0;for(let c=0;c<_;c++)p+=m[c];t.update(p,n,1)}function u(d,m,_,g){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let c=0;c<d.length;c++)l(d[c]/o,m[c],g[c]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,g,0,_);let c=0;for(let y=0;y<_;y++)c+=m[y]*g[y];t.update(c,n,1)}}this.setMode=r,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Hp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Wp(i,e,t){let n=new WeakMap,r=new ft;function s(o,a,h){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],c=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let v=a.attributes.position.count*x,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*A*4*u),T=new fi(E,v,A,u);T.type=gn,T.needsUpdate=!0;let R=x*4;for(let b=0;b<u;b++){let C=p[b],D=c[b],F=y[b],O=v*A*4*b;for(let k=0;k<C.count;k++){let z=k*R;m===!0&&(r.fromBufferAttribute(C,k),E[O+z+0]=r.x,E[O+z+1]=r.y,E[O+z+2]=r.z,E[O+z+3]=0),_===!0&&(r.fromBufferAttribute(D,k),E[O+z+4]=r.x,E[O+z+5]=r.y,E[O+z+6]=r.z,E[O+z+7]=0),g===!0&&(r.fromBufferAttribute(F,k),E[O+z+8]=r.x,E[O+z+9]=r.y,E[O+z+10]=r.z,E[O+z+11]=F.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new Ge(v,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let _=a.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Xp(i,e,t,n){let r=new WeakMap;function s(h){let l=n.render.frame,f=h.geometry,u=e.get(h,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(h){let l=h.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var uh=new Et,Yc=new vi(1,1),fh=new fi,dh=new Qi,ph=new zr,Zc=[],Jc=[],$c=new Float32Array(16),Kc=new Float32Array(9),jc=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Zc[r];if(s===void 0&&(s=new Float32Array(r),Zc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ho(i,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function $p(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),yt(t,n)}}function Kp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),yt(t,n)}}function jp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),yt(t,n)}}function Qp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function am(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Yc.compareFunction=Xa,s=Yc):s=uh,t.setTexture2D(e||s,r)}function lm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||dh,r)}function cm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ph,r)}function hm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||fh,r)}function um(i){switch(i){case 5126:return qp;case 35664:return Yp;case 35665:return Zp;case 35666:return Jp;case 35674:return $p;case 35675:return Kp;case 35676:return jp;case 5124:case 35670:return Qp;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return rm;case 36295:return sm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}function fm(i,e){i.uniform1fv(this.addr,e)}function dm(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function pm(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function mm(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function gm(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vm(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xm(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _m(i,e){i.uniform1iv(this.addr,e)}function ym(i,e){i.uniform2iv(this.addr,e)}function Mm(i,e){i.uniform3iv(this.addr,e)}function bm(i,e){i.uniform4iv(this.addr,e)}function Sm(i,e){i.uniform1uiv(this.addr,e)}function wm(i,e){i.uniform2uiv(this.addr,e)}function Tm(i,e){i.uniform3uiv(this.addr,e)}function Em(i,e){i.uniform4uiv(this.addr,e)}function Am(i,e,t){let n=this.cache,r=e.length,s=Ho(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||uh,s[o])}function Cm(i,e,t){let n=this.cache,r=e.length,s=Ho(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||dh,s[o])}function Rm(i,e,t){let n=this.cache,r=e.length,s=Ho(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ph,s[o])}function Im(i,e,t){let n=this.cache,r=e.length,s=Ho(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||fh,s[o])}function Pm(i){switch(i){case 5126:return fm;case 35664:return dm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return xm;case 5124:case 35670:return _m;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return bm;case 5125:return Sm;case 36294:return wm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Im}}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=um(t.type)}},ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pm(t.type)}},al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},rl=/(\w+)(\])?(\[|\.)?/g;function Qc(i,e){i.seq.push(e),i.map[e.id]=e}function Dm(i,e,t){let n=i.name,r=n.length;for(rl.lastIndex=0;;){let s=rl.exec(n),o=rl.lastIndex,a=s[1],h=s[2]==="]",l=s[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===r){Qc(t,l===void 0?new sl(a,i,e):new ol(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new al(a),Qc(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Dm(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function eh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lm=37297,Um=0;function Fm(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var th=new Je;function Nm(i){tt._getMatrix(th,tt.workingColorSpace,i);let e=`mat3( ${th.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Fm(i.getShaderSource(e),a)}else return s}function Om(i,e){let t=Nm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bm(i,e){let t;switch(e){case xc:t="Linear";break;case _c:t="Reinhard";break;case yc:t="Cineon";break;case Mc:t="ACESFilmic";break;case js:t="AgX";break;case Sc:t="Neutral";break;case bc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ko=new L;function zm(){tt.getLuminanceCoefficients(ko);let i=ko.x.toFixed(4),e=ko.y.toFixed(4),t=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Vm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Kr(i){return i!==""}function ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(Hm,Xm)}var Wm=new Map;function Xm(i,e){let t=$e[e];if(t===void 0){let n=Wm.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ll(t)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(i){return i.replace(qm,Ym)}function Ym(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function oh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Da?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Jm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mi:case bi:e="ENVMAP_TYPE_CUBE";break;case Xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $m(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bi&&(e="ENVMAP_MODE_REFRACTION"),e}function Km(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Na:e="ENVMAP_BLENDING_MULTIPLY";break;case gc:e="ENVMAP_BLENDING_MIX";break;case vc:e="ENVMAP_BLENDING_ADD";break}return e}function jm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qm(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,h=Zm(t),l=Jm(t),f=$m(t),u=Km(t),d=jm(t),m=km(t),_=Vm(s),g=r.createProgram(),p,c,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Kr).join(`
`),p.length>0&&(p+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Kr).join(`
`),c.length>0&&(c+=`
`)):(p=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),c=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?$e.tonemapping_pars_fragment:"",t.toneMapping!==zn?Bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Om("linearToOutputTexel",t.outputColorSpace),zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),o=ll(o),o=ih(o,t),o=rh(o,t),a=ll(a),a=ih(a,t),a=rh(a,t),o=sh(o),a=sh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,c=["#define varying in",t.glslVersion===qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let x=y+p+o,v=y+c+a,A=eh(r,r.VERTEX_SHADER,x),E=eh(r,r.FRAGMENT_SHADER,v);r.attachShader(g,A),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(g)||"",F=r.getShaderInfoLog(A)||"",O=r.getShaderInfoLog(E)||"",k=D.trim(),z=F.trim(),$=O.trim(),V=!0,ee=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,A,E);else{let te=nh(r,A,"vertex"),de=nh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+te+`
`+de)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||$==="")&&(ee=!1);ee&&(C.diagnostics={runnable:V,programLog:k,vertexShader:{log:z,prefix:p},fragmentShader:{log:$,prefix:c}})}r.deleteShader(A),r.deleteShader(E),R=new pr(r,g),M=Gm(r,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,Lm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Um++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=E,this}var eg=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hl(e),t.set(e,n)),n}},hl=class{constructor(e){this.id=eg++,this.code=e,this.usedTimes=0}};function tg(i,e,t,n,r,s,o){let a=new er,h=new cl,l=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,C,D,F){let O=D.fog,k=F.geometry,z=M.isMeshStandardMaterial?D.environment:null,$=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),V=$&&$.mapping===Xr?$.image.height:null,ee=_[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,de=te!==void 0?te.length:0,he=0;k.morphAttributes.position!==void 0&&(he=1),k.morphAttributes.normal!==void 0&&(he=2),k.morphAttributes.color!==void 0&&(he=3);let Pe,ze,De,Y;if(ee){let et=En[ee];Pe=et.vertexShader,ze=et.fragmentShader}else Pe=M.vertexShader,ze=M.fragmentShader,h.update(M),De=h.getVertexShaderID(M),Y=h.getFragmentShaderID(M);let W=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ge=F.isInstancedMesh===!0,fe=F.isBatchedMesh===!0,Ne=!!M.map,qe=!!M.matcap,P=!!$,Ye=!!M.aoMap,Oe=!!M.lightMap,Le=!!M.bumpMap,Se=!!M.normalMap,be=!!M.displacementMap,ne=!!M.emissiveMap,pe=!!M.metalnessMap,Ve=!!M.roughnessMap,Ze=M.anisotropy>0,I=M.clearcoat>0,w=M.dispersion>0,X=M.iridescence>0,Z=M.sheen>0,j=M.transmission>0,J=Ze&&!!M.anisotropyMap,we=I&&!!M.clearcoatMap,ue=I&&!!M.clearcoatNormalMap,Ce=I&&!!M.clearcoatRoughnessMap,Re=X&&!!M.iridescenceMap,re=X&&!!M.iridescenceThicknessMap,xe=Z&&!!M.sheenColorMap,Ee=Z&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,ae=!!M.specularColorMap,He=!!M.specularIntensityMap,B=j&&!!M.transmissionMap,le=j&&!!M.thicknessMap,ve=!!M.gradientMap,Te=!!M.alphaMap,ie=M.alphaTest>0,Q=!!M.alphaHash,Ae=!!M.extensions,Xe=zn;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let ot={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:ze,defines:M.defines,customVertexShaderID:De,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:fe,batchingColor:fe&&F._colorsTexture!==null,instancing:ge,instancingColor:ge&&F.instanceColor!==null,instancingMorph:ge&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ui,alphaToCoverage:!!M.alphaToCoverage,map:Ne,matcap:qe,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:V,aoMap:Ye,lightMap:Oe,bumpMap:Le,normalMap:Se,displacementMap:d&&be,emissiveMap:ne,normalMapObjectSpace:Se&&M.normalMapType===Cc,normalMapTangentSpace:Se&&M.normalMapType===Ac,metalnessMap:pe,roughnessMap:Ve,anisotropy:Ze,anisotropyMap:J,clearcoat:I,clearcoatMap:we,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:w,iridescence:X,iridescenceMap:Re,iridescenceThicknessMap:re,sheen:Z,sheenColorMap:xe,sheenRoughnessMap:Ee,specularMap:Ie,specularColorMap:ae,specularIntensityMap:He,transmission:j,transmissionMap:B,thicknessMap:le,gradientMap:ve,opaque:M.transparent===!1&&M.blending===li&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:ie,alphaHash:Q,combine:M.combine,mapUv:Ne&&g(M.map.channel),aoMapUv:Ye&&g(M.aoMap.channel),lightMapUv:Oe&&g(M.lightMap.channel),bumpMapUv:Le&&g(M.bumpMap.channel),normalMapUv:Se&&g(M.normalMap.channel),displacementMapUv:be&&g(M.displacementMap.channel),emissiveMapUv:ne&&g(M.emissiveMap.channel),metalnessMapUv:pe&&g(M.metalnessMap.channel),roughnessMapUv:Ve&&g(M.roughnessMap.channel),anisotropyMapUv:J&&g(M.anisotropyMap.channel),clearcoatMapUv:we&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(M.sheenRoughnessMap.channel),specularMapUv:Ie&&g(M.specularMap.channel),specularColorMapUv:ae&&g(M.specularColorMap.channel),specularIntensityMapUv:He&&g(M.specularIntensityMap.channel),transmissionMapUv:B&&g(M.transmissionMap.channel),thicknessMapUv:le&&g(M.thicknessMap.channel),alphaMapUv:Te&&g(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Se||Ze),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ne||Te),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:he,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ne&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:ne&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===sn,flipSided:M.side===Ct,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function c(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(b,M),x(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=_[M.type],C;if(b){let D=En[b];C=zc.clone(D.uniforms)}else C=M.uniforms;return C}function A(M,b){let C;for(let D=0,F=f.length;D<F;D++){let O=f[D];if(O.cacheKey===b){C=O,++C.usedTimes;break}}return C===void 0&&(C=new Qm(i,b,M,s),f.push(C)),C}function E(M){if(--M.usedTimes===0){let b=f.indexOf(M);f[b]=f[f.length-1],f.pop(),M.destroy()}}function T(M){h.remove(M)}function R(){h.dispose()}return{getParameters:p,getProgramCacheKey:c,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:f,dispose:R}}function ng(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,h){i.get(o)[a]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ah(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,m,_,g,p){let c=i[e];return c===void 0?(c={id:u.id,object:u,geometry:d,material:m,groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[e]=c):(c.id=u.id,c.object=u,c.geometry=d,c.material=m,c.groupOrder=_,c.renderOrder=u.renderOrder,c.z=g,c.group=p),e++,c}function a(u,d,m,_,g,p){let c=o(u,d,m,_,g,p);m.transmission>0?n.push(c):m.transparent===!0?r.push(c):t.push(c)}function h(u,d,m,_,g,p){let c=o(u,d,m,_,g,p);m.transmission>0?n.unshift(c):m.transparent===!0?r.unshift(c):t.unshift(c)}function l(u,d){t.length>1&&t.sort(u||ig),n.length>1&&n.sort(d||ah),r.length>1&&r.sort(d||ah)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:h,finish:f,sort:l}}function rg(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new lh,i.set(n,[o])):r>=s.length?(o=new lh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new nt};break;case"SpotLight":t={position:new L,direction:new L,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ag=0;function lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cg(i){let e=new sg,t=og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let r=new L,s=new je,o=new je;function a(l){let f=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,_=0,g=0,p=0,c=0,y=0,x=0,v=0,A=0,E=0,T=0;l.sort(lg);for(let M=0,b=l.length;M<b;M++){let C=l[M],D=C.color,F=C.intensity,O=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=D.r*F,u+=D.g*F,d+=D.b*F;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],F);T++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=C.shadow.matrix,y++}n.directional[m]=z,m++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar(F),z.distance=O,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[g]=z;let $=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,$.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[g]=$.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=k,v++}g++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(D).multiplyScalar(F),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=z,p++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[_]=V,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=C.shadow.matrix,x++}n.point[_]=z,_++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(F),z.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[c]=z,c++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==c||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=c,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=m,R.pointLength=_,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=c,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=A,R.numLightProbes=T,n.version=ag++)}function h(l,f){let u=0,d=0,m=0,_=0,g=0,p=f.matrixWorldInverse;for(let c=0,y=l.length;c<y;c++){let x=l[c];if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),u++}else if(x.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:a,setupView:h,state:n}}function ch(i){let e=new cg(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function h(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:h,pushLight:s,pushShadow:o}}function hg(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new ch(i),e.set(r,[a])):s>=o.length?(a=new ch(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dg(i,e,t){let n=new Nn,r=new Ge,s=new Ge,o=new ft,a=new Ls({depthPacking:Ec}),h=new Us,l={},f=t.maxTextureSize,u={[mn]:Ct,[Ct]:mn,[sn]:sn},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:ug,fragmentShader:fg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Bt;_.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new vt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let c=this.type;this.render=function(E,T,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=c!==wn&&this.type===wn,O=c===wn&&this.type!==wn;for(let k=0,z=E.length;k<z;k++){let $=E[k],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let ee=V.getFrameExtents();if(r.multiply(ee),s.copy(V.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ee.x),r.x=s.x*ee.x,V.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ee.y),r.y=s.y*ee.y,V.mapSize.y=s.y)),V.map===null||F===!0||O===!0){let de=this.type!==wn?{minFilter:wt,magFilter:wt}:{};V.map!==null&&V.map.dispose(),V.map=new Vt(r.x,r.y,de),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let te=V.getViewportCount();for(let de=0;de<te;de++){let he=V.getViewport(de);o.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),D.viewport(o),V.updateMatrices($,de),n=V.getFrustum(),v(T,R,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===wn&&y(V,R),V.needsUpdate=!1}c=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,C)};function y(E,T){let R=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vt(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,g,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,R,m,g,null)}function x(E,T,R,M){let b=null,C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?h:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=b.uuid,F=T.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let k=O[F];k===void 0&&(k=b.clone(),O[F]=k,T.addEventListener("dispose",A)),b=k}if(b.visible=T.visible,b.wireframe=T.wireframe,M===wn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=R}return b}function v(E,T,R,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let F=e.update(E),O=E.material;if(Array.isArray(O)){let k=F.groups;for(let z=0,$=k.length;z<$;z++){let V=k[z],ee=O[V.materialIndex];if(ee&&ee.visible){let te=x(E,ee,M,b);E.onBeforeShadow(i,E,T,R,F,te,V),i.renderBufferDirect(R,null,F,te,E,V),E.onAfterShadow(i,E,T,R,F,te,V)}}}else if(O.visible){let k=x(E,O,M,b);E.onBeforeShadow(i,E,T,R,F,k,null),i.renderBufferDirect(R,null,F,k,E,null),E.onAfterShadow(i,E,T,R,F,k,null)}}let D=E.children;for(let F=0,O=D.length;F<O;F++)v(D[F],T,R,M,b)}function A(E){E.target.removeEventListener("dispose",A);for(let R in l){let M=l[R],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var pg={[Xs]:qs,[Ys]:$s,[Zs]:Ks,[ci]:Js,[qs]:Xs,[$s]:Ys,[Ks]:Zs,[Js]:ci};function mg(i,e){function t(){let B=!1,le=new ft,ve=null,Te=new ft(0,0,0,0);return{setMask:function(ie){ve!==ie&&!B&&(i.colorMask(ie,ie,ie,ie),ve=ie)},setLocked:function(ie){B=ie},setClear:function(ie,Q,Ae,Xe,ot){ot===!0&&(ie*=Xe,Q*=Xe,Ae*=Xe),le.set(ie,Q,Ae,Xe),Te.equals(le)===!1&&(i.clearColor(ie,Q,Ae,Xe),Te.copy(le))},reset:function(){B=!1,ve=null,Te.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,ve=null,Te=null,ie=null;return{setReversed:function(Q){if(le!==Q){let Ae=e.get("EXT_clip_control");Q?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),le=Q;let Xe=ie;ie=null,this.setClear(Xe)}},getReversed:function(){return le},setTest:function(Q){Q?W(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Q){ve!==Q&&!B&&(i.depthMask(Q),ve=Q)},setFunc:function(Q){if(le&&(Q=pg[Q]),Te!==Q){switch(Q){case Xs:i.depthFunc(i.NEVER);break;case qs:i.depthFunc(i.ALWAYS);break;case Ys:i.depthFunc(i.LESS);break;case ci:i.depthFunc(i.LEQUAL);break;case Zs:i.depthFunc(i.EQUAL);break;case Js:i.depthFunc(i.GEQUAL);break;case $s:i.depthFunc(i.GREATER);break;case Ks:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Q}},setLocked:function(Q){B=Q},setClear:function(Q){ie!==Q&&(le&&(Q=1-Q),i.clearDepth(Q),ie=Q)},reset:function(){B=!1,ve=null,Te=null,ie=null,le=!1}}}function r(){let B=!1,le=null,ve=null,Te=null,ie=null,Q=null,Ae=null,Xe=null,ot=null;return{setTest:function(et){B||(et?W(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(et){le!==et&&!B&&(i.stencilMask(et),le=et)},setFunc:function(et,zt,Wt){(ve!==et||Te!==zt||ie!==Wt)&&(i.stencilFunc(et,zt,Wt),ve=et,Te=zt,ie=Wt)},setOp:function(et,zt,Wt){(Q!==et||Ae!==zt||Xe!==Wt)&&(i.stencilOp(et,zt,Wt),Q=et,Ae=zt,Xe=Wt)},setLocked:function(et){B=et},setClear:function(et){ot!==et&&(i.clearStencil(et),ot=et)},reset:function(){B=!1,le=null,ve=null,Te=null,ie=null,Q=null,Ae=null,Xe=null,ot=null}}}let s=new t,o=new n,a=new r,h=new WeakMap,l=new WeakMap,f={},u={},d=new WeakMap,m=[],_=null,g=!1,p=null,c=null,y=null,x=null,v=null,A=null,E=null,T=new nt(0,0,0),R=0,M=!1,b=null,C=null,D=null,F=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=$>=2);let ee=null,te={},de=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Pe=new ft().fromArray(de),ze=new ft().fromArray(he);function De(B,le,ve,Te){let ie=new Uint8Array(4),Q=i.createTexture();i.bindTexture(B,Q),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ve;Ae++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(le+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return Q}let Y={};Y[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(ci),Le(!1),Se(Pa),W(i.CULL_FACE),Ye(Bn);function W(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function se(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function ge(B,le){return u[B]!==le?(i.bindFramebuffer(B,le),u[B]=le,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function fe(B,le){let ve=m,Te=!1;if(B){ve=d.get(le),ve===void 0&&(ve=[],d.set(le,ve));let ie=B.textures;if(ve.length!==ie.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Ae=ie.length;Q<Ae;Q++)ve[Q]=i.COLOR_ATTACHMENT0+Q;ve.length=ie.length,Te=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Te=!0);Te&&i.drawBuffers(ve)}function Ne(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let qe={[$n]:i.FUNC_ADD,[Ql]:i.FUNC_SUBTRACT,[ec]:i.FUNC_REVERSE_SUBTRACT};qe[tc]=i.MIN,qe[nc]=i.MAX;let P={[ic]:i.ZERO,[rc]:i.ONE,[sc]:i.SRC_COLOR,[Es]:i.SRC_ALPHA,[uc]:i.SRC_ALPHA_SATURATE,[cc]:i.DST_COLOR,[ac]:i.DST_ALPHA,[oc]:i.ONE_MINUS_SRC_COLOR,[As]:i.ONE_MINUS_SRC_ALPHA,[hc]:i.ONE_MINUS_DST_COLOR,[lc]:i.ONE_MINUS_DST_ALPHA,[fc]:i.CONSTANT_COLOR,[dc]:i.ONE_MINUS_CONSTANT_COLOR,[pc]:i.CONSTANT_ALPHA,[mc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(B,le,ve,Te,ie,Q,Ae,Xe,ot,et){if(B===Bn){g===!0&&(se(i.BLEND),g=!1);return}if(g===!1&&(W(i.BLEND),g=!0),B!==jl){if(B!==p||et!==M){if((c!==$n||v!==$n)&&(i.blendEquation(i.FUNC_ADD),c=$n,v=$n),et)switch(B){case li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.ONE,i.ONE);break;case Ua:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ua:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,x=null,A=null,E=null,T.set(0,0,0),R=0,p=B,M=et}return}ie=ie||le,Q=Q||ve,Ae=Ae||Te,(le!==c||ie!==v)&&(i.blendEquationSeparate(qe[le],qe[ie]),c=le,v=ie),(ve!==y||Te!==x||Q!==A||Ae!==E)&&(i.blendFuncSeparate(P[ve],P[Te],P[Q],P[Ae]),y=ve,x=Te,A=Q,E=Ae),(Xe.equals(T)===!1||ot!==R)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ot),T.copy(Xe),R=ot),p=B,M=!1}function Oe(B,le){B.side===sn?se(i.CULL_FACE):W(i.CULL_FACE);let ve=B.side===Ct;le&&(ve=!ve),Le(ve),B.blending===li&&B.transparent===!1?Ye(Bn):Ye(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let Te=B.stencilWrite;a.setTest(Te),Te&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ne(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function Se(B){B!==Jl?(W(i.CULL_FACE),B!==C&&(B===Pa?i.cullFace(i.BACK):B===$l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),C=B}function be(B){B!==D&&(z&&i.lineWidth(B),D=B)}function ne(B,le,ve){B?(W(i.POLYGON_OFFSET_FILL),(F!==le||O!==ve)&&(i.polygonOffset(le,ve),F=le,O=ve)):se(i.POLYGON_OFFSET_FILL)}function pe(B){B?W(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Ve(B){B===void 0&&(B=i.TEXTURE0+k-1),ee!==B&&(i.activeTexture(B),ee=B)}function Ze(B,le,ve){ve===void 0&&(ee===null?ve=i.TEXTURE0+k-1:ve=ee);let Te=te[ve];Te===void 0&&(Te={type:void 0,texture:void 0},te[ve]=Te),(Te.type!==B||Te.texture!==le)&&(ee!==ve&&(i.activeTexture(ve),ee=ve),i.bindTexture(B,le||Y[B]),Te.type=B,Te.texture=le)}function I(){let B=te[ee];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(B){Pe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Pe.copy(B))}function Ee(B){ze.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ze.copy(B))}function Ie(B,le){let ve=l.get(le);ve===void 0&&(ve=new WeakMap,l.set(le,ve));let Te=ve.get(B);Te===void 0&&(Te=i.getUniformBlockIndex(le,B.name),ve.set(B,Te))}function ae(B,le){let Te=l.get(le).get(B);h.get(le)!==Te&&(i.uniformBlockBinding(le,Te,B.__bindingPointIndex),h.set(le,Te))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ee=null,te={},u={},d=new WeakMap,m=[],_=null,g=!1,p=null,c=null,y=null,x=null,v=null,A=null,E=null,T=new nt(0,0,0),R=0,M=!1,b=null,C=null,D=null,F=null,O=null,Pe.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:se,bindFramebuffer:ge,drawBuffers:fe,useProgram:Ne,setBlending:Ye,setMaterial:Oe,setFlipSided:Le,setCullFace:Se,setLineWidth:be,setPolygonOffset:ne,setScissorTest:pe,activeTexture:Ve,bindTexture:Ze,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Re,texImage3D:re,updateUBOMapping:Ie,uniformBlockBinding:ae,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:J,compressedTexSubImage3D:we,scissor:xe,viewport:Ee,reset:He}}function gg(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,f=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,w){return m?new OffscreenCanvas(I,w):Fr("canvas")}function g(I,w,X){let Z=1,j=Ze(I);if((j.width>X||j.height>X)&&(Z=X/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Z*j.width),we=Math.floor(Z*j.height);u===void 0&&(u=_(J,we));let ue=w?_(J,we):u;return ue.width=J,ue.height=we,ue.getContext("2d").drawImage(I,0,0,J,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+J+"x"+we+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function p(I){return I.generateMipmaps}function c(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,w,X,Z,j=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=w;if(w===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),w===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let we=j?Lr:tt.getTransfer(Z);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=we===st?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(I,w){let X;return I?w===null||w===Tn||w===lr?X=i.DEPTH24_STENCIL8:w===gn?X=i.DEPTH32F_STENCIL8:w===ar&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Tn||w===lr?X=i.DEPTH_COMPONENT24:w===gn?X=i.DEPTH_COMPONENT32F:w===ar&&(X=i.DEPTH_COMPONENT16),X}function A(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==wt&&I.minFilter!==gt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=I.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&f.delete(w)}function T(I){let w=I.target;w.removeEventListener("dispose",T),b(w)}function R(I){let w=n.get(I);if(w.__webglInit===void 0)return;let X=I.source,Z=d.get(X);if(Z){let j=Z[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(I),Object.keys(Z).length===0&&d.delete(X)}n.remove(I)}function M(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let X=I.source,Z=d.get(X);delete Z[w.__cacheKey],o.memory.textures--}function b(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let j=0;j<w.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(w.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=I.textures;for(let Z=0,j=X.length;Z<j;Z++){let J=n.get(X[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(X[Z])}n.remove(I)}let C=0;function D(){C=0}function F(){let I=C;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),C+=1,I}function O(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function k(I,w){let X=n.get(I);if(I.isVideoTexture&&pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function z(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Y(X,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function $(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Y(X,I,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function V(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){W(X,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let ee={[hi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Cs]:i.MIRRORED_REPEAT},te={[wt]:i.NEAREST,[wc]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[on]:i.LINEAR_MIPMAP_LINEAR},de={[Rc]:i.NEVER,[Fc]:i.ALWAYS,[Ic]:i.LESS,[Xa]:i.LEQUAL,[Pc]:i.EQUAL,[Uc]:i.GEQUAL,[Dc]:i.GREATER,[Lc]:i.NOTEQUAL};function he(I,w){if(w.type===gn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===gt||w.magFilter===to||w.magFilter===qr||w.magFilter===on||w.minFilter===gt||w.minFilter===to||w.minFilter===qr||w.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ee[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ee[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ee[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,te[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,te[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,de[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wt||w.minFilter!==qr&&w.minFilter!==on||w.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pe(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));let Z=w.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let J=O(w);if(J!==I.__cacheKey){j[J]===void 0&&(j[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),j[J].usedTimes++;let we=j[I.__cacheKey];we!==void 0&&(j[I.__cacheKey].usedTimes--,we.usedTimes===0&&M(w)),I.__cacheKey=J,I.__webglTexture=j[J].texture}return X}function ze(I,w,X){return Math.floor(Math.floor(I/X)/w)}function De(I,w,X,Z){let J=I.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,Z,w.data);else{J.sort((re,xe)=>re.start-xe.start);let we=0;for(let re=1;re<J.length;re++){let xe=J[we],Ee=J[re],Ie=xe.start+xe.count,ae=ze(Ee.start,w.width,4),He=ze(xe.start,w.width,4);Ee.start<=Ie+1&&ae===He&&ze(Ee.start+Ee.count-1,w.width,4)===ae?xe.count=Math.max(xe.count,Ee.start+Ee.count-xe.start):(++we,J[we]=Ee)}J.length=we+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let re=0,xe=J.length;re<xe;re++){let Ee=J[re],Ie=Math.floor(Ee.start/4),ae=Math.ceil(Ee.count/4),He=Ie%w.width,B=Math.floor(Ie/w.width),le=ae,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,He,B,le,ve,X,Z,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Y(I,w,X){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);let j=Pe(I,w),J=w.source;t.bindTexture(Z,I.__webglTexture,i.TEXTURE0+X);let we=n.get(J);if(J.version!==we.__version||j===!0){t.activeTexture(i.TEXTURE0+X);let ue=tt.getPrimaries(tt.workingColorSpace),Ce=w.colorSpace===vn?null:tt.getPrimaries(w.colorSpace),Re=w.colorSpace===vn||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let re=g(w.image,!1,r.maxTextureSize);re=Ve(w,re);let xe=s.convert(w.format,w.colorSpace),Ee=s.convert(w.type),Ie=x(w.internalFormat,xe,Ee,w.colorSpace,w.isVideoTexture);he(Z,w);let ae,He=w.mipmaps,B=w.isVideoTexture!==!0,le=we.__version===void 0||j===!0,ve=J.dataReady,Te=A(w,re);if(w.isDepthTexture)Ie=v(w.format===cr,w.type),le&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ie,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ie,re.width,re.height,0,xe,Ee,null));else if(w.isDataTexture)if(He.length>0){B&&le&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,He[0].width,He[0].height);for(let ie=0,Q=He.length;ie<Q;ie++)ae=He[ie],B?ve&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ae.width,ae.height,xe,Ee,ae.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,ae.width,ae.height,0,xe,Ee,ae.data);w.generateMipmaps=!1}else B?(le&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,re.width,re.height),ve&&De(w,re,xe,Ee)):t.texImage2D(i.TEXTURE_2D,0,Ie,re.width,re.height,0,xe,Ee,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){B&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,He[0].width,He[0].height,re.depth);for(let ie=0,Q=He.length;ie<Q;ie++)if(ae=He[ie],w.format!==ln)if(xe!==null)if(B){if(ve)if(w.layerUpdates.size>0){let Ae=ja(ae.width,ae.height,w.format,w.type);for(let Xe of w.layerUpdates){let ot=ae.data.subarray(Xe*Ae/ae.data.BYTES_PER_ELEMENT,(Xe+1)*Ae/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Xe,ae.width,ae.height,1,xe,ot)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ae.width,ae.height,re.depth,xe,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,ae.width,ae.height,re.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ae.width,ae.height,re.depth,xe,Ee,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,ae.width,ae.height,re.depth,0,xe,Ee,ae.data)}else{B&&le&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,He[0].width,He[0].height);for(let ie=0,Q=He.length;ie<Q;ie++)ae=He[ie],w.format!==ln?xe!==null?B?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ae.width,ae.height,xe,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ie,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ve&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ae.width,ae.height,xe,Ee,ae.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,ae.width,ae.height,0,xe,Ee,ae.data)}else if(w.isDataArrayTexture)if(B){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,re.width,re.height,re.depth),ve)if(w.layerUpdates.size>0){let ie=ja(re.width,re.height,w.format,w.type);for(let Q of w.layerUpdates){let Ae=re.data.subarray(Q*ie/re.data.BYTES_PER_ELEMENT,(Q+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,xe,Ee,Ae)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Ee,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,re.width,re.height,re.depth,0,xe,Ee,re.data);else if(w.isData3DTexture)B?(le&&t.texStorage3D(i.TEXTURE_3D,Te,Ie,re.width,re.height,re.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Ee,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,re.width,re.height,re.depth,0,xe,Ee,re.data);else if(w.isFramebufferTexture){if(le)if(B)t.texStorage2D(i.TEXTURE_2D,Te,Ie,re.width,re.height);else{let ie=re.width,Q=re.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Ie,ie,Q,0,xe,Ee,null),ie>>=1,Q>>=1}}else if(He.length>0){if(B&&le){let ie=Ze(He[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ie,ie.width,ie.height)}for(let ie=0,Q=He.length;ie<Q;ie++)ae=He[ie],B?ve&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,xe,Ee,ae):t.texImage2D(i.TEXTURE_2D,ie,Ie,xe,Ee,ae);w.generateMipmaps=!1}else if(B){if(le){let ie=Ze(re);t.texStorage2D(i.TEXTURE_2D,Te,Ie,ie.width,ie.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Ee,re)}else t.texImage2D(i.TEXTURE_2D,0,Ie,xe,Ee,re);p(w)&&c(Z),we.__version=J.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function W(I,w,X){if(w.image.length!==6)return;let Z=Pe(I,w),j=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let J=n.get(j);if(j.version!==J.__version||Z===!0){t.activeTexture(i.TEXTURE0+X);let we=tt.getPrimaries(tt.workingColorSpace),ue=w.colorSpace===vn?null:tt.getPrimaries(w.colorSpace),Ce=w.colorSpace===vn||we===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Re=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let Q=0;Q<6;Q++)!Re&&!re?xe[Q]=g(w.image[Q],!0,r.maxCubemapSize):xe[Q]=re?w.image[Q].image:w.image[Q],xe[Q]=Ve(w,xe[Q]);let Ee=xe[0],Ie=s.convert(w.format,w.colorSpace),ae=s.convert(w.type),He=x(w.internalFormat,Ie,ae,w.colorSpace),B=w.isVideoTexture!==!0,le=J.__version===void 0||Z===!0,ve=j.dataReady,Te=A(w,Ee);he(i.TEXTURE_CUBE_MAP,w);let ie;if(Re){B&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,He,Ee.width,Ee.height);for(let Q=0;Q<6;Q++){ie=xe[Q].mipmaps;for(let Ae=0;Ae<ie.length;Ae++){let Xe=ie[Ae];w.format!==ln?Ie!==null?B?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Xe.width,Xe.height,Ie,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,He,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Xe.width,Xe.height,Ie,ae,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,He,Xe.width,Xe.height,0,Ie,ae,Xe.data)}}}else{if(ie=w.mipmaps,B&&le){ie.length>0&&Te++;let Q=Ze(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,He,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){B?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xe[Q].width,xe[Q].height,Ie,ae,xe[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,xe[Q].width,xe[Q].height,0,Ie,ae,xe[Q].data);for(let Ae=0;Ae<ie.length;Ae++){let ot=ie[Ae].image[Q].image;B?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,ot.width,ot.height,Ie,ae,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,He,ot.width,ot.height,0,Ie,ae,ot.data)}}else{B?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ie,ae,xe[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,Ie,ae,xe[Q]);for(let Ae=0;Ae<ie.length;Ae++){let Xe=ie[Ae];B?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,Ie,ae,Xe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,He,Ie,ae,Xe.image[Q])}}}p(w)&&c(i.TEXTURE_CUBE_MAP),J.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function se(I,w,X,Z,j,J){let we=s.convert(X.format,X.colorSpace),ue=s.convert(X.type),Ce=x(X.internalFormat,we,ue,X.colorSpace),Re=n.get(w),re=n.get(X);if(re.__renderTarget=w,!Re.__hasExternalTextures){let xe=Math.max(1,w.width>>J),Ee=Math.max(1,w.height>>J);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,J,Ce,xe,Ee,w.depth,0,we,ue,null):t.texImage2D(j,J,Ce,xe,Ee,0,we,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,re.__webglTexture,0,be(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,re.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(I,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let Z=w.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,J=v(w.stencilBuffer,j),we=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=be(w);ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,J,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,I)}else{let Z=w.textures;for(let j=0;j<Z.length;j++){let J=Z[j],we=s.convert(J.format,J.colorSpace),ue=s.convert(J.type),Ce=x(J.internalFormat,we,ue,J.colorSpace),Re=be(w);X&&ne(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ce,w.width,w.height):ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let j=Z.__webglTexture,J=be(w);if(w.depthTexture.format===Ji)ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===cr)ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ne(I){let w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=Z}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?fe(w.__webglFramebuffer[0],I):fe(w.__webglFramebuffer,I)}else if(X){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),ge(w.__webglDepthbuffer[Z],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ge(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(I,w,X){let Z=n.get(I);w!==void 0&&se(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ne(I)}function P(I){let w=I.texture,X=n.get(I),Z=n.get(w);I.addEventListener("dispose",T);let j=I.textures,J=I.isWebGLCubeRenderTarget===!0,we=j.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)X.__webglFramebuffer[ue][Ce]=i.createFramebuffer()}else X.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)X.__webglFramebuffer[ue]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(we)for(let ue=0,Ce=j.length;ue<Ce;ue++){let Re=n.get(j[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ne(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ue=0;ue<j.length;ue++){let Ce=j[ue];X.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ue]);let Re=s.convert(Ce.format,Ce.colorSpace),re=s.convert(Ce.type),xe=x(Ce.internalFormat,Re,re,Ce.colorSpace,I.isXRRenderTarget===!0),Ee=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,xe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,X.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),he(i.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)se(X.__webglFramebuffer[ue][Ce],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else se(X.__webglFramebuffer[ue],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(w)&&c(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ue=0,Ce=j.length;ue<Ce;ue++){let Re=j[ue],re=n.get(Re),xe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,re.__webglTexture),he(xe,Re),se(X.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+ue,xe,0),p(Re)&&c(xe)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),he(ue,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)se(X.__webglFramebuffer[Ce],I,w,i.COLOR_ATTACHMENT0,ue,Ce);else se(X.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ue,0);p(w)&&c(ue),t.unbindTexture()}I.depthBuffer&&Ne(I)}function Ye(I){let w=I.textures;for(let X=0,Z=w.length;X<Z;X++){let j=w[X];if(p(j)){let J=y(I),we=n.get(j).__webglTexture;t.bindTexture(J,we),c(J),t.unbindTexture()}}}let Oe=[],Le=[];function Se(I){if(I.samples>0){if(ne(I)===!1){let w=I.textures,X=I.width,Z=I.height,j=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(I),ue=w.length>1;if(ue)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Ce=I.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let re=n.get(w[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,X,Z,0,0,X,Z,j,i.NEAREST),h===!0&&(Oe.length=0,Le.length=0,Oe.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Oe.push(J),Le.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let re=n.get(w[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function be(I){return Math.min(r.maxSamples,I.samples)}function ne(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(I){let w=o.render.frame;f.get(I)!==w&&(f.set(I,w),I.update())}function Ve(I,w){let X=I.colorSpace,Z=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==ui&&X!==vn&&(tt.getTransfer(X)===st?(Z!==ln||j!==Rt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=qe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ne}function vg(i,e){function t(n,r=vn){let s,o=tt.getTransfer(r);if(n===Rt)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ka)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Va)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ba)return i.BYTE;if(n===za)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===io)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===Ga)return i.ALPHA;if(n===Ha)return i.RGB;if(n===ln)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===hr)return i.RED;if(n===oo)return i.RED_INTEGER;if(n===Wa)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===$r)if(o===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===co||n===ho||n===uo||n===fo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===po||n===mo)return o===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===go)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vo||n===xo||n===_o||n===yo||n===Mo||n===bo||n===So||n===wo||n===To||n===Eo||n===Ao||n===Co||n===Ro||n===Io)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===vo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Do||n===Lo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Po)return o===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===Fo||n===No||n===Oo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Uo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xg=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:xg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fl=class extends Fn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",h=1,l=null,f=null,u=null,d=null,m=null,_=null,g=typeof XRWebGLBinding<"u",p=new ul,c={},y=t.getContextAttributes(),x=null,v=null,A=[],E=[],T=new Ge,R=null,M=new St;M.viewport=new ft;let b=new St;b.viewport=new ft;let C=[M,b],D=new Ws,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let W=A[Y];return W===void 0&&(W=new rr,A[Y]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Y){let W=A[Y];return W===void 0&&(W=new rr,A[Y]=W),W.getGripSpace()},this.getHand=function(Y){let W=A[Y];return W===void 0&&(W=new rr,A[Y]=W),W.getHandSpace()};function k(Y){let W=E.indexOf(Y.inputSource);if(W===-1)return;let se=A[W];se!==void 0&&(se.update(Y.inputSource,Y.frame,l||o),se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<A.length;Y++){let W=E[Y];W!==null&&(E[Y]=null,A[Y].disconnect(W))}F=null,O=null,p.reset();for(let Y in c)delete c[Y];e.setRenderTarget(x),m=null,d=null,u=null,r=null,v=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",z),r.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ge=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?cr:Ji,ge=y.stencil?lr:Tn);let Ne={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Vt(d.textureWidth,d.textureHeight,{format:ln,type:Rt,depthTexture:new vi(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Vt(m.framebufferWidth,m.framebufferHeight,{format:ln,type:Rt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Y){for(let W=0;W<Y.removed.length;W++){let se=Y.removed[W],ge=E.indexOf(se);ge>=0&&(E[ge]=null,A[ge].disconnect(se))}for(let W=0;W<Y.added.length;W++){let se=Y.added[W],ge=E.indexOf(se);if(ge===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=E.length){E.push(se),ge=Ne;break}else if(E[Ne]===null){E[Ne]=se,ge=Ne;break}if(ge===-1)break}let fe=A[ge];fe&&fe.connect(se)}}let V=new L,ee=new L;function te(Y,W,se){V.setFromMatrixPosition(W.matrixWorld),ee.setFromMatrixPosition(se.matrixWorld);let ge=V.distanceTo(ee),fe=W.projectionMatrix.elements,Ne=se.projectionMatrix.elements,qe=fe[14]/(fe[10]-1),P=fe[14]/(fe[10]+1),Ye=(fe[9]+1)/fe[5],Oe=(fe[9]-1)/fe[5],Le=(fe[8]-1)/fe[0],Se=(Ne[8]+1)/Ne[0],be=qe*Le,ne=qe*Se,pe=ge/(-Le+Se),Ve=pe*-Le;if(W.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ve),Y.translateZ(pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),fe[10]===-1)Y.projectionMatrix.copy(W.projectionMatrix),Y.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Ze=qe+pe,I=P+pe,w=be-Ve,X=ne+(ge-Ve),Z=Ye*P/I*Ze,j=Oe*P/I*Ze;Y.projectionMatrix.makePerspective(w,X,Z,j,Ze,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function de(Y,W){W===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(W.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let W=Y.near,se=Y.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(se=p.depthFar)),D.near=b.near=M.near=W,D.far=b.far=M.far=se,(F!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,O=D.far),D.layers.mask=Y.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let ge=Y.parent,fe=D.cameras;de(D,ge);for(let Ne=0;Ne<fe.length;Ne++)de(fe[Ne],ge);fe.length===2?te(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),he(Y,D,ge)};function he(Y,W,se){se===null?Y.matrix.copy(W.matrixWorld):(Y.matrix.copy(se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(W.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(W.projectionMatrix),Y.projectionMatrixInverse.copy(W.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=$i*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&m===null))return h},this.setFoveation=function(Y){h=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Y){return c[Y]};let Pe=null;function ze(Y,W){if(f=W.getViewerPose(l||o),_=W,f!==null){let se=f.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let ge=!1;se.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let P=0;P<se.length;P++){let Ye=se[P],Oe=null;if(m!==null)Oe=m.getViewport(Ye);else{let Se=u.getViewSubImage(d,Ye);Oe=Se.viewport,P===0&&(e.setRenderTargetTextures(v,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(v))}let Le=C[P];Le===void 0&&(Le=new St,Le.layers.enable(P),Le.viewport=new ft,C[P]=Le),Le.matrix.fromArray(Ye.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ye.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),P===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(Le)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let P=u.getDepthInformation(se[0]);P&&P.isValid&&P.texture&&p.init(P,r.renderState)}if(fe&&fe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<se.length;P++){let Ye=se[P].camera;if(Ye){let Oe=c[Ye];Oe||(Oe=new kr,c[Ye]=Oe);let Le=u.getCameraImage(Ye);Oe.sourceTexture=Le}}}}for(let se=0;se<A.length;se++){let ge=E[se],fe=A[se];ge!==null&&fe!==void 0&&fe.update(ge,W,l||o)}Pe&&Pe(Y,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),_=null}let De=new hh;De.setAnimationLoop(ze),this.setAnimationLoop=function(Y){Pe=Y},this.dispose=function(){}}},Ti=new nn,yg=new je;function Mg(i,e){function t(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function n(p,c){c.color.getRGB(p.fogColor.value,Ja(i)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function r(p,c,y,x,v){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(p,c):c.isMeshToonMaterial?(s(p,c),u(p,c)):c.isMeshPhongMaterial?(s(p,c),f(p,c)):c.isMeshStandardMaterial?(s(p,c),d(p,c),c.isMeshPhysicalMaterial&&m(p,c,v)):c.isMeshMatcapMaterial?(s(p,c),_(p,c)):c.isMeshDepthMaterial?s(p,c):c.isMeshDistanceMaterial?(s(p,c),g(p,c)):c.isMeshNormalMaterial?s(p,c):c.isLineBasicMaterial?(o(p,c),c.isLineDashedMaterial&&a(p,c)):c.isPointsMaterial?h(p,c,y,x):c.isSpriteMaterial?l(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,t(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===Ct&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,t(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===Ct&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,t(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,t(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);let y=e.get(c),x=y.envMap,v=y.envMapRotation;x&&(p.envMap.value=x,Ti.copy(v),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),p.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Ti)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,p.aoMapTransform))}function o(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform))}function a(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function h(p,c,y,x){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*y,p.scale.value=x*.5,c.map&&(p.map.value=c.map,t(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function l(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function f(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function u(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function d(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function m(p,c,y){p.ior.value=c.ior,c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ct&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,c){c.matcap&&(p.matcap.value=c.matcap)}function g(p,c){let y=e.get(c).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function bg(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(y,x){let v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=r[y.id];v===void 0&&(_(y),v=f(y),r[y.id]=v,y.addEventListener("dispose",p));let A=x.program;n.updateUBOMapping(y,A);let E=e.render.frame;s[y.id]!==E&&(d(y),s[y.id]=E)}function f(y){let x=u();y.__bindingPointIndex=x;let v=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=r[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,T=v.length;E<T;E++){let R=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=R.length;M<b;M++){let C=R[M];if(m(C,E,M,A)===!0){let D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],O=0;for(let k=0;k<F.length;k++){let z=F[k],$=g(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+O,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,x,v,A){let E=y.value,T=x+"_"+v;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{let R=A[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function _(y){let x=y.uniforms,v=0,A=16;for(let T=0,R=x.length;T<R;T++){let M=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,C=M.length;b<C;b++){let D=M[b],F=Array.isArray(D.value)?D.value:[D.value];for(let O=0,k=F.length;O<k;O++){let z=F[O],$=g(z),V=v%A,ee=V%$.boundary,te=V+ee;v+=ee,te!==0&&A-te<$.storage&&(v+=A-te),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=$.storage}}}let E=v%A;return E>0&&(v+=A-E),y.__size=v,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){let x=y.target;x.removeEventListener("dispose",p);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function c(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:h,update:l,dispose:c}}var Go=class{constructor(e={}){let{canvas:t=Nc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),g=new Int32Array(4),p=null,c=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Nt;let E=0,T=0,R=null,M=-1,b=null,C=new ft,D=new ft,F=null,O=new nt(0),k=0,z=t.width,$=t.height,V=1,ee=null,te=null,de=new ft(0,0,z,$),he=new ft(0,0,z,$),Pe=!1,ze=new Nn,De=!1,Y=!1,W=new je,se=new L,ge=new ft,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function qe(){return R===null?V:1}let P=n;function Ye(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ie,!1),P===null){let U="webgl2";if(P=Ye(U,S),P===null)throw Ye(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Oe,Le,Se,be,ne,pe,Ve,Ze,I,w,X,Z,j,J,we,ue,Ce,Re,re,xe,Ee,Ie,ae,He;function B(){Oe=new kp(P),Oe.init(),Ie=new vg(P,Oe),Le=new Lp(P,Oe,e,Ie),Se=new mg(P,Oe),Le.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),be=new Hp(P),ne=new ng,pe=new gg(P,Oe,Se,ne,Le,Ie,be),Ve=new Fp(v),Ze=new zp(v),I=new Zu(P),ae=new Pp(P,I),w=new Vp(P,I,be,ae),X=new Xp(P,w,I,be),re=new Wp(P,Le,pe),ue=new Up(ne),Z=new tg(v,Ve,Ze,Oe,Le,ae,ue),j=new Mg(v,ne),J=new rg,we=new hg(Oe),Re=new Ip(v,Ve,Ze,Se,X,m,h),Ce=new dg(v,X,Le),He=new bg(P,be,Le,Se),xe=new Dp(P,Oe,be),Ee=new Gp(P,Oe,be),be.programs=Z.programs,v.capabilities=Le,v.extensions=Oe,v.properties=ne,v.renderLists=J,v.shadowMap=Ce,v.state=Se,v.info=be}B();let le=new fl(v,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(z,$,!1))},this.getSize=function(S){return S.set(z,$)},this.setSize=function(S,U,G=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,$=U,t.width=Math.floor(S*V),t.height=Math.floor(U*V),G===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(z*V,$*V).floor()},this.setDrawingBufferSize=function(S,U,G){z=S,$=U,V=G,t.width=Math.floor(S*G),t.height=Math.floor(U*G),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(de)},this.setViewport=function(S,U,G,q){S.isVector4?de.set(S.x,S.y,S.z,S.w):de.set(S,U,G,q),Se.viewport(C.copy(de).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(he)},this.setScissor=function(S,U,G,q){S.isVector4?he.set(S.x,S.y,S.z,S.w):he.set(S,U,G,q),Se.scissor(D.copy(he).multiplyScalar(V).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(S){Se.setScissorTest(Pe=S)},this.setOpaqueSort=function(S){ee=S},this.setTransparentSort=function(S){te=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,G=!0){let q=0;if(S){let N=!1;if(R!==null){let K=R.texture.format;N=K===lo||K===ao||K===oo}if(N){let K=R.texture.type,oe=K===Rt||K===Tn||K===ar||K===lr||K===ro||K===so,_e=Re.getClearColor(),Me=Re.getClearAlpha(),Fe=_e.r,We=_e.g,Be=_e.b;oe?(_[0]=Fe,_[1]=We,_[2]=Be,_[3]=Me,P.clearBufferuiv(P.COLOR,0,_)):(g[0]=Fe,g[1]=We,g[2]=Be,g[3]=Me,P.clearBufferiv(P.COLOR,0,g))}else q|=P.COLOR_BUFFER_BIT}U&&(q|=P.DEPTH_BUFFER_BIT),G&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Re.dispose(),J.dispose(),we.dispose(),ne.dispose(),Ve.dispose(),Ze.dispose(),X.dispose(),ae.dispose(),He.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",Wt),le.removeEventListener("sessionend",is),Cn.stop()};function ve(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=be.autoReset,U=Ce.enabled,G=Ce.autoUpdate,q=Ce.needsUpdate,N=Ce.type;B(),be.autoReset=S,Ce.enabled=U,Ce.autoUpdate=G,Ce.needsUpdate=q,Ce.type=N}function ie(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){let U=S.target;U.removeEventListener("dispose",Q),Ae(U)}function Ae(S){Xe(S),ne.remove(S)}function Xe(S){let U=ne.get(S).programs;U!==void 0&&(U.forEach(function(G){Z.releaseProgram(G)}),S.isShaderMaterial&&Z.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,G,q,N,K){U===null&&(U=fe);let oe=N.isMesh&&N.matrixWorld.determinant()<0,_e=Mr(S,U,G,q,N);Se.setMaterial(q,oe);let Me=G.index,Fe=1;if(q.wireframe===!0){if(Me=w.getWireframeAttribute(G),Me===void 0)return;Fe=2}let We=G.drawRange,Be=G.attributes.position,Qe=We.start*Fe,at=(We.start+We.count)*Fe;K!==null&&(Qe=Math.max(Qe,K.start*Fe),at=Math.min(at,(K.start+K.count)*Fe)),Me!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Me.count)):Be!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,Be.count));let mt=at-Qe;if(mt<0||mt===1/0)return;ae.setup(N,q,_e,G,Me);let ct,lt=xe;if(Me!==null&&(ct=I.get(Me),lt=Ee,lt.setIndex(ct)),N.isMesh)q.wireframe===!0?(Se.setLineWidth(q.wireframeLinewidth*qe()),lt.setMode(P.LINES)):lt.setMode(P.TRIANGLES);else if(N.isLine){let ke=q.linewidth;ke===void 0&&(ke=1),Se.setLineWidth(ke*qe()),N.isLineSegments?lt.setMode(P.LINES):N.isLineLoop?lt.setMode(P.LINE_LOOP):lt.setMode(P.LINE_STRIP)}else N.isPoints?lt.setMode(P.POINTS):N.isSprite&&lt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))lt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let ke=N._multiDrawStarts,dt=N._multiDrawCounts,it=N._multiDrawCount,Xt=Me?I.get(Me).bytesPerElement:1,Li=ne.get(q).currentProgram.getUniforms();for(let qt=0;qt<it;qt++)Li.setValue(P,"_gl_DrawID",qt),lt.render(ke[qt]/Xt,dt[qt])}else if(N.isInstancedMesh)lt.renderInstances(Qe,mt,N.count);else if(G.isInstancedBufferGeometry){let ke=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,dt=Math.min(G.instanceCount,ke);lt.renderInstances(Qe,mt,dt)}else lt.render(Qe,mt)};function ot(S,U,G){S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=Ct,S.needsUpdate=!0,Pi(S,U,G),S.side=mn,S.needsUpdate=!0,Pi(S,U,G),S.side=sn):Pi(S,U,G)}this.compile=function(S,U,G=null){G===null&&(G=S),c=we.get(G),c.init(U),x.push(c),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),S!==G&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),c.setupLights();let q=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let K=N.material;if(K)if(Array.isArray(K))for(let oe=0;oe<K.length;oe++){let _e=K[oe];ot(_e,G,N),q.add(_e)}else ot(K,G,N),q.add(K)}),c=x.pop(),q},this.compileAsync=function(S,U,G=null){let q=this.compile(S,U,G);return new Promise(N=>{function K(){if(q.forEach(function(oe){ne.get(oe).currentProgram.isReady()&&q.delete(oe)}),q.size===0){N(S);return}setTimeout(K,10)}Oe.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let et=null;function zt(S){et&&et(S)}function Wt(){Cn.stop()}function is(){Cn.start()}let Cn=new hh;Cn.setAnimationLoop(zt),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(S){et=S,le.setAnimationLoop(S),S===null?Cn.stop():Cn.start()},le.addEventListener("sessionstart",Wt),le.addEventListener("sessionend",is),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,U,R),c=we.get(S,x.length),c.init(U),x.push(c),W.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ze.setFromProjectionMatrix(W,pn,U.reversedDepth),Y=this.localClippingEnabled,De=ue.init(this.clippingPlanes,Y),p=J.get(S,y.length),p.init(),y.push(p),le.enabled===!0&&le.isPresenting===!0){let K=v.xr.getDepthSensingMesh();K!==null&&_r(K,U,-1/0,v.sortObjects)}_r(S,U,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ee,te),Ne=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ne&&Re.addToRenderList(p,S),this.info.render.frame++,De===!0&&ue.beginShadows();let G=c.state.shadowsArray;Ce.render(G,S,U),De===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,N=p.transmissive;if(c.setupLights(),U.isArrayCamera){let K=U.cameras;if(N.length>0)for(let oe=0,_e=K.length;oe<_e;oe++){let Me=K[oe];Ii(q,N,S,Me)}Ne&&Re.render(S);for(let oe=0,_e=K.length;oe<_e;oe++){let Me=K[oe];yr(p,S,Me,Me.viewport)}}else N.length>0&&Ii(q,N,S,U),Ne&&Re.render(S),yr(p,S,U);R!==null&&T===0&&(pe.updateMultisampleRenderTarget(R),pe.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(v,S,U),ae.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(c=x[x.length-1],De===!0&&ue.setGlobalState(v.clippingPlanes,c.state.camera)):c=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function _r(S,U,G,q){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)c.pushLight(S),S.castShadow&&c.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ze.intersectsSprite(S)){q&&ge.setFromMatrixPosition(S.matrixWorld).applyMatrix4(W);let oe=X.update(S),_e=S.material;_e.visible&&p.push(S,oe,_e,G,ge.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ze.intersectsObject(S))){let oe=X.update(S),_e=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ge.copy(S.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),ge.copy(oe.boundingSphere.center)),ge.applyMatrix4(S.matrixWorld).applyMatrix4(W)),Array.isArray(_e)){let Me=oe.groups;for(let Fe=0,We=Me.length;Fe<We;Fe++){let Be=Me[Fe],Qe=_e[Be.materialIndex];Qe&&Qe.visible&&p.push(S,oe,Qe,G,ge.z,Be)}}else _e.visible&&p.push(S,oe,_e,G,ge.z,null)}}let K=S.children;for(let oe=0,_e=K.length;oe<_e;oe++)_r(K[oe],U,G,q)}function yr(S,U,G,q){let N=S.opaque,K=S.transmissive,oe=S.transparent;c.setupLightsView(G),De===!0&&ue.setGlobalState(v.clippingPlanes,G),q&&Se.viewport(C.copy(q)),N.length>0&&ti(N,U,G),K.length>0&&ti(K,U,G),oe.length>0&&ti(oe,U,G),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ii(S,U,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[q.id]===void 0&&(c.state.transmissionRenderTarget[q.id]=new Vt(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?an:Rt,minFilter:on,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let K=c.state.transmissionRenderTarget[q.id],oe=q.viewport||C;K.setSize(oe.z*v.transmissionResolutionScale,oe.w*v.transmissionResolutionScale);let _e=v.getRenderTarget(),Me=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(K),v.getClearColor(O),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Ne&&Re.render(G);let We=v.toneMapping;v.toneMapping=zn;let Be=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),c.setupLightsView(q),De===!0&&ue.setGlobalState(v.clippingPlanes,q),ti(S,G,q),pe.updateMultisampleRenderTarget(K),pe.updateRenderTargetMipmap(K),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let at=0,mt=U.length;at<mt;at++){let ct=U[at],lt=ct.object,ke=ct.geometry,dt=ct.material,it=ct.group;if(dt.side===sn&&lt.layers.test(q.layers)){let Xt=dt.side;dt.side=Ct,dt.needsUpdate=!0,rs(lt,G,q,ke,dt,it),dt.side=Xt,dt.needsUpdate=!0,Qe=!0}}Qe===!0&&(pe.updateMultisampleRenderTarget(K),pe.updateRenderTargetMipmap(K))}v.setRenderTarget(_e,Me,Fe),v.setClearColor(O,k),Be!==void 0&&(q.viewport=Be),v.toneMapping=We}function ti(S,U,G){let q=U.isScene===!0?U.overrideMaterial:null;for(let N=0,K=S.length;N<K;N++){let oe=S[N],_e=oe.object,Me=oe.geometry,Fe=oe.group,We=oe.material;We.allowOverride===!0&&q!==null&&(We=q),_e.layers.test(G.layers)&&rs(_e,U,G,Me,We,Fe)}}function rs(S,U,G,q,N,K){S.onBeforeRender(v,U,G,q,N,K),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(v,U,G,q,S,K),N.transparent===!0&&N.side===sn&&N.forceSinglePass===!1?(N.side=Ct,N.needsUpdate=!0,v.renderBufferDirect(G,U,q,N,S,K),N.side=mn,N.needsUpdate=!0,v.renderBufferDirect(G,U,q,N,S,K),N.side=sn):v.renderBufferDirect(G,U,q,N,S,K),S.onAfterRender(v,U,G,q,N,K)}function Pi(S,U,G){U.isScene!==!0&&(U=fe);let q=ne.get(S),N=c.state.lights,K=c.state.shadowsArray,oe=N.state.version,_e=Z.getParameters(S,N.state,K,U,G),Me=Z.getProgramCacheKey(_e),Fe=q.programs;q.environment=S.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(S.isMeshStandardMaterial?Ze:Ve).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",Q),Fe=new Map,q.programs=Fe);let We=Fe.get(Me);if(We!==void 0){if(q.currentProgram===We&&q.lightsStateVersion===oe)return Di(S,_e),We}else _e.uniforms=Z.getUniforms(S),S.onBeforeCompile(_e,v),We=Z.acquireProgram(_e,Me),Fe.set(Me,We),q.uniforms=_e.uniforms;let Be=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Be.clippingPlanes=ue.uniform),Di(S,_e),q.needsLights=br(S),q.lightsStateVersion=oe,q.needsLights&&(Be.ambientLightColor.value=N.state.ambient,Be.lightProbe.value=N.state.probe,Be.directionalLights.value=N.state.directional,Be.directionalLightShadows.value=N.state.directionalShadow,Be.spotLights.value=N.state.spot,Be.spotLightShadows.value=N.state.spotShadow,Be.rectAreaLights.value=N.state.rectArea,Be.ltc_1.value=N.state.rectAreaLTC1,Be.ltc_2.value=N.state.rectAreaLTC2,Be.pointLights.value=N.state.point,Be.pointLightShadows.value=N.state.pointShadow,Be.hemisphereLights.value=N.state.hemi,Be.directionalShadowMap.value=N.state.directionalShadowMap,Be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Be.spotShadowMap.value=N.state.spotShadowMap,Be.spotLightMatrix.value=N.state.spotLightMatrix,Be.spotLightMap.value=N.state.spotLightMap,Be.pointShadowMap.value=N.state.pointShadowMap,Be.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=We,q.uniformsList=null,We}function Lt(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=pr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Di(S,U){let G=ne.get(S);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function Mr(S,U,G,q,N){U.isScene!==!0&&(U=fe),pe.resetTextureUnits();let K=U.fog,oe=q.isMeshStandardMaterial?U.environment:null,_e=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ui,Me=(q.isMeshStandardMaterial?Ze:Ve).get(q.envMap||oe),Fe=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,We=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,at=!!G.morphAttributes.color,mt=zn;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(mt=v.toneMapping);let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,lt=ct!==void 0?ct.length:0,ke=ne.get(q),dt=c.state.lights;if(De===!0&&(Y===!0||S!==b)){let Ut=S===b&&q.id===M;ue.setState(q,S,Ut)}let it=!1;q.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==dt.state.version||ke.outputColorSpace!==_e||N.isBatchedMesh&&ke.batching===!1||!N.isBatchedMesh&&ke.batching===!0||N.isBatchedMesh&&ke.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&ke.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&ke.instancing===!1||!N.isInstancedMesh&&ke.instancing===!0||N.isSkinnedMesh&&ke.skinning===!1||!N.isSkinnedMesh&&ke.skinning===!0||N.isInstancedMesh&&ke.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ke.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ke.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ke.instancingMorph===!1&&N.morphTexture!==null||ke.envMap!==Me||q.fog===!0&&ke.fog!==K||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ue.numPlanes||ke.numIntersection!==ue.numIntersection)||ke.vertexAlphas!==Fe||ke.vertexTangents!==We||ke.morphTargets!==Be||ke.morphNormals!==Qe||ke.morphColors!==at||ke.toneMapping!==mt||ke.morphTargetsCount!==lt)&&(it=!0):(it=!0,ke.__version=q.version);let Xt=ke.currentProgram;it===!0&&(Xt=Pi(q,U,N));let Li=!1,qt=!1,Sr=!1,pt=Xt.getUniforms(),jt=ke.uniforms;if(Se.useProgram(Xt.program)&&(Li=!0,qt=!0,Sr=!0),q.id!==M&&(M=q.id,qt=!0),Li||b!==S){Se.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pt.setValue(P,"projectionMatrix",S.projectionMatrix),pt.setValue(P,"viewMatrix",S.matrixWorldInverse);let kt=pt.map.cameraPosition;kt!==void 0&&kt.setValue(P,se.setFromMatrixPosition(S.matrixWorld)),Le.logarithmicDepthBuffer&&pt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,qt=!0,Sr=!0)}if(N.isSkinnedMesh){pt.setOptional(P,N,"bindMatrix"),pt.setOptional(P,N,"bindMatrixInverse");let Ut=N.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),pt.setValue(P,"boneTexture",Ut.boneTexture,pe))}N.isBatchedMesh&&(pt.setOptional(P,N,"batchingTexture"),pt.setValue(P,"batchingTexture",N._matricesTexture,pe),pt.setOptional(P,N,"batchingIdTexture"),pt.setValue(P,"batchingIdTexture",N._indirectTexture,pe),pt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(P,"batchingColorTexture",N._colorsTexture,pe));let Qt=G.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&re.update(N,G,Xt),(qt||ke.receiveShadow!==N.receiveShadow)&&(ke.receiveShadow=N.receiveShadow,pt.setValue(P,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(jt.envMap.value=Me,jt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),qt&&(pt.setValue(P,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&ss(jt,Sr),K&&q.fog===!0&&j.refreshFogUniforms(jt,K),j.refreshMaterialUniforms(jt,q,V,$,c.state.transmissionRenderTarget[S.id]),pr.upload(P,Lt(ke),jt,pe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(pr.upload(P,Lt(ke),jt,pe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(P,"center",N.center),pt.setValue(P,"modelViewMatrix",N.modelViewMatrix),pt.setValue(P,"normalMatrix",N.normalMatrix),pt.setValue(P,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ut=q.uniformsGroups;for(let kt=0,ta=Ut.length;kt<ta;kt++){let ni=Ut[kt];He.update(ni,Xt),He.bind(ni,Xt)}}return Xt}function ss(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function br(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,U,G){let q=ne.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ne.get(S.texture).__webglTexture=U,ne.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:G,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let G=ne.get(S);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0};let H=P.createFramebuffer();this.setRenderTarget=function(S,U=0,G=0){R=S,E=U,T=G;let q=!0,N=null,K=!1,oe=!1;if(S){let Me=ne.get(S);if(Me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(Me.__webglFramebuffer===void 0)pe.setupRenderTarget(S);else if(Me.__hasExternalTextures)pe.rebindTextures(S,ne.get(S.texture).__webglTexture,ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Be=S.depthTexture;if(Me.__boundDepthTexture!==Be){if(Be!==null&&ne.has(Be)&&(S.width!==Be.image.width||S.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(S)}}let Fe=S.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(oe=!0);let We=ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[U])?N=We[U][G]:N=We[U],K=!0):S.samples>0&&pe.useMultisampledRTT(S)===!1?N=ne.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?N=We[G]:N=We,C.copy(S.viewport),D.copy(S.scissor),F=S.scissorTest}else C.copy(de).multiplyScalar(V).floor(),D.copy(he).multiplyScalar(V).floor(),F=Pe;if(G!==0&&(N=H),Se.bindFramebuffer(P.FRAMEBUFFER,N)&&q&&Se.drawBuffers(S,N),Se.viewport(C),Se.scissor(D),Se.setScissorTest(F),K){let Me=ne.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,G)}else if(oe){let Me=U;for(let Fe=0;Fe<S.textures.length;Fe++){let We=ne.get(S.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,We.__webglTexture,G,Me)}}else if(S!==null&&G!==0){let Me=ne.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(S,U,G,q,N,K,oe,_e=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&oe!==void 0&&(Me=Me[oe]),Me){Se.bindFramebuffer(P.FRAMEBUFFER,Me);try{let Fe=S.textures[_e],We=Fe.format,Be=Fe.type;if(!Le.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-q&&G>=0&&G<=S.height-N&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e),P.readPixels(U,G,q,N,Ie.convert(We),Ie.convert(Be),K))}finally{let Fe=R!==null?ne.get(R).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,U,G,q,N,K,oe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&oe!==void 0&&(Me=Me[oe]),Me)if(U>=0&&U<=S.width-q&&G>=0&&G<=S.height-N){Se.bindFramebuffer(P.FRAMEBUFFER,Me);let Fe=S.textures[_e],We=Fe.format,Be=Fe.type;if(!Le.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.bufferData(P.PIXEL_PACK_BUFFER,K.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e),P.readPixels(U,G,q,N,Ie.convert(We),Ie.convert(Be),0);let at=R!==null?ne.get(R).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,at);let mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Oc(P,mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,K),P.deleteBuffer(Qe),P.deleteSync(mt),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,G=0){let q=Math.pow(2,-G),N=Math.floor(S.image.width*q),K=Math.floor(S.image.height*q),oe=U!==null?U.x:0,_e=U!==null?U.y:0;pe.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,oe,_e,N,K),Se.unbindTexture()};let ce=P.createFramebuffer(),me=P.createFramebuffer();this.copyTextureToTexture=function(S,U,G=null,q=null,N=0,K=null){K===null&&(N!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=N,N=0):K=0);let oe,_e,Me,Fe,We,Be,Qe,at,mt,ct=S.isCompressedTexture?S.mipmaps[K]:S.image;if(G!==null)oe=G.max.x-G.min.x,_e=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,We=G.min.y,Be=G.isBox3?G.min.z:0;else{let Qt=Math.pow(2,-N);oe=Math.floor(ct.width*Qt),_e=Math.floor(ct.height*Qt),S.isDataArrayTexture?Me=ct.depth:S.isData3DTexture?Me=Math.floor(ct.depth*Qt):Me=1,Fe=0,We=0,Be=0}q!==null?(Qe=q.x,at=q.y,mt=q.z):(Qe=0,at=0,mt=0);let lt=Ie.convert(U.format),ke=Ie.convert(U.type),dt;U.isData3DTexture?(pe.setTexture3D(U,0),dt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(pe.setTexture2DArray(U,0),dt=P.TEXTURE_2D_ARRAY):(pe.setTexture2D(U,0),dt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let it=P.getParameter(P.UNPACK_ROW_LENGTH),Xt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Li=P.getParameter(P.UNPACK_SKIP_PIXELS),qt=P.getParameter(P.UNPACK_SKIP_ROWS),Sr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ct.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ct.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Be);let pt=S.isDataArrayTexture||S.isData3DTexture,jt=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Qt=ne.get(S),Ut=ne.get(U),kt=ne.get(Qt.__renderTarget),ta=ne.get(Ut.__renderTarget);Se.bindFramebuffer(P.READ_FRAMEBUFFER,kt.__webglFramebuffer),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,ta.__webglFramebuffer);for(let ni=0;ni<Me;ni++)pt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ne.get(S).__webglTexture,N,Be+ni),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ne.get(U).__webglTexture,K,mt+ni)),P.blitFramebuffer(Fe,We,oe,_e,Qe,at,oe,_e,P.DEPTH_BUFFER_BIT,P.NEAREST);Se.bindFramebuffer(P.READ_FRAMEBUFFER,null),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||ne.has(S)){let Qt=ne.get(S),Ut=ne.get(U);Se.bindFramebuffer(P.READ_FRAMEBUFFER,ce),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,me);for(let kt=0;kt<Me;kt++)pt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,N,Be+kt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,N),jt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,K,mt+kt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ut.__webglTexture,K),N!==0?P.blitFramebuffer(Fe,We,oe,_e,Qe,at,oe,_e,P.COLOR_BUFFER_BIT,P.NEAREST):jt?P.copyTexSubImage3D(dt,K,Qe,at,mt+kt,Fe,We,oe,_e):P.copyTexSubImage2D(dt,K,Qe,at,Fe,We,oe,_e);Se.bindFramebuffer(P.READ_FRAMEBUFFER,null),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else jt?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(dt,K,Qe,at,mt,oe,_e,Me,lt,ke,ct.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(dt,K,Qe,at,mt,oe,_e,Me,lt,ct.data):P.texSubImage3D(dt,K,Qe,at,mt,oe,_e,Me,lt,ke,ct):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,K,Qe,at,oe,_e,lt,ke,ct.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,K,Qe,at,ct.width,ct.height,lt,ct.data):P.texSubImage2D(P.TEXTURE_2D,K,Qe,at,oe,_e,lt,ke,ct);P.pixelStorei(P.UNPACK_ROW_LENGTH,it),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Li),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Sr),K===0&&U.generateMipmaps&&P.generateMipmap(dt),Se.unbindTexture()},this.initRenderTarget=function(S){ne.get(S).__webglFramebuffer===void 0&&pe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?pe.setTextureCube(S,0):S.isData3DTexture?pe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?pe.setTexture2DArray(S,0):pe.setTexture2D(S,0),Se.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Se.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var jr=new L;function hn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),h=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let l=.5*o/(o+a),f=1-jr.angleTo(i)/h;return Math.sign(jr[t])===1?f*l:a/(o+a)+l+l*(1-f)}var Ci=class i extends bn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new L,l=new L,f=new L(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,_=u.length/6,g=new L,p=.5/o;for(let c=0,y=0;c<u.length;c+=3,y+=2)switch(h.fromArray(u,c),l.copy(h),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[c+0]=f.x*Math.sign(h.x)+l.x*s,u[c+1]=f.y*Math.sign(h.y)+l.y*s,u[c+2]=f.z*Math.sign(h.z)+l.z*s,d[c+0]=l.x,d[c+1]=l.y,d[c+2]=l.z,Math.floor(c/_)){case 0:g.set(1,0,0),m[y+0]=hn(g,l,"z","y",s,n),m[y+1]=1-hn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),m[y+0]=1-hn(g,l,"z","y",s,n),m[y+1]=1-hn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),m[y+0]=1-hn(g,l,"x","z",s,e),m[y+1]=hn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),m[y+0]=1-hn(g,l,"x","z",s,e),m[y+1]=1-hn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),m[y+0]=1-hn(g,l,"x","y",s,e),m[y+1]=1-hn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),m[y+0]=hn(g,l,"x","y",s,e),m[y+1]=1-hn(g,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Kt=Uint8Array,gr=Uint16Array,Sg=Int32Array,mh=new Kt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),gh=new Kt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),wg=new Kt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vh=function(i,e){for(var t=new gr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Sg(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},xh=vh(mh,2),_h=xh.b,Tg=xh.r;_h[28]=258,Tg[258]=28;var yh=vh(gh,0),Eg=yh.b,I_=yh.r,gl=new gr(32768);for(rt=0;rt<32768;++rt)kn=(rt&43690)>>1|(rt&21845)<<1,kn=(kn&52428)>>2|(kn&13107)<<2,kn=(kn&61680)>>4|(kn&3855)<<4,gl[rt]=((kn&65280)>>8|(kn&255)<<8)>>1;var kn,rt,Qr=(function(i,e,t){for(var n=i.length,r=0,s=new gr(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new gr(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new gr(1<<e);var h=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],f=e-i[r],u=o[i[r]-1]++<<f,d=u|(1<<f)-1;u<=d;++u)a[gl[u]>>h]=l}else for(a=new gr(n),r=0;r<n;++r)i[r]&&(a[r]=gl[o[i[r]-1]++]>>15-i[r]);return a}),es=new Kt(288);for(rt=0;rt<144;++rt)es[rt]=8;var rt;for(rt=144;rt<256;++rt)es[rt]=9;var rt;for(rt=256;rt<280;++rt)es[rt]=7;var rt;for(rt=280;rt<288;++rt)es[rt]=8;var rt,Mh=new Kt(32);for(rt=0;rt<32;++rt)Mh[rt]=5;var rt;var Ag=Qr(es,9,1);var Cg=Qr(Mh,5,1),pl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},xn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},ml=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Rg=function(i){return(i+7)/8|0},Ig=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Kt(i.subarray(e,t))};var Pg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_n=function(i,e,t){var n=new Error(e||Pg[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,_n),!t)throw n;return n},Dg=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Kt(0);var o=!t,a=o||e.i!=2,h=e.i;o&&(t=new Kt(r*3));var l=function(Ne){var qe=t.length;if(Ne>qe){var P=new Kt(Math.max(qe*2,Ne));P.set(t),t=P}},f=e.f||0,u=e.p||0,d=e.b||0,m=e.l,_=e.d,g=e.m,p=e.n,c=r*8;do{if(!m){f=xn(i,u,1);var y=xn(i,u+1,3);if(u+=3,y)if(y==1)m=Ag,_=Cg,g=9,p=5;else if(y==2){var E=xn(i,u,31)+257,T=xn(i,u+10,15)+4,R=E+xn(i,u+5,31)+1;u+=14;for(var M=new Kt(R),b=new Kt(19),C=0;C<T;++C)b[wg[C]]=xn(i,u+C*3,7);u+=T*3;for(var D=pl(b),F=(1<<D)-1,O=Qr(b,D,1),C=0;C<R;){var k=O[xn(i,u,F)];u+=k&15;var x=k>>4;if(x<16)M[C++]=x;else{var z=0,$=0;for(x==16?($=3+xn(i,u,3),u+=2,z=M[C-1]):x==17?($=3+xn(i,u,7),u+=3):x==18&&($=11+xn(i,u,127),u+=7);$--;)M[C++]=z}}var V=M.subarray(0,E),ee=M.subarray(E);g=pl(V),p=pl(ee),m=Qr(V,g,1),_=Qr(ee,p,1)}else _n(1);else{var x=Rg(u)+4,v=i[x-4]|i[x-3]<<8,A=x+v;if(A>r){h&&_n(0);break}a&&l(d+v),t.set(i.subarray(x,A),d),e.b=d+=v,e.p=u=A*8,e.f=f;continue}if(u>c){h&&_n(0);break}}a&&l(d+131072);for(var te=(1<<g)-1,de=(1<<p)-1,he=u;;he=u){var z=m[ml(i,u)&te],Pe=z>>4;if(u+=z&15,u>c){h&&_n(0);break}if(z||_n(2),Pe<256)t[d++]=Pe;else if(Pe==256){he=u,m=null;break}else{var ze=Pe-254;if(Pe>264){var C=Pe-257,De=mh[C];ze=xn(i,u,(1<<De)-1)+_h[C],u+=De}var Y=_[ml(i,u)&de],W=Y>>4;Y||_n(3),u+=Y&15;var ee=Eg[W];if(W>3){var De=gh[W];ee+=ml(i,u)&(1<<De)-1,u+=De}if(u>c){h&&_n(0);break}a&&l(d+131072);var se=d+ze;if(d<ee){var ge=s-ee,fe=Math.min(ee,se);for(ge+d<0&&_n(3);d<fe;++d)t[d]=n[ge+d]}for(;d<se;++d)t[d]=t[d-ee]}}e.l=m,e.p=he,e.b=d,e.f=f,m&&(f=1,e.m=g,e.d=_,e.n=p)}while(!f);return d!=t.length&&o?Ig(t,0,d):t.subarray(0,d)};var Lg=new Kt(0);var Ug=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&_n(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Fg=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Wo(i,e){var t=Ug(i);return t+8>i.length&&_n(6,"invalid gzip data"),Dg(i.subarray(t,-8),{i:2},e&&e.out||new Kt(Fg(i)),e&&e.dictionary)}var Ng=typeof TextDecoder<"u"&&new TextDecoder,Og=0;try{Ng.decode(Lg,{stream:!0}),Og=1}catch{}var Ue=i=>({value:i}),vr=["brick","roof","oak","wood","road","grass","earth","pave","bark","concrete","linen","stone","stucco","grit"],Bg=[13796187,10703921,14071172,14921860,7170146,7967565,9727561,12630182,7100994,14671062,14869218,15065819,15921129,11312782],Xo=(i,e)=>new Promise((t,n)=>{let r=new Image;r.decoding="async",r.onload=()=>e.aborted?n(Error("abgebrochen")):t(r),r.onerror=()=>n(new Error("Nicht verf\xFCgbar "+i)),r.src="/raeume/"+i+".webp"});function bh(i,e){let t=new Uint8Array(vr.length*i*i*4);for(let r=0;r<vr.length;r++){let s=e?8421631:Bg[r];new Uint32Array(t.buffer,i*i*r*4,i*i).fill(4278190080|(s&255)<<16|s&65280|s>>16)}let n=new fi(t,i,i,vr.length);return n.wrapS=n.wrapT=hi,n.minFilter=no,n.magFilter=gt,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function Sh(i,e,t,n,r){let s=t.signal,a=bh(e?448:768,!1),h=bh(e?320:512,!0),l=new WeakSet;for(let v of[a,h])v.onUpdate=()=>l.add(v);i.albedo.value=a,i.relief.value=h;function f(v,A,E){if(s.aborted)return;let T=v.image.width,R=document.createElement("canvas");R.width=R.height=T;let M=R.getContext("2d",{alpha:!1,willReadFrequently:!0});M.imageSmoothingEnabled=!0,M.imageSmoothingQuality="high",M.scale(1,-1),M.drawImage(A,0,0,T,-T),v.image.data.set(M.getImageData(0,0,T,T).data,E*T*T*4),R.width=R.height=1}async function u(v,A=!1){let E=A?h:a,T=[];if(await Promise.allSettled(v.map(async R=>{let M=R+(A?"-n":""),b=e?await Xo("mobil/"+M,s).catch(D=>{if(s.aborted)throw D;return Xo(M,s)}):await Xo(M,s),C=vr.indexOf(R);f(E,b,C),T.push(C)})),!s.aborted){if(l.has(E))for(let R of T)E.addLayerUpdate(R);E.needsUpdate=!0,n()}}let d={};async function m(v,A){return d[v]||(d[v]=Xo(v,s).then(E=>{if(s.aborted)return;let T=new Et(E);T.generateMipmaps=!0,T.magFilter=gt,T.minFilter=no,T.needsUpdate=!0,T.wrapS=hi,T.colorSpace=vn,i[A].value=T,A==="sky1"&&(i.hasSky.value=1),A==="sky2"&&(i.hasEvening.value=1),n()}).catch(()=>{})),d[v]}let _=Promise.all([m("morgen","sky1"),u(["brick","grass","road","bark","roof","wood","oak"])]),g,p=new Promise(v=>{g=v}),c=Promise.all([_,p]).then(async()=>{s.aborted||(await Promise.all([u(["earth","pave","concrete","grit"]),u(["brick","bark","grass","oak","wood"],!0)]),!e&&!s.aborted&&await u(["roof","road","concrete","pave","grit"],!0),s.aborted||r())}),y=null;return{front:_,all:c,geometryReady:g,roomMaps:()=>y??=Promise.all([u(["linen","stone","stucco"]),u(["linen","stone","stucco"],!0)]),evening:()=>m("abend","sky2")}}var wh=`
 varying vec3 point;
 uniform vec3 sun;
 uniform float hasSky,hasEvening,sunset,midnight,bearing;
 uniform sampler2D sky1,sky2;
 vec3 skyAt(vec3 v,float rough){
    float a=atan(v.z,v.x)*.15915494+.5+bearing;
    float y=asin(clamp(v.y,-1.,1.))*.31831+.5;
    vec2 uv=vec2(a,y);
    vec3 day=mix(vec3(.54,.71,.96),pow(texture2DLodEXT(sky1,uv,rough*6.).rgb,vec3(2.25)),hasSky);
    vec3 evening=mix(day*vec3(1.05,.86,.71),pow(texture2DLodEXT(sky2,vec2(a-.31,y),rough*6.).rgb,vec3(2.25)),hasEvening);
    float horizon=pow(max(0.,1.-abs(v.y)),5.);
    float sunGlow=max(0.,dot(sun,v));
    vec3 b=mix(day*(.84+1.22*max(0.,v.y)),evening*vec3(1.18,.91,.856),sunset);
    b+=mix(vec3(.159,.142,.14),vec3(.783,.369,.126),sunset)*horizon*smoothstep(-.08,.08,v.y);
    b=mix(b,vec3(.036,.071,.152)*(.38+2.*horizon)+evening*.027,midnight);
    return b+(1.-midnight)*(pow(sunGlow,38.)*.38+pow(sunGlow,768.)*1.83+pow(sunGlow,5600.)*16.)*vec3(1.8,1.1,.65);
 }
`.replaceAll("texture2DLodEXT","textureLod");function Th(){return{planar:Ue(null),hasPlanar:Ue(0),displaySpan:Ue(new Ge),reflectPlane:Ue(new ft),parkField:Ue(null),parkOrigin:Ue(new L),parkExtent:Ue(new L(1,1,1)),hasPark:Ue(0),clearPoint:Ue(new L),clearFocus:Ue(0),bake:Ue(null),bakeBase:Ue(new L),bakeSpan:Ue(new L(1,1,1)),bakeScale:Ue(6),bakeMode:Ue(0),into:Ue(new je),groundAO:Ue(null),floorLight:Ue(null),albedo:Ue(null),relief:Ue(null),sky1:Ue(null),sky2:Ue(null),hasSky:Ue(0),hasEvening:Ue(0),sunset:Ue(.05),midnight:Ue(0),bearing:Ue(.22),sun:Ue(new L(.801,.66,.491).normalize()),sunRGB:Ue(new L(2.07,1.753,1.215)),skyRGB:Ue(new L(.273,.337,.41)),phase:Ue(0),shade0:Ue(null),shade1:Ue(null),basis0:Ue(new je),basis1:Ue(new je),bias0:Ue(327e-6),bias1:Ue(17e-5),step0:Ue(32e-5),step1:Ue(62e-5),hasClose:Ue(0),shadows:Ue(0),probe:Ue(null),hasProbe:Ue(0),artificial:Ue(.154),fogK:Ue(.004),focus:Ue(new L),focusDir:Ue(new Ge(1,0)),focusDim:Ue(new L(0,0,0)),accent:Ue(new L(.55,.85,.1)),highlight:Ue(0),hole:Ue(0),inside:Ue(0),nearLights:Ue(Array.from({length:8},()=>new ft)),cutoff:Ue(0),foliage:Ue(null),t_:Ue(0),floorClip:Ue(999),photo:Ue(0)}}function Eh(i,e,t){let n=Math.min(21.5,Math.max(7,e)),r=ei.smoothstep(n,16.1,19.74),s=ei.smoothstep(n,19.4,21.2);i.sunset.value=r,i.midnight.value=s;let o=(n-12.8)*.307+(t==="west"?0:-.193),a=Math.max(.079,Math.cos((n-13.35)*.19)*.918);i.sun.value.set(Math.sin(o),Math.tan(a),Math.cos(o)).normalize(),i.sunRGB.value.set(2.071,1.815,1.443).lerp(new L(2.294,1.086,.462),r).multiplyScalar(1-s),i.skyRGB.value.set(.262,.318,.397).lerp(new L(.263,.296,.343),r).lerp(new L(.087,.124,.211),s),i.artificial.value=.095+.857*r+.276*s}function Ah(i){let e=new xi(348,48,24),t=new At({uniforms:i,side:Ct,depthWrite:!1,vertexShader:"varying vec3 point; void main(){point=position; vec4 clip=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=clip.xyww;}",fragmentShader:wh+`
 void main(){
    vec3 d=normalize(point);
    vec3 sky=skyAt(d,0.);
    sky=mix(sky,vec3(.865,.871,.842)*(.99-.68*midnight),.246*(1.-smoothstep(-.1,.25,d.y)));
    gl_FragColor=vec4(sky*1.36,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }`}),n=new vt(e,t);return n.frustumCulled=!1,n.renderOrder=27,n}var zg=`
 #ifdef PROXY
 attribute float mask; uniform float hole;
 #endif
 attribute vec4 dye;
 attribute vec4 surface;
 attribute vec2 repeatUV;
 varying vec3 point,normal0;
 varying vec2 coord;
 varying vec4 vDye,vMat;
 uniform float phase;
 void main(){
    #ifdef PROXY
    if(abs(mask-hole)<.1){gl_Position=vec4(2.,2.,2.,1.);return;}
    #endif
    mat4 basis=modelMatrix;
    #ifdef USE_INSTANCING
     basis=basis*instanceMatrix;
    #endif
    mat3 m=mat3(basis);
    vec3 scale3=vec3(length(m[0]),length(m[1]),length(m[2]));
    vec3 localPosition=position;
    #if defined(BEVEL) && defined(USE_INSTANCING)
     // Apply corner radii in metres. A shallow drawer must not turn into
     // a metre-wide ellipse when scaling a rounded, instanced unit cube.
     float smallest=min(scale3.x,min(scale3.y,scale3.z));
     vec3 corner=sign(position)*.5;
     localPosition=corner+(position-corner)*smallest/scale3;
     normal0=normalize(m*(normal/scale3));
    #else
     normal0=normalize(m*(normal/max(scale3*scale3,vec3(.00000001))));
    #endif
    point=(basis*vec4(localPosition,1.)).xyz;
    #ifdef VEGETATION
     coord=(repeatUV+uv*.992+.004)*.25;
    #elif defined(WORLD_UV)
     vec3 p=(localPosition*scale3);
     #ifdef USE_INSTANCING
      vec3 o=basis[3].xyz;
      p+=transpose(mat3(m[0]/scale3.x,m[1]/scale3.y,m[2]/scale3.z))*o;
     #endif
     vec3 n=abs(normal);
     coord=(n.y>.65?p.xz:n.x>n.z?p.zy:p.xy)*repeatUV;
    #elif defined(TUBE_UV)
     coord=uv*vec2(scale3.x*3.141592,scale3.y)*repeatUV;
    #else
     coord=uv*repeatUV;
    #endif
    vDye=dye;vMat=surface;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
 }`,kg=wh+`
 precision highp sampler2DArray;
 precision highp sampler3D;
 uniform sampler3D bake,parkField;
 uniform vec3 parkOrigin,parkExtent;
 uniform float hasPark;
 uniform sampler2D groundAO,planar,floorLight;
 uniform float hasPlanar;
 uniform vec4 reflectPlane;
 uniform vec2 displaySpan;
 uniform float clearFocus;
 uniform vec3 clearPoint;
 uniform vec3 bakeBase,bakeSpan;
 uniform mat4 into;
 uniform float bakeMode,bakeScale;
 varying vec3 normal0;
 varying vec2 coord;
 varying vec4 vDye,vMat;
 uniform sampler2DArray albedo,relief;
 uniform mat4 basis0,basis1;
 uniform sampler2D shade0,shade1,foliage;
 uniform samplerCube probe;
 uniform vec3 sunRGB,skyRGB,focus,focusDim,accent;
 uniform vec2 focusDir;
 uniform vec4 nearLights[8];
 uniform float bias0,bias1,step0,step1,phase,shadows,hasClose,hasProbe,artificial,fogK,inside,highlight,hole,cutoff,floorClip,photo;
 float readDepth(sampler2D depthTex, vec3 q,float radius,float bias){
    vec2 sc=q.xy;
    float d=q.z-bias;
    // Rotated Poisson disk with compare-bilinear taps.
    vec2 v=vec2(.214,.872)*radius;
    float occ=0.;
    for(int i=0;i<7;i++){
       float r=.52+float(i)*.241;
       float here=texture2D(depthTex,sc+r*v).x;
       occ+=smoothstep(-.35*bias,.41*bias,here-d);
       v=mat2(-.737,.676,-.676,-.737)*v;
    }
    return occ/7.;
 }
 float sunlight(vec3 p,vec3 n){
    if(shadows<.5)return 1.;
    if(hasClose>.5){
     vec3 b=(basis1*vec4(p+n*.012,1.)).xyz*.5+.5;
     if(all(lessThan(abs(b-.5),vec3(.492))))return readDepth(shade1,b,step1,bias1);
    }
    vec3 b=(basis0*vec4(p+n*.039,1.)).xyz*.5+.5;
    if(any(greaterThan(abs(b-.5),vec3(.495))))return .91;
    return readDepth(shade0,b,step0,bias0);
 }
 #if defined(SHEET) && !defined(USE_INSTANCING)
 // Centimetre-scale gathers complement the individual threads. Evaluate
 // a height profile in material space, then recover its actual slopes
 // from screen derivatives. The relief stays tied to the cloth as the camera
 // moves, even on a draped edge or in a mirrored apartment.
 float tailoring(vec2 uv, float kind){
    vec2 p=uv*vec2(4.44,6.35);
    vec2 bend=sin(p*vec2(1.047,.925)+1.08*sin(p.yx*.742));
    vec2 phase=p*vec2(3.88,2.1)+p.yx*vec2(.982,-1.62)+bend*1.56;
    vec2 ridge=(sin(phase)+sin(phase.yx*1.743+bend))*.5;
    float seam=dot(pow(max(vec2(0.),ridge),vec2(2.4)),vec2(1.,.795));
    float gathers=.66+.255*sin(p.x*1.89-p.y*.915)+.125*bend.y;
    return (kind==14.?.0068:.0055)*gathers*(.19*dot(sin(phase),vec2(.73,.58))-seam);
 }
 #endif
 vec3 normalFromMap(vec3 N,vec3 local,float kind){
    vec3 d1=dFdx(point),d2=dFdy(point);
    vec2 c1=dFdx(coord),c2=dFdy(coord);
    vec3 a=cross(d2,N),b=cross(N,d1);
    vec3 T=a*c1.x+b*c2.x,B=a*c1.y+b*c2.y;
    // Each cotangent is the product of two pixel derivatives. Its square
    // falls with the fourth power of the pixel footprint. A fixed 1e-8
    // cutoff flattened fabrics and oak at arm's length on retina screens.
    float limit=kind>=6.?1e-22:1e-8;
    float weight=inversesqrt(max(limit,max(dot(T,T),dot(B,B))));
    return normalize(N*local.z+(T*local.x+B*local.y)*weight);
 }
 void main(){
    #ifdef VEGETATION
      vec4 leaf=texture2D(foliage,coord);
      if(leaf.a<.195)discard;
      leaf.rgb/=max(leaf.a,.287);
    #endif
    #ifdef GLASS
      // Shadows and environment probes omit transparent panes. A bathroom
      // mirror still has to show satin glazing in the window opposite it.
      if(phase>.5 && (phase<2.5 || vMat.y<.9))discard;
    #endif
    if(point.y>floorClip)discard;
    if(phase>2.5&&dot(reflectPlane,vec4(point,1.))<.002)discard;
    if(phase>.5&&phase<1.5){gl_FragColor=vec4(1.);return;}
    vec3 V=(cameraPosition-point);
    float distance=max(.003,length(V));
    V/=distance;
    vec3 N=normalize(normal0);
    #ifdef DOUBLE_SIDED
     if(!gl_FrontFacing)N=-N;
    #endif
    vec3 baseN=N;
    vec3 base=vDye.rgb*vDye.rgb;
    float ao=vDye.a;
    float tile=floor(vMat.x*255.+.5);
    float roughness=vMat.y;
    float metal=vMat.z;
    float kind=floor(vMat.w*255.+.5);
    if(phase<.5&&(kind==1.||tile==9.)){
      if(distance<.77)discard;
      if(clearFocus>.5){
        vec3 line=clearPoint-cameraPosition;
        float end=length(line);
        float t=dot(-V*distance,normalize(line));
        float off=length(V*distance+line*t/max(end,.001));
        if(clearFocus>1.5){
          if(t<end-6.6&&off<4.7+.399*t)discard;
        }else if(distance<end-.391&&off<3.+.343*t)discard;
      }
    }
    if(tile>0.){
      vec3 id=vec3(coord,tile-1.);
      vec3 co=texture(albedo,id).rgb;
      // Muted natural finishes are balanced independently of the exterior
      // facade tint. Retain the high-frequency grain, including at a grazing angle.
      float grain=dot(co,vec3(.24,.62,.14));
      if(kind==6.||kind==7.){
        vec3 neutral=kind==6.?vec3(.654,.514,.39):vec3(.761,.557,.401);
        vec3 stain=kind==6.?vec3(.808,.711,.603):vec3(.794,.692,.576);
        vec3 grainRGB=co-neutral;
        co=stain+grainRGB*1.078;
        roughness=clamp(roughness+(grain-.551)*.38,.309,.557);
      }else if(kind==8.||kind==12.||kind==14.){
        // Fine threads in diffuse light. Fade the warp in the distance.
        vec2 loopUV=coord*(kind==8.?192.:114.);
        vec2 valid=1.-smoothstep(vec2(.142),vec2(.521),fwidth(loopUV));
        vec2 threads=cos(loopUV*6.283185)*valid;
        float fibre=dot(threads,vec2(.019,.024));
        float tuft=texture(albedo,vec3(coord*.251,tile-1.)).r;
        float knit=kind==14.?1.5:1.;
        co=vec3(.958+knit*(1.558*(grain-.87)+.81*(tuft-.87)+fibre));
      }else if(tile==13.){
        co=mix(vec3(.947,.943,.934),co,kind==9.?.563:.363);
      }else if(kind==11.){
        co=vec3(.94,.926,.901)+vec3((grain-.846)*.422);
      }
      base*=co*co;
      if(distance<58.){
        vec3 nMap=texture(relief,id).xyz*2.-1.;
        float strength=tile<10.?.71:.225;
        if(kind==6.||kind==7.)strength=.51;
        if(tile==13.)strength=.156;
        if(kind==8.||kind==12.||kind==14.)strength=.61;
        nMap.xy*=mix(strength,.0,smoothstep(22.,58.,distance));
        #if defined(SHEET) && !defined(USE_INSTANCING)
         if(kind==8.||kind==14.){
           float height=tailoring(coord,kind);
           vec2 u=dFdx(coord),v=dFdy(coord);
           float det=u.x*v.y-u.y*v.x;
           vec2 slope=vec2(v.y,-v.x)*dFdx(height)+vec2(-u.y,u.x)*dFdy(height);
           float filterK=1.-smoothstep(.032,.096,max(length(u),length(v)));
           nMap.xy-=filterK*clamp(slope*(sign(det)/max(1e-12,abs(det))),vec2(-.37),vec2(.37));
           ao*=clamp(1.+filterK*height*15.,.82,1.013);
         }
        #endif
        N=normalFromMap(N,nMap,kind);
      }
    }
    #ifdef VEGETATION
     base*=leaf.rgb*leaf.rgb*1.144;
     N=normalize(N*vec3(.586,.326,.586)+vec3(0.,.689,0.));
     kind=1.;
    #endif
    float sunK=max(0.,dot(N,sun));
    float bounce=.5+.5*N.y;
    vec3 fill=skyRGB*mix(vec3(.61,.442,.291),vec3(1.,1.,1.),bounce);
    float shade=sunlight(point,baseN);
    vec3 key=sunRGB*sunK*shade;
    if(kind==1.){
      key=sunRGB*(.647*sunK+.414+.431*max(0.,-dot(N,sun)))*shade;
      fill*=1.012;
    }
    float underground=1.-smoothstep(-2.852,-.019,point.y);
    if(underground>.01){
      fill=mix(fill,vec3(.205,.178,.137),underground);
      if(point.z< -8.||point.x<36.89)key*=1.-underground;
    }
    float parking=0.;
    float lineReflection=0.;
    if(hasPark>.5 && point.y<-.143){
       vec3 local=(point+baseN*.282-parkOrigin)/parkExtent;
       if(all(greaterThan(local,vec3(.0)))&&all(lessThan(local,vec3(1.)))){
          // Do not darken the open approach where the ramp still sees the sky.
          float ramp=smoothstep(36.64,37.03,point.x)*smoothstep(-10.68,-7.88,point.z);
          parking=(1.-ramp)*(1.-smoothstep(-.487,-.153,point.y));
          vec3 light=texture(parkField,local).rgb;
          float occluded=.29+.733*smoothstep(.22,.89,light.b);
          float level=point.y+3.62;
          float direct=light.g*light.g;
          vec3 lighting=vec3(1.,.831,.655)*direct*4.08+vec3(.028,.027,.024);
          lighting*=mix(.575,1.,bounce);
          lighting+=light.r*light.r*skyRGB*1.042;
          fill=mix(fill,lighting*occluded,parking);
          float edge=1.-.22*(1.-smoothstep(.0,.257,level))*(1.-max(0.,baseN.y));
          ao*=mix(1.,occluded*edge,parking);
          key*=1.-parking;
          shade*=1.-parking;
          // Approximate the reflection of the actual strip luminaires in the
          // sealed concrete. Broaden the lobe at oblique viewing angles.
          vec3 reflection=reflect(-V,normalize(mix(baseN,N,.273)));
          if(baseN.y>.89&&abs(level)<.057&&reflection.y>.022){
             float plane=(-.907-point.y)/reflection.y;
             vec2 hit=point.xz+reflection.xz*plane;
             float stepX=clamp(floor((hit.x+31.4)/8.014+.5),0.,8.);
             float across=abs(hit.x+31.4-stepX*8.014);
             float row=min(abs(hit.y+15.991),min(abs(hit.y+2.496),abs(hit.y-3.084)));
             float blur=.285+plane*.088;
             vec2 ds=max(vec2(across,row)-vec2(.92,.15),vec2(0.))/blur;
             lineReflection=exp(-dot(ds,ds)*.816)*parking*.179/(1.+.243*blur);
          }
       }
    }
    if(kind==5.)fill*=.738;
    vec3 delta=vec3(0.);
    for(int i=0;i<8;i++){
      vec4 light=nearLights[i];
      vec3 d=light.xyz-point;
      float r2=dot(d,d)+.159;
      float L=light.w/r2;
      delta+=vec3(1.,.689,.351)*L*(.206+max(0.,dot(N,d)*inversesqrt(r2)));
    }
    delta*=1.-.804*parking;
    if(point.y<1.54&&point.y>-.176&&inside<.5){
      float groundShade=texture2D(groundAO,point.xz/112.+.5).r;
      float effect=1.-smoothstep(-.012,1.423,point.y);
      ao*=mix(1.,groundShade*.915+.085,effect);
      key*=mix(1.,.834+groundShade*.166,effect);
    }
    if(bakeMode>.5){
      vec3 b=point+baseN*(.901/bakeScale);
      if(bakeMode>1.5)b=vec3(abs(b.x)-.167,b.y-.224,b.z-(b.x<0.?-.927:.916));
      else b=(into*vec4(b,1.)).xyz;
      vec3 ix=(b-bakeBase)/bakeSpan;
      if(all(greaterThan(ix,vec3(0.)))&&all(lessThan(ix,vec3(1.)))){
         float yy=bakeMode>1.5&&b.y>3.203?3.365:0.;
         float level=b.y-yy;
         // Ground furniture even when a leg is hidden by the tabletop in
         // screen space. Only the receiving floor and rugs use the atlas.
         float floorY=level-baseN.y*(.901/bakeScale);
         if(floorY>=-.011&&floorY<.091&&baseN.y>.977&&b.x>0.&&b.z>0.){
           vec2 st=b.xz/vec2(8.,13.);
           if(bakeMode>1.5)st.y=(st.y+step(1.,yy))*.5;
           float contact=texture2D(floorLight,st).r;
           ao*=mix(contact,1.,smoothstep(.049,.091,floorY));
         }
         vec3 sampleAt=ix;
         sampleAt.y=(yy+clamp(level,.129,2.823)-bakeBase.y)/bakeSpan.y;
         // First-order, direction-sensitive skylight. Both halves of the
         // same 3D texture use metric coordinates, including mirrored units.
         sampleAt.z=clamp(sampleAt.z,.007,.993)*.5;
         vec3 light=texture(bake,sampleAt).rgb;
         vec3 moment=(texture(bake,sampleAt+vec3(0.,0.,.5)).rgb-.502)*2.;
         vec3 localN=bakeMode>1.5?vec3(N.x*sign(point.x),N.yz):mat3(into)*N;
         float k=clamp(dot(localN,moment),-.79,.79);
         float skylight=(.236+light.x*(1.456+1.764*light.x))*(1.+.842*k);
         float directLamp=light.y*light.y;
         float softAO=.382+.713*smoothstep(.186,.862,light.z);
         softAO*=.853+.147*smoothstep(.002,.298,min(abs(level),abs(3.08-level)));
         float fade=1.-smoothstep(.453,.5,max(max(abs(ix.x-.5),abs(ix.y-.5)),abs(ix.z-.5)));
         float volume=clamp(fade*2.9,0.,1.);
         if(bakeMode>1.5)volume*=smoothstep(-2.799,.224,b.z);
         vec3 ambient=skyRGB*vec3(1.299,1.127,.928)*skylight*mix(.831,1.03,bounce);
         // Warmer floor and joinery return below the window, cooler sky above.
         ambient+=vec3(.066,.041,.023)*(1.-midnight)*(1.-bounce*.63)*light.z;
         vec3 practical=vec3(1.0,.817,.629)*directLamp*(.473+artificial*.892);
         fill=mix(fill,(ambient+practical)*softAO,volume);
         delta*=mix(1.,.66+.28*smoothstep(.011,.48,light.g),volume);
         ao*=mix(1.,softAO,volume*.514);
      }
    }
    vec3 colour=base*((fill+delta)*ao+key*(.713+.287*ao));
    float alpha=1.;
    #ifdef GLASS
      if(roughness>.9) {
        colour=mix(colour,vec3(.623,.701,.685)*(.73-.58*midnight),.61);
        alpha=.96;
      }
    #endif
    float ndv=max(0.,dot(N,V));
    vec3 ref=reflect(-V,N);
    if(roughness<.595||metal>.16){
       float fresnel=pow(1.-ndv,4.);
       vec3 env=skyAt(ref,roughness);
       env=mix(env,vec3(.113,.117,.082)*(.993-midnight*.632),smoothstep(.0,.23,-ref.y));
       if(hasProbe>.5)env=mix(env,textureLod(probe,ref,roughness*5.).rgb,.856);
       env=mix(env,env*(.135+.795*hasProbe)+vec3(.028,.023,.015),parking);
       float F=(.032+.74*metal+.456*fresnel);
       if(kind==6.||kind==7.||kind==11.)F*=mix(.836,1.25,1.-ndv);
       if(metal>.51&&kind!=13.)env*=.685;
       if(kind==13.)F=.976;
       float specK=pow(max(0.,dot(ref,sun)),min(934.,8./max(.018,roughness*roughness)));
       colour=colour*(1.-.64*metal)+mix(vec3(1.),base,metal*.68)*F*(env*(1.-roughness*.76)+shade*sunRGB*specK*2.54)*ao;
       #ifdef GLASS
         alpha=.177+.54*fresnel;
         colour=env*.523+shade*specK*sunRGB*1.73+base*.057;
         if(kind==3.)alpha*=.582;
       #endif
    }
    if(kind==8.||kind==12.||kind==14.)colour+=base*fill*ao*.28*pow(1.-ndv,3.);
    if(kind==13.&&phase<.5&&hasPlanar>.5&&abs(dot(reflectPlane,vec4(point,1.)))<.005){
       vec2 st=gl_FragCoord.xy*displaySpan;
       vec3 reflected=texture2D(planar,vec2(1.-st.x,st.y)).rgb;
       colour=reflected*vec3(.917,.941,.938)+.019*fill;
    }
    if(kind==10.)colour+=base*(.372+artificial*2.137);
    if(kind==2.||kind==4.)colour+=base*(.163+artificial*(kind==2.?2.45:5.372)+underground*2.93);
    colour+=lineReflection*vec3(1.,.866,.733)*ao;
    float haze=smoothstep(26.,185.,distance);
    vec3 mist=mix(vec3(.736,.777,.804),vec3(.868,.627,.497),sunset);
    mist=mix(mist,vec3(.059,.093,.166),midnight);
    mist=mix(mist,vec3(.036,.034,.031),parking);
    colour=mix(colour,mist,clamp(haze*fogK*60.+.009*smoothstep(6.,81.,distance),0.,.77));
    if(highlight>.01){
      vec3 q=point-focus;
      vec3 pr=vec3(dot(q.xz,vec2(focusDir.x,-focusDir.y)),q.y,dot(q.xz,focusDir.yx));
      float d=max(max(abs(pr.x)-focusDim.x,abs(pr.y)-focusDim.y),abs(pr.z)-focusDim.z);
      if(d<0.){
       float band=smoothstep(-.112,-.014,d);
       colour=mix(colour,accent,highlight*(.096+band*.752));
       alpha=max(alpha,highlight*.35);
      }
    }
    gl_FragColor=vec4(colour,alpha);
    #ifdef VEGETATION
      gl_FragColor.a=.05;
    #endif
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }`;function qo(i,e){let t=!!e.GLASS,n=new At({uniforms:i,vertexShader:zg,fragmentShader:kg,side:e.VEGETATION||e.SHEET?sn:mn,defines:e,transparent:t,depthWrite:!t});return e.VEGETATION&&(n.forceSinglePass=!0),n}var Ih=i=>new L().fromArray(i);async function Yo(i,e){if(!/^[a-z0-9-]+$/.test(i))throw Error("Unbekanntes Modell.");let t=await fetch("/raeume/"+i+".bin",{signal:e});if(!t.ok)throw Error("Das Modell ist zurzeit nicht erreichbar.");let n=new Uint8Array(await t.arrayBuffer()),r=n[0]===31&&n[1]===139?Wo(n):n;return JSON.parse(new TextDecoder().decode(r))}var Vg=new L(0,1,0),Gg=()=>new xi(.5,24,16),Ch={b:()=>new bn(1,1,1),b3:()=>new Ci(1,1,1,1,.022),b9:()=>new Ci(1,1,1,1,.067),b16:()=>new Ci(1,1,1,1,.145),b32:()=>new Ci(1,1,1,2,.291),sphere:Gg,berry:()=>new Gr(.5,0),q:()=>new Sn(1,1)},Hg=(i,e)=>i[0]==="b"&&i!=="berry"&&i.length>1?+i.slice(1)<5?e?"b3":"b":+i.slice(1)<12?"b9":e&&+i.slice(1)>23?"b32":"b16":i;function Wg(i,e=!1){if(Ch[i])return Ch[i]();if(i[0]==="c"){let[t,n]=i.slice(1).split(":").map(Number);return new Vr(.005*n,.5,1,e?Math.min(t,13):t,1,n===0)}throw new Error("Form "+i)}var Xg=(i,e,t=1)=>{e[0]=i>>16&255,e[1]=i>>8&255,e[2]=i&255,e[3]=Math.min(255,Math.floor(255*t))};function qg(i,e){return[vr.indexOf(e.map)+1,Math.round(255*(e.rough??.728)),Math.round(255*(e.metal??0)),e.kind??(e.leaf?1:i==="glow"?2:i==="clear"?3:i==="lamp"?4:i==="ceiling"?5:0)]}function Yg(i,e,t){let n=1;return i==="proxy"&&(n=.525),e==="curtain"&&(n*=.893),e==="ceiling"&&(n*=.814),e==="planks"&&(n*=.856),e==="meadow"&&(n*=1),i==="far"&&(n*=.674),i==="garage"&&(n*=.84),e==="metal"&&t[1]<.88&&(n*=.87),n}function Rh(i,e,t,n,r){return t.fromArray(e),e.length===11?n.fromArray(e,7).normalize():n.setFromAxisAngle(Vg,e[7]||0),r.set(e[3],e[4],e[5]),i.compose(t,n,r)}function Zg(i,e,t){let n=new Jt;n.name="signs",e.add(n),t.signs=n;for(let[r,s,o,a,h,l,f,u,d,m,_]of i.labels){let g=document.createElement("canvas");g.width=Math.max(128,Math.ceil(166*h/l)),g.height=166;let p=g.getContext("2d");d&&(p.fillStyle=new nt(d).getStyle(),p.fillRect(0,0,g.width,g.height)),p.font=(m==="haus"?"500 ":"600 ")+"127px Arial,Helvetica,sans-serif",p.textBaseline="middle",p.textAlign="center",p.fillStyle="#"+f.toString(16).padStart(6,"0"),p.fillText(r,g.width/2,g.height*.558,g.width*.981);let c=new On(g);c.colorSpace=Nt;let y=new pi({map:c,alphaTest:.2,transparent:!0,depthWrite:!1});_==="garage"&&y.color.setHex(12959148);let x=new vt(new Sn(h,l),y);x.position.set(s,o,a),x.rotation.y=u,x.renderOrder=2,x.userData.part=_,x.name=r,n.add(x)}}function xr(i,e,t,n=!1){let r=new Jt,s={},o={},a={},h=new je,l=new L,f=new Tt,u=new L,d={},m=0;function _(c,y=!1,x=!1){let v=c==="misc"||c==="q"?{SHEET:1}:c[0]==="b"&&c!=="berry"?{WORLD_UV:1}:c[0]==="c"?{TUBE_UV:1}:{};c[0]==="b"&&c!=="berry"&&c.length>1&&(v.BEVEL=1),y&&(v.GLASS=1),x&&(v.PROXY=1);let A=Object.keys(v).join("|");return a[A]||(a[A]=qo(e,v)),a[A]}let g=new Map(i.lots.map((c,y)=>[c.id,y+1]));for(let[c,y]of Object.entries(i.blocks)){let x=c.startsWith("proxy/"),v=x?"proxy":c.startsWith("block")?"architecture":c;s[v]||(s[v]=new Jt,s[v].name=v,r.add(s[v]));let A=o[v]||=new Map,E=x?g.get(c.slice(6)):0;for(let[T,R]of Object.entries(y)){let[M,b]=T.split("|"),C=i.paint[b]||{},D=!!C.opacity,F=M[0]==="m"?"misc":Hg(M,n||v==="houseA"||v==="houseB"),O=F+(D?"/G":"");A.has(O)||A.set(O,{form:F,glass:D,info:[]});let k=A.get(O).info,z=qg(b,C),$=[1/(C.tile?.[0]||1),1/(C.tile?.[1]||1)];for(let V of R){let ee=[];Xg(V[6],ee,Yg(v,b,V)),k.push({name:M,arr:V,color:ee,surface:z,repeat:$,finish:b,index:E}),m++}}}for(let[c,y]of Object.entries(o))for(let{form:x,glass:v,info:A}of y.values()){let E,T,R=_(x,v,c==="proxy");if(x!=="misc"){T=Wg(x,t&&!n);let M=A.length;E=new gi(T,R,M);let b=new Uint8Array(M*4),C=new Uint8Array(M*4),D=new Float32Array(M*2),F=c==="proxy"?new Uint8Array(M):null;for(let O=0;O<M;O++){let{arr:k,color:z,surface:$,repeat:V,finish:ee,index:te}=A[O];b.set(z,O*4),C.set($,O*4),D.set(V,O*2),F&&(F[O]=te),E.setMatrixAt(O,Rh(h,k,l,f,u))}T.setAttribute("dye",new Ht(b,4,!0)),T.setAttribute("surface",new Ht(C,4,!0)),T.setAttribute("repeatUV",new Ht(D,2)),F&&T.setAttribute("mask",new Ht(F,1,!1)),E.computeBoundingSphere()}else{T=new Bt;let M=[],b=[],C=[],D=[],F=[],O=[];for(let{name:k,arr:z,color:$,surface:V,repeat:ee,finish:te}of A){let Y=function(W){l.fromArray(de,W*3).applyMatrix4(h),M.push(l.x,l.y,l.z),b.push(...$),D.push(...ee),F.push(...V),C.push(Pe[W*2]??l.x,Pe[W*2+1]??l.z)};var p=Y;Rh(h,z,l,f,u);let[de,he,Pe]=i.custom[k],ze=te==="lacquer"||te==="reflect"||!v&&te!=="chalk"&&(n||c==="houseA"||c==="houseB"),De=M.length/3;if(ze){for(let W=0;W<de.length/3;W++)Y(W);for(let W of he)O.push(De+W)}else for(let W of he)O.push(M.length/3),Y(W)}T.setIndex(O),T.setAttribute("position",new ut(M,3)),T.setAttribute("dye",new tr(b,4,!0)),T.setAttribute("surface",new tr(F,4,!0)),T.setAttribute("repeatUV",new ut(D,2)),T.setAttribute("uv",new ut(C,2)),T.computeVertexNormals(),T.computeBoundingSphere(),E=new vt(T,R)}E.name=c+"/"+x+(v?"/glass":""),E.renderOrder=v?5:c==="far"?15:c==="village"?9:0,E.userData.isGlass=v,E.matrixAutoUpdate=!1,s[c].add(E)}return Zg(i,r,s),{root:r,parts:s,amount:m,mats:a}}function Zo(i){let e=new Set,t=new Set;i.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material),n.isInstancedMesh&&n.dispose()}),i.removeFromParent();for(let n of e)n.dispose();for(let n of t)n.map&&n.map.dispose(),n.dispose()}var Ph=`
 varying vec2 uv0;
 void main(){uv0=.5*position.xy+.5;gl_Position=vec4(position.xy,0.,1.);}`,Jg=`
 varying vec2 uv0;
 uniform sampler2D picture,depthMap;
 uniform vec2 pixel,span,clip,offset;
 uniform float strength,bloom,gain;
 vec3 scenePoint(vec2 uv){
   float z=texture2D(depthMap,uv).x;
   float dist=clip.x/(1.-z*clip.y);
   return vec3((uv*2.-1.+offset)*span,-1.)*dist;
 }
 float occlusion(vec3 p){
   vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
   vec3 a=scenePoint(uv0+dx)-p,b=p-scenePoint(uv0-dx);
   vec3 c=scenePoint(uv0+dy)-p,d=p-scenePoint(uv0-dy);
   vec3 n=normalize(cross(dot(a,a)<dot(b,b)?a:b,dot(c,c)<dot(d,d)?c:d));
   float radius=clamp(-p.z*.105,.305,3.16);
   float stepSize=clamp(-radius/(p.z*span.y*2.),pixel.y*5.,.145);
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float theta=(noise-.5)*.586;
   vec2 turn=vec2(cos(theta),sin(theta));
   float amt=0.;
   for(int j=0;j<24;j++){
     vec2 shift=turn*vec2(pixel.x/pixel.y,1.);
     float q=(float(j)+noise*.76+.26)/24.;
     vec3 v=scenePoint(uv0+shift*(stepSize*q*q+pixel.y*1.518))-p;
     float l2=dot(v,v);
     float u=dot(n,v)*inversesqrt(l2+.000001);
     amt+=max(u-.119,0.)*(1.-smoothstep(0.,radius*radius,l2));
     turn=mat2(-.737,.676,-.676,-.737)*turn;
   }
   return clamp(1.-amt*.113*strength,.286,1.);
 }
 void main(){
   vec3 p=scenePoint(uv0);
   gl_FragColor=vec4(p.z> -137.?occlusion(p):1.,-p.z,0.,1.);
 }
`,$g=`
 varying vec2 uv0;
 uniform sampler2D picture,depthMap,visibility;
 uniform vec2 pixel,clip,aoStep;
 uniform float strength,bloom,gain;
 float filtered(float z){
    // Nine tent-filter taps. Depth weights keep foreground silhouettes
    // separate and remove stippling on plaster and soft fabrics.
    vec2 acc=vec2(0.);
    for(int j=-1;j<=1;j++){
      for(int i=-1;i<=1;i++){
        vec2 shift=vec2(float(i),float(j));
        vec2 pair=texture2D(visibility,uv0+shift*aoStep).rg;
        float falloff=(pair.y-z)/(.013+.006*z);
        float w=1./((1.+dot(shift,shift)*.65)*(1.+falloff*falloff));
        acc+=w*vec2(pair.x,1.);
      }
    }
    return (acc.x+.002)/(acc.y+.002);
 }
 vec3 hi(vec2 pt){
    vec3 c=texture2D(picture,pt).rgb;
    float b=dot(c,vec3(.26,.605,.135));
    return c*(smoothstep(1.44,3.37,b)/max(1.,b*.215));
 }
 void main(){
   float z=clip.x/(1.-texture2D(depthMap,uv0).x*clip.y);
   vec3 col=texture2D(picture,uv0).rgb;
   if(z<137.&&strength>.0){
     float k=mix(1.,filtered(z),texture2D(picture,uv0).a);
     col*=mix(vec3(k,k*.97+.03,k*.916+.084),vec3(1.),smoothstep(.931,2.8,max(max(col.x,col.y),col.z))*.552);
   }
   if(bloom>.0){
    vec2 t=vec2(.857,.514);
    vec3 light=vec3(0.);
    for(int j=0;j<6;j++){
      light+=.102*hi(uv0+t*pixel*3.814)+.053*hi(uv0+t*pixel*12.316);
      t=mat2(.5,.866025,-.866025,.5)*t;
    }
    col+=bloom*light;
   }
   float r=length(uv0-.5);
   col*=gain*(1.-.103*smoothstep(.246,.747,r));
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   vec3 rgb=gl_FragColor.rgb;
   float gray=dot(rgb,vec3(.279,.616,.105));
   rgb=max(vec3(.0),mix(vec3(gray),rgb,1.156));
   rgb*=mix(vec3(.702,.717,.745),vec3(1.099,1.074,1.057),smoothstep(vec3(.0),vec3(.604),rgb));
   gl_FragColor=vec4(rgb,1.);
   #include <colorspace_fragment>
 }`;function vl(i,e,t=an,n=0){let r=new Vt(i,e,{type:t,depthBuffer:!0,samples:n,minFilter:gt,magFilter:gt});return r.depthTexture=new vi(i,e,Tn),r.depthTexture.minFilter=r.depthTexture.magFilter=wt,r}function Dh(i,e,t,n){let r=i.extensions.has("EXT_color_buffer_float"),s=i.getContext(),o=r?Array.from(s.getInternalformatParameter(s.RENDERBUFFER,s.RGBA16F,s.SAMPLES)||[]):[],a=r?Math.max(0,...o.filter(x=>x<=4)):0,h=vl(2,2,r?an:Rt,a),l=new Bt;l.setAttribute("position",new ut([-1,-1,0,3,-1,0,-1,3,0],3));let f=new Vt(1,1,{depthBuffer:!1,type:r?an:Rt,minFilter:wt,magFilter:wt}),u={visibility:{value:f.texture},aoStep:{value:new Ge},picture:{value:h.texture},depthMap:{value:h.depthTexture},pixel:{value:new Ge},clip:{value:new Ge},span:{value:new Ge},offset:{value:new Ge},strength:{value:.934},bloom:{value:.068},gain:{value:1}},d=new At({vertexShader:Ph,fragmentShader:Jg,uniforms:u,depthWrite:!1,depthTest:!1,toneMapped:!1}),m=new At({vertexShader:Ph,fragmentShader:$g,uniforms:u,depthWrite:!1,depthTest:!1,toneMapped:!0}),_=new mi,g=new yi(-1,1,1,-1,0,1),p=new vt(l,m);p.frustumCulled=!1,_.add(p);let c=new Ge;return{draw:({fast:x=!1,raw:v=!1}={})=>{if(v||!r)return i.render(e,t),{...i.info.render};i.getDrawingBufferSize(c);let A=c.x,E=c.y;u.clip.value.set(t.near,1-t.near/t.far);let T=t.projectionMatrix.elements;u.span.value.set(1/T[0],1/T[5]),u.offset.value.set(T[8],T[9]),h.setSize(A,E),u.pixel.value.set(1/A,1/E),u.strength.value=x&&n?0:.963,u.bloom.value=x&&n?0:.072,i.setRenderTarget(h),i.render(e,t);let R={...i.info.render};if(u.strength.value>0){let M=n?.536:.738,b=Math.ceil(A*M),C=Math.ceil(E*M);f.setSize(b,C),u.aoStep.value.set(1/b,1/C),p.material=d,i.setRenderTarget(f),i.render(_,g),p.material=m}return i.setRenderTarget(null),i.render(_,g),R},msaa:a,args:u,dispose(){l.dispose(),h.dispose(),m.dispose(),d.dispose(),f.dispose()}}}function Lh(i,e,t,n,r){let s=i.capabilities.maxTextureSize,o=Math.min(s,r?2048:3072),a=Math.min(s,r?1024:2048),h=[vl(o,o,Rt),vl(a,a,Rt)],l=new yi(-1,1,1,-1,1,230);function f(u,d,m,_=[]){let g=h[u],p=_.map(c=>c.visible);for(let c of _)c.visible=!1;t.visible=!1,Object.assign(l,{left:-m,right:m,top:m,bottom:-m}),l.position.copy(d).addScaledVector(n.sun.value,109),l.lookAt(d),l.updateProjectionMatrix(),l.updateMatrixWorld(),n["basis"+u].value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),n["step"+u].value=1/g.width,n["bias"+u].value=(u?Math.max(13e-6,.00168*m/g.width):125e-6)*Math.max(1,3072/o),n["shade"+u].value=null,n.phase.value=1,i.setRenderTarget(g),i.render(e,l),i.setRenderTarget(null),n["shade"+u].value=g.depthTexture,n.phase.value=0,n.shadows.value=1,u&&(n.hasClose.value=1),t.visible=!0,_.forEach((c,y)=>c.visible=p[y])}return{make:f,dispose(){h.forEach(u=>u.dispose())}}}function Uh(i,e,t,n){let r=n?128:256,s=new ir(r,{type:i.extensions.has("EXT_color_buffer_float")?an:Rt,generateMipmaps:!0,minFilter:on}),o=new nr(.073,421,s);function a(h){t.phase.value=2,t.hasProbe.value=0,t.probe.value=null,o.position.copy(h),o.update(i,e),t.probe.value=s.texture,t.hasProbe.value=1,t.phase.value=0}return{make:a,dispose(){s.dispose()}}}function Fh(i,e,t,n,r){let s=new St,o=new L,a=new je,h=new Nn,l=new Ge,f=new Tt,u=new tn,d=null,m=[],_=[],g=new je,p=new L,c=new L;function y([E,,T,R,M],b){let{cx:C,cz:D,dx:F,dz:O}=b,k=R<M,z=k?p.x-E:p.z-T,$=k?p.z-T:p.x-E,V=k?C-E:D-T,ee=k?D-T:C-E,te=k?F:O,de=k?O:F;if(z*(V+te)>=0||z*(V-te)>=0)return!1;let he=(k?M:R)*.5-.003;return Math.abs($+(ee+de-$)*z/(z-V-te))<he&&Math.abs($+(ee-de-$)*z/(z-V+te))<he}function x(E,T){m=[],T?g.copy(T).invert():g.identity(),_=E?.ground?.filter(R=>R[6]==="wall"&&Math.abs(R[5])<1e-5)??[];for(let R of Object.values(E?.blocks??{}))for(let[M,b]of Object.entries(R))if(M.endsWith("|mirror"))for(let C of b){let D=new L().fromArray(C),F=new L(0,1,0).applyQuaternion(f.fromArray(C,7)).normalize();D.addScaledVector(F,C[4]*.5);let O=C[3]*.501;c.set(F.z,0,-F.x).multiplyScalar(O);let k={cx:D.x,cz:D.z,dx:c.x,dz:c.z,occluders:_.filter(z=>D.y>z[1]+.5&&D.y<z[1]+2.9)};T&&(D.applyMatrix4(T),F.transformDirection(T)),m.push({...k,normal:F,sphere:new Mn(D,O)})}v()}function v(){n.hasPlanar.value=0,n.planar.value=null}function A(E){if(v(),!m.length||!n.inside.value)return;t.updateMatrixWorld(),h.setFromProjectionMatrix(a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),p.copy(t.position).applyMatrix4(g);let T=null,R=21;for(let O of m){let{sphere:k,normal:z}=O,$=k.center.distanceToSquared(t.position);$>=R||Math.abs(k.center.y-t.position.y)>1.65||!h.intersectsSphere(k)||o.subVectors(t.position,k.center).dot(z)<.036||O.occluders.some(V=>y(V,O))||(T=O,R=$)}if(!T)return;i.getDrawingBufferSize(l),d||(d=new Vt(1,1,{type:i.extensions.has("EXT_color_buffer_float")?an:Rt,depthBuffer:!0}));let M=Math.min(r?.55:.79,(r?656:1136)/Math.max(l.x,l.y));d.setSize(Math.ceil(l.x*M),Math.ceil(l.y*M));let{normal:b,sphere:C}=T;u.setFromNormalAndCoplanarPoint(b,C.center);let D=u.distanceToPoint(t.position);s.position.copy(t.position).addScaledVector(b,-2*D),t.getWorldDirection(o).reflect(b),s.lookAt(o.add(s.position)),s.projectionMatrix.copy(t.projectionMatrix),s.projectionMatrix.elements[8]*=-1,s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.updateMatrixWorld(),n.reflectPlane.value.set(b.x,b.y,b.z,u.constant),n.displaySpan.value.set(1/l.x,1/l.y),n.phase.value=3;let F=i.getRenderTarget();try{i.setRenderTarget(d),i.render(e,s),n.planar.value=d.texture,n.hasPlanar.value=1}finally{i.setRenderTarget(F),n.phase.value=0}}return{set:x,make:A,dispose(){v(),d?.dispose(),m=[]}}}async function ts(i,e,t=null,n=()=>!0){let{controller:r,u:s}=i,o=await fetch("/raeume/licht-"+e+".bin",{signal:r.signal});if(!o.ok)return;let a=new Uint8Array(await o.arrayBuffer());if(!n()||r.signal.aborted)return;a[0]===31&&a[1]===139&&(a=Wo(a));let h=new DataView(a.buffer,a.byteOffset,28),[l,f,u]=[0,4,8].map(v=>h.getFloat32(v,!0)),[d,m,_,g]=[12,16,20,24].map(v=>h.getUint32(v,!0)),p=d*m*_,c=e!==5&&a.length===28+p*6;if(p<1||!c&&a.length!==28+p*3)return;let y=new Uint8Array(p*(e===5?4:8));for(let v=0;v<p;v++)if(y[4*v]=a[28+v]*4,y[4*v+1]=a[28+p+v]*4,y[4*v+2]=a[28+p*2+v]*4,y[4*v+3]=255,e!==5){let A=4*(v+p);for(let E=0;E<3;E++)y[A+E]=c?a[28+p*(3+E)+v]*8+4:128;y[A+3]=255}let x=new Qi(y,d,m,e===5?_:_*2);if(x.minFilter=x.magFilter=gt,x.unpackAlignment=1,x.needsUpdate=!0,e===5){s.parkField.value?.dispose(),s.parkField.value=x,s.parkOrigin.value.set(l,f,u),s.parkExtent.value.set(d/g,m/g,_/g),s.hasPark.value=1,i.request();return}s.bake.value?.dispose(),s.bake.value=x,s.bakeBase.value.set(l,f,u),s.bakeSpan.value.set(d/g,m/g,_/g),s.bakeScale.value=g,s.bakeMode.value=e===4?2:1,t&&s.into.value.copy(t),i.request()}function Nh(i,e,t){let n=document.createElement("canvas"),r=t?512:1024;n.width=n.height=r;let s=n.getContext("2d",{alpha:!1}),o=r/112;s.fillStyle="#fff",s.fillRect(0,0,r,r),s.translate(r/2,r/2),s.scale(o,o);function a(f,u,d,m,_,g=0){s.save(),s.translate(f,u),s.rotate(-g),s.scale(d,m);let p=s.createRadialGradient(0,0,0,0,0,.57);p.addColorStop(0,"rgba(0,0,0,"+_+")"),p.addColorStop(.69,"rgba(0,0,0,"+_*.49+")"),p.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=p,s.fillRect(-.6,-.6,1.2,1.2),s.restore()}for(let[,f,u,d,m,_,,g]of i.trees)u>.51||g==="far"||(a(f,d,_*1.37,_*1.396,.246),a(f,d,m*.192,m*.192,.59));for(let[f,u,d,m,_,g,p,c,,y]of i.beds)if(!(d>.47))if(f==="hedge"){let x=Math.ceil(Math.max(_,g));for(let v=0;v<x;v++){let A=(v+.5)/x-.5;a(u+(_>g?A*_:0),m+(_<=g?A*g:0),2.33,2.311,.473,c)}}else a(u,m,_*1.323,g*1.285,.576,c);for(let[f,u,d,m,_,g,p,c]of i.colliders)if(!(u<-.246||u>.32))if(m>5&&g>5){s.save(),s.translate(f,d),s.rotate(-p);for(let y=0;y<18;y++){s.fillStyle="rgba(0,0,0,"+(.026+.065*(1-y/18))+")";let x=.18+h(y/18,2.3)*4.86;s.fillRect(-(m+x)/2,-(g+x)/2,m+x,g+x)}s.restore()}else _>.29&&(m>.19||g>.19)&&a(f,d,m+.76,g+.76,.484,p);function h(f,u){return Math.pow(f,u)}let l=new On(n);l.flipY=!1,l.needsUpdate=!0,e.groundAO.value=l}var xl=2*Math.PI;function Jo(i){let e=(i*302023|0)^167331;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Oh(i){let e=Jo(1703),t=document.createElement("canvas"),n=i?304:488;t.width=t.height=n*4;let r=t.getContext("2d");r.scale(n/512,n/512);let s=(_,g)=>_+e()*(g-_);function o(_,g,p,c,y,x){r.strokeStyle=x,r.lineWidth=y,r.beginPath(),r.moveTo(_,g),r.lineTo(p,c),r.stroke()}function a(_,g,p,c,y,x){r.fillStyle=x,r.beginPath(),r.ellipse(_,g,p,c,y,0,xl),r.fill()}function h(_){return"rgb("+[_*.981,_,_*.964].map(Math.round).join(",")+")"}function l(_,g,p,c,y,x){let v=Math.round(x);r.save(),r.translate(_,g),r.rotate(y),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-c*.81,-p*.06,-c*.51,-p*.64,0,-p),r.bezierCurveTo(c*.27,-p*.57,c*.98,-p*.17,0,0),r.fillStyle=h(v),r.fill(),p>22&&(r.beginPath(),r.moveTo(0,0),r.lineTo(0,-p),r.bezierCurveTo(c*.27,-p*.57,c*.98,-p*.17,0,0),r.fillStyle=h(v*.894),r.fill(),r.lineWidth=.95,r.strokeStyle="rgba(249,252,245,.84)",r.beginPath(),r.moveTo(0,2),r.lineTo(0,-p*.866),r.stroke()),r.restore()}function f(_,g,p,c,y,x=!1){let v=_,A=g,E=p,T=5;for(let R=0;R<T;R++){E+=s(-.308,.31);let M=v+Math.sin(E)*c/T,b=A-Math.cos(E)*c/T;o(v,A,M,b,y*2.03+2.86-R*.26,h(125));let C=R%2===1?1:-1;if(y>0&&R>0)f(M,b,E+C*s(.571,1.175),c*s(.271,.506),y-1,x),R===T-1&&f(M,b,E-.08*C,c*.31,y-1,x);else if(!y){let D=s(18,35);x&&(D*=1.22),l(M,b,D,D*s(.397,.761)*(x?.347:1),E+C*s(.71,1.72),s(158,268)),R>4&&l(M,b,D*.86,D*(x?.237:.532),E-C*s(.562,1.101),s(181,257))}v=M,A=b}}function u(_){let g=_===1;for(let p=0;p<(g?58:70);p++){let c=s(146,372),y=s(489,517),x=s(-1,1),v=463-(1-Math.abs(x)*.526)*s(161,g?313:421),A=c+x*s(103,204),E=s(1.19,g?3.58:5.92),T=c*.64+A*.36,R=v-s(4,83)*Math.abs(x),M=s(161,284);if(r.fillStyle=h(M),r.beginPath(),r.moveTo(c-E,y),r.quadraticCurveTo(T-E,R,A,v),r.quadraticCurveTo(T+E*.223,R+12,c+E,y),r.fill(),g&&p%3===0){let b=c+x*143,C=s(29,171)+Math.abs(x)*93;o(c,y,b,C,2.162,h(201));for(let D=0;D<7;D++)a(b+x*D*.804+s(-2,2),C+D*3.024,2.148,8.79,x*.84+s(-.38,.374),h(s(179,252)))}}}function d(_){for(let g=0;g<11;g++){let p=s(72,437),c=s(55,316),y=s(-.41,.42),x=p+y*142;o(x,512,p,c,2.894,"#73804b");for(let v=0;v<9;v++){let A=s(.16,1);a(p+(x-p)*A,c+(512-c)*A,s(3.2,6.284),s(10,22),(v%2===0?1:-1)*s(.713,1.292),["#73804b","#65773e","#535f34","#899555"][v%4])}if(_<3)for(let v=0;v<(_===0?13:5);v++){let A=p+s(-37,37),E=c+s(-18,28);_===1&&(A=p+s(-27,27),E=c+s(-31,39)),o(p,c+44,A,E,1.625,"#5d703f");let T=s(4.8,_===0?7.865:14.716),R=_===0?["#fffcde","#f7f4e4","#faf3d4","#fffefa"]:_===1?["#ffd338","#ffd733","#ffc024","#ffbe23"]:["#e8939d","#f2839a","#fcb1ac","#df7483"];for(let M=0;M<7;M++){let b=M/7*xl,C=T*.73;a(A+C*Math.cos(b),E+C*.737*Math.sin(b),T*.713,T*.421,b,R[M%4])}a(A,E,T*.642,T*.492,0,_===1?"#985522":_===0?"#debf5e":"#b86142")}else for(let v=0;v<22;v++)a(p+s(-7,7)+y*v*.96,c-27+v*3.31,3.88+v*.105,6.753,y+.614,["#a993c2","#9073b5","#9b85bb","#745099"][v%4])}}for(let _=0;_<16;_++){if(r.save(),r.translate(_%4*512,Math.floor(_/4)*512),r.beginPath(),r.rect(4,4,504,505),r.clip(),r.lineCap="round",_<4){if(f(249,489,s(-.081,.086),_===3?318:338,2,_===3),_===0)for(let g=0;g<2;g++)f(252,419-g*22,s(.819,1.344)*(g%2===0?-1:1),s(151,205),1)}else if(_===4||_===5)for(let g=0;g<11;g++){let p=s(0,xl),c=Math.sqrt(e()),y=244+Math.cos(p)*113*c,x=261+Math.sin(p)*110*c;f(y,x,p+1.55,s(92,149),1)}else if(_===6||_===7)for(let g=0;g<7;g++)f(256+s(-123,112),512+g*1.92,s(-.519,.52),s(150,356),1,_===7);else if(_===8||_===9)u(_-8);else if(_<=13)d(_-10);else if(_===14)for(let g=0;g<39;g++){let p=s(126,297);l(s(187,319),s(327,492),p,p*s(.216,.514),s(-1.249,1.249),s(135,261))}else for(let g=0;g<18;g++)f(258,470,s(-1.04,1.037),s(147,374),1,!0);r.restore()}let m=new On(t);return m.wrapS=m.wrapT=yn,m.premultiplyAlpha=!0,m.anisotropy=2,m.minFilter=on,m}var _l=Math.PI*2,{sin:Vn,cos:Gn,abs:W_,pow:Kg,min:yl,max:Ml,sqrt:Bh}=Math,jg={oak:[6582067,7504706,6845763,6912311],lime:[8622896,10198841,8490538,10069577],pear:[7963717,7833920,8094786],cherry:[6190390,9212993,6519111],street:[6648633,6784573,8291904],copper:[8013106,8079425,6897723,7360565],olive:[9081190,6911063,8291670],ficus:[5465658,5993529,4743473],distant:[6713653,6650430,6977341,4612664,4876604,6448440]},bl=[8754256,8293696,10266466,9544266,9214791,8423501],zh=[11384667,10659915,12825957,9939798,11512932,11906658],Qg=[11840871,14073730,13483654,12104040,13218673],kh=[5466939,6454335,6651201,6648629],$o=(i,e)=>Math.min(255,i*e|0),e0=new L(0,1,0),An=(i,e,t)=>new L(i,e,t);function t0(i,e,t){let n={blocks:{branches:{"c5:62|bark":[],"c8:78|bark":[],"c12:71|bark":[]}},custom:{},paint:i.paint,lots:[],labels:[]},r=[],s=[],o=n.blocks.branches,a=new Tt,h=An(0,1,0),l=()=>.5,f=(c,y)=>c+l()*(y-c),u=c=>c[Math.floor(l()*c.length)];function d(c,y,x,v=0){let A=c.distanceTo(y);a.setFromUnitVectors(e0,h.subVectors(y,c).normalize()),o[v===2?"c12:71|bark":v===1?"c8:78|bark":"c5:62|bark"].push([(c.x+y.x)*.5,(c.y+y.y)*.5,(c.z+y.z)*.5,2*x,A+x*.57,x*2,12035216,a.x,a.y,a.z,a.w])}function m(c,y,x,v,A,E,T,R,M,b,C,D=.975){r.push(c,y,x,v,A,E,T,R,C),s.push($o(M>>16&255,b),$o(M>>8&255,b),$o(M&255,b),$o(255,D))}function _([c,y,x,v,A,E,T,R]){l=Jo(T+7278);let M=jg[c]||bl,b=c==="olive"||c==="ficus",C=c==="distant",D=R==="village"||R==="street",F=A>15&&R==="terrain"||R==="garden"&&A>6.5,O=An(y,x,v),k=A*(b?.013:C?.029:c==="street"?.0191:.0237),z=E*.51,$=u(M);if(C){let Y=x+A*.607,W=f(.704,1.051);d(O,An(y,Y,v),k);for(let se=0;se<(T>1e4?t?5:9:t?10:17);se++){let ge=se*2.395,fe=f(-.837,.974),Ne=Bh(1-fe*fe)*.702;m(y+Vn(ge)*z*Ne,Y+A*fe*.245,v+Gn(ge)*z*Ne,E*.657,A*.57,ge+f(-.7,.7),fe*.58,f(-1,1),$,W*(.962+fe*.148),u([4,5]),.928)}return}let V=c==="street"?.427:b?.309:.289,ee=[O],te=f(-.55,.75),de=f(.021,.053);for(let Y=1;Y<=5;Y++){let W=V*Y/5,se=An(y+Vn(te+Y*.334)*de*Y*A*.17,x+A*W,v+Gn(te-Y*.49)*de*Y*A*.166);d(ee[Y-1],se,k*(1.143-.089*Y),b?0:2),ee.push(se)}if(!b&&!D)for(let Y=0;Y<6;Y++){let W=_l*Y/6+.433;d(ee[1],An(y+Vn(W)*k*2.095,x-.028,v+Gn(W)*k*2.095),k*.539,1)}let he=b?8:D?11:F?18:14,Pe=b||D?1:F?5:3,ze=(t?.65:1)*(F?21:b?8:D?13:14),De=f(0,_l);for(let Y=0;Y<he;Y++){let W=De+Y*2.39996,se=(Y+.456)/he,ge=z*Kg(1-se*se,.585)*f(.742,1.069),fe=ee[5],Ne=Y<1?ee[4]:fe.clone().add(An(f(-.015,.019)*A,A*se*.366,f(-.016,.018)*A));Y>0&&d(fe,Ne,k*(.728-se*.308),1);let qe=x+A*(V+(1-V)*(.182+.753*se)),P=An(y+Vn(W+.369)*ge*.462,Ne.y+(qe-Ne.y)*f(.243,.719),v+Gn(W+.369)*ge*.435),Ye=An(y+Vn(W)*ge*.76,qe,v+Gn(W)*ge*.76),Oe=k*f(.176,.401)*(1-se*.375);d(Ne,P,Oe,1),d(P,Ye,Oe*.618,0);for(let Le=0;Le<Pe;Le++){let Se=(Le+.25)/Pe,be=W+(Se-.5)*1.049,ne=qe+A*f(-.061,.099),pe=ge*f(.758,1.09),Ve=An(y+Vn(be)*pe,ne,v+Gn(be)*pe),Ze=Ve.clone().lerp(Ye,.52+.279*l()),I=u(M);D||d(Ye,Ze,k*.122);let X=E*(F?.099:D?.254:b?.313:.163),Z=z*(F?.213:.284);for(let j=0;j<ze;j++){let J=j*2.397+be,we=f(-.91,.981),ue=f(.233,1.041)*Bh(1-we*we),Ce=Vn(J)*ue,Re=Gn(J)*ue,re=ne+we*.715*Z,xe=yl(1.06,Ml(.2,(re-x)/A)),Ee=An(Ve.x+Ce*Z,re,Ve.z+Re*Z),Ie=X*f(.771,1.348),ae=(.819+xe*.25+we*.139+Re*.127+Ce*.091)*f(.872,1.219),He=.762+xe*.246+we*.157,B=c==="olive"?3:c==="ficus"?14:D||j%11===4?u([4,5]):u([0,0,1,2]);m(Ee.x,Ee.y,Ee.z,Ie,Ie*f(.821,1.13),J+f(-1.73,1.73),f(-1.37,1.37),f(-1.1,1.1),j%3===0?$:I,ae,B,He),j%7===0&&!D&&!b&&d(Ze,Ee,k*(F?.042:.056))}}}}function g([c,y,x,v,A,E,T,R,M,b]){l=Jo(M+8182);let C=c==="hedge",D=c==="roof",F=c==="shrub",O=c==="prairie"||c==="perennial",k=c==="balcony"||c==="perennial"||c==="prairie",z=c==="ficus"||c==="fern",$=b==="village",V=b.startsWith("block")||b==="room",ee=Ml(A,E),te=C?yl(A,E):A,de=t?.72:1,he=C?Math.max(4,ee*4.22):D?37:V||z?9:yl(227,Ml(14,A*E*(F?6.2:8.43))),Pe=t&&$?2:1,ze=Gn(R),De=Vn(R),Y=u(C?kh:D?zh:bl);for(let W=0;W<he;W+=Pe){let se=W*2.3999622,ge=Math.sqrt((W+l()*.85)/he),fe=D||C?f(-.5,.5):Gn(se)*ge*.497,Ne=D||C?f(-.5,.5):Vn(se)*ge*.497,qe=A*fe,P=E*Ne;C&&(A>E?(qe=A*((W+.327)/he-.5),P*=.728):(P=E*((W+.389)/he-.5),qe*=.738));let Ye=y+qe*ze+P*De,Oe=v+P*ze-qe*De,Le=l()<.452,Se=O&&W%5===2,be=C?f(.783,1.16):D?f(.38,1.45):f(.67,1.38)*(.435+.811*(1-ge*ge)),ne=T*be*(Se?1.143:1)*(F?1-.443*ge*ge:1),pe=C?te*1.224:D?1.064:z?.989*T:V?.633*T:ne*(F?1.39:1.056),Ve=t||$?2:3,Ze=C||F?6:z?14:D?u([6,8,9]):Le?9:u([7,8,8]),I=C||F?Y:u(z?kh:Le?Qg:D?zh:bl),w=f(0,_l);for(let X=0;X<Ve;X++){let Z=w+X*Math.PI/Ve;m(Ye,x+ne*.431,Oe,pe*f(.791,1.392),ne,Z,f(-.31,.304),f(-.328,.334),I,f(.867,1.166),Ze,f(.819,1.027))}if(k&&(W%3===0||V)||D&&W%6===0){let X=u([10,10,10,11,11,12,13]),Z=(W%3===0?1.27:1)*ne;m(Ye,x+Z*.459,Oe,Z*.61,Z,w+.247,f(-.169,.161),f(-.239,.244),16775911,f(.916,1.131),X)}}}function p(c){let y=new Jt;y.name=c;let x=r.length/9;if(x){let v=new Sn(1,1,1,1),A=new Uint8Array(s),E=new Uint8Array(x*4),T=new Float32Array(x*2),R=new je,M=new Tt,b=new nn,C=new L,D=new L,F=qo(e,{VEGETATION:1}),O=new gi(v,F,x);for(let k=0;k<x;k++){let z=k*9;C.fromArray(r,z),b.set(r[z+6],r[z+5],r[z+7],"YXZ"),M.setFromEuler(b),D.set(r[z+3],r[z+4],1),O.setMatrixAt(k,R.compose(C,M,D)),E.set([0,251,0,1],k*4),T[k*2]=r[z+8]%4,T[k*2+1]=3-Math.floor(r[z+8]/4)}v.setAttribute("dye",new Ht(A,4,!0)),v.setAttribute("surface",new Ht(E,4,!0)),v.setAttribute("repeatUV",new Ht(T,2)),O.renderOrder=6,O.name=c+"/leaves",O.computeBoundingSphere(),y.add(O)}for(let v of Object.keys(o))o[v].length||delete o[v];return Object.keys(o).length&&y.add(xr(n,e,t).root),y}return{tree:_,bed:g,build:p}}function Ko(i,e,t,n,r="plants",s=()=>!0){let o=t0(i,t,n);for(let h of i.trees)s(h.at(-1))&&o.tree(h);for(let h of i.beds)s(h.at(-1))&&o.bed(h);let a=o.build(r);return e.add(a),a}async function Vh(i,e,t,n,r,s){if(r.signal.aborted)return;t.foliage.value=Oh(n);let o=l=>l==="far"||l==="village"||l==="street",a=Ko(i,e,t,n,"plants",l=>!o(l));if(r.signal.aborted)return;let h=Ko(i,e,t,n,"grove",o);return s(),()=>{}}function jo(i,e){let t=i.project==="doppel",n=t?i.lots.find(c=>c.flip>0):null,[r,s,o]=n?.start||[0,0,0],a=e?42:66,h=8*a,l=13*a,f=n?2:1,u=new Uint8Array(h*l*f).fill(255);function d(c,y,x,v,A,E,T,R,M=!1){let b=n&&y-s>3?1:0;if(c-=r,x-=o,x<0||c<0||c>8||x>13)return;let C=Math.cos(E),D=Math.sin(E),F=v/2,O=A/2,k=Math.abs(C)*F+Math.abs(D)*O+T,z=Math.abs(C)*O+Math.abs(D)*F+T,$=Math.max(0,Math.floor((c-k)*a)),V=Math.min(h,Math.ceil((c+k)*a)),ee=Math.max(0,Math.floor((x-z)*a)),te=Math.min(l,Math.ceil((x+z)*a)),de=1/(T*T);for(let he=ee;he<te;he++){let Pe=(he+.5)/a-x,ze=(b*l+he)*h+$;for(let De=$;De<V;De++,ze++){let Y=(De+.5)/a-c,W;if(M){let ge=Math.max(0,Math.sqrt(Y*Y+Pe*Pe)-F);W=ge*ge}else{let ge=Math.max(0,Math.abs(C*Y-D*Pe)-F),fe=Math.max(0,Math.abs(D*Y+C*Pe)-O);W=ge*ge+fe*fe}if(W>=T*T)continue;let se=1-W*de;u[ze]=Math.round(u[ze]*(1-R*se*se*se))}}}let m=n?i.ground.slice(...n.plan):i.ground;for(let[c,y,x,v,A,E,T]of m)if(T==="bed"||T==="sofa"||T==="bench")d(c,y,x,v-.21,A-.179,E,.503,.306),d(c,y,x,v-.297,A-.245,E,.212,.589);else if(T==="case"||T==="kitchen"||T==="wall"){let R=T==="wall",M=R?0:.061;d(c,y,x,v-M,A-M,E,R?.196:.297,R?.218:.385)}else if(T==="chair"||T==="round"||T==="table"||T==="desk"||T==="wc"||T==="sink"||T==="tub"){let R=T==="round";d(c,y,x,v*.813,A*.84,E,.481,R?.187:T==="chair"?.14:.175,R)}let _=new Tt,g=new L;for(let[c,y]of Object.entries(i.blocks[t?"houseB":"room"]))if(c.startsWith("c"))for(let x of y){let[v,A,E,T,R]=x;if(R<.038||R>1.17||T>.745)continue;g.set(0,-R*.5,0),x.length===11&&g.applyQuaternion(_.fromArray(x,7));let M=A+g.y-s;Math.abs(M-(n&&M>3?n.level:0))>.065||d(v+g.x,A,E+g.z,T,T,0,.068+Math.min(.063,T*.267),.482,!0)}let p=new sr(u,h,l*f,hr);return p.unpackAlignment=1,p.magFilter=gt,p.minFilter=gt,p.needsUpdate=!0,p}var Sl=()=>performance.now();async function Qo(i,e="west",t={}){let{signal:n,report:r=()=>{}}=t,s=Sl(),o=new AbortController;n?.addEventListener("abort",()=>o.abort(),{once:!0});let a=()=>o.signal.aborted,h=t.small??(matchMedia("(max-width: 850px)").matches||navigator.deviceMemory<4),l=new mi,f=new St(40,1,.052,431),u=new Go({canvas:i,powerPreference:"high-performance",antialias:!1,alpha:!1,stencil:!1,preserveDrawingBuffer:!!t.probe});u.toneMapping=js,u.toneMappingExposure=1.284,u.setClearColor(10265514);let d=Th(),m=Ah(d);l.add(m);let _=Dh(u,l,f,h),g=Lh(u,l,m,d,h),p=Uh(u,l,d,h),c=Fh(u,l,f,d,h),y,x,v,A=[],E=null,T=0,R=0,M=16.25,b,C,D=!1,F=!1,O,k=!0,z=!0,$=null,V=null,ee=!1,te=null,de=new L,he=t.maxPixels||(h?12e5:237e4);function Pe(be=1){let ne=i.getBoundingClientRect();if(ne.width<1||ne.height<1)return;let pe=Math.min(window.devicePixelRatio||1,h?1.75:1.67,Math.sqrt(he/(ne.width*ne.height)))*be,Ve=Math.ceil(ne.width*pe),Ze=Math.ceil(ne.height*pe);(i.width!==Ve||i.height!==Ze)&&u.setSize(Ve,Ze,!1),f.aspect=ne.width/ne.height,f.updateProjectionMatrix()}Pe();function ze(){let be=f.position;e==="west"&&!te&&(be.y<-.13||be.x>31&&be.x<49&&be.z<24&&be.z>-10)&&(te=ts({controller:o,u:d,request:fe},5).then(()=>{z=!0,fe()}).catch(()=>{}));let ne=[];for(let[pe,Ve,Ze,I,w,X,Z]of A){let j=be.y<-.341;if(Z==="garage"&&!j||j&&Z!=="garage"&&Z!=="ramp")continue;let J=(pe-be.x)**2+(Ve-be.y)**2+(Ze-be.z)**2;if(J>512)continue;let we=I*(Z==="garage"?.028:.027*d.artificial.value);ne.push([pe,Ve,Ze,we,J/(.33+we)])}ne.sort((pe,Ve)=>pe[4]-Ve[4]),d.nearLights.value.forEach((pe,Ve)=>ne[Ve]?pe.fromArray(ne[Ve]):pe.set(0,0,0,0)),u.toneMappingExposure=(be.y<-.721?1.657:d.inside.value>0?1.574:1.255)+.21*d.midnight.value}let De=new Gt(new L(36.66,-3.76,-8.54),new L(43.32,-.873,-7.86)),Y=new Nn,W=new je;function se(be,ne=!1){if(!v.garage)return be();let{x:pe,y:Ve,z:Ze}=f.position,I=Ve<-.97&&pe<31.25;!ne&&!I&&Ve<-.97&&(Ze<-8.54||pe<36.65)&&(f.updateMatrixWorld(),W.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),I=!Y.setFromProjectionMatrix(W).intersectsBox(De));let w=Ve>.44&&(pe<26||pe>54||Ze<-8.4);if(!I&&!w)return be();let Z=(w?[v.garage]:[v.terrain,v.architecture,v.street,v.proxy,v.village,v.far,l.getObjectByName("plants"),l.getObjectByName("grove")]).filter(j=>j?.visible);for(let j of Z)j.visible=!1;try{return be()}finally{for(let j of Z)j.visible=!0}}function ge(be={}){if(!(!F||a())){if(k){let[ne,pe,Ve,Ze]=y.sky.shadow,I=[v.signs,v.far,v.garage].filter(Boolean);g.make(0,new L(ne,pe,Ve),Ze,I),d.hasClose.value=0,k=!1}return ze(),C=se(()=>(c.make(be.fast),_.draw(be))),$===null&&($=Math.round(Sl()-s)),t.onFrame?.(f),C}}function fe(){a()||!F||T||(T=requestAnimationFrame(()=>{T=0,ge()}))}function Ne(be={}){if(!F||a())return;k&&ge();let ne=f.position;if((d.inside.value||ne.distanceTo(de)<34)&&ne.y>=-.131){let Ve=f.getWorldDirection(new L).multiplyScalar(d.inside.value?3.62:6.55).add(ne),Ze=[v.signs,v.far,v.village,v.garage].filter(Boolean);g.make(1,Ve,d.inside.value?7.931:16.085,Ze)}else d.hasClose.value=0;z&&(!h||d.inside.value||be.probe)&&be.probe!==!1&&(ne.y>16.98&&!d.inside.value?p.make(Ih([0,3.51,4.28])):se(()=>p.make(ne),!0),z=!1),ge()}let qe=Sh(d,h,o,fe,()=>{z=!0});function P(be,ne=!1){let pe=typeof be=="string"?y.spots.find(Ve=>Ve.key===be):be;if(!pe)throw Error("Unbekannte Perspektive "+be);f.position.fromArray(pe.eye),de.fromArray(pe.look),f.fov=pe.fov||55,f.far=431,f.near=pe.kind==="orbit"?.232:.046,f.lookAt(de),f.updateProjectionMatrix(),f.updateMatrixWorld(),d.hasClose.value=0,d.hasProbe.value=0,z=!0,b=pe.key,ne||fe()}function Ye(be,ne=!1){M=be,Eh(d,be,e),e==="doppel"&&d.sun.value.applyAxisAngle(new L(0,1,0),Math.PI),k=z=!0,d.hasProbe.value=0,be>16.75&&qe.evening().then(()=>{z=!0,fe()}),ne||fe()}function Oe(){a()||o.abort(),cancelAnimationFrame(T),cancelAnimationFrame(R),O?.(),Zo(l),p.dispose(),c.dispose(),g.dispose(),_.dispose();for(let be of["sky1","sky2","albedo","relief","foliage","groundAO","floorLight","bake","parkField"])d[be].value?.dispose();u.dispose(),t.reuse||u.forceContextLoss()}function Le(){k=z=!0}function Se(){return{current:b,stats:C,planar:d.hasPlanar.value,triangles:C?.triangles,calls:C?.calls,geometries:u.info.memory.geometries,textures:u.info.memory.textures,resources:x.amount,firstSeen:$,allSeen:V,foliageLoaded:ee,msaa:_.msaa,small:h,pixel:[i.width,i.height]}}try{r("Geb\xE4ude",.19);try{y=await Yo(e,o.signal)}catch(pe){throw a()?pe:Object.assign(Error("Modell konnte nicht geladen werden."),{name:"AssetError"})}if(qe.geometryReady(),e==="doppel"&&(qe.roomMaps(),c.set(y),d.floorLight.value=jo(y,h)),a())throw Error("abgebrochen");Nh(y,d,h),x=xr(y,d,h),v=x.parts,l.add(x.root),A=[...y.lamps],d.bearing.value=y.sky.bearing,d.fogK.value=1/y.sky.fog,P(y.spots[0],!0),Ye(M,!0),r("Garten und Licht",.63),F=!0,await Promise.race([qe.front,new Promise(pe=>setTimeout(pe,425))]),ge(),r("Innenhof",.86);let be=Vh(y,l,d,h,o,()=>{Le(),fe()}),ne=Promise.all([be,qe.all,e==="doppel"?Promise.all([qe.roomMaps(),ts({controller:o,u:d,request:fe},4).catch(()=>{})]):null]).then(([pe])=>{if(a()){pe?.();return}O=pe,ee=!0,Le(),ge(),V=Math.round(Sl()-s),r("Bereit",1),t.complete?.()});return{silver:c,refreshMirror:()=>{z=!0},data:y,renderer:u,scene:l,cam:f,look:de,u:d,modelGroups:v,sourceModel:x,compositor:_,textures:qe,controller:o,small:h,day:()=>M,mark:Le,request:fe,quality:Ne,draw:ge,resize:Pe,view:P,time:Ye,metrics:Se,settled:ne,shutdown:Oe,setLights:pe=>{A=[...y.lamps,...pe]}}}catch(be){throw Oe(),be}}function ns(i){let e=new je().makeRotationY(i.yaw);return e.scale(new L(i.flip,1,1)),e.setPosition(...i.start),e}var wl=(i,e)=>new L().fromArray(e).applyMatrix4(i).toArray();function Gh(i,e){let t={...e,eye:wl(i,e.eye),look:wl(i,e.look)};return e.portrait&&(t.portrait=Gh(i,e.portrait)),t}function Ri(i){i.apartment&&Zo(i.apartment.body),i.silver.set(null),i.u.floorLight.value?.dispose(),i.u.floorLight.value=null,i.apartment=null,i.u.bakeMode.value=0,i.u.bake.value?.dispose(),i.u.bake.value=null,i.u.hole.value=0,i.u.inside.value=0,i.u.hasProbe.value=0,i.setLights([]),i.mark()}async function ea(i,e,t={}){let n=i.data.lots.indexOf(e);if(n<0)throw Error("Diese Wohnung ist nicht vorhanden.");if(i.apartment?.lot===e)return i.apartment;let{controller:r,scene:s,small:o,u:a}=i,h=i.textures.roomMaps(),l=await Yo("raum-"+e.bay+"-"+e.skin,r.signal);if(r.signal.aborted||t.valid&&!t.valid())return null;let f=ns(e),{root:u}=xr(l,a,o,!0);Ko(l,u,a,o,"room-leaves"),u.matrix.copy(f),u.matrixAutoUpdate=!1;let d=l.lamps.map(g=>[...wl(f,g),...g.slice(3)]),m=l.spots.map(g=>Gh(f,g)),_={lot:e,body:u,data:l,spots:m,toWorld:f,fromWorld:f.clone().invert(),maps:h};return Ri(i),i.apartment=_,i.silver.set(l,f),a.floorLight.value=jo(l,o),_.maps=Promise.all([h,ts(i,e.bay,_.fromWorld,()=>i.apartment===_).catch(()=>{})]),i.setLights(d),a.hole.value=n+1,a.inside.value=1,a.highlight.value=0,s.add(u),u.updateMatrixWorld(!0),i.mark(),_}function Hh(i){let e=i.data.project==="west",t=i.data.lots.map(x=>{let v=ns(x),A=new Gt(new L(-.102,-.037,-.381),new L(x.w+.391,e?3.372:7.42,x.d+.172));return{u:x,mx:v,inverse:v.clone().invert(),bounds:A}}),n=new Ge,r=new Wr,s=new Kn,o=new L,a=null;function h(x,v){let A=i.renderer.domElement,E=A.getBoundingClientRect();return n.set((x-E.left)*2/E.width-1,1-(v-E.top)*2/E.height),i.cam.updateMatrixWorld(),r.setFromCamera(n,i.cam),r.ray}function l(x,v){let A=h(x,v),E=1/0,T=null;for(let R of t)if(s.copy(A).applyMatrix4(R.inverse),s.intersectBox(R.bounds,o)){let M=o.applyMatrix4(R.mx).distanceTo(A.origin);M<E&&(T=R.u,E=M)}return T}function f(x,v=.706){if(a===x&&i.u.highlight.value===v)return;if(a=x,!x||!v){i.u.highlight.value=0;return}let A=i.u;A.accent.value.set(...!e||x.state===0?[.616,1,.119]:x.state===1?[1.24,.594,.112]:[.599,.623,.692]);let E=new L(x.w*.5+.073,e?1.675:3.507,x.d*.5);A.focus.value.copy(E.applyMatrix4(ns(x))),A.focusDir.value.set(Math.cos(x.yaw),Math.sin(x.yaw)),A.focusDim.value.set(x.w*.5+.523,e?1.695:4.031,x.d*.5+.47),A.highlight.value=v}function u(x,v,A){let E=ns(x),T=!x.front,R=e?T?[x.w-.534,1.562,x.d*.413]:[x.w*.515,1.554,1.03]:[x.w*.52,3.131,.145],M=new L(...R).applyMatrix4(E),b=v/Math.max(1,A),C=(T?15.42:13.918)*(b<.898?Math.min(1.684,.908/b):1),D=e?new L(...T?[R[0]+C*.967,R[1]+2.298,R[2]-C*.299]:[R[0]+C*.371,R[1]+1.744,R[2]-C*.907]).applyMatrix4(E):new L(R[0]+1.256,4.128,-16.59).applyMatrix4(E),F=e?41:43;if(e){let O=1e6;for(let k of T?[-.35,.22,-.083,.471,-.559]:[.324,-.213,.047,.521,-.527])for(let z of[1,.818,.681,.542,.461]){let $=new L(...T?[Math.cos(k),0,Math.sin(k)]:[Math.sin(k),0,-Math.cos(k)]).transformDirection(E),V=M.clone().addScaledVector($,C*z);V.y+=2.19*z;let ee=(1-z)*9.01+Math.abs(k-(T?-.278:.316))*1.5,te=new Kn(V,M.clone().sub(V).normalize()),de=V.distanceTo(M);for(let he of t)he.u.id[0]!==x.id[0]&&(s.copy(te).applyMatrix4(he.inverse),he.bounds.distanceToPoint(s.origin)<2.176&&(ee+=36),s.intersectBox(he.bounds,o)&&o.distanceTo(s.origin)<de-.54&&(ee+=54));for(let[,he,Pe,ze,De,Y,,W]of i.data.trees)Pe+De<V.y||W.startsWith("block")||Math.hypot(V.x-he,V.z-ze)<Y*.36&&(ee+=1.89);ee<O&&(O=ee,D=V,F=2*Math.atan(Math.tan(Math.PI*41/360)/z)*180/Math.PI)}}return{eye:D.toArray(),look:M.toArray(),kind:"orbit",key:"focus",fov:F}}let d=new L,m=e?t.map(x=>{let{u:v,mx:A}=x,E=1.594,T=new L(v.w*.513,E,-.428).applyMatrix4(A),R=new L(v.w+.45,E,v.d*.5).applyMatrix4(A);return{f:T,a:R,u:v,df:new L(0,0,-1).transformDirection(A),da:new L(1,0,0).transformDirection(A)}}):[],_=e?i.data.tracks.map(x=>[x.id,new L(x.x,15.129,x.z)]):t.map(x=>[x.u.id,new L(x.u.w*.5,5.753,-.83).applyMatrix4(x.mx)]),g=new L,p=[];function c(x,v,A,E,T,R){if(g.copy(x).project(i.cam),g.z>1||g.z<-1)return!1;let M=(1+g.x)*A*.5,b=(1-g.y)*E*.5;if(!R&&M>-A*.167&&M<A*1.167&&(M=Math.min(A-49,Math.max(49,M)),p.some(C=>Math.abs(C[0]-M)<92&&Math.abs(C[1]-b)<47)&&(b-=48)),M<(R?19:41)||b<64||M>A-(R?19:41)||b>E-69)return!1;if(R){for(let D of p)if(Math.abs(D[0]-M)<(A<850?24:45)&&Math.abs(D[1]-b)<(A<850?21:24))return!1;let C=l(M,b);if(!C||C.id!==v)return!1}return p.push([M,b]),T(v,M,b),!0}function y(x,v,A,E){if(p.length=0,v)for(let T of m){if(!v.has(T.u.id))continue;let R=d.copy(i.cam.position).sub(T.a).normalize().dot(T.da),M=d.copy(i.cam.position).sub(T.f).normalize().dot(T.df);Math.max(R,M)<.104||c(R>M?T.a:T.f,T.u.id,A,E,x,!0)||Math.min(R,M)>.17&&c(R>M?T.f:T.a,T.u.id,A,E,x,!0)}else for(let[T,R]of _)c(R,T,A,E,x,!1)}return{pick:l,light:f,frame:u,cast:h,labels:y}}var Wh=(i,e,t)=>Math.max(e,Math.min(t,i));function Tl([i,e,t,n,r,s,o,a]){return{x:i,y:e,z:t,w:n/2,d:s/2,c:Math.cos(o),s:Math.sin(o),top:e+r,part:a}}var El=(i,e,t,n,r)=>{for(let s of i){if(n+.176<s.y||n>=s.top-.002||Math.abs(s.x-e)>s.w+s.d+r||Math.abs(s.z-t)>s.w+s.d+r)continue;let o=e-s.x,a=t-s.z,h=Math.max(0,Math.abs(o*s.c-a*s.s)-s.w),l=Math.max(0,Math.abs(a*s.c+o*s.s)-s.d);if(h*h+l*l<r*r)return!0}return!1};function Xh(i){let e=i.data.project==="west",t=i.data.colliders.filter(g=>!g[7].startsWith("block")).map(Tl),n=e?i.data.colliders.filter(g=>g[7].startsWith("block")).map(Tl):[],r=i.data.walk.filter(g=>g[0]==="flight"),s=0,o=1.584,a=null,h=0,l=new L;function f(g,p,c=s){if(!e){for(let[,y,x,v,A,E,T]of r)if(Math.abs(g-y)<A*.5+.021&&p>=v-E*.5-.025&&p<=v+E*.5+.026)return x+T*Wh((p-v)/E+.5,0,1);for(let y of i.data.lots){let x=(g-y.start[0])*y.flip,v=p-y.start[2];if(x>=-.14&&x<=y.w+.214&&v>=-2.457&&v<=y.d+.14&&c>2.257)return y.start[1]+y.level;if(x>=-.138&&x<=y.w+.574&&v>=-5.254&&v<=y.d+2.174)return y.start[1]}return 0}return i.apartment?i.apartment.lot.start[1]:g>=37&&g<=43&&p>=-8&&p<=16?(p-16)*3.62/24:c<-2.335&&g>=-37&&g<=43&&p>=-25&&p<=(g<37?11:-8)?-3.62:.044}function u(g){a=null,s=i.apartment?.lot.start[1]??f(g.eye[0],g.eye[2],g.eye[1]-1.56),o=Wh(g.eye[1]-s,1.383,1.731),h=s+o,i.cam.position.y=h}function d(g,p){let c=i.apartment,y=f(g,p);if(Math.abs(s-y)>.274)return null;if(c){if((!a||a.r!==c)&&(a={r:c,walls:c.data.colliders.map(Tl)}),l.set(g,y,p).applyMatrix4(c.fromWorld),l.x<.13||l.x>c.lot.w-.13||l.z<.13||l.z>c.lot.d-.13||El(a.walls,l.x,l.z,0,.169)||El(n,g,p,y,.169))return null}else{if(e){if(g<-44.62||g>44.62||p>32.88||p<-42.89)return null}else{if(g<-13.53||g>13.53||p>33.62||p<-15.39)return null;if(y>3.15&&p<-.424){let x=i.data.lots[g<0?0:1];if(p<x.start[2]-.16&&Math.abs(g)<.334)return null}}if(El(t,g,p,y,.178))return null}return y}function m(g,p,c=!1){let y=i.cam.position;if(!isFinite(g+p))return!1;let x=Math.max(1,Math.ceil(Math.hypot(g,p)/.067));g/=x,p/=x;let v=0;for(let A=0;A<x;A++){let E=d(y.x+g,y.z+p);E!==null?(y.x+=g,y.z+=p,s=E,v+=Math.abs(g)+Math.abs(p)):(E=d(y.x+g,y.z),E!==null&&(y.x+=g,s=E,v+=Math.abs(g)),E=d(y.x,y.z+p),E!==null&&(y.z+=p,s=E,v+=Math.abs(p)))}return h=c?s+o:ei.lerp(h,s+o,.38),y.y=h,v>1e-5}function _(){let g=i.cam.position;if(!e){let p=i.data.lots[g.x<0?0:1],c=(g.x-p.start[0])*p.flip,y=g.z-p.start[2];return{x:c,z:y,house:p.id,floor:s>2.57?1:0,inside:c>=0&&c<=p.w&&y>=0&&y<=p.d}}if(i.apartment){let p=g.clone().applyMatrix4(i.apartment.fromWorld);return{x:p.x,z:p.z,house:i.apartment.lot.id[0],floor:i.apartment.lot.floor,inside:!0}}return{x:g.x,z:g.z,house:"",floor:s<-2.14?-1:0,inside:!1}}return{move:m,place:_,begin:u,terrain:f,valid:d,feet:()=>s}}var Mt=(i,e,t)=>Math.max(e,Math.min(t,i)),n0=new Set(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Equal","Minus","NumpadAdd","NumpadSubtract"]);async function qh(i,e,t={}){let n=await Qo(i,e,t),{cam:r,u:s,look:o,data:a,controller:h}=n,l=e==="west",f=[0,0],u=null,d=!0,m=Hh(n),_=Xh(n),g=new Map,p=new Set,c=new L,y=new or,x=new L,v=new L,A=0,E=0,T=null,R=!1,M=!1,b=!1,C=65,D=new Ge,F="orbit",O=null,k="overview",z="A",$=!1,V=null,ee=1,te=0,de=0,he=null,Pe=null,ze=!1,De=!1,Y=0,W=!0,se=0,ge=0,fe=0,Ne=!1,qe=0,P=!1,Ye=null,Oe=0,Le="",Se=l?99:43,be=H=>n.data.lots.find(ce=>ce.id===H),ne=()=>i.clientWidth<i.clientHeight*.79;function pe(H){R=!!H.portrait&&ne();let ce=R?{...H,...H.portrait}:H;n.view(ce,!0),F==="walk"&&_.begin(ce),v.copy(r.position),j(),A=te,E=de}let Ve=0,Ze=0;function I(){let H=r.aspect,ce=1,S=n.apartment||!l&&k.includes("-")?.83*Mt((r.aspect-.59)/.6,0,1):0,U=de*S*(1-ei.smoothstep(Math.abs(de),.255,.826)),G=Math.tan(U),q=Math.tan(r.fov*Math.PI/360);r.rotation.set(de-U,te,0,"YXZ"),r.zoom=1-Math.min(.127,Math.abs(G)*q*.781);let N=Ze-G*.5*r.zoom/q;Ve||N?r.setViewOffset(H,ce,Ve*H,N,H,ce):r.clearViewOffset()}function w(){let H=i.clientWidth,ce=i.clientHeight;if(!H||!ce)return;let me=Mt(f[0],0,H*.588),S=Mt(f[1],0,ce*.664),U=F==="orbit"&&(k==="overview"||k.startsWith("house"));if(l&&k.startsWith("house")){let G=Math.max(.397,.431/(H/ce));r.fov=Mt(2*Math.atan(G)*180/Math.PI,41.6,91)}if(F==="walk"&&!b){let G=Mt((1.18-H/ce)/.71,0,1);T&&R!==ne()&&(!M&&r.position.distanceToSquared(v)<1e-6&&Math.abs(A-te)+Math.abs(E-de)<1e-5?pe(T):T=null);let q=T?.portrait.fov;r.fov=q?C+G*(q-C):C+G*(90-C)*.888}if(F==="walk"){Ve=me*.5/H,Ze=S*.5/ce,I();return}r.zoom=U?1-Mt(Math.max(me/H,S/ce)*(S?.4:.776),0,.436):1,me||S?r.setViewOffset(H,ce,me*.5,S*.5,H,ce):r.clearViewOffset(),r.updateProjectionMatrix()}function X(H=0,ce=0){f=[H,ce],w(),Ee(),ae(160)}function Z(H,ce){u=H?new Set(H):null,d=ce,V&&u&&!u.has(V.id)&&ie(null),Ee()}function j(){F==="orbit"?(y.setFromVector3(c.copy(r.position).sub(o)),ee=r.fov):(r.rotation.reorder("YXZ"),te=r.rotation.y,de=r.rotation.x,ee=r.fov)}let J=new or;function we(H){let ce=Math.sin(H),me=Math.cos(H),S=0;for(let U of a.tracks){if(U.id===z)continue;let G=U.x-o.x,q=U.z-o.z,N=G*ce+q*me,K=Math.abs(G*me-q*ce),oe=Math.hypot(U.w/2,U.d/2);if(K>oe+4||N<=0)continue;let _e=N-Math.sqrt(Math.max(0,oe*oe-K*K)),Me=Mt((y.radius-_e+5.3)/6.8,0,1),Fe=Mt((oe+4-K)/5.3,0,1);S=Math.max(S,Me*Fe*Math.atan2(U.h+3.63-o.y,Math.max(5,_e)))}return Math.PI*.5-S}function ue(){y.phi=Mt(y.phi,.132,Math.PI*.492),y.radius=Mt(y.radius,l?5.24:4.99,Se),J.copy(y),l&&k.startsWith("house")&&(J.phi=Math.min(J.phi,we(J.theta))),r.position.setFromSpherical(J).add(o),r.position.y=Math.max(r.position.y,1.357),r.lookAt(o)}function Ce(){if(F==="orbit"){ue();return}de=Mt(de,-1.312,1.323),I(),r.getWorldDirection(x),o.copy(r.position).addScaledVector(x,3.96)}function Re(H){if(!M){if(Math.hypot(r.position.x-v.x,r.position.z-v.z)<.29)return k;M=!0}let ce=n.apartment;if(l&&!ce)return H.floor===-1?"garage":k==="garage"?"ramp":k;let me=l?ce.lot:be(H.house),{x:S,z:U}=H,G=(N,K,oe,_e)=>S>=N&&S<=N+oe&&U>=K&&U<=K+_e,q=l?ce.data.tours:a.tours.slice(...me.labels);if(!l&&H.inside&&a.walk.some(([N,K,,oe,_e,Me])=>N==="flight"&&Math.abs(r.position.x-K)<_e*.5+.025&&Math.abs(r.position.z-oe)<Me*.5+.025))return me.id+"-stairs";for(let N of q)if(!(!l&&Math.round((N.y-me.start[1])/me.level)!==H.floor)&&(G(N.x,N.z,N.w,N.d)||N.extend?.some(K=>G(...K))))return l?N.key:me.id+"-"+N.key;return l?"entry":H.inside?me.id+(H.floor?"-landing":"-entry"):U>me.d?"street":"garden"}function re(){let H=F==="walk"?_.place():null,ce=H?.floor??O?.floor??0;return!l&&H?.inside&&(z=H.house),{mode:F,spot:H?Re(H):k,id:O?.id||null,house:z,level:ce,room:F==="walk"?n.apartment?.lot.id??null:null,day:n.day(),inside:!!H?.inside}}function xe(H=!1){let ce=re(),me=JSON.stringify(ce);if(l||(s.inside.value=ce.inside?1:0),(H||me!==Le)&&(Le=me,t.change?.(ce)),F==="walk"&&t.position){let S=_.place();r.getWorldDirection(x);let U=l?n.apartment?.lot.flip??1:z==="A"?-1:1,G=l?n.apartment?.lot.yaw??0:0,q=U*(x.x*Math.cos(G)-x.z*Math.sin(G)),N=x.z*Math.cos(G)+x.x*Math.sin(G);t.position({...S,heading:Math.atan2(q,-N)*180/Math.PI})}}function Ee(){!W||se||(se=requestAnimationFrame(ve))}function Ie(){clearTimeout(fe),!(!W||De||he||p.size||D.lengthSq()>.001||g.size>0)&&(Ne&&(n.resize(1),Ne=!1),n.quality())}function ae(H=144){clearTimeout(fe),fe=window.setTimeout(Ie,H)}function He(){!Ne&&n.small&&(n.resize(.738),Ne=!0),s.hasClose.value=0}function B(){De=!0,he=null,He(),Ee()}function le(){!De&&!p.size&&!D.lengthSq()||(De=!1,p.clear(),D.set(0,0),he=null,n.refreshMirror?.(),ae())}function ve(H){if(se=0,!W)return;let ce=Math.min(.039,Math.max(.001,(H-(ge||H-16))/1e3));ge=H;let me=(...K)=>K.some(oe=>p.has(oe))?1:0,S=me("ArrowUp","KeyW")-me("ArrowDown","KeyS")+D.y,U=me("KeyD")-me("KeyA")+D.x,G=me("ArrowRight","KeyE")-me("ArrowLeft","KeyQ"),q=me("Equal","NumpadAdd")-me("Minus","NumpadSubtract"),N=!1;if(!$&&F==="walk"){if(S||U||G||q||he){let K=U*Math.cos(te)-S*Math.sin(te),oe=-U*Math.sin(te)-S*Math.cos(te);G&&(te-=G*1.437*ce);let _e=(n.apartment?1.683:2.436)*(p.has("ShiftLeft")||p.has("ShiftRight")?1.73:1)*ce;if(he){K=he.x-r.position.x,oe=he.z-r.position.z;let Fe=Math.hypot(K,oe);Fe<.068?(he=null,De=!1,K=oe=0,ae()):(K/=Fe,oe/=Fe,_e=Math.min(Fe,_e))}let Me=Math.max(1,Math.hypot(K,oe));(K||oe)&&!_.move(_e*K/Me,_e*oe/Me)&&he&&(he=null,De=!1,ae()),q&&(b=!0,r.fov=Mt(r.fov-43*q*ce,37.5,94)),N=!!(S||U||G||q||he)}}else!$&&F==="orbit"&&(G||U||S||q)&&(y.theta-=(G+U)*ce*1.011,y.radius*=Math.exp(-(q+S)*ce*1.08),N=!0);if(Ce(),r.updateProjectionMatrix(),r.updateMatrixWorld(),xe(),n.draw({fast:N||g.size>0||De}),t.pins){let K=[];d&&F==="orbit"&&!n.apartment&&!O&&m.labels((oe,_e,Me)=>K.push([oe,_e,Me]),u,i.clientWidth,i.clientHeight),t.pins(K)}N&&Ee()}function Te(){let H=a.spots.find(S=>S.key==="overview"),ce=r.aspect;if(ce>=1.431)return H;let me=Mt((1.431-ce)/1.004,0,1);return l?{...H,eye:[-3.653,20.022,67.624],look:[-.648,5.93,-3.775],fov:H.fov+me*33.487}:{...H,eye:[-2.147,4.885,-19.318],fov:H.fov+me*29.921}}function ie(H,ce=0,me=0){if(V===H){V&&t.hover?.(V.id,ce,me);return}V=H,i.style.cursor=V?"pointer":F==="orbit"?"grab":"crosshair",t.hover?.(V?.id||null,ce,me),m.light(V||O,V&&V!==O?.804:O?n.apartment?.lot===O?.447:.612:0),n.request()}function Q(H){return H?(he=null,De=!1,p.clear(),D.set(0,0),ie(null),F=H.kind==="orbit"?"orbit":"walk",k=H.key,H.house&&(z=H.house),M=!1,b=!1,C=H.fov||55,T=H.portrait?H:null,pe(H),w(),F==="orbit"&&j(),s.clearFocus.value=k==="focus"&&O?1:l&&k.startsWith("house")?2:0,s.clearFocus.value&&s.clearPoint.value.copy(o),F==="walk"&&n.apartment?m.light(null):m.light(O,O?.612:0),i.style.cursor=F==="walk"?"crosshair":"grab",xe(!0),Ee(),ae(),!0):!1}function Ae(){clearTimeout(Oe),Ye=null}function Xe(H){if(Ye?.target===H)return Ye.promise;let ce={target:H};return Ye=ce,ce.promise=ea(n,H,{valid:()=>W&&Ye===ce}),ce.promise}function ot(H){Oe=setTimeout(async()=>{if(!(!W||O!==H||P||F!=="orbit"))try{let ce=await Xe(H);if(!ce||!W||n.apartment!==ce||O!==H||P||F!=="orbit")return;s.inside.value=0,m.light(V||O,V&&V!==O?.65:.447),n.refreshMirror?.(),Ee(),ae(),await ce.maps,W&&n.apartment===ce&&(n.refreshMirror?.(),ae(82))}catch{Ye?.target===H&&(Ye=null)}},152)}function et(H){if(!W||P)return;if(Ae(),n.apartment){let me=n.apartment.spots.find(S=>S.key===H);if(me)return Q(me);Ri(n)}if(O=null,H==="overview")return Q(Te());let ce=a.spots.find(me=>me.key===H);return Q(ce)}function zt(H,ce=!0){if(!W||P)return;let me=be(H);if(Ae(),n.apartment&&n.apartment.lot!==me&&Ri(n),n.apartment&&(s.inside.value=0),ie(null),O=me||null,O||(s.clearFocus.value=0),z=H?.[0]||z,t.select?.(me?.id??null),me&&ce){let S=i.getBoundingClientRect();return l&&ot(me),Q(m.frame(me,S.width,S.height))}m.light(O,O?.636:0),xe(!0),n.request()}async function Wt(H,ce="live"){if(!W)return;let me=be(H);if(!me)return;if(!l)return z=H,O=null,Q(a.spots.find(U=>U.key===H+"-"+ce));clearTimeout(Oe);let S=++qe;P=!0,t.busy?.(!0);try{let U=await Xe(me);if(!U||!W||S!==qe)return;O=me,z=H[0],s.inside.value=1;let G=U.spots.find(q=>q.key===ce)??U.spots[0];return Q(G),U.maps.then(()=>{W&&S===qe&&(n.refreshMirror?.(),ae(40))}),!0}catch{return Ye?.target===me&&(Ye=null),W&&S===qe&&t.error?.("Die Wohnung konnte nicht geladen werden. Bitte versuchen Sie es erneut."),!1}finally{S===qe&&W&&(P=!1,t.busy?.(!1))}}function is(){if(W)return P=!1,qe++,t.busy?.(!1),l&&n.apartment?zt(n.apartment.lot.id):et("overview")}function Cn(H,ce=!1){if(!l||P||!W)return;let me=a.tracks.find(G=>H===G.id);if(!me)return;Ae(),n.apartment&&Ri(n),O=null,z=H;let S=me.yaw+(H==="B"?-.738:.726)+(ce?Math.PI:0),U=34.4;Q({key:"house"+H,kind:"orbit",eye:[me.x+Math.sin(S)*U,17.18,me.z+Math.cos(S)*U],look:[me.x,6.452,me.z],fov:43})}function _r(H){W&&(n.time(Mt(H,7,21.5)),xe(!0),ae(222))}let yr=(H,ce)=>{let me=y.theta,S=2*y.radius*Math.tan(ee*Math.PI/360)/Math.max(1,i.clientHeight),U=-H*S,G=-ce*S;o.x=Mt(o.x+U*Math.cos(me)+G*Math.sin(me),l?-37:-12,l?37:12),o.z=Mt(o.z-U*Math.sin(me)+G*Math.cos(me),l?-38:-9,l?31:17)};function Ii(H){F==="orbit"?y.radius=Mt(y.radius*Math.exp(H),4.9,Se):(b=!0,r.fov=Mt(r.fov*Math.exp(H*.641),36.6,94)),Ee(),ae()}function ti(H,ce){let me=m.pick(H,ce);return me&&(!u||u.has(me.id))?me:null}function rs(H){if(!W||$||P)return;let ce=F==="orbit"||!n.apartment&&l&&_.feet()>-.24?ti(H.clientX,H.clientY):null;if(ce)l?zt(ce.id,!0):(z=ce.id,Wt(z));else if(F==="walk"){let me=m.cast(H.clientX,H.clientY);if(me.direction.y<-.122){let S=Math.min(4.262,(_.feet()-me.origin.y)/me.direction.y);he=me.at(S,new L),De=!0,He(),Ee()}}else O&&zt(null)}let Pi=h.signal,Lt=(H,ce,me,S={})=>H.addEventListener(ce,me,{...S,signal:Pi});Lt(i,"contextmenu",H=>H.preventDefault()),Lt(i,"pointerdown",H=>{$||P||H.button>2||(i.focus({preventScroll:!0}),i.setPointerCapture(H.pointerId),He(),ie(null),he=null,g.set(H.pointerId,{x:H.clientX,y:H.clientY,startX:H.clientX,startY:H.clientY,pan:H.button!==0||H.shiftKey}),g.size===1?(ze=!1,Pe=null):ze=!0,i.style.cursor="grabbing")}),Lt(i,"pointermove",H=>{if($||P)return;let ce=g.get(H.pointerId);if(!ce){H.pointerType==="mouse"&&(F==="orbit"||!n.apartment&&l&&_.feet()>-.3)&&ie(ti(H.clientX,H.clientY),H.clientX,H.clientY);return}let me=H.clientX-ce.x,S=H.clientY-ce.y;if(!(!ze&&Math.hypot(H.clientX-ce.startX,H.clientY-ce.startY)<4.8)){if(ze=!0,ce.x=H.clientX,ce.y=H.clientY,g.size>1){let[U,G]=Array.from(g.values()),q=Math.hypot(U.x-G.x,U.y-G.y),N=(U.x+G.x)/2,K=(U.y+G.y)/2;Pe&&q>2&&Pe.distance>2&&(F==="orbit"&&yr(N-Pe.x,K-Pe.y),Ii(Math.log(Pe.distance/q))),Pe={distance:q,x:N,y:K}}else if(F==="orbit"){let U=Math.max(340,Math.min(i.clientHeight,i.clientWidth));ce.pan?yr(me,S):(y.theta-=me*3.363/U,y.phi-=S*2.327/U)}else{let U=Math.PI/180*r.fov/Math.max(334,i.clientHeight)*1.144;te+=me*U,de+=S*U}Ee()}});function Di(H,ce=!1){if(!g.has(H.pointerId))return;let me=g.get(H.pointerId);g.delete(H.pointerId),Pe=null,g.size===0&&(i.style.cursor=F==="orbit"?"grab":"crosshair",ce&&!ze&&!me.pan?rs(H):ze&&(n.refreshMirror?.(),ae()),!ze&&!he&&ae())}Lt(i,"pointerup",H=>Di(H,!0)),Lt(i,"pointercancel",H=>Di(H)),Lt(i,"lostpointercapture",H=>Di(H)),Lt(i,"pointerleave",()=>{g.size||ie(null)}),Lt(i,"wheel",H=>{if($||P)return;H.preventDefault();let ce=H.deltaMode===1?17:H.deltaMode===2?154:1;Ii(Mt(ce*H.deltaY*(H.ctrlKey?.0069:.00118),-.521,.521))},{passive:!1}),Lt(window,"keydown",H=>{$||P||H.metaKey||H.altKey||H.ctrlKey||!n0.has(H.code)||H.target?.closest?.("input,textarea,select,[contenteditable=true]")||(H.preventDefault(),!p.has(H.code)&&(p.add(H.code),B()))}),Lt(window,"keyup",H=>{p.delete(H.code),!p.size&&!D.lengthSq()&&!he&&(le(),Ee())});function Mr(){g.clear(),Pe=null,p.clear(),D.set(0,0),he=null,le(),ie(null),ae()}Lt(window,"blur",Mr),Lt(document,"visibilitychange",()=>{document.hidden&&Mr()});let ss=new ResizeObserver(()=>{if(!(!W||i.clientWidth<1)){if(n.resize(),Ne=!1,k==="overview"&&F==="orbit"&&!ze&&!O&&Math.abs(y.theta)<.25){let H=Te();r.fov=H.fov,ee=H.fov}w(),Ee(),ae(220)}});ss.observe(i);let br=()=>{W&&(W=!1,qe++,Ae(),clearTimeout(fe),cancelAnimationFrame(se),ss.disconnect(),n.shutdown())};if(t.signal?.addEventListener("abort",br,{once:!0}),t.signal?.aborted)throw br(),Error("abgebrochen");return Q(Te()),n.settled.then(()=>{W&&(xe(!0),ae(133))}),{region:X,labels:Z,go:et,house:Cn,choose:zt,enter:Wt,exit:is,time:_r,state:re,metrics:n.metrics,joystick:(H,ce)=>{$||P||(D.set(H,ce),!H&&!ce?le():B())},pause:H=>{$=H,H&&Mr()},resize:()=>{n.resize(),w(),Ee(),ae(163)},zoom:H=>Ii(H),reset:()=>et("overview"),close:br,...t.probe?{stage:n,pick:m,walk:_}:{}}}return jh(i0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
