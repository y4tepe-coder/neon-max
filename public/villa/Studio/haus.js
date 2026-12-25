"use strict";(()=>{var Xa=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];function Si(i,e,t=21){let{PI:n,sin:s,cos:r,atan2:a,asin:o}=Math,l=n/180,c=l*48.7,h=(i>3||i===3&&t>=28)&&(i<10||i===10&&t<31),p=(Date.UTC(2027,i-1,t)-Date.UTC(2027,0,1))/864e5,f=2*n/365*(p+(e/60-12)/24),m=229.18*(75e-6+.001868*r(f)-.032077*s(f)-.014615*r(2*f)-.040849*s(2*f)),g=.006918-.399912*r(f)+.070257*s(f)-.006758*r(2*f)+907e-6*s(2*f)-.002697*r(3*f)+.00148*s(3*f),_=((e+m+36-60*(h?2:1))/4-180)*l,u=s(c)*s(g)+r(c)*r(g)*r(_),d=r(c)*s(g)-s(c)*r(g)*r(_),x=-r(g)*s(_);return{v:[-.988722*d+.149765*x,.149765*d+.988722*x,u],az:(a(x,d)/l+360)%360,h:o(u)/l,zone:h?"MESZ":"MEZ"}}var qa=i=>String(Math.floor(i/60)).padStart(2,"0")+":"+String(Math.round(i%60)).padStart(2,"0"),kh=[31,28,31,30,31,30,31,31,30,31,30,31],ir=(i,e=21)=>Math.min(kh[i-1],Math.max(1,Math.round(Number(e))||21));var fn=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,Gh=["EG","UG","GA"];function Ya(i,e,t){if(!i||(i.licht&&Object.assign(e,i.licht),!i.modell))return;e.wohnen=i.wohnen,e.tor=i.tor,e.tonne=i.tonne,e.auto=["0","1","2"].includes(i.auto)?Number(i.auto):0;let n=Object.keys(t.bewegung).sort();e.tueren=Object.fromEntries(n.map((s,r)=>[s,i.tueren.includes(r)])),Object.keys(e.schutz).forEach((s,r)=>{let a=Number(i.schutz[r]),o=["Gartenzimmer","Eltern"].includes(s)?[0,1,2,3,4]:s==="S\xFCdglas"?[0,2]:s==="Elternbad"?[0,1]:[0,1,2,3];e.schutz[s]=o.includes(a)?a:0})}function _l(i,e,t,n,s){if(!i?.cam)return;let[r,a,o,l,c,h,p,f]=i.cam;!fn(o,-7,7)||!fn(l,-1.57,1.5)||!fn(r,-8,40)||!fn(a,-35,32)||(t?(!n&&Gh.includes(i.eb)&&fn(p,1,2.1)&&(e.hoehe=p,s(r,a,i.eb,o,!1)),e.yaw=o,e.pitch=l,fn(c,34,95)&&(e.fov=c)):fn(r,1,16)&&fn(a,-13,9)&&fn(h,4.2,56)&&fn(f,0,6)&&Object.assign(e,{x:r,y:a,yaw:o,pitch:Math.min(-.065,l),r:h,z:f}))}var xl={modell:"d02cbc95cc4d9e189d54a6a1e243f6dd29127f71c49f9220943f92c8a490493a",teile:{stuhl1:{box:[10.3959,-3.4961,10.9541,-2.9827]},stuhl2:{box:[11.0739,-3.4961,11.6321,-2.9827]},stuhl3:{box:[11.7519,-3.4961,12.3101,-2.9827]},stuhl4:{box:[12.4299,-3.4961,12.9881,-2.9827]},stuhl5:{box:[10.3959,-1.8593,10.9541,-1.3459]},stuhl6:{box:[11.0739,-1.8593,11.6321,-1.3459]},stuhl7:{box:[11.7519,-1.8593,12.3101,-1.3459]},stuhl8:{box:[12.4299,-1.8593,12.9881,-1.3459]},bar1:{box:[11.0443,-.4205,11.5037,.005]},bar2:{box:[12.4623,-.4205,12.9217,.005]},garten1:{box:[3.7955,-8.041,4.2805,-7.5622]},garten2:{box:[4.5665,-8.041,5.0515,-7.5622]},garten3:{box:[5.3375,-8.041,5.8225,-7.5622]},garten4:{box:[3.7955,-6.4758,4.2805,-5.997]},garten5:{box:[4.5665,-6.4758,5.0515,-5.997]},garten6:{box:[5.3375,-6.4758,5.8225,-5.997]}}};var vl=()=>({stuhl:0,bar:0,garten:0});var Hh=i=>i.startsWith("bar")?"theke":i.startsWith("stuhl")?Number(i.slice(5))>4?"tafelN":"tafelS":Number(i.slice(6))>3?"draussenN":"draussenS",us=(i,e)=>i?e==="theke"?-i.bar*.01:(e.startsWith("tafel")?i.stuhl:i.garten)*(e.endsWith("N")?.01:-.01):0,yl=[],Ml=[];for(let[i,e]of Object.entries(xl.teile)){if(!/^(?:bar|stuhl|garten)\d+$/.test(i))continue;let[t,n,s,r]=e.box;(i.startsWith("garten")?Ml:yl).push([Hh(i),t,n,s,r])}function bl(i,e,t,n){if(t==="UG"?i<3.2||i>6.43||e<-9.1||e>-4.96:i<9.14||i>13.465||e<-4.53||e>.16)return!1;for(let[s,r,a,o,l]of t==="UG"?Ml:yl){let c=e-us(n,s),h=Math.max(r-i,0,i-o),p=Math.max(a-c,0,c-l);if(h*h+p*p<.127*.127)return!0}return!1}function Sl(i,e){let t=e.image.data,n=t.slice(),s=i.map(([a,o,l,c,h,p,f])=>({name:a,x:o,y:l,w:c,h,z:p,werte:Uint8Array.from(atob(f),m=>m.charCodeAt(0))})),r="";return a=>{let o=s.map(l=>us(a,l.name)).join("/");if(r!==o){r=o,t.set(n);for(let{name:l,x:c,y:h,w:p,h:f,z:m,werte:g}of s){let _=32*us(a,l),u=Math.floor(_),d=_-u;for(let x=0;x<=f;x++){let y=((h+x+u)*576+c)*4+m;for(let b=0;b<p;b++){let A=x*p+b,T=y+b*4,E=(x===f?255:g[A])*(1-d)+(x?g[A-p]:255)*d;t[T]=Math.round(t[T]*E/255)}}}e.needsUpdate=!0}}}var ql=0,Eo=1,Yl=2;var Ao=1,Vr=2,mn=3,Tn=0,Rt=1,kt=2,Pn=0,ii=1,Co=2,Ro=3,Po=4,$l=5,Vn=100,Zl=101,Jl=102,Kl=103,jl=104,Ql=200,ec=201,tc=202,nc=203,Sr=204,wr=205,ic=206,sc=207,rc=208,ac=209,oc=210,lc=211,cc=212,hc=213,uc=214,Hr=0,Wr=1,Xr=2,si=3,qr=4,Yr=5,$r=6,Zr=7,Io=0,dc=1,fc=2,In=0,pc=1,mc=2,gc=3,_c=4,xc=5,Jr=6,vc=7;var Lo=300,hi=301,ui=302,$i=303,Kr=304,Bs=306,ri=1e3,Gn=1001,Tr=1002,Vt=1003,yc=1004;var ks=1005;var ft=1006,jr=1007;var hn=1008;var Nt=1009,Do=1010,Uo=1011,Zi=1012,Qr=1013,$n=1014,nn=1015,un=1016,ea=1017,ta=1018,Ji=1020,No=35902,Fo=35899,zo=1021,Oo=1022,St=1023,Oi=1026,Ki=1027,Gs=1028,na=1029,Bo=1030,ia=1031;var sa=1033,Vs=33776,Hs=33777,Ws=33778,Xs=33779,ra=35840,aa=35841,oa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37808,fa=37809,pa=37810,ma=37811,ga=37812,_a=37813,xa=37814,va=37815,ya=37816,Ma=37817,ba=37818,Sa=37819,wa=37820,Ta=37821,Ea=36492,Aa=36494,Ca=36495,Ra=36283,Pa=36284,Ia=36285,La=36286;var xs=2300,Er=2301,br=2302,_o=2400,xo=2401,vo=2402;var Mc=3200,Da=3201;var ko=0,bc=1,Ln="",Ct="srgb",En="srgb-linear",vs="linear",st="srgb";var ti=7680;var yo=519,Sc=512,wc=513,Tc=514,Go=515,Ec=516,Ac=517,Cc=518,Rc=519,Mo=35044;var Vo="300 es",ln=2e3,ys=2001;var An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wl=1234567,gs=Math.PI/180,Bi=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Ho(i,e){return(i%e+e)%e}function Wh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xh(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function qh(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function Yh(i,e=1){return e-Math.abs(Ho(i,e*2)-e)}function $h(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kh(i,e){return i+Math.random()*(e-i)}function jh(i){return i*(.5-Math.random())}function Qh(i){i!==void 0&&(wl=i);let e=wl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function eu(i){return i*gs}function tu(i){return i*Bi}function nu(i){return(i&i-1)===0&&i!==0}function iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ru(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),p=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*p,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qs={DEG2RAD:gs,RAD2DEG:Bi,generateUUID:ji,clamp:Qe,euclideanModulo:Ho,mapLinear:Wh,inverseLerp:Xh,lerp:_s,damp:qh,pingpong:Yh,smoothstep:$h,smootherstep:Zh,randInt:Jh,randFloat:Kh,randFloatSpread:jh,seededRandom:Qh,degToRad:eu,radToDeg:tu,isPowerOfTwo:nu,ceilPowerOfTwo:iu,floorPowerOfTwo:su,setQuaternionFromProperEuler:ru,normalize:Ot,denormalize:Fi},$e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(p!==_||l!==f||c!==m||h!==g){let u=1-o,d=l*f+c*m+h*g+p*_,x=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let A=Math.sqrt(y),T=Math.atan2(A,d*x);u=Math.sin(u*T)/A,o=Math.sin(o*T)/A}let b=o*x;if(l=l*u+f*b,c=c*u+m*b,h=h*u+g*b,p=p*u+_*b,u===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=A,c*=A,h*=A,p*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*p+l*m-c*f,e[t+1]=l*g+h*f+c*p-o*m,e[t+2]=c*g+h*m+o*f-l*p,e[t+3]=h*g-o*p-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p-f*m*g;break;case"YXZ":this._x=f*h*p+c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p+f*m*g;break;case"ZXY":this._x=f*h*p-c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p-f*m*g;break;case"ZYX":this._x=f*h*p-c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p+f*m*g;break;case"YZX":this._x=f*h*p+c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p-f*m*g;break;case"XZY":this._x=f*h*p-c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$a=new V,Tl=new Cn,Ye=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],m=n[5],g=n[8],_=s[0],u=s[3],d=s[6],x=s[1],y=s[4],b=s[7],A=s[2],T=s[5],E=s[8];return r[0]=a*_+o*x+l*A,r[3]=a*u+o*y+l*T,r[6]=a*d+o*b+l*E,r[1]=c*_+h*x+p*A,r[4]=c*u+h*y+p*T,r[7]=c*d+h*b+p*E,r[2]=f*_+m*x+g*A,r[5]=f*u+m*y+g*T,r[8]=f*d+m*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*p+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=p*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Za=new Ye;function Wo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pc(){let i=Ms("canvas");return i.style.display="block",i}var El={};function ki(i){i in El||(El[i]=!0,console.warn(i))}function Ic(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Al=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function au(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:vs,toXYZ:Al,fromXYZ:Cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Al,fromXYZ:Cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var nt=au();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wi,Ar=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wi===void 0&&(wi=Ms("canvas")),wi.width=e.width,wi.height=e.height;let s=wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wn(t[n]/255)*255):t[n]=wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ou=0,Gi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ja(s[a].image)):r.push(Ja(s[a]))}else r=Ja(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ar.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,Ka=new V,Ht=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=ft,a=hn,o=St,l=Nt,c=i.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ji(),this.name="",this.source=new Gi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Lo;Ht.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],m=l[5],g=l[9],_=l[2],u=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(m+1)/2,A=(d+1)/2,T=(h+f)/4,E=(p+_)/4,I=(g+u)/4;return y>b&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=E/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=I/r),this.set(n,s,r,t),this}let x=Math.sqrt((u-g)*(u-g)+(p-_)*(p-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(u-g)/x,this.y=(p-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cr=class extends An{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ht(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hn=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rn=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),rr.subVectors(this.max,ds),Ti.subVectors(e.a,ds),Ei.subVectors(e.b,ds),Ai.subVectors(e.c,ds),Un.subVectors(Ei,Ti),Nn.subVectors(Ai,Ei),Kn.subVectors(Ti,Ai);let t=[0,-Un.z,Un.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,Un.z,0,-Un.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-Un.y,Un.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return!ja(t,Ti,Ei,Ai,rr)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,Ti,Ei,Ai,rr))?!1:(ar.crossVectors(Un,Nn),t=[ar.x,ar.y,ar.z],ja(t,Ti,Ei,Ai,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xn=[new V,new V,new V,new V,new V,new V,new V,new V],rn=new V,sr=new tn,Ti=new V,Ei=new V,Ai=new V,Un=new V,Nn=new V,Kn=new V,ds=new V,rr=new V,ar=new V,jn=new V;function ja(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cu=new tn,fs=new V,Qa=new V,Vi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Qa)),this.expandByPoint(fs.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vn=new V,eo=new V,or=new V,Fn=new V,to=new V,lr=new V,no=new V,bs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eo.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub(eo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(or),o=Fn.dot(this.direction),l=-Fn.dot(or),c=Fn.lengthSq(),h=Math.abs(1-a*a),p,f,m,g;if(h>0)if(p=a*l-o,f=a*o-l,g=r*h,p>=0)if(f>=-g)if(f<=g){let _=1/h;p*=_,f*=_,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f<=-g?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c):f<=g?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(eo).addScaledVector(or,f),m}intersectSphere(e,t){vn.subVectors(e.center,this.origin);let n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,s,r){to.subVectors(t,e),lr.subVectors(n,e),no.crossVectors(to,lr);let a=this.direction.dot(no),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,e);let l=o*this.direction.dot(lr.crossVectors(Fn,lr));if(l<0)return null;let c=o*this.direction.dot(to.cross(Fn));if(c<0||l+c>a)return null;let h=-o*Fn.dot(no);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,a,o,l,c,h,p,f,m,g,_,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,f,m,g,_,u)}set(e,t,n,s,r,a,o,l,c,h,p,f,m,g,_,u){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*p,g=o*h,_=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*p,g=c*h,_=c*p;t[0]=f+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*p,g=c*h,_=c*p;t[0]=f-_*o,t[4]=-a*p,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*p,g=o*h,_=o*p;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*p,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*p,t[8]=g*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+g,t[10]=f-_*p}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+_,t[5]=a*h,t[9]=m*p-g,t[2]=g*p-m,t[6]=o*h,t[10]=_*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hu,e,uu)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),zn.crossVectors(n,Yt),zn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),zn.crossVectors(n,Yt)),zn.normalize(),cr.crossVectors(Yt,zn),s[0]=zn.x,s[4]=cr.x,s[8]=Yt.x,s[1]=zn.y,s[5]=cr.y,s[9]=Yt.y,s[2]=zn.z,s[6]=cr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],m=n[13],g=n[2],_=n[6],u=n[10],d=n[14],x=n[3],y=n[7],b=n[11],A=n[15],T=s[0],E=s[4],I=s[8],S=s[12],M=s[1],P=s[5],N=s[9],k=s[13],X=s[2],U=s[6],D=s[10],L=s[14],O=s[3],q=s[7],$=s[11],se=s[15];return r[0]=a*T+o*M+l*X+c*O,r[4]=a*E+o*P+l*U+c*q,r[8]=a*I+o*N+l*D+c*$,r[12]=a*S+o*k+l*L+c*se,r[1]=h*T+p*M+f*X+m*O,r[5]=h*E+p*P+f*U+m*q,r[9]=h*I+p*N+f*D+m*$,r[13]=h*S+p*k+f*L+m*se,r[2]=g*T+_*M+u*X+d*O,r[6]=g*E+_*P+u*U+d*q,r[10]=g*I+_*N+u*D+d*$,r[14]=g*S+_*k+u*L+d*se,r[3]=x*T+y*M+b*X+A*O,r[7]=x*E+y*P+b*U+A*q,r[11]=x*I+y*N+b*D+A*$,r[15]=x*S+y*k+b*L+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],m=e[14],g=e[3],_=e[7],u=e[11],d=e[15];return g*(+r*l*p-s*c*p-r*o*f+n*c*f+s*o*m-n*l*m)+_*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+u*(+t*c*p-t*o*m-r*a*p+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-t*l*p+t*o*f+s*a*p-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],m=e[11],g=e[12],_=e[13],u=e[14],d=e[15],x=p*u*c-_*f*c+_*l*m-o*u*m-p*l*d+o*f*d,y=g*f*c-h*u*c-g*l*m+a*u*m+h*l*d-a*f*d,b=h*_*c-g*p*c+g*o*m-a*_*m-h*o*d+a*p*d,A=g*p*l-h*_*l-g*o*f+a*_*f+h*o*u-a*p*u,T=t*x+n*y+s*b+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=x*E,e[1]=(_*f*r-p*u*r-_*s*m+n*u*m+p*s*d-n*f*d)*E,e[2]=(o*u*r-_*l*r+_*s*c-n*u*c-o*s*d+n*l*d)*E,e[3]=(p*l*r-o*f*r-p*s*c+n*f*c+o*s*m-n*l*m)*E,e[4]=y*E,e[5]=(h*u*r-g*f*r+g*s*m-t*u*m-h*s*d+t*f*d)*E,e[6]=(g*l*r-a*u*r-g*s*c+t*u*c+a*s*d-t*l*d)*E,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*E,e[8]=b*E,e[9]=(g*p*r-h*_*r-g*n*m+t*_*m+h*n*d-t*p*d)*E,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*E,e[11]=(h*o*r-a*p*r-h*n*c+t*p*c+a*n*m-t*o*m)*E,e[12]=A*E,e[13]=(h*_*s-g*p*s+g*n*f-t*_*f-h*n*u+t*p*u)*E,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*u-t*o*u)*E,e[15]=(a*p*s-h*o*s+h*n*l-t*p*l-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,f=r*c,m=r*h,g=r*p,_=a*h,u=a*p,d=o*p,x=l*c,y=l*h,b=l*p,A=n.x,T=n.y,E=n.z;return s[0]=(1-(_+d))*A,s[1]=(m+b)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(f+d))*T,s[6]=(u+x)*T,s[7]=0,s[8]=(g+y)*E,s[9]=(u-x)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ci.set(s[0],s[1],s[2]).length(),a=Ci.set(s[4],s[5],s[6]).length(),o=Ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],an.copy(this);let c=1/r,h=1/a,p=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=p,an.elements[9]*=p,an.elements[10]*=p,t.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ln)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ys)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ln)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ys)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ci=new V,an=new lt,hu=new V(0,0,0),uu=new V(1,1,1),zn=new V,cr=new V,Yt=new V,Rl=new lt,Pl=new Cn,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Hi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},du=0,Il=new V,Ri=new Cn,yn=new lt,hr=new V,ps=new V,fu=new V,pu=new Cn,Ll=new V(1,0,0),Dl=new V(0,1,0),Ul=new V(0,0,1),Nl={type:"added"},mu={type:"removed"},Pi={type:"childadded",child:null},io={type:"childremoved",child:null},Dt=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new cn,n=new Cn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ye}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(Ll,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ll,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(ps,hr,this.up):yn.lookAt(hr,ps,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(yn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mu),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,fu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,pu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new V(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new V,Mn=new V,so=new V,bn=new V,Ii=new V,Li=new V,Fl=new V,ro=new V,ao=new V,oo=new V,lo=new pt,co=new pt,ho=new pt,kn=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),on.subVectors(e,t),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){on.subVectors(s,t),Mn.subVectors(n,t),so.subVectors(e,t);let a=on.dot(on),o=on.dot(Mn),l=on.dot(so),c=Mn.dot(Mn),h=Mn.dot(so),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return lo.setScalar(0),co.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(e,t),co.fromBufferAttribute(e,n),ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(co,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(e,t,n,s){return on.subVectors(n,t),Mn.subVectors(e,t),on.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),on.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Li.subVectors(r,n),ro.subVectors(e,n);let l=Ii.dot(ro),c=Li.dot(ro);if(l<=0&&c<=0)return t.copy(n);ao.subVectors(e,s);let h=Ii.dot(ao),p=Li.dot(ao);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ii,a);oo.subVectors(e,r);let m=Ii.dot(oo),g=Li.dot(oo);if(g>=0&&m<=g)return t.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Li,o);let u=h*g-m*p;if(u<=0&&p-h>=0&&m-g>=0)return Fl.subVectors(r,s),o=(p-h)/(p-h+(m-g)),t.copy(s).addScaledVector(Fl,o);let d=1/(u+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(Ii,a).addScaledVector(Li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},ur={h:0,s:0,l:0};function uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Ho(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uo(a,r,e+1/3),this.g=uo(a,r,e),this.b=uo(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Lc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return nt.workingToColorSpace(It.copy(this),e),Math.round(Qe(It.r*255,0,255))*65536+Math.round(Qe(It.g*255,0,255))*256+Math.round(Qe(It.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(It.copy(this),t);let n=It.r,s=It.g,r=It.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Ct){nt.workingToColorSpace(It.copy(this),e);let t=It.r,n=It.g,s=It.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(ur);let n=_s(On.h,ur.h,t),s=_s(On.s,ur.s,t),r=_s(On.l,ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new je;je.NAMES=Lc;var gu=0,Wn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=ii,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sr,this.blendDst=wr,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ii&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sr&&(n.blendSrc=this.blendSrc),this.blendDst!==wr&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ss=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sn=_u();function _u(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function xu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qe(i,-65504,65504),Sn.floatView[0]=i;let e=Sn.uint32View[0],t=e>>23&511;return Sn.baseTable[t]+((e&8388607)>>Sn.shiftTable[t])}function vu(i){let e=i>>10;return Sn.uint32View[0]=Sn.mantissaTable[Sn.offsetTable[e]+(i&1023)]+Sn.exponentTable[e],Sn.floatView[0]}var Wi=class{static toHalfFloat(e){return xu(e)}static fromHalfFloat(e){return vu(e)}},yt=new V,dr=new $e,yu=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mo,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mo&&(e.usage=this.usage),e}};var ws=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ts=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mu=0,en=new lt,fo=new Dt,Di=new V,$t=new tn,ms=new tn,At=new V,Wt=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wo(e)?Ts:ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors($t.min,ms.min),$t.expandByPoint(At),At.addVectors($t.max,ms.max),$t.expandByPoint(At)):($t.expandByPoint(ms.min),$t.expandByPoint(ms.max))}$t.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(e,c),At.add(Di)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new V,l[I]=new V;let c=new V,h=new V,p=new V,f=new $e,m=new $e,g=new $e,_=new V,u=new V;function d(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),p.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),p.sub(c),m.sub(f),g.sub(f);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(P),u.copy(p).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(_),o[S].add(_),o[M].add(_),l[I].add(u),l[S].add(u),l[M].add(u))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,S=x.length;I<S;++I){let M=x[I],P=M.start,N=M.count;for(let k=P,X=P+N;k<X;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new V,b=new V,A=new V,T=new V;function E(I){A.fromBufferAttribute(s,I),T.copy(A);let S=o[I];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),b.crossVectors(T,S);let P=b.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,S=x.length;I<S;++I){let M=x[I],P=M.start,N=M.count;for(let k=P,X=P+N;k<X;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,p=new V;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),_=e.getX(f+1),u=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,u),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new Mt(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,m=p.length;f<m;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zl=new lt,Qn=new bs,fr=new Vi,Ol=new V,pr=new V,mr=new V,gr=new V,po=new V,_r=new V,Bl=new V,xr=new V,bt=class extends Dt{constructor(e=new Wt,t=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(po.fromBufferAttribute(p,e),a?_r.addScaledVector(po,h):_r.addScaledVector(po.sub(t),h))}t.add(_r)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(fr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(fr,Ol)===null||Qn.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(zl.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(zl),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let u=f[g],d=a[u.materialIndex],x=Math.max(u.start,m.start),y=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let b=x,A=y;b<A;b+=3){let T=o.getX(b),E=o.getX(b+1),I=o.getX(b+2);s=vr(this,d,e,n,c,h,p,T,E,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let u=g,d=_;u<d;u+=3){let x=o.getX(u),y=o.getX(u+1),b=o.getX(u+2);s=vr(this,a,e,n,c,h,p,x,y,b),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let u=f[g],d=a[u.materialIndex],x=Math.max(u.start,m.start),y=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let b=x,A=y;b<A;b+=3){let T=b,E=b+1,I=b+2;s=vr(this,d,e,n,c,h,p,T,E,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let u=g,d=_;u<d;u+=3){let x=u,y=u+1,b=u+2;s=vr(this,a,e,n,c,h,p,x,y,b),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function bu(i,e,t,n,s,r,a,o){let l;if(e.side===Rt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Tn,o),l===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xr);return c<t.near||c>t.far?null:{distance:c,point:xr.clone(),object:i}}function vr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,pr),i.getVertexPosition(l,mr),i.getVertexPosition(c,gr);let h=bu(i,e,t,n,pr,mr,gr,Bl);if(h){let p=new V;kn.getBarycoord(Bl,pr,mr,gr,p),s&&(h.uv=kn.getInterpolatedAttribute(s,o,l,c,p,new $e)),r&&(h.uv1=kn.getInterpolatedAttribute(r,o,l,c,p,new $e)),a&&(h.normal=kn.getInterpolatedAttribute(a,o,l,c,p,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};kn.getNormal(pr,mr,gr,f.normal),h.face=f,h.barycoord=p}return h}var Xi=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(p,2));function g(_,u,d,x,y,b,A,T,E,I,S){let M=b/E,P=A/I,N=b/2,k=A/2,X=T/2,U=E+1,D=I+1,L=0,O=0,q=new V;for(let $=0;$<D;$++){let se=$*P-k;for(let ge=0;ge<U;ge++){let Ge=ge*M-N;q[_]=Ge*x,q[u]=se*y,q[d]=X,c.push(q.x,q.y,q.z),q[_]=0,q[u]=0,q[d]=T>0?1:-1,h.push(q.x,q.y,q.z),p.push(ge/E),p.push(1-$/I),L+=1}}for(let $=0;$<I;$++)for(let se=0;se<E;se++){let ge=f+se+U*$,Ge=f+se+U*($+1),qe=f+(se+1)+U*($+1),Je=f+(se+1)+U*$;l.push(ge,Ge,Je),l.push(Ge,qe,Je),O+=6}o.addGroup(m,O,S),m+=O,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=di(i[t]);for(let s in n)e[s]=n[s]}return e}function Su(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Dc={clone:di,merge:Ft},wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=di(e.uniforms),this.uniformsGroups=Su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Es=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bn=new V,kl=new $e,Gl=new $e,Lt=class extends Es{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Gl),t.subVectors(Gl,kl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ui=-90,Ni=1,Rr=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Ui,Ni,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Ui,Ni,e,t);r.layers=this.layers,this.add(r);let a=new Lt(Ui,Ni,e,t);a.layers=this.layers,this.add(a);let o=new Lt(Ui,Ni,e,t);o.layers=this.layers,this.add(o);let l=new Lt(Ui,Ni,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Ui,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},As=class extends Ht{constructor(e=[],t=hi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pr=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:Pn});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===hn&&(t.minFilter=ft),new Rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ni=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eu={type:"move"},qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let u=t.getJointPose(_,n),d=this._getHandJoint(c,_);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Cs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ai=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var oi=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,p,f){super(null,a,o,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mo=new V,Au=new V,Cu=new Ye,pn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mo.subVectors(n,t).cross(Au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cu.getNormalMatrix(e),s=this.coplanarPoint(mo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new Vi,Ru=new $e(.5,.5),yr=new V,Xn=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],m=r[7],g=r[8],_=r[9],u=r[10],d=r[11],x=r[12],y=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,d-g,A-x).normalize(),s[1].setComponents(c+a,m+h,d+g,A+x).normalize(),s[2].setComponents(c+o,m+p,d+_,A+y).normalize(),s[3].setComponents(c-o,m-p,d-_,A-y).normalize(),n)s[4].setComponents(l,f,u,b).normalize(),s[5].setComponents(c-l,m-f,d-u,A-b).normalize();else if(s[4].setComponents(c-l,m-f,d-u,A-b).normalize(),t===ln)s[5].setComponents(c+l,m+f,d+u,A+b).normalize();else if(t===ys)s[5].setComponents(l,f,u,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);let t=Ru.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rs=class extends Ht{constructor(e,t,n=$n,s,r,a,o=Vt,l=Vt,c,h=Oi,p=1){if(h!==Oi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ps=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Is=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,f=t/l,m=[],g=[],_=[],u=[];for(let d=0;d<h;d++){let x=d*f-a;for(let y=0;y<c;y++){let b=y*p-r;g.push(b,-x,0),_.push(0,0,1),u.push(y/o),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let y=x+c*d,b=x+c*(d+1),A=x+1+c*(d+1),T=x+1+c*d;m.push(y,b,T),m.push(b,A,T)}this.setIndex(m),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ls=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new V,f=new V,m=[],g=[],_=[],u=[];for(let d=0;d<=n;d++){let x=[],y=d/n,b=0;d===0&&a===0?b=.5/t:d===n&&l===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let T=A/t;p.x=-e*Math.cos(s+T*r)*Math.sin(a+y*o),p.y=e*Math.cos(a+y*o),p.z=e*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(p.x,p.y,p.z),f.copy(p).normalize(),_.push(f.x,f.y,f.z),u.push(T+b,1-y),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let y=h[d][x+1],b=h[d][x],A=h[d+1][x],T=h[d+1][x+1];(d!==0||a>0)&&m.push(y,b,T),(d!==n-1||l<Math.PI)&&m.push(b,A,T)}this.setIndex(m),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ds=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yi=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ir=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lr=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_o,endingEnd:_o}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xo:r=e,o=2*t-n;break;case vo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xo:a=e,l=2*n-t;break;case vo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),_=g*g,u=_*g,d=-f*u+2*f*_-f*g,x=(1+f)*u+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-m)*u+(1.5+m)*_+.5*g,b=m*u-m*_;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+x*a[c+A]+y*a[l+A]+b*a[p+A];return r}},Dr=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},Ur=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mr(t,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mr(e.times,Array),values:Mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case Er:t=this.InterpolantFactoryMethodLinear;break;case br:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return br}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===br,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let g=0;g!==n;++g){let _=t[p+g];if(_!==t[f+g]||_!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=Er;var qn=class extends Jt{constructor(e,t,n){super(e,t,n)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=xs;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Nr.prototype.ValueTypeName="color";var Fr=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Fr.prototype.ValueTypeName="number";var zr=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Us=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends Jt{constructor(e,t,n){super(e,t,n)}};Yn.prototype.ValueTypeName="string";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=xs;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Or.prototype.ValueTypeName="vector";var Br=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let m=c[p],g=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uc=new Br,kr=class{constructor(e){this.manager=e!==void 0?e:Uc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fs=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},go=new lt,Vl=new V,Hl=new V,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Nt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),Hl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hl),t.updateMatrixWorld(),go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ci=class extends Es{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},So=class extends bo{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new So}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gr=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qo="\\[\\]\\.:\\/",Iu=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",Lu="[^"+qo.replace("\\.","")+"]",Du=/((?:WC+[\/:])*)/.source.replace("WC",Yo),Uu=/(WCOD+)?/.source.replace("WCOD",Lu),Nu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),Fu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),zu=new RegExp("^"+Du+Uu+Nu+Fu+"$"),Ou=["material","materials","bones","map"],wo=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iu,"")}static parseTrackName(e){let t=zu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ou.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=wo;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qp=new Float32Array(1);var Wl=new lt,Os=class{constructor(e,t,n=0,s=1/0){this.ray=new bs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Hi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wl),this}intersectObject(e,t=!0,n=[]){return To(e,this,n,t),n.sort(Xl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)To(e[s],this,n,t);return n.sort(Xl),n}};function Xl(i,e){return i.distance-e.distance}function To(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)To(r[a],e,t,!0)}}function $o(i,e,t,n){let s=Bu(n);switch(t){case zo:return i*e;case Gs:return i*e/s.components*s.byteLength;case na:return i*e/s.components*s.byteLength;case Bo:return i*e*2/s.components*s.byteLength;case ia:return i*e*2/s.components*s.byteLength;case Oo:return i*e*3/s.components*s.byteLength;case St:return i*e*4/s.components*s.byteLength;case sa:return i*e*4/s.components*s.byteLength;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:case la:return Math.max(i,16)*Math.max(e,8)/4;case ra:case oa:return Math.max(i,8)*Math.max(e,8)/2;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ra:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bu(i){switch(i){case Nt:case Do:return{byteLength:1,components:1};case Zi:case Uo:case un:return{byteLength:2,components:1};case ea:case ta:return{byteLength:2,components:4};case $n:case Qr:case nn:return{byteLength:4,components:1};case No:case Fo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gu(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<p.length;m++){let g=p[f],_=p[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,p[f]=_)}p.length=f+1;for(let m=0,g=p.length;m<g;m++){let _=p[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hu=`#ifdef USE_ALPHAHASH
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
#endif`,Wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,td=`#ifdef USE_IRIDESCENCE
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
#endif`,nd=`#ifdef USE_BUMPMAP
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fd=`vec3 transformedNormal = objectNormal;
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
#endif`,pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rd=`#ifdef USE_GRADIENTMAP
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
}`,Pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dd=`uniform bool receiveShadow;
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
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bd=`PhysicalMaterial material;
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
#endif`,kd=`struct PhysicalMaterial {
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
}`,Gd=`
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`#ifdef USE_MORPHTARGETS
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
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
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
#endif`,df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Af=`float getShadowMask() {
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
}`,Cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,Pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`uniform sampler2D t2D;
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
}`,Jf=`#define DISTANCE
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
}`,Kf=`#define DISTANCE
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Vu,alphahash_pars_fragment:Hu,alphamap_fragment:Wu,alphamap_pars_fragment:Xu,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:$u,aomap_pars_fragment:Zu,batching_pars_vertex:Ju,batching_vertex:Ku,begin_vertex:ju,beginnormal_vertex:Qu,bsdfs:ed,iridescence_fragment:td,bumpmap_pars_fragment:nd,clipping_planes_fragment:id,clipping_planes_pars_fragment:sd,clipping_planes_pars_vertex:rd,clipping_planes_vertex:ad,color_fragment:od,color_pars_fragment:ld,color_pars_vertex:cd,color_vertex:hd,common:ud,cube_uv_reflection_fragment:dd,defaultnormal_vertex:fd,displacementmap_pars_vertex:pd,displacementmap_vertex:md,emissivemap_fragment:gd,emissivemap_pars_fragment:_d,colorspace_fragment:xd,colorspace_pars_fragment:vd,envmap_fragment:yd,envmap_common_pars_fragment:Md,envmap_pars_fragment:bd,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Ud,envmap_vertex:wd,fog_vertex:Td,fog_pars_vertex:Ed,fog_fragment:Ad,fog_pars_fragment:Cd,gradientmap_pars_fragment:Rd,lightmap_pars_fragment:Pd,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Ld,lights_pars_begin:Dd,lights_toon_fragment:Nd,lights_toon_pars_fragment:Fd,lights_phong_fragment:zd,lights_phong_pars_fragment:Od,lights_physical_fragment:Bd,lights_physical_pars_fragment:kd,lights_fragment_begin:Gd,lights_fragment_maps:Vd,lights_fragment_end:Hd,logdepthbuf_fragment:Wd,logdepthbuf_pars_fragment:Xd,logdepthbuf_pars_vertex:qd,logdepthbuf_vertex:Yd,map_fragment:$d,map_pars_fragment:Zd,map_particle_fragment:Jd,map_particle_pars_fragment:Kd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:Qd,morphinstance_vertex:ef,morphcolor_vertex:tf,morphnormal_vertex:nf,morphtarget_pars_vertex:sf,morphtarget_vertex:rf,normal_fragment_begin:af,normal_fragment_maps:of,normal_pars_fragment:lf,normal_pars_vertex:cf,normal_vertex:hf,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:df,clearcoat_normal_fragment_maps:ff,clearcoat_pars_fragment:pf,iridescence_pars_fragment:mf,opaque_fragment:gf,packing:_f,premultiplied_alpha_fragment:xf,project_vertex:vf,dithering_fragment:yf,dithering_pars_fragment:Mf,roughnessmap_fragment:bf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:wf,shadowmap_pars_vertex:Tf,shadowmap_vertex:Ef,shadowmask_pars_fragment:Af,skinbase_vertex:Cf,skinning_pars_vertex:Rf,skinning_vertex:Pf,skinnormal_vertex:If,specularmap_fragment:Lf,specularmap_pars_fragment:Df,tonemapping_fragment:Uf,tonemapping_pars_fragment:Nf,transmission_fragment:Ff,transmission_pars_fragment:zf,uv_pars_fragment:Of,uv_pars_vertex:Bf,uv_vertex:kf,worldpos_vertex:Gf,background_vert:Vf,background_frag:Hf,backgroundCube_vert:Wf,backgroundCube_frag:Xf,cube_vert:qf,cube_frag:Yf,depth_vert:$f,depth_frag:Zf,distanceRGBA_vert:Jf,distanceRGBA_frag:Kf,equirect_vert:jf,equirect_frag:Qf,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:a0,meshmatcap_frag:o0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:d0,meshphysical_frag:f0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:_0,shadow_vert:x0,shadow_frag:v0,sprite_vert:y0,sprite_frag:M0},Me={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},gn={basic:{uniforms:Ft([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ft([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ft([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ft([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ft([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ft([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ft([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ft([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ft([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ft([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ft([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Ft([Me.common,Me.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Ft([Me.lights,Me.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};gn.physical={uniforms:Ft([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ua={r:0,b:0,g:0},fi=new cn,b0=new lt;function S0(i,e,t,n,s,r,a){let o=new je(0),l=r===!0?0:1,c,h,p=null,f=0,m=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function _(y){let b=!1,A=g(y);A===null?d(o,l):A&&A.isColor&&(d(A,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(y,b){let A=g(b);A&&(A.isCubeTexture||A.mapping===Bs)?(h===void 0&&(h=new bt(new Xi(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:di(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fi.copy(b.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(fi)),h.material.toneMapped=nt.getTransfer(A.colorSpace)!==st,(p!==A||f!==A.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=A,f=A.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new bt(new Is(2,2),new Ut({name:"BackgroundMaterial",uniforms:di(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=nt.getTransfer(A.colorSpace)!==st,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(p!==A||f!==A.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,p=A,f=A.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,b){y.getRGB(Ua,Xo(i)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,b,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:_,addToRenderList:u,dispose:x}}function w0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,P,N,k,X){let U=!1,D=p(k,N,P);r!==D&&(r=D,c(r.object)),U=m(M,k,N,X),U&&g(M,k,N,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(M,P,N,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function p(M,P,N){let k=N.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let U=X[P.id];U===void 0&&(U={},X[P.id]=U);let D=U[k];return D===void 0&&(D=f(l()),U[k]=D),D}function f(M){let P=[],N=[],k=[];for(let X=0;X<t;X++)P[X]=0,N[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function m(M,P,N,k){let X=r.attributes,U=P.attributes,D=0,L=N.getAttributes();for(let O in L)if(L[O].location>=0){let $=X[O],se=U[O];if(se===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),$===void 0||$.attribute!==se||se&&$.data!==se.data)return!0;D++}return r.attributesNum!==D||r.index!==k}function g(M,P,N,k){let X={},U=P.attributes,D=0,L=N.getAttributes();for(let O in L)if(L[O].location>=0){let $=U[O];$===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let se={};se.attribute=$,$&&$.data&&(se.data=$.data),X[O]=se,D++}r.attributes=X,r.attributesNum=D,r.index=k}function _(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function u(M){d(M,0)}function d(M,P){let N=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;N[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),X[M]!==P&&(i.vertexAttribDivisor(M,P),X[M]=P)}function x(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,k=P.length;N<k;N++)P[N]!==M[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function y(M,P,N,k,X,U,D){D===!0?i.vertexAttribIPointer(M,P,N,X,U):i.vertexAttribPointer(M,P,N,k,X,U)}function b(M,P,N,k){_();let X=k.attributes,U=N.getAttributes(),D=P.defaultAttributeValues;for(let L in U){let O=U[L];if(O.location>=0){let q=X[L];if(q===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let $=q.normalized,se=q.itemSize,ge=e.get(q);if(ge===void 0)continue;let Ge=ge.buffer,qe=ge.type,Je=ge.bytesPerElement,Q=qe===i.INT||qe===i.UNSIGNED_INT||q.gpuType===Qr;if(q.isInterleavedBufferAttribute){let ie=q.data,Ae=ie.stride,Ue=q.offset;if(ie.isInstancedInterleavedBuffer){for(let pe=0;pe<O.locationSize;pe++)d(O.location+pe,ie.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let pe=0;pe<O.locationSize;pe++)u(O.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let pe=0;pe<O.locationSize;pe++)y(O.location+pe,se/O.locationSize,qe,$,Ae*Je,(Ue+se/O.locationSize*pe)*Je,Q)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<O.locationSize;ie++)d(O.location+ie,q.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<O.locationSize;ie++)u(O.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let ie=0;ie<O.locationSize;ie++)y(O.location+ie,se/O.locationSize,qe,$,se*Je,se/O.locationSize*ie*Je,Q)}}else if(D!==void 0){let $=D[L];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(O.location,$);break;case 3:i.vertexAttrib3fv(O.location,$);break;case 4:i.vertexAttrib4fv(O.location,$);break;default:i.vertexAttrib1fv(O.location,$)}}}}x()}function A(){I();for(let M in n){let P=n[M];for(let N in P){let k=P[N];for(let X in k)h(k[X].object),delete k[X];delete P[N]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let N in P){let k=P[N];for(let X in k)h(k[X].object),delete k[X];delete P[N]}delete n[M.id]}function E(M){for(let P in n){let N=n[P];if(N[M.id]===void 0)continue;let k=N[M.id];for(let X in k)h(k[X].object),delete k[X];delete N[M.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:u,disableUnusedAttributes:x}}function T0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),t.update(h,n,p))}function o(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let m=0;for(let g=0;g<p;g++)m+=h[g];t.update(m,n,1)}function l(c,h,p,f){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,p);let g=0;for(let _=0;_<p;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function E0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==St&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Nt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==nn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:T}}function A0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,m){let g=p.clippingPlanes,_=p.clipIntersection,u=p.clipShadows,d=i.get(p);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let x=r?0:n,y=x*4,b=d.clippingState||null;l.value=b,b=h(g,f,y,m);for(let A=0;A!==y;++A)b[A]=t[A];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,m,g){let _=p!==null?p.length:0,u=null;if(_!==0){if(u=l.value,g!==!0||u===null){let d=m+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(u===null||u.length<d)&&(u=new Float32Array(d));for(let y=0,b=m;y!==_;++y,b+=4)a.copy(p[y]).applyMatrix4(x,o),a.normal.toArray(u,b),u[b+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,u}}function C0(i){let e=new WeakMap;function t(a,o){return o===$i?a.mapping=hi:o===Kr&&(a.mapping=ui),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===$i||o===Kr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pr(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var es=4,Nc=[.125,.215,.35,.446,.526,.582],gi=20,Zo=new ci,Fc=new je,Jo=null,Ko=0,jo=0,Qo=!1,mi=(1+Math.sqrt(5))/2,Qi=1/mi,zc=[new V(-mi,Qi,0),new V(mi,Qi,0),new V(-Qi,0,mi),new V(Qi,0,mi),new V(0,mi,-Qi),new V(0,mi,Qi),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],R0=new V,ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=R0}=r;Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jo,Ko,jo),this._renderer.xr.enabled=Qo,e.scissorTest=!1,Na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hi||e.mapping===ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ft,minFilter:ft,generateMipmaps:!1,type:un,format:St,colorSpace:En,depthBuffer:!1},s=Oc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=I0(r,e,t)}return s}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,n,s,r){let l=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,m=p.toneMapping;p.getClearColor(Fc),p.toneMapping=In,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let _=new Ss({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),u=new bt(new Xi,_),d=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,d=!0):(_.color.copy(Fc),d=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;Na(s,b*A,y>2?A:0,A,A),p.setRenderTarget(s),d&&p.render(u,l),p.render(e,l)}u.geometry.dispose(),u.material.dispose(),p.toneMapping=m,p.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hi||e.mapping===ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Na(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Zo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zc[(s-r-1)%zc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new bt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gi-1),_=r/g,u=isFinite(r)?1+Math.floor(h*_):gi;u>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${gi}`);let d=[],x=0;for(let E=0;E<gi;++E){let I=E/_,S=Math.exp(-I*I/2);d.push(S),E===0?x+=S:E<u&&(x+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/x;f.envMap.value=e.texture,f.samples.value=u,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let b=this._sizeLods[s],A=3*b*(s>y-es?s-y+es:0),T=4*(this._cubeSize-b);Na(t,A,T,3*b,2*b),l.setRenderTarget(t),l.render(p,Zo)}};function P0(i){let e=[],t=[],n=[],s=i,r=i-es+1+Nc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-es?l=Nc[a-i+es-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,g=6,_=3,u=2,d=1,x=new Float32Array(_*g*m),y=new Float32Array(u*g*m),b=new Float32Array(d*g*m);for(let T=0;T<m;T++){let E=T%3*2/3-1,I=T>2?0:-1,S=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];x.set(S,_*g*T),y.set(f,u*g*T);let M=[T,T,T,T,T,T];b.set(M,d*g*T)}let A=new Wt;A.setAttribute("position",new Mt(x,_)),A.setAttribute("uv",new Mt(y,u)),A.setAttribute("faceIndex",new Mt(b,d)),e.push(A),s>es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Oc(i,e,t){let n=new Zt(i,e,t);return n.texture.mapping=Bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I0(i,e,t){let n=new Float32Array(gi),s=new V(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Bc(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function kc(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function L0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===$i||l===Kr,h=l===hi||l===ui;if(c||h){let p=e.get(o),f=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ns(i)),p=c?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new ns(i)),p=c?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function D0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U0(i,e,t,n){let s={},r=new WeakMap;function a(p){let f=p.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(p,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(p){let f=p.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function c(p){let f=[],m=p.index,g=p.attributes.position,_=0;if(m!==null){let x=m.array;_=m.version;for(let y=0,b=x.length;y<b;y+=3){let A=x[y+0],T=x[y+1],E=x[y+2];f.push(A,T,T,E,E,A)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,b=x.length/3-1;y<b;y+=3){let A=y+0,T=y+1,E=y+2;f.push(A,T,T,E,E,A)}}else return;let u=new(Wo(f)?Ts:ws)(f,1);u.version=_;let d=r.get(p);d&&e.remove(d),r.set(p,u)}function h(p){let f=r.get(p);if(f){let m=p.index;m!==null&&f.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function N0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function h(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let u=0;for(let d=0;d<g;d++)u+=m[d];t.update(u,n,1)}function p(f,m,g,_){if(g===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<f.length;d++)c(f[d]/a,m[d],_[d]);else{u.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=m[x]*_[x];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function F0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z0(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==p){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let b=o.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*A*4*p),E=new Hn(T,b,A,p);E.type=nn,E.needsUpdate=!0;let I=y*4;for(let M=0;M<p;M++){let P=u[M],N=d[M],k=x[M],X=b*A*4*M;for(let U=0;U<P.count;U++){let D=U*I;m===!0&&(s.fromBufferAttribute(P,U),T[X+D+0]=s.x,T[X+D+1]=s.y,T[X+D+2]=s.z,T[X+D+3]=0),g===!0&&(s.fromBufferAttribute(N,U),T[X+D+4]=s.x,T[X+D+5]=s.y,T[X+D+6]=s.z,T[X+D+7]=0),_===!0&&(s.fromBufferAttribute(k,U),T[X+D+8]=s.x,T[X+D+9]=s.y,T[X+D+10]=s.z,T[X+D+11]=k.itemSize===4?s.w:1)}}f={count:p,texture:E,size:new $e(b,A)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var rh=new Ht,Gc=new Rs(1,1),ah=new Hn,oh=new Rn,lh=new As,Vc=[],Hc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),qc=new Float32Array(4);function is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Hc[e];t===void 0&&(t=new Int32Array(e),Hc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;qc.set(n),i.uniformMatrix2fv(this.addr,!1,qc),Tt(t,n)}}function W0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),Tt(t,n)}}function X0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),Tt(t,n)}}function q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function J0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gc.compareFunction=Go,r=Gc):r=rh,t.setTexture2D(e||r,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||oh,s)}function n1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lh,s)}function i1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ah,s)}function s1(i){switch(i){case 5126:return B0;case 35664:return k0;case 35665:return G0;case 35666:return V0;case 35674:return H0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return $0;case 35669:case 35673:return Z0;case 5125:return J0;case 36294:return K0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(i,e){i.uniform1fv(this.addr,e)}function a1(i,e){let t=is(e,this.size,2);i.uniform2fv(this.addr,t)}function o1(i,e){let t=is(e,this.size,3);i.uniform3fv(this.addr,t)}function l1(i,e){let t=is(e,this.size,4);i.uniform4fv(this.addr,t)}function c1(i,e){let t=is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h1(i,e){let t=is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u1(i,e){let t=is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function d1(i,e){i.uniform1iv(this.addr,e)}function f1(i,e){i.uniform2iv(this.addr,e)}function p1(i,e){i.uniform3iv(this.addr,e)}function m1(i,e){i.uniform4iv(this.addr,e)}function g1(i,e){i.uniform1uiv(this.addr,e)}function _1(i,e){i.uniform2uiv(this.addr,e)}function x1(i,e){i.uniform3uiv(this.addr,e)}function v1(i,e){i.uniform4uiv(this.addr,e)}function y1(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||rh,r[a])}function M1(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||oh,r[a])}function b1(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||lh,r[a])}function S1(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ah,r[a])}function w1(i){switch(i){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return _1;case 36295:return x1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}var tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s1(t.type)}},nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w1(t.type)}},il=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},el=/(\w+)(\])?(\[|\.)?/g;function Yc(i,e){i.seq.push(e),i.map[e.id]=e}function T1(i,e,t){let n=i.name,s=n.length;for(el.lastIndex=0;;){let r=el.exec(n),a=el.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yc(t,c===void 0?new tl(o,i,e):new nl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new il(o),Yc(t,p)),t=p}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);T1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $c(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var E1=37297,A1=0;function C1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zc=new Ye;function R1(i){nt._getMatrix(Zc,nt.workingColorSpace,i);let e=`mat3( ${Zc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case vs:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+C1(i.getShaderSource(e),o)}else return r}function P1(i,e){let t=R1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I1(i,e){let t;switch(e){case pc:t="Linear";break;case mc:t="Reinhard";break;case gc:t="Cineon";break;case _c:t="ACESFilmic";break;case Jr:t="AgX";break;case vc:t="Neutral";break;case xc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fa=new V;function L1(){nt.getLuminanceCoefficients(Fa);let i=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function U1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ys(i){return i!==""}function Kc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(i){return i.replace(F1,O1)}var z1=new Map;function O1(i,e){let t=Ze[e];if(t===void 0){let n=z1.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sl(t)}var B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(B1,k1)}function k1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function G1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ao?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mn&&(e="SHADOWMAP_TYPE_VSM"),e}function V1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hi:case ui:e="ENVMAP_TYPE_CUBE";break;case Bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ui&&(e="ENVMAP_MODE_REFRACTION"),e}function W1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Io:e="ENVMAP_BLENDING_MULTIPLY";break;case dc:e="ENVMAP_BLENDING_MIX";break;case fc:e="ENVMAP_BLENDING_ADD";break}return e}function X1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function q1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=G1(t),c=V1(t),h=H1(t),p=W1(t),f=X1(t),m=D1(t),g=U1(r),_=s.createProgram(),u,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ys).join(`
`),u.length>0&&(u+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ys).join(`
`),d.length>0&&(d+=`
`)):(u=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),d=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Ze.tonemapping_pars_fragment:"",t.toneMapping!==In?I1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,P1("linearToOutputTexel",t.outputColorSpace),L1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),a=sl(a),a=Kc(a,t),a=jc(a,t),o=sl(o),o=Kc(o,t),o=jc(o,t),a=Qc(a),o=Qc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,d=["#define varying in",t.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=x+u+a,b=x+d+o,A=$c(s,s.VERTEX_SHADER,y),T=$c(s,s.FRAGMENT_SHADER,b);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(A)||"",X=s.getShaderInfoLog(T)||"",U=N.trim(),D=k.trim(),L=X.trim(),O=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{let $=Jc(s,A,"vertex"),se=Jc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+$+`
`+se)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||L==="")&&(q=!1);q&&(P.diagnostics={runnable:O,programLog:U,vertexShader:{log:D,prefix:u},fragmentShader:{log:L,prefix:d}})}s.deleteShader(A),s.deleteShader(T),I=new ts(s,_),S=N1(s,_)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,E1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}var Y1=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new al(e),t.set(e,n)),n}},al=class{constructor(e){this.id=Y1++,this.code=e,this.usedTimes=0}};function $1(i,e,t,n,s,r,a){let o=new Hi,l=new rl,c=new Set,h=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function u(S,M,P,N,k){let X=N.fog,U=k.geometry,D=S.isMeshStandardMaterial?N.environment:null,L=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),O=L&&L.mapping===Bs?L.image.height:null,q=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=$!==void 0?$.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let Ge,qe,Je,Q;if(q){let tt=gn[q];Ge=tt.vertexShader,qe=tt.fragmentShader}else Ge=S.vertexShader,qe=S.fragmentShader,l.update(S),Je=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);let ie=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,pe=k.isBatchedMesh===!0,ee=!!S.map,Se=!!S.matcap,R=!!L,Ce=!!S.aoMap,xe=!!S.lightMap,be=!!S.bumpMap,ue=!!S.normalMap,_e=!!S.displacementMap,te=!!S.emissiveMap,ae=!!S.metalnessMap,Pe=!!S.roughnessMap,Ne=S.anisotropy>0,C=S.clearcoat>0,v=S.dispersion>0,G=S.iridescence>0,Z=S.sheen>0,J=S.transmission>0,Y=Ne&&!!S.anisotropyMap,Le=C&&!!S.clearcoatMap,de=C&&!!S.clearcoatNormalMap,Te=C&&!!S.clearcoatRoughnessMap,ze=G&&!!S.iridescenceMap,le=G&&!!S.iridescenceThicknessMap,ye=Z&&!!S.sheenColorMap,Be=Z&&!!S.sheenRoughnessMap,Fe=!!S.specularMap,ve=!!S.specularColorMap,He=!!S.specularIntensityMap,z=J&&!!S.transmissionMap,ce=J&&!!S.thicknessMap,me=!!S.gradientMap,Ie=!!S.alphaMap,oe=S.alphaTest>0,ne=!!S.alphaHash,De=!!S.extensions,Xe=In;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let rt={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:qe,defines:S.defines,customVertexShaderID:Je,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:pe,batchingColor:pe&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:En,alphaToCoverage:!!S.alphaToCoverage,map:ee,matcap:Se,envMap:R,envMapMode:R&&L.mapping,envMapCubeUVHeight:O,aoMap:Ce,lightMap:xe,bumpMap:be,normalMap:ue,displacementMap:f&&_e,emissiveMap:te,normalMapObjectSpace:ue&&S.normalMapType===bc,normalMapTangentSpace:ue&&S.normalMapType===ko,metalnessMap:ae,roughnessMap:Pe,anisotropy:Ne,anisotropyMap:Y,clearcoat:C,clearcoatMap:Le,clearcoatNormalMap:de,clearcoatRoughnessMap:Te,dispersion:v,iridescence:G,iridescenceMap:ze,iridescenceThicknessMap:le,sheen:Z,sheenColorMap:ye,sheenRoughnessMap:Be,specularMap:Fe,specularColorMap:ve,specularIntensityMap:He,transmission:J,transmissionMap:z,thicknessMap:ce,gradientMap:me,opaque:S.transparent===!1&&S.blending===ii&&S.alphaToCoverage===!1,alphaMap:Ie,alphaTest:oe,alphaHash:ne,combine:S.combine,mapUv:ee&&_(S.map.channel),aoMapUv:Ce&&_(S.aoMap.channel),lightMapUv:xe&&_(S.lightMap.channel),bumpMapUv:be&&_(S.bumpMap.channel),normalMapUv:ue&&_(S.normalMap.channel),displacementMapUv:_e&&_(S.displacementMap.channel),emissiveMapUv:te&&_(S.emissiveMap.channel),metalnessMapUv:ae&&_(S.metalnessMap.channel),roughnessMapUv:Pe&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:Le&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(S.sheenRoughnessMap.channel),specularMapUv:Fe&&_(S.specularMap.channel),specularColorMapUv:ve&&_(S.specularColorMap.channel),specularIntensityMapUv:He&&_(S.specularIntensityMap.channel),transmissionMapUv:z&&_(S.transmissionMap.channel),thicknessMapUv:ce&&_(S.thicknessMap.channel),alphaMapUv:Ie&&_(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ue||Ne),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(ee||Ie),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ae,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ee&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:te&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===kt,flipSided:S.side===Rt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let M=g[S.type],P;if(M){let N=gn[M];P=Dc.clone(N.uniforms)}else P=S.uniforms;return P}function A(S,M){let P;for(let N=0,k=h.length;N<k;N++){let X=h[N];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new q1(i,M,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function I(){l.dispose()}return{getParameters:u,getProgramCacheKey:d,getUniforms:b,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:I}}function Z1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function J1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,f,m,g,_,u){let d=i[e];return d===void 0?(d={id:p.id,object:p,geometry:f,material:m,groupOrder:g,renderOrder:p.renderOrder,z:_,group:u},i[e]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=p.renderOrder,d.z=_,d.group=u),e++,d}function o(p,f,m,g,_,u){let d=a(p,f,m,g,_,u);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(p,f,m,g,_,u){let d=a(p,f,m,g,_,u);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(p,f){t.length>1&&t.sort(p||J1),n.length>1&&n.sort(f||th),s.length>1&&s.sort(f||th)}function h(){for(let p=e,f=i.length;p<f;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function K1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nh,i.set(n,[a])):s>=r.length?(a=new nh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function j1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new je};break;case"SpotLight":t={position:new V,direction:new V,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ep=0;function tp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function np(i){let e=new j1,t=Q1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new lt,a=new lt;function o(c){let h=0,p=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,u=0,d=0,x=0,y=0,b=0,A=0,T=0,E=0;c.sort(tp);for(let S=0,M=c.length;S<M;S++){let P=c[S],N=P.color,k=P.intensity,X=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*k,p+=N.g*k,f+=N.b*k;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],k);E++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,O=t.get(P);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=P.shadow.matrix,x++}n.directional[m]=D,m++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(N).multiplyScalar(k),D.distance=X,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[_]=D;let L=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,L.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=L.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=U,b++}_++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(N).multiplyScalar(k),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[u]=D,u++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let L=P.shadow,O=t.get(P);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,O.shadowCameraNear=L.camera.near,O.shadowCameraFar=L.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=D,g++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(k),D.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[d]=D,d++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==u||I.hemiLength!==d||I.numDirectionalShadows!==x||I.numPointShadows!==y||I.numSpotShadows!==b||I.numSpotMaps!==A||I.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=u,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=u,I.hemiLength=d,I.numDirectionalShadows=x,I.numPointShadows=y,I.numSpotShadows=b,I.numSpotMaps=A,I.numLightProbes=E,n.version=ep++)}function l(c,h){let p=0,f=0,m=0,g=0,_=0,u=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let y=c[d];if(y.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),p++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),m++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(u),a.identity(),r.copy(y.matrixWorld),r.premultiply(u),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(u),f++}else if(y.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(u),_++}}}return{setup:o,setupView:l,state:n}}function ih(i){let e=new np(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ip(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ih(i),e.set(s,[o])):r>=a.length?(o=new ih(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rp=`uniform sampler2D shadow_pass;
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
}`;function ap(i,e,t){let n=new Xn,s=new $e,r=new $e,a=new pt,o=new Yi({depthPacking:Da}),l=new Ir,c={},h=t.maxTextureSize,p={[Tn]:Rt,[Rt]:Tn,[kt]:kt},f=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:sp,fragmentShader:rp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new bt(g,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let d=this.type;this.render=function(T,E,I){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Pn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=d!==mn&&this.type===mn,X=d===mn&&this.type!==mn;for(let U=0,D=T.length;U<D;U++){let L=T[U],O=L.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();if(s.multiply(q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,O.mapSize.y=r.y)),O.map===null||k===!0||X===!0){let se=this.type!==mn?{minFilter:Vt,magFilter:Vt}:{};O.map!==null&&O.map.dispose(),O.map=new Zt(s.x,s.y,se),O.map.texture.name=L.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let $=O.getViewportCount();for(let se=0;se<$;se++){let ge=O.getViewport(se);a.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),N.viewport(a),O.updateMatrices(L,se),n=O.getFrustum(),b(E,I,O.camera,L,this.type)}O.isPointLightShadow!==!0&&this.type===mn&&x(O,I),O.needsUpdate=!1}d=this.type,u.needsUpdate=!1,i.setRenderTarget(S,M,P)};function x(T,E){let I=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zt(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,I,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,I,m,_,null)}function y(T,E,I,S){let M=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=M.uuid,k=E.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let U=X[k];U===void 0&&(U=M.clone(),X[k]=U,E.addEventListener("dispose",A)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,S===mn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:p[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=I}return M}function b(T,E,I,S,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===mn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let k=e.update(T),X=T.material;if(Array.isArray(X)){let U=k.groups;for(let D=0,L=U.length;D<L;D++){let O=U[D],q=X[O.materialIndex];if(q&&q.visible){let $=y(T,q,S,M);T.onBeforeShadow(i,T,E,I,k,$,O),i.renderBufferDirect(I,null,k,$,T,O),T.onAfterShadow(i,T,E,I,k,$,O)}}}else if(X.visible){let U=y(T,X,S,M);T.onBeforeShadow(i,T,E,I,k,U,null),i.renderBufferDirect(I,null,k,U,T,null),T.onAfterShadow(i,T,E,I,k,U,null)}}let N=T.children;for(let k=0,X=N.length;k<X;k++)b(N[k],E,I,S,M)}function A(T){T.target.removeEventListener("dispose",A);for(let I in c){let S=c[I],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var op={[Hr]:Wr,[Xr]:$r,[qr]:Zr,[si]:Yr,[Wr]:Hr,[$r]:Xr,[Zr]:qr,[Yr]:si};function lp(i,e){function t(){let z=!1,ce=new pt,me=null,Ie=new pt(0,0,0,0);return{setMask:function(oe){me!==oe&&!z&&(i.colorMask(oe,oe,oe,oe),me=oe)},setLocked:function(oe){z=oe},setClear:function(oe,ne,De,Xe,rt){rt===!0&&(oe*=Xe,ne*=Xe,De*=Xe),ce.set(oe,ne,De,Xe),Ie.equals(ce)===!1&&(i.clearColor(oe,ne,De,Xe),Ie.copy(ce))},reset:function(){z=!1,me=null,Ie.set(-1,0,0,0)}}}function n(){let z=!1,ce=!1,me=null,Ie=null,oe=null;return{setReversed:function(ne){if(ce!==ne){let De=e.get("EXT_clip_control");ne?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ce=ne;let Xe=oe;oe=null,this.setClear(Xe)}},getReversed:function(){return ce},setTest:function(ne){ne?ie(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ne){me!==ne&&!z&&(i.depthMask(ne),me=ne)},setFunc:function(ne){if(ce&&(ne=op[ne]),Ie!==ne){switch(ne){case Hr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case Xr:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case qr:i.depthFunc(i.EQUAL);break;case Yr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ne}},setLocked:function(ne){z=ne},setClear:function(ne){oe!==ne&&(ce&&(ne=1-ne),i.clearDepth(ne),oe=ne)},reset:function(){z=!1,me=null,Ie=null,oe=null,ce=!1}}}function s(){let z=!1,ce=null,me=null,Ie=null,oe=null,ne=null,De=null,Xe=null,rt=null;return{setTest:function(tt){z||(tt?ie(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(tt){ce!==tt&&!z&&(i.stencilMask(tt),ce=tt)},setFunc:function(tt,sn,Kt){(me!==tt||Ie!==sn||oe!==Kt)&&(i.stencilFunc(tt,sn,Kt),me=tt,Ie=sn,oe=Kt)},setOp:function(tt,sn,Kt){(ne!==tt||De!==sn||Xe!==Kt)&&(i.stencilOp(tt,sn,Kt),ne=tt,De=sn,Xe=Kt)},setLocked:function(tt){z=tt},setClear:function(tt){rt!==tt&&(i.clearStencil(tt),rt=tt)},reset:function(){z=!1,ce=null,me=null,Ie=null,oe=null,ne=null,De=null,Xe=null,rt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},p={},f=new WeakMap,m=[],g=null,_=!1,u=null,d=null,x=null,y=null,b=null,A=null,T=null,E=new je(0,0,0),I=0,S=!1,M=null,P=null,N=null,k=null,X=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,L=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=L>=1):O.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=L>=2);let q=null,$={},se=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Ge=new pt().fromArray(se),qe=new pt().fromArray(ge);function Je(z,ce,me,Ie){let oe=new Uint8Array(4),ne=i.createTexture();i.bindTexture(z,ne),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<me;De++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ce+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ne}let Q={};Q[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(si),be(!1),ue(Eo),ie(i.CULL_FACE),Ce(Pn);function ie(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ae(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ue(z,ce){return p[z]!==ce?(i.bindFramebuffer(z,ce),p[z]=ce,z===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ce),z===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function pe(z,ce){let me=m,Ie=!1;if(z){me=f.get(ce),me===void 0&&(me=[],f.set(ce,me));let oe=z.textures;if(me.length!==oe.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,De=oe.length;ne<De;ne++)me[ne]=i.COLOR_ATTACHMENT0+ne;me.length=oe.length,Ie=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(me)}function ee(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Se={[Vn]:i.FUNC_ADD,[Zl]:i.FUNC_SUBTRACT,[Jl]:i.FUNC_REVERSE_SUBTRACT};Se[Kl]=i.MIN,Se[jl]=i.MAX;let R={[Ql]:i.ZERO,[ec]:i.ONE,[tc]:i.SRC_COLOR,[Sr]:i.SRC_ALPHA,[oc]:i.SRC_ALPHA_SATURATE,[rc]:i.DST_COLOR,[ic]:i.DST_ALPHA,[nc]:i.ONE_MINUS_SRC_COLOR,[wr]:i.ONE_MINUS_SRC_ALPHA,[ac]:i.ONE_MINUS_DST_COLOR,[sc]:i.ONE_MINUS_DST_ALPHA,[lc]:i.CONSTANT_COLOR,[cc]:i.ONE_MINUS_CONSTANT_COLOR,[hc]:i.CONSTANT_ALPHA,[uc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ce(z,ce,me,Ie,oe,ne,De,Xe,rt,tt){if(z===Pn){_===!0&&(Ae(i.BLEND),_=!1);return}if(_===!1&&(ie(i.BLEND),_=!0),z!==$l){if(z!==u||tt!==S){if((d!==Vn||b!==Vn)&&(i.blendEquation(i.FUNC_ADD),d=Vn,b=Vn),tt)switch(z){case ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFunc(i.ONE,i.ONE);break;case Ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Po:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ro:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Po:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,y=null,A=null,T=null,E.set(0,0,0),I=0,u=z,S=tt}return}oe=oe||ce,ne=ne||me,De=De||Ie,(ce!==d||oe!==b)&&(i.blendEquationSeparate(Se[ce],Se[oe]),d=ce,b=oe),(me!==x||Ie!==y||ne!==A||De!==T)&&(i.blendFuncSeparate(R[me],R[Ie],R[ne],R[De]),x=me,y=Ie,A=ne,T=De),(Xe.equals(E)===!1||rt!==I)&&(i.blendColor(Xe.r,Xe.g,Xe.b,rt),E.copy(Xe),I=rt),u=z,S=!1}function xe(z,ce){z.side===kt?Ae(i.CULL_FACE):ie(i.CULL_FACE);let me=z.side===Rt;ce&&(me=!me),be(me),z.blending===ii&&z.transparent===!1?Ce(Pn):Ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ie=z.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function ue(z){z!==ql?(ie(i.CULL_FACE),z!==P&&(z===Eo?i.cullFace(i.BACK):z===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),P=z}function _e(z){z!==N&&(D&&i.lineWidth(z),N=z)}function te(z,ce,me){z?(ie(i.POLYGON_OFFSET_FILL),(k!==ce||X!==me)&&(i.polygonOffset(ce,me),k=ce,X=me)):Ae(i.POLYGON_OFFSET_FILL)}function ae(z){z?ie(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Pe(z){z===void 0&&(z=i.TEXTURE0+U-1),q!==z&&(i.activeTexture(z),q=z)}function Ne(z,ce,me){me===void 0&&(q===null?me=i.TEXTURE0+U-1:me=q);let Ie=$[me];Ie===void 0&&(Ie={type:void 0,texture:void 0},$[me]=Ie),(Ie.type!==z||Ie.texture!==ce)&&(q!==me&&(i.activeTexture(me),q=me),i.bindTexture(z,ce||Q[z]),Ie.type=z,Ie.texture=ce)}function C(){let z=$[q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(z){Ge.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ge.copy(z))}function Be(z){qe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),qe.copy(z))}function Fe(z,ce){let me=c.get(ce);me===void 0&&(me=new WeakMap,c.set(ce,me));let Ie=me.get(z);Ie===void 0&&(Ie=i.getUniformBlockIndex(ce,z.name),me.set(z,Ie))}function ve(z,ce){let Ie=c.get(ce).get(z);l.get(ce)!==Ie&&(i.uniformBlockBinding(ce,Ie,z.__bindingPointIndex),l.set(ce,Ie))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,$={},p={},f=new WeakMap,m=[],g=null,_=!1,u=null,d=null,x=null,y=null,b=null,A=null,T=null,E=new je(0,0,0),I=0,S=!1,M=null,P=null,N=null,k=null,X=null,Ge.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ae,bindFramebuffer:Ue,drawBuffers:pe,useProgram:ee,setBlending:Ce,setMaterial:xe,setFlipSided:be,setCullFace:ue,setLineWidth:_e,setPolygonOffset:te,setScissorTest:ae,activeTexture:Pe,bindTexture:Ne,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:G,texImage2D:ze,texImage3D:le,updateUBOMapping:Fe,uniformBlockBinding:ve,texStorage2D:de,texStorage3D:Te,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Le,scissor:ye,viewport:Be,reset:He}}function cp(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,p,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,v){return m?new OffscreenCanvas(C,v):Ms("canvas")}function _(C,v,G){let Z=1,J=Ne(C);if((J.width>G||J.height>G)&&(Z=G/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(Z*J.width),Le=Math.floor(Z*J.height);p===void 0&&(p=g(Y,Le));let de=v?g(Y,Le):p;return de.width=Y,de.height=Le,de.getContext("2d").drawImage(C,0,0,Y,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Le+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function u(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,v,G,Z,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=v;if(v===i.RED&&(G===i.FLOAT&&(Y=i.R32F),G===i.HALF_FLOAT&&(Y=i.R16F),G===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.R8UI),G===i.UNSIGNED_SHORT&&(Y=i.R16UI),G===i.UNSIGNED_INT&&(Y=i.R32UI),G===i.BYTE&&(Y=i.R8I),G===i.SHORT&&(Y=i.R16I),G===i.INT&&(Y=i.R32I)),v===i.RG&&(G===i.FLOAT&&(Y=i.RG32F),G===i.HALF_FLOAT&&(Y=i.RG16F),G===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RG8UI),G===i.UNSIGNED_SHORT&&(Y=i.RG16UI),G===i.UNSIGNED_INT&&(Y=i.RG32UI),G===i.BYTE&&(Y=i.RG8I),G===i.SHORT&&(Y=i.RG16I),G===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),G===i.UNSIGNED_INT&&(Y=i.RGB32UI),G===i.BYTE&&(Y=i.RGB8I),G===i.SHORT&&(Y=i.RGB16I),G===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),G===i.UNSIGNED_INT&&(Y=i.RGBA32UI),G===i.BYTE&&(Y=i.RGBA8I),G===i.SHORT&&(Y=i.RGBA16I),G===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let Le=J?vs:nt.getTransfer(Z);G===i.FLOAT&&(Y=i.RGBA32F),G===i.HALF_FLOAT&&(Y=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Y=Le===st?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,v){let G;return C?v===null||v===$n||v===Ji?G=i.DEPTH24_STENCIL8:v===nn?G=i.DEPTH32F_STENCIL8:v===Zi&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$n||v===Ji?G=i.DEPTH_COMPONENT24:v===nn?G=i.DEPTH_COMPONENT32F:v===Zi&&(G=i.DEPTH_COMPONENT16),G}function A(C,v){return u(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vt&&C.minFilter!==ft?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function T(C){let v=C.target;v.removeEventListener("dispose",T),I(v),v.isVideoTexture&&h.delete(v)}function E(C){let v=C.target;v.removeEventListener("dispose",E),M(v)}function I(C){let v=n.get(C);if(v.__webglInit===void 0)return;let G=C.source,Z=f.get(G);if(Z){let J=Z[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(C),Object.keys(Z).length===0&&f.delete(G)}n.remove(C)}function S(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let G=C.source,Z=f.get(G);delete Z[v.__cacheKey],a.memory.textures--}function M(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let J=0;J<v.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(v.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=C.textures;for(let Z=0,J=G.length;Z<J;Z++){let Y=n.get(G[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(G[Z])}n.remove(C)}let P=0;function N(){P=0}function k(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function X(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function U(C,v){let G=n.get(C);if(C.isVideoTexture&&ae(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,C,v);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function D(C,v){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Q(G,C,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function L(C,v){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Q(G,C,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function O(C,v){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ie(G,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let q={[ri]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Tr]:i.MIRRORED_REPEAT},$={[Vt]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},se={[Sc]:i.NEVER,[Rc]:i.ALWAYS,[wc]:i.LESS,[Go]:i.LEQUAL,[Tc]:i.EQUAL,[Cc]:i.GEQUAL,[Ec]:i.GREATER,[Ac]:i.NOTEQUAL};function ge(C,v){if(v.type===nn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ft||v.magFilter===jr||v.magFilter===ks||v.magFilter===hn||v.minFilter===ft||v.minFilter===jr||v.minFilter===ks||v.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,q[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,q[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,q[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vt||v.minFilter!==ks&&v.minFilter!==hn||v.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ge(C,v){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",T));let Z=v.source,J=f.get(Z);J===void 0&&(J={},f.set(Z,J));let Y=X(v);if(Y!==C.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),J[Y].usedTimes++;let Le=J[C.__cacheKey];Le!==void 0&&(J[C.__cacheKey].usedTimes--,Le.usedTimes===0&&S(v)),C.__cacheKey=Y,C.__webglTexture=J[Y].texture}return G}function qe(C,v,G){return Math.floor(Math.floor(C/G)/v)}function Je(C,v,G,Z){let Y=C.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,Z,v.data);else{Y.sort((le,ye)=>le.start-ye.start);let Le=0;for(let le=1;le<Y.length;le++){let ye=Y[Le],Be=Y[le],Fe=ye.start+ye.count,ve=qe(Be.start,v.width,4),He=qe(ye.start,v.width,4);Be.start<=Fe+1&&ve===He&&qe(Be.start+Be.count-1,v.width,4)===ve?ye.count=Math.max(ye.count,Be.start+Be.count-ye.start):(++Le,Y[Le]=Be)}Y.length=Le+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let le=0,ye=Y.length;le<ye;le++){let Be=Y[le],Fe=Math.floor(Be.start/4),ve=Math.ceil(Be.count/4),He=Fe%v.width,z=Math.floor(Fe/v.width),ce=ve,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,He,z,ce,me,G,Z,v.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function Q(C,v,G){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let J=Ge(C,v),Y=v.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+G);let Le=n.get(Y);if(Y.version!==Le.__version||J===!0){t.activeTexture(i.TEXTURE0+G);let de=nt.getPrimaries(nt.workingColorSpace),Te=v.colorSpace===Ln?null:nt.getPrimaries(v.colorSpace),ze=v.colorSpace===Ln||de===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let le=_(v.image,!1,s.maxTextureSize);le=Pe(v,le);let ye=r.convert(v.format,v.colorSpace),Be=r.convert(v.type),Fe=y(v.internalFormat,ye,Be,v.colorSpace,v.isVideoTexture);ge(Z,v);let ve,He=v.mipmaps,z=v.isVideoTexture!==!0,ce=Le.__version===void 0||J===!0,me=Y.dataReady,Ie=A(v,le);if(v.isDepthTexture)Fe=b(v.format===Ki,v.type),ce&&(z?t.texStorage2D(i.TEXTURE_2D,1,Fe,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Fe,le.width,le.height,0,ye,Be,null));else if(v.isDataTexture)if(He.length>0){z&&ce&&t.texStorage2D(i.TEXTURE_2D,Ie,Fe,He[0].width,He[0].height);for(let oe=0,ne=He.length;oe<ne;oe++)ve=He[oe],z?me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ve.width,ve.height,ye,Be,ve.data):t.texImage2D(i.TEXTURE_2D,oe,Fe,ve.width,ve.height,0,ye,Be,ve.data);v.generateMipmaps=!1}else z?(ce&&t.texStorage2D(i.TEXTURE_2D,Ie,Fe,le.width,le.height),me&&Je(v,le,ye,Be)):t.texImage2D(i.TEXTURE_2D,0,Fe,le.width,le.height,0,ye,Be,le.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){z&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Fe,He[0].width,He[0].height,le.depth);for(let oe=0,ne=He.length;oe<ne;oe++)if(ve=He[oe],v.format!==St)if(ye!==null)if(z){if(me)if(v.layerUpdates.size>0){let De=$o(ve.width,ve.height,v.format,v.type);for(let Xe of v.layerUpdates){let rt=ve.data.subarray(Xe*De/ve.data.BYTES_PER_ELEMENT,(Xe+1)*De/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Xe,ve.width,ve.height,1,ye,rt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,le.depth,ye,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Fe,ve.width,ve.height,le.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,le.depth,ye,Be,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Fe,ve.width,ve.height,le.depth,0,ye,Be,ve.data)}else{z&&ce&&t.texStorage2D(i.TEXTURE_2D,Ie,Fe,He[0].width,He[0].height);for(let oe=0,ne=He.length;oe<ne;oe++)ve=He[oe],v.format!==St?ye!==null?z?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Fe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ve.width,ve.height,ye,Be,ve.data):t.texImage2D(i.TEXTURE_2D,oe,Fe,ve.width,ve.height,0,ye,Be,ve.data)}else if(v.isDataArrayTexture)if(z){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Fe,le.width,le.height,le.depth),me)if(v.layerUpdates.size>0){let oe=$o(le.width,le.height,v.format,v.type);for(let ne of v.layerUpdates){let De=le.data.subarray(ne*oe/le.data.BYTES_PER_ELEMENT,(ne+1)*oe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,ye,Be,De)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ye,Be,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,le.width,le.height,le.depth,0,ye,Be,le.data);else if(v.isData3DTexture)z?(ce&&t.texStorage3D(i.TEXTURE_3D,Ie,Fe,le.width,le.height,le.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ye,Be,le.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,le.width,le.height,le.depth,0,ye,Be,le.data);else if(v.isFramebufferTexture){if(ce)if(z)t.texStorage2D(i.TEXTURE_2D,Ie,Fe,le.width,le.height);else{let oe=le.width,ne=le.height;for(let De=0;De<Ie;De++)t.texImage2D(i.TEXTURE_2D,De,Fe,oe,ne,0,ye,Be,null),oe>>=1,ne>>=1}}else if(He.length>0){if(z&&ce){let oe=Ne(He[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Fe,oe.width,oe.height)}for(let oe=0,ne=He.length;oe<ne;oe++)ve=He[oe],z?me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye,Be,ve):t.texImage2D(i.TEXTURE_2D,oe,Fe,ye,Be,ve);v.generateMipmaps=!1}else if(z){if(ce){let oe=Ne(le);t.texStorage2D(i.TEXTURE_2D,Ie,Fe,oe.width,oe.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Be,le)}else t.texImage2D(i.TEXTURE_2D,0,Fe,ye,Be,le);u(v)&&d(Z),Le.__version=Y.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ie(C,v,G){if(v.image.length!==6)return;let Z=Ge(C,v),J=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let Y=n.get(J);if(J.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+G);let Le=nt.getPrimaries(nt.workingColorSpace),de=v.colorSpace===Ln?null:nt.getPrimaries(v.colorSpace),Te=v.colorSpace===Ln||Le===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ze=v.isCompressedTexture||v.image[0].isCompressedTexture,le=v.image[0]&&v.image[0].isDataTexture,ye=[];for(let ne=0;ne<6;ne++)!ze&&!le?ye[ne]=_(v.image[ne],!0,s.maxCubemapSize):ye[ne]=le?v.image[ne].image:v.image[ne],ye[ne]=Pe(v,ye[ne]);let Be=ye[0],Fe=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),He=y(v.internalFormat,Fe,ve,v.colorSpace),z=v.isVideoTexture!==!0,ce=Y.__version===void 0||Z===!0,me=J.dataReady,Ie=A(v,Be);ge(i.TEXTURE_CUBE_MAP,v);let oe;if(ze){z&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,He,Be.width,Be.height);for(let ne=0;ne<6;ne++){oe=ye[ne].mipmaps;for(let De=0;De<oe.length;De++){let Xe=oe[De];v.format!==St?Fe!==null?z?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,Xe.width,Xe.height,Fe,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,He,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,Xe.width,Xe.height,Fe,ve,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,He,Xe.width,Xe.height,0,Fe,ve,Xe.data)}}}else{if(oe=v.mipmaps,z&&ce){oe.length>0&&Ie++;let ne=Ne(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,He,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){z?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ye[ne].width,ye[ne].height,Fe,ve,ye[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,He,ye[ne].width,ye[ne].height,0,Fe,ve,ye[ne].data);for(let De=0;De<oe.length;De++){let rt=oe[De].image[ne].image;z?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,rt.width,rt.height,Fe,ve,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,He,rt.width,rt.height,0,Fe,ve,rt.data)}}else{z?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Fe,ve,ye[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,He,Fe,ve,ye[ne]);for(let De=0;De<oe.length;De++){let Xe=oe[De];z?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,Fe,ve,Xe.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,He,Fe,ve,Xe.image[ne])}}}u(v)&&d(i.TEXTURE_CUBE_MAP),Y.__version=J.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ae(C,v,G,Z,J,Y){let Le=r.convert(G.format,G.colorSpace),de=r.convert(G.type),Te=y(G.internalFormat,Le,de,G.colorSpace),ze=n.get(v),le=n.get(G);if(le.__renderTarget=v,!ze.__hasExternalTextures){let ye=Math.max(1,v.width>>Y),Be=Math.max(1,v.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,Te,ye,Be,v.depth,0,Le,de,null):t.texImage2D(J,Y,Te,ye,Be,0,Le,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),te(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,le.__webglTexture,0,_e(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,le.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(C,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let Z=v.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=b(v.stencilBuffer,J),Le=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=_e(v);te(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Y,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{let Z=v.textures;for(let J=0;J<Z.length;J++){let Y=Z[J],Le=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),Te=y(Y.internalFormat,Le,de,Y.colorSpace),ze=_e(v);G&&te(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Te,v.width,v.height):te(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Te,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Te,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),U(v.depthTexture,0);let J=Z.__webglTexture,Y=_e(v);if(v.depthTexture.format===Oi)te(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(v.depthTexture.format===Ki)te(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ee(C){let v=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Z}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?pe(v.__webglFramebuffer[0],C):pe(v.__webglFramebuffer,C)}else if(G){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ue(v.__webglDepthbuffer[Z],C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ue(v.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,v,G){let Z=n.get(C);v!==void 0&&Ae(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ee(C)}function R(C){let v=C.texture,G=n.get(C),Z=n.get(v);C.addEventListener("dispose",E);let J=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Le=J.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[de]=[];for(let Te=0;Te<v.mipmaps.length;Te++)G.__webglFramebuffer[de][Te]=i.createFramebuffer()}else G.__webglFramebuffer[de]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)G.__webglFramebuffer[de]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Le)for(let de=0,Te=J.length;de<Te;de++){let ze=n.get(J[de]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&te(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let de=0;de<J.length;de++){let Te=J[de];G.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[de]);let ze=r.convert(Te.format,Te.colorSpace),le=r.convert(Te.type),ye=y(Te.internalFormat,ze,le,Te.colorSpace,C.isXRRenderTarget===!0),Be=_e(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,ye,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,G.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ge(i.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0)for(let Te=0;Te<v.mipmaps.length;Te++)Ae(G.__webglFramebuffer[de][Te],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Te);else Ae(G.__webglFramebuffer[de],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);u(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let de=0,Te=J.length;de<Te;de++){let ze=J[de],le=n.get(ze),ye=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,le.__webglTexture),ge(ye,ze),Ae(G.__webglFramebuffer,C,ze,i.COLOR_ATTACHMENT0+de,ye,0),u(ze)&&d(ye)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),ge(de,v),v.mipmaps&&v.mipmaps.length>0)for(let Te=0;Te<v.mipmaps.length;Te++)Ae(G.__webglFramebuffer[Te],C,v,i.COLOR_ATTACHMENT0,de,Te);else Ae(G.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,de,0);u(v)&&d(de),t.unbindTexture()}C.depthBuffer&&ee(C)}function Ce(C){let v=C.textures;for(let G=0,Z=v.length;G<Z;G++){let J=v[G];if(u(J)){let Y=x(C),Le=n.get(J).__webglTexture;t.bindTexture(Y,Le),d(Y),t.unbindTexture()}}}let xe=[],be=[];function ue(C){if(C.samples>0){if(te(C)===!1){let v=C.textures,G=C.width,Z=C.height,J=i.COLOR_BUFFER_BIT,Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),de=v.length>1;if(de)for(let ze=0;ze<v.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Te=C.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ze=0;ze<v.length;ze++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[ze]);let le=n.get(v[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,J,i.NEAREST),l===!0&&(xe.length=0,be.length=0,xe.push(i.COLOR_ATTACHMENT0+ze),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xe.push(Y),be.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ze=0;ze<v.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Le.__webglColorRenderbuffer[ze]);let le=n.get(v[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function _e(C){return Math.min(s.maxSamples,C.samples)}function te(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ae(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function Pe(C,v){let G=C.colorSpace,Z=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==En&&G!==Ln&&(nt.getTransfer(G)===st?(Z!==St||J!==Nt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=D,this.setTexture3D=L,this.setTextureCube=O,this.rebindTextures=Se,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=te}function hp(i,e){function t(n,s=Ln){let r,a=nt.getTransfer(s);if(n===Nt)return i.UNSIGNED_BYTE;if(n===ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===No)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Do)return i.BYTE;if(n===Uo)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===zo)return i.ALPHA;if(n===Oo)return i.RGB;if(n===St)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Gs)return i.RED;if(n===na)return i.RED_INTEGER;if(n===Bo)return i.RG;if(n===ia)return i.RG_INTEGER;if(n===sa)return i.RGBA_INTEGER;if(n===Vs||n===Hs||n===Ws||n===Xs)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===aa||n===oa||n===la)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===ba||n===Sa||n===wa||n===Ta)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Aa||n===Ca)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ra||n===Pa||n===Ia||n===La)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var up=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dp=`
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

}`,ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ps(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:up,fragmentShader:dp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ll=class extends An{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,m=null,g=null,_=typeof XRWebGLBinding<"u",u=new ol,d={},x=t.getContextAttributes(),y=null,b=null,A=[],T=[],E=new $e,I=null,S=new Lt;S.viewport=new pt;let M=new Lt;M.viewport=new pt;let P=[S,M],N=new Gr,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ie=A[Q];return ie===void 0&&(ie=new qi,A[Q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Q){let ie=A[Q];return ie===void 0&&(ie=new qi,A[Q]=ie),ie.getGripSpace()},this.getHand=function(Q){let ie=A[Q];return ie===void 0&&(ie=new qi,A[Q]=ie),ie.getHandSpace()};function U(Q){let ie=T.indexOf(Q.inputSource);if(ie===-1)return;let Ae=A[ie];Ae!==void 0&&(Ae.update(Q.inputSource,Q.frame,c||a),Ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<A.length;Q++){let ie=T[Q];ie!==null&&(T[Q]=null,A[Q].disconnect(ie))}k=null,X=null,u.reset();for(let Q in d)delete d[Q];e.setRenderTarget(y),m=null,f=null,p=null,s=null,b=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ue=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=x.stencil?Ki:Oi,Ue=x.stencil?Ji:$n);let ee={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Zt(f.textureWidth,f.textureHeight,{format:St,type:Nt,depthTexture:new Rs(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Zt(m.framebufferWidth,m.framebufferHeight,{format:St,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function L(Q){for(let ie=0;ie<Q.removed.length;ie++){let Ae=Q.removed[ie],Ue=T.indexOf(Ae);Ue>=0&&(T[Ue]=null,A[Ue].disconnect(Ae))}for(let ie=0;ie<Q.added.length;ie++){let Ae=Q.added[ie],Ue=T.indexOf(Ae);if(Ue===-1){for(let ee=0;ee<A.length;ee++)if(ee>=T.length){T.push(Ae),Ue=ee;break}else if(T[ee]===null){T[ee]=Ae,Ue=ee;break}if(Ue===-1)break}let pe=A[Ue];pe&&pe.connect(Ae)}}let O=new V,q=new V;function $(Q,ie,Ae){O.setFromMatrixPosition(ie.matrixWorld),q.setFromMatrixPosition(Ae.matrixWorld);let Ue=O.distanceTo(q),pe=ie.projectionMatrix.elements,ee=Ae.projectionMatrix.elements,Se=pe[14]/(pe[10]-1),R=pe[14]/(pe[10]+1),Ce=(pe[9]+1)/pe[5],xe=(pe[9]-1)/pe[5],be=(pe[8]-1)/pe[0],ue=(ee[8]+1)/ee[0],_e=Se*be,te=Se*ue,ae=Ue/(-be+ue),Pe=ae*-be;if(ie.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Pe),Q.translateZ(ae),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),pe[10]===-1)Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ne=Se+ae,C=R+ae,v=_e-Pe,G=te+(Ue-Pe),Z=Ce*R/C*Ne,J=xe*R/C*Ne;Q.projectionMatrix.makePerspective(v,G,Z,J,Ne,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function se(Q,ie){ie===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ie.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ie=Q.near,Ae=Q.far;u.texture!==null&&(u.depthNear>0&&(ie=u.depthNear),u.depthFar>0&&(Ae=u.depthFar)),N.near=M.near=S.near=ie,N.far=M.far=S.far=Ae,(k!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,X=N.far),N.layers.mask=Q.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Ue=Q.parent,pe=N.cameras;se(N,Ue);for(let ee=0;ee<pe.length;ee++)se(pe[ee],Ue);pe.length===2?$(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),ge(Q,N,Ue)};function ge(Q,ie,Ae){Ae===null?Q.matrix.copy(ie.matrixWorld):(Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ie.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Bi*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(N)},this.getCameraTexture=function(Q){return d[Q]};let Ge=null;function qe(Q,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let Ae=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Ue=!1;Ae.length!==N.cameras.length&&(N.cameras.length=0,Ue=!0);for(let R=0;R<Ae.length;R++){let Ce=Ae[R],xe=null;if(m!==null)xe=m.getViewport(Ce);else{let ue=p.getViewSubImage(f,Ce);xe=ue.viewport,R===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let be=P[R];be===void 0&&(be=new Lt,be.layers.enable(R),be.viewport=new pt,P[R]=be),be.matrix.fromArray(Ce.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ce.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(xe.x,xe.y,xe.width,xe.height),R===0&&(N.matrix.copy(be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ue===!0&&N.cameras.push(be)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let R=p.getDepthInformation(Ae[0]);R&&R.isValid&&R.texture&&u.init(R,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let R=0;R<Ae.length;R++){let Ce=Ae[R].camera;if(Ce){let xe=d[Ce];xe||(xe=new Ps,d[Ce]=xe);let be=p.getCameraImage(Ce);xe.sourceTexture=be}}}}for(let Ae=0;Ae<A.length;Ae++){let Ue=T[Ae],pe=A[Ae];Ue!==null&&pe!==void 0&&pe.update(Ue,ie,c||a)}Ge&&Ge(Q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Je=new sh;Je.setAnimationLoop(qe),this.setAnimationLoop=function(Q){Ge=Q},this.dispose=function(){}}},pi=new cn,fp=new lt;function pp(i,e){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function n(u,d){d.color.getRGB(u.fogColor.value,Xo(i)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,x,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),p(u,d)):d.isMeshPhongMaterial?(r(u,d),h(u,d)):d.isMeshStandardMaterial?(r(u,d),f(u,d),d.isMeshPhysicalMaterial&&m(u,d,b)):d.isMeshMatcapMaterial?(r(u,d),g(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),_(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(a(u,d),d.isLineDashedMaterial&&o(u,d)):d.isPointsMaterial?l(u,d,x,y):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===Rt&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===Rt&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let x=e.get(d),y=x.envMap,b=x.envMapRotation;y&&(u.envMap.value=y,pi.copy(b),pi.x*=-1,pi.y*=-1,pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),u.envMapRotation.value.setFromMatrix4(fp.makeRotationFromEuler(pi)),u.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function a(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function o(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,x,y){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*x,u.scale.value=y*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function h(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function p(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function f(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function m(u,d,x){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rt&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=x.texture,u.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,d){d.matcap&&(u.matcap.value=d.matcap)}function _(u,d){let x=e.get(d).light;u.referencePosition.value.setFromMatrixPosition(x.matrixWorld),u.nearDistance.value=x.shadow.camera.near,u.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mp(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let b=y.program;n.uniformBlockBinding(x,b)}function c(x,y){let b=s[x.id];b===void 0&&(g(x),b=h(x),s[x.id]=b,x.addEventListener("dispose",u));let A=y.program;n.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function h(x){let y=p();x.__bindingPointIndex=y;let b=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function p(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=s[x.id],b=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,E=b.length;T<E;T++){let I=Array.isArray(b[T])?b[T]:[b[T]];for(let S=0,M=I.length;S<M;S++){let P=I[S];if(m(P,T,S,A)===!0){let N=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],X=0;for(let U=0;U<k.length;U++){let D=k[U],L=_(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+X,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,X),X+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,y,b,A){let T=x.value,E=y+"_"+b;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{let I=A[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(x){let y=x.uniforms,b=0,A=16;for(let E=0,I=y.length;E<I;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,P=S.length;M<P;M++){let N=S[M],k=Array.isArray(N.value)?N.value:[N.value];for(let X=0,U=k.length;X<U;X++){let D=k[X],L=_(D),O=b%A,q=O%L.boundary,$=O+q;b+=q,$!==0&&A-$<L.storage&&(b+=A-$),N.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=L.storage}}}let T=b%A;return T>0&&(b+=A-T),x.__size=b,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function u(x){let y=x.target;y.removeEventListener("dispose",u);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var za=class{constructor(e={}){let{canvas:t=Pc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),_=new Int32Array(4),u=null,d=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=Ct;let T=0,E=0,I=null,S=-1,M=null,P=new pt,N=new pt,k=null,X=new je(0),U=0,D=t.width,L=t.height,O=1,q=null,$=null,se=new pt(0,0,D,L),ge=new pt(0,0,D,L),Ge=!1,qe=new Xn,Je=!1,Q=!1,ie=new lt,Ae=new V,Ue=new pt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Se(){return I===null?O:1}let R=n;function Ce(w,F){return t.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",oe,!1),R===null){let F="webgl2";if(R=Ce(F,w),R===null)throw Ce(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let xe,be,ue,_e,te,ae,Pe,Ne,C,v,G,Z,J,Y,Le,de,Te,ze,le,ye,Be,Fe,ve,He;function z(){xe=new D0(R),xe.init(),Fe=new hp(R,xe),be=new E0(R,xe,e,Fe),ue=new lp(R,xe),be.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),_e=new F0(R),te=new Z1,ae=new cp(R,xe,ue,te,be,Fe,_e),Pe=new C0(b),Ne=new L0(b),C=new Gu(R),ve=new w0(R,C),v=new U0(R,C,_e,ve),G=new O0(R,v,C,_e),le=new z0(R,be,ae),de=new A0(te),Z=new $1(b,Pe,Ne,xe,be,ve,de),J=new pp(b,te),Y=new K1,Le=new ip(xe),ze=new S0(b,Pe,Ne,ue,G,m,l),Te=new ap(b,G,be),He=new mp(R,_e,be,ue),ye=new T0(R,xe,_e),Be=new N0(R,xe,_e),_e.programs=Z.programs,b.capabilities=be,b.extensions=xe,b.properties=te,b.renderLists=Y,b.shadowMap=Te,b.state=ue,b.info=_e}z();let ce=new ll(b,R);this.xr=ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(D,L,!1))},this.getSize=function(w){return w.set(D,L)},this.setSize=function(w,F,H=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,L=F,t.width=Math.floor(w*O),t.height=Math.floor(F*O),H===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(D*O,L*O).floor()},this.setDrawingBufferSize=function(w,F,H){D=w,L=F,O=H,t.width=Math.floor(w*H),t.height=Math.floor(F*H),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(se)},this.setViewport=function(w,F,H,W){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,F,H,W),ue.viewport(P.copy(se).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(ge)},this.setScissor=function(w,F,H,W){w.isVector4?ge.set(w.x,w.y,w.z,w.w):ge.set(w,F,H,W),ue.scissor(N.copy(ge).multiplyScalar(O).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){ue.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,H=!0){let W=0;if(w){let B=!1;if(I!==null){let re=I.texture.format;B=re===sa||re===ia||re===na}if(B){let re=I.texture.type,fe=re===Nt||re===$n||re===Zi||re===Ji||re===ea||re===ta,Re=ze.getClearColor(),Ee=ze.getClearAlpha(),Ve=Re.r,We=Re.g,Oe=Re.b;fe?(g[0]=Ve,g[1]=We,g[2]=Oe,g[3]=Ee,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Ve,_[1]=We,_[2]=Oe,_[3]=Ee,R.clearBufferiv(R.COLOR,0,_))}else W|=R.COLOR_BUFFER_BIT}F&&(W|=R.DEPTH_BUFFER_BIT),H&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),ze.dispose(),Y.dispose(),Le.dispose(),te.dispose(),Pe.dispose(),Ne.dispose(),G.dispose(),ve.dispose(),He.dispose(),Z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Kt),ce.removeEventListener("sessionend",nr),dn.stop()};function me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=_e.autoReset,F=Te.enabled,H=Te.autoUpdate,W=Te.needsUpdate,B=Te.type;z(),_e.autoReset=w,Te.enabled=F,Te.autoUpdate=H,Te.needsUpdate=W,Te.type=B}function oe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ne(w){let F=w.target;F.removeEventListener("dispose",ne),De(F)}function De(w){Xe(w),te.remove(w)}function Xe(w){let F=te.get(w).programs;F!==void 0&&(F.forEach(function(H){Z.releaseProgram(H)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,H,W,B,re){F===null&&(F=pe);let fe=B.isMesh&&B.matrixWorld.determinant()<0,Re=he(w,F,H,W,B);ue.setMaterial(W,fe);let Ee=H.index,Ve=1;if(W.wireframe===!0){if(Ee=v.getWireframeAttribute(H),Ee===void 0)return;Ve=2}let We=H.drawRange,Oe=H.attributes.position,et=We.start*Ve,ot=(We.start+We.count)*Ve;re!==null&&(et=Math.max(et,re.start*Ve),ot=Math.min(ot,(re.start+re.count)*Ve)),Ee!==null?(et=Math.max(et,0),ot=Math.min(ot,Ee.count)):Oe!=null&&(et=Math.max(et,0),ot=Math.min(ot,Oe.count));let xt=ot-et;if(xt<0||xt===1/0)return;ve.setup(B,W,Re,H,Ee);let ut,ct=ye;if(Ee!==null&&(ut=C.get(Ee),ct=Be,ct.setIndex(ut)),B.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*Se()),ct.setMode(R.LINES)):ct.setMode(R.TRIANGLES);else if(B.isLine){let ke=W.linewidth;ke===void 0&&(ke=1),ue.setLineWidth(ke*Se()),B.isLineSegments?ct.setMode(R.LINES):B.isLineLoop?ct.setMode(R.LINE_LOOP):ct.setMode(R.LINE_STRIP)}else B.isPoints?ct.setMode(R.POINTS):B.isSprite&&ct.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ke=B._multiDrawStarts,gt=B._multiDrawCounts,it=B._multiDrawCount,Xt=Ee?C.get(Ee).bytesPerElement:1,bi=te.get(W).currentProgram.getUniforms();for(let qt=0;qt<it;qt++)bi.setValue(R,"_gl_DrawID",qt),ct.render(ke[qt]/Xt,gt[qt])}else if(B.isInstancedMesh)ct.renderInstances(et,xt,B.count);else if(H.isInstancedBufferGeometry){let ke=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,gt=Math.min(H.instanceCount,ke);ct.renderInstances(et,xt,gt)}else ct.render(et,xt)};function rt(w,F,H){w.transparent===!0&&w.side===kt&&w.forceSinglePass===!1?(w.side=Rt,w.needsUpdate=!0,cs(w,F,H),w.side=Tn,w.needsUpdate=!0,cs(w,F,H),w.side=kt):cs(w,F,H)}this.compile=function(w,F,H=null){H===null&&(H=w),d=Le.get(H),d.init(F),y.push(d),H.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),w!==H&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let re=B.material;if(re)if(Array.isArray(re))for(let fe=0;fe<re.length;fe++){let Re=re[fe];rt(Re,H,B),W.add(Re)}else rt(re,H,B),W.add(re)}),d=y.pop(),W},this.compileAsync=function(w,F,H=null){let W=this.compile(w,F,H);return new Promise(B=>{function re(){if(W.forEach(function(fe){te.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){B(w);return}setTimeout(re,10)}xe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let tt=null;function sn(w){tt&&tt(w)}function Kt(){dn.stop()}function nr(){dn.start()}let dn=new sh;dn.setAnimationLoop(sn),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(w){tt=w,ce.setAnimationLoop(w),w===null?dn.stop():dn.start()},ce.addEventListener("sessionstart",Kt),ce.addEventListener("sessionend",nr),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,F,I),d=Le.get(w,y.length),d.init(F),y.push(d),ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),qe.setFromProjectionMatrix(ie,ln,F.reversedDepth),Q=this.localClippingEnabled,Je=de.init(this.clippingPlanes,Q),u=Y.get(w,x.length),u.init(),x.push(u),ce.enabled===!0&&ce.isPresenting===!0){let re=b.xr.getDepthSensingMesh();re!==null&&as(re,F,-1/0,b.sortObjects)}as(w,F,0,b.sortObjects),u.finish(),b.sortObjects===!0&&u.sort(q,$),ee=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ee&&ze.addToRenderList(u,w),this.info.render.frame++,Je===!0&&de.beginShadows();let H=d.state.shadowsArray;Te.render(H,w,F),Je===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=u.opaque,B=u.transmissive;if(d.setupLights(),F.isArrayCamera){let re=F.cameras;if(B.length>0)for(let fe=0,Re=re.length;fe<Re;fe++){let Ee=re[fe];Va(W,B,w,Ee)}ee&&ze.render(w);for(let fe=0,Re=re.length;fe<Re;fe++){let Ee=re[fe];os(u,w,Ee,Ee.viewport)}}else B.length>0&&Va(W,B,w,F),ee&&ze.render(w),os(u,w,F);I!==null&&E===0&&(ae.updateMultisampleRenderTarget(I),ae.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(b,w,F),ve.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],Je===!0&&de.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?u=x[x.length-1]:u=null};function as(w,F,H,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||qe.intersectsSprite(w)){W&&Ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);let fe=G.update(w),Re=w.material;Re.visible&&u.push(w,fe,Re,H,Ue.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||qe.intersectsObject(w))){let fe=G.update(w),Re=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ue.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ue.copy(fe.boundingSphere.center)),Ue.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(Re)){let Ee=fe.groups;for(let Ve=0,We=Ee.length;Ve<We;Ve++){let Oe=Ee[Ve],et=Re[Oe.materialIndex];et&&et.visible&&u.push(w,fe,et,H,Ue.z,Oe)}}else Re.visible&&u.push(w,fe,Re,H,Ue.z,null)}}let re=w.children;for(let fe=0,Re=re.length;fe<Re;fe++)as(re[fe],F,H,W)}function os(w,F,H,W){let B=w.opaque,re=w.transmissive,fe=w.transparent;d.setupLightsView(H),Je===!0&&de.setGlobalState(b.clippingPlanes,H),W&&ue.viewport(P.copy(W)),B.length>0&&ls(B,F,H),re.length>0&&ls(re,F,H),fe.length>0&&ls(fe,F,H),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Va(w,F,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new Zt(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?un:Nt,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let re=d.state.transmissionRenderTarget[W.id],fe=W.viewport||P;re.setSize(fe.z*b.transmissionResolutionScale,fe.w*b.transmissionResolutionScale);let Re=b.getRenderTarget(),Ee=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(re),b.getClearColor(X),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),ee&&ze.render(H);let We=b.toneMapping;b.toneMapping=In;let Oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),Je===!0&&de.setGlobalState(b.clippingPlanes,W),ls(w,H,W),ae.updateMultisampleRenderTarget(re),ae.updateRenderTargetMipmap(re),xe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ot=0,xt=F.length;ot<xt;ot++){let ut=F[ot],ct=ut.object,ke=ut.geometry,gt=ut.material,it=ut.group;if(gt.side===kt&&ct.layers.test(W.layers)){let Xt=gt.side;gt.side=Rt,gt.needsUpdate=!0,Ha(ct,H,W,ke,gt,it),gt.side=Xt,gt.needsUpdate=!0,et=!0}}et===!0&&(ae.updateMultisampleRenderTarget(re),ae.updateRenderTargetMipmap(re))}b.setRenderTarget(Re,Ee,Ve),b.setClearColor(X,U),Oe!==void 0&&(W.viewport=Oe),b.toneMapping=We}function ls(w,F,H){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,re=w.length;B<re;B++){let fe=w[B],Re=fe.object,Ee=fe.geometry,Ve=fe.group,We=fe.material;We.allowOverride===!0&&W!==null&&(We=W),Re.layers.test(H.layers)&&Ha(Re,F,H,Ee,We,Ve)}}function Ha(w,F,H,W,B,re){w.onBeforeRender(b,F,H,W,B,re),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(b,F,H,W,w,re),B.transparent===!0&&B.side===kt&&B.forceSinglePass===!1?(B.side=Rt,B.needsUpdate=!0,b.renderBufferDirect(H,F,W,B,w,re),B.side=Tn,B.needsUpdate=!0,b.renderBufferDirect(H,F,W,B,w,re),B.side=kt):b.renderBufferDirect(H,F,W,B,w,re),w.onAfterRender(b,F,H,W,B,re)}function cs(w,F,H){F.isScene!==!0&&(F=pe);let W=te.get(w),B=d.state.lights,re=d.state.shadowsArray,fe=B.state.version,Re=Z.getParameters(w,B.state,re,F,H),Ee=Z.getProgramCacheKey(Re),Ve=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?Ne:Pe).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",ne),Ve=new Map,W.programs=Ve);let We=Ve.get(Ee);if(We!==void 0){if(W.currentProgram===We&&W.lightsStateVersion===fe)return j(w,Re),We}else Re.uniforms=Z.getUniforms(w),w.onBeforeCompile(Re,b),We=Z.acquireProgram(Re,Ee),Ve.set(Ee,We),W.uniforms=Re.uniforms;let Oe=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=de.uniform),j(w,Re),W.needsLights=Ke(w),W.lightsStateVersion=fe,W.needsLights&&(Oe.ambientLightColor.value=B.state.ambient,Oe.lightProbe.value=B.state.probe,Oe.directionalLights.value=B.state.directional,Oe.directionalLightShadows.value=B.state.directionalShadow,Oe.spotLights.value=B.state.spot,Oe.spotLightShadows.value=B.state.spotShadow,Oe.rectAreaLights.value=B.state.rectArea,Oe.ltc_1.value=B.state.rectAreaLTC1,Oe.ltc_2.value=B.state.rectAreaLTC2,Oe.pointLights.value=B.state.point,Oe.pointLightShadows.value=B.state.pointShadow,Oe.hemisphereLights.value=B.state.hemi,Oe.directionalShadowMap.value=B.state.directionalShadowMap,Oe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Oe.spotShadowMap.value=B.state.spotShadowMap,Oe.spotLightMatrix.value=B.state.spotLightMatrix,Oe.spotLightMap.value=B.state.spotLightMap,Oe.pointShadowMap.value=B.state.pointShadowMap,Oe.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=We,W.uniformsList=null,We}function K(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ts.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function j(w,F){let H=te.get(w);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function he(w,F,H,W,B){F.isScene!==!0&&(F=pe),ae.resetTextureUnits();let re=F.fog,fe=W.isMeshStandardMaterial?F.environment:null,Re=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:En,Ee=(W.isMeshStandardMaterial?Ne:Pe).get(W.envMap||fe),Ve=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,We=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!H.morphAttributes.position,et=!!H.morphAttributes.normal,ot=!!H.morphAttributes.color,xt=In;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xt=b.toneMapping);let ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ct=ut!==void 0?ut.length:0,ke=te.get(W),gt=d.state.lights;if(Je===!0&&(Q===!0||w!==M)){let zt=w===M&&W.id===S;de.setState(W,w,zt)}let it=!1;W.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==gt.state.version||ke.outputColorSpace!==Re||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==Ee||W.fog===!0&&ke.fog!==re||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==de.numPlanes||ke.numIntersection!==de.numIntersection)||ke.vertexAlphas!==Ve||ke.vertexTangents!==We||ke.morphTargets!==Oe||ke.morphNormals!==et||ke.morphColors!==ot||ke.toneMapping!==xt||ke.morphTargetsCount!==ct)&&(it=!0):(it=!0,ke.__version=W.version);let Xt=ke.currentProgram;it===!0&&(Xt=cs(W,F,B));let bi=!1,qt=!1,hs=!1,_t=Xt.getUniforms(),jt=ke.uniforms;if(ue.useProgram(Xt.program)&&(bi=!0,qt=!0,hs=!0),W.id!==S&&(S=W.id,qt=!0),bi||M!==w){ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(R,"projectionMatrix",w.projectionMatrix),_t.setValue(R,"viewMatrix",w.matrixWorldInverse);let Gt=_t.map.cameraPosition;Gt!==void 0&&Gt.setValue(R,Ae.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&_t.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_t.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,qt=!0,hs=!0)}if(B.isSkinnedMesh){_t.setOptional(R,B,"bindMatrix"),_t.setOptional(R,B,"bindMatrixInverse");let zt=B.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),_t.setValue(R,"boneTexture",zt.boneTexture,ae))}B.isBatchedMesh&&(_t.setOptional(R,B,"batchingTexture"),_t.setValue(R,"batchingTexture",B._matricesTexture,ae),_t.setOptional(R,B,"batchingIdTexture"),_t.setValue(R,"batchingIdTexture",B._indirectTexture,ae),_t.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&_t.setValue(R,"batchingColorTexture",B._colorsTexture,ae));let Qt=H.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&le.update(B,H,Xt),(qt||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,_t.setValue(R,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(jt.envMap.value=Ee,jt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(jt.envMapIntensity.value=F.environmentIntensity),qt&&(_t.setValue(R,"toneMappingExposure",b.toneMappingExposure),ke.needsLights&&we(jt,hs),re&&W.fog===!0&&J.refreshFogUniforms(jt,re),J.refreshMaterialUniforms(jt,W,O,L,d.state.transmissionRenderTarget[w.id]),ts.upload(R,K(ke),jt,ae)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ts.upload(R,K(ke),jt,ae),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_t.setValue(R,"center",B.center),_t.setValue(R,"modelViewMatrix",B.modelViewMatrix),_t.setValue(R,"normalMatrix",B.normalMatrix),_t.setValue(R,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let zt=W.uniformsGroups;for(let Gt=0,Wa=zt.length;Gt<Wa;Gt++){let Jn=zt[Gt];He.update(Jn,Xt),He.bind(Jn,Xt)}}return Xt}function we(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Ke(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,F,H){let W=te.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),te.get(w.texture).__webglTexture=F,te.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let H=te.get(w);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let mt=R.createFramebuffer();this.setRenderTarget=function(w,F=0,H=0){I=w,T=F,E=H;let W=!0,B=null,re=!1,fe=!1;if(w){let Ee=te.get(w);if(Ee.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(Ee.__webglFramebuffer===void 0)ae.setupRenderTarget(w);else if(Ee.__hasExternalTextures)ae.rebindTextures(w,te.get(w.texture).__webglTexture,te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Oe=w.depthTexture;if(Ee.__boundDepthTexture!==Oe){if(Oe!==null&&te.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(w)}}let Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(fe=!0);let We=te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[F])?B=We[F][H]:B=We[F],re=!0):w.samples>0&&ae.useMultisampledRTT(w)===!1?B=te.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?B=We[H]:B=We,P.copy(w.viewport),N.copy(w.scissor),k=w.scissorTest}else P.copy(se).multiplyScalar(O).floor(),N.copy(ge).multiplyScalar(O).floor(),k=Ge;if(H!==0&&(B=mt),ue.bindFramebuffer(R.FRAMEBUFFER,B)&&W&&ue.drawBuffers(w,B),ue.viewport(P),ue.scissor(N),ue.setScissorTest(k),re){let Ee=te.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,H)}else if(fe){let Ee=F;for(let Ve=0;Ve<w.textures.length;Ve++){let We=te.get(w.textures[Ve]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ve,We.__webglTexture,H,Ee)}}else if(w!==null&&H!==0){let Ee=te.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ee.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(w,F,H,W,B,re,fe,Re=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Ee=Ee[fe]),Ee){ue.bindFramebuffer(R.FRAMEBUFFER,Ee);try{let Ve=w.textures[Re],We=Ve.format,Oe=Ve.type;if(!be.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&H>=0&&H<=w.height-B&&(w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),R.readPixels(F,H,W,B,Fe.convert(We),Fe.convert(Oe),re))}finally{let Ve=I!==null?te.get(I).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,F,H,W,B,re,fe,Re=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Ee=Ee[fe]),Ee)if(F>=0&&F<=w.width-W&&H>=0&&H<=w.height-B){ue.bindFramebuffer(R.FRAMEBUFFER,Ee);let Ve=w.textures[Re],We=Ve.format,Oe=Ve.type;if(!be.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,et),R.bufferData(R.PIXEL_PACK_BUFFER,re.byteLength,R.STREAM_READ),w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),R.readPixels(F,H,W,B,Fe.convert(We),Fe.convert(Oe),0);let ot=I!==null?te.get(I).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,ot);let xt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ic(R,xt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,et),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,re),R.deleteBuffer(et),R.deleteSync(xt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,H=0){let W=Math.pow(2,-H),B=Math.floor(w.image.width*W),re=Math.floor(w.image.height*W),fe=F!==null?F.x:0,Re=F!==null?F.y:0;ae.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,fe,Re,B,re),ue.unbindTexture()};let at=R.createFramebuffer(),ht=R.createFramebuffer();this.copyTextureToTexture=function(w,F,H=null,W=null,B=0,re=null){re===null&&(B!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=B,B=0):re=0);let fe,Re,Ee,Ve,We,Oe,et,ot,xt,ut=w.isCompressedTexture?w.mipmaps[re]:w.image;if(H!==null)fe=H.max.x-H.min.x,Re=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,Ve=H.min.x,We=H.min.y,Oe=H.isBox3?H.min.z:0;else{let Qt=Math.pow(2,-B);fe=Math.floor(ut.width*Qt),Re=Math.floor(ut.height*Qt),w.isDataArrayTexture?Ee=ut.depth:w.isData3DTexture?Ee=Math.floor(ut.depth*Qt):Ee=1,Ve=0,We=0,Oe=0}W!==null?(et=W.x,ot=W.y,xt=W.z):(et=0,ot=0,xt=0);let ct=Fe.convert(F.format),ke=Fe.convert(F.type),gt;F.isData3DTexture?(ae.setTexture3D(F,0),gt=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ae.setTexture2DArray(F,0),gt=R.TEXTURE_2D_ARRAY):(ae.setTexture2D(F,0),gt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let it=R.getParameter(R.UNPACK_ROW_LENGTH),Xt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),bi=R.getParameter(R.UNPACK_SKIP_PIXELS),qt=R.getParameter(R.UNPACK_SKIP_ROWS),hs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ut.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ut.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ve),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Oe);let _t=w.isDataArrayTexture||w.isData3DTexture,jt=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Qt=te.get(w),zt=te.get(F),Gt=te.get(Qt.__renderTarget),Wa=te.get(zt.__renderTarget);ue.bindFramebuffer(R.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,Wa.__webglFramebuffer);for(let Jn=0;Jn<Ee;Jn++)_t&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,te.get(w).__webglTexture,B,Oe+Jn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,te.get(F).__webglTexture,re,xt+Jn)),R.blitFramebuffer(Ve,We,fe,Re,et,ot,fe,Re,R.DEPTH_BUFFER_BIT,R.NEAREST);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||te.has(w)){let Qt=te.get(w),zt=te.get(F);ue.bindFramebuffer(R.READ_FRAMEBUFFER,at),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,ht);for(let Gt=0;Gt<Ee;Gt++)_t?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qt.__webglTexture,B,Oe+Gt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qt.__webglTexture,B),jt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,zt.__webglTexture,re,xt+Gt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,zt.__webglTexture,re),B!==0?R.blitFramebuffer(Ve,We,fe,Re,et,ot,fe,Re,R.COLOR_BUFFER_BIT,R.NEAREST):jt?R.copyTexSubImage3D(gt,re,et,ot,xt+Gt,Ve,We,fe,Re):R.copyTexSubImage2D(gt,re,et,ot,Ve,We,fe,Re);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else jt?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(gt,re,et,ot,xt,fe,Re,Ee,ct,ke,ut.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(gt,re,et,ot,xt,fe,Re,Ee,ct,ut.data):R.texSubImage3D(gt,re,et,ot,xt,fe,Re,Ee,ct,ke,ut):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,re,et,ot,fe,Re,ct,ke,ut.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,re,et,ot,ut.width,ut.height,ct,ut.data):R.texSubImage2D(R.TEXTURE_2D,re,et,ot,fe,Re,ct,ke,ut);R.pixelStorei(R.UNPACK_ROW_LENGTH,it),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Xt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,bi),R.pixelStorei(R.UNPACK_SKIP_ROWS,qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,hs),re===0&&F.generateMipmaps&&R.generateMipmap(gt),ue.unbindTexture()},this.initRenderTarget=function(w){te.get(w).__webglFramebuffer===void 0&&ae.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ae.setTextureCube(w,0):w.isData3DTexture?ae.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ae.setTexture2DArray(w,0):ae.setTexture2D(w,0),ue.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,ue.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function ch(i,e){let t=[],o=.18*Math.PI*.5;for(let h of i){if(h.userData.k!=="tor:1")continue;let p=h.geometry,{position:f,normal:m}=p.attributes,g=f.array.slice(),_=m.array.slice(),u=0,d=h.userData.ids.map(x=>{let y=e[x],b=y[3],A=u;u+=y[4]*3;let T=Math.max(0,Math.min(6,Math.floor((b[1]+b[4]*.5-2.672)/.323)));return[A,u,T]});t.push({g:p,position:f,normal:m,p:g,n:_,elemente:d})}function l(h){return h<=0?[4.835+h,-8.858]:h>=o?[5.015,-8.678+h-o]:[4.835+.18*Math.sin(h/.18),-8.678-.18*Math.cos(h/.18)]}let c=0;return{get stand(){return c},stellen(h){if(h===c)return;c=h;let p=(4.835-2.672+o)*h,f=Array.from({length:8},(g,_)=>l(2.672+_*.323+p-4.835)),m=f.slice(0,7).map(([g,_],u)=>{let[d,x]=f[u+1],y=Math.atan2(x-_,d-g);return[g,_,(d-g)/.323,(x-_)/.323,Math.cos(y),Math.sin(y)]});for(let{g,position:_,normal:u,p:d,n:x,elemente:y}of t){let b=_.array,A=u.array;for(let[T,E,I]of y){let[S,M,P,N,k,X]=m[I];for(let U=T;U<E;U+=3){let D=d[U+1]-2.672-.323*I,L=d[U+2]+8.858;b[U+1]=S+P*D-X*L,b[U+2]=M+N*D+k*L,A[U+1]=Math.round(k*x[U+1]-X*x[U+2]),A[U+2]=Math.round(X*x[U+1]+k*x[U+2])}}_.needsUpdate=u.needsUpdate=!0,g.computeBoundingBox(),g.computeBoundingSphere()}}}}var Zs=640,gp=850,hh=6;function hl(i,e){let t=i.geometry,n=t.index.array;if(n.length<Zs*3||t.groups.length||t.drawRange.start!==0||t.drawRange.count!==1/0)return;let s=t.attributes.position.array,r=[],a=new V;function o(h,p){let f=new tn;for(let g=h;g<p;g++)f.expandByPoint(a.fromArray(s,3*n[g]));let m=r[r.length-1];if(m&&p-m.start<=5*Zs){let g=m.box,_=f;if(Math.max(_.min.x-g.max.x,g.min.x-_.max.x,_.min.y-g.max.y,g.min.y-_.max.y,_.min.z-g.max.z,g.min.z-_.max.z)<.27||p-m.start<Zs*.6){m.ende=p,g.union(_);return}}r.push({start:h,ende:p,box:f})}let l=0;for(let h of i.userData.ids){let p=l+e[h][5];if(p>n.length)return;for(;l<p;){let f=p-l<=4.5*Zs?p:l+3*Zs;o(l,f),l=f}}if(l!==n.length||r.length<2)return;for(let h of r)h.box.expandByScalar(.012);let c=Array.from({length:hh},()=>({start:0,count:0,materialIndex:0}));i.teilbereich={bereiche:r,teileListe:c,vorher:t.groups,gruppen:[],mat:[null],aktiv:!1}}function uh(i,e){let t=i.teilbereich;if(!t)return;let n=i.geometry;if(n.index!==n.userData.alle)return;let s=0,r=-1,a=t.teileListe;for(let o=0;o<t.bereiche.length;o++){let l=t.bereiche[o];e.sichtbar(l.box)&&((s===0||l.start-r>=gp*3&&s<hh)&&(a[s++].start=l.start),r=l.ende,a[s-1].count=r-a[s-1].start)}if(!s){i.visible=!1;return}if(s===1){if(a[0].count===n.index.count)return;n.setDrawRange(a[0].start,a[0].count)}else{for(let o=0;o<s;o++)t.gruppen[o]=a[o];t.gruppen.length=s,t.mat[0]=i.material,i.material=t.mat,n.groups=t.gruppen}t.aktiv=!0}function dh(i){let e=i.teilbereich;e?.aktiv&&(i.material===e.mat?(i.material=e.mat[0],i.geometry.groups=e.vorher):i.geometry.setDrawRange(0,1/0),e.aktiv=!1)}var Dn={geometrie:["geometrie0","geometrie1","geometrie2"],raum:{stand:"d02cbc95cc4d9e189d54a6a1e243f6dd29127f71c49f9220943f92c8a490493a",mass:[-1,-16,-.75,.125],anzahl:[192,256,96],raster:[96,128,48]},kronen:["kronen0","kronen1",null],silber:[8063,7974,9686,9614,6019,5897,6381,6443,5984,6226,8878,7661,8373,8267,6435,6769,9447,9476],bytes:{geometrie0:136445,geometrie1:7510543,geometrie2:308368,himmel:881868,kronen0:408,kronen1:594358,licht:3036102,material:3129777,mix:22838,silber:137593}};var _i={bytes:{"start-geometrie0":132421,"start-geometrie1":1360265,"start-basis":807319,"start-details":6701777,"start-licht":328514,"start-material":149726,"start-himmel":121359},doppelt:[30,31,32,33,34,35,36,37,38,45,51,53,54,55,56,57,58,59,61,62,63,64,65,66,67,68,70,71,72,73,75,78,79,82,83,84,86,87,88,89,90,91,92,98,99,100,143,144,145,146,147,148,149,150,155],stand:"d02cbc95cc4d9e189d54a6a1e243f6dd29127f71c49f9220943f92c8a490493a"};var Js=i=>({value:i}),vp=`varying vec2 uv0;
void main(){uv0=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,yp=`varying vec2 uv0;
uniform sampler2D motiv;
uniform vec2 pixel;
vec3 heller(vec2 t){
 vec3 c=texture2D(motiv,t).rgb;
 float h=max(c.r,max(c.g,c.b));
 return c*smoothstep(1.61,4.25,h)/max(1.,h*.153);
}
void main(){
 vec2 a=pixel,b=vec2(a.x,-a.y);
 gl_FragColor=vec4(.25*(heller(uv0-a)+heller(uv0+a)+heller(uv0-b)+heller(uv0+b)),1.);
}`,Mp=`varying vec2 uv0;
uniform sampler2D motiv;
uniform sampler2D schimmer;
uniform vec2 raster;
uniform vec3 kraft;
void main(){
 vec3 farbe=texture2D(motiv,uv0).rgb;
 vec3 saum=texture2D(schimmer,uv0).rgb*.171;
 vec2 versatz=vec2(.966,.259);
 for(int i=0;i<6;i++){
   vec2 t=raster*versatz;
   saum+=texture2D(schimmer,uv0+t*1.17).rgb*.072;
   saum+=texture2D(schimmer,uv0+t*3.9).rgb*.041;
   versatz=mat2(.5,.866025,-.866025,.5)*versatz;
 }
 farbe+=saum*kraft.x;
 farbe*=1.-.067*smoothstep(.24,.755,length(uv0-.5));
`,bp=`
 gl_FragColor=vec4(farbe,1.);
 #include <tonemapping_fragment>
 vec3 rgb=gl_FragColor.rgb;
 float l=dot(rgb,vec3(.2126,.7152,.0722));
 rgb=max(vec3(0.),mix(vec3(l),rgb,kraft.y));
 rgb=rgb*mix(vec3(1.-kraft.z),vec3(1.065),smoothstep(vec3(0.),vec3(.65),rgb));
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}`;function fh(i,e,t,n){if(!i.extensions.has("EXT_color_buffer_float"))return null;let r=new Wt;r.setAttribute("position",new Bt([-1,-1,0,3,-1,0,-1,3,0],3));let a=(A,T,E=!1,I={})=>new Ut({vertexShader:vp,fragmentShader:A,defines:I,uniforms:T,depthTest:!1,depthWrite:!1,toneMapped:E}),o={motiv:Js(null),schimmer:Js(null),raster:Js(new $e),pixel:Js(new $e),kraft:Js(new V(.088,1.184,.318))},l=a(yp,o,!1),c=a(Mp+bp,o,!0),h=new bt(r,c);h.frustumCulled=!1;let p=new ci(-1,1,1,-1,0,1),f=new ai;f.add(h);let m=i.getContext(),g=Array.from(m.getInternalformatParameter(m.RENDERBUFFER,m.RGBA16F,m.SAMPLES)||[]),_=n&&(navigator.deviceMemory||6)<4?2:4,u=Math.max(0,...g.filter(A=>A<=_)),d=new Zt(1,1,{minFilter:ft,magFilter:ft,type:un,samples:u}),x=new Zt(1,1,{minFilter:ft,magFilter:ft,type:un,depthBuffer:!1}),y=new $e;function b(A){i.getDrawingBufferSize(y);let T=y.x,E=y.y,I=.25,S=Math.max(1,Math.round(T*I)),M=Math.max(1,Math.round(E*I));d.setSize(T,E),x.setSize(S,M),o.motiv.value=d.texture,o.schimmer.value=x.texture,o.pixel.value.set(1/T,1/E),o.raster.value.set(1/S,1/M),i.setRenderTarget(d),i.render(e,t);let P={...i.info.render};return i.setRenderTarget(x),h.material=l,i.render(f,p),h.material=c,i.setRenderTarget(null),i.render(f,p),P}return{anwenden:b,u:o,samples:u}}var ul={hash:"d02cbc95cc4d9e189d54a6a1e243f6dd29127f71c49f9220943f92c8a490493a",platten:[[1,-.001,-11.942,-.008,5.958,23.962],[1,-.019,-8.992,-.008,5.958,23.962],[1,-.4,-8.992,-.008,5.958,23.962],[1,5.491,-8.452,-.022,5.972,23.948],[1,-.019,-11.942,4.857,5.958,14.467],[1,-.001,-11.942,4.857,5.958,14.467],[1,-.4,-11.942,4.857,5.958,14.467],[1,2.721,-11.928,-.022,15.712,23.948],[1,2.739,-11.928,-.022,15.712,23.948],[1,5.491,-11.928,-.022,15.712,23.948],[1,5.491,-11.928,-.022,5.972,13.436],[1,-.019,-11.942,-.008,17.658,23.962],[1,-.4,-11.942,-.008,17.658,23.962],[1,2.4,-11.928,-.022,17.658,23.948],[1,2.4,-11.928,4.857,9.328,13.436],[1,2.4,-3.303,-.022,5.958,23.948],[1,2.721,-3.303,-.022,5.972,23.948],[1,2.739,-3.303,-.022,5.972,23.948],[1,5.15,-8.452,-6.089,.05,23.948],[1,-.019,-8.992,-.008,.008,5.922],[1,-.4,-8.992,-.008,.008,5.922],[1,-.019,-11.942,-9.008,5.958,23.962],[1,-.4,-11.942,-9.008,5.958,23.962],[1,2.631,-8.992,-.008,.05,5.922],[1,2.721,-8.452,-5.519,5.972,23.948],[1,2.739,-8.452,-5.519,5.972,23.948],[1,5.15,-6.073,-3.229,5.434,23.948],[1,2.721,.008,4.857,4.123,14.467],[1,5.491,.008,4.857,4.123,14.467],[1,-.001,.008,4.857,4.123,14.467],[1,2.721,-11.928,-.022,9.328,13.436],[1,2.739,-11.928,-.022,9.328,13.436],[1,5.15,.008,4.492,4.123,14.467],[1,-.019,-11.942,2.992,14.483,17.462],[1,-.4,-11.942,2.992,14.483,17.462],[1,5.15,-2.047,-.248,.05,23.948],[1,2.649,-8.992,-.008,.05,4.422],[1,5.364,-8.95,-.05,.05,4.458],[1,-.019,.258,2.992,4.123,17.642],[1,-.4,.258,2.992,4.123,17.642],[1,2.3,-5.917,-.373,.05,5.942],[1,2.721,-5.503,-3.319,9.328,23.948],[1,2.739,-5.503,-3.319,9.328,23.948],[1,2.721,.668,2.992,4.123,17.642],[1,5.15,-11.942,4.857,8.541,10.18],[1,2.4,-8.452,-6.963,5.958,23.948],[1,2.4,.668,2.627,4.123,17.642],[1,2.4,-11.642,-8.468,15.712,23.948],[1,2.721,-11.928,-8.468,5.972,13.436],[1,2.739,-11.928,-8.468,5.972,13.436],[1,2.4,-11.928,2.992,15.712,17.427],[1,-.019,-8.992,4.857,4.123,5.922],[1,-.4,-8.992,4.857,4.123,5.922],[1,2.4,-11.642,-8.468,5.958,13.436],[1,5.15,-11.942,-.008,20.554,22.538],[1,2.3,-8.992,-.008,1.768,4.107],[1,5.15,-11.942,4.857,11.953,13.196],[1,5.15,-8.95,-.05,1.033,3.322],[1,5.15,-11.942,4.857,6.258,7.425],[2,-5.511,6.258,14.446,2.748,5.142],[2,-5.751,6.258,14.446,2.748,5.142],[1,2.721,-11.928,-5.519,6.258,9.312],[1,2.739,-11.928,-5.519,6.258,9.312],[1,5.15,-3.147,-2.063,5.958,23.948],[1,5.15,-11.942,-.008,18.904,20.538],[1,-.019,3.008,4.857,4.123,14.467],[1,-.4,3.008,4.857,4.123,14.467],[1,2.721,-8.452,-.022,13.452,15.696],[1,2.739,-8.452,-.022,13.452,15.696],[1,5.364,-3.213,-.05,.05,5.922],[1,2.4,-6.947,-5.933,5.958,23.948],[1,5.15,-11.942,4.857,10.196,11.28],[1,5.15,-11.942,4.857,7.441,8.525],[0,14.694,2.748,5.142,-7.128,-.008],[0,14.454,2.748,5.142,-7.128,-.008],[0,14.434,.008,2.392,-7.128,-.008],[0,14.694,5.518,7.892,-7.128,-.008],[0,14.454,5.518,7.892,-7.128,-.008],[1,5.364,-8.95,-6.089,.05,5.922],[1,2.4,-3.303,4.857,6.258,8.31],[0,14.674,.008,2.392,-7.223,-.308],[1,2.4,-4.406,-3.319,9.328,23.948],[1,2.4,-5.503,-4.422,9.328,23.948],[1,2.4,3.008,4.492,4.123,14.467],[1,5.15,-11.942,-.008,15.952,17.198],[0,5.93,2.748,5.356,-8.792,-3.163],[0,5.93,.008,2.641,-5.917,-.373],[0,5.95,2.748,7.892,-5.983,-3.163],[0,5.95,.008,2.392,-5.917,-.008],[1,5.15,-8.452,4.857,13.452,14.467],[1,2.4,-8.452,4.857,13.452,14.467],[1,5.15,-11.942,-.008,22.554,23.662],[1,2.4,-11.928,-5.519,6.258,8.31],[1,5.15,-11.942,-.008,17.804,18.888],[0,6.25,.008,2.731,-11.928,-7.259],[0,5.74,.008,2.292,-5.917,-.373],[1,5.15,-6.073,-3.229,.05,4.458],[0,5.93,2.748,4.882,-8.992,-3.163],[0,6.25,.008,2.092,-5.917,-.008],[0,5.93,.008,2.092,-5.917,-.008],[0,5.73,2.748,4.882,-8.792,-3.163],[1,2.3,-8.992,-6.963,.05,5.942],[1,2.4,-8.452,2.992,14.652,15.696],[0,17.435,.008,2.392,-5.012,-.008],[2,-5.511,9.57,14.446,5.518,7.892],[2,-5.751,9.57,14.446,5.518,7.892],[1,2.649,-1.962,-.008,.05,5.922],[0,17.55,.008,2.392,-5.012,-.308],[0,15.704,.008,2.392,-11.642,-7.124],[0,15.924,.008,2.392,-11.642,-7.124],[1,5.15,-11.942,4.857,11.296,11.937],[0,4.157,2.748,5.142,.008,4.492],[0,4.48,2.748,5.142,.008,4.492],[0,13.444,.008,2.392,-11.642,-7.144],[0,13.185,.008,2.392,-11.642,-7.144],[2,-5.491,15.661,20.158,.008,2.392],[0,4.157,.008,2.392,.008,4.492],[0,4.48,.008,2.392,.008,4.492],[0,10.192,.008,2.392,.008,4.492],[0,10.368,.008,2.392,.008,4.492],[1,2.74,-1.962,-.248,.05,6.242],[0,4.157,.008,2.194,.008,4.815],[0,4.157,2.748,4.934,.008,4.815],[0,5.95,2.748,7.892,-2.047,-.008],[0,9.31,.008,2.392,-11.642,-7.259],[0,9.425,.008,2.392,-11.642,-7.259],[0,6.25,.008,2.092,-11.942,-6.963],[0,5.95,.008,2.092,-11.942,-6.963],[1,5.15,-11.928,-10.71,15.712,23.948],[0,6.25,5.518,6.342,-11.942,-.008],[0,5.95,5.518,6.342,-11.942,-.008],[0,5.95,2.748,7.892,-8.992,-7.099],[0,17.202,2.748,5.142,-5.503,-1.507],[0,17.317,2.748,5.142,-5.503,-1.507],[0,6.25,5.518,7.892,-5.503,-1.507],[0,13.444,2.748,5.483,-11.928,-8.468],[0,15.704,2.748,5.483,-11.928,-8.468],[2,-5.731,15.661,20.158,.008,2.092],[1,5.15,-11.928,-10.71,5.958,13.436],[2,-5.511,10.682,14.426,.008,2.392],[1,2.3,-8.992,-.008,.768,1.752],[1,2.3,-8.992,-.008,4.278,5.262],[2,0,.008,23.962,-.392,-.027],[1,2.4,.008,.652,4.123,17.642],[0,17.446,2.748,5.142,-10.882,-7.259],[0,13.444,.008,2.731,-11.642,-8.468],[0,15.704,.008,2.731,-11.642,-8.468],[0,17.446,5.518,7.892,-10.882,-7.259],[2,-11.95,8.541,10.18,2.748,7.892],[2,-11.95,18.904,20.538,2.748,7.892],[1,5.15,-8.452,-.008,14.702,15.696],[2,-5.511,10.428,14.426,.008,2.092],[2,-5.751,10.428,14.426,.008,2.092],[1,2.74,-3.542,-.05,1.033,3.416],[2,-5.511,6.258,9.312,.008,2.731],[2,-5.751,10.96,14.426,.008,2.392],[0,13.444,5.518,7.892,-11.928,-8.468],[0,15.704,5.518,7.892,-11.928,-8.468],[1,5.15,-10.694,-9.702,15.712,23.948],[2,-.24,.008,5.922,2.748,4.122],[2,-.042,.008,5.922,2.748,4.122],[0,5.95,3.588,4.832,-9.686,-3.163],[0,5.73,2.748,5.142,-8.482,-5.098],[0,17.331,5.518,7.892,-10.543,-7.259],[0,14.11,2.748,5.142,.008,3.167],[0,14.433,2.748,5.142,.008,3.167],[0,17.331,5.518,7.602,-10.882,-7.259],[0,17.331,2.748,4.832,-10.882,-7.259],[2,-5.751,6.258,9.402,.008,2.392],[0,10.657,.008,2.392,-11.642,-8.516],[0,10.772,.008,2.392,-11.642,-8.516],[1,5.15,-10.694,-9.702,5.958,13.436],[0,13.444,5.518,7.602,-11.942,-8.467],[0,15.704,5.518,7.602,-11.942,-8.467],[0,13.204,5.518,7.602,-11.942,-8.467],[0,15.944,5.518,7.602,-11.942,-8.467],[0,13.444,2.748,4.832,-11.942,-8.467],[0,15.704,2.748,4.832,-11.942,-8.467],[0,13.204,2.748,4.832,-11.942,-8.467],[0,15.944,2.748,4.832,-11.942,-8.467],[0,5.95,2.748,3.572,-11.942,-3.163],[1,2.4,-5.917,-5.519,5.958,23.948],[2,-9,.05,5.942,.008,1.222],[0,10.554,.008,2.392,-5.503,-2.521],[0,10.674,.008,2.392,-5.503,-2.521],[1,2.4,.008,4.857,4.488,5.942],[0,5.95,.008,2.392,-11.942,-9.008],[2,-11.95,5.958,23.962,-.392,-.009],[1,5.15,-11.942,-.008,17.214,17.788],[1,2.721,.008,.652,4.123,14.636],[0,9.85,2.748,5.142,-11.642,-8.852],[0,3.545,.008,2.292,-8.627,-5.708],[0,4.43,2.748,5.142,-6.169,-3.423],[2,-9,1.768,4.262,.008,2.641],[2,-5.511,6.258,9.402,.008,2.092],[2,-5.511,20.927,23.662,2.748,5.142],[2,-5.751,20.927,23.662,2.748,5.142],[2,-2.703,14.682,17.427,.008,2.392],[2,-2.588,14.682,17.427,.008,2.392],[2,-8.635,.373,5.732,.008,1.222],[2,-7.136,13.212,15.936,5.518,7.892],[1,5.15,-8.95,-8.468,.05,13.436],[2,0,4.123,23.948,5.158,5.483],[1,5.15,-3.147,-2.063,.05,5.922],[2,-3.775,11.796,14.446,2.748,5.142],[2,-3.635,11.796,14.446,2.748,5.142],[0,9.71,2.748,5.142,-11.642,-8.992],[0,5.95,2.748,7.892,-11.942,-10.71],[0,3.4,.008,2.292,-8.627,-5.853],[2,0,4.123,7.099,.008,2.122],[0,4.246,2.748,5.142,-6.169,-3.558],[0,.369,.008,2.286,-8.606,-5.87],[0,.377,.008,2.286,-8.606,-5.87],[0,3.387,.008,2.287,-8.599,-5.869],[0,3.395,.008,2.287,-8.599,-5.869],[2,-5.731,21.059,23.662,.008,2.392],[2,-5.491,21.059,23.662,.008,2.392],[2,-.014,5.972,23.948,5.158,5.502],[0,4.43,2.748,4.845,-6.353,-3.423],[0,6.25,5.518,7.892,-9.686,-7.099],[1,5.15,-8.95,-.05,3.432,4.107],[2,-11.95,6.258,7.425,2.748,7.892],[2,-7.136,13.212,16.092,2.748,4.832],[1,2.3,-6.947,-5.933,.05,5.922],[0,6.25,.008,2.731,-5.503,-3.319],[0,17.608,.008,2.194,.258,2.95],[0,3.719,2.748,5.142,-8.619,-6.185],[2,-.014,5.972,23.948,2.408,2.731],[0,4.246,2.748,4.845,-6.169,-3.423],[2,-5.511,6.258,8.661,5.518,7.892],[2,-5.751,6.258,8.661,5.518,7.892],[2,-11.95,22.554,23.662,2.748,7.892],[0,17.608,.008,2.392,.258,2.627],[0,17.285,.008,2.392,.258,2.627],[0,17.272,.008,2.386,.272,2.632],[0,17.28,.008,2.386,.272,2.632],[2,-8.984,6.258,8.601,2.748,5.142],[2,-8.844,6.258,8.601,2.748,5.142],[1,5.15,-8.95,-.05,.388,1.017],[2,-3.311,6.258,8.31,.008,2.731],[1,5.15,-9.686,-9.008,15.712,23.948],[0,10.554,2.748,5.142,-5.503,-3.189],[0,10.674,2.748,5.142,-5.503,-3.189],[2,-7.136,9.287,11.934,.008,2.092],[2,-7.251,9.287,11.934,.008,2.092],[0,8.323,2.748,5.142,-8.029,-5.759],[2,-7.376,13.452,15.696,2.748,5.142],[0,5.93,.008,2.641,-8.992,-6.963],[0,14.679,.008,2.384,-2.5775,-.3305],[0,14.687,.008,2.384,-2.5775,-.3305],[2,-7.376,13.452,15.696,5.518,7.892],[2,-11.95,17.214,23.662,2.748,3.572],[2,-11.95,17.214,23.662,5.518,6.342],[2,-11.65,17.214,23.662,2.748,3.572],[2,-11.65,17.214,23.662,5.518,6.342],[2,-7.116,15.598,18.129,.008,2.092],[2,0,12.518,15.012,.008,2.122],[2,-.3,12.518,15.012,.008,2.122],[2,-7.231,15.932,18.129,.008,2.392],[2,-5.731,17.964,20.158,.008,2.392],[0,6.25,6.728,7.602,-5.983,-.008],[0,5.95,6.728,7.602,-5.983,-.008],[2,-5.731,15.661,17.833,.008,2.392],[0,8.183,2.748,5.142,-7.889,-5.759],[1,5.15,-9.686,-9.008,5.958,13.436],[2,0,4.123,6.242,2.748,5.138],[2,-4.462,7.368,9.312,.008,2.60525],[2,-4.36,7.368,9.312,.008,2.60525],[0,13.204,2.748,5.142,-10.535,-8.467],[0,3.903,2.748,5.142,-8.435,-6.369],[0,15.944,5.518,7.892,-10.543,-8.467],[2,-11.95,5.958,11.937,2.748,3.572],[2,-11.95,5.958,11.937,5.518,6.342],[0,13.204,5.518,7.892,-10.535,-8.467],[2,-3.181,6.258,8.31,.008,2.392],[2,-1.938,6.258,8.31,.008,2.392],[2,-1.823,6.258,8.31,.008,2.392],[0,6.25,2.748,5.142,-2.047,-.008],[2,-7.136,6.258,8.304,.008,2.392],[2,-7.251,6.258,8.304,.008,2.392],[0,5.95,.008,2.392,-8.992,-6.963],[1,2.4,-11.942,4.857,5.958,6.242],[0,5.93,2.748,5.356,-2.047,-.248],[2,-11.65,6.258,11.937,2.748,3.572],[2,-11.65,6.258,11.937,5.518,6.342],[0,5.95,-.392,-.009,-11.942,-.008],[0,23.97,-.392,-.009,-11.942,-.008],[0,17.331,2.748,5.142,-9.162,-7.259],[2,-.3,12.518,14.426,.008,2.392],[1,5.15,-11.942,4.857,5.972,6.242],[2,-7.116,15.932,17.833,.008,2.392],[2,-11.65,8.541,10.446,5.518,7.892],[1,5.15,.008,4.857,4.488,5.418],[2,-3.177,6.273,8.167,.008,2.384],[2,-3.169,6.273,8.167,.008,2.384],[1,2.74,-3.407,-2.359,.05,4.238],[1,5.15,-.232,-.05,.008,23.948],[0,5.93,2.748,4.882,-2.047,-.008],[1,5.15,-8.95,-.05,5.434,5.922],[1,5.364,-8.95,-.05,5.434,5.922],[0,5.95,2.748,6.712,-7.083,-5.999],[2,0,12.518,14.102,.008,2.713],[0,5.74,.008,2.092,-8.992,-6.963],[1,2.4,2.643,2.95,4.123,17.642],[2,-1.499,14.702,19.699,2.748,3.572],[2,-1.499,14.702,19.699,5.518,6.342],[2,-1.2,14.702,19.699,2.748,3.572],[2,-1.2,14.702,19.699,5.518,6.342],[2,-.042,4.123,5.922,.008,2.292],[0,5.964,5.158,5.502,-11.942,-.008],[0,5.95,5.158,5.502,-11.942,-.008],[0,6.25,.008,2.731,-1.815,-.308],[2,-.042,3.97,5.922,.008,2.107],[2,-.365,3.97,5.922,.008,2.107],[2,-5.845,.373,2.162,.008,2.292],[2,-5.7,.373,2.162,.008,2.292],[1,2.3,-8.992,-.008,5.278,5.732],[2,-.365,3.97,5.732,.008,2.292],[1,5.15,-8.95,-8.468,15.712,23.948],[2,4.865,4.123,14.467,-.392,-.009],[0,14.433,.008,2.194,3.008,4.815],[2,-11.65,18.904,20.538,2.748,5.142],[2,-11.65,18.904,20.538,5.518,7.892],[2,0,4.488,5.922,.008,2.713],[0,23.956,5.158,5.483,-11.942,-.008],[0,13.444,5.158,5.483,-11.942,-.022],[0,15.704,5.158,5.483,-11.942,-.022],[0,5.964,2.408,2.731,-11.928,-.022],[0,23.956,2.408,2.731,-11.928,-.022],[0,5.73,2.748,4.882,-2.047,-.248],[0,5.73,2.639,5.142,-1.778,-.248],[0,14.11,.008,2.092,1.114,2.95],[0,5.74,.008,2.292,-8.627,-6.963],[2,-5.751,16.818,18.401,2.748,5.142],[1,5.15,-11.942,4.857,13.212,13.436],[2,-8.635,1.768,3.392,.008,2.292],[2,-7.136,9.287,10.829,.008,2.392],[2,-1.786,4.254,5.722,2.657,5.142],[2,-.24,4.254,5.722,2.657,5.142],[0,6.25,2.408,2.713,-11.928,-.022],[0,9.32,2.408,2.713,-11.928,-.022],[0,13.444,2.408,2.713,-11.928,-.022],[0,15.704,2.408,2.713,-11.928,-.022],[2,-7.251,9.433,10.944,.008,2.392],[2,-10.795,15.932,17.437,.008,2.392],[2,-10.55,15.932,17.437,.008,2.392],[2,-8.634,1.815,3.381,.008,2.287],[2,-8.626,1.815,3.381,.008,2.287],[0,13.444,.008,2.731,-8.452,-7.144],[0,14.11,.008,2.392,3.008,4.492],[0,14.433,.008,2.392,3.008,4.492],[0,10.952,.008,2.392,-7.243,-5.759],[0,10.585,5.518,7.892,-1.491,-.008],[0,10.329,5.518,7.892,-1.491,-.008],[2,-1.97,4.254,5.722,2.748,5.142],[2,-7.136,19.062,20.526,2.748,5.142],[2,-7.251,19.062,20.526,2.748,5.142],[2,-.24,1.033,3.416,2.657,4.122],[0,14.314,.008,2.386,1.149,2.617],[0,14.322,.008,2.386,1.149,2.617],[2,-10.543,11.714,13.177,.008,2.392],[2,-10.79,11.714,13.177,.008,2.392],[0,5.95,2.748,7.892,-9.686,-9.008],[1,2.4,-3.303,4.857,8.791,9.218],[0,8.318,.008,2.092,-2.056,-.386],[1,2.4,-3.303,4.857,8.349,8.775],[2,-7.231,19.03,20.482,.008,2.392],[2,-7.116,19.03,20.482,.008,2.392],[1,5.509,4.523,4.857,4.123,14.467],[1,5.727,4.523,4.857,4.123,14.467],[0,6.25,6.358,6.712,-9.686,-.008],[0,5.95,6.358,6.712,-9.686,-.008],[2,-1.2,16.931,18.361,2.748,5.142],[1,3.864,-12.917,-11.603,13.277,15.871],[1,4.006,-12.917,-11.603,13.277,15.871],[1,2.3,-8.992,-.008,.373,.752],[2,-1.499,16.931,18.361,5.518,7.892],[2,-1.2,16.931,18.361,5.518,7.892],[0,6.25,2.108,2.392,-11.942,-.008],[1,7.9,-11.942,-.008,5.958,6.242],[2,4.865,4.123,14.467,5.158,5.483],[0,6.25,.008,2.731,-3.173,-1.946],[2,-2.58,14.702,16.11,.008,2.379],[2,-2.572,14.702,16.11,.008,2.379],[0,15.704,.008,2.731,-8.452,-7.239],[2,-5.511,16.818,18.401,2.748,4.832],[0,5.93,-.392,-.027,-8.992,-.008],[0,0,-.392,-.027,-8.992,-.008],[0,10.837,.008,2.392,-7.128,-5.759],[2,0,5.958,14.467,-.392,-.009],[0,5.95,4.898,7.892,-3.147,-2.063],[2,-3.31,6.258,9.311,2.748,3.804],[2,-3.206,6.258,9.311,2.748,3.804],[1,5.15,-11.942,-.008,23.678,23.948],[1,5.51,-11.942,-.008,5.972,6.242],[1,2.721,-11.928,-.022,5.972,6.242],[1,2.739,-11.928,-.022,5.972,6.242],[2,0,14.702,23.948,5.158,5.502],[1,5.15,4.508,4.815,4.123,14.467],[1,2.4,4.508,4.815,4.123,14.467],[2,-5.511,14.702,16.027,2.748,5.142],[2,-.3,16.049,17.542,.008,2.122],[2,4.865,4.123,14.467,2.408,2.713],[0,14.31,.008,2.092,1.114,2.627],[1,-.019,.008,.242,4.123,17.462],[1,-.4,.008,.242,4.123,17.462],[0,8.318,.008,2.172,-1.815,-.386],[0,8.238,.008,2.172,-1.815,-.386],[2,-7.136,16.99,18.271,2.748,5.142],[0,6.25,7.638,7.892,-11.942,-.008],[0,5.95,7.638,7.892,-11.942,-.008],[1,2.55,.008,.602,14.652,19.699],[0,15.944,2.748,5.142,-10.543,-9.293],[0,17.331,2.748,5.142,-10.543,-9.293],[0,.042,2.308,2.641,-8.992,-.008],[2,0,16.049,17.462,.008,2.122],[1,2.727,.008,.602,14.702,19.699],[1,5.32,.008,.602,14.702,19.699],[1,5.497,.008,.602,14.702,19.699],[2,-11.95,20.554,22.538,4.848,6.342],[2,-11.95,17.214,17.788,2.748,7.892],[1,5.15,-3.213,-.05,4.488,5.418],[0,5.95,4.898,5.142,-11.942,-.008],[0,5.73,2.748,5.142,-4.774,-3.558],[2,-1.499,14.702,15.915,2.748,5.142],[2,-1.2,14.702,15.915,2.748,5.142],[0,6.252,.008,2.384,-3.1685,-1.9495],[0,6.26,.008,2.384,-3.1685,-1.9495],[2,2.958,14.118,15.327,.008,2.392],[2,-1.499,14.702,15.915,5.518,7.892],[2,-1.2,14.702,15.915,5.518,7.892],[2,0,10.376,11.434,.008,2.713],[2,0,16.049,17.097,.008,2.719],[2,-11.936,15.712,23.948,5.158,5.502],[2,-11.95,15.712,23.948,5.158,5.502],[2,0,8.125,9.172,.008,2.713],[0,5.93,2.308,2.623,-8.992,-.008],[0,16.128,.008,2.392,-2.58,-1.4],[0,16.255,.008,2.392,-2.58,-1.4],[0,6.25,5.518,7.892,-1.192,-.008],[2,-11.65,6.258,7.425,2.748,5.142],[2,-11.65,8.541,9.702,2.748,5.142],[2,-.3,16.263,17.427,.008,2.392],[2,-11.65,6.258,7.425,5.518,7.892],[2,-5.751,14.702,16.027,2.748,4.832],[1,2.3,-8.992,-.008,.05,.357],[1,0,-8.992,-.05,.05,.357],[0,10.554,.008,2.392,-1.457,-.308],[0,10.674,.008,2.392,-1.457,-.308],[0,13.204,2.748,5.142,-11.942,-10.798],[1,2.4,-11.928,-5.519,8.791,9.218],[1,2.4,-11.928,-5.519,8.349,8.775],[0,15.944,2.748,5.142,-11.942,-10.803],[0,13.204,5.518,7.892,-11.942,-10.798],[0,15.944,5.518,7.892,-11.942,-10.803],[2,-5.751,14.702,15.822,2.748,5.142],[2,-2.581,16.2695,17.3965,.008,2.383],[2,-2.573,16.2695,17.3965,.008,2.383],[2,0,10.168,11.434,.008,2.122],[2,-.3,10.168,11.434,.008,2.122],[1,5.15,-11.942,-.008,15.712,15.936],[2,-7.251,16.99,18.271,2.748,4.832],[1,5.15,-8.95,-6.089,4.488,5.418],[2,-11.936,15.712,23.948,2.408,2.731],[2,-11.65,22.554,23.662,2.748,5.142],[2,2.635,14.118,15.327,.008,2.194],[2,2.958,16.493,17.6,.008,2.392],[2,-5.511,14.702,23.662,4.848,5.142],[2,-5.751,14.702,23.662,4.848,5.142],[2,-11.65,22.554,23.662,5.518,7.892],[0,16.113,.008,2.381,-2.55,-1.442],[0,16.121,.008,2.381,-2.55,-1.442],[0,9.23,.008,2.392,-4.406,-3.318],[0,9.318,.008,2.392,-4.406,-3.318],[2,-11.95,11.436,11.937,2.748,7.892],[2,-5.511,17.325,18.401,2.748,5.142],[2,-11.95,5.958,13.436,5.158,5.502],[2,-11.936,5.972,13.436,5.158,5.502],[2,-5.731,14.682,23.662,2.108,2.392],[2,-5.491,14.682,23.662,2.108,2.392],[2,-.042,.05,1.017,2.748,5.356],[2,-.3,8.125,9.172,.008,2.392],[1,2.74,-11.942,-3.163,5.958,6.242],[2,0,17.478,23.962,-.392,-.009],[2,-1.499,17.325,18.361,2.748,5.142],[2,-.042,4.474,5.418,2.748,5.356],[2,-.3,6.258,17.542,2.174,2.392],[2,-7.136,13.212,21.577,4.848,5.142],[2,-8.635,1.768,4.262,1.238,2.222],[0,14.11,.008,2.392,1.114,2.141],[0,14.176,.008,2.392,1.114,2.141],[0,14.244,.008,2.392,1.114,2.141],[0,14.31,.008,2.392,1.114,2.141],[2,2.635,16.493,17.6,.008,2.194],[2,0,13.568,14.686,2.748,4.908],[2,-11.936,5.972,13.436,2.408,2.731],[2,2.635,14.318,15.327,.008,2.392],[1,1.155,-5.499,-3.322,6.258,7.352],[1,1.33,-5.499,-3.322,6.258,7.352],[2,-7.136,13.452,14.446,2.748,5.142],[2,-7.136,14.702,15.696,2.748,5.142],[2,-11.95,8.541,10.446,6.358,7.602],[1,5.15,.008,4.857,5.434,5.922],[2,0,.05,17.642,2.408,2.542],[2,-8.958,3.338,4.238,2.748,5.356],[2,-7.136,10.96,11.934,.008,2.392],[2,-7.251,10.96,11.934,.008,2.392],[2,-5.511,6.258,14.426,2.108,2.392],[2,-5.751,6.258,14.426,2.108,2.392],[2,2.622,14.3325,15.3075,.008,2.385],[2,2.63,14.3325,15.3075,.008,2.385],[1,2.74,-5.743,-5.519,5.738,16.027],[0,13.444,2.408,2.731,-7.128,-.022],[0,15.704,2.408,2.731,-7.108,-.022],[2,0,6.258,7.099,.008,2.713],[0,5.95,6.728,7.602,-9.686,-7.099],[2,-5.511,6.258,14.446,7.618,7.892],[2,-5.751,6.258,14.446,7.618,7.892],[0,6.25,2.748,5.142,-11.642,-10.71],[1,2.4,-11.928,-11.658,15.712,23.948],[2,-7.897,6.258,7.185,2.748,5.142],[2,-8.037,6.258,7.185,2.748,5.142],[0,6.25,5.518,7.892,-11.642,-10.71],[1,2.74,-3.542,-.05,.388,1.017],[0,5.95,2.108,2.292,-11.942,-.008],[1,0,-8.992,-8.643,.05,6.242],[2,-9,.008,5.922,-.392,-.027],[0,5.93,4.898,5.138,-8.992,-.008],[2,-8.8,3.338,4.238,2.748,5.142],[2,-.3,13.568,14.446,2.748,5.142],[2,4.865,4.123,14.467,5.517,5.719],[2,4.515,4.123,14.467,5.517,5.719],[0,5.73,4.898,5.142,-8.792,-.248],[0,9.32,2.408,2.731,-11.928,-5.519],[2,-11.65,8.541,10.18,3.588,4.832],[2,-7.136,6.258,13.436,2.108,2.392],[1,2.4,-11.928,-11.658,5.958,13.436],[2,-.3,6.258,7.099,.008,2.392],[2,-.24,3.432,4.238,2.657,5.142],[2,-5.511,19.192,20.026,2.748,5.142],[2,-5.751,19.192,20.026,2.748,5.142],[2,4.5,4.123,14.467,4.95,5.142],[2,4.823,4.123,14.467,4.95,5.142],[2,-7.251,6.258,13.177,2.108,2.392],[1,-.019,-11.942,-.008,17.478,17.642],[1,-.4,-11.942,-.008,17.478,17.642],[2,-7.251,17.454,18.271,2.748,5.142],[1,7.9,-5.743,-5.519,5.958,14.686],[2,-7.116,14.682,21.561,2.108,2.392],[1,2.4,-11.928,-.022,17.478,17.642],[2,-10.543,11.713,13.196,5.518,6.812],[2,-10.543,11.713,13.196,2.748,4.042],[2,-.24,.248,1.017,2.657,5.142],[2,-11.95,17.214,23.662,4.848,5.142],[2,-11.65,17.214,23.662,4.848,5.142],[1,2.55,.008,.652,14.702,17.642],[2,4.5,4.123,14.467,2.21,2.392],[2,4.823,4.123,14.467,2.21,2.392],[1,2.74,-1.962,-.008,4.764,5.722],[2,2.635,16.493,17.277,.008,2.392],[0,4.115,-.392,-.009,.008,4.857],[0,14.475,-.392,-.009,.008,4.857],[2,-9,.05,5.922,2.308,2.623],[0,6.25,2.748,3.572,-11.942,-9.702],[2,2.622,16.4965,17.2675,.008,2.385],[2,2.63,16.4965,17.2675,.008,2.385],[1,2.74,-11.942,-11.658,17.214,23.662],[1,7.9,-11.942,-11.658,17.214,23.662],[2,-11.95,5.958,7.425,6.358,7.602],[2,-11.95,5.958,7.425,3.588,4.832],[1,2.3,-.357,-.05,.008,5.942],[0,15.944,4.848,5.142,-11.942,-5.759],[1,5.15,-8.95,-.05,4.254,4.458],[1,4.942,4.508,4.815,4.123,10.004],[1,2.202,4.508,4.815,4.123,10.004],[2,-.3,10.682,11.434,.008,2.392],[2,-1.499,16.931,18.361,3.588,4.832],[2,-.24,3.432,5.922,4.138,4.852],[2,-.042,3.432,5.922,4.138,4.852],[2,-10.795,15.952,17.323,5.518,6.812],[2,-10.551,15.952,17.323,5.518,6.812],[2,-10.795,15.952,17.323,2.748,4.042],[2,-10.551,15.952,17.323,2.748,4.042],[2,-10.79,11.828,13.196,5.518,6.812],[2,-10.79,11.828,13.196,2.748,4.042],[2,-11.95,17.214,23.662,7.618,7.892],[2,-11.65,17.214,23.662,7.618,7.892],[0,.042,5.158,5.356,-8.95,-.05],[0,5.93,5.158,5.356,-8.95,-.05],[0,5.426,5.158,5.356,-8.95,-.05],[2,-.042,3.432,4.107,2.748,5.356],[2,-11.95,5.958,11.937,4.848,5.142],[1,2.4,-8.452,2.992,14.483,14.636],[1,5.51,-11.928,-11.658,17.214,23.662],[1,5.15,-8.452,-.008,14.483,14.686],[1,2.74,-11.942,-11.658,5.958,11.937],[1,7.9,-11.942,-11.658,5.958,11.937],[1,2.65,-8.619,-6.185,3.727,4.422],[1,2.738,-8.619,-6.185,3.727,4.422],[1,0,-5.917,-.008,5.958,6.242],[2,-11.65,6.258,11.937,4.848,5.142],[0,15.944,2.748,5.142,-9.162,-8.467],[2,-8.627,3.727,4.422,2.748,5.142],[2,-6.177,3.727,4.422,2.748,5.142],[2,-8.443,3.727,4.422,2.748,5.142],[2,-6.361,3.727,4.422,2.748,5.142],[2,-7.251,15.952,21.577,4.848,5.142],[0,5.93,2.108,2.292,-8.992,-.008],[1,2.649,-8.992,-.008,5.738,5.922],[1,2.74,-7.368,-.008,14.462,14.686],[1,5.51,-7.368,-.008,14.462,14.686],[1,7.9,-7.368,-.008,14.462,14.686],[2,-11.95,5.958,11.937,7.618,7.892],[0,15.944,2.748,4.832,-7.441,-6.658],[2,-.24,.008,5.922,4.868,5.142],[1,2.74,-8.95,-.05,.05,.232],[1,5.15,-8.95,-.05,.05,.232],[1,5.509,.008,4.857,14.133,14.467],[1,5.727,.008,4.857,14.133,14.467],[1,5.509,.008,4.857,4.123,4.457],[1,5.727,.008,4.857,4.123,4.457],[2,-11.95,17.804,18.888,4.848,6.342],[2,-11.95,7.441,8.525,4.848,6.342],[2,-8.635,3.553,4.262,.008,2.292],[1,5.51,-11.928,-11.658,5.958,11.937],[2,-7.231,15.932,21.561,2.108,2.392],[2,-.042,.008,5.922,4.868,5.138],[1,0,-7.128,-.008,14.442,14.666],[1,0,-.357,4.815,4.165,4.472],[0,5.74,2.108,2.292,-8.992,-.373],[2,0,14.118,14.425,2.748,7.892],[0,4.115,5.158,5.483,.008,4.857],[0,14.475,5.158,5.483,.008,4.857],[1,2.3,-8.992,-.008,5.748,5.922],[2,0,10.85,13.552,4.924,5.502],[1,5.0975,-11.929,-10.761,11.8325,13.1675],[1,5.0975,-11.929,-10.761,15.9315,17.2665],[1,5.1285,-11.929,-10.761,11.8325,13.1675],[1,5.1285,-11.929,-10.761,15.9315,17.2665],[1,7.8675,-11.929,-10.761,11.8325,13.1675],[1,7.8675,-11.929,-10.761,15.9315,17.2665],[1,7.8985,-11.929,-10.761,11.8325,13.1675],[1,7.8985,-11.929,-10.761,15.9315,17.2665],[2,-11.65,6.258,11.937,7.618,7.892],[0,6.25,3.588,4.832,-11.942,-10.71],[1,2.4,.008,4.857,4.165,4.472],[1,2.74,-1.491,-1.208,14.462,19.699],[1,5.51,-1.491,-1.208,14.462,19.699],[1,7.9,-1.491,-1.208,14.462,19.699],[0,5.95,4.848,6.342,-10.694,-9.702],[0,4.115,2.408,2.713,.008,4.857],[0,14.475,2.408,2.713,.008,4.857],[2,-1.499,14.702,19.699,4.848,5.142],[2,-1.2,14.702,19.699,4.848,5.142],[2,0,5.958,6.242,2.748,7.892],[2,-11.95,5.958,6.242,2.748,7.892],[2,0,13.568,14.094,2.748,5.502],[1,0,-11.942,-6.963,5.958,6.242],[0,13.444,4.848,5.142,-11.942,-7.144],[0,15.704,4.848,5.142,-11.942,-7.144],[0,13.204,4.848,5.142,-11.942,-7.144],[2,4.823,4.165,4.748,2.748,5.142],[2,4.823,4.165,4.748,.008,2.392],[1,2.74,.008,4.492,4.165,4.472],[2,-1.499,14.702,19.699,7.618,7.892],[2,-1.2,14.702,19.699,7.618,7.892],[2,0,.05,4.107,2.308,2.641],[2,0,6.258,10.142,5.158,5.502],[0,13.444,7.618,7.892,-11.942,-7.144],[0,15.704,7.618,7.892,-11.942,-7.144],[0,13.204,7.618,7.892,-11.942,-7.144],[0,15.944,7.618,7.892,-11.942,-7.144],[0,7.275,.008,1.211,-5.502,-4.414],[0,7.357,.008,1.211,-5.502,-4.414],[1,7.9,-1.491,-1.208,5.958,10.577],[0,6.25,5.518,6.712,-7.083,-5.999],[0,17.331,4.848,5.142,-11.642,-7.259],[0,17.446,4.848,5.142,-11.642,-7.259],[0,10.554,2.146,2.392,-5.503,-.308],[0,10.674,2.146,2.392,-5.503,-.308],[2,4.5,4.165,4.748,.008,2.194],[2,4.5,4.165,4.748,2.748,4.934],[2,-.042,5.434,5.922,2.748,5.356],[2,0,14.11,14.686,5.518,7.698],[1,2.3,-8.992,-.008,4.123,4.262],[2,4.5,10.02,10.54,2.748,5.142],[2,4.823,10.02,10.54,2.748,5.142],[2,4.823,10.02,10.54,.008,2.392],[1,7.9,-.292,-.008,10.337,14.686],[0,4.246,4.861,5.142,-6.169,-1.794],[0,4.43,4.861,5.142,-6.353,-1.978],[1,2.74,-2.343,-2.063,.05,4.422],[2,-11.95,10.462,11.28,4.848,6.342],[2,4.823,13.914,14.425,.008,2.392],[2,-3.155,5.738,6.242,2.748,5.142],[2,-2.055,5.738,6.242,2.748,5.142],[1,2.74,-2.343,4.815,4.254,4.422],[0,17.331,7.618,7.892,-11.642,-7.259],[0,17.446,7.618,7.892,-11.642,-7.259],[1,4.942,4.508,4.815,10.556,14.467],[1,2.202,4.508,4.815,10.556,14.467],[0,9.32,2.748,3.804,-5.503,-4.368],[2,-.042,.008,.527,.008,2.292],[2,-9.285,16.828,17.323,2.748,5.142],[2,-9.17,16.828,17.323,2.748,5.142],[2,-.042,1.033,3.416,4.868,5.356],[2,-.042,.05,5.922,5.158,5.356],[2,-8.958,.05,5.922,5.158,5.356],[2,-9,5.278,5.722,.008,2.623],[2,.25,17.113,17.6,.008,2.392],[2,3,14.483,17.642,-.392,-.027],[2,0,14.462,14.686,2.748,7.892],[2,-11.95,13.212,13.436,2.748,7.892],[2,-11.95,15.712,15.936,2.748,7.892],[0,4.246,2.748,4.845,-2.343,-1.794],[1,5.51,-5.743,-5.519,9.57,14.686],[0,9.42,2.748,3.804,-5.503,-4.42],[2,0,14.483,17.462,-.392,-.009],[2,4.5,10.02,10.54,.008,2.194],[1,5.51,-5.503,-1.507,5.958,6.242],[1,2.74,-.232,-.05,.008,6.242],[0,15.944,2.748,5.142,-7.128,-6.658],[0,15.83,2.748,5.142,-7.128,-6.658],[0,14.11,.008,2.392,2.157,2.627],[0,14.31,.008,2.392,2.157,2.627],[2,4.5,13.914,14.425,.008,2.194],[1,0,-11.642,-7.144,13.193,13.436],[2,-.365,.008,.527,.008,2.107],[0,17.47,-.392,-.027,.008,2.992],[2,0,10.337,10.834,5.518,7.698],[1,0,-5.503,-3.319,5.748,6.242],[0,6.25,6.728,7.602,-11.942,-10.71],[1,7.9,-11.942,-7.144,13.212,13.436],[2,-10.795,16.878,17.323,2.748,5.142],[2,-10.551,16.878,17.323,2.748,5.142],[2,-1.499,10.089,10.577,5.518,7.698],[1,2.74,-.292,3.167,14.118,14.425],[0,9.32,2.408,2.731,-3.303,-.022],[2,-10.795,16.878,17.323,5.518,7.892],[2,-10.551,16.878,17.323,5.518,7.892],[2,-8.984,6.258,9.842,4.848,5.142],[2,-8.844,6.258,9.842,4.848,5.142],[2,-8.958,.388,3.322,4.998,5.356],[1,2.115,-.357,-.05,.543,3.954],[2,-7.71,17.458,17.892,2.748,5.142],[2,-7.26,17.458,17.892,2.748,5.142],[0,17.45,2.748,5.142,-7.702,-7.268],[0,17.9,2.748,5.142,-7.702,-7.268],[0,11.26,2.748,5.142,-7.702,-7.268],[0,11.705,2.748,5.142,-7.702,-7.268],[2,-8.635,5.278,5.732,.008,2.292],[1,2.74,-8.792,-3.163,5.738,5.922],[2,-7.71,11.368,11.802,.008,2.392],[2,-7.26,11.368,11.802,.008,2.392],[2,-7.71,17.348,17.782,.008,2.392],[2,-7.26,17.348,17.782,.008,2.392],[2,-5.47,17.348,17.782,.008,2.392],[2,-5.02,17.348,17.782,.008,2.392],[0,17.34,.008,2.392,-7.702,-7.268],[0,17.34,.008,2.392,-5.462,-5.028],[0,17.79,.008,2.392,-7.702,-7.268],[0,17.79,.008,2.392,-5.462,-5.028],[0,11.36,.008,2.392,-7.702,-7.268],[0,11.81,.008,2.392,-7.702,-7.268],[2,-7.71,17.458,17.892,5.518,7.892],[2,-7.26,17.458,17.892,5.518,7.892],[0,17.45,5.518,7.892,-7.702,-7.268],[0,17.9,5.518,7.892,-7.702,-7.268],[0,11.26,5.518,7.892,-7.702,-7.268],[0,11.705,5.518,7.892,-7.702,-7.268],[2,-5.925,5.748,6.242,.008,2.092],[2,-6.955,5.748,6.242,.008,2.092],[1,0,-5.917,-.008,5.748,5.922],[2,-7.71,11.268,11.697,2.748,5.142],[2,-7.26,11.268,11.697,2.748,5.142],[2,-7.71,11.268,11.697,5.518,7.892],[2,-7.26,11.268,11.697,5.518,7.892],[1,0,-5.723,-5.499,15.661,20.158],[2,-.042,.008,5.922,2.123,2.292],[2,-.365,.008,5.922,2.123,2.292],[1,7.706,-1.491,-1.208,6.544,10.073],[0,17.65,-.392,-.027,.258,2.992],[2,-9,.373,.752,.008,2.641],[2,-7.136,12.96,13.436,.008,2.092],[1,5.15,.008,4.857,4.254,4.458],[0,4.115,5.517,5.719,.008,4.857],[0,14.475,5.517,5.719,.008,4.857],[1,2.74,-3.542,-.05,3.432,3.711],[1,7.9,-11.942,-7.144,15.712,15.915],[2,0,10.158,14.686,4.924,5.138],[2,3,14.483,17.642,2.408,2.713],[2,-11.65,11.296,11.697,2.748,5.142],[2,-5.751,10.428,10.829,.008,2.392],[2,-.3,10.158,14.446,4.924,5.142],[2,-3.311,6.258,9.312,2.408,2.713],[1,0,-11.642,-7.124,15.712,15.916],[1,7.706,-.292,-.008,10.85,14.094],[2,.66,14.652,17.642,2.408,2.713],[0,14.644,2.408,2.713,.008,2.992],[0,4.465,5.517,5.719,.008,4.507],[0,14.125,5.517,5.719,.008,4.507],[0,5.73,2.748,5.142,-3.542,-3.163],[0,4.246,2.657,5.142,-2.343,-1.978],[2,-.3,10.168,10.546,.008,2.392],[2,-5.511,16.818,17.194,2.748,5.142],[1,0,-5.723,-5.519,10.428,14.835],[1,4.916,-.292,-.008,10.418,13.552],[0,4.43,2.748,5.142,-2.343,-1.978],[2,-.042,4.123,4.458,2.748,5.356],[2,-8.635,.373,.752,.008,2.292],[0,14.11,4.95,5.142,.008,4.492],[0,14.433,4.95,5.142,.008,4.492],[2,0,17.113,17.427,.008,2.719],[2,0,14.702,15.012,.008,2.719],[2,0,4.165,4.472,2.748,5.483],[0,14.11,2.108,2.392,.008,2.95],[2,0,4.165,4.472,.008,2.713],[1,0,-5.743,-5.519,5.748,9.402],[1,0,-.292,4.815,10.2,10.36],[2,-10.543,12.858,13.196,2.748,5.142],[2,-10.79,12.858,13.196,2.748,5.142],[0,5.93,.008,2.641,-.357,-.05],[2,-9,.05,.357,.008,2.641],[2,.61,14.702,19.699,2.558,2.719],[2,.61,14.702,19.699,5.328,5.489],[2,-10.543,12.858,13.196,5.518,7.892],[2,-10.79,12.858,13.196,5.518,7.892],[2,-11.65,17.454,17.788,2.748,5.142],[2,-.3,14.11,14.446,5.518,7.892],[2,-11.95,11.296,11.937,3.588,4.832],[2,-11.65,11.296,11.937,3.588,4.832],[2,-7.251,16.99,17.323,2.748,5.142],[0,.365,.008,2.292,-8.992,-8.643],[0,.76,.008,2.292,-8.992,-8.643],[0,1.76,.008,2.292,-8.992,-8.643],[0,4.27,.008,2.292,-8.992,-8.643],[0,5.27,.008,2.292,-8.992,-8.643],[0,5.74,.008,2.292,-8.992,-8.643],[2,-11.65,17.454,17.788,5.518,7.892],[2,-.3,14.682,15.012,.008,2.392],[1,2.74,-11.942,-8.467,13.212,13.436],[1,2.74,-11.942,-8.467,15.712,15.936],[1,5.51,-11.942,-8.467,13.212,13.436],[1,5.51,-11.942,-8.467,15.712,15.936],[2,0,10.337,14.686,7.714,7.892],[2,-1.499,19.377,19.699,2.748,5.142],[2,-1.2,19.377,19.699,2.748,5.142],[2,-11.65,9.858,10.18,2.748,5.142],[2,-1.499,6.258,10.577,7.714,7.892],[2,0,5.958,6.242,.008,2.713],[0,6.25,4.898,5.142,-3.147,-.008],[2,-5.7,3.202,3.537,.008,2.292],[2,-1.499,19.377,19.699,5.518,7.892],[2,-1.2,19.377,19.699,5.518,7.892],[2,-11.95,10.196,10.446,4.848,7.892],[1,0,-.292,-.05,3.97,7.099],[0,14.31,2.108,2.392,.008,2.627],[0,6.25,.008,2.731,-.292,-.022],[2,3.175,14.118,14.425,2.748,5.142],[0,4.756,2.748,5.142,4.508,4.815],[0,10.012,2.748,5.142,4.508,4.815],[0,10.548,2.748,5.142,4.508,4.815],[2,4.5,4.165,4.472,2.748,5.142],[2,4.5,14.118,14.425,.008,2.392],[2,3,14.118,14.425,.008,2.392],[2,2.635,17.293,17.6,.008,2.392],[0,4.756,.008,2.392,4.508,4.815],[0,10.012,.008,2.392,4.508,4.815],[0,10.548,.008,2.392,4.508,4.815],[2,4.5,4.165,4.472,.008,2.392],[0,14.11,.008,2.392,2.643,2.95],[0,13.906,.008,2.392,4.508,4.815],[0,15.335,.008,2.392,2.643,2.95],[0,16.485,.008,2.392,2.643,2.95],[2,-8.46,13.452,15.696,5.158,5.483],[2,-8.46,13.452,15.696,2.408,2.731],[2,-1.2,6.258,10.321,7.714,7.892],[2,-.24,.008,1.017,4.138,4.852],[2,-.042,.008,1.017,4.138,4.852],[2,-8.958,.05,.372,2.748,4.982],[1,0,.272,2.614,17.293,17.6],[2,0,10.593,10.834,4.924,7.892],[2,-11.65,17.214,17.788,6.358,7.602],[2,-11.65,17.214,17.788,3.588,4.832],[0,13.204,2.748,5.142,-7.441,-7.144],[1,0,-.292,-.008,12.518,15.012],[1,0,-1.815,-.386,5.748,6.242],[1,2.202,2.643,2.95,15.343,17.642],[0,13.204,5.518,7.892,-7.441,-7.144],[0,15.944,5.518,7.892,-7.441,-7.144],[2,-10.543,11.828,12.122,2.748,5.142],[2,-10.79,11.828,12.122,2.748,5.142],[0,0,.008,2.292,-.357,-.05],[0,.535,.008,2.292,-.357,-.05],[0,3.962,.008,2.292,-.357,-.05],[2,-.365,.05,.357,.008,2.292],[0,5.73,2.748,5.142,-5.082,-4.79],[2,-5.845,3.202,3.537,.008,2.092],[2,-10.543,11.828,12.122,5.518,7.892],[2,-10.79,11.828,12.122,5.518,7.892],[2,-9,.05,.752,1.238,2.222],[2,0,4.123,5.922,-.392,-.009],[2,-.3,10.593,14.446,7.714,7.892],[1,2.74,-3.542,-.05,3.911,4.107],[0,6.25,2.748,5.142,-11.942,-11.658],[0,7.433,2.748,5.142,-11.942,-11.658],[0,8.533,2.748,5.142,-11.942,-11.658],[0,10.188,2.748,5.142,-11.942,-11.658],[0,11.288,2.748,5.142,-11.942,-11.658],[0,11.945,2.748,5.142,-11.942,-11.658],[0,17.206,2.748,5.142,-11.942,-11.658],[0,17.796,2.748,5.142,-11.942,-11.658],[0,18.896,2.748,5.142,-11.942,-11.658],[0,20.546,2.748,5.142,-11.942,-11.658],[0,22.546,2.748,5.142,-11.942,-11.658],[0,23.67,2.748,5.142,-11.942,-11.658],[0,10.15,2.748,5.142,-.292,-.008],[0,10.41,2.748,5.142,-.292,-.008],[0,13.56,2.748,5.142,-.292,-.008],[2,-10.702,5.958,6.242,2.748,5.142],[2,-9.694,5.958,6.242,2.748,5.142],[0,19.707,2.748,5.142,-1.491,-1.208],[0,15.923,2.748,5.142,-1.491,-1.208],[0,16.923,2.748,5.142,-1.491,-1.208],[0,18.369,2.748,5.142,-1.491,-1.208],[0,19.369,2.748,5.142,-1.491,-1.208],[0,15.02,.008,2.392,-.292,-.008],[0,16.041,.008,2.392,-.292,-.008],[0,7.107,.008,2.392,-.292,-.008],[0,8.117,.008,2.392,-.292,-.008],[0,9.18,.008,2.392,-.292,-.008],[0,10.16,.008,2.392,-.292,-.008],[0,11.442,.008,2.392,-.292,-.008],[0,12.51,.008,2.392,-.292,-.008],[2,-11.95,5.958,6.242,.008,2.392],[2,-5.925,5.958,6.242,.008,2.392],[2,-6.955,5.958,6.242,.008,2.392],[1,0,-8.627,-7.259,5.748,6.242],[0,6.25,5.518,7.892,-11.942,-11.658],[0,7.433,5.518,7.892,-11.942,-11.658],[0,8.533,5.518,7.892,-11.942,-11.658],[0,11.945,5.518,7.892,-11.942,-11.658],[0,17.206,5.518,7.892,-11.942,-11.658],[0,17.796,5.518,7.892,-11.942,-11.658],[0,18.896,5.518,7.892,-11.942,-11.658],[0,20.546,5.518,7.892,-11.942,-11.658],[0,22.546,5.518,7.892,-11.942,-11.658],[0,23.67,5.518,7.892,-11.942,-11.658],[0,10.454,5.518,7.892,-11.942,-11.658],[0,11.428,5.518,7.892,-11.942,-11.658],[0,10.842,5.518,7.892,-.292,-.008],[0,14.102,5.518,7.892,-.292,-.008],[2,-10.702,5.958,6.242,5.518,7.892],[2,-9.694,5.958,6.242,5.518,7.892],[2,-7.091,5.958,6.242,5.518,7.892],[2,-5.991,5.958,6.242,5.518,7.892],[0,11.705,2.748,5.142,-10.832,-10.551],[0,6.25,5.518,7.892,-1.491,-1.208],[0,19.707,5.518,7.892,-1.491,-1.208],[0,15.923,5.518,7.892,-1.491,-1.208],[0,16.923,5.518,7.892,-1.491,-1.208],[0,18.369,5.518,7.892,-1.491,-1.208],[0,19.369,5.518,7.892,-1.491,-1.208],[0,6.536,5.518,7.892,-1.491,-1.208],[0,10.081,5.518,7.892,-1.491,-1.208],[0,11.705,5.518,7.892,-10.832,-10.551],[0,6.25,4.848,5.142,-11.942,-9.702],[2,-9,5.278,5.942,1.238,2.222],[2,2.635,14.118,17.642,2.21,2.392],[2,2.958,14.118,17.642,2.21,2.392],[2,-1.499,6.258,6.528,5.518,7.892],[2,-1.2,6.258,6.528,5.518,7.892],[0,6.25,2.108,2.731,-6.947,-5.933],[0,13.444,4.848,5.483,-8.451,-7.457],[0,15.704,4.848,5.483,-8.451,-7.457],[2,-1.499,16.931,17.194,2.748,5.142],[0,8.318,.008,2.092,-3.303,-3.002],[0,4.466,5.158,5.356,-3.213,-.05],[2,-11.65,11.436,11.937,6.358,7.602],[2,4.5,4.488,4.748,2.748,5.142],[2,4.5,4.488,4.748,.008,2.392],[2,-11.65,11.436,11.697,5.518,7.892],[0,13.444,5.518,7.602,-7.441,-7.144],[0,15.704,5.518,7.602,-7.441,-7.144],[0,13.444,2.748,4.832,-7.441,-7.144],[0,15.704,2.748,4.832,-7.441,-7.144],[1,2.74,-5.743,-5.519,20.927,23.662],[0,13.444,2.748,5.483,-7.368,-7.144],[0,15.704,2.748,5.483,-7.368,-7.144],[1,5.51,-7.368,-7.144,13.212,15.936],[0,6.25,.008,2.731,-5.743,-5.519],[1,5.51,-5.743,-5.519,5.958,8.661],[2,0,11.45,12.502,2.138,2.713],[2,-7.897,6.258,8.315,4.848,5.142],[2,-8.037,6.258,8.315,4.848,5.142],[2,-8.958,.05,4.238,4.998,5.142],[0,16.128,2.128,2.392,-2.58,-.308],[0,16.255,2.128,2.392,-2.58,-.308],[0,17.65,2.408,2.713,.668,2.627],[1,2.74,-3.542,-.05,3.727,3.895],[0,11.82,5.518,7.602,-10.832,-10.551],[0,11.82,2.748,4.832,-10.832,-10.551],[2,-10.543,11.713,13.196,4.748,5.142],[2,-.3,10.158,10.402,2.748,5.142],[1,0,-5.723,-5.499,21.059,23.662],[2,-5.845,.373,3.537,2.108,2.292],[2,-5.7,.373,3.537,2.108,2.292],[2,-7.136,13.193,13.436,.008,2.392],[2,-11.65,13.193,13.436,.008,2.392],[1,2.74,-2.047,-.008,5.958,6.242],[2,-8.844,9.602,9.842,2.748,5.142],[2,-8.8,.248,4.238,4.998,5.142],[2,-.3,10.593,10.834,5.518,7.892],[2,0,7.115,8.109,2.138,2.713],[2,-1.499,10.337,10.577,5.518,7.892],[0,4.466,5.158,5.356,-8.95,-6.089],[1,4.84,-11.942,-11.658,20.554,22.538],[1,3.58,-11.942,-11.658,20.554,22.538],[1,5.51,-11.942,-11.658,20.554,22.538],[1,6.35,-11.942,-11.658,20.554,22.538],[1,7.61,-11.942,-11.658,20.554,22.538],[0,17.841,.008,2.392,-7.108,-6.873],[0,17.956,.008,2.392,-7.108,-6.873],[0,17.105,.008,2.392,.008,.242],[0,17.47,.008,2.392,.008,.242],[1,0,3.008,4.815,14.118,14.425],[2,-10.543,11.713,13.196,7.518,7.892],[2,0,9.188,10.152,2.138,2.713],[0,13.204,2.748,5.142,-10.782,-10.551],[0,11.82,2.748,5.142,-10.782,-10.551],[0,12.13,2.748,5.142,-10.782,-10.551],[0,12.85,2.748,5.142,-10.782,-10.551],[2,-1.499,10.089,10.321,5.518,7.892],[2,-1.2,10.089,10.321,5.518,7.892],[0,11.706,.008,2.392,-10.782,-10.551],[0,13.204,5.518,7.892,-10.782,-10.551],[0,11.82,5.518,7.892,-10.782,-10.551],[0,12.13,5.518,7.892,-10.782,-10.551],[0,12.85,5.518,7.892,-10.782,-10.551],[2,0,15.028,16.033,2.174,2.719],[0,17.445,.008,2.392,-10.787,-10.558],[0,15.944,2.748,5.142,-10.787,-10.559],[0,17.331,2.748,5.142,-10.787,-10.559],[0,16.15,2.748,5.142,-10.787,-10.559],[0,16.87,2.748,5.142,-10.787,-10.559],[1,2.74,-5.503,-4.42,5.738,6.242],[0,15.944,5.518,7.892,-10.787,-10.559],[0,17.331,5.518,7.892,-10.787,-10.559],[0,16.15,5.518,7.892,-10.787,-10.559],[0,16.87,5.518,7.892,-10.787,-10.559],[0,5.93,2.108,2.641,-6.947,-5.933],[2,-10.795,15.952,17.323,4.748,5.142],[2,-10.551,15.952,17.323,4.748,5.142],[2,-10.79,11.828,13.196,4.748,5.142],[2,-8.459,13.212,13.436,2.748,5.142],[2,-8.459,15.712,15.936,2.748,5.142],[2,-7.449,13.212,13.436,2.748,5.142],[2,-7.449,15.712,15.936,2.748,5.142],[2,-7.136,13.212,13.436,2.748,5.142],[2,-7.136,14.462,14.686,2.748,5.142],[0,6.25,2.748,5.142,-5.743,-5.519],[0,23.67,2.748,5.142,-5.743,-5.519],[0,16.035,2.748,5.142,-5.743,-5.519],[0,16.81,2.748,5.142,-5.743,-5.519],[0,18.409,2.748,5.142,-5.743,-5.519],[0,19.184,2.748,5.142,-5.743,-5.519],[0,20.034,2.748,5.142,-5.743,-5.519],[0,20.919,2.748,5.142,-5.743,-5.519],[2,-7.136,14.442,14.666,.008,2.392],[2,-.3,14.442,14.666,.008,2.392],[0,23.67,.008,2.392,-5.723,-5.499],[0,9.41,.008,2.392,-5.743,-5.519],[0,10.42,.008,2.392,-5.743,-5.519],[0,14.843,.008,2.392,-5.723,-5.499],[0,15.653,.008,2.392,-5.723,-5.499],[0,20.166,.008,2.392,-5.723,-5.499],[0,21.051,.008,2.392,-5.723,-5.499],[2,-8.459,13.212,13.436,5.518,7.892],[2,-8.459,15.712,15.936,5.518,7.892],[2,-7.449,13.212,13.436,5.518,7.892],[2,-7.449,15.712,15.936,5.518,7.892],[0,6.25,5.518,7.892,-5.743,-5.519],[0,13.444,5.518,7.892,-7.368,-7.144],[0,15.704,5.518,7.892,-7.368,-7.144],[0,8.669,5.518,7.892,-5.743,-5.519],[0,9.562,5.518,7.892,-5.743,-5.519],[0,6.25,5.518,7.892,-5.983,-5.759],[0,4.43,2.748,5.142,-8.672,-8.451],[2,0,10.158,10.402,2.748,4.908],[2,-7.136,12.96,13.177,.008,2.392],[2,-7.251,12.96,13.177,.008,2.392],[2,-10.795,15.952,17.323,7.518,7.892],[2,-10.551,15.952,17.323,7.518,7.892],[2,-10.79,11.828,13.196,7.518,7.892],[1,2.74,-1.962,-.008,4.488,4.748],[2,-8.984,9.602,9.842,2.748,4.832],[2,0,14.118,14.302,.008,2.713],[0,5.93,4.898,5.356,-3.147,-2.063],[2,-3.775,10.682,14.446,5.011,5.142],[2,-3.635,10.682,14.446,5.011,5.142],[1,2.74,-6.353,-3.423,4.254,4.422],[1,2.4,.008,2.992,17.478,17.642],[2,-11.65,15.712,15.916,.008,2.392],[2,-7.116,15.712,15.916,.008,2.392],[0,5.93,2.748,5.356,-.232,-.05],[2,-8.958,.05,.232,2.748,5.356],[2,0,10.418,10.577,4.924,7.892],[1,5.51,-11.942,-11.658,18.904,20.538],[2,-9,5.748,5.922,.008,2.641],[2,-3.311,8.349,8.775,1.656,2.731],[1,2.721,.008,2.992,14.483,14.636],[2,-10.795,15.952,16.142,2.748,5.142],[2,-10.551,15.952,16.142,2.748,5.142],[1,0,-2.986,-2.072,5.748,6.242],[2,-10.795,15.952,16.142,5.518,7.892],[2,-10.551,15.952,16.142,5.518,7.892],[0,6.25,.008,2.731,-7.128,-6.963],[2,0,10.158,10.321,2.748,5.502],[2,4.5,13.914,14.102,.008,2.392],[2,-.24,5.738,5.922,2.748,5.142],[2,-8.8,5.738,5.922,2.748,5.142],[2,.061,14.118,14.302,.008,2.392],[2,2.149,14.118,14.302,.008,2.392],[2,2.635,14.118,14.302,.008,2.392],[0,6.25,6.358,6.712,-11.942,-10.71],[2,-.24,.05,.232,2.748,5.142],[0,0,2.748,5.142,-.232,-.05],[0,1.025,2.748,5.142,-.232,-.05],[0,3.424,2.748,5.142,-.232,-.05],[0,15.944,2.748,5.142,-7.441,-7.259],[1,0,-.292,2.95,17.293,17.427],[2,-5.845,3.202,3.392,.008,2.292],[1,4.13,-.232,-.05,1.033,3.416],[1,4.86,-.232,-.05,1.033,3.416],[2,0,10.2,10.36,.008,2.713],[0,5.73,2.658,5.142,-8.672,-8.498],[0,4.496,2.658,5.142,-8.672,-8.498],[0,5.664,2.658,5.142,-8.672,-8.498],[2,-3.181,8.349,9.218,1.895,2.392],[2,-3.311,8.349,9.218,1.895,2.392],[0,6.25,.008,2.731,-5.917,-5.759],[2,-7.231,21.383,21.561,.008,2.392],[2,-7.116,21.383,21.561,.008,2.392],[1,0,-8.992,-5.708,3.408,3.537],[1,2.74,-6.642,-5.808,5.738,6.242],[0,4.246,2.657,5.142,-1.962,-1.794],[2,0,14.483,14.636,.008,2.713],[1,2.74,-8.619,-6.185,3.727,3.895],[0,8.203,.008,2.392,-3.173,-3.002],[0,8.318,.008,2.392,-3.173,-3.002],[2,-9.285,15.952,17.323,4.848,5.142],[2,-9.17,15.952,17.323,4.848,5.142],[0,15.83,4.848,5.142,-7.128,-5.759],[0,4.43,2.748,5.142,-6.353,-6.185],[0,5.73,2.748,5.142,-1.962,-1.794],[2,-3.415,4.254,4.422,2.748,5.142],[2,-2.351,4.254,4.422,2.748,5.142],[0,17.65,2.408,2.542,.008,2.992],[1,2.74,-10.782,-10.551,11.713,13.436],[1,0,-10.782,-10.551,11.714,13.436],[2,-5.925,5.748,5.922,.008,2.292],[2,-6.955,5.748,5.922,.008,2.292],[2,-.365,5.748,5.922,.008,2.292],[2,-9,.768,1.752,2.238,2.641],[1,0,-10.787,-10.558,15.712,17.437],[1,4.942,3.183,4.467,14.118,14.425],[1,2.74,-10.787,-10.559,15.712,17.438],[1,5.51,-10.787,-10.559,15.712,17.438],[2,-7.116,17.964,18.129,.008,2.392],[1,0,-.292,-.008,16.049,17.427],[2,4.5,10.02,10.184,.008,2.392],[2,4.5,10.376,10.54,.008,2.392],[2,-8.037,8.152,8.315,2.748,5.142],[0,17.841,2.108,2.392,-7.108,-5.739],[0,17.956,2.108,2.392,-7.108,-5.739],[2,4.5,10.2,10.36,.008,2.392],[1,2.74,-8.792,-8.045,5.738,6.242],[1,2.74,-2.047,-.008,5.738,5.922],[1,0,2.643,2.95,14.118,15.327],[0,5.93,2.748,5.356,-8.95,-8.808],[2,-5.731,14.682,14.835,.008,2.392],[2,-5.491,14.682,14.835,.008,2.392],[0,17.65,2.558,2.713,.668,2.992],[1,0,-.292,-.008,10.168,11.434],[2,-7.136,21.427,21.577,2.748,5.142],[2,-7.251,21.427,21.577,2.748,5.142],[2,-3.311,8.791,9.218,1.895,2.731],[1,0,-5.743,-5.519,12.518,14.102],[1,2.74,-5.743,-5.519,16.818,18.401],[1,0,-8.992,-6.963,5.748,5.922],[2,-.365,.373,.527,.008,2.292],[0,8.203,2.108,2.392,-3.173,-1.946],[1,5.51,-9.686,-8.467,5.958,6.242],[0,7.36,1.163,1.322,-5.499,-3.322],[1,1.23,-8.992,-8.643,.768,1.752],[1,1.23,-8.992,-8.643,4.278,5.262],[1,2.23,-8.992,-8.643,.768,1.752],[1,2.23,-8.992,-8.643,4.278,5.262],[1,0,2.643,2.95,16.493,17.6],[2,-7.897,8.152,8.315,2.748,4.832],[1,0,-.357,-.008,4.764,5.732],[0,9.32,2.40075,2.731,-4.348,-3.326],[2,-7.136,15.952,16.092,2.748,5.142],[2,-7.251,15.952,16.092,2.748,5.142],[0,9.32,2.408,2.731,-5.503,-4.47],[2,0,17.658,19.699,2.558,2.719],[0,11.705,4.848,5.142,-11.642,-10.551],[0,11.82,4.848,5.142,-11.642,-10.551],[1,2.74,-.292,-.008,13.568,14.686],[2,-9,4.438,5.262,2.238,2.623],[1,5.51,-11.942,-11.658,22.554,23.662],[2,-3.181,8.349,8.775,1.656,2.392],[1,2.74,-4.404,-3.783,5.738,6.242],[2,-.042,3.97,4.107,.008,2.292],[1,4.942,3.183,4.815,14.2345,14.425],[1,4.84,-11.942,-11.658,17.804,18.888],[1,3.58,-11.942,-11.658,17.804,18.888],[1,5.51,-11.942,-11.658,17.804,18.888],[1,6.35,-11.942,-11.658,17.804,18.888],[1,7.61,-11.942,-11.658,17.804,18.888],[1,4.84,-11.942,-11.658,10.196,11.28],[1,3.58,-11.942,-11.658,10.196,11.28],[1,4.84,-11.942,-11.658,7.441,8.525],[1,3.58,-11.942,-11.658,7.441,8.525],[1,5.51,-11.942,-11.658,7.441,8.525],[1,6.35,-11.942,-11.658,7.441,8.525],[1,7.61,-11.942,-11.658,7.441,8.525],[1,5.51,-7.083,-5.999,5.958,6.242],[1,6.72,-7.083,-5.999,5.958,6.242],[1,7.63,-7.083,-5.999,5.958,6.242],[1,4.89,-3.147,-2.063,5.958,6.242],[0,8.318,2.188,2.392,-3.303,-1.831],[0,11.705,7.618,7.892,-11.642,-10.551],[0,11.82,7.618,7.892,-11.642,-10.551],[1,2.13,-.292,-.008,11.45,12.502],[2,-8.635,3.408,3.537,.008,2.292],[2,-5.845,3.408,3.537,.008,2.292]]};function ph(i){let e=ul.hash===i,t=new lt,n=new Xn,s=new V(1/0,1/0,1/0),r=[0,0,0],a=ul.platten.map(([g,_,u,d,x,y])=>({a:g,b:(g+1)%3,c:(g+2)%3,d:_,u,U:d,v:x,V:y,flaeche:(d-u)*(y-x),abstand:0,richtung:0,links:0,rechts:0,oben:0,unten:0,wichtigkeit:0})),o=[],l=new Float64Array(6),c=!1,h=(g,_,u)=>Math.max(0,_-g,g-u);function p(g,_){if(n.setFromProjectionMatrix(t.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)),c=_&&e,!(!c||s.equals(g.position))){s.copy(g.position),s.toArray(r),o.length=0;for(let u of a){let d=u.d-r[u.a],x=Math.abs(d);if(x<.105||x>6.65)continue;let y=r[u.b],b=r[u.c],A=h(y,u.u,u.U),T=h(b,u.v,u.V),E=x*x+A*A+T*T;E>47||E>u.flaeche*26||(u.abstand=x,u.richtung=d<0?-1:1,u.links=(u.u-y)/x,u.rechts=(u.U-y)/x,u.unten=(u.v-b)/x,u.oben=(u.V-b)/x,u.wichtigkeit=Math.min(16,u.flaeche)*x/((.34+E)*Math.sqrt(1+E)),o.push(u))}o.sort((u,d)=>d.wichtigkeit-u.wichtigkeit),o.length>84&&(o.length=84)}}function f(g){let _=!1;for(let A=0;A<o.length;A++){let T=o[A],E=T.a,I=T.b,S=T.c,M=T.richtung===1?l[E]:-l[E+3];if(M<=T.abstand)continue;let P=T.richtung===1?l[E+3]:-l[E];if(!(l[I]<T.links*(T.links>0?P:M)||l[I+3]>T.rechts*(T.rechts<0?P:M))){if(l[S]>=T.unten*(T.unten>0?P:M)&&l[S+3]<=T.oben*(T.oben<0?P:M))return!0;_=!0}}if(g<=0||!_)return!1;let u=0;for(let A=1;A<3;A++)l[A+3]-l[A]>l[u+3]-l[u]&&(u=A);let d=l[u],x=l[u+3],y=.5*(d+x);l[u+3]=y;let b=f(g-1);return l[u+3]=x,b?(l[u]=y,b=f(g-1),l[u]=d,b):!1}return{neufassung:p,sichtbar:(g,_=0)=>n.intersectsBox(g)?c?(l[0]=g.min.x-s.x,l[1]=g.min.y-s.y,l[2]=g.min.z-s.z,l[3]=g.max.x-s.x,l[4]=g.max.y-s.y,l[5]=g.max.z-s.z,!f(_)):!0:!1}}var mh={bereiche:[["Gartenzimmer","UG","Kinderzimmer","P19"],["Sport","UG","Training und G\xE4ste-WC","P21"],["Ruhe","UG","Sauna","P22"],["Salon","EG","Salon","P07"],["Essen","EG","Tafel und Theke","P09"],["Eingang","EG","Diele","P06"],["Eltern","UG","Elternzimmer","P14"],["Ankleide","UG","Ankleide","P15"],["Elternbad","UG","Elternbad und Dusche","P16"],["Au\xDFen","GA","Terrasse und Garten","P02"],["Kinderbad","UG","Kinderbad","P20"],["Nebenr\xE4ume","UG","Hauswirtschaft und Lager","P28"],["Garage","EG","Garage und Werkbank","P34"],["Sekret\xE4r","UG","Schreib- und Schminkplatz","P23"],["K\xFCche","EG","K\xFCche und Back Kitchen","P10"],["Treppe","EG","Treppe ins Gartengeschoss","P12"],["Hof","GA","Tor und Eingang","P04"],["Fassade","GA","Gartenfassade und Dach","P01"],["WC","UG","Separates WC","P16"],["Geh\xF6lze","GA","Obstbaum","P25"]]};var{bereiche:dl}=mh,fl=dl.map(i=>i[0]),Ks=["Salon","Essen","S\xFCdglas","Gartenzimmer","Sport","Eltern","Elternbad"],gh=Object.fromEntries(dl.map(i=>[i[0],i[1]])),_h=Object.fromEntries(dl.map(i=>[i[0],i[2]]));function xh(i,e){let t=Sl(i,e);return n=>t(n.sitze)}var Tp=`
attribute vec4 info;
varying vec2 vHolz;
varying float vNah;
flat out int vStoff;
`,Ep=`
varying vec2 vHolz;
varying float vNah;
flat in int vStoff;
uniform highp sampler3D mischfeld;
uniform highp sampler2DArray farbkarte;
uniform highp sampler2DArray reliefkarte;
#ifdef SPIEGEL
uniform highp sampler2DArray silberkarte;
uniform float silberstufe;
// Raumfeste, vorab aufgenommene Halbkugeln. Auf den jeweils gegen\xFCberliegenden
// Einbau projizieren. Alle Zahlen beziehen sich auf die Hauskoordinaten.
vec3 umraum(vec3 p,vec3 r,vec3 grund,float abend){
  vec3 ort;vec2 vor;float tiefe;float idx;
  if(p.z>2.55){ort=vec3(5.678,5.751,3.917);vor=vec2(-1.,0.);tiefe=1.27;idx=0.;}
  else if(p.x<1.){ort=vec3(.511,6.674,1.591);vor=vec2(1.,0.);tiefe=2.65;idx=3.;}
  else if(p.x<5.){ort=vec3(4.55,-2.35,1.344);vor=vec2(1.,0.);tiefe=4.81;idx=5.;}
  else if(p.x<6.){ort=vec3(5.675,7.808,1.157);vor=vec2(-1.,0.);tiefe=1.59;idx=2.;}
  else if(p.x<9.){ort=vec3(7.451,3.037,1.592);vor=vec2(0.,-1.);tiefe=1.03;idx=4.;}
  else if(p.x<12.){ort=vec3(11.36,3.37,1.21);vor=vec2(1.,0.);tiefe=2.41;idx=6.;}
  else if(p.x<13.6){ort=vec3(12.555,5.385,1.475);vor=vec2(0.,-1.);tiefe=3.38;idx=8.;}
  else if(p.y<0.){ort=vec3(14.478,-1.882,1.663);vor=vec2(1.,0.);tiefe=2.61;idx=7.;}
  else{ort=vec3(14.299,3.96,1.484);vor=vec2(-1.,0.);tiefe=3.025;idx=1.;}
  float f=dot(r.xy,vor);
  if(f<=.022)return grund;
  float boden=p.z>2.55?2.65:0.;
  float bruch=(r.z>0.?boden+2.419-p.z:p.z-boden)/max(abs(r.z),.011);
  vec3 d=normalize(p-ort+r*max(.1,min(tiefe/f,bruch)));
  vec2 uv=vec2(.5)+vec2(atan(dot(d.xy,vec2(vor.y,-vor.x)),max(.01,dot(d.xy,vor))),-asin(clamp(d.z,-1.,1.)))*.318309886;
  vec3 tag=textureLod(silberkarte,vec3(uv,idx*2.),silberstufe).rgb;
  vec3 nacht=textureLod(silberkarte,vec3(uv,idx*2.+1.),silberstufe).rgb;
  vec3 licht=mix(tag,nacht,abend);
  float k=dot(licht,vec3(.2126,.7152,.0722));
  licht=mix(vec3(k),licht,.71)*vec3(.92,.98,1.);
  return mix(grund,licht,.74*smoothstep(0.,.34,f));
}
#endif
uniform highp sampler2D kartei;
uniform highp sampler2D nahschatten;
uniform highp sampler3D lichtfeld;
uniform vec3 ursprung;
uniform vec3 teilung;
uniform vec4 schaltung;
uniform vec2 belichtung;
uniform vec3 regler[10];
uniform float takt;
vec3 wohnlicht(vec3 p){
 int id=9;
 if(p.z>-.025&&p.z<2.445){
   if(p.x>.282&&p.x<5.86&&p.y>.07&&p.y<8.97)id=0;
   else if(p.x>4.25&&p.x<17.6&&p.y> -4.8&&p.y<11.82){
     if(p.y<.15)id=p.x<9.824?1:(p.x<14.21?6:8);
     else if(p.y<2.65&&p.x>14.55)id=8;
     else if(p.y<2.04&&p.x>10.614)id=7;
     else id=2;
   }
 } else if(p.z>2.52&&p.z<5.215){
   if(p.x>3.64&&p.x<14.629&&p.y>-4.75&&p.y<11.83){
     if(p.y<.18)id=(p.x<9.824)?3:4;
     else id=(p.x<10.55||p.y>5.62)?5:4;
   }

 }
 return regler[id];
}
`,vh=`
bool istUG=schaltung.x<.239;
float grenze=pHaus.y<-.002?14.519:14.6955;
if(istUG&&pHaus.y>7.1356)grenze=pHaus.y>7.251?9.425:10.952;
if(pHaus.y>12.035||(!istUG&&pHaus.y>11.59&&pHaus.x>13.43&&pHaus.z>5.15))discard;
if(istUG&&pHaus.y<2.704)grenze=(pHaus.y<.001?17.688:17.552);
if(!istUG&&pHaus.y>7.376)grenze=13.4445;if(!istUG&&pHaus.y>9.001&&pHaus.x<5.949)discard;
if(pHaus.x>grenze || (istUG&&pHaus.x>10.952&&pHaus.y>5.7514&&pHaus.y<7.1356))discard;
`,Ap=`
vec4 basis=texelFetch(kartei,ivec2(vStoff,0),0);
vec4 eigenschaft=texelFetch(kartei,ivec2(vStoff,1),0);
vec4 sonder=texelFetch(kartei,ivec2(vStoff,2),0);
vec3 positionW=(-vViewPosition)*mat3(viewMatrix)+cameraPosition;
vec3 pHaus=positionW.xzy*vec3(1.,-1.,1.);
vec3 lichtwahl=wohnlicht(pHaus);
vec2 dxH=dFdx(vHolz);
vec2 dyH=dFdy(vHolz);
bool muster=eigenschaft.x>=0.;
vec3 albedo=basis.rgb;
if(muster){
 vec4 probe=textureGrad(farbkarte,vec3(vHolz,eigenschaft.x),dxH,dyH);
 albedo*=probe.rgb;
}
albedo*=mix(vec3(1.),vec3(.613,.831,.889),sonder.w);
float blatt=sonder.x;
bool frisch=sonder.z>.5&&vNah<.994;
if(frisch){
  float ader=1.-smoothstep(.0065,.023+max(abs(dxH.y),abs(dyH.y)),abs(vHolz.y));
  float falz=abs(vHolz.y)*.085;
  float trieb=vHolz.x<-.3?.186:(.372+1.29*vNah);
  albedo*=vec3(.924,.973,.765)*trieb*(1.-falz+ader*.192);
}
diffuseColor=vec4(albedo,basis.a);
float leuchtet=eigenschaft.w;
totalEmissiveRadiance=albedo*leuchtet*(.8+.51*schaltung.y)+albedo*blatt*vec3(.125,.137,.095)*(1.-.93*schaltung.y);
`,Cp=`
vec3 pxH=dFdx(-vViewPosition),pyH=dFdy(-vViewPosition);
if(muster && schaltung.w>.01){
 vec3 h0=cross(pyH,normal),h1=cross(normal,pxH);
 vec3 hU=h0*dxH.x+h1*dyH.x,hV=h0*dxH.y+h1*dyH.y;
 vec3 nm=textureGrad(reliefkarte,vec3(vHolz,eigenschaft.x),dxH,dyH).xyz*2.-1.;
 float normH=inversesqrt(max(dot(hU,hU),dot(hV,hV))+1.e-15);
 normal=normalize(normal*max(.65,nm.z)+(hU*nm.x+hV*nm.y)*normH*sonder.y*schaltung.w*(.26+.74*smoothstep(.16,.92,abs(dot(normal,normalize(vViewPosition))))));
}
#ifdef BAD_WASSER
vec2 wpos=positionW.xz;
vec3 welle=vec3(.084*sin(wpos.x*8.6+takt)+.053*cos(dot(wpos,vec2(24.1,19.8))-takt*2.),0.,
 .072*sin(wpos.y*21.1-takt*1.6)+.067*cos(dot(wpos,vec2(11.,-9.8))+takt*2.3));
normal=normalize(normal+mat3(viewMatrix)*welle);
#endif
`,Rp=`
vec3 wr=nonPerturbedNormal*mat3(viewMatrix);
vec3 posL=pHaus+wr.xzy*vec3(.144,-.144,.144);
vec3 ug=(posL-ursprung)*teilung;
vec3 nahe=min(ug,1.-ug);
float gewicht=schaltung.x*smoothstep(.002,.029,min(nahe.x,min(nahe.y,nahe.z)));
vec4 l=texture(lichtfeld,ug);
float sky=smoothstep(.25,.92,l.r);
float taglicht=smoothstep(.018,.50,l.r);
float gegend=1.-.39*smoothstep(.222,.85,l.b);
float anteil=texture(mischfeld,ug).r*1.7;
float lampe=l.g*l.g,kunst=lampe*anteil;
float rest=anteil*smoothstep(.0,.09,lampe);
float fenster=l.a*l.a;
vec3 rueck=vec3(1.,.578,.29);
vec3 weissL=vec3(.377,.321,.268)+taglicht*vec3(.555,.598,.645);
weissL*=lichtwahl.z;
weissL+=rueck*(rest*.093+.877*kunst)+vec3(.434,.436,.449)*fenster*lichtwahl.z;
weissL=mix(weissL,vec3(1.)+rueck*kunst*.32,sky);
vec3 blauL=vec3(.205,.269,.36)+vec3(.7,.72,.85)*sky;
vec3 warmL=vec3(1.,.574,.306)*(rest*.24+kunst*8.85);
vec3 nachtL=blauL+warmL;
vec3 lichtfarbe=mix(vec3(1.),mix(weissL,nachtL,schaltung.y)*gegend,gewicht);
float ao=frisch?1.:mix(.248,1.,vNah);
if(frisch){
 float streu=(.035+.11*abs(wr.y))*(1.-schaltung.y*.951);
 totalEmissiveRadiance+=albedo*vec3(.93,1.,.52)*streu;
}
if(wr.y>.52&&schaltung.z>.001&&pHaus.x>0.&&pHaus.x<18.){
   vec2 zt=vec2(pHaus.x,pHaus.y+5.)/vec2(18.,17.);
   float a=1.;
   if(pHaus.y> -5.&&pHaus.y<12.){
     vec3 feld=texture(nahschatten,zt).rgb;
     if(abs(pHaus.z)<.024)a=feld.r;
     if(abs(pHaus.z-2.74)<.023||(pHaus.x<5.94&&pHaus.z<2.745&&pHaus.z>2.616))a=feld.g;
   }
   if(pHaus.y< -4.89&&pHaus.y> -21.99&&pHaus.z<.04&&pHaus.z>-.14)a=texture(nahschatten,zt+vec2(0.,1.)).a;
   ao*=mix(1.,max(.19,a*a*.55+a*.45),schaltung.z);
}
vec3 faktorL=lichtfarbe*ao;
// Durchs Fenster darf das unverschattete Au\xDFenpanorama die Gestalt des
// Sonnenflecks nicht \xFCberstrahlen. Nur der echte Schattenpass zeichnet ihn.
// Tiefe R\xE4ume behalten mehr Streulicht. Der Himmel im Garten bleibt gleich.
float innen=belichtung.x*gewicht*(1.-smoothstep(.28,.855,l.r));
float wohnraum=belichtung.x*(1.-smoothstep(4.502,4.856,-pHaus.y))*smoothstep(-.18,.02,pHaus.z)*(1.-smoothstep(4.98,5.356,pHaus.z));
wohnraum*=smoothstep(.19,.38,pHaus.x)*(1.-smoothstep(14.156,14.419,pHaus.x))*(1.-smoothstep(5.58,5.78,pHaus.y));
float rand=1.-smoothstep(.066,.431,l.r);
float hell=innen*smoothstep(.043,.332,l.r);
reflectedLight.indirectDiffuse*=faktorL*(1.+.278*innen-.084*hell+wohnraum*(.787-.453*rand))*mix(vec3(1.),vec3(1.048,.995,.898),wohnraum);
reflectedLight.indirectSpecular*=sqrt(max(vec3(.012),faktorL))*(.86+.14*sky)*(1.-.221*innen-.142*hell);
reflectedLight.directDiffuse*=mix(1.,ao,.38)*lichtwahl.y*(1.+innen*belichtung.y+wohnraum*1.86);
reflectedLight.directSpecular*=lichtwahl.y*(1.+1.49*innen);
`,Pp=`
float ecke=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
#ifdef FENSTER
float aGlas=diffuseColor.a;
diffuseColor.a=clamp(aGlas*.65+ecke*.21,.043,.67);
if(aGlas<.18){
   // Get\xF6ntes Glas mit kontinuierlicher Fresnel-Kante und Himmelslicht.
   vec3 rNeb=reflectedLight.directSpecular+reflectedLight.indirectSpecular*2.8;
   outgoingLight=(outgoingLight*.124+rNeb)*vec3(.85,.934,1.);
   diffuseColor.a=.051+.19*ecke;
}else{
   outgoingLight=mix(outgoingLight,vec3(.39,.402,.417)*(1.-schaltung.y*.74),.047);
}
#endif
#ifdef SPIEGEL
// Satiniertes Silber. Die weiche T\xF6nung bleibt ohne zweite Kamera ortsfest.
vec3 refl=reflect(normalize(positionW-cameraPosition),wr);
float horizont=smoothstep(-.62,.53,refl.y);
float glanz=smoothstep(.24,.99,dot(refl,normalize(vec3(.52,.55,.65))));
float hoeheSpiegel=smoothstep(.45,2.28,mod(positionW.y,2.74));
vec3 silber=mix(vec3(.245,.194,.146),vec3(.793,.794,.808),.66*horizont+.34*hoeheSpiegel);
silber+=vec3(.16,.153,.143)*glanz+ecke*.038;
vec3 grundSpiegel=mix(silber*basis.rgb*(1.-.73*schaltung.y),min(outgoingLight,vec3(1.31)),.16);
outgoingLight=silberstufe<0.||schaltung.z<.5?grundSpiegel:umraum(pHaus,refl.xzy*vec3(1.,-1.,1.),grundSpiegel,schaltung.y);
#endif
#ifdef BAD_WASSER
diffuseColor.a=.735+.171*ecke;
outgoingLight*=vec3(.174,.54,.546);
#endif
`,Et=i=>({value:i});async function yh(i,e=!1,t){let n=r=>r===1?e?448:896:e?224:448;async function s(r){let a=n(r),o=document.createElement("canvas");o.width=o.height=a;let l=o.getContext("2d",{willReadFrequently:!0,alpha:!1}),c=new Uint8Array(4*a*a*i.length);for(let p=0;p<i.length;p++){let f=new Image,m=URL.createObjectURL(new Blob([i[p][r]],{type:"image/jpeg"}));try{f.src=m,await f.decode()}finally{URL.revokeObjectURL(m)}l.drawImage(f,0,0,a,a),c.set(l.getImageData(0,0,a,a).data,p*4*a*a)}let h=new Hn(c,a,a,i.length);return h.minFilter=hn,h.magFilter=ft,h.anisotropy=Math.min(e?4:8,t.capabilities.getMaxAnisotropy()),h.generateMipmaps=!0,h.wrapS=h.wrapT=ri,r===1&&(h.colorSpace=Ct),h.needsUpdate=!0,h}return await Promise.all([s(1),s(2)])}async function Mh(i,e,t){let n=t?128:256,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d",{alpha:!1,willReadFrequently:!0}),a=new Uint8Array(4*n*n*e.length),o=0;for(let[c,h]of e.entries()){let p=URL.createObjectURL(new Blob([i.subarray(o,o+h)],{type:"image/jpeg"}));try{let f=new Image;f.src=p,await f.decode(),r.drawImage(f,0,0,n,n),a.set(r.getImageData(0,0,n,n).data,c*4*n*n)}finally{URL.revokeObjectURL(p)}o+=h}if(o!==i.length)throw Error("Reflexionsfelder unvollst\xE4ndig.");let l=new Hn(a,n,n,e.length);return l.colorSpace=Ct,l.generateMipmaps=!0,l.minFilter=hn,l.magFilter=ft,l.needsUpdate=!0,l}async function bh({w:i,h:e,karten:t}){let n=async s=>{let r=s,a=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip")),o=new Uint8Array(await new Response(a).arrayBuffer());if(o.length!==i*e*3)throw Error("Unvollst\xE4ndiges Himmelsbild.");let l=new Uint16Array(4*i*e),c=Uint16Array.from({length:256},(f,m)=>Wi.toHalfFloat(3.7*(m/255)**2)),h=Wi.toHalfFloat(1);for(let f=0,m=0;m<o.length;m+=3,f+=4)l[f]=c[o[m]],l[f+1]=c[o[m+1]],l[f+2]=c[o[m+2]],l[f+3]=h;let p=new oi(l,i,e,St,un);return p.mapping=$i,p.colorSpace=En,p.minFilter=p.magFilter=ft,p.wrapS=ri,p.needsUpdate=!0,p};return await Promise.all(t.map(n))}var pl={Gartenzimmer:"beide",Sport:"beide",Salon:"beide",Essen:"beide",S\u00FCdglas:"beide",Eingang:"",Eltern:"beide",Elternbad:"stoff",Au\u00DFen:""};function Ip(i){i.reflexTag=Et(null),i.reflexAbend=Et(null);let e=new Ut({uniforms:i,side:kt,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 info;
   varying vec3 pos;
   varying vec3 norm;
   flat out int stoff;
   void main(){
     vec4 p=modelMatrix*vec4(position,1.);
     pos=p.xyz;
     norm=mat3(modelMatrix)*normal;
     stoff=int(info.x+.5);
     gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`varying vec3 pos;
   varying vec3 norm;
   flat in int stoff;
   uniform sampler2D kartei;
   uniform sampler2D reflexTag;
   uniform sampler2D reflexAbend;
   uniform vec4 schaltung;
   void main(){
     vec4 farbe=texelFetch(kartei,ivec2(stoff,0),0);
     vec3 n=normalize(norm);
     vec3 weg=normalize(pos-cameraPosition);
     vec3 r=reflect(weg,n);
     float f=clamp(1.-abs(dot(n,weg)),0.,1.);
     float k=f*f*f;
     float nacht=schaltung.y;
     vec2 uv=vec2(.5+atan(r.z,r.x)*.159154943,.5+asin(clamp(r.y,-1.,1.))*.318309886);
     vec3 himmel=texture2D(reflexTag,uv).rgb;
     vec3 abend=texture2D(reflexAbend,uv).rgb;
     float draussen=smoothstep(-.125,.78,-weg.z);
     vec3 luft=mix(himmel*.37,abend*vec3(.16,.19,.24),nacht);
     vec3 reflex=luft*(.205+.302*draussen)+vec3(.033,.031,.031)*(1.-.51*nacht);
     float a=.027+.156*k+.008*draussen;
     if(farbe.a>.18){
       a=clamp(farbe.a*.59+k*.22,.077,.71);
       reflex=farbe.rgb*vec3(.64,.645,.67)*(1.-.84*nacht)+luft*.22;
     }
     gl_FragColor=vec4(reflex,a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`});return e.name="glas",e.forceSinglePass=!0,e}function Sh(i,e,t){let{s:n,atlas:s,feld:r,anzahl:a,mass:o}=i,l=new Rn(i.mix,...i.rasterMix);l.type=Nt,l.format=Gs,l.minFilter=l.magFilter=ft,l.generateMipmaps=!1,l.needsUpdate=!0;let[c,h]=e,p=new Float32Array(256*12);n.mats.forEach(([A,T,E,I,S,M,P],N)=>{p.set(T,N*4),p.set([E,I,S,M],(256+N)*4),p.set([P,/Travertin|Muschelkalk|Stein|Wandton|Putz|Kalk/.test(A)?.21:/Furnier|Diele|Eiche/.test(A)?.365:.46,/^Laub[1-4]$/.test(A)?1:0,A==="Gras"?1:0],(2*256+N)*4)});let f=new oi(p,256,3,St,nn);f.needsUpdate=!0;let m=new oi(s,576,544,St);m.minFilter=m.magFilter=ft,m.needsUpdate=!0;let g=new Rn(r,...a);g.type=Nt,g.format=St,g.minFilter=g.magFilter=ft,g.needsUpdate=!0;let _={silberkarte:Et(null),silberstufe:Et(-1),kartei:Et(f),farbkarte:Et(c),reliefkarte:Et(h),nahschatten:Et(m),lichtfeld:Et(g),ursprung:Et(new V(...o)),teilung:Et(new V(...a.map(A=>1/(A*o[3])))),schaltung:Et(new pt(1,0,1,1)),belichtung:Et(new $e),regler:Et(fl.slice(0,10).map(()=>new V(1,1,1))),takt:Et(.8),mischfeld:Et(l)},u=new Yi({depthPacking:Da,side:kt});u.customProgramCacheKey=()=>"planGrenzen",u.onBeforeCompile=A=>{A.uniforms.schaltung=_.schaltung,A.vertexShader=`varying vec3 pHaus;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 pHaus=(modelMatrix*vec4(transformed,1.)).xzy*vec3(1.,-1.,1.);`),A.fragmentShader=`varying vec3 pHaus;uniform vec4 schaltung;
`+A.fragmentShader.replace("#include <clipping_planes_fragment>",vh)};let d={},x={};for(let A of["solid","glas","wasser","voile","spiegel"])for(let T of[!1,!0]){let E=(T?x:d)[A]=new Ds({color:16777215,side:kt});E.name=A,E.transparent=["glas","wasser","voile"].includes(A),E.depthWrite=!E.transparent,E.forceSinglePass=!0,E.shadowSide=kt;let I={glas:"FENSTER",spiegel:"SPIEGEL",wasser:"BAD_WASSER"}[A];E.defines=Object.assign({},E.defines,I?{[I]:1}:{}),E.customProgramCacheKey=()=>A+(T?"Schnitt":""),E.onBeforeCompile=S=>{Object.assign(S.uniforms,_),S.vertexShader=Tp+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vHolz=uv*exp2(-info.z);
     vStoff=int(info.x+.5);
     vNah=info.y/255.;`),S.fragmentShader=Ep+S.fragmentShader.replace("#include <color_fragment>",Ap+(T?vh:"")).replace("#include <roughnessmap_fragment>","float roughnessFactor=eigenschaft.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor=eigenschaft.z;").replace("#include <normal_fragment_maps>",Cp).replace("#include <aomap_fragment>",Rp).replace("#include <opaque_fragment>",Pp+`
#include <opaque_fragment>`)}}d.glas=Ip(_);let y=xh(n.reihen,m);return{mats:d,schnitt:x,plantiefe:u,uniforms:_,stellen:(A,T)=>{y(A);let E=_;E.schaltung.value.set(A.schnitt==="alle"?1:A.schnitt==="UG"?.238:.24,T,A.wohnen?1:0,A.qualitaet==="leicht"?.16:1),E.regler.value.forEach((I,S)=>{let M=fl[S],P=A.schutz[M]||0,N=U=>U===4?.78:U===3?.09:U===2?.17:U===1?.56:1,k=U=>U===4?.91:U===3?.42:U===2?.63:U===1?.88:1,X=U=>M==="Essen"?.624*U(P)+.376*U(A.schutz.S\u00FCdglas||0):U(P);I.set(1,X(N),X(k))})}}}var Ba=(i,e,t)=>qs.smoothstep(i,e,t),ka=(i=0,e=0,t=0)=>new V(i,e,t);function wh(i,e,t,n,s){t.uniforms.reflexTag.value=n[0],t.uniforms.reflexAbend.value=n[1];let r=new Fs(16775935,14076859,1.72),a=new zs(16772299,3.25),o=a.target;i.add(r,a,o);let l=a.shadow;a.castShadow=!0,l.mapSize.setScalar(s?1536:3072),Object.assign(l.camera,{left:-16,right:16,top:16,bottom:-16,near:.25,far:139}),l.camera.updateProjectionMatrix(),l.bias=-41e-6,l.normalBias=.019,l.radius=2.1,e.shadowMap.enabled=!0,e.shadowMap.type=Vr,e.shadowMap.autoUpdate=!1,e.toneMapping=Jr,e.outputColorSpace=Ct;let c=new je("#ece8df"),h=[],p=[];function f(x=n){let y=[];if(e.extensions.has("EXT_color_buffer_float")){let b=new ns(e);try{for(let A of x)y.push(b.fromEquirectangular(A))}catch(A){for(let T of y)T.dispose();throw A}finally{b.dispose()}}for(let b of p)b.dispose();p.splice(0,p.length,...y),h.splice(0,h.length,...y.map(b=>b.texture))}function m(x){f(x),t.uniforms.reflexTag.value=g.uniforms.mittag.value=x[0],t.uniforms.reflexAbend.value=g.uniforms.abend.value=x[1];for(let y of n)y.dispose();n.splice(0,n.length,...x)}f();let g=new Ut({side:Rt,depthWrite:!1,depthTest:!0,uniforms:{mittag:Et(n[0]),abend:Et(n[1]),nacht:Et(0)},vertexShader:"varying vec3 blick;void main(){blick=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 blick;uniform sampler2D mittag;uniform sampler2D abend;uniform float nacht;
    void main(){
      vec3 n=normalize(blick);
      vec2 uv=vec2(.5+atan(n.z,n.x)*.159154943,.5+asin(n.y)*.318309886);
      vec3 h=mix(texture2D(mittag,uv).rgb*1.17,texture2D(abend,uv).rgb*vec3(.34,.4,.54),nacht);
      gl_FragColor=vec4(h,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),_=new bt(new Ls(11,46,23),g);_.frustumCulled=!1,_.renderOrder=4,i.add(_),i.fog=new Cs(15263196,5,112);let u="";return{umstellen:x=>{let y=Si(x.monat,x.minute,x.kalendertag),b=1-Ba(y.h,-5,8),A=Ba(y.h,-.8,8),T=1-Ba(y.h,4,30),E=x.schnitt!=="alle",I=E?.04+b*.83:b,S=E?1:A,M=E?ka(9.5,3,-2.1):ka(10.7,2.25,.5);o.position.copy(M),a.position.copy(M).addScaledVector(ka(y.v[0],y.v[2],-y.v[1]),110),a.color.setRGB(1,.934-.32*T,.812-.5*T),a.intensity=S*(4.21-T*1.98),E&&(a.position.copy(M).addScaledVector(ka(-.422,1,.28).normalize(),101),a.color.setRGB(1,.935,.828),a.intensity=2.052-1.64*b),r.color.setRGB(1-.36*I,.965-.215*I,.964+.051*I),r.groundColor.setRGB(.665-.34*I,.591-.32*I,.522-.25*I),r.intensity=E?1.109-.724*b:1.458*(1-I)+.295*I,i.environment=h[I<.54?0:1]||null,i.environmentIntensity=E?.31-.184*b:.412*(1-I)+.172*I,i.fog.color.setRGB(.796-.722*I,.855-.767*I,.89-.754*I),i.fog.near=5,i.fog.far=112,c.set(b>.5?4078134:15657698),i.background=E||!x.umfeld?c:null,_.visible=!(E||!x.umfeld),g.uniforms.nacht.value=I,e.toneMappingExposure=(E?1.253+.259*b:1.282+.322*I)*x.helligkeit,t.stellen(x,I);let P=parseInt(x.qualitaet==="leicht"?1280:s?1792:x.qualitaet==="fein"?4096:3072),N=Math.min(P,e.capabilities.maxTextureSize);l.mapSize.x!==N&&(l.map?.dispose(),l.map=null,l.mapSize.setScalar(N),u=""),t.uniforms.belichtung.value.y=1.84+2.13*(1-Ba(y.h,15,41)),l.normalBias=1.665*32/N;let k=[x.modus,x.monat,x.kalendertag,x.minute,x.schnitt,x.wohnen,x.gruen,x.umfeld,x.tor,x.auto,x.tonne,x.deckel,x.schirm,...Object.values(x.schutz)].join(":");return k!==u&&S>.001&&x.schatten&&(e.shadowMap.needsUpdate=!0,u=k),a.castShadow=x.schatten,y},kuppel:_,lampe:a,himmelNeu:f,himmelTauschen:m}}var Lp=(i,e,t)=>new V(i,t,-e),Th=i=>Lp(...i),Dp=new V(0,1,0),Up=new V(1,0,0);function Np(i,e,t,n){return new Promise((s,r)=>{let a=URL.createObjectURL(new Blob([`"use strict";(()=>{var U=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",f="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",h=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),K=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var m=WebAssembly.validate(h)?t(f):t(r),p,l=WebAssembly.instantiate(m,{}).then(function(d){p=d.instance,p.exports.__wasm_call_ctors()});function t(d){for(var c=new Uint8Array(d.length),e=0;e<d.length;++e){var a=d.charCodeAt(e);c[e]=a>96?a-97:a>64?a-39:a+4}for(var b=0,e=0;e<d.length;++e)c[b++]=c[e]<60?K[c[e]]:(c[e]-60)*64+c[++e];return c.buffer.slice(0,b)}function i(d,c,e,a,b,g,j){var k=d.exports.sbrk,w=a+3&-4,v=k(w*b),F=k(g.length),x=new Uint8Array(d.exports.memory.buffer);x.set(g,F);var P=c(v,a,b,F,g.length);if(P==0&&j&&j(v,w,b),e.set(x.subarray(v,v+a*b)),k(v-k(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var s={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},W={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},n=[],o=0;function R(d){var c={object:new Worker(d),pending:0,requests:{}};return c.object.onmessage=function(e){var a=e.data;c.pending-=a.count,c.requests[a.id][a.action](a.value),delete c.requests[a.id]},c}function L(d){for(var c="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(m)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+B.name+";"+i.toString()+B.toString(),e=new Blob([c],{type:"text/javascript"}),a=URL.createObjectURL(e),b=n.length;b<d;++b)n[b]=R(a);for(var b=d;b<n.length;++b)n[b].object.postMessage({});n.length=d,URL.revokeObjectURL(a)}function V(d,c,e,a,b){for(var g=n[0],j=1;j<n.length;++j)n[j].pending<g.pending&&(g=n[j]);return new Promise(function(k,w){var v=new Uint8Array(e),F=++o;g.pending+=d,g.requests[F]={resolve:k,reject:w},g.object.postMessage({id:F,count:d,size:c,source:v,mode:a,filter:b},[v.buffer])})}function B(d){var c=d.data;self.ready.then(function(e){if(!c.id)return self.close();try{var a=new Uint8Array(c.count*c.size);i(e,e.exports[c.mode],a,c.count,c.size,c.source,e.exports[c.filter]),self.postMessage({id:c.id,count:c.count,action:"resolve",value:a},[a.buffer])}catch(b){self.postMessage({id:c.id,count:c.count,action:"reject",value:b})}})}return{ready:l,supported:!0,useWorkers:function(d){L(d)},decodeVertexBuffer:function(d,c,e,a,b){i(p,p.exports.meshopt_decodeVertexBuffer,d,c,e,a,p.exports[s[b]])},decodeIndexBuffer:function(d,c,e,a){i(p,p.exports.meshopt_decodeIndexBuffer,d,c,e,a)},decodeIndexSequence:function(d,c,e,a){i(p,p.exports.meshopt_decodeIndexSequence,d,c,e,a)},decodeGltfBuffer:function(d,c,e,a,b,g){i(p,p.exports[W[b]],d,c,e,a,p.exports[s[g]])},decodeGltfBufferAsync:function(d,c,e,a,b){return n.length>0?V(d,c,e,W[a],s[b]):l.then(function(){var g=new Uint8Array(d*c);return i(p,p.exports[W[a]],g,d,c,e,p.exports[s[b]]),g})}}})();var $={bytes:{"start-geometrie0":132421,"start-geometrie1":1360265,"start-basis":807319,"start-details":6701777,"start-licht":328514,"start-material":149726,"start-himmel":121359},doppelt:[30,31,32,33,34,35,36,37,38,45,51,53,54,55,56,57,58,59,61,62,63,64,65,66,67,68,70,71,72,73,75,78,79,82,83,84,86,87,88,89,90,91,92,98,99,100,143,144,145,146,147,148,149,150,155],stand:"d02cbc95cc4d9e189d54a6a1e243f6dd29127f71c49f9220943f92c8a490493a"};async function G(r){let f=r,h=0,m=new ReadableStream({pull(p){if(h>=f.length){p.close();return}let l=Math.min(h+262144,f.length);p.enqueue(f.subarray(h,l)),h=l}}).pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(m).arrayBuffer())}function da(r,[f,h,K]){let m=f*h*K,p=new Uint8Array(4*m);if(r.length!==p.length)throw Error("Lichtfeld unvollst\\xE4ndig.");for(let l=0;l<4;l++){let t=r.subarray(l*m,(l+1)*m);if(l<2){for(let i=f;i<m;i++)t[i]+=t[i-f];for(let i=1;i<m;i++)t[i]+=t[i-1]}else{let i=f*h;for(let s=i;s<m;s++)t[s]+=t[s-i]}for(let i=0,s=l;i<m;i++,s+=4)p[s]=t[i]}return p}async function ia(r,f,h,K){let[m,p,l,t,i,s,W,n]=await Promise.all([G(r[0]),G(r[1]),G(r[2]),G(f.daten),G(f.mix),h?G(h[0]):null,h?G(h[1]):null,r[3]?G(r[3]):null,U.ready]),o=JSON.parse(new TextDecoder().decode(m)),R=p;if(n){R=new Uint8Array(n.length+p.length);let a=new Set($.doppelt),b=0,g=0;for(let[j,k]of o.gruppen.entries()){let w=k[9]+k[10]+(k[12]||0);if(k[8]!==b+g)throw Error("Bauteile nicht l\\xFCckenlos.");a.has(j)?(R.set(p.subarray(g,g+w),k[8]),g+=w):(R.set(n.subarray(b,b+w),k[8]),b+=w)}if(b!==n.length||g!==p.length)throw Error("Bauteile unvollst\\xE4ndig.")}let L=da(t,f.anzahl);if(f.stand!==o.hash||L.length!==f.anzahl.reduce((a,b)=>a*b,4)||l.length!==576*544*4)throw Error("Die Lichtdaten passen nicht zum Modell.");let V=1/0;if(s){let a=JSON.parse(new TextDecoder().decode(s));if(a.hash!==o.hash||Object.entries(a.teile).some(([b,g])=>g[0]!==o.teile[b][0]))throw Error("Die Kronen geh\\xF6ren zu einem anderen Modell.");o.gruppen=o.gruppen.filter(b=>!b[4].endsWith(":nah")),V=o.gruppen.length;for(let[b,g]of Object.entries(a.teile))o.teile[b]=g;o.gruppen.push(...a.gruppen),o.dreiecke=o.gruppen.reduce((b,g)=>b+g[7]/3,0)}let{anzahl:B,mass:d}=f,c=f.raster;if(i.length!==c.reduce((a,b)=>a*b,1))throw Error("Lichtverteilung unvollst\\xE4ndig.");K({typ:"infos",s:o,atlas:l,feld:L,anzahl:B,mass:d,mix:i,rasterMix:c},[l.buffer,L.buffer,i.buffer]);let e=0;for(let a of o.gruppen){let b=e>=V?W:R,[g,j,k,w,v,F,x,P,S,y,Z,X,aa]=a,q=new Uint8Array(x*16),Q=new Uint16Array(P);U.decodeVertexBuffer(q,x,16,b.subarray(S,S+y)),U.decodeIndexBuffer(new Uint8Array(Q.buffer),P,2,b.subarray(S+y,S+y+Z));let T=null;if(X){T=new Uint16Array(X);let N=S+y+Z;U.decodeIndexBuffer(new Uint8Array(T.buffer),X,2,b.subarray(N,N+aa))}let O=new Float32Array(x*3),H=new Int8Array(x*3),M=new Int16Array(x*2),E=new Uint8Array(x*4),Y=new Uint16Array(q.buffer),I=new Int16Array(q.buffer),u=0;for(let N of F){let _=o.teile[N],A=_[3],ba=u+_[4],ca=0;for(;u<ba;u++){let z=u*8,D=2*z,J=u*3;O[J]=A[0]+Y[z]*(A[3]/65535),O[J+1]=A[1]+Y[z+1]*(A[4]/65535),O[J+2]=A[2]+Y[z+2]*(A[5]/65535),M[2*u]=I[z+3],M[2*u+1]=I[z+4],H[J]=q[D+10],H[J+1]=q[D+11],H[J+2]=q[D+12];let C=u*4;E[C]=q[D+13],E[C+1]=q[D+14],E[C+2]=q[D+15],E[C+3]=ca}}if(x!==u)throw Error("Unvollst\\xE4ndige Geometrie.");K({typ:"block",nr:e++,pos:O,norm:H,uv:M,info:E,ii:Q,klein:T},[O.buffer,H.buffer,M.buffer,E.buffer,Q.buffer,...T?[T.buffer]:[]])}K({typ:"fertig"})}globalThis.onmessage=async({data:r})=>{try{await ia(r.bauteile,r.licht,r.kronen,(f,h)=>globalThis.postMessage(f,h||[]))}catch(f){globalThis.postMessage({typ:"fehler",meldung:f.message})}};})();
`],{type:"application/javascript"})),o=new Worker(a),l=[],c;function h(f){URL.revokeObjectURL(a),o.terminate(),f&&r(f)}o.onmessage=({data:f})=>{try{if(f.typ==="fehler"){h(Error(f.meldung));return}if(f.typ==="fertig"){h(),s({info:c,geo:l});return}if(f.typ==="infos"){c=f;return}if(f.typ!=="block")return;let m=new Wt;m.setAttribute("position",new Mt(f.pos,3)),m.setAttribute("normal",new Mt(f.norm,3,!0)),m.setAttribute("uv",new Mt(f.uv,2)),m.setAttribute("info",new Mt(f.info,4)),m.setIndex(new Mt(f.ii,1)),m.userData.alle=m.index,m.userData.leicht=f.klein?new Mt(f.klein,1):m.index,m.computeBoundingBox(),m.computeBoundingSphere(),l.push(m),l.length%8===0&&t("R\xE4ume",.56+.17*l.length/c.s.gruppen.length)}catch(m){h(m)}},o.onerror=f=>h(Error(f.message||"Web Worker nicht verf\xFCgbar."));let p=[...i,e.daten,e.mix,...n||[]].filter(Boolean).map(f=>f.buffer);o.postMessage({bauteile:i,licht:e,kronen:n},p)})}async function ml(i,e){let t="/villa/b/"+i+".bin?v=698fd758acac";for(let n=0;n<3;n++){let s=new AbortController,r=setTimeout(()=>s.abort(),9e4);try{let a=await fetch(t,{signal:s.signal,cache:n?"reload":"default"});if(!a.ok)throw Error(a.status);let o=Dn.bytes[i]??_i.bytes[i];if(!a.body?.getReader||!o){let p=new Uint8Array(await a.arrayBuffer());if(o&&p.length!==o)throw Error("Gr\xF6\xDFe");return e(i,p.length),p}let l=a.body.getReader(),c=new Uint8Array(o),h=0;for(;;){let{done:p,value:f}=await l.read();if(p)break;if(h+f.byteLength>o)throw l.cancel().catch(()=>{}),Error("Gr\xF6\xDFe");c.set(f,h),h+=f.byteLength,e(i,h)}if(h!==o)throw Error("Gr\xF6\xDFe");return c}catch{if(n===2||s.signal.aborted)throw Object.assign(new Error("Die Verbindung zum Haus wurde unterbrochen. Bitte erneut versuchen."),{netzfehler:!0})}finally{clearTimeout(r)}await new Promise(a=>setTimeout(a,220+550*n))}}function Fp(i,e){let n=4+new DataView(i.buffer,i.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(i.subarray(4,n))),r=o=>{let l=n;return n+=o,i.subarray(l,n)},a=e?s.map(([o,l,c])=>[o,r(l),r(c)]):{...s,karten:s.karten.map(r)};if(n!==i.length)throw Error("Oberfl\xE4chen unvollst\xE4ndig.");return a}async function zp(i,e,t){if(i==="raum"){let[n,s]=await Promise.all([e("licht"),e("mix")]);return{...Dn.raum,daten:n,mix:s}}return i==="geometrie"&&t?Promise.all([...Dn.geometrie,"start-basis"].map(e)):i==="geometrie"||i==="kronen"?Promise.all(Dn[i].map(n=>n?e(n):null)):Fp(await e(i),i==="material")}async function Eh(i,e,t){let n=matchMedia("(max-width: 760px), (pointer: coarse) and (max-height: 560px)").matches||(navigator.deviceMemory||8)<5,s=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,powerPreference:"high-performance"});if(!s)throw Object.assign(new Error("3D ben\xF6tigt WebGL 2. Der Grundriss bleibt verf\xFCgbar."),{nurPlan:!0});let r=new za({canvas:e,context:s,alpha:!1,antialias:!1});r.setPixelRatio(1);let a={},o=0,l=0,c=0,h=(ee,Se)=>{let R=a[ee]||0;if(R>=Se||(a[ee]=Se,o+=Se-R,!c))return;let Ce=Math.min(55,Math.round(55*o/c));Ce>l&&(l=Ce,t("Rundgang laden",Ce*.01))},p=document.body.classList.contains("eingebettet")&&_i.stand===Dn.raum.stand,f=new Map,m=ee=>{let Se=ml(ee,h);return f.set(ee,Se),Se},g=!1;if(p){let ee=Promise.all(["geometrie2","mix","start-basis"].map(m)).then(()=>!1,()=>!1);g=await Promise.race([ee,new Promise(Se=>setTimeout(()=>Se(!0),165))])}async function _(ee,Se,R){let Ce=_e=>{if(f.has(_e))return f.get(_e).then(ae=>ee?ae.slice():ae);if(_e==="geometrie1"&&p&&!ee)return ml("start-details",Se);if(ee&&_e.startsWith("kronen"))return m(_e).then(ae=>ae.slice());let te=ee&&_i.bytes["start-"+_e]?"start-"+_e:_e;return ml(te,Se)},xe=_e=>zp(_e,Ce,p),be=xe("raum").then(_e=>ee?{..._e,anzahl:_e.anzahl.map(te=>te/2),mass:_e.mass.map((te,ae)=>ae===3?te*2:te)}:_e),ue=n?null:xe("kronen").catch(()=>null);return Promise.all([Promise.all([xe("geometrie"),be,ue]).then(([_e,te,ae])=>Np(_e,te,R?t:u,ae)),xe("material").then(_e=>yh(_e,n,r)),xe("himmel").then(bh),R?Ce("silber").then(_e=>Mh(_e,Dn.silber,n)).catch(()=>null):null])}let u=()=>{};c=Object.entries(Dn.bytes).reduce((ee,[Se,R])=>ee+(n&&Se.startsWith("kronen")?0:g&&_i.bytes["start-"+Se]||R),0),p&&(c+=_i.bytes["start-basis"]+(g?0:_i.bytes["start-details"]-Dn.bytes.geometrie1));let[{info:d,geo:x},y,b,A]=await _(g,h,!0).catch(async ee=>{if(p){g=!1,p=!1,f.clear();try{return await _(!1,h,!0)}catch(Se){ee=Se}}throw r.dispose(),ee});g||f.clear(),e.dataset.stufe=g?"einstieg":"voll",t("Tageslicht",.75);let{s:T}=d,E=new ai,I=new Lt(66,1,.034,179),S=Sh(d,y,n);S.uniforms.silberkarte.value=A,S.uniforms.silberstufe.value=A?n?1.54:2.54:-1;let M=wh(E,r,S,b,n),P=[],N={};for(let[ee,Se]of Object.entries(T.tuer)){let R=Th(Se.angel),Ce=new lt().makeTranslation(R.clone().negate()),xe=new lt,be=new tn(new V(...Se.bb[0]),new V(...Se.bb[1]));N[ee]={...Se,teile:[],box:be,m:xe,raum:be.clone(),mitte:be.getCenter(new V),wert:0,stelle(ue){this.wert=ue,Se.schub?xe.makeTranslation(Th(Se.schub).multiplyScalar(ue)):xe.makeTranslation(R).multiply(new lt().makeRotationAxis(Se.klappe?Up:Dp,qs.degToRad(ue*Se.winkel))).multiply(Ce),this.raum.copy(be).applyMatrix4(xe),this.raum.getCenter(this.mitte);for(let _e of this.teile)_e.matrix.copy(xe),_e.matrixWorldNeedsUpdate=!0}}}for(let[ee,Se]of T.gruppen.entries()){let[R,Ce,xe,be,ue,_e]=Se,te=S.mats[Ce],ae=new bt(x[ee],te),[Pe,Ne]=ue.split(":");ae.name=ue||R+" "+Ce,ae.matrixAutoUpdate=!1,ae.updateMatrix(),ae.userData={eb:R,modus:Ce,w:xe,oben:be,k:ue,art:Pe,name:Ne,ids:_e},ae.castShadow=Ce==="solid"||Ce==="spiegel",ae.receiveShadow=Ce!=="glas",ae.renderOrder={voile:1,glas:2,wasser:3}[Ce]||0,Pe==="quartier"&&Ce==="solid"&&(ae.renderOrder=2),E.add(ae),P.push(ae),Pe==="tuer"&&N[Ne].teile.push(ae)}for(let ee of[...P]){let{eb:Se,modus:R,ids:Ce}=ee.userData;if(Se!=="UG"&&Se!=="GA"||!["solid","glas"].includes(R))continue;let xe=[],be=[],ue=ee.geometry,_e=ue.userData.alle.array,te=0;for(let Ne of Ce){let[,C,,,,v]=T.teile[Ne];if(C&(Se==="UG"?2:4)){xe.push(Ne);for(let G=te;G<te+v;G++)be.push(_e[G])}te+=v}if(!xe.length)continue;let ae=new Wt;for(let[Ne,C]of Object.entries(ue.attributes))ae.setAttribute(Ne,C);ae.setIndex(be),ae.userData.alle=ae.userData.leicht=ae.index,ae.computeBoundingBox(),ae.computeBoundingSphere();let Pe=new bt(ae,ee.material);Pe.userData={...ee.userData,eb:"EG",oben:!1,art:"treppe",aussen:Se==="GA",ids:xe},Pe.castShadow=R==="solid",Pe.receiveShadow=R!=="glas",Pe.visible=!1,E.add(Pe),P.push(Pe)}E.updateMatrixWorld(!0);let k=new V,X=new Os,U=ch(P,T.teile),D=[],L="alle",O=ee=>{L=ee.schnitt,L!=="alle"&&U.stellen(0),D.length=0;let Se=ee.schnitt;for(let R of P){let{eb:Ce,modus:xe,w:be,oben:ue,k:_e,art:te,name:ae}=R.userData,Pe=!0;if(Se!=="alle"?Pe=Ce===Se&&!ue:te==="treppe"&&(Pe=!1),R.customDepthMaterial=Se!=="alle"&&!R.userData.aussen?S.plantiefe:void 0,R.material=(Se==="alle"||R.userData.aussen?S.mats:S.schnitt)[xe],Pe&&be&&!ee.wohnen&&(Pe=!1),Pe)if(te==="sitz"){let Ne=us(ee.sitze,ae);R.matrix.elements[14]!==-Ne&&(R.matrix.makeTranslation(0,Ce==="GA"?Ne*.014:0,-Ne),R.matrixWorldNeedsUpdate=!0,ee.schatten&&(r.shadowMap.needsUpdate=!0))}else if(te==="auto")Pe=ee.auto===Number(ae);else if(te==="hocker"){let Ne=ee.amPult?-.558:0;R.matrix.elements[12]!==Ne&&(R.matrix.makeTranslation(Ne,0,0),R.matrixWorldNeedsUpdate=!0,ee.schatten&&(r.shadowMap.needsUpdate=!0))}else te==="halb"?Pe=ee.schutz[Number(ae)>=3?"Eltern":"Gartenzimmer"]===4:te==="schirm"?Pe=ee.schirm&&ee.wohnen:te==="deckung"?Pe=ee.deckel:te==="tor"?Pe=Number(ae)===(L!=="alle"&&ee.tor?2:1):te==="tonne"?Pe=Number(ae)===(ee.tonne?2:1):te==="sichtschutz"?Pe=[1,3].includes(ee.schutz[ae]):te==="store"?Pe=[2,3].includes(ee.schutz[ae]):te==="quartier"?Pe=ee.umfeld:te==="laub"&&(Pe=ee.gruen);R.visible=Pe,Pe&&D.push(R)}return M.umstellen(ee)},q=(ee,Se,R=!0,Ce=80)=>{let xe=e.getBoundingClientRect(),be=new $e(2*(ee-xe.left)/xe.width-1,1-2*(Se-xe.top)/xe.height);I.updateMatrixWorld(),X.setFromCamera(be,I),X.far=Ce;let ue=null,_e=[];for(let Ne of D){if(!R&&Ne.material.transparent||!Ne.visible)continue;Ne.matrixWorldNeedsUpdate&&Ne.updateMatrixWorld();let C=Ne.geometry.boundingBox.distanceToPoint(I.position);if(Ne.userData.art!=="tuer"&&Ne.userData.art!=="sitz"&&C>Ce)continue;let v=Ne.geometry.boundingBox.clone().applyMatrix4(Ne.matrixWorld);X.ray.intersectsBox(v)&&_e.push([v.distanceToPoint(I.position),Ne])}_e.sort((Ne,C)=>Ne[0]-C[0]);for(let[Ne,C]of _e){if(Ne>X.far)continue;let v=X.intersectObject(C,!1);L!=="alle"&&!C.userData.aussen&&(v=v.filter(({point:{x:G,y:Z,z:J}})=>(L!=="EG"||(-J<=7.376||G<=13.4445)&&(-J<=9.001||G>=5.949))&&!(L==="EG"&&-J>11.59&&G>13.43&&Z>5.15)&&-J<=12.035&&!(L==="UG"&&G>10.952&&-J>5.7514&&-J<7.1356)&&G<=(-J>7.1356?L==="UG"?-J>7.251?9.425:10.952:-J>7.376?13.4445:14.6955:L==="UG"&&-J<2.704?-J<.001?17.688:17.552:J>.002?14.519:14.6955))),v.length&&v[0].distance<X.far&&(ue=v[0],X.far=ue.distance)}if(!ue)return null;let te=ue.object.userData,ae=ue.faceIndex*3,Pe=te.ids.find(Ne=>(ae-=T.teile[Ne][5],ae<0));return{...ue,sitzbar:!!T.teile[Pe]?.[2],idx:Pe,u:te}},$=fh(r,E,I,n),se=ph(T.hash);for(let ee of P)["treppe","tuer","sitz","hocker","tor"].includes(ee.userData.art)||hl(ee,T.teile);let ge={},Ge=()=>{},qe=ee=>{I.updateMatrixWorld();let Se=S.uniforms.belichtung.value;Se.x=ee.schatten&&ee.schnitt==="alle"?1-S.uniforms.schaltung.value.y:0;let R=ee.modus==="gehen"&&ee.schnitt==="alle"&&!r.shadowMap.needsUpdate;if(R){se.neufassung(I,!0);for(let Ce of D){let{eb:xe,k:be,w:ue,art:_e}=Ce.userData,te=_e==="laub"||_e==="quartier";Ce.visible=_e==="tor"||_e==="tuer"||_e==="sitz"||_e==="hocker"||se.sichtbar(Ce.geometry.boundingBox,te?3:0),Ce.visible&&uh(Ce,se)}}try{!$||ee.qualitaet==="leicht"?(r.render(E,I),ge={...r.info.render}):ge=$.anwenden(ee)}finally{if(R)for(let Ce of D)Ce.visible=!0,dh(Ce)}},Je=ee=>{U.stellen(ee.tor?1:0);for(let[Se,R]of Object.entries(N))R.stelle(ee.tueren[Se]?1:0);return E.updateMatrixWorld(),r.shadowMap.needsUpdate=ee.schatten,O(ee)},Q=(ee,Se,R)=>{let Ce=Math.max(1,Math.round(ee*R)),xe=Math.max(1,Math.round(Se*R));(Ce!==e.width||xe!==e.height)&&r.setSize(Ce,xe,!1),ee/Se!==I.aspect&&(I.aspect=ee/Se,I.updateProjectionMatrix())},ie=async()=>{t("Oberfl\xE4chen",.86),r.compileAsync?await r.compileAsync(E,I):r.compile(E,I),t("Perspektive",.95)},Ae=!1;async function Ue(ee){if(!(Ae||!g)){Ae=!0;try{let[{info:Se,geo:R},Ce,xe]=await _(!1,u,!1);if(!e.isConnected||!window.frameElement||s.isContextLost())return;let be=Se.s;if(T.hash!==be.hash||T.gruppen.length!==be.gruppen.length||T.gruppen.some((te,ae)=>te[0]!==be.gruppen[ae][0]||te[4]!==be.gruppen[ae][4]))throw Error("Modellstand");let ue=[];for(let[te,ae]of T.gruppen.entries()){let Pe=P[te],Ne=be.gruppen[te];if(!/^(a[0-9]|garten|auto:|sitz:|laub:|quartier:)/.test(ae[4])||ae[1]!=="solid")continue;if(!Pe||Pe.userData.k!==ae[4]||Pe.userData.art==="tor")throw Error("Gruppe");let C={geometry:R[te],userData:{ids:Ne[5]}};["treppe","tuer","sitz","hocker","tor"].includes(Pe.userData.art)||hl(C,be.teile),ue.push([te,C])}let _e=new Rn(Se.feld,...Se.anzahl);_e.type=Nt,_e.format=St,_e.minFilter=_e.magFilter=ft,_e.needsUpdate=!0,M.himmelTauschen(xe);for(let[te,ae]of ue){let Pe=P[te];Pe.geometry.dispose(),Pe.geometry=x[te]=ae.geometry,Pe.teilbereich=ae.teilbereich,Pe.userData.ids=ae.userData.ids}Object.assign(T,be);for(let[te,ae]of[["lichtfeld",_e],["farbkarte",Ce[0]],["reliefkarte",Ce[1]]]){let Pe=S.uniforms[te];Pe.value.dispose(),Pe.value=ae}r.shadowMap.needsUpdate=!0,ee(),e.dataset.stufe="voll"}catch{e.isConnected&&(e.dataset.stufe="offline")}finally{f.clear()}}}let pe=s.getExtension("WEBGL_debug_renderer_info");return{klein:n,renderer:r,scene:E,kamera:I,post:$,details:Ge,schicht:S,licht:M,bewegung:N,s:T,elemente:P,aktiv:D,tor:U,groesse:Q,kompilieren:ie,verfeinern:Ue,zeigen:O,anwenden:Je,treffer:q,zeichnen:qe,technik:pe?s.getParameter(pe.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER),stand:()=>({aufloesung:[e.width,e.height],sichtbar:D.length,material:r.info.memory.textures,...ge})}}var Zn={UG:{leer:[[[[.341,-20.5759],[.341,-18.876],[1.144,-18.876],[1.2083,-18.8632],[1.2628,-18.8268],[1.2992,-18.7723],[1.312,-18.708],[1.312,-13.461],[1.2992,-13.3967],[1.2628,-13.3422],[1.2083,-13.3058],[1.144,-13.293],[.341,-13.293],[.341,-13.142],[1.133,-13.142],[1.1973,-13.1292],[1.2518,-13.0928],[1.2882,-13.0383],[1.301,-12.974],[1.301,-9.124],[1.2882,-9.0597],[1.2518,-9.0052],[1.1973,-8.9688],[1.133,-8.956],[.341,-8.956],[.341,-5.028],[.395,-5.028],[.4593,-5.0152],[.5138,-4.9788],[.5502,-4.9243],[.563,-4.86],[.563,-.168],[.623,-.168],[.6873,-.1552],[.7418,-.1188],[.7782,-.0643],[.791,0],[.791,.365],[.7782,.4293],[.7418,.4838],[.6873,.5202],[.623,.533],[.533,.533],[.533,5.532],[2.17,5.532],[2.2343,5.5448],[2.2888,5.5812],[2.3252,5.6357],[2.338,5.7],[2.338,5.845],[2.3252,5.9093],[2.2888,5.9638],[2.2343,6.0002],[2.17,6.013],[.533,6.013],[.533,8.467],[1.817,8.467],[1.817,7.573],[1.8298,7.5087],[1.8662,7.4542],[1.9207,7.4178],[1.985,7.405],[2.0753,7.4178],[2.1298,7.4542],[2.1662,7.5087],[2.179,7.573],[2.179,8.467],[3.232,8.467],[3.232,6.013],[3.1297,6.0002],[3.0752,5.9638],[3.0388,5.9093],[3.026,5.845],[3.026,5.7],[3.0388,5.6357],[3.0752,5.5812],[3.1297,5.5448],[3.194,5.532],[3.545,5.532],[3.6093,5.5448],[3.6638,5.5812],[3.7002,5.6357],[3.713,5.7],[3.713,8.467],[5.572,8.467],[5.572,6.955],[5.5848,6.8907],[5.6212,6.8362],[5.6757,6.7998],[5.74,6.787],[6.25,6.787],[6.3143,6.7998],[6.3688,6.8362],[6.4052,6.8907],[6.418,6.968],[8.312,6.968],[8.3763,6.9808],[8.4308,7.0172],[8.4672,7.0717],[8.48,7.136],[8.48,7.251],[8.4672,7.3153],[8.4308,7.3698],[8.3763,7.4062],[8.312,7.419],[6.418,7.419],[6.418,11.482],[9.142,11.482],[9.142,7.3425],[9.1238,7.3153],[9.111,7.251],[9.111,7.136],[9.1238,7.0717],[9.1602,7.0172],[9.2147,6.9808],[9.279,6.968],[10.669,6.968],[10.669,5.919],[10.42,5.919],[10.3557,5.9062],[10.3012,5.8698],[10.2648,5.8153],[10.252,5.751],[10.252,5.511],[10.2648,5.4467],[10.3012,5.3922],[10.3557,5.3558],[10.386,5.3498],[10.386,2.513],[10.3988,2.4487],[10.4352,2.3942],[10.4897,2.3578],[10.554,2.345],[10.674,2.345],[10.7383,2.3578],[10.7928,2.3942],[10.8292,2.4487],[10.842,2.513],[10.842,5.343],[14.266,5.343],[14.266,.468],[12.51,.468],[12.4457,.4552],[12.3912,.4188],[12.3548,.3643],[12.342,.3],[12.342,0],[12.3548,-.0643],[12.3912,-.1188],[12.4457,-.1552],[12.51,-.168],[13.9833,-.168],[14.0457,-.2162],[14.11,-.229],[14.31,-.229],[14.3743,-.2162],[14.4367,-.168],[15.02,-.168],[15.0843,-.1552],[15.1388,-.1188],[15.1752,-.0643],[15.188,0],[15.188,.3],[15.1752,.3643],[15.1388,.4188],[15.0843,.4552],[15.02,.468],[14.842,.468],[14.842,2.42],[15.96,2.42],[15.96,1.392],[15.9728,1.3277],[16.0092,1.2732],[16.0637,1.2368],[16.128,1.224],[16.255,1.224],[16.3193,1.2368],[16.3738,1.2732],[16.4102,1.3277],[16.423,1.392],[16.423,2.42],[17.267,2.42],[17.267,.468],[16.4117,.468],[16.3738,.5298],[16.3193,.5662],[16.255,.579],[16.128,.579],[16.0637,.5662],[16.0092,.5298],[15.9728,.4753],[15.9676,.4491],[15.9222,.4188],[15.8858,.3643],[15.873,.3],[15.873,0],[15.8858,-.0643],[15.9222,-.1188],[15.9767,-.1552],[16.041,-.168],[16.937,-.168],[16.937,-.25],[16.9498,-.3143],[16.9862,-.3688],[17.0407,-.4052],[17.117,-.418],[17.117,-2.467],[14.478,-2.467],[14.478,-1.106],[14.4652,-1.0417],[14.4288,-.9872],[14.3743,-.9508],[14.31,-.938],[14.11,-.938],[14.0457,-.9508],[13.9912,-.9872],[13.9548,-1.0417],[13.942,-1.106],[13.942,-4.332],[13.819,-4.332],[13.7547,-4.3448],[13.7002,-4.3812],[13.6638,-4.4357],[13.651,-4.5],[13.651,-4.865],[13.6638,-4.9293],[13.7002,-4.9838],[13.7547,-5.0202],[13.819,-5.033],[14.475,-5.033],[14.5393,-5.0202],[14.5938,-4.9838],[14.6302,-4.9293],[14.643,-4.865],[14.643,-3.27],[17.179,-3.27],[17.179,-8.012],[17.1918,-8.0763],[17.2282,-8.1308],[17.2827,-8.1672],[17.3439,-8.1794],[17.4067,-8.2282],[17.471,-8.241],[17.783,-8.241],[17.8473,-8.2282],[17.9018,-8.1918],[17.9382,-8.1373],[17.957,-8.012],[17.952,-.273],[23.99,-.273],[24.0543,-.2602],[24.1088,-.2238],[24.1452,-.1693],[24.158,-.105],[24.158,2.872],[27.618,2.872],[27.617,-21.382],[16.923,-21.382],[16.923,-13.839],[16.8952,-13.6737],[16.8588,-13.6192],[16.8043,-13.5828],[16.74,-13.57],[16.48,-13.57],[16.4157,-13.5828],[16.3612,-13.6192],[16.3239,-13.6782],[16.2957,-13.6838],[16.2412,-13.7202],[16.2048,-13.7747],[16.192,-13.839],[16.192,-13.911],[15.684,-13.911],[15.6197,-13.9238],[15.5652,-13.9602],[15.5288,-14.0147],[15.516,-14.079],[15.516,-20.564],[9.903,-20.564],[9.8387,-20.5768],[9.7842,-20.6132],[9.7478,-20.6677],[9.735,-20.732],[9.735,-21.34],[6.947,-21.34],[6.947,-20.728],[6.9342,-20.6637],[6.8978,-20.6092],[6.8433,-20.5728],[6.779,-20.56],[.41,-20.56]],[[20.964,-8.9473],[21.0014,-8.8662],[21.0237,-8.7729],[21.027,-8.68],[21.0117,-8.5871],[20.9774,-8.4978],[20.931,-8.4217],[20.8658,-8.3512],[20.7873,-8.296],[20.7062,-8.2586],[20.6129,-8.2363],[20.52,-8.233],[20.4271,-8.2483],[20.3378,-8.2826],[20.2617,-8.329],[20.1912,-8.3942],[20.136,-8.4727],[20.0986,-8.5538],[20.0763,-8.6471],[20.073,-8.74],[20.0883,-8.8329],[20.1226,-8.9222],[20.169,-8.9983],[20.2342,-9.0688],[20.3127,-9.124],[20.3938,-9.1614],[20.4871,-9.1837],[20.58,-9.187],[20.6729,-9.1717],[20.7622,-9.1374],[20.8383,-9.091],[20.9088,-9.0258]],[[16.193,-12.588],[16.2048,-12.6473],[16.2412,-12.7018],[16.2957,-12.7382],[16.3222,-12.7435],[16.3612,-12.8108],[16.4157,-12.8472],[16.48,-12.86],[16.74,-12.86],[16.8043,-12.8472],[16.8588,-12.8108],[16.8952,-12.7563],[16.923,-12.583],[16.923,-10.688],[17.783,-10.688],[17.8473,-10.6752],[17.9018,-10.6388],[17.9382,-10.5843],[17.951,-10.52],[17.951,-9.184],[17.9382,-9.1197],[17.9018,-9.0652],[17.8473,-9.0288],[17.783,-9.016],[17.428,-9.016],[17.3637,-9.0288],[17.3092,-9.0652],[17.2749,-9.1166],[17.2142,-9.1542],[17.1778,-9.2087],[17.165,-9.273],[17.165,-10.034],[16.4,-10.034],[16.3357,-10.0468],[16.2812,-10.0832],[16.2448,-10.1377],[16.2368,-10.1778],[16.2048,-10.2257],[16.1954,-10.273],[15.981,-10.273],[15.9167,-10.2858],[15.8622,-10.3222],[15.8258,-10.3767],[15.813,-10.441],[15.813,-12.42],[15.8258,-12.4843],[15.8622,-12.5388],[15.9167,-12.5752],[15.981,-12.588]],[[13.8761,-17.8973],[13.9074,-17.807],[13.9202,-17.7099],[13.9142,-17.6151],[13.8884,-17.52],[13.8461,-17.4347],[13.7881,-17.3588],[13.7152,-17.2949],[13.6323,-17.2469],[13.542,-17.2156],[13.4449,-17.2028],[13.3501,-17.2088],[13.255,-17.2346],[13.1697,-17.2769],[13.0938,-17.3349],[13.0299,-17.4078],[12.9819,-17.4907],[12.9506,-17.581],[12.9378,-17.6781],[12.9438,-17.7729],[12.9696,-17.868],[13.0119,-17.9533],[13.0699,-18.0292],[13.1428,-18.0931],[13.2257,-18.1411],[13.316,-18.1724],[13.4131,-18.1852],[13.5079,-18.1792],[13.603,-18.1534],[13.6883,-18.1111],[13.7642,-18.0531],[13.8281,-17.9802]],[[9.757,-4.865],[9.7698,-4.9293],[9.8062,-4.9838],[9.8607,-5.0202],[9.925,-5.033],[12.323,-5.033],[12.3873,-5.0202],[12.4418,-4.9838],[12.4782,-4.9293],[12.491,-4.865],[12.491,-4.5],[12.4782,-4.4357],[12.4418,-4.3812],[12.3873,-4.3448],[12.323,-4.332],[10.536,-4.332],[10.536,-.168],[11.442,-.168],[11.5063,-.1552],[11.5608,-.1188],[11.5972,-.0643],[11.61,0],[11.61,.3],[11.5972,.3643],[11.5608,.4188],[11.5063,.4552],[11.442,.468],[10.842,.468],[10.842,1.465],[10.8292,1.5293],[10.7928,1.5838],[10.7383,1.6202],[10.674,1.633],[10.554,1.633],[10.4897,1.6202],[10.4352,1.5838],[10.3988,1.5293],[10.386,1.465],[10.386,.468],[10.16,.468],[10.0957,.4552],[10.0412,.4188],[10.0048,.3643],[9.992,.3],[9.992,0],[10.0048,-.0643],[10.024,-.093],[10.024,-4.332],[9.925,-4.332],[9.8607,-4.3448],[9.8062,-4.3812],[9.7698,-4.4357],[9.757,-4.5]],[[4.648,-.168],[7.107,-.168],[7.1713,-.1552],[7.2258,-.1188],[7.2622,-.0643],[7.275,0],[7.282,.378],[7.2692,.4423],[7.2328,.4968],[7.1783,.5332],[7.137,.5414],[7.137,.6],[8.07,.6],[8.07,.5369],[8.0497,.5328],[7.9947,.4953],[7.9586,.4393],[7.9471,.3737],[7.949,0],[7.9618,-.0643],[7.9982,-.1188],[8.0527,-.1552],[8.117,-.168],[9.18,-.168],[9.2443,-.1552],[9.2988,-.1188],[9.3352,-.0643],[9.348,0],[9.348,.3],[9.3352,.3643],[9.2988,.4188],[9.2443,.4552],[9.18,.468],[8.486,.468],[8.486,2.064],[8.4732,2.1283],[8.4368,2.1828],[8.3823,2.2192],[8.318,2.232],[8.203,2.232],[8.1387,2.2192],[8.0842,2.1828],[8.0478,2.1283],[8.0434,2.106],[6.418,2.106],[6.418,3.013],[8.035,3.013],[8.0478,2.9297],[8.0842,2.8752],[8.1387,2.8388],[8.203,2.826],[8.318,2.826],[8.3823,2.8388],[8.4368,2.8752],[8.4732,2.9297],[8.486,3.013],[9.318,3.013],[9.3822,3.0258],[9.4367,3.0621],[9.4731,3.1165],[9.486,3.1807],[9.488,4.4617],[9.4753,4.5261],[9.4389,4.5807],[9.3844,4.6172],[9.32,4.63],[7.36,4.63],[7.2957,4.6172],[7.2412,4.5808],[7.2048,4.5263],[7.192,4.462],[7.192,4.359],[7.2048,4.2947],[7.2412,4.2402],[7.2957,4.2038],[7.36,4.191],[8.15,4.191],[8.15,3.479],[6.418,3.479],[6.418,5.343],[9.41,5.343],[9.4743,5.3558],[9.5288,5.3922],[9.5652,5.4467],[9.578,5.511],[9.578,5.751],[9.5652,5.8153],[9.5288,5.8698],[9.4743,5.9062],[9.41,5.919],[6.418,5.919],[6.4052,5.9893],[6.3688,6.0438],[6.3143,6.0802],[6.25,6.093],[5.74,6.093],[5.6757,6.0802],[5.6212,6.0438],[5.5848,5.9893],[5.572,5.925],[5.572,.533],[2.133,.533],[2.0687,.5202],[2.0142,.4838],[1.9778,.4293],[1.965,.365],[1.965,0],[1.9778,-.0643],[2.0142,-.1188],[2.0687,-.1552],[2.133,-.168],[3.947,-.168],[3.947,-4.865],[3.9598,-4.9293],[3.9962,-4.9838],[4.0507,-5.0202],[4.115,-5.033],[7.48,-5.033],[7.5443,-5.0202],[7.5988,-4.9838],[7.6352,-4.9293],[7.648,-4.865],[7.648,-4.5],[7.6352,-4.4357],[7.5988,-4.3812],[7.5443,-4.3448],[7.48,-4.332],[4.648,-4.332]],[[6.2371,-10.7133],[6.2684,-10.623],[6.2812,-10.5259],[6.2752,-10.4311],[6.2494,-10.336],[6.2071,-10.2507],[6.1491,-10.1748],[6.0762,-10.1109],[5.9933,-10.0629],[5.903,-10.0316],[5.8059,-10.0188],[5.7111,-10.0248],[5.616,-10.0506],[5.5307,-10.0929],[5.4548,-10.1509],[5.3909,-10.2238],[5.3429,-10.3067],[5.3116,-10.397],[5.2988,-10.4941],[5.3048,-10.5889],[5.3306,-10.684],[5.3729,-10.7693],[5.4309,-10.8452],[5.5038,-10.9091],[5.5867,-10.9571],[5.677,-10.9884],[5.7741,-11.0012],[5.8689,-10.9952],[5.964,-10.9694],[6.0493,-10.9271],[6.1252,-10.8691],[6.1891,-10.7962]],[[2.8361,-15.8503],[2.8674,-15.76],[2.8802,-15.6629],[2.8742,-15.5681],[2.8484,-15.473],[2.8061,-15.3877],[2.7481,-15.3118],[2.6752,-15.2479],[2.5923,-15.1999],[2.502,-15.1686],[2.4049,-15.1558],[2.3101,-15.1618],[2.215,-15.1876],[2.1297,-15.2299],[2.0538,-15.2879],[1.9899,-15.3608],[1.9419,-15.4437],[1.9106,-15.534],[1.8978,-15.6311],[1.9038,-15.7259],[1.9296,-15.821],[1.9719,-15.9063],[2.0299,-15.9822],[2.1028,-16.0461],[2.1857,-16.0941],[2.276,-16.1254],[2.3731,-16.1382],[2.4679,-16.1322],[2.563,-16.1064],[2.6483,-16.0641],[2.7242,-16.0061],[2.7881,-15.9332]]]],wohnen:[[[[.341,-18.876],[1.144,-18.876],[1.2083,-18.8632],[1.2628,-18.8268],[1.2992,-18.7723],[1.312,-18.708],[1.312,-13.461],[1.2992,-13.3967],[1.2628,-13.3422],[1.2083,-13.3058],[1.144,-13.293],[.341,-13.293],[.341,-13.142],[1.133,-13.142],[1.1973,-13.1292],[1.2518,-13.0928],[1.2882,-13.0383],[1.301,-12.974],[1.301,-9.124],[1.2882,-9.0597],[1.2524,-9.0061],[1.3091,-9.006],[1.3577,-8.9963],[1.3988,-8.9688],[1.4326,-8.9224],[1.4429,-8.8759],[1.517,-6.493],[1.5155,-6.0038],[1.4415,-5.5208],[1.4271,-5.4784],[1.3988,-5.4437],[1.3602,-5.4209],[1.3161,-5.413],[.4561,-5.412],[.4075,-5.4216],[.3662,-5.4492],[.341,-5.4839],[.341,-5.028],[.395,-5.028],[.4593,-5.0152],[.5138,-4.9788],[.5502,-4.9243],[.563,-4.86],[.563,-.168],[.623,-.168],[.6873,-.1552],[.7418,-.1188],[.7782,-.0643],[.791,0],[.791,.365],[.7782,.4293],[.7418,.4838],[.6873,.5202],[.623,.533],[.533,.533],[.533,1.0081],[.9573,1.009],[1.0011,1.0169],[1.0395,1.0394],[1.1285,1.1154],[1.1613,1.1587],[1.173,1.2116],[1.1741,1.5876],[1.3546,1.5836],[1.3967,1.5576],[1.4432,1.55],[1.4893,1.56],[1.5913,1.603],[1.6325,1.6309],[1.6598,1.6726],[1.7548,1.9086],[1.7639,1.952],[1.7575,1.996],[1.6865,2.21],[1.6625,2.2525],[1.6242,2.2829],[1.4982,2.3479],[1.4502,2.3616],[1.4006,2.3557],[1.3527,2.3256],[1.1763,2.3192],[1.178,2.8726],[1.1719,2.9118],[1.1541,2.9472],[1.0771,3.0542],[1.0323,3.0928],[.975,3.107],[.533,3.1104],[.533,3.875],[.952,3.875],[1.0169,3.8928],[1.0909,3.9368],[1.1237,3.9648],[1.1452,4.0022],[1.153,4.0446],[1.167,5.2736],[1.1388,5.532],[2.17,5.532],[2.2343,5.5448],[2.2888,5.5812],[2.3252,5.6357],[2.338,5.7],[2.338,5.845],[2.3252,5.9093],[2.2888,5.9638],[2.2343,6.0002],[2.17,6.013],[1.063,6.013],[1.063,7.376],[1.0533,7.4246],[1.0258,7.4658],[.9846,7.4933],[.936,7.503],[.533,7.503],[.533,8.467],[.705,8.467],[.7147,8.4084],[.7422,8.3672],[.7834,8.3397],[.832,8.33],[.8947,8.33],[.8778,8.1814],[.8802,8.1386],[.9247,7.9714],[1.0704,7.8333],[1.1103,7.8091],[1.1563,7.801],[1.202,7.81],[1.37,7.877],[1.4082,7.9009],[1.4357,7.9365],[1.4767,8.0155],[1.4904,8.0614],[1.4853,8.33],[1.549,8.33],[1.5976,8.3397],[1.6388,8.3672],[1.6663,8.4084],[1.676,8.467],[1.817,8.467],[1.817,7.573],[1.8298,7.5087],[1.8662,7.4542],[1.9207,7.4178],[1.985,7.405],[2.0753,7.4178],[2.1298,7.4542],[2.1662,7.5087],[2.179,7.573],[2.179,8.467],[3.232,8.467],[3.232,6.013],[3.1297,6.0002],[3.0752,5.9638],[3.0388,5.9093],[3.026,5.845],[3.026,5.7],[3.0388,5.6357],[3.0752,5.5812],[3.1297,5.5448],[3.194,5.532],[3.545,5.532],[3.6093,5.5448],[3.6638,5.5812],[3.7002,5.6357],[3.7121,5.6957],[4.1462,5.703],[4.1938,5.7132],[4.2342,5.7406],[4.2612,5.7811],[4.271,5.8289],[4.2941,8.467],[5.572,8.467],[5.572,6.955],[5.5848,6.8907],[5.6212,6.8362],[5.6757,6.7998],[5.74,6.787],[6.25,6.787],[6.3143,6.7998],[6.3688,6.8362],[6.4052,6.8907],[6.418,6.968],[8.312,6.968],[8.3763,6.9808],[8.4308,7.0172],[8.4672,7.0717],[8.48,7.136],[8.48,7.251],[8.4672,7.3153],[8.4308,7.3698],[8.3763,7.4062],[8.312,7.419],[6.418,7.419],[6.418,7.7117],[6.9009,7.719],[6.9487,7.7291],[6.9891,7.7565],[7.0162,7.7972],[7.026,7.845],[7.05,10.896],[7.0407,10.9448],[7.0133,10.9863],[6.9721,11.0141],[6.9234,11.024],[6.418,11.0256],[6.418,11.482],[9.142,11.482],[9.142,11.3292],[8.5882,11.33],[8.5395,11.3204],[8.4982,11.2928],[8.4707,11.2516],[8.461,11.2029],[8.462,8.7009],[8.4717,8.6524],[8.4992,8.6112],[8.5404,8.5837],[8.589,8.574],[9.142,8.574],[9.142,7.3425],[9.1238,7.3153],[9.111,7.251],[9.111,7.136],[9.1238,7.0717],[9.1602,7.0172],[9.2147,6.9808],[9.279,6.968],[10.669,6.968],[10.669,5.919],[10.42,5.919],[10.3557,5.9062],[10.3012,5.8698],[10.2648,5.8153],[10.252,5.751],[10.252,5.511],[10.2648,5.4467],[10.3012,5.3922],[10.3557,5.3558],[10.386,5.3498],[10.386,2.513],[10.3988,2.4487],[10.4352,2.3942],[10.4897,2.3578],[10.554,2.345],[10.674,2.345],[10.7383,2.3578],[10.7928,2.3942],[10.8292,2.4487],[10.842,2.513],[10.842,2.7669],[11.3383,2.776],[11.3862,2.7863],[11.4266,2.814],[11.4536,2.8549],[11.463,2.903],[11.463,3.848],[11.45,3.904],[11.4211,3.9394],[11.4422,4.794],[11.833,4.794],[11.8681,4.801],[13.2318,4.788],[13.2763,4.7961],[13.743,4.794],[13.743,4.644],[13.759,4.5859],[13.781,3.3663],[13.7526,3.3244],[13.743,3.276],[13.743,2.534],[13.7541,2.4832],[13.703,2.4536],[13.6756,2.4125],[13.666,2.364],[13.666,.468],[12.51,.468],[12.4457,.4552],[12.3912,.4188],[12.3548,.3643],[12.342,.3],[12.342,0],[12.3548,-.0643],[12.3912,-.1188],[12.4457,-.1552],[12.51,-.168],[13.9833,-.168],[14.0457,-.2162],[14.11,-.229],[14.31,-.229],[14.3743,-.2162],[14.4367,-.168],[15.02,-.168],[15.0843,-.1552],[15.1388,-.1188],[15.1752,-.0643],[15.188,0],[15.188,.3],[15.1752,.3643],[15.1388,.4188],[15.0843,.4552],[15.02,.468],[14.842,.468],[14.842,2.42],[15.96,2.42],[15.96,1.392],[15.9728,1.3277],[16.0092,1.2732],[16.0637,1.2368],[16.128,1.224],[16.255,1.224],[16.3193,1.2368],[16.3738,1.2732],[16.4102,1.3277],[16.423,1.392],[16.423,2.2726],[16.482,2.256],[16.5437,2.256],[16.5268,2.1074],[16.5292,2.0646],[16.5737,1.8974],[16.7194,1.7593],[16.7593,1.7351],[16.8053,1.727],[16.851,1.736],[17.019,1.803],[17.0604,1.8298],[17.0885,1.8704],[17.1315,1.9694],[17.1419,2.0242],[17.1343,2.256],[17.198,2.256],[17.2466,2.2657],[17.267,2.2793],[17.267,.468],[16.4117,.468],[16.3738,.5298],[16.3193,.5662],[16.255,.579],[16.128,.579],[16.0637,.5662],[16.0092,.5298],[15.9728,.4753],[15.9676,.4491],[15.9222,.4188],[15.8858,.3643],[15.873,.3],[15.873,0],[15.8858,-.0643],[15.9222,-.1188],[15.9767,-.1552],[16.041,-.168],[16.937,-.168],[16.937,-.25],[16.9498,-.3143],[16.9862,-.3688],[17.0407,-.4052],[17.117,-.418],[17.117,-1.508],[17.1014,-1.508],[17.1046,-1.098],[16.9966,-.638],[16.98,-.5986],[16.918,-.5016],[16.8784,-.4624],[16.7124,-.3584],[16.6713,-.3418],[16.627,-.3403],[16.369,-.3773],[16.3187,-.396],[16.2805,-.4337],[16.0925,-.7227],[16.0739,-.7703],[16.014,-1.127],[16.0174,-1.652],[16.1254,-2.112],[16.1518,-2.1648],[16.2898,-2.3288],[16.3253,-2.358],[16.369,-2.3727],[16.627,-2.4097],[16.6713,-2.4082],[16.7124,-2.3916],[16.8784,-2.2876],[16.918,-2.2484],[16.9955,-2.1164],[17.0377,-1.9614],[17.0609,-1.9771],[17.117,-1.987],[17.117,-2.467],[16.1457,-2.467],[16.1812,-2.354],[16.1865,-2.3045],[16.1723,-2.2568],[16.1143,-2.1468],[16.0833,-2.1084],[16.04,-2.0848],[15.903,-2.0418],[15.8535,-2.0365],[15.8058,-2.0507],[15.6958,-2.1087],[15.6574,-2.1397],[15.6338,-2.183],[15.5908,-2.32],[15.5855,-2.3695],[15.5997,-2.4172],[15.6259,-2.467],[15.085,-2.467],[15.085,-1.154],[15.0753,-1.1054],[15.0478,-1.0642],[15.0066,-1.0367],[14.958,-1.027],[14.4554,-1.027],[14.4288,-.9872],[14.3743,-.9508],[14.31,-.938],[14.11,-.938],[14.0457,-.9508],[13.9912,-.9872],[13.9548,-1.0417],[13.942,-1.106],[13.942,-1.4187],[13.8059,-1.422],[13.7547,-1.4342],[13.7128,-1.4661],[13.6508,-1.5381],[13.6279,-1.5768],[13.62,-1.6209],[13.619,-3.7739],[13.6269,-3.818],[13.6495,-3.8566],[13.7265,-3.9466],[13.7699,-3.9794],[13.823,-3.991],[13.942,-3.991],[13.942,-4.332],[13.819,-4.332],[13.7547,-4.3448],[13.7002,-4.3812],[13.6638,-4.4357],[13.651,-4.5],[13.651,-4.865],[13.6638,-4.9293],[13.7002,-4.9838],[13.7547,-5.0202],[13.819,-5.033],[14.475,-5.033],[14.5393,-5.0202],[14.5938,-4.9838],[14.6302,-4.9293],[14.643,-4.865],[14.643,-3.27],[17.179,-3.27],[17.179,-8.012],[17.1918,-8.0763],[17.2282,-8.1308],[17.2827,-8.1672],[17.3439,-8.1794],[17.4067,-8.2282],[17.471,-8.241],[17.783,-8.241],[17.8473,-8.2282],[17.9018,-8.1918],[17.9382,-8.1373],[17.957,-8.012],[17.952,-.273],[23.99,-.273],[24.0543,-.2602],[24.1088,-.2238],[24.1452,-.1693],[24.158,-.105],[24.158,2.872],[27.618,2.872],[27.617,-21.382],[16.923,-21.382],[16.923,-13.839],[16.8952,-13.6737],[16.8588,-13.6192],[16.8043,-13.5828],[16.74,-13.57],[16.48,-13.57],[16.4157,-13.5828],[16.3612,-13.6192],[16.3239,-13.6782],[16.2957,-13.6838],[16.2412,-13.7202],[16.2048,-13.7747],[16.192,-13.839],[16.192,-13.911],[15.684,-13.911],[15.6197,-13.9238],[15.5652,-13.9602],[15.5288,-14.0147],[15.516,-14.079],[15.516,-20.564],[9.903,-20.564],[9.8387,-20.5768],[9.7842,-20.6132],[9.7478,-20.6677],[9.735,-20.732],[9.735,-21.34],[6.947,-21.34],[6.947,-20.728],[6.9342,-20.6637],[6.8978,-20.6092],[6.8433,-20.5728],[6.779,-20.56],[.41,-20.56],[.341,-20.5759]],[[20.9774,-8.9222],[21.0117,-8.8329],[21.027,-8.74],[21.0237,-8.6471],[21.0014,-8.5538],[20.964,-8.4727],[20.9088,-8.3942],[20.8383,-8.329],[20.7622,-8.2826],[20.6729,-8.2483],[20.58,-8.233],[20.4871,-8.2363],[20.3938,-8.2586],[20.3127,-8.296],[20.2342,-8.3512],[20.169,-8.4217],[20.1226,-8.4978],[20.0883,-8.5871],[20.073,-8.68],[20.0763,-8.7729],[20.0986,-8.8662],[20.136,-8.9473],[20.1912,-9.0258],[20.2617,-9.091],[20.3378,-9.1374],[20.4271,-9.1717],[20.52,-9.187],[20.6129,-9.1837],[20.7062,-9.1614],[20.7873,-9.124],[20.8658,-9.0688],[20.931,-8.9983]],[[16.2048,-12.6473],[16.2412,-12.7018],[16.2957,-12.7382],[16.3222,-12.7435],[16.3612,-12.8108],[16.4157,-12.8472],[16.48,-12.86],[16.74,-12.86],[16.8043,-12.8472],[16.8588,-12.8108],[16.8952,-12.7563],[16.923,-12.583],[16.923,-10.688],[17.783,-10.688],[17.8473,-10.6752],[17.9018,-10.6388],[17.9382,-10.5843],[17.951,-10.52],[17.951,-9.184],[17.9382,-9.1197],[17.9018,-9.0652],[17.8473,-9.0288],[17.783,-9.016],[17.428,-9.016],[17.3637,-9.0288],[17.3092,-9.0652],[17.2749,-9.1166],[17.2142,-9.1542],[17.1778,-9.2087],[17.165,-9.273],[17.165,-10.034],[16.4,-10.034],[16.3357,-10.0468],[16.2812,-10.0832],[16.2448,-10.1377],[16.2368,-10.1778],[16.2048,-10.2257],[16.1954,-10.273],[15.981,-10.273],[15.9167,-10.2858],[15.8622,-10.3222],[15.8258,-10.3767],[15.813,-10.441],[15.813,-12.42],[15.8258,-12.4843],[15.8622,-12.5388],[15.9167,-12.5752],[15.981,-12.588],[16.193,-12.588]],[[13.8884,-17.868],[13.9142,-17.7729],[13.9202,-17.6781],[13.9074,-17.581],[13.8761,-17.4907],[13.8281,-17.4078],[13.7642,-17.3349],[13.6883,-17.2769],[13.603,-17.2346],[13.5079,-17.2088],[13.4131,-17.2028],[13.316,-17.2156],[13.2257,-17.2469],[13.1428,-17.2949],[13.0699,-17.3588],[13.0119,-17.4347],[12.9696,-17.52],[12.9438,-17.6151],[12.9378,-17.7099],[12.9506,-17.807],[12.9819,-17.8973],[13.0299,-17.9802],[13.0938,-18.0531],[13.1697,-18.1111],[13.255,-18.1534],[13.3501,-18.1792],[13.4449,-18.1852],[13.542,-18.1724],[13.6323,-18.1411],[13.7152,-18.0931],[13.7881,-18.0292],[13.8461,-17.9533]],[[9.7698,-4.9293],[9.8062,-4.9838],[9.8607,-5.0202],[9.925,-5.033],[12.323,-5.033],[12.3873,-5.0202],[12.4418,-4.9838],[12.4782,-4.9293],[12.491,-4.865],[12.491,-4.5],[12.4782,-4.4357],[12.4418,-4.3812],[12.3873,-4.3448],[12.323,-4.332],[10.536,-4.332],[10.536,-4.0739],[10.9265,-4.0508],[10.9734,-4.0387],[11.0124,-4.01],[11.0379,-3.9687],[11.046,-3.921],[11.033,-3.376],[11.0229,-3.3293],[10.9963,-3.2897],[10.957,-3.2627],[10.9247,-3.2553],[11.101,-3.2576],[11.1145,-3.2781],[11.1551,-3.3058],[11.2031,-3.316],[12.2046,-3.3306],[12.2862,-3.3582],[12.4577,-3.3745],[12.7817,-3.3445],[12.8266,-3.3317],[12.8639,-3.3035],[12.8885,-3.2638],[12.897,-3.2178],[12.894,-1.1228],[12.8844,-1.0745],[12.8571,-1.0335],[12.8162,-1.0059],[12.768,-.996],[12.247,-.992],[12.1968,-1.0019],[12.1685,-1.0213],[11.548,-1.0244],[11.205,-1.0514],[11.1567,-1.0652],[11.1146,-1.1019],[10.719,-1.1103],[10.9273,-1.0967],[10.9724,-1.0852],[11.0104,-1.0582],[11.036,-1.0193],[11.0459,-.9738],[11.0609,-.4728],[11.052,-.4222],[11.0238,-.3792],[10.9678,-.3232],[10.9268,-.2957],[10.8783,-.286],[10.536,-.2851],[10.536,-.168],[11.442,-.168],[11.5063,-.1552],[11.5608,-.1188],[11.5972,-.0643],[11.61,0],[11.61,.3],[11.5972,.3643],[11.5608,.4188],[11.5063,.4552],[11.442,.468],[11.2533,.468],[11.247,1.3259],[11.2378,1.3725],[11.2121,1.4124],[11.1736,1.4401],[11.1276,1.4518],[10.8412,1.4689],[10.8292,1.5293],[10.7928,1.5838],[10.7383,1.6202],[10.674,1.633],[10.554,1.633],[10.4897,1.6202],[10.4352,1.5838],[10.3988,1.5293],[10.386,1.465],[10.386,.468],[10.16,.468],[10.0957,.4552],[10.0412,.4188],[10.0048,.3643],[9.992,.3],[9.992,0],[10.0048,-.0643],[10.024,-.093],[10.024,-1.6088],[9.9292,-1.6261],[9.8879,-1.6413],[9.8544,-1.6698],[9.8325,-1.708],[9.825,-1.7514],[9.829,-3.1554],[9.8373,-3.2],[9.8607,-3.239],[9.8964,-3.2671],[9.9396,-3.2809],[10.024,-3.2919],[10.024,-4.332],[9.925,-4.332],[9.8607,-4.3448],[9.8062,-4.3812],[9.7698,-4.4357],[9.757,-4.5],[9.757,-4.865]],[[4.648,-.168],[7.107,-.168],[7.1713,-.1552],[7.2258,-.1188],[7.2622,-.0643],[7.275,0],[7.282,.378],[7.2692,.4423],[7.2328,.4968],[7.1783,.5332],[7.137,.5414],[7.137,.6],[8.07,.6],[8.07,.5369],[8.0497,.5328],[7.9947,.4953],[7.9586,.4393],[7.9471,.3737],[7.949,0],[7.9618,-.0643],[7.9982,-.1188],[8.0527,-.1552],[8.117,-.168],[9.18,-.168],[9.2443,-.1552],[9.2988,-.1188],[9.3352,-.0643],[9.348,0],[9.348,.3],[9.3352,.3643],[9.2988,.4188],[9.2443,.4552],[9.18,.468],[8.486,.468],[8.486,2.064],[8.4732,2.1283],[8.4368,2.1828],[8.3823,2.2192],[8.318,2.232],[8.203,2.232],[8.1387,2.2192],[8.0842,2.1828],[8.0478,2.1283],[8.0434,2.106],[6.509,2.106],[6.5258,2.1172],[6.5533,2.1584],[6.563,2.207],[6.563,2.2792],[6.8124,2.2662],[6.8566,2.2717],[6.8962,2.2921],[7.0282,2.3931],[7.0571,2.4243],[7.0922,2.5352],[7.0922,2.5968],[7.0742,2.6688],[7.0571,2.7077],[7.0282,2.7389],[6.8962,2.8399],[6.8567,2.8603],[6.8127,2.8658],[6.563,2.8535],[6.563,2.924],[6.5533,2.9726],[6.5263,3.013],[7.048,3.013],[7.048,2.825],[7.0577,2.7764],[7.0852,2.7352],[7.1264,2.7077],[7.175,2.698],[7.727,2.698],[7.7756,2.7077],[7.8168,2.7352],[7.8443,2.7764],[7.854,2.825],[7.854,3.013],[8.035,3.013],[8.0478,2.9297],[8.0842,2.8752],[8.1387,2.8388],[8.203,2.826],[8.318,2.826],[8.3823,2.8388],[8.4368,2.8752],[8.4732,2.9297],[8.486,3.013],[9.318,3.013],[9.3822,3.0258],[9.4367,3.0621],[9.4731,3.1165],[9.486,3.1807],[9.488,4.4617],[9.4753,4.5261],[9.4389,4.5807],[9.3844,4.6172],[9.32,4.63],[7.36,4.63],[7.2957,4.6172],[7.2412,4.5808],[7.2048,4.5263],[7.192,4.462],[7.192,4.359],[7.2048,4.2947],[7.2412,4.2402],[7.2957,4.2038],[7.36,4.191],[8.15,4.191],[8.15,3.479],[6.418,3.479],[6.418,5.343],[9.41,5.343],[9.4743,5.3558],[9.5288,5.3922],[9.5652,5.4467],[9.578,5.511],[9.578,5.751],[9.5652,5.8153],[9.5288,5.8698],[9.4743,5.9062],[9.41,5.919],[6.418,5.919],[6.4052,5.9893],[6.3688,6.0438],[6.3143,6.0802],[6.25,6.093],[5.74,6.093],[5.6757,6.0802],[5.6212,6.0438],[5.5848,5.9893],[5.572,5.925],[5.572,4.7956],[5.3005,4.7839],[5.2325,4.7606],[5.1705,4.7166],[5.1312,4.6713],[5.117,4.613],[5.117,4.2628],[5.1033,4.2631],[5.0595,4.3057],[5.0166,4.3198],[4.8446,4.3438],[3.9862,4.342],[3.7494,4.3806],[3.4264,4.3536],[3.382,4.3415],[3.3447,4.3143],[3.3197,4.2756],[3.3101,4.2306],[3.303,3.9772],[3.314,2.1882],[3.3238,2.14],[3.3512,2.0992],[3.3921,2.0718],[3.4403,2.062],[3.9593,2.059],[4.0082,2.0685],[4.038,2.0883],[4.6506,2.091],[5.0026,2.1174],[5.0513,2.1312],[5.0944,2.1697],[5.1311,2.1709],[5.1421,1.7884],[5.1518,1.7431],[5.1772,1.7043],[5.2147,1.6772],[5.2596,1.6654],[5.572,1.6421],[5.572,.533],[2.133,.533],[2.0687,.5202],[2.0142,.4838],[1.9778,.4293],[1.965,.365],[1.965,0],[1.9778,-.0643],[2.0142,-.1188],[2.0687,-.1552],[2.133,-.168],[3.947,-.168],[3.947,-4.865],[3.9598,-4.9293],[3.9962,-4.9838],[4.0507,-5.0202],[4.115,-5.033],[7.48,-5.033],[7.5443,-5.0202],[7.5988,-4.9838],[7.6352,-4.9293],[7.648,-4.865],[7.648,-4.5],[7.6352,-4.4357],[7.5988,-4.3812],[7.5443,-4.3448],[7.48,-4.332],[4.648,-4.332],[4.648,-4.1225],[4.7995,-4.1279],[4.8412,-4.1224],[4.9159,-4.0766],[4.9541,-4.0317],[4.968,-3.9743],[4.97,-3.2483],[4.962,-3.2036],[4.9388,-3.1646],[4.8691,-3.1016],[4.817,-3.09],[4.648,-3.0887],[4.648,-2.1068],[4.6852,-2.1313],[4.7315,-2.141],[5.0875,-2.148],[5.1374,-2.1388],[5.1798,-2.1108],[5.2211,-2.0562],[5.231,-2.0084],[5.2221,-1.9603],[5.1848,-1.9078],[5.1803,-.6411],[5.2063,-.6164],[5.2266,-.5687],[5.2261,-.5169],[5.2141,-.4619],[5.1977,-.4217],[5.1687,-.3893],[5.1305,-.3686],[5.0875,-.362],[4.7315,-.369],[4.6819,-.3802],[4.648,-.4046]],[[6.2494,-10.684],[6.2752,-10.5889],[6.2812,-10.4941],[6.2684,-10.397],[6.2371,-10.3067],[6.1891,-10.2238],[6.1252,-10.1509],[6.0493,-10.0929],[5.964,-10.0506],[5.8689,-10.0248],[5.7741,-10.0188],[5.677,-10.0316],[5.5867,-10.0629],[5.5038,-10.1109],[5.4309,-10.1748],[5.3729,-10.2507],[5.3306,-10.336],[5.3048,-10.4311],[5.2988,-10.5259],[5.3116,-10.623],[5.3429,-10.7133],[5.3909,-10.7962],[5.4548,-10.8691],[5.5307,-10.9271],[5.616,-10.9694],[5.7111,-10.9952],[5.8059,-11.0012],[5.903,-10.9884],[5.9933,-10.9571],[6.0762,-10.9091],[6.1491,-10.8452],[6.2071,-10.7693]],[[2.8484,-15.821],[2.8742,-15.7259],[2.8802,-15.6311],[2.8674,-15.534],[2.8361,-15.4437],[2.7881,-15.3608],[2.7242,-15.2879],[2.6483,-15.2299],[2.563,-15.1876],[2.4679,-15.1618],[2.3731,-15.1558],[2.276,-15.1686],[2.1857,-15.1999],[2.1028,-15.2479],[2.0299,-15.3118],[1.9719,-15.3877],[1.9296,-15.473],[1.9038,-15.5681],[1.8978,-15.6629],[1.9106,-15.76],[1.9419,-15.8503],[1.9899,-15.9332],[2.0538,-16.0061],[2.1297,-16.0641],[2.215,-16.1064],[2.3101,-16.1322],[2.4049,-16.1382],[2.502,-16.1254],[2.5923,-16.0941],[2.6752,-16.0461],[2.7481,-15.9822],[2.8061,-15.9063]],[[11.495,-8.2897],[11.5156,-8.3393],[11.5547,-8.3759],[12.2267,-8.7789],[12.2702,-8.7951],[12.3392,-8.8071],[12.3898,-8.8057],[12.4357,-8.7847],[12.4699,-8.7474],[12.9319,-7.9784],[12.9488,-7.9307],[12.9457,-7.8801],[12.9231,-7.8348],[12.8801,-7.7798],[12.8452,-7.749],[12.1682,-7.344],[12.1288,-7.3287],[12.0866,-7.3271],[12.0302,-7.3474],[11.99,-7.379],[11.8698,-7.5236],[11.5774,-8.0031],[11.4984,-8.1971]],[[10.6959,-7.9132],[10.8529,-7.9659],[11.0056,-7.9824],[11.1831,-7.9659],[11.3218,-7.9218],[11.4671,-7.8386],[11.5689,-7.7436],[11.6578,-7.6028],[11.6951,-7.4771],[11.6951,-7.3109],[11.6778,-7.2382],[11.6223,-7.1179],[11.5329,-7.0061],[11.4671,-6.9494],[11.3401,-6.8748],[11.216,-6.8324],[11.2421,-6.7654],[11.2552,-6.6775],[11.2482,-6.5875],[11.2185,-6.4993],[11.1996,-6.4662],[11.1158,-6.369],[11.043,-6.3213],[10.9505,-6.2898],[10.8895,-6.2828],[10.7995,-6.2898],[10.7113,-6.3195],[10.6062,-6.3954],[10.546,-6.4722],[10.5018,-6.5875],[10.4948,-6.6485],[10.5018,-6.7385],[10.5315,-6.8267],[10.604,-6.9274],[10.5209,-6.9884],[10.4529,-7.0628],[10.3782,-7.1852],[10.3409,-7.3109],[10.3343,-7.385],[10.3409,-7.4771],[10.3582,-7.5498],[10.3899,-7.6262],[10.4529,-7.7252],[10.5081,-7.7876],[10.5859,-7.8502]],[[9.368,-5.938],[9.323,-5.9462],[9.257,-5.9712],[9.214,-5.9984],[9.1852,-6.0402],[9.175,-6.09],[9.175,-8.557],[9.1849,-8.6061],[9.2129,-8.6475],[9.2548,-8.6749],[9.3198,-8.7009],[9.367,-8.71],[10.151,-8.71],[10.2032,-8.6988],[10.2612,-8.65],[10.2911,-8.588],[10.3239,-8.365],[10.323,-6.2899],[10.2917,-6.0639],[10.2462,-5.981],[10.2032,-5.9492],[10.151,-5.938]],[[6.4037,-.7182],[6.4009,-.6678],[6.3729,-.5608],[6.351,-.516],[6.3135,-.483],[6.2663,-.467],[6.0263,-.436],[5.9826,-.438],[5.9421,-.4546],[5.8678,-.538],[5.842,-.6001],[5.691,-1.7971],[5.6939,-1.8442],[5.7138,-1.8871],[5.748,-1.9196],[5.7918,-1.9375],[6.0828,-1.9965],[6.1341,-1.9963],[6.1811,-1.9759],[6.2162,-1.9385],[6.2337,-1.8902]],[[5.5242,-3.4778],[5.523,-3.5286],[5.571,-3.7936],[5.5884,-3.8385],[5.6212,-3.8736],[5.6647,-3.8941],[5.7126,-3.8969],[5.7582,-3.8817],[5.8027,-3.836],[5.8156,-3.8491],[5.86,-3.8681],[5.9082,-3.8692],[5.9645,-3.8421],[6.009,-3.8734],[6.0893,-3.896],[6.1338,-3.8886],[6.173,-3.866],[6.2017,-3.8312],[6.2165,-3.7885],[6.2565,-3.5315],[6.2544,-3.4819],[6.2334,-3.4369],[6.1968,-3.4034],[6.143,-3.3868],[6.143,-3.308],[6.1333,-3.2594],[6.1058,-3.2182],[6.0656,-3.1913],[6.0666,-3.17],[6.109,-3.1129],[6.1179,-3.0623],[6.1119,-2.8583],[6.0997,-2.8075],[6.0247,-2.6495],[5.9965,-2.611],[5.9561,-2.5856],[5.9091,-2.577],[5.8622,-2.5863],[5.7932,-2.6143],[5.7545,-2.6391],[5.727,-2.676],[5.7102,-2.7669],[5.673,-2.8086],[5.6584,-2.8473],[5.6571,-2.8887],[5.6937,-3.1642],[5.6205,-3.1667],[5.5754,-3.1915],[5.5439,-3.2323],[5.5311,-3.2822],[5.5271,-3.3702],[5.5332,-3.4152],[5.5437,-3.4347]],[[3.446,-7.516],[3.4557,-7.5646],[3.4832,-7.6058],[3.5244,-7.6333],[3.573,-7.643],[6.045,-7.643],[6.0936,-7.6333],[6.1348,-7.6058],[6.1623,-7.5646],[6.172,-7.516],[6.172,-6.522],[6.1623,-6.4734],[6.1348,-6.4322],[6.0936,-6.4047],[6.045,-6.395],[3.573,-6.395],[3.5244,-6.4047],[3.4832,-6.4322],[3.4557,-6.4734],[3.446,-6.522]]],[[[10.842,5.343],[11.2106,5.343],[11.2174,4.9535],[10.842,4.9552]]]]},EG:{leer:[[[[.208,9.1616],[.208,14.61],[.1479,16.2063],[.1333,16.2687],[.0965,16.321],[.0428,16.3558],[-.02,16.368],[-2.632,16.368],[-2.632,22.772],[30.632,22.772],[30.632,16.7948],[28.1031,16.588],[27.786,16.588],[27.7217,16.5752],[27.6672,16.5388],[27.6308,16.4843],[27.618,16.42],[27.618,2.148],[24.193,2.148],[24.193,16.417],[24.1796,16.4827],[24.1417,16.5379],[24.0851,16.5739],[24.019,16.5849],[16.204,16.3079],[15.7361,16.2776],[15.6753,16.2619],[15.6244,16.2249],[15.5908,16.1718],[15.579,16.11],[15.579,12.192],[13.618,12.192],[13.618,15.962],[13.6042,16.0287],[13.565,16.0845],[13.5069,16.1201],[13.4394,16.1297],[13.2407,16.1169],[5.8797,15.2659],[5.8216,15.2481],[5.7736,15.2108],[5.742,15.1588],[5.713,15.04],[5.713,9.1226],[5.6657,9.1132],[5.6112,9.0768],[5.5748,9.0223],[5.562,8.958],[5.562,8.81],[5.5452,8.7988],[5.5088,8.7443],[5.496,8.68],[5.496,8.49],[5.5088,8.4257],[5.5452,8.3712],[5.562,8.36],[5.562,3.155],[5.5748,3.0907],[5.6112,3.0362],[5.6657,2.9998],[5.73,2.987],[6.25,2.987],[6.3143,2.9998],[6.37,3.038],[9.32,3.038],[9.3843,3.0508],[9.4388,3.0872],[9.4752,3.1417],[9.488,3.206],[9.488,3.311],[9.4752,3.3753],[9.4388,3.4298],[9.3843,3.4662],[9.32,3.479],[6.418,3.479],[6.418,5.343],[9.152,5.343],[9.152,4.63],[7.36,4.63],[7.2957,4.6172],[7.2412,4.5808],[7.2048,4.5263],[7.192,4.462],[7.192,4.359],[7.2048,4.2947],[7.2412,4.2402],[7.2957,4.2038],[7.36,4.191],[9.32,4.191],[9.3843,4.2038],[9.4446,4.2489],[9.4843,4.2568],[9.5388,4.2932],[9.5752,4.3477],[9.588,4.412],[9.588,5.343],[10.386,5.343],[10.386,3.181],[10.3988,3.1167],[10.4352,3.0622],[10.4897,3.0258],[10.554,3.013],[10.674,3.013],[10.7383,3.0258],[10.7928,3.0622],[10.8292,3.1167],[10.842,3.181],[10.842,3.4943],[10.8748,3.5162],[10.9112,3.5707],[10.924,3.635],[10.924,3.775],[10.9112,3.8393],[10.8748,3.8938],[10.842,3.9157],[10.842,5.343],[14.286,5.343],[14.286,3.943],[11.788,3.943],[11.7237,3.9302],[11.6692,3.8938],[11.6328,3.8393],[11.62,3.775],[11.62,3.635],[11.6328,3.5707],[11.6692,3.5162],[11.7237,3.4798],[11.788,3.467],[14.286,3.467],[14.286,.468],[13.56,.468],[13.4957,.4552],[13.4412,.4188],[13.4048,.3643],[13.392,.3],[13.392,0],[13.4048,-.0643],[13.4412,-.1188],[13.4957,-.1552],[13.56,-.168],[13.942,-.168],[13.942,-4.332],[4.648,-4.332],[4.648,-.168],[6.25,-.168],[6.3143,-.1552],[6.3688,-.1188],[6.4052,-.0643],[6.418,0],[6.418,2.055],[6.4052,2.1193],[6.3688,2.1738],[6.3143,2.2102],[6.25,2.223],[5.73,2.223],[5.6657,2.2102],[5.6112,2.1738],[5.5873,2.138],[4.598,2.138],[4.598,2.351],[4.5852,2.4153],[4.5488,2.4698],[4.4943,2.5062],[4.43,2.519],[4.246,2.519],[4.1817,2.5062],[4.1272,2.4698],[4.0908,2.4153],[4.078,2.351],[4.078,1.786],[4.0908,1.7217],[4.1272,1.6672],[4.1817,1.6308],[4.246,1.618],[5.562,1.618],[5.562,.408],[.408,.408],[.408,8.6376],[.4443,8.6448],[.4988,8.6812],[.5352,8.7357],[.548,8.8],[.548,9],[.5352,9.0643],[.4988,9.1188],[.4443,9.1552],[.38,9.168],[.24,9.168]],[[10.41,-.168],[10.4743,-.1552],[10.5288,-.1188],[10.5652,-.0643],[10.578,0],[10.578,.3],[10.5652,.3643],[10.5288,.4188],[10.4743,.4552],[10.41,.468],[10.15,.468],[10.0857,.4552],[10.0312,.4188],[9.9948,.3643],[9.982,.3],[9.982,0],[9.9948,-.0643],[10.0312,-.1188],[10.0857,-.1552],[10.15,-.168]],[[3.33,9.168],[3.2657,9.1552],[3.2112,9.1188],[3.1748,9.0643],[3.162,9],[3.162,8.8],[3.1748,8.7357],[3.2112,8.6812],[3.2657,8.6448],[3.33,8.632],[3.552,8.632],[3.551,6.177],[3.5638,6.1127],[3.6002,6.0582],[3.6547,6.0218],[3.719,6.009],[4.078,6.009],[4.078,3.415],[4.0908,3.3507],[4.1272,3.2962],[4.1817,3.2598],[4.246,3.247],[4.43,3.247],[4.4943,3.2598],[4.5488,3.2962],[4.5852,3.3507],[4.598,3.415],[4.598,8.36],[4.6148,8.3712],[4.6512,8.4257],[4.664,8.49],[4.664,8.68],[4.6512,8.7443],[4.6148,8.7988],[4.598,8.81],[4.598,8.958],[4.5852,9.0223],[4.5488,9.0768],[4.4943,9.1132],[4.43,9.126],[4.354,9.126],[4.3103,9.1552],[4.246,9.168]]],[[[8.015,7.7935],[8.015,5.919],[6.418,5.919],[6.418,7.729],[7.193,7.729],[7.2573,7.7418],[7.3118,7.7782],[7.3482,7.8327],[7.361,7.897],[7.361,8.037],[7.3482,8.1013],[7.3118,8.1558],[7.2573,8.1922],[7.193,8.205],[6.418,8.205],[6.418,8.676],[8.609,8.676],[8.6733,8.6888],[8.7278,8.7252],[8.7642,8.7797],[8.777,8.844],[8.777,8.984],[8.7642,9.0483],[8.7278,9.1028],[8.6733,9.1392],[8.609,9.152],[6.422,9.152],[6.422,11.482],[9.542,11.482],[9.542,9.1417],[9.4752,9.1028],[9.4388,9.0483],[9.426,8.984],[9.426,8.844],[9.4388,8.7797],[9.4752,8.7252],[9.5297,8.6888],[9.594,8.676],[9.85,8.676],[9.9143,8.6888],[9.9688,8.7252],[10.0052,8.7797],[10.018,8.844],[10.018,11.482],[11.945,11.482],[12.0093,11.4948],[12.0638,11.5312],[12.1002,11.5857],[12.113,11.665],[13.026,11.665],[13.026,10.958],[11.9393,10.958],[11.8843,10.9952],[11.82,11.008],[11.705,11.008],[11.6407,10.9952],[11.5862,10.9588],[11.5498,10.9043],[11.537,10.84],[11.537,10.543],[11.5498,10.4787],[11.5862,10.4242],[11.6407,10.3878],[11.705,10.375],[13.026,10.375],[13.026,7.11],[13.0388,7.0457],[13.0752,6.9912],[13.1297,6.9548],[13.194,6.942],[14.286,6.942],[14.286,5.919],[8.491,5.919],[8.491,8.037],[8.4782,8.1013],[8.4418,8.1558],[8.3873,8.1922],[8.323,8.205],[8.144,8.205],[8.0797,8.1922],[8.0252,8.1558],[7.9888,8.1013],[7.976,8.037],[7.976,7.897],[7.9888,7.8327]],[[11.873,7.71],[11.8602,7.7743],[11.8238,7.8288],[11.7693,7.8652],[11.705,7.878],[11.26,7.878],[11.1957,7.8652],[11.1412,7.8288],[11.1048,7.7743],[11.092,7.71],[11.092,7.26],[11.1048,7.1957],[11.1412,7.1412],[11.1957,7.1048],[11.26,7.092],[11.705,7.092],[11.7693,7.1048],[11.8238,7.1412],[11.8602,7.1957],[11.873,7.26]]]],wohnen:[[[[.208,14.61],[.1479,16.2063],[.1333,16.2687],[.0965,16.321],[.0428,16.3558],[-.02,16.368],[-2.632,16.368],[-2.632,22.772],[30.632,22.772],[30.632,16.7948],[28.1031,16.588],[27.786,16.588],[27.7217,16.5752],[27.6672,16.5388],[27.6308,16.4843],[27.618,16.42],[27.618,2.148],[24.193,2.148],[24.193,16.417],[24.1796,16.4827],[24.1417,16.5379],[24.0851,16.5739],[24.019,16.5849],[16.204,16.3079],[15.7361,16.2776],[15.6753,16.2619],[15.6244,16.2249],[15.5908,16.1718],[15.579,16.11],[15.579,12.192],[13.618,12.192],[13.618,15.962],[13.6042,16.0287],[13.565,16.0845],[13.5069,16.1201],[13.4394,16.1297],[13.2407,16.1169],[5.8797,15.2659],[5.8216,15.2481],[5.7736,15.2108],[5.742,15.1588],[5.713,15.04],[5.713,9.1226],[5.6657,9.1132],[5.6112,9.0768],[5.5748,9.0223],[5.562,8.958],[5.562,8.81],[5.5452,8.7988],[5.5088,8.7443],[5.496,8.68],[5.496,8.49],[5.5088,8.4257],[5.5452,8.3712],[5.562,8.36],[5.562,3.155],[5.5748,3.0907],[5.6112,3.0362],[5.6657,2.9998],[5.73,2.987],[6.25,2.987],[6.3143,2.9998],[6.37,3.038],[9.32,3.038],[9.3843,3.0508],[9.4388,3.0872],[9.4752,3.1417],[9.488,3.206],[9.488,3.311],[9.4752,3.3753],[9.4388,3.4298],[9.3843,3.4662],[9.32,3.479],[6.418,3.479],[6.418,5.343],[9.152,5.343],[9.152,4.63],[7.36,4.63],[7.2957,4.6172],[7.2412,4.5808],[7.2048,4.5263],[7.192,4.462],[7.192,4.359],[7.2048,4.2947],[7.2412,4.2402],[7.2957,4.2038],[7.36,4.191],[9.32,4.191],[9.3843,4.2038],[9.4446,4.2489],[9.4843,4.2568],[9.5388,4.2932],[9.5752,4.3477],[9.588,4.412],[9.588,5.0064],[10.386,5.0035],[10.386,3.181],[10.3988,3.1167],[10.4352,3.0622],[10.4897,3.0258],[10.554,3.013],[10.674,3.013],[10.7383,3.0258],[10.7928,3.0622],[10.8292,3.1167],[10.842,3.181],[10.842,3.4943],[10.8748,3.5162],[10.9112,3.5707],[10.924,3.635],[10.924,3.775],[10.9112,3.8393],[10.8748,3.8938],[10.842,3.9157],[10.842,4.722],[13.639,4.722],[13.6875,4.7316],[13.734,4.767],[14.286,4.767],[14.286,3.943],[11.788,3.943],[11.7237,3.9302],[11.6692,3.8938],[11.6328,3.8393],[11.62,3.775],[11.62,3.635],[11.6328,3.5707],[11.6692,3.5162],[11.687,3.5043],[11.6916,3.0084],[11.7145,2.934],[11.7431,2.9013],[11.781,2.8801],[11.8239,2.873],[12.4169,2.877],[12.4691,2.8886],[12.4989,2.911],[12.96,2.911],[13.0044,2.8787],[13.053,2.869],[14.286,2.869],[14.286,2.4206],[14.2361,2.4289],[13.9261,2.4169],[13.8775,2.4052],[13.8372,2.3756],[13.8114,2.3327],[13.8042,2.2832],[13.8282,1.8332],[13.8405,1.785],[13.8705,1.7452],[13.9134,1.72],[13.9627,1.7132],[14.286,1.7383],[14.286,.468],[13.9514,.468],[13.9698,.5428],[13.9548,.7878],[13.9448,.8299],[13.9213,.8662],[13.8239,.9255],[13.765,.94],[13.489,.94],[13.4036,.9187],[13.3601,.8942],[13.3294,.8548],[13.2974,.7908],[13.2844,.7239],[13.3044,.4739],[13.3164,.4294],[13.3434,.3921],[13.382,.3668],[13.4043,.362],[13.392,.3],[13.392,0],[13.4048,-.0643],[13.4412,-.1188],[13.4957,-.1552],[13.56,-.168],[13.942,-.168],[13.942,-4.332],[4.648,-4.332],[4.648,-3.4692],[4.8328,-3.4855],[4.8822,-3.4801],[4.9258,-3.4561],[4.9828,-3.4081],[5.0163,-3.3641],[5.028,-3.31],[5.0043,-.168],[6.25,-.168],[6.3143,-.1552],[6.3688,-.1188],[6.4052,-.0643],[6.418,0],[6.418,.5818],[6.433,.6356],[6.456,1.5066],[6.4451,1.5615],[6.418,1.5979],[6.418,2.055],[6.4052,2.1193],[6.3688,2.1738],[6.3143,2.2102],[6.25,2.223],[5.73,2.223],[5.6657,2.2102],[5.6112,2.1738],[5.5873,2.138],[4.598,2.138],[4.598,2.351],[4.5852,2.4153],[4.5488,2.4698],[4.4943,2.5062],[4.43,2.519],[4.246,2.519],[4.1817,2.5062],[4.1272,2.4698],[4.0908,2.4153],[4.078,2.351],[4.078,1.786],[4.0908,1.7217],[4.1272,1.6672],[4.1817,1.6308],[4.246,1.618],[5.0841,1.618],[5.0859,.408],[2.406,.408],[2.406,.583],[2.3856,.7201],[2.613,1.6085],[2.617,1.662],[2.6014,1.7231],[2.2954,2.2811],[2.2694,2.314],[2.22,2.3427],[2.17,2.353],[2.12,2.3427],[2.0706,2.314],[2.0446,2.2811],[1.785,1.8076],[1.5254,2.2811],[1.4994,2.314],[1.464,2.3367],[1.4,2.353],[1.336,2.3367],[1.3006,2.314],[1.2746,2.2811],[1.03,1.8349],[.7854,2.2811],[.7594,2.314],[.71,2.3427],[.66,2.353],[.61,2.3427],[.5606,2.314],[.5346,2.2811],[.408,2.0501],[.408,8.6376],[.4443,8.6448],[.4988,8.6812],[.5352,8.7357],[.548,8.8],[.548,9],[.5352,9.0643],[.4988,9.1188],[.4443,9.1552],[.38,9.168],[.24,9.168],[.208,9.1616]],[[10.4743,-.1552],[10.5288,-.1188],[10.5652,-.0643],[10.578,0],[10.578,.2343],[13.0813,.221],[13.1299,.2304],[13.1712,.2576],[13.199,.2985],[13.209,.347],[13.218,1.481],[13.2086,1.5299],[13.1812,1.5714],[13.1398,1.5992],[13.091,1.609],[10.121,1.609],[10.0724,1.5993],[10.0312,1.5718],[10.0037,1.5306],[9.994,1.482],[9.994,.3603],[9.982,.3],[9.982,0],[9.9948,-.0643],[10.0312,-.1188],[10.0857,-.1552],[10.15,-.168],[10.41,-.168]],[[3.2657,9.1552],[3.2112,9.1188],[3.1748,9.0643],[3.162,9],[3.162,8.8],[3.1748,8.7357],[3.2112,8.6812],[3.2657,8.6448],[3.33,8.632],[3.552,8.632],[3.551,6.177],[3.5638,6.1127],[3.6002,6.0582],[3.6547,6.0218],[3.719,6.009],[4.078,6.009],[4.078,3.415],[4.0908,3.3507],[4.1272,3.2962],[4.1817,3.2598],[4.246,3.247],[4.43,3.247],[4.4943,3.2598],[4.5488,3.2962],[4.5852,3.3507],[4.598,3.415],[4.598,8.36],[4.6148,8.3712],[4.6512,8.4257],[4.664,8.49],[4.664,8.68],[4.6512,8.7443],[4.6148,8.7988],[4.598,8.81],[4.598,8.958],[4.5852,9.0223],[4.5488,9.0768],[4.4943,9.1132],[4.43,9.126],[4.354,9.126],[4.3103,9.1552],[4.246,9.168],[3.33,9.168]],[[10.3458,-1.9006],[10.2987,-1.9517],[10.1727,-2.2007],[10.159,-2.258],[10.159,-2.584],[10.165,-2.6225],[10.208,-2.7575],[10.2394,-2.809],[10.4374,-3.006],[10.4874,-3.0367],[10.6214,-3.0807],[10.662,-3.087],[12.793,-3.07],[12.8582,-3.0514],[13.0382,-2.9414],[13.0804,-2.8992],[13.1904,-2.7192],[13.209,-2.653],[13.209,-2.189],[13.1904,-2.1228],[13.0804,-1.9428],[13.0297,-1.8959],[12.7807,-1.7689],[12.722,-1.755],[10.591,-1.772],[10.5258,-1.7906]],[[8.0389,-2.6205],[7.0645,-2.624],[7.0103,-2.6364],[6.9453,-2.6674],[6.9031,-2.6999],[6.878,-2.7469],[6.833,-2.9235],[6.847,-3.6325],[6.8562,-3.6773],[6.8806,-3.716],[6.9736,-3.817],[7.0147,-3.8468],[7.0643,-3.858],[7.5797,-3.869],[9.0597,-3.872],[9.1182,-3.8579],[9.2502,-3.7899],[9.2903,-3.7574],[9.3142,-3.7116],[9.383,-3.4527],[9.404,-1.9047],[9.39,-.4328],[9.362,-.1995],[9.3329,-.1329],[9.2829,-.0739],[9.24,-.0411],[9.1874,-.029],[8.3754,-.02],[8.1372,-.0841],[8.0938,-.1067],[8.0622,-.144],[8.0469,-.1905],[8.0505,-.2393],[8.0719,-.3181],[8.02,-.5091]],[[6.4362,-1.5123],[6.4045,-1.5458],[6.3868,-1.5885],[6.3338,-1.8365],[6.3363,-1.8994],[6.3653,-1.9964],[6.3845,-2.035],[6.5125,-2.21],[6.546,-2.2416],[6.745,-2.3645],[6.942,-2.4245],[6.9881,-2.4297],[7.3081,-2.4067],[7.3498,-2.3964],[7.4528,-2.3514],[7.4955,-2.3209],[7.6765,-2.1239],[7.6984,-2.0911],[7.7091,-2.0532],[7.7321,-1.8622],[7.7246,-1.8015],[7.6636,-1.6425],[7.6299,-1.5935],[7.4039,-1.3905],[7.3695,-1.3685],[7.2336,-1.3146],[7.2877,-1.2568],[7.3139,-1.2147],[7.3219,-1.1657],[7.3149,-.9587],[7.3037,-.9105],[7.2748,-.8703],[7.0998,-.7063],[7.0577,-.6801],[7.0087,-.6721],[6.8017,-.6791],[6.7535,-.6903],[6.7133,-.7192],[6.5493,-.8942],[6.5231,-.9363],[6.5151,-.9853],[6.5221,-1.1923],[6.5333,-1.2405],[6.5622,-1.2807],[6.6462,-1.3594]],[[5.6227,-2.8966],[5.5849,-2.8942],[5.5268,-2.9043],[5.4796,-2.9395],[5.3166,-3.1345],[5.2945,-3.1729],[5.287,-3.2164],[5.288,-3.5114],[5.2943,-3.5505],[5.3124,-3.5858],[5.4924,-3.8328],[5.5362,-3.8706],[5.6722,-3.9416],[5.7286,-3.956],[5.9936,-3.961],[6.0318,-3.9558],[6.2218,-3.8355],[6.2599,-3.7953],[6.3949,-3.5703],[6.41,-3.5325],[6.4123,-3.4918],[6.3883,-3.2628],[6.3633,-3.1994],[6.1933,-2.9744],[6.0326,-2.8489],[5.9985,-2.831],[5.9606,-2.8241],[5.7444,-2.8238]]],[[[1.635,.408],[1.635,.583],[1.6155,.7197],[1.7746,1.3412],[1.835,1.0046],[1.9468,.6705],[1.935,.583],[1.935,.408]]],[[[.896,.408],[.896,.583],[.8756,.7201],[1.017,1.2723],[1.0698,.9861],[1.1766,.6719],[1.164,.583],[1.164,.408]]],[[[8.015,5.919],[6.418,5.919],[6.418,7.729],[7.193,7.729],[7.2573,7.7418],[7.3118,7.7782],[7.3482,7.8327],[7.361,7.897],[7.361,8.037],[7.3482,8.1013],[7.3118,8.1558],[7.2573,8.1922],[7.193,8.205],[6.418,8.205],[6.418,8.676],[8.609,8.676],[8.6733,8.6888],[8.7278,8.7252],[8.7642,8.7797],[8.777,8.844],[8.777,8.984],[8.7642,9.0483],[8.7278,9.1028],[8.6733,9.1392],[8.609,9.152],[6.422,9.152],[6.422,11.482],[9.542,11.482],[9.542,9.1417],[9.4752,9.1028],[9.4388,9.0483],[9.426,8.984],[9.426,8.844],[9.4388,8.7797],[9.4752,8.7252],[9.5297,8.6888],[9.594,8.676],[9.85,8.676],[9.9143,8.6888],[9.9688,8.7252],[10.0052,8.7797],[10.018,8.844],[10.018,11.482],[11.945,11.482],[12.0093,11.4948],[12.0638,11.5312],[12.1002,11.5857],[12.113,11.665],[13.026,11.665],[13.026,10.958],[11.9393,10.958],[11.8843,10.9952],[11.82,11.008],[11.705,11.008],[11.6407,10.9952],[11.5862,10.9588],[11.5498,10.9043],[11.537,10.84],[11.537,10.543],[11.5498,10.4787],[11.5862,10.4242],[11.6407,10.3878],[11.705,10.375],[13.026,10.375],[13.026,7.11],[13.0388,7.0457],[13.0752,6.9912],[13.1297,6.9548],[13.194,6.942],[14.286,6.942],[14.286,5.919],[8.491,5.919],[8.491,8.037],[8.4782,8.1013],[8.4418,8.1558],[8.3873,8.1922],[8.323,8.205],[8.144,8.205],[8.0797,8.1922],[8.0252,8.1558],[7.9888,8.1013],[7.976,8.037],[7.976,7.897],[7.9888,7.8327],[8.015,7.7935]],[[11.8602,7.7743],[11.8238,7.8288],[11.7693,7.8652],[11.705,7.878],[11.26,7.878],[11.1957,7.8652],[11.1412,7.8288],[11.1048,7.7743],[11.092,7.71],[11.092,7.26],[11.1048,7.1957],[11.1412,7.1412],[11.1957,7.1048],[11.26,7.092],[11.705,7.092],[11.7693,7.1048],[11.8238,7.1412],[11.8602,7.1957],[11.873,7.26],[11.873,7.71]]]]},vorplatz:[2.3794,2.2997,2.2852,2.2702,2.2546,2.2528,2.2713],strasse:{x:-3,y:14,z:[[2597,2561,2555,2347,2219,2183,2147,2112,2078,2044,2007,1998,1952,1988,1987,1948,1852,1737,1742,1809,1847,1836,1867,1898,2080,1888,1787,1691,1639,1605,1570,1654,1739,1726,1703],[2530,2514,2480,2400,2345,2323,2297,2268,2252,2264,2289,2273,2227,2239,2233,2160,2079,1974,1922,1978,2036,2011,2039,2125,2185,2048,1920,1797,1716,1680,1656,1744,1832,1818,1783],[2491,2471,2442,2394,2368,2349,2328,2311,2297,2296,2314,2328,2313,2315,2295,2247,2214,2202,2173,2146,2146,2114,2107,2117,2091,2052,1965,1855,1790,1760,1749,1811,1891,1887,1844],[2487,2463,2439,2398,2369,2343,2325,2307,2284,2265,2257,2258,2258,2247,2223,2207,2204,2189,2165,2142,2105,2084,2071,2065,2050,2014,1955,1886,1845,1823,1806,1818,1852,1845,1821],[2503,2479,2455,2428,2403,2376,2350,2323,2296,2273,2255,2229,2212,2191,2172,2170,2178,2158,2128,2117,2043,2028,2016,1998,1984,1961,1918,1883,1851,1828,1796,1775,1771,1779,1771],[2520,2493,2473,2452,2420,2400,2374,2347,2321,2296,2277,2252,2234,2208,2187,2170,2158,2136,2114,2097,2051,2024,2011,1985,1976,1982,1916,1880,1852,1833,1805,1786,1751,1746,1750],[2525,2498,2476,2455,2433,2413,2391,2367,2339,2311,2293,2265,2257,2228,2200,2182,2163,2145,2117,2089,2070,2043,2018,1996,1978,1958,1924,1894,1866,1840,1818,1792,1771,1753,1743],[2512,2486,2463,2440,2418,2404,2384,2369,2347,2325,2306,2288,2265,2239,2210,2189,2175,2151,2122,2100,2080,2056,2029,2008,1990,1963,1934,1905,1875,1854,1833,1812,1788,1766,1747],[2519,2495,2468,2434,2410,2391,2380,2369,2348,2319,2294,2271,2253,2235,2206,2184,2167,2144,2122,2097,2075,2054,2029,2010,1989,1957,1930,1904,1880,1860,1840,1825,1800,1773,1754],[2553,2532,2507,2472,2437,2416,2406,2402,2391,2381,2366,2330,2298,2284,2273,2244,2190,2145,2109,2108,2098,2068,2037,2004,1974,1953,1937,1909,1884,1854,1831,1812,1808,1786,1766]]},wiese:{x:0,y:-22,z:[[140,46,20,4,-12,-36,-55,-89,-117,-150,-176,-216,-252,-314,-357,-391,-419,-447,-468,-502,-537,-558,-582,-622,-638,-671,-644,-695,-921],[121,50,23,-5,-24,-56,-98,-125,-143,-169,-181,-248,-283,-354,-381,-410,-448,-482,-511,-536,-546,-568,-589,-616,-647,-660,-667,-666,-857],[102,56,30,1,-20,-60,-89,-120,-134,-157,-148,-215,-230,-286,-320,-361,-395,-414,-430,-453,-485,-517,-546,-556,-561,-575,-597,-600,-762],[83,83,58,37,11,-26,-55,-86,-104,-122,-114,-163,-177,-223,-253,-288,-325,-353,-384,-412,-435,-461,-475,-479,-496,-510,-522,-537,-672],[64,64,64,46,29,9,-7,-43,-72,-88,-95,-128,-145,-180,-201,-228,-262,-279,-299,-332,-365,-388,-390,-390,-405,-414,-430,-474,-581],[46,46,46,43,27,10,-8,-28,-52,-70,-84,-106,-121,-129,-142,-166,-199,-221,-243,-274,-296,-310,-311,-312,-320,-326,-343,-390,-465],[27,27,27,27,27,17,1,-19,-44,-63,-73,-83,-81,-77,-93,-119,-152,-173,-197,-221,-239,-247,-242,-247,-250,-263,-279,-324,-380],[8,8,8,8,8,7,-1,-18,-45,-58,-64,-74,-72,-68,-73,-95,-122,-139,-159,-176,-187,-192,-184,-184,-184,-198,-213,-265,-316],[-11,-11,-11,-11,-11,-11,-13,-25,-42,-50,-58,-64,-59,-60,-65,-78,-98,-109,-127,-144,-154,-149,-141,-134,-134,-135,-143,-190,-235],[-30,-30,-30,-30,-30,-30,-30,-30,-38,-48,-56,-62,-56,-57,-64,-69,-87,-91,-104,-115,-118,-109,-106,-102,-99,-95,-95,-123,-162],[-49,-49,-49,-49,-49,-49,-49,-49,-49,-54,-58,-64,-60,-61,-65,-67,-76,-80,-87,-92,-89,-83,-80,-77,-75,-75,-76,-85,-108],[-68,-68,-68,-68,-68,-68,-68,-68,-68,-68,-69,-71,-71,-70,-71,-71,-72,-74,-78,-79,-78,-77,-75,-74,-73,-73,-73,-75,-86],[-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78],[-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78],[-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78],[-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78],[-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78,-78]]}};var vi=["UG","EG"],Qs={UG:0,EG:2.74},rs=Math.abs,vt=(i,e,t)=>Math.max(e,Math.min(i,t)),ss=(i,e,t,n,s,r)=>i>t&&i<s&&e>n&&e<r,Bp=i=>{let e=i.map(n=>n[0]),t=i.map(n=>n[1]);return{p:i,x:Math.min(...e),y:Math.min(...t),X:Math.max(...e),Y:Math.max(...t)}},Ah=(i,e,t)=>{if(e<i.x||t<i.y||e>i.X||t>i.Y)return!1;let n=!1,s=i.p;for(let r=0,a=s.length-1;r<s.length;a=r++){let o=s[r],l=s[a];o[1]>t!=l[1]>t&&e<(l[0]-o[0])*(t-o[1])/(l[1]-o[1])+o[0]&&(n=!n)}return n},Ga={};for(let i of vi){Ga[i]={};for(let e of["leer","wohnen"])Ga[i][e]=Zn[i][e].map(t=>t.map(Bp))}function js(i,e,t){let n=vt(e-i.x,0,i.z[0].length-1.00001),s=vt(t-i.y,0,i.z.length-1.00001),r=Math.floor(n),a=Math.floor(s),o=l=>i.z[l][r]+(i.z[l][r+1]-i.z[l][r])*(n-r);return(o(a)*(1-s+a)+o(a+1)*(s-a))*.001}var Ch=i=>i<13.954?14.499+i*1.314/13.954:15.813+(i-13.954)*.384/14.026,Rh=i=>i<2.5?-.038+i*.171/2.5:i<12.7?.133+(i-2.5)*1.397/10.2:1.53+(i-12.7)*.25/3.52;function kp(i,e){let t=Ch(i),n=js(Zn.strasse,i,17.33)+.006,s=js(Zn.strasse,i,t)+.006,r=vt((i-23.1)/.87,0,1)*vt((28.55-i)/.55,0,1),a=vt((i-12.65)/.72,0,1)*vt((16.6-i)/.76,0,1),o=s+(Rh(t)-s)*r+(2.163-s)*a;return e<17.33?o+(n-o)*vt((e-t)/(17.33-t),0,1):js(Zn.strasse,i,e)+.006-.053*vt((e-17.33)/.38,0,1)}function yi(i,e,t){if(e>=Ch(i))return kp(i,e);if(i>=23.97&&e>=0)return Rh(e);if(t==="EG"&&i>=13.37&&i<=15.84&&e>12)return 1.717+.127*vt((12.59-e)/.32,0,1)+.446*vt((e-14.77)/1.06,0,1);if(i>17.61&&e<0){if(e>=-6.575)return-.038;let c=js(Zn.wiese,i,e),h=vt((i-21.87)/.48,0,1)*vt((e+11.87)/.46,0,1),p=vt((19.18-i)/.42,0,1)*vt((e+14.13)/.55,0,1);return c+Math.max(h,p,vt((e+7.035)/.445,0,1))*(-.038-c)}if(t==="EG"){if(i>=5.95||e<.1)return 2.74;if(e<=9){let f=i<4.33;return 2.74-.09*vt((e-3.55)/(f?4.95:1.54),0,1)}let c=Math.min(5,Math.floor(Math.max(0,i))),h=Zn.vorplatz,p=h[c]+(h[c+1]-h[c])*(i-c)/(c===5?.95:1);return e<9.72?2.648-(e-9)*.055:2.6084+(p-2.6084)*vt((e-9.72)/(14.499+.094163*i-9.72),0,1)}if(e>=0)return 0;let n=c=>{let h=vt(c,0,1);return h*h*(3-2*h)},s=(c,h,p)=>c+(h-c)*n(p);if(i<4.115&&e>-4.865){let c=e>-2.426?-.036+.012*(e+2.426):-.036-.0135*(e+2.426);return s(c,0,(e+.27)/.27)}if(e>=-4.616)return 0;let r=n((i-3.14)/2.56)*n((8.129-i)/2.096)*n((-8.975-e)/1.51)*n((14.813+e)/3.914),a=js(Zn.wiese,i,e),o=a+(.298-a)*r,l=c=>s(c,a+(-.038-a)*vt((e+14.13)/.55,0,1),(i-17.172)/.438);if(e>-9.226){let c=s(0,-.003+.014*(e+4.865),(-e-4.629)/.259);return l(s(o,c,(e+9.226)/.417))}return l(o)}function Ph(i,e){return ss(i,e,6.24,3.311,9.32,5.52)}function Mi(i,e,t,n,s=!1){return!(!Ga[t]||!Number.isFinite(i+e)||n.wohnen&&bl(i,e,t,n.sitze)||n.wohnen&&n.stellgrenze?.(i,e,t)||!Ga[t][n.wohnen?"wohnen":"leer"].some(([a,...o])=>Ah(a,i,e)&&!o.some(l=>Ah(l,i,e)))||t==="EG"&&(!n.tor&&ss(i,e,.18,8.691,3.5,9.152)||n.auto===1&&ss(i,e,.59,3.5,2.94,8.417)||n.auto===2&&ss(i,e,.69,9.504,3.014,14.424))||!s&&(Ph(i,e)||t==="UG"&&ss(i,e,9.27,3.27,9.49,4.429)||t==="EG"&&ss(i,e,9.27,4.39,9.521,5.501)))}function er(i,e,t,n,s=1.65){if(Mi(i,e,t,n))return[i,e];for(let r=.081;r<=s;r+=.078){let a=Math.ceil(2*Math.PI*r/.094);for(let o=0;o<a;o++){let l=2*Math.PI*o/a,c=i+r*Math.cos(l),h=e+r*Math.sin(l);if(Mi(c,h,t,n))return[c,h]}}return null}function Gp(i,e){return e.startsWith(i+" |")||i==="UG"&&e.startsWith("GA |")}function xi(i,e,t,n=t.wert){let[s,r]=t.bb,a=t.angel;if(t.schub)i-=t.schub[0]*n,e-=t.schub[1]*n;else if(t.klappe){let o=Math.max(rs(s[1]-a[2]),rs(r[1]-a[2])),l=a[1]-Math.sin(n*t.winkel*Math.PI/180)*o;return Math.hypot(Math.max(0,s[0]-i,i-r[0]),Math.max(0,Math.min(a[1],l)-e,e-Math.max(a[1],l)))}else if(n>0){let o=-t.winkel*Math.PI*n/180,l=Math.cos(o),c=Math.sin(o),h=i-a[0],p=e-a[1];i=a[0]+l*h-c*p,e=a[1]+c*h+l*p}return Math.hypot(Math.max(0,s[0]-i,i-r[0]),Math.max(0,-r[2]-e,e+s[2]))}var _n=i=>/Kühlschrank|Inselauszug|Backofen|Geschirrspüler|Sekretär|Treppenauszug|Schuhfach/.test(i),tr=i=>i.replace(/^(?:UG|EG|GA) \| /,"").replace(/ \d\d$/,"").replace("Werkstatttuer","Garagent\xFCr").replace("WC am Sport","G\xE4ste-WC").replace("Hof des Gartenzimmers","Hof am Kinderzimmer").replace("Bad am Gartenzimmer","Kinderbad").replace("Gartenzimmer","Kinderzimmer").replace("Eltern zur Terrasse","Schlafzimmer zur Terrasse").replace("Lager","Hauswirtschaft").replace("Sport zur Terrasse","Terrasse").replace("Sekret\xE4r","Schminkplatz").replace(/^Gartentor$/,i.endsWith("02")?"Wiesentor":"Hofportal").replace(/^Treppenauszug$/,i.endsWith("02")?"Auszug rechts":"Auszug links");function Ih(i,e,t,n,s){let r=Object.entries(t),a="EG",o=null;function l(x,y,b,A,T){let E=xi(y,b,x),I=xi(A,T,x);return E<.134&&E<I-1e-6}function c(x,y){return Gp(a,x)&&(!_n(x)||i.wohnen)&&y.teile.some(b=>b.visible)}function h(x,y){let{x:b,y:A}=e,T=b+x,E=A+y,I=Ph(T,E),S=a,M=o;if(I&&o===null){if(b<9.32)return!1;let P=vi.indexOf(a)-(E<4.41?1:0);if(P<0||P>=vi.length-1||rs(E-4.41)<.178)return!1;M=P}else if(!I&&o!==null){if(T<9.32)return!1;S=vi[o+(E<4.41?1:0)],M=null}if(T>=23.97&&E>1.99&&E<3.03&&(S=E>=2.5?"EG":"UG"),!Mi(T,E,S,i,M!==null))return!1;if(!I&&o===null){for(let[P,N]of r)if(c(P,N)&&l(N,T,E,b,A))return!1}if(a=S,o=M,e.x=T,e.y=E,o!==null){let P=Qs[vi[o]],N=Qs[vi[o+1]]-P,k=vt((9.32-T)/1.96,0,1)*.5,X=E>4.41?k:1-k;e.z=P+X*N+e.hoehe,a=vi[o+(X>.5?1:0)]}else e.z=yi(T,E,a)+e.hoehe;return!0}function p(x,y,b=1/60){let{x:A,y:T}=e,E=Math.hypot(x,y);if(E<=1e-8)return!1;if(i.automatisch&&o===null){let M=x/E,P=y/E,N=Math.max(.8,Math.min(4.65,Math.max(E/Math.max(.003,b),i.tempo||1.52)));if(a==="EG"&&!i.tor&&rs(P)>.28){let U=(8.92-T)/P;U>=0&&U<2.58&&A+M*U>.46&&A+M*U<3.28&&s(vt((U-.26)*950/N,0,1260))}let k=null,X=2;for(let[U,D]of r){if(i.tueren[U]||!c(U,D)||_n(U)||/Französisches Fenster/.test(U))continue;let L=xi(A,T,D,0);if(L>1.77||L>=X)continue;let q=!D.schub&&xi(A,T,D,.32)<L&&!U.includes("WC am Sport");if(L>(q?1.48:D.schub?.728:.642))continue;let[$,se]=D.bb,ge=se[0]-$[0]<se[2]-$[2],Ge=ge?M:P;if(Math.abs(Ge)<.39)continue;let qe=((ge?($[0]+se[0])/2:-($[2]+se[2])/2)-(ge?A:T))/Ge;if(qe<-.04||qe>1.68)continue;let Je=ge?T+P*qe:A+M*qe;Je<(ge?-se[2]:$[0])+.046||Je>(ge?-$[2]:se[0])-.046||(X=L,k=U)}if(k){let U=t[k],D=xi(A,T,U,0),L=vt((D-.15)*914/N,45,U.schub?418:330),O=q=>{for(let $=1;$<=16;$++){let se=$/16,ge=N*(q*se/1e3+.018);if(xi(A+M*ge,T+P*ge,U,se*se*(3-2*se))<.159)return!1}return!0};for(;L>60&&!O(L);)L*=.76;(L<=60||!O(L))&&(L=-1),n(k,!0,L)}}let I=Math.max(1,Math.ceil(E/.038));x/=I,y/=I;let S=!1;for(let M=0;M<I;M++){if(h(x,y)){S=!0;continue}rs(x)>1e-5&&h(x,0)&&(S=!0),rs(y)>1e-5&&h(0,y)&&(S=!0)}return S}function f(){if(i.modus!=="gehen")return null;let x=2.38,y=null,b=Math.sin(e.yaw),A=Math.cos(e.yaw);for(let[T,E]of r){if(!c(T,E))continue;let I=xi(e.x,e.y,E);if(I>2.25)continue;let S=E.mitte.x-e.x,M=-E.mitte.z-e.y,P=E.mitte.y-e.z,N=(S*b+M*A+P*Math.tan(e.pitch))/(Math.hypot(S,M,P)*Math.sqrt(1+Math.tan(e.pitch)**2)+1e-5);if(N<-.04&&I>.31)continue;let k=I+(1-N)*1.03;k<x&&(x=k,y=T)}return y}function m(x){o=null,a=x.eb==="GA"?"UG":x.eb,e.x=x.x,e.y=x.y,e.z=x.z,e.hoehe=x.z-yi(x.x,x.y,a)}function g(x,y){a=x.eb,o=x.treppe,e.x=x.x,e.y=x.y,e.z=x.z+y,e.hoehe=y}function _(x){e.z+=x-e.hoehe,e.hoehe=x}let u=()=>a==="UG"&&(e.x>23.97||e.y<0&&(e.y<-4.86||e.x<4.08||e.x>14.56&&e.y<-2.97));function d(){return{eb:u()?"GA":a,x:e.x,y:e.y,z:e.z,yaw:e.yaw,treppe:o}}return{versuch:p,setzen:m,nah:f,ort:d,augen:_,schritt:h,fuehren:g}}function Lh(i,e){let{$:t,clamp:n,rad:s}=i,{st:r,cam:a,anfordern:o,obj:l,blick:c,istFrei:h,laufe:p,oeffnen:f}=e,m=t("#perspektive"),g=t("#hsteuer"),_=new Set,u=new Map,d=0,x=0,y,b,A,T=0,E=0;function I(){_.clear(),u.clear(),d=x=T=E=0;let L=t("#hkugel");L&&(L.style.transform=""),m.classList.remove("zieht"),b=null}let S=L=>{L.key&&_.delete(L.key.toLowerCase())};window.addEventListener("keyup",S),window.addEventListener("blur",I),document.addEventListener("visibilitychange",I);function M(L,O,q){let $=g.getBoundingClientRect();L=(L-$.x)/$.width*2-1,O=(O-$.y)/$.height*2-1;let se=Math.max(.73,Math.hypot(L,O));d=L/se,x=-O/se,t("#hkugel").style.transform=`translate(${d*$.width*.296}px,${-x*$.height*.296}px)`,o(!0)}g.onpointerdown=L=>{L.preventDefault(),g.setPointerCapture(L.pointerId),b=L.pointerId,M(L.clientX,L.clientY)},g.onpointermove=L=>{b===L.pointerId&&M(L.clientX,L.clientY)},g.onlostpointercapture=L=>{b===L.pointerId&&(b=null,d=x=0,t("#hkugel").style.transform="",o(!0))};let P=()=>{let[[L,O],[q,$]]=[...u.values()];return Math.max(1,Math.hypot(L-q,O-$))};function N(L){h()?a.fov=n(a.fov*L,34,95):a.r=n(a.r*L,r.schnitt==="alle"?14.5:4.2,56),o(!0)}function k(L,O){c();let q=l().treffer(L,O,!0,h()?4.6:80);if(!e.platz?.antippen(q)){if(q?.u.art==="tuer")return f(q.u.name);if(q?.u.art==="tor")return e.konfig("tor");!h()&&q&&r.schnitt!=="alle"&&["UG","EG"].includes(q.u.eb)&&Math.abs(q.face.normal.y)>.72&&e.hinein(q.point.x,-q.point.z,q.u.eb)}}m.onpointerdown=L=>{e.aktiv()&&(L.preventDefault(),m.setPointerCapture(L.pointerId),m.classList.add("zieht"),u.set(L.pointerId,[L.clientX,L.clientY]),u.size===1?y={x:L.clientX,y:L.clientY,t:performance.now(),k:L.button,weg:0}:y&&(y.weg=99))},m.onpointermove=L=>{let O=u.get(L.pointerId);if(!O||!y)return;let q=u.size===2?P():1,$=L.clientX-O[0],se=L.clientY-O[1];if(O[0]=L.clientX,O[1]=L.clientY,y.weg+=Math.hypot($,se),u.size===2){N(q/P());return}if(!(y.weg<3)){if(!h()&&(y.k===2||L.shiftKey)){let ge=a.r*1.2/m.clientHeight;a.x=n(a.x-ge*($*Math.cos(a.yaw)+se*Math.sin(a.yaw)),r.schnitt==="alle"?5:1,r.schnitt==="alle"?12:16),a.y=n(a.y-ge*(-$*Math.sin(a.yaw)+se*Math.cos(a.yaw)),r.schnitt==="alle"?-4.4:-13,r.schnitt==="alle"?3:9)}else{let ge=h()?Math.tan(a.fov*s*.5)*1.92/m.clientHeight:3.4/m.clientWidth;a.yaw-=$*ge,h()?a.pitch=n(a.pitch+se*ge,-1.49,1.49):a.pitch=n(a.pitch-se*ge,-1.563,-.065)}o(!0)}},m.onpointerup=L=>{y&&u.size===1&&y.k===0&&y.weg<6&&performance.now()-y.t<700&&k(L.clientX,L.clientY),u.delete(L.pointerId)},m.onlostpointercapture=L=>{u.delete(L.pointerId),u.size||(m.classList.remove("zieht"),y=null)},m.oncontextmenu=L=>L.preventDefault(),m.addEventListener("wheel",L=>{L.preventDefault(),N(Math.exp(L.deltaY*(L.deltaMode===1?.028:.0014)))},{passive:!1});function X(L,O){return["w","s","a","d","arrowup","arrowleft","arrowdown","arrowright","q","e","shift"].includes(L)?(_.add(L),o(!0),!0):!1}let U=(...L)=>L.some(O=>_.has(O))?1:0;function D(L){if(i.fenster)return(_.size||d||x||T||E)&&I(),!1;let O=d+U("d","arrowright")-U("a","arrowleft"),q=x+U("w","arrowup")-U("s","arrowdown"),$=U("e")-U("q"),se=Math.max(1,Math.hypot(O,q));O/=se,q/=se;let ge=i.reduzieren?1:1-Math.exp(-L*22);if(T+=(O-T)*ge,E+=(q-E)*ge,Math.abs(T)<.006&&(T=0),Math.abs(E)<.006&&(E=0),!T&&!E&&!$)return!1;if(a.yaw+=$*L*1.3,!h())a.yaw+=T*L*1.17,a.pitch=n(a.pitch-E*L*.92,-1.563,-.065);else{let Ge=r.tempo*L*(U("shift")?1.65:1)*(e.ort().treppe!=null?.77:1),qe=Math.sin(a.yaw),Je=Math.cos(a.yaw);p((T*Je+E*qe)*Ge,(-T*qe+E*Je)*Ge,L)}return!0}return{taste:X,schritt:D,halt:I,naeher:N}}function Dh(i,e){let{st:t,update:n}=e,{$:s,icon:r,btn:a,pad:o}=i,l=0,c=null;function h(){cancelAnimationFrame(l),l=0;let _=s('[data-do="tageslauf"]');_&&(_.innerHTML=r("Play",16)+"<span>Tageslauf</span>",_.setAttribute("aria-pressed","false"))}function p(){if(!c?.isConnected)return;let _=qa(t.minute)+" Uhr";s("#huhr").textContent=_,c.value=t.minute,c.style.setProperty("--teil",(t.minute-360)/960*100+"%"),c.setAttribute("aria-valuetext",_);let u=Si(t.monat,t.minute,t.kalendertag);s("#sonnenhoehe").textContent=(u.h>=0?"Sonne "+Math.round(u.h)+"\xB0 \xFCber dem Horizont":"Sonne unter dem Horizont")+" \xB7 "+u.zone,i.tageslicht()}function f(){if(l){h();return}if(!c?.isConnected)return;let _=s('[data-do="tageslauf"]');_.innerHTML=r("Pause",16)+"<span>Pause</span>",_.setAttribute("aria-pressed","true");let u=performance.now(),d=x=>{if(!c?.isConnected||document.hidden||i.fenster||i.ruhig){h();return}let y=Math.min(1320,360+5*Math.floor(Math.max(0,x-u)/80));t.minute!==y&&(t.minute=y,p(),n(!0)),t.minute<1320?l=requestAnimationFrame(d):h()};l=requestAnimationFrame(d)}let m=()=>`
    <div class="htageslicht">
      <div class="werkabschnitt"><label for="hzeit">Uhrzeit</label><output for="hzeit" id="huhr"></output></div>
      <input id="hzeit" type="range" min="360" max="1320" step="5" value="${t.minute}" aria-label="Uhrzeit">
      <div class="hskala"><span>6 Uhr</span><span>14 Uhr</span><span>22 Uhr</span></div>
      <div class="lichtaktionen">${a("tageslauf","Play","Tageslauf","pille primaer",'aria-pressed="false"')}<button data-do="tagzurueck" class="leise">Zur\xFCcksetzen</button></div>
      <div class="datumszeile">
        <select id="lichttag" aria-label="Tag">${Array.from({length:ir(t.monat,31)},(_,u)=>'<option value="'+(u+1)+'"'+(u+1===t.kalendertag?" selected":"")+">"+(u+1)+".</option>").join("")}</select>
        <select id="lichtmonat" aria-label="Monat">${Xa.map((_,u)=>'<option value="'+(u+1)+'"'+(u===t.monat-1?" selected":"")+">"+_+"</option>").join("")}</select>
        <span>2027</span>
      </div>
      <div class="kleinwahl jahreszeiten">${[3,6,9,12].map((_,u)=>'<button data-do="stichtag:'+_+'" aria-pressed="'+(t.monat===_&&t.kalendertag===21)+'">21. '+["M\xE4r","Jun","Sep","Dez"][u]+"</button>").join("")}</div>
      <div class="sonnendaten" id="sonnenhoehe"></div>
      <p class="modellhinweis">Lichtstudie zur Orientierung. Wetter und Umgebung k\xF6nnen abweichen.</p>
    </div>`;function g(_){if(c=s("#hzeit"),!!c){c.oninput=()=>{h(),t.minute=Number(c.value),p(),n(!0)};for(let u of[s("#lichttag"),s("#lichtmonat")])u.onchange=()=>{h(),t.monat=Number(s("#lichtmonat").value),t.kalendertag=ir(t.monat,Number(s("#lichttag").value)),n(!1),_(),s("#"+u.id)?.focus({preventScroll:!0})};p()}}return document.addEventListener("visibilitychange",()=>{document.hidden&&h()}),{halt:h,lauf:f,binden:g,aufbau:m}}var Uh={schutz:"Sonnenstand",tueren:"T\xFCren und Ger\xE4te"},Nh=i=>["Gartenzimmer","Eltern"].includes(i)?[0,4,1,2,3]:i==="S\xFCdglas"?[0,2]:pl[i]==="stoff"?[0,1]:pl[i]?[0,1,2,3]:[0],Vp=["Auf","Stoff","Raffstore","Beides","Plissee"];function Fh(i,e){let{st:t,update:n,standort:s,oeffnen:r,alle:a}=e,{$:o,$$:l,esc:c,knapp:h,icon:p,btn:f,ebenen:m}=i,g="",_="EG",u=()=>Object.keys(e.obj().bewegung),d=()=>o("#haus"),x=(D,L,O)=>`<div class="kleinwahl">${L.map(([q,$])=>`<button type="button" data-do="${c(D+":"+q)}" aria-pressed="${O===q}">${c($)}</button>`).join("")}</div>`,y=(D,L,O,q)=>`<button class="schalter" data-do="${c(D)}" role="switch" aria-checked="${O}">${p(q,17)}<span>${c(L)}</span><i></i></button>`,b=(D,L="")=>`<div class="werkabschnitt">${c(D)}<small>${c(L)}</small></div>`,A=()=>Si(t.monat,t.minute,t.kalendertag).h<1,T=Dh(i,e),E=()=>t.schnitt!=="alle"?"":T.aufbau(),I=()=>{switch(g){case"schutz":return`
     ${E()}
     <h3 class="sichttitel">Sichtschutz</h3>
     ${Ks.map(D=>`${b(D==="S\xFCdglas"?"Esszimmer \xB7 Seite":D==="Essen"?"Esszimmer \xB7 Garten":D==="Gartenzimmer"?"Kinderzimmer":_h[D],gh[D]||"EG")}${x("beschattung:"+D,Nh(D).map(L=>[L,D==="Elternbad"&&L?"Blende":Vp[L]]),t.schutz[D])}`).join("")}
     <div class="werkzeile">${f("stofffrei","Sun","Alles auf","knpf")+f("privat","Blinds","Privatbereiche","knpf")}</div>`;case"tueren":{let D=u().filter(O=>O.startsWith(_+" |")),L=O=>y("tuer:"+O,tr(O),!!t.tueren[O],_n(O)?"PanelTopClose":t.tueren[O]?"DoorOpen":"DoorClosed");return`${x("tbereich",[["UG","UG"],["EG","EG"],["GA","Garten"]],_)}
      <div class="schaltgruppe">${y("konfig:automatisch","Beim Gehen \xF6ffnen",t.automatisch,"Footprints")}</div>
      ${b("T\xFCren und Fenster",m[_])}
      <div class="schaltgruppe">${D.filter(O=>!_n(O)).map(L).join("")}
      ${_==="EG"?y("konfig:tor","Garagentor",t.tor,"CarFront"):""}
      ${_==="GA"?y("konfig:tonne","Tonnen \xF6ffnen",t.tonne,"Trash2"):""}</div>
      ${D.some(_n)?b(_==="EG"?"K\xFCche und Garderobe":"Ankleide und Treppe")+`<div class="schaltgruppe">${t.wohnen?D.filter(_n).map(L).join(""):f("konfig:wohnen","Armchair","M\xF6bel einblenden","knpf")}</div>`:""}
      ${_==="EG"?b("Auto")+x("parken",[[0,"Aus"],[1,"Garage"],[2,"Einfahrt"]],t.auto):""}
      <div class="werkzeile">${f("talle:0","DoorClosed","Alle schlie\xDFen","knpf")+f("talle:1","DoorOpen","Alle \xF6ffnen","knpf")}</div>`}default:return""}};function S(D=g,L=!1,O=!1){if(D&&!Object.hasOwn(Uh,D))return;let q=o("#hkonfig");if(!q)return;T.halt();let $=document.activeElement,se=q.contains($)&&$.dataset?.do,ge=o(".hoptionen",q)?.scrollTop||0;if((D!==g||O)&&q.classList.toggle("kompakt",O&&D==="schutz"&&t.schnitt==="alle"),g=D,M(),q.hidden=!g,!g){q.innerHTML="";return}let Ge=q.classList.contains("kompakt"),qe=g==="schutz"&&t.schnitt==="alle"?f("einklappen",Ge?"Expand":"Shrink",Ge?"Details":"Kompakt","faltlicht",'aria-label="'+(Ge?"Details und Sichtschutz anzeigen":"Kompakt anzeigen")+'" aria-expanded="'+!Ge+'"'):"";q.innerHTML=`<div class="hueberschrift"><h2>${Uh[g]}</h2>${qe}${h("hauszu","X","Schlie\xDFen","symbol")}</div><div class="hoptionen">${I()}</div>`,T.binden(()=>S()),se&&o('[data-do="'+CSS.escape(se)+'"]',q)?.focus({preventScroll:!0}),L&&D&&o('[data-do="hauszu"]',q)?.focus({preventScroll:!0}),L||(o(".hoptionen",q).scrollTop=ge)}let M=()=>{d().classList.toggle("mitoptionen",!!g),l("#hwerk [data-do]").forEach(D=>{if(!D.hasAttribute("aria-controls"))return;let L=D.dataset.do==="werk:"+g||D.dataset.do==="licht"&&g==="schutz";D.classList.toggle("angewahlt",L),D.setAttribute("aria-expanded",L)})},P=D=>{if(g===D){S("");return}_=t.schnitt!=="alle"?t.schnitt:t.modus==="flug"?"GA":s().eb,S(D,!0)};function N(D){let L=A();D==="abend"?(L||(t.tagUhr=t.minute,t.tagMonat=t.monat,t.tagDatum=t.kalendertag),t.monat=9,t.minute=1235,t.kalendertag=21):D==="zurueck"&&(t.minute=t.tagUhr,t.monat=t.tagMonat,t.kalendertag=t.tagDatum)}function k(D){D==="gehen"?e.gehen():e.modell(D==="flug"?"alle":D),S()}function X(){n(!1),S()}let U={einklappen:(D,L)=>{let O=o("#hkonfig"),q=O.classList.toggle("kompakt"),$=q?"Details und Sichtschutz anzeigen":"Kompakt anzeigen";L.title=$,L.setAttribute("aria-label",$),L.setAttribute("aria-expanded",String(!q)),L.innerHTML=p(q?"Expand":"Shrink")+"<span>"+(q?"Details":"Kompakt")+"</span>",o(".hoptionen",O).scrollTop=0},werk:P,tageslauf:T.lauf,hauszu:()=>{let D=g==="schutz"?"licht":"werk:tueren";S(""),o('#hwerk [data-do="'+D+'"]')?.focus({preventScroll:!0})},konfig:D=>{["automatisch","tor","tonne","wohnen"].includes(D)&&(D==="tor"?e.tor(!t.tor):t[D]=!t[D],(D==="tor"||D==="wohnen")&&e.ruecken(),X())},heller:()=>{A()?(N("zurueck"),A()&&(t.minute=810)):N("abend"),X()},stichtag:D=>{[3,6,9,12].includes(Number(D))&&(t.monat=Number(D),t.kalendertag=21,X())},tagzurueck:()=>{t.monat=t.tagMonat=9,t.kalendertag=t.tagDatum=21,t.minute=t.tagUhr=510,X()},beschattung:D=>{let[L,O]=D.split(":");Nh(L).includes(Number(O))&&(t.schutz[L]=Number(O),t.schutz[L]&&e.verschluss(L),X())},stofffrei:()=>{Ks.forEach(D=>t.schutz[D]=0),X()},privat:()=>{for(let D of["Gartenzimmer","Elternbad","Eltern","Sport"])t.schutz[D]=D==="Elternbad"?1:3,e.verschluss(D);X()},tuer:D=>{r(D),S()},tbereich:D=>{_=D,S(g,!0)},parken:D=>{t.auto=Number(D),e.ruecken(),X()},ansichtsart:k};return U.talle=D=>{a(Number(D),_),S()},{seite:S,aktionen:U,halt:T.halt,oeffne:P,dunkel:A,setzeZeit:N,feldzustand:M,panel:()=>g}}var gl=(i,e)=>e;function Hp(i,e){let{x:t,y:n}=i,s=i.eb==="GA"?"UG":i.eb,r=i.gruppe==="sauna"?[7.74,-.162]:[t,n],a=er(...r,s,e,3.62);if(!a||!Mi(...a,s,e))return null;let o=(c,h,p)=>{if(!Mi(c,h,s,e))return!1;for(let f=0;f<12;f++){let m=f*Math.PI/6;if(!Mi(c+p*Math.cos(m),h+p*Math.sin(m),s,e))return!1}return!0},l=(c,h)=>({x:c,y:h,eb:s,z:yi(c,h,s)});if(i.art==="Becken")return l(...a);if(i.id==="sekretaer"&&o(t-.502,n+.12,.058))return l(t-.502,n+.12);if(/^(stuhl|garten)/.test(i.id)){let c=i.id.startsWith("stuhl")&&(t>12||t<11)?1:0,h=n<(i.id.startsWith("stuhl")?-2.421:-7.019)?-1:1,p=c?t<11?-1:1:0;for(let f of[.102,.056,.036]){for(let m of[0,.152,-.152,.242,-.242])for(let g of[.543,.497,.458]){let _=t+m,u=n+h*g;if(o(_,u,f))return l(_,u)}if(p&&o(t+.56*p,n,f))return l(t+.56*p,n)}}for(let c of[.126,.078,.044,.024])for(let h=0;h<=8;h++){let p=h?h*6:1;for(let f=0;f<p;f++){let m=2*Math.PI*f/p,g=a[0]+h*.031*Math.cos(m),_=a[1]+h*.031*Math.sin(m);if(o(g,_,c))return l(g,_)}}return l(...a)}function zh(i,e,t){let{$:n,$$:s,btn:r,knapp:a,icon:o,esc:l,meter:c,clamp:h,sitzorte:p}=i,{st:f,cam:m,anfordern:g,update:_}=e,u=n("#haus"),d=n("#hsitz"),x=n("#perspektive"),y=null,b=0,A=1.54,T=()=>y?{id:y.id,name:y.name,gruppe:y.gruppe,blick:b,normal:A}:null,E=U=>U===void 0?A:A=h(U,1.04,1.87);function I(){y&&(f.amPult=!1,y=null,d.hidden=!0,d.innerHTML="",u.classList.remove("sitzend"))}function S(U=!0){if(!y)return;let D=Hp({...y,x:m.x,y:m.y},f);if(I(),D?t.setzen({...D,z:D.z+A}):(t.augen(A),e.ruecken()),m.pitch=-.104,m.fov=u.clientWidth<u.clientHeight?82:66,U&&(e.panel()&&e.aktionen.hauszu(),i.ruhig||x.focus({preventScroll:!0}),_(),i.sagen("Aufgestanden. Sie k\xF6nnen weitergehen.")),location.hash.startsWith("#haus-sitz-"))try{history.replaceState(null,"","#haus-"+i.ortId)}catch{}}function M(){let U=y,D=p.gruppen[U.gruppe],L=p.alle.filter(q=>q.gruppe===U.gruppe&&gl(f.einrichtung,q)),O=L.length===1;d.innerHTML=`<div class="fahrtort"><button type="button" data-do="sitzen" title="Alle Sitzpl\xE4tze ansehen"><span><small>${l(D.name)} \xB7 ${c(U.h)} m</small>${l(U.name)}</span>${o("ChevronDown",16)}</button></div>
     <div class="sitzleiste glas">${O?"":a("hsitzvor:-1","ChevronLeft","Vorheriger Platz","kreis ungerahmt")}
     ${r("hsitzblick","ScanEye",U.blicke[b][0],"pille hsitzblick",'title="Blick neu ausrichten"')}
     ${O?"":a("hsitzvor:1","ChevronRight","N\xE4chster Platz","kreis ungerahmt")}
     ${r("aufstehen","Footprints","Aufstehen","pille weiss")}</div>`,d.hidden=!1}function P(U,D=0,L={},O=!0){if(!U)return!1;if(U=gl(f.einrichtung,p.finde(U.id)||U),!U)return i.info("Dieser Sitz ist ausgeblendet. Bitte die M\xF6bel wieder einblenden."),!1;let q=O?null:document.activeElement?.dataset?.do;if(y||(A=h(m.hoehe,1.04,1.87)),Number.isFinite(L.stehhoehe)&&E(L.stehhoehe),f.modus="gehen",f.schnitt="alle",f.wohnen=!0,f.amPult=U.id==="sekretaer",f.amPult)for(let ge of["UG | Sekret\xE4r links 01","UG | Sekret\xE4r rechts 01"])f.tueren[ge]=!0;y=U,b=Number.isInteger(D)&&U.blicke[D]?D:0;let $=p.lesen(U,b,f.sitze),se=u.clientWidth<u.clientHeight;if(t.setzen($),m.yaw=Number.isFinite(L.yaw)?L.yaw%(2*Math.PI):$.yaw,m.pitch=Number.isFinite(L.pitch)?h(L.pitch,-1.49,1.49):$.pitch,m.fov=Number.isFinite(L.fov)?h(L.fov,34,95):U.id==="sekretaer"?se?95:78:U.id==="schuhbank"?se?86:78:se?81:61,u.classList.add("sitzend"),M(),!O){_();let ge="sitz-"+U.id+(b?"-"+b:"");i.param=ge,i.letzte.haus=ge;try{history.replaceState(null,"","#haus-"+ge)}catch{}q&&s("[data-do]",d).find(Ge=>Ge.dataset.do===q)?.focus({preventScroll:!0}),i.sagen(U.name+", Blick auf "+$.ziel)}return!0}function N(U){if(!U?.sitzbar||U.u.art==="kopie"||!f.wohnen||U.distance>4.63||!e.istFrei())return!1;let{x:D,y:L,z:O}=U.point,q=1/0,$;for(let se of p.alle){let ge=gl(f.einrichtung,se);if(!ge||U.u.eb!==ge.eb)continue;let Ge=p.lesen(ge,0,f.sitze),qe=Math.hypot(D-Ge.x,O+Ge.y,.67*(L-Ge.z+.623));qe<q&&(q=qe,$=ge)}return!$||q>.833?!1:($.id===y?.id?p.oeffnen():p.nehmen($.id,0,!!y),!0)}function k(){y&&!f.wohnen&&S(!1)}return{stellen:P,aufstehen:S,beenden:I,pruefen:k,aktuell:T,hoehe:E,antippen:N,aktionen:{aufstehen:()=>S(),hsitzblick:()=>y&&P(y,(b+1)%y.blicke.length,{},!1),hsitzvor:U=>y&&P(p.neben(y,+U),b,{},!1)}}}var Oh={"UG | Hof des Gartenzimmers 01":"Gartenzimmer","UG | Sport zur Terrasse 01":"Sport","UG | Eltern zur Terrasse 01":"Eltern","EG | Franz\xF6sisches Fenster 01":"Essen"};function Bh(){return{modus:"gehen",schnitt:"alle",monat:9,kalendertag:21,minute:510,tagUhr:510,tagMonat:9,tagDatum:21,helligkeit:1,schutz:Object.fromEntries(Ks.map(i=>[i,0])),auto:0,tor:!1,tonne:!1,deckel:!1,schirm:!1,wohnen:!0,umfeld:!0,gruen:!0,schatten:!0,spiegel:!1,tueren:{"UG | Sekret\xE4r links 01":!0,"UG | Sekret\xE4r rechts 01":!0},sitze:vl(),qualitaet:"auto",tempo:1.52,automatisch:!0,hilfe:!0,glas:!0,steuerung:matchMedia("(pointer:coarse)").matches||innerWidth<=760}}window.hausStart=function(i){let{$:e,$$:t,ort:n,pan:s,icon:r,link:a,knapp:o,btn:l,rad:c,clamp:h,meter:p,pad:f,esc:m,ebenen:g}=i,_=e("#haus"),u=Bh(),d={x:8,y:-9,z:1.47,yaw:0,pitch:0,fov:65,r:0,hoehe:1.54},x=null,y,b,A,T,E=!1,I=!1,S=0,M,P,N,k,X,U,D=!1,L=!1,O=!1,q,$=0,se=0,ge=!1,Ge=!1,qe="",Je="",Q="",ie="",Ae=!1,Ue=new Map,pe=()=>u.modus==="gehen",ee=()=>I&&E&&!document.hidden&&!x?.renderer.getContext().isContextLost(),Se=document.createElement("canvas").getContext("2d"),R=Object.fromEntries(Object.entries(i.zeichnung.plaene).map(([K,j])=>[K,j.felder.map(he=>({...he,pfad:new Path2D(he.d)}))])),Ce=({x:K,y:j,eb:he,treppe:we})=>we!=null?{name:"Treppe",p:he==="UG"?"P28":"P12"}:R[he]?.find(Ke=>Se.isPointInPath(Ke.pfad,K*100,-j*100,"evenodd"));function xe(K){let j=1/0,he;for(let we of s){if(we.eb!==K.eb||["P25","P26"].includes(we.id)&&!N.dunkel())continue;let Ke=Math.hypot(we.x-K.x,we.y-K.y);Ke<j&&(j=Ke,he=we)}return he||n("P01")}function be(){let K=[["schutz","SunMedium","Sonnenstand und Sichtschutz"],["tueren","DoorOpen","T\xFCren und Ger\xE4te"]];_.innerHTML=`<canvas id="perspektive" aria-label="Begehbares Modell. Ziehen zum Umsehen, W A S D zum Gehen, T f\xFCr T\xFCren." tabindex="0"></canvas>
    <div class="verlauf werkzeuge"></div>
    <div class="werkzeuge glas" id="hwerk" role="group" aria-label="Haus einstellen">
       ${K.map(([j,he,we])=>l(j==="schutz"?"licht":"werk:"+j,he,j==="schutz"?"Sonne":"T\xFCren","kreis",'title="'+we+'" aria-label="'+we+'" aria-controls="hkonfig" aria-expanded="false"')).join("")}
       ${l("sitzen","Armchair","Sitzen","kreis",'aria-label="Sitzpl\xE4tze" aria-haspopup="dialog"')}
       ${l("konfig:wohnen","Sofa","M\xF6bel","kreis",'id="moebel" aria-label="M\xF6bel ausblenden" aria-pressed="true" hidden')}
    </div>
    <div class="werkzeuge" role="region" id="hkonfig" aria-label="Werkzeuge" hidden></div>
    <div id="hsteuer" class="werkzeuge" role="group" aria-label="Steuerkreis zum Gehen" hidden><div id="hkugel">${r("Move",21)}</div></div>
    <div class="werkzeuge" id="hnav" hidden>
       <div class="hstand">
         <button type="button" data-do="ortsliste" aria-label="Standort w\xE4hlen" id="hort"><span id="hetage" class="sub"></span><span class="hortname"><span id="hraum"></span>${r("ChevronDown",19)}</span></button>
         <div class="hgruppe">
           <div class="glas schrittwahl">${o("ortwechsel:-1","ChevronLeft","Vorheriger Raum")}${o("ortwechsel:1","ChevronRight","N\xE4chster Raum")}</div>
           <button type="button" id="htuer" class="pille glas" data-do="nah" hidden></button>
         </div>
       </div>
    </div>
    <div class="werkzeuge ebenen glas hausblick" role="group" aria-label="Ebene w\xE4hlen">
      ${[["flug","Au\xDFen","Rotate3d"],["EG","EG"],["UG","UG"]].map(([j,he,we])=>l("ansichtsart:"+j,we,he,"tab",'title="'+(g[j]||he)+'" aria-pressed="false"')).join("")}
    </div>
    ${i.zoomer()}
    <div id="hsitz" class="werkzeuge" hidden></div>
    <div id="hintro" class="werkzeuge" hidden></div>
    <div class="laden" id="hladen"><span></span><div id="hpos" role="status">Haus laden</div></div>`,b=e("#perspektive"),b.addEventListener("webglcontextlost",j=>{j.preventDefault(),!(j.target!==b||!b.isConnected)&&(v(),e("#hladen").hidden=!1,e("#hpos").innerHTML=`Grafik wird neu verbunden. ${a("grundriss-EG","Map","Grundriss")} ${l("erneut","RefreshCw","Neu laden")}`)}),b.addEventListener("webglcontextrestored",j=>{j.target!==b||!b.isConnected||requestAnimationFrame(()=>{if(!(!x||x.renderer.getContext().isContextLost()))try{x.licht.himmelNeu(),Ue.clear(),x.anwenden(u),E&&(I&&C(),e("#hladen").hidden=!0)}catch{e("#hladen").hidden=!1,e("#hpos").innerHTML=a("grundriss-EG","Map","Grundriss")+" "+l("erneut","RefreshCw","Neu laden")}})})}function ue(K=!1){if(!x)return;let j=x.kamera,he=d.pitch;if(!pe()&&u.schnitt==="alle"){let ht=Math.sin(d.yaw)**2,w=h(.28*(d.x-10.5)*-Math.sin(d.yaw)-.27*d.y*Math.cos(d.yaw),-2,2),F=Math.max(0,(d.r-17.4+3.81*ht+w)/14.14),H=Math.max(0,Math.sin(d.yaw-.147))**9,W=Math.max(0,Math.cos(d.yaw-2.361))**19,B=.065+.58*(1-Math.exp(-F*F)),re=.065+.39*H+.262*W,Re=-(Math.max(B,re)+.0375*Math.max(0,1-Math.abs(B-re)/.15)**2)+.091*(d.pitch+.065),Ee=Math.max(0,1-Math.abs(Re-d.pitch)/.11);he=Math.min(Re,d.pitch)-.0275*Ee*Ee}let we=Math.cos(he),Ke=new V(Math.sin(d.yaw)*we,Math.sin(he),-Math.cos(d.yaw)*we);j.position.set(d.x,d.z,-d.y);let mt=j.position.clone();if(pe())mt.add(Ke);else{let ht=d.r;if(u.schnitt==="alle"){let w=(W,B,re,fe)=>Math.abs(B)<1e-9?1/0:((B>0?fe:re)-W)/B,F=Math.min(w(d.x,-Ke.x,-1.43,25.76),w(d.y,Ke.z,-6.71,13.64),w(d.z,-Ke.y,-1.4,12.67)),H=Math.max(0,1-Math.abs(ht-F)/1.25);ht=Math.max(F,ht)+.3125*H*H}x.scene.fog.near=Math.max(5,ht-(u.schnitt==="alle"?6.4:12)),x.scene.fog.far=ht+(u.schnitt==="alle"?76:139),j.position.addScaledVector(Ke,-ht)}j.lookAt(mt);let at=pe()?.095:h(d.r*.045,.107,.64);(j.fov!==d.fov||j.near!==at)&&(j.near=at,j.fov=d.fov,j.updateProjectionMatrix()),j.updateMatrixWorld()}let _e=0,te=0,ae=0;function Pe(){if(!x||!I)return;let K=Math.max(1,_.clientWidth),j=Math.max(1,_.clientHeight),he=u.qualitaet==="fein"?x.klein?2.05:3.81:u.qualitaet==="leicht"?.95:x.klein?1.21:2.42,we=Math.min(Math.max(1,devicePixelRatio),Math.sqrt(he*1e6/(K*j)),x.renderer.capabilities.maxTextureSize/Math.max(K,j));if(!(K===_e&&j===te&&we===ae&&b.width===Math.round(K*we)&&b.height===Math.round(j*we))){if(!pe())d.fov=ye(u.schnitt,K/j);else if(_e&&_e<te!=K<j){let Ke=d.fov;d.fov=h(Ke*(K<j?84/67:67/84),34,95)}_e=K,te=j,ae=we,x.groesse(K,j,we)}}function Ne(K=!1){if(!M||!I)return;let j=pe()?M.ort():q?.ort||y,he=u.schnitt!=="alle"?u.schnitt:j.eb,we=j.y>=14.49||j.x>23.97||j.x>=17.75||j.y>9&&j.x<5.96,Ke=j.y>=17.23?"Stra\xDFenansicht":j.y>=15.8||j.x<6&&j.y>=14.499+.09416*j.x?"Gehweg":j.x>23.97&&j.y>=0?"Rampe":j.y>9?"Einfahrt":j.y<-10.52?"Wiesenweg":"Hof",mt=we?{name:Ke}:Ce(j),at=xe(j),ht=pe()&&y?.eb===he&&Math.hypot(y.x-j.x,y.y-j.y)<.65,w=ht?y.id:at.id;i.eb=he,i.ortId=w,ie=pe()?ht?y.name:mt?.name||at.name:u.schnitt==="alle"?"Au\xDFenmodell":g[he];let F=k?.platz?.aktuell();pe()&&!F&&E&&(U={...j,id:w},D=!0),F&&(ie=i.sitzorte.gruppen[F.gruppe].name+" \xB7 "+F.name);let H=pe()?we?"Au\xDFenbereich":g[he]:u.schnitt==="alle"?"Rundumansicht":"Geschossmodell",W=[w,ie,H,u.modus,u.schnitt,u.steuerung].join("|");if(K||W!==qe){qe=W,e("#hraum").textContent=ie,e("#hetage").textContent=H,e("#hort").setAttribute("aria-label",ie+" \xB7 Standort w\xE4hlen"),e("#hsteuer").hidden=!u.steuerung||!pe()||!!F,e("#hnav").hidden=!pe()||!!F,e(".hausblick").hidden=pe(),e(".zoomer",_).hidden=pe();let fe=e("#moebel");fe.hidden=(pe()||u.schnitt==="alle")&&u.wohnen,fe.setAttribute("aria-pressed",String(u.wohnen)),fe.setAttribute("aria-label",fe.title=u.wohnen?"M\xF6bel ausblenden":"M\xF6bel einblenden"),_.classList.toggle("mitStockwerk",u.schnitt!=="alle"),i.tageslicht();for(let Re of t(".hausblick button"))Re.setAttribute("aria-pressed",Re.dataset.do==="ansichtsart:"+(u.schnitt==="alle"?u.modus:u.schnitt))}let B=M.nah(),re=B?String(B)+String(u.tueren[B]):"";if(K||re!==Q){Q=re;let fe=e("#htuer");fe.hidden=!B,fe.title=B?tr(B)+(u.tueren[B]?" schlie\xDFen":" \xF6ffnen")+" (T)":"",fe.setAttribute("aria-label",fe.title||"N\xE4chste T\xFCr"),fe.innerHTML=B?r(_n(B)?"PanelTopClose":u.tueren[B]?"DoorClosed":"DoorOpen")+"<span>"+m(tr(B))+"</span><kbd>T</kbd>":""}}function C(K=!1){!I||!x||document.hidden||(Pe(),ue(),x.zeichnen(u,!1),(!i.ruhig||!K)&&Ne())}function v(){se&&cancelAnimationFrame(se),se=0,$=0,P?.halt()}function G(K){let j=Ue.size>0;if(j)for(let[he,we]of Ue){let Ke=h((K-we.t)/we.dauer,0,1),mt=we.a+(we.z-we.a)*Ke*Ke*(3-2*Ke);he==="$tor"?x.tor.stellen(mt):x.bewegung[he].stelle(mt),Ke===1&&Ue.delete(he)}return j&&!Ue.size&&u.schatten&&(x.renderer.shadowMap.needsUpdate=!0),j}function Z(K){if(se=0,!ee()){$=0;return}let j=$?h((K-$)*.001,.004,.082):.016;$=K;let he=P.schritt(j),we=G(K),Ke=he||Ue.size>0;(ge||we||Ke)&&C(Ke||Ge),ge=!1,Ge=!1,Ke?se||(se=requestAnimationFrame(Z)):$=0}function J(K=!1){ee()&&(ge=!0,Ge=K,se||(se=requestAnimationFrame(Z)))}function Y(){x.zeigen(u),Ne(!0),C()}function Le(K=!1){!I||!x||(!Ue.has("$tor")&&u.schnitt==="alle"&&x.tor.stellen(u.tor?1:0),x.zeigen(u),Ne(!0),J(K))}function de(){Ue.clear(),x&&x.anwenden(u)}function Te(K,j=!u.tueren[K],he=0){let we=x.bewegung[K];if(!we||!!u.tueren[K]==!!j)return;!j&&K.includes("Sekret\xE4r")&&k.platz.aktuell()?.id==="sekretaer"&&k.platz.aufstehen(!1),u.tueren[K]=!!j;let Ke=j?1:0,mt=Oh[K];j&&mt&&u.schutz[mt]&&(u.schutz[mt]=0,x.zeigen(u)),i.reduzieren||he<0?(Ue.delete(K),we.stelle(Ke),u.schatten&&(x.renderer.shadowMap.needsUpdate=!0)):Ue.set(K,{a:we.wert,z:Ke,t:performance.now(),dauer:(he||(we.schub?505:370))*Math.max(.25,Math.abs(Ke-we.wert))}),["schutz","tueren"].includes(N.panel())&&N.seite(),J(!0)}function ze(K,j){for(let he of Object.keys(x.bewegung))he.startsWith(j+" |")&&(u.wohnen||!_n(he))&&Te(he,!!K);j==="EG"&&(u.tor=!!K),j==="GA"&&(u.tonne=!!K),He(),Le()}function le(K){for(let[j,he]of Object.entries(Oh))he===K&&Te(j,!1)}function ye(K,j){let he=K==="alle"?1.154:K==="UG"?1.04:.93;return 2*Math.atan(Math.tan((K==="alle"?47:51)*c*.5)*Math.max(1,he/Math.max(.27,j)))/c}function Be(K="alle"){if(!["alle","UG","EG"].includes(K))return;k.platz.aufstehen(!1),pe()&&(q={cam:{...d},ort:M.ort()});let j=K==="alle",he=_.clientWidth/_.clientHeight;Ue.delete("$tor"),u.modus="flug",u.schnitt=K;let we=j?26.88:K==="UG"?26.18:27.3;j?Object.assign(d,{x:10.946,y:-.226,z:3.169,pitch:-.309,yaw:-.214,r:we,fov:ye(K,he)}):Object.assign(d,{x:K==="UG"?8.68:7.22,y:K==="UG"?2.053:3.18,z:Qs[K]+.88,pitch:-1.205,yaw:-.216,r:we,fov:ye(K,he)}),Le(),u.hilfe&&!j&&!L&&me("Boden antippen, um einzutreten")}function Fe(){pe()||(q?Object.assign(d,q.cam):z(i.ortId),i.betreten(i.ortId)),u.modus="gehen",u.schnitt="alle",He(),Le()}function ve(K,j,he="EG",we=null,Ke=!0,mt=!1){let at=he==="GA"?j>2.5?"EG":"UG":he;if(!Qs.hasOwnProperty(at)||!Number.isFinite(K+j))return!1;let ht=er(K,j,at,u);if(!ht)return Ke&&i.info("Bitte eine freie Fl\xE4che w\xE4hlen."),!1;let w=k.platz.aktuell()?k.platz.hoehe():h(d.hoehe,1.04,1.87);k.platz.beenden();let F={x:ht[0],y:ht[1],z:yi(...ht,at)+w,eb:at},H=pe();return M.setzen(F),u.modus="gehen",u.schnitt="alle",y=xe(M.ort()),Object.assign(d,{pitch:-.105,yaw:we??(H?d.yaw:y.yaw),fov:_.clientWidth<_.clientHeight?82:66}),H||i.betreten(y.id),!mt&&N.panel()&&N.seite(""),Le(),Ke&&Math.hypot(K-ht[0],j-ht[1])>.48&&i.info("Start auf der n\xE4chsten freien Fl\xE4che."),!0}function He(){if(k.platz.pruefen(),k.platz.aktuell()||!pe()||M.ort().treppe!=null)return;let K=M.ort(),j=K.eb==="GA"?"UG":K.eb,he=er(K.x,K.y,j,u,3.62);if(!he){z(j==="UG"?"P28":"P06");return}K.x===he[0]&&K.y===he[1]||M.setzen({x:he[0],y:he[1],z:yi(...he,j)+d.hoehe,eb:j})}function z(K){k.platz.beenden(),y=n(K)||n("P01"),y.id==="P46"&&(y={...y,x:6.65,y:6.17,yaw:.56});let{yaw:j}=y;i.ortId=y.id,i.eb=y.eb;let he=({P01:8,P02:9,P03:-2,P04:1,P05:-5,P06:-6,P07:-3,P08:-3,P09:-5,P11:-7,P12:-14,P13:-6,P14:-6,P15:-6,P16:-13,P17:-9,P18:-17,P19:-8,P20:-11,P22:-6,P23:-8,P24:-11,P25:8,P26:-3,P27:-6,P28:-6,P30:-5,P31:3,P32:-7,P33:-5,P35:-8,P36:-5,P37:-4,P38:-4,P39:-4,P40:-6,P41:-9,P42:-21,P43:-6,P44:-18,P46:-12,P48:5,P49:3,P50:4}[y.id]??-5)*c,we=_.clientWidth<_.clientHeight?84:{P01:51,P25:51,P03:61,P48:72,P49:72,P50:75,P04:60,P32:62,P42:72,P36:72,P44:73,P46:72}[y.id]||67;Object.assign(d,{yaw:j,pitch:he,fov:we}),M.setzen(y),u.modus="gehen",u.schnitt="alle",["P25","P26"].includes(y.id)?(N.setzeZeit("abend"),O=!0):O&&(u.monat===9&&u.kalendertag===21&&u.minute===1235&&N.setzeZeit("zurueck"),O=!1),He()}function ce(){Object.assign(u,Bh()),z("P01"),de(),Le()}function me(K){clearTimeout(Ae);let j=e("#hintro");j.textContent=K,j.hidden=!u.hilfe,Ae=setTimeout(()=>{j.hidden=!0},4200)}function Ie(){let K=M.nah();K?Te(K):N.oeffne("tueren")}let oe=0,ne=(K,j)=>{let he=e("#hpos"),we=Math.round(j*100);we<oe||!he||(oe=we,he.parentElement.style.setProperty("--stand",we+"%"),he.textContent=K+" \xB7 "+we+" %")},De={nah:Ie,zoom:K=>{E&&(K==="0"?dn():P.naeher(K==="+"?.845:1/.845))}};function Xe(K,j=1070){u.tor=K;let he=x.tor.stand,we=K?1:0;Ue.delete("$tor"),u.schnitt==="alle"&&!i.reduzieren&&he!==we&&j>65?Ue.set("$tor",{a:he,z:we,t:performance.now(),dauer:Math.max(.15,Math.abs(he-we))*j}):x.tor.stellen(we),Le(),N.panel()&&N.seite()}function rt(){M=Ih(u,d,x.bewegung,(he,we,Ke)=>Te(he,we,Ke),he=>Xe(!0,he)),k={st:u,cam:d,tor:Xe,obj:()=>x,aktiv:ee,blick:ue,punkte:[],update:Le,anfordern:J,istFrei:pe,laufe:(he,we,Ke)=>{if(k.platz.aktuell())if(he||we)k.platz.aufstehen();else return;M.versuch(he,we,Ke)},ort:M.ort,standort:()=>pe()?M.ort():q?.ort||y,augen:he=>{k.platz.aktuell()?k.platz.hoehe(he):pe()?M.augen(he):q&&(q.cam.z+=he-q.cam.hoehe,q.cam.hoehe=d.hoehe=he)},oeffnen:Te,alle:ze,ruecken:He,verschluss:le,gehen:Fe,modell:Be,hinein:ve,ursprung:ce},N=Fh(i,k),Object.assign(k,{panel:N.panel,konfig:N.aktionen.konfig}),k.aktionen=N.aktionen,k.platz=zh(i,k,M);let{ansichtsart:K,...j}=N.aktionen;Object.assign(De,j,k.platz.aktionen),P=Lh(i,k)}function tt(){if(!M||!pe()||!E)return;let K=k.platz.aktuell();X={cam:{...d},standort:M.ort(),punkt:y,sitz:K},U={...X.standort,id:K?"sitz-"+K.id+"-"+K.blick:y?.id||i.ortId}}function sn(){let{cam:K,standort:j,punkt:he,sitz:we}=X;y=he,we?k.platz.stellen(i.sitzorte.finde(we.id),we.blick,{stehhoehe:we.normal}):(k.platz.beenden(),M.fuehren({...j,eb:j.eb==="GA"?"UG":j.eb,z:j.z-K.hoehe},K.hoehe)),Object.assign(d,K),u.modus="gehen",u.schnitt="alle",He()}async function Kt(K,j,he){let we=++S;I&&tt(),I=!0;let Ke=!!i.fortsetzen;i.fortsetzen=!1;let mt=i.ansicht==="modell",at=i.einstieg;if(i.einstieg=null,K?.startsWith("abend-")){let F=K.split("-").at(-1);at={abend:!0},K=n(F)?F:"P25"}if(K?.startsWith("sitz-")&&!at){let[,F,H]=K.split("-");i.sitzorte.finde(F)&&(at={sitz:F,blickrichtung:H===void 0&&F==="schuhbank"?2:Number(H)||0})}let ht=n(K)||n("P01");if(!A){be(),oe=0;let F=b;A=Eh(i,b,(W,B)=>{F===b&&F.isConnected&&ne(W,B)}).then(W=>(x=W,rt(),x),W=>{throw A=null,W})}if(await A,we!==S||!I)return;v(),N.seite(""),e("#hintro").hidden=!0,de(),Ya(he,u,x),i.startlicht&&Object.assign(u,i.startlicht);let w=k.platz.aktuell()?k.platz.hoehe():d.hoehe;mt?(y||z("P01"),Be(K)):Ke&&X?sn():(at?.sitz&&(O=!1),z(ht.id),at?.sitz==="schuhbank"&&at.blickrichtung===2&&!he?.modell&&Te("EG | Haust\xFCr 01",!0,-1),!at?.sitz&&ht.id==="P46"&&!he?.modell&&Te("EG | Bad der Einliegerwohnung 01",!0,-1),!at?.sitz&&ht.id==="P36"&&(Te("UG | Fitness 01",!0,-1),Te("UG | Sport zur Terrasse 01",!0,-1)),!at?.sitz&&ht.id==="P42"&&u.wohnen&&Te("UG | Treppenauszug 02",!0,-1)),at?.sitz&&(d.hoehe=w),at?.sitz&&k.platz.stellen(i.sitzorte.finde(at.sitz),at.blickrichtung,at),at?.abend&&(N.setzeZeit("abend"),O=!0),he?.licht&&Object.assign(u,he.licht),_l(he,d,!mt,k.platz.aktuell(),ve),he?.modell&&!k.platz.aktuell()&&Ya(he,u,x),mt||(D=!0),Pe(),ue(),x.anwenden(u),T||(T=x.kompilieren()),await T,!(we!==S||!I)&&(E=!0,C(),e("#hladen").hidden=!0,x.verfeinern(()=>{x.zeigen(u),J()}),mt&&K==="alle"&&!L&&u.hilfe&&!i.ruhig&&!he?.werk&&me(u.steuerung?"Wischen zum Drehen \xB7 Zwei Finger zum Zoomen":"Ziehen zum Drehen \xB7 Mausrad zum Zoomen"),!mt&&!k.platz.aktuell()&&!L&&u.hilfe&&!i.ruhig&&(me(u.steuerung?"Steuerkreis zum Gehen \xB7 Wischen zum Umsehen":"Pfeiltasten zum Gehen \xB7 Ziehen zum Umsehen"),L=!0),Ne(!0),i.sagen(ie+(mt?". Ziehen zum Drehen.":". Ziehen zum Umsehen.")))}function nr(K,j){if(!ee())return!1;if(P.taste(K,j))return!0;switch(K){case"t":Ie();break;case"g":i.aktionen.ortsliste();break;case"l":N.aktionen.heller();break;case"escape":if(N.panel())N.seite("");else if(k.platz.aktuell())k.platz.aufstehen();else if(!pe())Fe();else return!1;break;case"+":case"=":P.naeher(.88);break;case"-":P.naeher(1/.88);break;case"0":dn();break;default:return!1}return!0}function dn(){pe()?(d.fov=_.clientWidth<_.clientHeight?84:67,J()):Be(u.schnitt)}function as(K){E&&(K?(N.seite(""),e("#hintro").hidden=!0):I&&Ne(!0))}let os=()=>{E&&I&&J()};return"ResizeObserver"in window&&new ResizeObserver(os).observe(_),addEventListener("resize",os),document.addEventListener("visibilitychange",()=>{I&&(document.hidden?v():J())}),{start:Kt,aktionen:De,taste:nr,ruhe:as,ausschnitt:()=>E?{st:u,cam:d,b:x,eb:M.ort().eb,platz:k.platz.aktuell(),titel:ie}:null,aufnahme:()=>ee()?(C(),b.toDataURL("image/jpeg",.925)):null,sonnenfenster:(K=!1)=>{E&&N.seite("schutz",!0,K&&_.clientWidth<_.clientHeight&&_.clientWidth<760)},pause:()=>{N?.halt(),P?.halt()},position:()=>D?U:null,abend:()=>N?.dunkel(),sitz:()=>k?.platz.aktuell(),verlassen(){tt(),++S,I=!1,v(),k?.platz.beenden(),N&&N.seite(""),x&&de()}}};})();
