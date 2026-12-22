(()=>{var Bl=0,lo=1,zl=2;var us=1,Gl=2,Pi=3,Wn=0,Ae=1,Je=2,ai=0,Zn=1,ds=2,co=3,ho=4,Nr=5;var Rn=100,kl=101,Vl=102,Hl=103,Wl=104,Fr=200,Or=201,Zl=202,ql=203,fs=204,uo=205,Xl=206,Yl=207,Kl=208,Ql=209,Jl=210,jl=211,$l=212,tc=213,ec=214,rr=0,ar=1,or=2,bi=3,lr=4,cr=5,hr=6,ur=7,fo=0,nc=1,ic=2,je=0,po=1,mo=2,go=3,xo=4,vo=5,yo=6,So=7;var Mo=300,In=301,qn=302,ps=303,ms=304,_i=1e3,qe=1001,dr=1002,ae=1003,Br=1004;var Ao=1005;var Se=1006,sc=1007;var Ln=1008;var Ie=1009,bo=1010,_o=1011,Ui=1012,zr=1013,hn=1014,$e=1015,ze=1016,Gr=1017,kr=1018,oi=1020,Eo=35902,Do=35899,To=1021,wo=1022,Ge=1023,gn=1026,yn=1027,gs=1028,Vr=1029,Xn=1030,Hr=1031;var Wr=1033,xs=33776,vs=33777,ys=33778,Ss=33779,Zr=35840,qr=35841,Xr=35842,Yr=35843,Kr=36196,Qr=37492,Jr=37496,jr=37488,$r=37489,Ms=37490,ta=37491,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,aa=37813,oa=37814,la=37815,ca=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,ma=36492,ga=36494,xa=36495,va=36283,ya=36284,As=36285,Sa=36286;var Hi=2300,fr=2301,ir=2302,eo=2303,no=2400,io=2401,so=2402;var rc=3200;var Co=0,ac=1,un="",Fe="srgb",ni="srgb-linear",Wi="linear",Yt="srgb";var sr=7680;var oc=519,lc=512,cc=513,hc=514,Ro=515,uc=516,dc=517,Io=518,Lo=519,fc=35044;var bs="300 es",Xe=2e3,Zi=2001;function ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hh.Float16Array=Float16Array);function uh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pc(){let i=qi("canvas");return i.style.display="block",i}var dl={},Ei=null;function Po(...i){let t="THREE."+i.shift();Ei?Ei("log",t,...i):console.log(t,...i)}function mc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=mc(i);let t="THREE."+i.shift();if(Ei)Ei("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=mc(i);let t="THREE."+i.shift();if(Ei)Ei("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mn(...i){let t=i.join(" ");t in dl||(dl[t]=!0,It(...i))}function gc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xc={[rr]:rr,[or]:hr,[lr]:lr,[bi]:cr,[ar]:ar,[hr]:or,[ur]:ur,[cr]:bi},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var La=Math.PI/180,pr=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function Pa(i,t,e){return(1-e)*i+e*t}function Ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ph(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zo=class zo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zo.prototype.isVector2=!0;var zt=zo,Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],x=r[a+2],M=r[a+3];if(m!==M||l!==u||c!==g||h!==x){let p=l*u+c*g+h*x+m*M;p<0&&(u=-u,g=-g,x=-x,M=-M,p=-p);let f=1-o;if(p<.9995){let _=Math.acos(p),C=Math.sin(_);f=Math.sin(f*_)/C,o=Math.sin(o*_)/C,l=l*f+u*o,c=c*f+g*o,h=h*f+x*o,m=m*f+M*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+x*o,m=m*f+M*o;let _=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=_,c*=_,h*=_,m*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+h*m+l*g-c*u,t[e+1]=l*x+h*u+c*m-o*g,t[e+2]=c*x+h*g+o*u-l*m,t[e+3]=h*x-o*m-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"YXZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"ZXY":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"ZYX":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"YZX":this._x=u*h*m+c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m-u*g*x;break;case"XZY":this._x=u*h*m-c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m+u*g*x;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Go=class Go{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Go.prototype.isVector3=!0;var G=Go,Ua=new G,fl=new Ye,ko=class ko{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],x=n[8],M=s[0],p=s[3],f=s[6],_=s[1],C=s[4],E=s[7],D=s[2],A=s[5],d=s[8];return r[0]=a*M+o*_+l*D,r[3]=a*p+o*C+l*A,r[6]=a*f+o*E+l*d,r[1]=c*M+h*_+m*D,r[4]=c*p+h*C+m*A,r[7]=c*f+h*E+m*d,r[2]=u*M+g*_+x*D,r[5]=u*p+g*C+x*A,r[8]=u*f+g*E+x*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,g=c*r-a*l,x=e*m+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=m*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=g*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Na.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ko.prototype.isMatrix3=!0;var Lt=ko,Na=new Lt,pl=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mh(){let i={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?Wi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ni]:{primaries:t,whitePoint:n,transfer:Wi,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Yt,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var Ht=mh();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ci,mr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ci===void 0&&(ci=qi("canvas")),ci.width=t.width,ci.height=t.height;let s=ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gh=0,Di=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var xh=0,Oa=new G,Me=class i extends xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qe,s=qe,r=Se,a=Ln,o=Ge,l=Ie,c=i.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=_s(),this.name="",this.source=new Di(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case qe:t.x=t.x<0?0:1;break;case dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case qe:t.y=t.y<0?0:1;break;case dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Mo;Me.DEFAULT_ANISOTROPY=1;var Vo=class Vo{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Wt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],x=l[9],M=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+M)<.1&&Math.abs(x+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,E=(g+1)/2,D=(f+1)/2,A=(h+u)/4,d=(m+M)/4,S=(x+p)/4;return C>E&&C>D?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=A/n,r=d/n):E>D?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=S/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=d/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(m-M)*(m-M)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(m-M)/_,this.z=(u-h)/_,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vo.prototype.isVector4=!0;var Jt=Vo,gr=class extends xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Me({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Se,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Di(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends gr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xi=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ur=class Ur{constructor(t,e,n,s,r,a,o,l,c,h,m,u,g,x,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,u,g,x,M,p)}set(t,e,n,s,r,a,o,l,c,h,m,u,g,x,M,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=g,f[7]=x,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ur().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hi.setFromMatrixColumn(t,0).length(),r=1/hi.setFromMatrixColumn(t,1).length(),a=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*m,x=o*h,M=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+x*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=x+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*m,x=c*h,M=c*m;e[0]=u+M*o,e[4]=x*o-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=g*o-x,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*m,x=c*h,M=c*m;e[0]=u-M*o,e[4]=-a*m,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*m,x=o*h,M=o*m;e[0]=l*h,e[4]=x*c-g,e[8]=u*c+M,e[1]=l*m,e[5]=M*c+u,e[9]=g*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=M-u*m,e[8]=x*m+g,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*m+x,e[10]=u-M*m}else if(t.order==="XZY"){let u=a*l,g=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+M,e[5]=a*h,e[9]=g*m-x,e[2]=x*m-g,e[6]=o*h,e[10]=M*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vh,t,yh)}lookAt(t,e,n){let s=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Un.crossVectors(n,Ue),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Un.crossVectors(n,Ue)),Un.normalize(),Rs.crossVectors(Ue,Un),s[0]=Un.x,s[4]=Rs.x,s[8]=Ue.x,s[1]=Un.y,s[5]=Rs.y,s[9]=Ue.y,s[2]=Un.z,s[6]=Rs.z,s[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],x=n[2],M=n[6],p=n[10],f=n[14],_=n[3],C=n[7],E=n[11],D=n[15],A=s[0],d=s[4],S=s[8],P=s[12],w=s[1],U=s[5],O=s[9],I=s[13],B=s[2],H=s[6],K=s[10],V=s[14],J=s[3],W=s[7],j=s[11],gt=s[15];return r[0]=a*A+o*w+l*B+c*J,r[4]=a*d+o*U+l*H+c*W,r[8]=a*S+o*O+l*K+c*j,r[12]=a*P+o*I+l*V+c*gt,r[1]=h*A+m*w+u*B+g*J,r[5]=h*d+m*U+u*H+g*W,r[9]=h*S+m*O+u*K+g*j,r[13]=h*P+m*I+u*V+g*gt,r[2]=x*A+M*w+p*B+f*J,r[6]=x*d+M*U+p*H+f*W,r[10]=x*S+M*O+p*K+f*j,r[14]=x*P+M*I+p*V+f*gt,r[3]=_*A+C*w+E*B+D*J,r[7]=_*d+C*U+E*H+D*W,r[11]=_*S+C*O+E*K+D*j,r[15]=_*P+C*I+E*V+D*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],x=t[3],M=t[7],p=t[11],f=t[15],_=l*g-c*u,C=o*g-c*m,E=o*u-l*m,D=a*g-c*h,A=a*u-l*h,d=a*m-o*h;return e*(M*_-p*C+f*E)-n*(x*_-p*D+f*A)+s*(x*C-M*D+f*d)-r*(x*E-M*A+p*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],x=t[12],M=t[13],p=t[14],f=t[15],_=e*o-n*a,C=e*l-s*a,E=e*c-r*a,D=n*l-s*o,A=n*c-r*o,d=s*c-r*l,S=h*M-m*x,P=h*p-u*x,w=h*f-g*x,U=m*p-u*M,O=m*f-g*M,I=u*f-g*p,B=_*I-C*O+E*U+D*w-A*P+d*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*I-l*O+c*U)*H,t[1]=(s*O-n*I-r*U)*H,t[2]=(M*d-p*A+f*D)*H,t[3]=(u*A-m*d-g*D)*H,t[4]=(l*w-a*I-c*P)*H,t[5]=(e*I-s*w+r*P)*H,t[6]=(p*E-x*d-f*C)*H,t[7]=(h*d-u*E+g*C)*H,t[8]=(a*O-o*w+c*S)*H,t[9]=(n*w-e*O-r*S)*H,t[10]=(x*A-M*E+f*_)*H,t[11]=(m*E-h*A-g*_)*H,t[12]=(o*P-a*U-l*S)*H,t[13]=(e*U-n*P+s*S)*H,t[14]=(M*C-x*D-p*_)*H,t[15]=(h*D-m*C+u*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,g=r*h,x=r*m,M=a*h,p=a*m,f=o*m,_=l*c,C=l*h,E=l*m,D=n.x,A=n.y,d=n.z;return s[0]=(1-(M+f))*D,s[1]=(g+E)*D,s[2]=(x-C)*D,s[3]=0,s[4]=(g-E)*A,s[5]=(1-(u+f))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(x+C)*d,s[9]=(p-_)*d,s[10]=(1-(u+M))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hi.set(s[0],s[1],s[2]).length(),o=hi.set(s[4],s[5],s[6]).length(),l=hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),sn.copy(this);let c=1/a,h=1/o,m=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=m,sn.elements[9]*=m,sn.elements[10]*=m,e.setFromRotationMatrix(sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===Xe)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Zi)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===Xe)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Zi)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ur.prototype.isMatrix4=!0;var ee=Ur,hi=new G,sn=new ee,vh=new G(0,0,0),yh=new G(1,1,1),Un=new G,Rs=new G,Ue=new G,gl=new ee,xl=new Ye,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Yi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sh=0,vl=new G,ui=new Ye,An=new ee,Is=new G,zi=new G,Mh=new G,Ah=new Ye,yl=new G(1,0,0),Sl=new G(0,1,0),Ml=new G(0,0,1),Al={type:"added"},bh={type:"removed"},di={type:"childadded",child:null},Ba={type:"childremoved",child:null},za=!0,Ga=!0,cn=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new vn,n=new Ye,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Lt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=za,this.matrixWorldAutoUpdate=Ga,this.matrixWorldNeedsUpdate=!1,this.layers=new Yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(yl,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(Ml,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yl,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(Ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(zi,Is,this.up):An.lookAt(Is,zi,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(An),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),di.child=t,this.dispatchEvent(di),di.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bh),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,t,Mh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,Ah,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),za}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),za=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga=t}};cn.DEFAULT_UP=new G(0,1,0);var Tn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_h={type:"move"},Ti=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),f=this._getHandJoint(c,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&u>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_h)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=dh(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ka(a,r,t+1/3),this.g=ka(a,r,t),this.b=ka(a,r,t-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=vc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Ht.workingToColorSpace(De.copy(this),t),Math.round(Wt(De.r*255,0,255))*65536+Math.round(Wt(De.g*255,0,255))*256+Math.round(Wt(De.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Fe){Ht.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(Jn),rn.s===0&&(rn.h=Jn.h),Jn.s===0&&(Jn.h=rn.h);let n=Pa(rn.h,Jn.h,e),s=Pa(rn.s,Jn.s,e),r=Pa(rn.l,Jn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Zt;Zt.NAMES=vc;var Ki=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},an=new G,bn=new G,Va=new G,_n=new G,fi=new G,pi=new G,bl=new G,Ha=new G,Wa=new G,Za=new G,qa=new Jt,Xa=new Jt,Ya=new Jt,Qi=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),bn.subVectors(n,e),Va.subVectors(t,e);let a=an.dot(an),o=an.dot(bn),l=an.dot(Va),c=bn.dot(bn),h=bn.dot(Va),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return qa.setScalar(0),Xa.setScalar(0),Ya.setScalar(0),qa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qa,r.x),a.addScaledVector(Xa,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),bn.subVectors(t,e),an.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),an.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fi.subVectors(s,n),pi.subVectors(r,n),Ha.subVectors(t,n);let l=fi.dot(Ha),c=pi.dot(Ha);if(l<=0&&c<=0)return e.copy(n);Wa.subVectors(t,s);let h=fi.dot(Wa),m=pi.dot(Wa);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(fi,a);Za.subVectors(t,r);let g=fi.dot(Za),x=pi.dot(Za);if(x>=0&&g<=x)return e.copy(r);let M=g*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(pi,o);let p=h*x-g*m;if(p<=0&&m-h>=0&&g-x>=0)return bl.subVectors(r,s),o=(m-h)/(m-h+(g-x)),e.copy(s).addScaledVector(bl,o);let f=1/(p+M+u);return a=M*f,o=u*f,e.copy(n).addScaledVector(fi,a).addScaledVector(pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gi),Ps.subVectors(this.max,Gi),mi.subVectors(t.a,Gi),gi.subVectors(t.b,Gi),xi.subVectors(t.c,Gi),!Ka(Eh,mi,gi,xi,Ps)))return!1;Nn.subVectors(gi,mi),Fn.subVectors(xi,gi),jn.subVectors(mi,xi);let e=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-jn.z,jn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,jn.z,0,-jn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-jn.y,jn.x,0];return Ka(e,mi,gi,xi,Ps)?(Us.crossVectors(Nn,Fn),e=[Us.x,Us.y,Us.z],Ka(e,mi,gi,xi,Ps)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new G,new G,new G,new G,new G,new G,new G,new G],on=new G,Ls=new Bn,mi=new G,gi=new G,xi=new G,Nn=new G,Fn=new G,jn=new G,Gi=new G,Ps=new G,Us=new G,$n=new G,Eh=[1,0,0,0,1,0,0,0,1];function Ka(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$n.fromArray(i,r);let o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),l=t.dot($n),c=e.dot($n),h=n.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ue=new G,Ns=new zt,Dh=0,Oe=class extends xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?Uo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ph(t,this.array)}};var Ji=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ji=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Th=new Bn,ki=new G,Qa=new G,ii=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Th.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);let e=ki.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(Qa)),this.expandByPoint(ki.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wh=0,Ze=new ee,Ja=new cn,vi=new G,Ne=new Bn,Vi=new Bn,fn=new G,Fs=new G,Os=new G,Le=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?ji:Ji)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(Fs.addVectors(this.boundingBox.min,Ne.min),Os.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(Fs),this.boundingBox.expandByPoint(Os)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vi.setFromBufferAttribute(o),this.morphTargetsRelative?(Fs.addVectors(Ne.min,Vi.min),Os.addVectors(Ne.max,Vi.max),Ne.expandByPoint(Fs),Ne.expandByPoint(Os)):(Ne.expandByPoint(Vi.min),Ne.expandByPoint(Vi.max))}Ne.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(t,c),fn.add(vi)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new G,l[P]=new G;let h=new G,m=new G,u=new G,g=new zt,x=new zt,M=new zt,p=new G,f=new G;function _(P,w,U){c[P]=c[w]=c[U]=1,h.fromBufferAttribute(n,P),m.fromBufferAttribute(n,w),u.fromBufferAttribute(n,U),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,w),M.fromBufferAttribute(r,U),m.sub(h),u.sub(h),x.sub(g),M.sub(g);let O=1/(x.x*M.y-M.x*x.y);isFinite(O)&&(p.copy(m).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(O),f.copy(u).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(O),o[P].add(p),o[w].add(p),o[U].add(p),l[P].add(f),l[w].add(f),l[U].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let P=0,w=C.length;P<w;++P){let U=C[P],O=U.start,I=U.count;for(let B=O,H=Math.min(t.count,O+I);B<H;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new G,D=new G,A=new G,d=new G;function S(P){A.fromBufferAttribute(s,P),d.copy(A);let w=o[P];E.copy(w),E.sub(A.multiplyScalar(A.dot(w))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),D.crossVectors(d,w);let O=D.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,O)}for(let P=0,w=n.count;P<w;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,m=new G;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),g=0,x=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*h;for(let f=0;f<h;f++)u[x++]=c[g++]}return new Oe(u,h,m)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ja=new G,Ch=new G,Rh=new Lt,ln=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ja.subVectors(n,e).cross(Ch.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ja),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rh.getNormalMatrix(t),s=this.coplanarPoint(ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ih=0,zn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Zn,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fs,this.blendDst=uo,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Dn=new G,$a=new G,Bs=new G,zs=new G,$i=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),zs.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Bs),o=zs.dot(this.direction),l=-zs.dot(Bs),c=zs.lengthSq(),h=Math.abs(1-a*a),m,u,g,x;if(h>0)if(m=a*l-o,u=a*o-l,x=r*h,m>=0)if(u>=-x)if(u<=x){let M=1/h;m*=M,u*=M,g=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-x?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy($a).addScaledVector(Bs,u),g}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,g=t.z-a.z,x=e.x-a.x,M=e.y-a.y,p=e.z-a.z,f=n.x-a.x,_=n.y-a.y,C=n.z-a.z,E=Math.abs(l),D=Math.abs(c),A=Math.abs(h),d,S,P,w,U,O,I,B,H,K,V,J;if(E>=D&&E>=A?(P=l,O=m,H=x,J=f,l>=0?(d=c,S=h,w=u,U=g,I=M,B=p,K=_,V=C):(d=h,S=c,w=g,U=u,I=p,B=M,K=C,V=_)):D>=A?(P=c,O=u,H=M,J=_,c>=0?(d=h,S=l,w=g,U=m,I=p,B=x,K=C,V=f):(d=l,S=h,w=m,U=g,I=x,B=p,K=f,V=C)):(P=h,O=g,H=p,J=C,h>=0?(d=l,S=c,w=m,U=u,I=x,B=M,K=f,V=_):(d=c,S=l,w=u,U=m,I=M,B=x,K=_,V=f)),P===0)return null;let W=d/P,j=S/P,gt=1/P,xt=w-W*O,Gt=U-j*O,Y=I-W*H,ft=B-j*H,yt=K-W*J,Et=V-j*J,pt=yt*ft-Et*Y,Ut=xt*Et-Gt*yt,ce=Y*Gt-ft*xt;if(s){if(pt<0||Ut<0||ce<0)return null}else if((pt<0||Ut<0||ce<0)&&(pt>0||Ut>0||ce>0))return null;let Dt=pt+Ut+ce;if(Dt===0)return null;let Kt=gt*(pt*O+Ut*H+ce*J);return(Dt>0?Kt<0:Kt>0)?null:this.at(Kt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vr=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_l=new ee,ti=new $i,Gs=new ii,El=new G,ks=new G,Vs=new G,Hs=new G,Dl=new G,Tl=new G,wl=new G,Ws=new zt,Zs=new zt,qs=new zt,to=new Jt,Xs=new Jt,Cl=new G,Ys=new G,Ke=class extends cn{constructor(t=new Le,e=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Xs.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(to.fromBufferAttribute(a[c],e),o?Xs.addScaledVector(to,m):Xs.addScaledVector(to.sub(n),m))}n.add(Xs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Gs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Gs,El)===null||ti.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(_l.copy(r).invert(),ti.copy(t.ray).applyMatrix4(_l),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let p=u[x],f=a[p.materialIndex],_=Math.max(p.start,g.start),C=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let E=_,D=C;E<D;E+=3){let A=o.getX(E),d=o.getX(E+1),S=o.getX(E+2);s=Ks(this,f,t,n,c,h,m,A,d,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let p=x,f=M;p<f;p+=3){let _=o.getX(p),C=o.getX(p+1),E=o.getX(p+2);s=Ks(this,a,t,n,c,h,m,_,C,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let p=u[x],f=a[p.materialIndex],_=Math.max(p.start,g.start),C=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let E=_,D=C;E<D;E+=3){let A=E,d=E+1,S=E+2;s=Ks(this,f,t,n,c,h,m,A,d,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let p=x,f=M;p<f;p+=3){let _=p,C=p+1,E=p+2;s=Ks(this,a,t,n,c,h,m,_,C,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Lh(i,t,e,n,s,r,a,o){let l;if(t.side===Ae?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Wn,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ys);return c<e.near||c>e.far?null:{distance:c,point:Ys.clone(),object:i}}function Ks(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ks),i.getVertexAttribute("position",l,Vs),i.getVertexAttribute("position",c,Hs);let h=Lh(i,t,e,n,ks,Vs,Hs,Cl);if(h){let m=new G;Qi.getBarycoord(Cl,ks,Vs,Hs,m),s&&(i.getVertexAttribute("uv",o,Ws),i.getVertexAttribute("uv",l,Zs),i.getVertexAttribute("uv",c,qs),h.uv=new zt().addScaledVector(Ws,m.x).addScaledVector(Zs,m.y).addScaledVector(qs,m.z)),r&&(i.getVertexAttribute("uv1",o,Ws),i.getVertexAttribute("uv1",l,Zs),i.getVertexAttribute("uv1",c,qs),h.uv1=new zt().addScaledVector(Ws,m.x).addScaledVector(Zs,m.y).addScaledVector(qs,m.z)),a&&(i.getVertexAttribute("normal",o,Dl),i.getVertexAttribute("normal",l,Tl),i.getVertexAttribute("normal",c,wl),h.normal=new G().addScaledVector(Dl,m.x).addScaledVector(Tl,m.y).addScaledVector(wl,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Qi.getNormal(ks,Vs,Hs,u.normal),h.face=u,h.barycoord=m}return h}var wi=class extends Me{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ae,h=ae,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ei=new ii,Ph=new zt(.5,.5),Qs=new G,si=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],x=r[8],M=r[9],p=r[10],f=r[11],_=r[12],C=r[13],E=r[14],D=r[15];if(s[0].setComponents(c-a,g-h,f-x,D-_).normalize(),s[1].setComponents(c+a,g+h,f+x,D+_).normalize(),s[2].setComponents(c+o,g+m,f+M,D+C).normalize(),s[3].setComponents(c-o,g-m,f-M,D-C).normalize(),n)s[4].setComponents(l,u,p,E).normalize(),s[5].setComponents(c-l,g-u,f-p,D-E).normalize();else if(s[4].setComponents(c-l,g-u,f-p,D-E).normalize(),e===Xe)s[5].setComponents(c+l,g+u,f+p,D+E).normalize();else if(e===Zi)s[5].setComponents(l,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=Ph.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qs.x=s.normal.x>0?t.max.x:t.min.x,Qs.y=s.normal.y>0?t.max.y:t.min.y,Qs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rl=new ee,yr=class i{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new si),n[s].setFromProjectionMatrix(Rl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sr=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Il=new ee,ro=new $i,Js=new ii,js=new G,es=class extends cn{constructor(t=new Le,e=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;Il.copy(s).invert(),ro.copy(t.ray).applyMatrix4(Il);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=u,M=g;x<M;x++){let p=c.getX(x);js.fromBufferAttribute(m,p),Ll(js,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let x=u,M=g;x<M;x++)js.fromBufferAttribute(m,x),Ll(js,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ll(i,t,e,n,s,r,a){let o=ro.distanceSqToPoint(i);if(o<e){let l=new G;ro.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ns=class extends Me{constructor(t=[],e=In,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends Me{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cn=class extends Me{constructor(t,e,n=hn,s,r,a,o=ae,l=ae,c,h=gn,m=1){if(h!==gn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Di(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ss=class extends Cn{constructor(t,e=hn,n=In,s,r,a=ae,o=ae,l,c=gn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rs=class extends Me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gn=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,g=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(m,2));function x(M,p,f,_,C,E,D,A,d,S,P){let w=E/d,U=D/S,O=E/2,I=D/2,B=A/2,H=d+1,K=S+1,V=0,J=0,W=new G;for(let j=0;j<K;j++){let gt=j*U-I;for(let xt=0;xt<H;xt++){let Gt=xt*w-O;W[M]=Gt*_,W[p]=gt*C,W[f]=B,c.push(W.x,W.y,W.z),W[M]=0,W[p]=0,W[f]=A>0?1:-1,h.push(W.x,W.y,W.z),m.push(xt/d),m.push(1-j/S),V+=1}}for(let j=0;j<S;j++)for(let gt=0;gt<d;gt++){let xt=u+gt+H*j,Gt=u+gt+H*(j+1),Y=u+(gt+1)+H*(j+1),ft=u+(gt+1)+H*j;l.push(xt,Gt,ft),l.push(Gt,Y,ft),J+=6}o.addGroup(g,J,P),g+=J,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ci=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],g=[],x=0,M=[],p=n/2,f=0;_(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(g,2));function _(){let E=new G,D=new G,A=0,d=(e-t)/n;for(let S=0;S<=r;S++){let P=[],w=S/r,U=w*(e-t)+t;for(let O=0;O<=s;O++){let I=O/s,B=I*l+o,H=Math.sin(B),K=Math.cos(B);D.x=U*H,D.y=-w*n+p,D.z=U*K,m.push(D.x,D.y,D.z),E.set(H,d,K).normalize(),u.push(E.x,E.y,E.z),g.push(I,1-w),P.push(x++)}M.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let w=M[P][S],U=M[P+1][S],O=M[P+1][S+1],I=M[P][S+1];(t>0||P!==0)&&(h.push(w,U,I),A+=3),(e>0||P!==r-1)&&(h.push(U,O,I),A+=3)}c.addGroup(f,A,0),f+=A}function C(E){let D=x,A=new zt,d=new G,S=0,P=E===!0?t:e,w=E===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,p*w,0),u.push(0,w,0),g.push(.5,.5),x++;let U=x;for(let O=0;O<=s;O++){let B=O/s*l+o,H=Math.cos(B),K=Math.sin(B);d.x=P*K,d.y=p*w,d.z=P*H,m.push(d.x,d.y,d.z),u.push(0,w,0),A.x=H*.5+.5,A.y=K*.5*w+.5,g.push(A.x,A.y),x++}for(let O=0;O<s;O++){let I=D+O,B=U+O;E===!0?h.push(B,B+1,I):h.push(B+1,B,I),S+=3}c.addGroup(f,S,E===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class i extends Ci{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ri=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,g=[],x=[],M=[],p=[];for(let f=0;f<h;f++){let _=f*u-a;for(let C=0;C<c;C++){let E=C*m-r;x.push(E,-_,0),M.push(0,0,1),p.push(C/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let C=_+c*f,E=_+c*(f+1),D=_+1+c*(f+1),A=_+1+c*f;g.push(C,E,A),g.push(E,D,A)}this.setIndex(g),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(M,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var os=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new G,u=new G,g=[],x=[],M=[],p=[];for(let f=0;f<=n;f++){let _=[],C=f/n,E=a+C*o,D=t*Math.cos(E),A=Math.sqrt(t*t-D*D),d=0;f===0&&a===0?d=.5/e:f===n&&l===Math.PI&&(d=-.5/e);for(let S=0;S<=e;S++){let P=S/e,w=s+P*r;m.x=-A*Math.cos(w),m.y=D,m.z=A*Math.sin(w),x.push(m.x,m.y,m.z),u.copy(m).normalize(),M.push(u.x,u.y,u.z),p.push(P+d,1-C),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let C=h[f][_+1],E=h[f][_],D=h[f+1][_],A=h[f+1][_+1];(f!==0||a>0)&&g.push(C,E,A),(f!==n-1||l<Math.PI)&&g.push(E,D,A)}this.setIndex(g),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(M,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pl(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Te(i){let t={};for(let e=0;e<i.length;e++){let n=li(i[e]);for(let s in n)t[s]=n[s]}return t}function Pl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Uh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function No(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var yc={clone:li,merge:Te},Nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nh,this.fragmentShader=Fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=li(t.uniforms),this.uniformsGroups=Uh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ri=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mr=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ar=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $s(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var kn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},br=class extends kn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:no,endingEnd:no}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case io:r=t,o=2*e-n;break;case so:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case io:a=t,l=2*n-e;break;case so:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),M=x*x,p=M*x,f=-u*p+2*u*M-u*x,_=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*x+1,C=(-1-g)*p+(1.5+g)*M+.5*x,E=g*p-g*M;for(let D=0;D!==o;++D)r[D]=f*a[h+D]+_*a[c+D]+C*a[l+D]+E*a[m+D];return r}},_r=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},Er=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dr=class extends kn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let x=(n-e)/(s-e),M=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*x;return r}let u=o*2,g=t-1;for(let x=0;x!==o;++x){let M=a[c+x],p=a[l+x],f=g*u+x*2,_=m[f],C=m[f+1],E=t*u+x*2,D=h[E],A=h[E+1],d=Bh(n,e,_,D,s);r[x]=Sc(d,M,C,A,p)}return r}};function Sc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Oh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Sc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Oh(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Be=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yi(e,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yi(t.times,Array),values:yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$s(t.settings)&&(n.settings={inTangents:yi(t.settings.inTangents,Array),outTangents:yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Er(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hi:e=this.InterpolantFactoryMethodDiscrete;break;case fr:e=this.InterpolantFactoryMethodLinear;break;case ir:e=this.InterpolantFactoryMethodSmooth;break;case eo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return ir;case this.InterpolantFactoryMethodBezier:return eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$s(this.settings)&&(Ul(this.settings.inTangents,t),Ul(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$s(this.settings)&&(Nl(this.settings.inTangents,t),Nl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&uh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ir,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,g=m+n;for(let x=0;x!==n;++x){let M=e[m+x];if(M!==e[u+x]||M!==e[g+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$s(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ul(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Be.prototype.ValueTypeName="";Be.prototype.TimeBufferType=Float32Array;Be.prototype.ValueBufferType=Float32Array;Be.prototype.DefaultInterpolation=fr;var Vn=class extends Be{constructor(t,e,n){super(t,e,n)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Hi;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Tr.prototype.ValueTypeName="color";var wr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};wr.prototype.ValueTypeName="number";var Cr=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},ls=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Cr(this.times,this.values,this.getValueSize(),t)}};ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Be{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Hi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Rr.prototype.ValueTypeName="vector";var Ir=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mc=new Ir,Lr=class{constructor(t){this.manager=t!==void 0?t:Mc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=new G,er=new Ye,pn=new G,cs=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tr,er,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,er,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tr,er,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,er,pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},On=new G,Fl=new zt,Ol=new zt,Ce=class extends cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Ol),e.subVectors(Ol,Fl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ii=class extends cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hs=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Si=-90,Mi=1,Li=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Si,Mi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Si,Mi,t,e);r.layers=this.layers,this.add(r);let a=new Ce(Si,Mi,t,e);a.layers=this.layers,this.add(a);let o=new Ce(Si,Mi,t,e);o.layers=this.layers,this.add(o);let l=new Ce(Si,Mi,t,e);l.layers=this.layers,this.add(l);let c=new Ce(Si,Mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Pr=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fo="\\[\\]\\.:\\/",zh=new RegExp("["+Fo+"]","g"),Oo="[^"+Fo+"]",Gh="[^"+Fo.replace("\\.","")+"]",kh=/((?:WC+[\/:])*)/.source.replace("WC",Oo),Vh=/(WCOD+)?/.source.replace("WCOD",Gh),Hh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),Wh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),Zh=new RegExp("^"+kh+Vh+Hh+Wh+"$"),qh=["material","materials","bones","map"],nr=["__proto__","constructor","prototype"],ao=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zh,"")}static parseTrackName(t){let e=Zh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(nr.includes(n)||nr.includes(e.objectIndex)||nr.includes(s)||nr.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=ao;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var km=new Float32Array(1);var Ho=class Ho{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ho.prototype.isMatrix2=!0;var oo=Ho;function Bo(i,t,e,n){let s=Xh(n);switch(e){case To:return i*t;case gs:return i*t/s.components*s.byteLength;case Vr:return i*t/s.components*s.byteLength;case Xn:return i*t*2/s.components*s.byteLength;case Hr:return i*t*2/s.components*s.byteLength;case wo:return i*t*3/s.components*s.byteLength;case Ge:return i*t*4/s.components*s.byteLength;case Wr:return i*t*4/s.components*s.byteLength;case xs:case vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ys:case Ss:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qr:case Yr:return Math.max(i,16)*Math.max(t,8)/4;case Zr:case Xr:return Math.max(i,8)*Math.max(t,8)/2;case Kr:case Qr:case jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Ms:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ma:case ga:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case va:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case As:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xh(i){switch(i){case Ie:case bo:return{byteLength:1,components:1};case Ui:case _o:case ze:return{byteLength:2,components:1};case Gr:case kr:return{byteLength:2,components:4};case hn:case zr:case $e:return{byteLength:4,components:1};case Eo:case Do:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hc(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kh(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let M=u[g],p=u[x];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,u[g]=p)}u.length=g+1;for(let x=0,M=u.length;x<M;x++){let p=u[x];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jh=`#ifdef USE_ALPHAHASH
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
#endif`,jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$h=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nu=`#ifdef USE_AOMAP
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
#endif`,iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,su=`#ifdef USE_BATCHING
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
#endif`,ru=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,au=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cu=`#ifdef USE_IRIDESCENCE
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
#endif`,hu=`#ifdef USE_BUMPMAP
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
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yu=`#define PI 3.141592653589793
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
} // validated`,Su=`vec3 transformedNormal = objectNormal;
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
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_u=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Du=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fu=`#ifdef USE_GRADIENTMAP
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
}`,Ou=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ku=`#ifdef USE_ANISOTROPY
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
#endif`,Vu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qu=`PhysicalMaterial material;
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
#endif`,Xu=`uniform sampler2D dfgLUT;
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
}`,Yu=`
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ju=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rd=`#if defined( USE_POINTS_UV )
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
#endif`,ad=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,od=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cd=`#if defined( USE_MORPHCOLORS )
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
#endif`,dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
#endif`,xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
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
#endif`,yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sd=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ud=`float getShadowMask() {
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
}`,Nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fd=`#ifdef USE_SKINNING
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
#endif`,Gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vd=`#ifndef saturate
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qd=`uniform sampler2D t2D;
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`uniform float backgroundBlurriness;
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`#include <common>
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
}`,nf=`#if DEPTH_PACKING == 3200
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
}`,sf=`#define DISTANCE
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
}`,rf=`#define DISTANCE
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`uniform float scale;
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,uf=`uniform vec3 diffuse;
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
}`,df=`#define LAMBERT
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
}`,ff=`#define LAMBERT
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
}`,pf=`#define MATCAP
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
}`,mf=`#define MATCAP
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
}`,gf=`#define NORMAL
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
}`,xf=`#define NORMAL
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
}`,vf=`#define PHONG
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
}`,yf=`#define PHONG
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
}`,Sf=`#define STANDARD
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
}`,Mf=`#define STANDARD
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
}`,Af=`#define TOON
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
}`,bf=`#define TOON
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
}`,_f=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,wf=`uniform float rotation;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Qh,alphahash_pars_fragment:Jh,alphamap_fragment:jh,alphamap_pars_fragment:$h,alphatest_fragment:tu,alphatest_pars_fragment:eu,aomap_fragment:nu,aomap_pars_fragment:iu,batching_pars_vertex:su,batching_vertex:ru,begin_vertex:au,beginnormal_vertex:ou,bsdfs:lu,iridescence_fragment:cu,bumpmap_pars_fragment:hu,clipping_planes_fragment:uu,clipping_planes_pars_fragment:du,clipping_planes_pars_vertex:fu,clipping_planes_vertex:pu,color_fragment:mu,color_pars_fragment:gu,color_pars_vertex:xu,color_vertex:vu,common:yu,defaultnormal_vertex:Su,displacementmap_pars_vertex:Mu,displacementmap_vertex:Au,emissivemap_fragment:bu,emissivemap_pars_fragment:_u,colorspace_fragment:Eu,colorspace_pars_fragment:Du,envmap_fragment:Tu,envmap_common_pars_fragment:wu,envmap_pars_fragment:Cu,envmap_pars_vertex:Ru,envmap_physical_pars_fragment:ku,envmap_vertex:Iu,fog_vertex:Lu,fog_pars_vertex:Pu,fog_fragment:Uu,fog_pars_fragment:Nu,gradientmap_pars_fragment:Fu,lightmap_pars_fragment:Ou,lights_lambert_fragment:Bu,lights_lambert_pars_fragment:zu,lights_pars_begin:Gu,lights_toon_fragment:Vu,lights_toon_pars_fragment:Hu,lights_phong_fragment:Wu,lights_phong_pars_fragment:Zu,lights_physical_fragment:qu,lights_physical_pars_fragment:Xu,lights_fragment_begin:Yu,lights_fragment_maps:Ku,lights_fragment_end:Qu,lightprobes_pars_fragment:Ju,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:$u,logdepthbuf_pars_vertex:td,logdepthbuf_vertex:ed,map_fragment:nd,map_pars_fragment:id,map_particle_fragment:sd,map_particle_pars_fragment:rd,metalnessmap_fragment:ad,metalnessmap_pars_fragment:od,morphinstance_vertex:ld,morphcolor_vertex:cd,morphnormal_vertex:hd,morphtarget_pars_vertex:ud,morphtarget_vertex:dd,normal_fragment_begin:fd,normal_fragment_maps:pd,normal_pars_fragment:md,normal_pars_vertex:gd,normal_vertex:xd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:yd,clearcoat_normal_fragment_maps:Sd,clearcoat_pars_fragment:Md,iridescence_pars_fragment:Ad,opaque_fragment:bd,packing:_d,premultiplied_alpha_fragment:Ed,project_vertex:Dd,dithering_fragment:Td,dithering_pars_fragment:wd,roughnessmap_fragment:Cd,roughnessmap_pars_fragment:Rd,shadowmap_pars_fragment:Id,shadowmap_pars_vertex:Ld,shadowmap_vertex:Pd,shadowmask_pars_fragment:Ud,skinbase_vertex:Nd,skinning_pars_vertex:Fd,skinning_vertex:Od,skinnormal_vertex:Bd,specularmap_fragment:zd,specularmap_pars_fragment:Gd,tonemapping_fragment:kd,tonemapping_pars_fragment:Vd,transmission_fragment:Hd,transmission_pars_fragment:Wd,uv_pars_fragment:Zd,uv_pars_vertex:qd,uv_vertex:Xd,worldpos_vertex:Yd,background_vert:Kd,background_frag:Qd,backgroundCube_vert:Jd,backgroundCube_frag:jd,cube_vert:$d,cube_frag:tf,depth_vert:ef,depth_frag:nf,distance_vert:sf,distance_frag:rf,equirect_vert:af,equirect_frag:of,linedashed_vert:lf,linedashed_frag:cf,meshbasic_vert:hf,meshbasic_frag:uf,meshlambert_vert:df,meshlambert_frag:ff,meshmatcap_vert:pf,meshmatcap_frag:mf,meshnormal_vert:gf,meshnormal_frag:xf,meshphong_vert:vf,meshphong_frag:yf,meshphysical_vert:Sf,meshphysical_frag:Mf,meshtoon_vert:Af,meshtoon_frag:bf,points_vert:_f,points_frag:Ef,shadow_vert:Df,shadow_frag:Tf,sprite_vert:wf,sprite_frag:Cf},Ts=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ns(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:ai});r.uniforms.tEquirect.value=e;let a=new Ke(s,r),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=Se),new Li(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_a=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Li(1,10,null),this._boxMesh=new Ke(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===In||t.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ac(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ea(i,t,e){return new Ts(i,{minFilter:Ln,generateMipmaps:t,type:ze,colorSpace:ni,depthBuffer:e})}function Fi(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:Ot.cube_vert,fragmentShader:e,side:Ae,blending:ai,depthTest:!1,depthWrite:!1})}function Ac(i){return Fi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bc(i){return Fi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rf=256,_c=256,If=512,qo=class{constructor(t){this._cubeMapGenerator=new _a(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ma(6/r),16),Rf),o=Math.min(2*a,_c),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ea(a,!1,!1),n.texture.minFilter=Se);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Lf());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===In||t.mapping===qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ma(s),_c),If);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ea(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Lf(){return Fi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Mn={basic:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Te([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Te([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Te([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Te([dt.points,dt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Te([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Te([dt.common,dt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Te([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Te([dt.sprite,dt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Te([dt.common,dt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Te([dt.lights,dt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Mn.physical={uniforms:Te([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Aa={r:0,b:0,g:0},Pf=new ee,Wc=new Lt;Wc.set(-1,0,0,0,1,0,0,0,1);function Uf(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,x=null;function M(D){let A=D.isScene===!0?D.background:null;if(A&&A.isTexture){let d=A.mapping;(d===In||d===qn||d===ps||d===ms)&&D.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(D):A=t.get(A)}return A}function p(D){let A=D.background,d=g.get(D);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(D,d));let S=D.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==S){let P=A.image;if(!(P&&(A.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new qo(i)),d.renderTarget=x.fromTexture(A,S,d.renderTarget),d.texture!==A&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),A.addEventListener("dispose",d.onTextureDispose),d.texture=A),d.version=A.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function f(D){let A=!1,d=M(D);d===null?C(a,o):d&&d.isColor&&(C(d,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(D,A){let d=M(A);d&&d.isCubeTexture?(c===void 0&&(c=new Ke(new Gn(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:li(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wc),c.material.toneMapped=Ht.getTransfer(d.colorSpace)!==Yt,(h!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ke(new ri(2,2),new Qe({name:"BackgroundMaterial",uniforms:li(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(d.colorSpace)!==Yt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function C(D,A){D.getRGB(Aa,No(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,A,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(D,A=1){a.set(D),o=A,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,C(a,o)},render:f,addToRenderList:_,dispose:E}}function Nf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,O,I,B,H){let K=!1,V=m(U,B,I,O);r!==V&&(r=V,c(r.object)),K=g(U,B,I,H),K&&x(U,B,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(U,O,I,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function m(U,O,I,B){let H=B.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let V=U.isInstancedMesh===!0?U.id:0,J=K[V];J===void 0&&(J={},K[V]=J);let W=J[I.id];W===void 0&&(W={},J[I.id]=W);let j=W[H];return j===void 0&&(j=u(l()),W[H]=j),j}function u(U){let O=[],I=[],B=[];for(let H=0;H<e;H++)O[H]=0,I[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:B,object:U,attributes:{},index:null}}function g(U,O,I,B){let H=r.attributes,K=O.attributes,V=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let gt=H[W],xt=K[W];if(xt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function x(U,O,I,B){let H={},K=O.attributes,V=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let gt=K[W];gt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor));let xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),H[W]=xt,V++}r.attributes=H,r.attributesNum=V,r.index=B}function M(){let U=r.newAttributes;for(let O=0,I=U.length;O<I;O++)U[O]=0}function p(U){f(U,0)}function f(U,O){let I=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;I[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),H[U]!==O&&(i.vertexAttribDivisor(U,O),H[U]=O)}function _(){let U=r.newAttributes,O=r.enabledAttributes;for(let I=0,B=O.length;I<B;I++)O[I]!==U[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function C(U,O,I,B,H,K,V){V===!0?i.vertexAttribIPointer(U,O,I,H,K):i.vertexAttribPointer(U,O,I,B,H,K)}function E(U,O,I,B){M();let H=B.attributes,K=I.getAttributes(),V=O.defaultAttributeValues;for(let J in K){let W=K[J];if(W.location>=0){let j=H[J];if(j===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let gt=j.normalized,xt=j.itemSize,Gt=t.get(j);if(Gt===void 0)continue;let Y=Gt.buffer,ft=Gt.type,yt=Gt.bytesPerElement,Et=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===zr;if(j.isInterleavedBufferAttribute){let pt=j.data,Ut=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=j.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)f(W.location+Dt,pt.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)p(W.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Dt=0;Dt<W.locationSize;Dt++)C(W.location+Dt,xt/W.locationSize,ft,gt,Ut*yt,(ce+xt/W.locationSize*Dt)*yt,Et)}else{if(j.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt,j.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pt=0;pt<W.locationSize;pt++)C(W.location+pt,xt/W.locationSize,ft,gt,xt*yt,xt/W.locationSize*pt*yt,Et)}}else if(V!==void 0){let gt=V[J];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}_()}function D(){P();for(let U in n){let O=n[U];for(let I in O){let B=O[I];for(let H in B){let K=B[H];for(let V in K)h(K[V].object),delete K[V];delete B[H]}}delete n[U]}}function A(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let I in O){let B=O[I];for(let H in B){let K=B[H];for(let V in K)h(K[V].object),delete K[V];delete B[H]}}delete n[U.id]}function d(U){for(let O in n){let I=n[O];for(let B in I){let H=I[B];if(H[U.id]===void 0)continue;let K=H[U.id];for(let V in K)h(K[V].object),delete K[V];delete H[U.id]}}}function S(U){for(let O in n){let I=n[O],B=U.isInstancedMesh===!0?U.id:0,H=I[B];if(H!==void 0){for(let K in H){let V=H[K];for(let J in V)h(V[J].object),delete V[J];delete H[K]}delete I[B],Object.keys(I).length===0&&delete n[O]}}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:p,disableUnusedAttributes:_}}function Ff(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Of(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Ge&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let S=d===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ie&&d!==$e&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:C,maxFragmentUniforms:E,maxSamples:D,samples:A}}function Bf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,M=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,C=_*4,E=f.clippingState||null;l.value=E,E=h(x,u,C,g);for(let D=0;D!==C;++D)E[D]=e[D];f.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,g,x){let M=m!==null?m.length:0,p=null;if(M!==0){if(p=l.value,x!==!0||p===null){let f=g+M*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,E=g;C!==M;++C,E+=4)a.copy(m[C]).applyMatrix4(_,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Ec=256,zf=3,Gf=20,Zc=256,qc=16,kf=3,Vf=new G,Hf=new Zt,Da=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _a(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vf}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Hf));let p=new Li(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ec,Ma(t))}_fromTexture(t,e){t.mapping===In||t.mapping===qn?this._setSize(t.image.length===0?Ec:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ea(t,!1,!1),n=Math.log2(t)-zf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ea(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wf(),this._integrationMaterial=Zf());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-kf)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qf());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Wf(){return Fi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zc}u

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
	`)}function Zf(){return Fi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qc}},`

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
	`)}function qf(){return Fi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gf}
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
	`)}function Xf(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===ps||g===ms)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new Ts(x.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===ps||g===ms,M=g===In||g===qn;if(x||M){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Da(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return x&&_&&_.height>0||M&&_&&l(_)?(n===null&&(n=new Da(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===ps?u.mapping=In:g===ms&&(u.mapping=qn),u}function l(u){let g=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&g++;return g===x}function c(u){let g=u.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Yf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mn("WebGLRenderer: "+n+" extension not supported."),s}}}function Kf(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function m(x){let M=x.index,p=x.attributes.position,f=0;if(p===void 0)return;let _=M!==null?M.count:p.count-1,C=p.count>=65535?ji:Ji,E=new C(Math.ceil(_/3)*6,1),D=E.array;if(M!==null){let d=M.array;f=M.version;for(let S=0,P=0;S<_;S+=3){let w=d[S+0],U=d[S+1],O=d[S+2];D[P++]=w,D[P++]=U,D[P++]=U,D[P++]=O,D[P++]=O,D[P++]=w}}else{f=p.version;for(let d=0,S=0;d<_;d+=3){let P=d+0,w=d+1,U=d+2;D[S++]=P,D[S++]=w,D[S++]=w,D[S++]=U,D[S++]=U,D[S++]=P}}E.version=f;let A=r.get(x);A&&t.remove(A),r.set(x,E)}function u(x){let M=r.get(x);if(M){let p=x.index;p!==null&&M.version<p.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Qf(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let M=0;for(let p=0;p<g;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jf(i,t,e){let n=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let P=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],C=0;g===!0&&(C=1),x===!0&&(C=2),M===!0&&(C=3);let E=o.attributes.position.count*C,D=1;E>t.maxTextureSize&&(D=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let A=new Float32Array(E*D*4*m),d=new Xi(A,E,D,m);d.type=$e,d.needsUpdate=!0;let S=C*4;for(let w=0;w<m;w++){let U=p[w],O=f[w],I=_[w],B=E*D*4*w;for(let H=0;H<U.count;H++){let K=H*S;g===!0&&(s.fromBufferAttribute(U,H),A[B+K+0]=s.x,A[B+K+1]=s.y,A[B+K+2]=s.z,A[B+K+3]=0),x===!0&&(s.fromBufferAttribute(O,H),A[B+K+4]=s.x,A[B+K+5]=s.y,A[B+K+6]=s.z,A[B+K+7]=0),M===!0&&(s.fromBufferAttribute(I,H),A[B+K+8]=s.x,A[B+K+9]=s.y,A[B+K+10]=s.z,A[B+K+11]=I.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new zt(E,D)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $f(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var tp={[po]:"LINEAR_TONE_MAPPING",[mo]:"REINHARD_TONE_MAPPING",[go]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[yo]:"AGX_TONE_MAPPING",[So]:"NEUTRAL_TONE_MAPPING",[vo]:"CUSTOM_TONE_MAPPING"};function ep(i,t,e,n,s,r){let a=new Re(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let m=new Ri({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ke(h,m),g=new Ii(-1,1,1,-1,0,1),x=null,M=null,p=!1,f,_=null,C=[],E=!1,D=performance.now();this.setSize=function(A,d){a.setSize(A,d),o!==null&&o.setSize(A,d),l!==null&&l.setSize(A,d);for(let S=0;S<C.length;S++){let P=C[S];P.setSize&&P.setSize(A,d)}},this.setEffects=function(A){C=A,E=C.length>0&&C[0].isRenderPass===!0;let d=a.width,S=a.height;C.length>0&&o===null&&(o=new Re(d,S,{type:ze,depthBuffer:!1,stencilBuffer:!1}),l=new Re(d,S,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&C.some(w=>w.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Cn(d,S),r===!0&&(c.format=yn,c.type=oi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let w=0;w<C.length;w++){let U=C[w];U.setSize&&U.setSize(d,S),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(A,d){if(p||A.toneMapping===je&&C.length===0)return!1;if(_=d,d!==null){let S=d.width,P=d.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return E===!1&&A.setRenderTarget(a),f=A.toneMapping,A.toneMapping=je,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=f,p=!0;let d=performance.now(),S=(d-D)/1e3;D=d;let P=a,w=o;for(let U=0;U<C.length;U++){let O=C[U];O.enabled!==!1&&(O.render(A,w,P,S),O.needsSwap!==!1&&(P=w,w=w===o?l:o))}if(x!==A.outputColorSpace||M!==A.toneMapping){x=A.outputColorSpace,M=A.toneMapping,m.defines={},Ht.getTransfer(x)===Yt&&(m.defines.SRGB_TRANSFER="");let U=tp[M];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(_),A.render(u,g),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Xc=new Me,Yc=new Cn(1,1),Kc=new ss(1),Qc=new Xi,Jc=new xr,jc=new ns,Dc=[],Tc=[],wc=new Float32Array(16),Cc=new Float32Array(9),Rc=new Float32Array(4);function Oi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function np(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Rc.set(n),i.uniformMatrix2fv(this.addr,!1,Rc),me(e,n)}}function op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),me(e,n)}}function lp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;wc.set(n),i.uniformMatrix4fv(this.addr,!1,wc),me(e,n)}}function cp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function fp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Ca(i){return i.version===0&&(i.compareFunction=Lo,i.needsUpdate=!0),i}function xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ca(Yc):r=Xc,e.setTexture2D(t||r,s)}function vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jc,s)}function yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ca(Kc):r=jc,e.setTextureCube(t||r,s)}function Sp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qc,s)}function Mp(i){switch(i){case 5126:return np;case 35664:return ip;case 35665:return sp;case 35666:return rp;case 35674:return ap;case 35675:return op;case 35676:return lp;case 5124:case 35670:return cp;case 35667:case 35671:return hp;case 35668:case 35672:return up;case 35669:case 35673:return dp;case 5125:return fp;case 36294:return pp;case 36295:return mp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return xp;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return Sp}}function Ap(i,t){i.uniform1fv(this.addr,t)}function bp(i,t){let e=Oi(t,this.size,2);i.uniform2fv(this.addr,e)}function _p(i,t){let e=Oi(t,this.size,3);i.uniform3fv(this.addr,e)}function Ep(i,t){let e=Oi(t,this.size,4);i.uniform4fv(this.addr,e)}function Dp(i,t){let e=Oi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tp(i,t){let e=Oi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wp(i,t){let e=Oi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cp(i,t){i.uniform1iv(this.addr,t)}function Rp(i,t){i.uniform2iv(this.addr,t)}function Ip(i,t){i.uniform3iv(this.addr,t)}function Lp(i,t){i.uniform4iv(this.addr,t)}function Pp(i,t){i.uniform1uiv(this.addr,t)}function Up(i,t){i.uniform2uiv(this.addr,t)}function Np(i,t){i.uniform3uiv(this.addr,t)}function Fp(i,t){i.uniform4uiv(this.addr,t)}function Op(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ca(Yc):a=Xc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bp(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jc,r[a])}function zp(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ca(Kc):a=jc;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Gp(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qc,r[a])}function kp(i){switch(i){case 5126:return Ap;case 35664:return bp;case 35665:return _p;case 35666:return Ep;case 35674:return Dp;case 35675:return Tp;case 35676:return wp;case 5124:case 35670:return Cp;case 35667:case 35671:return Rp;case 35668:case 35672:return Ip;case 35669:case 35673:return Lp;case 5125:return Pp;case 36294:return Up;case 36295:return Np;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Gp}}var Xo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mp(e.type)}},Yo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kp(e.type)}},Ko=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function Ic(i,t){i.seq.push(t),i.map[t.id]=t}function Vp(i,t,e){let n=i.name,s=n.length;for(Wo.lastIndex=0;;){let r=Wo.exec(n),a=Wo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ic(e,c===void 0?new Xo(o,i,t):new Yo(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Ko(o),Ic(e,m)),e=m}}}var Ni=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vp(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hp=37297,Wp=0;function Zp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pc=new Lt;function qp(i){Ht._getMatrix(Pc,Ht.workingColorSpace,i);let t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Wi:return[t,"LinearTransferOETF"];case Yt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zp(i.getShaderSource(t),o)}else return r}function Xp(i,t){let e=qp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yp={[po]:"Linear",[mo]:"Reinhard",[go]:"Cineon",[xo]:"ACESFilmic",[yo]:"AgX",[So]:"Neutral",[vo]:"Custom"};function Kp(i,t){let e=Yp[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ba=new G;function Qp(){Ht.getLuminanceCoefficients(ba);let i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function jp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $p(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ds(i){return i!==""}function Nc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(tm,em)}function em(i,t){let e=Ot[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qo(e)}var nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(nm,im)}function im(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sm={[us]:"SHADOWMAP_TYPE_PCF",[Pi]:"SHADOWMAP_TYPE_VSM"};function rm(i){return sm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var am={[qn]:"ENVMAP_MODE_REFRACTION"};function om(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":am[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lm={[fo]:"ENVMAP_BLENDING_MULTIPLY",[nc]:"ENVMAP_BLENDING_MIX",[ic]:"ENVMAP_BLENDING_ADD"};function cm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lm[i.combine]||"ENVMAP_BLENDING_NONE"}function hm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=om(e),m=cm(e),u=Jp(e),g=jp(r),x=s.createProgram(),M,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(M=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==je?"#define TONE_MAPPING":"",e.toneMapping!==je?Ot.tonemapping_pars_fragment:"",e.toneMapping!==je?Kp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Xp("linearToOutputTexel",e.outputColorSpace),Qp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),a=Qo(a),a=Nc(a,e),a=Fc(a,e),o=Qo(o),o=Nc(o,e),o=Fc(o,e),a=Oc(a),o=Oc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===bs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=f+M+a,C=f+p+o,E=Lc(s,s.VERTEX_SHADER,_),D=Lc(s,s.FRAGMENT_SHADER,C);s.attachShader(x,E),s.attachShader(x,D),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(w){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(D)||"",B=U.trim(),H=O.trim(),K=I.trim(),V=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,D);else{let W=Uc(s,E,"vertex"),j=Uc(s,D,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+W+`
`+j)}else B!==""?It("WebGLProgram: Program Info Log:",B):(H===""||K==="")&&(J=!1);J&&(w.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:M},fragmentShader:{log:K,prefix:p}})}s.deleteShader(E),s.deleteShader(D),d=new Ni(s,x),S=$p(s,x)}let d;this.getUniforms=function(){return d===void 0&&A(this),d};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,Hp)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wp++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=D,this}var um=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jo(t),e.set(t,n)),n}},jo=class{constructor(t){this.id=um++,this.code=t,this.usedTimes=0}};function dm(i){return i===Xn||i===Ms||i===As}function fm(i,t,e,n,s,r){let a=new Yi,o=new Jo,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,S,P,w,U,O){let I=w.fog,B=U.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,K=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=t.get(d.envMap||H,K),J=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&It("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=j!==void 0?j.length:0,xt=0;B.morphAttributes.position!==void 0&&(xt=1),B.morphAttributes.normal!==void 0&&(xt=2),B.morphAttributes.color!==void 0&&(xt=3);let Gt,Y,ft,yt;if(J){let ut=Mn[J];Gt=ut.vertexShader,Y=ut.fragmentShader}else{Gt=d.vertexShader,Y=d.fragmentShader;let ut=o.getVertexShaderStage(d),Ft=o.getFragmentShaderStage(d);o.update(d,ut,Ft),ft=ut.id,yt=Ft.id}let Et=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,Dt=!!d.map,Kt=!!d.matcap,ne=!!V,kt=ne&&V.isPMREMTexture===!0,ve=!!d.aoMap,oe=!!d.lightMap,ke=!!d.bumpMap&&d.wireframe===!1,ie=!!d.normalMap,tn=!!d.displacementMap,ye=!!d.emissiveMap,Pe=!!d.metalnessMap,Ve=!!d.roughnessMap,He=d.anisotropy>0,L=d.clearcoat>0,We=d.diffuseRoughness>0,se=d.dispersion>0,re=d.retroreflectivity>0,rt=d.iridescence>0,de=d.sheen>0,Tt=d.transmission>0,Pt=He&&!!d.anisotropyMap,b=L&&!!d.clearcoatMap,v=L&&!!d.clearcoatNormalMap,N=L&&!!d.clearcoatRoughnessMap,$=We&&!!d.diffuseRoughnessMap,Q=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=de&&!!d.sheenColorMap,q=de&&!!d.sheenRoughnessMap,X=!!d.specularMap,st=!!d.specularColorMap,vt=!!d.specularIntensityMap,T=Tt&&!!d.transmissionMap,Z=Tt&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,wt=!!d.extensions,et=je;d.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(et=i.toneMapping);let Nt=kt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,bt={shaderID:J,shaderType:d.type,shaderName:d.name,vertexShader:Gt,fragmentShader:Y,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:yt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Dt,matcap:Kt,envMap:ne,envMapMode:ne&&V.mapping,envMapPMREM:kt,envMapMaxLod:kt?Nt.length-1:null,envMapSize:kt?Nt[0].width:null,aoMap:ve,lightMap:oe,bumpMap:ke,normalMap:ie,displacementMap:tn,emissiveMap:ye,normalMapObjectSpace:ie&&d.normalMapType===ac,normalMapTangentSpace:ie&&d.normalMapType===Co,packedNormalMap:ie&&d.normalMapType===Co&&dm(d.normalMap.format),metalnessMap:Pe,roughnessMap:Ve,anisotropy:He,anisotropyMap:Pt,clearcoat:L,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:We,diffuseRoughnessMap:$,dispersion:se,retroreflection:re,iridescence:rt,iridescenceMap:Q,iridescenceThicknessMap:it,sheen:de,sheenColorMap:at,sheenRoughnessMap:q,specularMap:X,specularColorMap:st,specularIntensityMap:vt,transmission:Tt,transmissionMap:T,thicknessMap:Z,gradientMap:tt,opaque:d.transparent===!1&&d.blending===Zn&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:Dt&&g(d.map.channel),aoMapUv:ve&&g(d.aoMap.channel),lightMapUv:oe&&g(d.lightMap.channel),bumpMapUv:ke&&g(d.bumpMap.channel),normalMapUv:ie&&g(d.normalMap.channel),displacementMapUv:tn&&g(d.displacementMap.channel),emissiveMapUv:ye&&g(d.emissiveMap.channel),metalnessMapUv:Pe&&g(d.metalnessMap.channel),roughnessMapUv:Ve&&g(d.roughnessMap.channel),anisotropyMapUv:Pt&&g(d.anisotropyMap.channel),clearcoatMapUv:b&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:X&&g(d.specularMap.channel),specularColorMapUv:st&&g(d.specularColorMap.channel),specularIntensityMapUv:vt&&g(d.specularIntensityMap.channel),transmissionMapUv:T&&g(d.transmissionMap.channel),thicknessMapUv:Z&&g(d.thicknessMap.channel),alphaMapUv:nt&&g(d.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||He),vertexNormals:!!B.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Dt||nt),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||B.attributes.normal===void 0&&ie===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:xt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Dt&&d.map.isVideoTexture===!0&&Ht.getTransfer(d.map.colorSpace)===Yt,decodeVideoTextureEmissive:ye&&d.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(d.emissiveMap.colorSpace)===Yt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Je,flipSided:d.side===Ae,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:wt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&d.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function M(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)S.push(P),S.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(p(S,d),f(S,d)),S.push(d.customProgramCacheKey),S.join()}function p(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function f(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function _(d){let S=u[d.type],P;if(S){let w=Mn[S];P=yc.clone(w.uniforms)}else P=d.uniforms;return P}function C(d,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new hm(i,S,d,s),c.push(P),h.set(S,P)),P}function E(d){if(--d.usedTimes===0){let S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function D(d){o.remove(d)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:_,acquireProgram:C,releaseProgram:E,releaseShaderCache:D,programs:c,dispose:A}}function pm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,x,M,p,f){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:g,material:x,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:f},i[t]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=x,_.materialVariant=a(u),_.groupOrder=M,_.renderOrder=u.renderOrder,_.z=p,_.group=f),t++,_}function l(u,g,x,M,p,f,_){_.reversedDepth===!0&&(p=-p);let C=o(u,g,x,M,p,f);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):e.push(C)}function c(u,g,x,M,p,f){let _=o(u,g,x,M,p,f);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,g){e.length>1&&e.sort(u||mm),n.length>1&&n.sort(g||zc),s.length>1&&s.sort(g||zc)}function m(){for(let u=t,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function gm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gc,i.set(n,[a])):s>=r.length?(a=new Gc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function xm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Zt};break;case"SpotLight":e={position:new G,direction:new G,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ym=0;function Sm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mm(i){let t=new xm,e=vm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ee,a=new ee;function o(c){let h=0,m=0,u=0,g=0,x=0,M=0,p=0,f=0,_=0,C=0,E=0,D=0,A=0,d=0,S=0,P=0;c.sort(Sm);for(let U=0,O=c.length;U<O;U++){let I=c[U],B=I.color,H=I.intensity,K=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xn?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*H,m+=B.g*H,u+=B.b*H;else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=V;let gt=W.getViewportCount();for(let xt=0;xt<gt;xt++)n.sunShadowMatrix[M+xt]=W.getMatrix(xt),n.sunShadowCascade[M+xt]=W._cascadeData[xt];M+=gt,x++}n.sun[g]=J,g++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=I.shadow.matrix,D++}n.directional[p]=J,p++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(B).multiplyScalar(H),J.distance=K,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[_]=J;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=V,d++}_++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(B).multiplyScalar(H),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=J,C++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=I.shadow.matrix,A++}n.point[f]=J,f++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(H),J.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[E]=J,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let w=n.hash;(w.sunLength!==g||w.directionalLength!==p||w.pointLength!==f||w.spotLength!==_||w.rectAreaLength!==C||w.hemiLength!==E||w.numSunShadows!==x||w.numDirectionalShadows!==D||w.numPointShadows!==A||w.numSpotShadows!==d||w.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=p,n.spot.length=_,n.rectArea.length=C,n.point.length=f,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,w.sunLength=g,w.directionalLength=p,w.pointLength=f,w.spotLength=_,w.rectAreaLength=C,w.hemiLength=E,w.numSunShadows=x,w.numDirectionalShadows=D,w.numPointShadows=A,w.numSpotShadows=d,w.numSpotMaps=S,n.version=ym++)}function l(c,h){let m=0,u=0,g=0,x=0,M=0,p=0,f=h.matrixWorldInverse;for(let _=0,C=c.length;_<C;_++){let E=c[_];if(E.isSunLight){let D=n.sun[m];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(f),m++}else if(E.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(f),u++}else if(E.isSpotLight){let D=n.spot[x];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(f),D.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(f),x++}else if(E.isRectAreaLight){let D=n.rectArea[M];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let D=n.point[g];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(f),g++}else if(E.isHemisphereLight){let D=n.hemi[p];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function kc(i){let t=new Mm(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Am(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kc(i),t.set(s,[o])):r>=a.length?(o=new kc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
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
}`,Em=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Dm=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Vc=new ee,Es=new G,Zo=new G;function Tm(i,t,e){let n=new si,s=new zt,r=new zt,a=new Jt,o=new Mr,l=new Ar,c={},h=e.maxTextureSize,m={[Wn]:Ae,[Ae]:Wn,[Je]:Je},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:bm,fragmentShader:_m}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new Le;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ke(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let f=this.type;this.render=function(A,d,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Gl&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let P=i.getRenderTarget(),w=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ai),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=f!==this.type;I&&d.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=A.length;B<H;B++){let K=A[B],V=K.shadow;if(V===void 0){It("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Pi){if(K.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Re(s.x,s.y,{format:Xn,type:ze,minFilter:Se,magFilter:Se,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new Cn(s.x,s.y,$e),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=gn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae}else K.isPointLight?(V.map=new Ts(s.x),V.map.depthTexture=new ss(s.x,hn)):(V.map=new Re(s.x,s.y),V.map.depthTexture=new Cn(s.x,s.y,hn)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=gn,this.type===us?(V.map.depthTexture.compareFunction=W?Io:Ro,V.map.depthTexture.minFilter=Se,V.map.depthTexture.magFilter=Se):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,S);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let xt=0;xt<j;xt++){let Gt=V.getCamera(xt);if(K.isPointLight){let Y=V.camera,ft=V.matrix,yt=K.distance||Y.far;yt!==Y.far&&(Y.far=yt,Y.updateProjectionMatrix()),Es.setFromMatrixPosition(K.matrixWorld),Y.position.copy(Es),Zo.copy(Y.position),Zo.add(Em[xt]),Y.up.copy(Dm[xt]),Y.lookAt(Zo),Y.updateMatrixWorld(),ft.makeTranslation(-Es.x,-Es.y,-Es.z),Vc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Vc,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(V.map),i.clear());let Y=V.getViewport(xt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=V.getFrustum(xt),E(d,S,Gt,K,gt,this.type)}V.isPointLightShadow!==!0&&this.type===Pi&&_(V,S),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(P,w,U)};function _(A,d){let S=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Re(s.x,s.y,{format:Xn,type:ze}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(d,null,S,u,M,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(d,null,S,g,M,null)}function C(A,d,S,P){let w=null,U=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)w=U;else if(w=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let O=w.uuid,I=d.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[I];H===void 0&&(H=w.clone(),B[I]=H,d.addEventListener("dispose",D)),w=H}if(w.visible=d.visible,w.wireframe=d.wireframe,P===Pi?w.side=d.shadowSide!==null?d.shadowSide:d.side:w.side=d.shadowSide!==null?d.shadowSide:m[d.side],w.alphaMap=d.alphaMap,w.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,w.map=d.map,w.clipShadows=d.clipShadows,w.clippingPlanes=d.clippingPlanes,w.clipIntersection=d.clipIntersection,w.displacementMap=d.displacementMap,w.displacementScale=d.displacementScale,w.displacementBias=d.displacementBias,w.wireframeLinewidth=d.wireframeLinewidth,w.linewidth=d.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=S}return w}function E(A,d,S,P,w,U){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===Pi)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let B=t.update(A),H=A.material;if(Array.isArray(H)){let K=B.groups;for(let V=0,J=K.length;V<J;V++){let W=K[V],j=H[W.materialIndex];if(j&&j.visible){let gt=C(A,j,P,U);A.onBeforeShadow(i,A,d,S,B,gt,W),i.renderBufferDirect(S,null,B,gt,A,W),A.onAfterShadow(i,A,d,S,B,gt,W)}}}else if(H.visible){let K=C(A,H,P,U);A.onBeforeShadow(i,A,d,S,B,K,null),i.renderBufferDirect(S,null,B,K,A,null),A.onAfterShadow(i,A,d,S,B,K,null)}}let I=A.children;for(let B=0,H=I.length;B<H;B++)E(I[B],d,S,P,w,U)}function D(A){A.target.removeEventListener("dispose",D);for(let S in c){let P=c[S],w=A.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function wm(i,t){function e(){let T=!1,Z=new Jt,tt=null,nt=new Jt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!T&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){T=ct},setClear:function(ct,ht,wt,et,Nt){Nt===!0&&(ct*=et,ht*=et,wt*=et),Z.set(ct,ht,wt,et),nt.equals(Z)===!1&&(i.clearColor(ct,ht,wt,et),nt.copy(Z))},reset:function(){T=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let T=!1,Z=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(Z!==ht){let wt=t.get("EXT_clip_control");ht?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),Z=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return Z},setTest:function(ht){ht?pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!T&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(Z&&(ht=xc[ht]),nt!==ht){switch(ht){case rr:i.depthFunc(i.NEVER);break;case ar:i.depthFunc(i.ALWAYS);break;case or:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case lr:i.depthFunc(i.EQUAL);break;case cr:i.depthFunc(i.GEQUAL);break;case hr:i.depthFunc(i.GREATER);break;case ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){T=ht},setClear:function(ht){ct!==ht&&(ct=ht,Z&&(ht=1-ht),i.clearDepth(ht))},reset:function(){T=!1,tt=null,nt=null,ct=null,Z=!1}}}function s(){let T=!1,Z=null,tt=null,nt=null,ct=null,ht=null,wt=null,et=null,Nt=null;return{setTest:function(bt){T||(bt?pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(bt){Z!==bt&&!T&&(i.stencilMask(bt),Z=bt)},setFunc:function(bt,ut,Ft){(tt!==bt||nt!==ut||ct!==Ft)&&(i.stencilFunc(bt,ut,Ft),tt=bt,nt=ut,ct=Ft)},setOp:function(bt,ut,Ft){(ht!==bt||wt!==ut||et!==Ft)&&(i.stencilOp(bt,ut,Ft),ht=bt,wt=ut,et=Ft)},setLocked:function(bt){T=bt},setClear:function(bt){Nt!==bt&&(i.clearStencil(bt),Nt=bt)},reset:function(){T=!1,Z=null,tt=null,nt=null,ct=null,ht=null,wt=null,et=null,Nt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},g=new WeakMap,x=[],M=null,p=!1,f=null,_=null,C=null,E=null,D=null,A=null,d=null,S=new Zt(0,0,0),P=0,w=!1,U=null,O=null,I=null,B=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=J>=2);let j=null,gt={},xt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Y=new Jt().fromArray(xt),ft=new Jt().fromArray(Gt);function yt(T,Z,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(T,ht),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<tt;wt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(Z+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Et={};Et[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(bi),ie(!1),tn(lo),pt(i.CULL_FACE),oe(ai);function pt(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function Ut(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function ce(T,Z){return T===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[T]===Z?!1:(i.bindFramebuffer(T,Z),u[T]=Z,!0)}function Dt(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),u[T]||null}function Kt(T,Z){let tt=x,nt=!1;if(T){tt=g.get(Z),tt===void 0&&(tt=[],g.set(Z,tt));let ct=T.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,wt=ct.length;ht<wt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ne(T){return M!==T?(i.useProgram(T),M=T,!0):!1}let kt={[Rn]:i.FUNC_ADD,[kl]:i.FUNC_SUBTRACT,[Vl]:i.FUNC_REVERSE_SUBTRACT};kt[Hl]=i.MIN,kt[Wl]=i.MAX;let ve={[Fr]:i.ZERO,[Or]:i.ONE,[Zl]:i.SRC_COLOR,[fs]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[Kl]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[ql]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[Ql]:i.ONE_MINUS_DST_COLOR,[Yl]:i.ONE_MINUS_DST_ALPHA,[jl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[tc]:i.CONSTANT_ALPHA,[ec]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(T,Z,tt,nt,ct,ht,wt,et,Nt,bt){if(T===ai){p===!0&&(Ut(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),T!==Nr){if(T!==f||bt!==w){if((_!==Rn||D!==Rn)&&(i.blendEquation(i.FUNC_ADD),_=Rn,D=Rn),bt)switch(T){case Zn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFunc(i.ONE,i.ONE);break;case co:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ho:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",T);break}else switch(T){case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case co:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ho:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",T);break}C=null,E=null,A=null,d=null,S.set(0,0,0),P=0,f=T,w=bt}return}ct=ct||Z,ht=ht||tt,wt=wt||nt,(Z!==_||ct!==D)&&(i.blendEquationSeparate(kt[Z],kt[ct]),_=Z,D=ct),(tt!==C||nt!==E||ht!==A||wt!==d)&&(i.blendFuncSeparate(ve[tt],ve[nt],ve[ht],ve[wt]),C=tt,E=nt,A=ht,d=wt),(et.equals(S)===!1||Nt!==P)&&(i.blendColor(et.r,et.g,et.b,Nt),S.copy(et),P=Nt),f=T,w=!1}function ke(T,Z){T.side===Je?Ut(i.CULL_FACE):pt(i.CULL_FACE);let tt=T.side===Ae;Z&&(tt=!tt),ie(tt),T.blending===Zn&&T.transparent===!1?oe(ai):oe(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let nt=T.stencilWrite;o.setTest(nt),nt&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Pe(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(T){U!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),U=T)}function tn(T){T!==Bl?(pt(i.CULL_FACE),T!==O&&(T===lo?i.cullFace(i.BACK):T===zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),O=T}function ye(T){T!==I&&(V&&i.lineWidth(T),I=T)}function Pe(T,Z,tt){T?(pt(i.POLYGON_OFFSET_FILL),(B!==Z||H!==tt)&&(B=Z,H=tt,a.getReversed()&&(Z=-Z,tt=-tt),i.polygonOffset(Z,tt))):Ut(i.POLYGON_OFFSET_FILL)}function Ve(T){T?pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function He(T){T===void 0&&(T=i.TEXTURE0+K-1),j!==T&&(i.activeTexture(T),j=T)}function L(T,Z,tt){tt===void 0&&(j===null?tt=i.TEXTURE0+K-1:tt=j);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==T||nt.texture!==Z)&&(j!==tt&&(i.activeTexture(tt),j=tt),i.bindTexture(T,Z||Et[T]),nt.type=T,nt.texture=Z)}function We(){let T=gt[j];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(T){Ct("WebGLState:",T)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(T){Ct("WebGLState:",T)}}function rt(){try{i.texSubImage2D(...arguments)}catch(T){Ct("WebGLState:",T)}}function de(){try{i.texSubImage3D(...arguments)}catch(T){Ct("WebGLState:",T)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Ct("WebGLState:",T)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Ct("WebGLState:",T)}}function b(){try{i.texStorage2D(...arguments)}catch(T){Ct("WebGLState:",T)}}function v(){try{i.texStorage3D(...arguments)}catch(T){Ct("WebGLState:",T)}}function N(){try{i.texImage2D(...arguments)}catch(T){Ct("WebGLState:",T)}}function $(){try{i.texImage3D(...arguments)}catch(T){Ct("WebGLState:",T)}}function Q(T){return m[T]!==void 0?m[T]:i.getParameter(T)}function it(T,Z){m[T]!==Z&&(i.pixelStorei(T,Z),m[T]=Z)}function at(T){Y.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),Y.copy(T))}function q(T){ft.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),ft.copy(T))}function X(T,Z){let tt=c.get(Z);tt===void 0&&(tt=new WeakMap,c.set(Z,tt));let nt=tt.get(T);nt===void 0&&(nt=i.getUniformBlockIndex(Z,T.name),i.uniformBlockBinding(Z,nt,nt),tt.set(T,nt))}function st(T,Z,tt){let ct=c.get(Z).get(T);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},j=null,gt={},u={},l={},g=new WeakMap,x=[],M=null,p=!1,f=null,_=null,C=null,E=null,D=null,A=null,d=null,S=new Zt(0,0,0),P=0,w=!1,U=null,O=null,I=null,B=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ut,bindFramebuffer:ce,getBoundFramebuffer:Dt,drawBuffers:Kt,useProgram:ne,setBlending:oe,setMaterial:ke,setFlipSided:ie,setCullFace:tn,setLineWidth:ye,setPolygonOffset:Pe,setScissorTest:Ve,activeTexture:He,bindTexture:L,unbindTexture:We,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:N,texImage3D:$,pixelStorei:it,getParameter:Q,updateUBOMapping:X,uniformBlockBinding:st,texStorage2D:b,texStorage3D:v,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Pt,scissor:at,viewport:q,reset:vt}}function Cm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,m=new Set,u,g=new WeakMap,x=new Set,M=new FinalizationRegistry(b=>x.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,v){return p?new OffscreenCanvas(b,v):qi("canvas")}function _(b,v,N){let $=1,Q=Pt(b);if((Q.width>N||Q.height>N)&&($=N/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let it=Math.floor($*Q.width),at=Math.floor($*Q.height);u===void 0&&(u=f(it,at));let q=v?f(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(b,0,0,it,at),It("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+it+"x"+at+")."),q}else return"data"in b&&It("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function C(b){return b.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function E(b){i.generateMipmap(b)}function D(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,v,N,$,Q,it=!1){if(b!==null){if(i[b]!==void 0)return i[b];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let at;$&&(at=t.get("EXT_texture_norm16"),at||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=v;if(v===i.RED&&(N===i.FLOAT&&(q=i.R32F),N===i.HALF_FLOAT&&(q=i.R16F),N===i.UNSIGNED_BYTE&&(q=i.R8),N===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),N===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.R8UI),N===i.UNSIGNED_SHORT&&(q=i.R16UI),N===i.UNSIGNED_INT&&(q=i.R32UI),N===i.BYTE&&(q=i.R8I),N===i.SHORT&&(q=i.R16I),N===i.INT&&(q=i.R32I)),v===i.RG&&(N===i.FLOAT&&(q=i.RG32F),N===i.HALF_FLOAT&&(q=i.RG16F),N===i.UNSIGNED_BYTE&&(q=i.RG8),N===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),N===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RG8UI),N===i.UNSIGNED_SHORT&&(q=i.RG16UI),N===i.UNSIGNED_INT&&(q=i.RG32UI),N===i.BYTE&&(q=i.RG8I),N===i.SHORT&&(q=i.RG16I),N===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGB8UI),N===i.UNSIGNED_SHORT&&(q=i.RGB16UI),N===i.UNSIGNED_INT&&(q=i.RGB32UI),N===i.BYTE&&(q=i.RGB8I),N===i.SHORT&&(q=i.RGB16I),N===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),N===i.UNSIGNED_INT&&(q=i.RGBA32UI),N===i.BYTE&&(q=i.RGBA8I),N===i.SHORT&&(q=i.RGBA16I),N===i.INT&&(q=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),N===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),v===i.RGBA){let X=it?Wi:Ht.getTransfer(Q);N===i.FLOAT&&(q=i.RGBA32F),N===i.HALF_FLOAT&&(q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(q=X===Yt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),N===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(b,v){let N;return b?v===null||v===hn||v===oi?N=i.DEPTH24_STENCIL8:v===$e?N=i.DEPTH32F_STENCIL8:v===Ui&&(N=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hn||v===oi?N=i.DEPTH_COMPONENT24:v===$e?N=i.DEPTH_COMPONENT32F:v===Ui&&(N=i.DEPTH_COMPONENT16),N}function S(b,v){return C(b)===!0||b.isFramebufferTexture&&b.minFilter!==ae&&b.minFilter!==Se?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function P(b){let v=new WeakRef(b);n.get(b).__ref=v,x.add(v),M.register(b,v,v)}function w(b){let v=n.get(b).__ref;v!==void 0&&(x.delete(v),M.unregister(v))}function U(b){I(b.target)}function O(b){B(b.target)}function I(b){b.removeEventListener("dispose",U),w(b),K(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&m.delete(b)}function B(b){b.removeEventListener("dispose",O),w(b),J(b)}function H(){for(let b of x){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):I(v))}x.clear(),m.clear()}function K(b){let v=n.get(b);if(v.__webglInit===void 0)return;let N=b.source,$=g.get(N);if($){let Q=$[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(b),Object.keys($).length===0&&g.delete(N)}n.remove(b)}function V(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let N=b.source,$=g.get(N);delete $[v.__cacheKey],a.memory.textures--}function J(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=b.depthTexture;if(N&&N.renderTarget===b&&I(N),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let it=0;it<v.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(v.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let $=b.textures;for(let Q=0,it=$.length;Q<it;Q++){let at=n.get($[Q]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove($[Q])}n.remove(b)}let W=0;function j(){W=0}function gt(){return W}function xt(b){W=b}function Gt(){let b=W;return b>=s.maxTextures&&It("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,b}function Y(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function ft(b,v){let N=n.get(b);if(b.isVideoTexture&&de(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let $=b.image;if($===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(N,b,v);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function yt(b,v){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){oe(N,b,v);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function Et(b,v){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){oe(N,b,v);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function pt(b,v){let N=n.get(b);if(b.version>0&&N.__version!==b.version){ke(N,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let Ut={[_i]:i.REPEAT,[qe]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},ce={[ae]:i.NEAREST,[Br]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Se]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},Dt={[lc]:i.NEVER,[Lo]:i.ALWAYS,[cc]:i.LESS,[Ro]:i.LEQUAL,[hc]:i.EQUAL,[Io]:i.GEQUAL,[uc]:i.GREATER,[dc]:i.NOTEQUAL};function Kt(b,v){let N=v.magFilter,$=v.minFilter;if(v.type===$e&&v.format!==gn&&v.format!==yn&&t.has("OES_texture_float_linear")===!1&&((N!==ae||$!==ae&&$!==Br)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=ae,$=$!==ae&&$!==Se&&v.mipmaps.length>0?Br:ae),i.texParameteri(b,i.TEXTURE_WRAP_S,Ut[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Ut[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Ut[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ce[N]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ce[$]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Dt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ae||v.minFilter!==Ao&&v.minFilter!==Ln||v.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ne(b,v){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",U),P(v));let $=v.source,Q=g.get($);Q===void 0&&(Q={},g.set($,Q));let it=Y(v);if(it!==b.__cacheKey){Q[it]===void 0&&(Q[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Q[it].usedTimes++;let at=Q[b.__cacheKey];at!==void 0&&(Q[b.__cacheKey].usedTimes--,at.usedTimes===0&&V(v)),b.__cacheKey=it,b.__webglTexture=Q[it].texture}return N}function kt(b,v,N){return Math.floor(Math.floor(b/N)/v)}function ve(b,v,N,$){let it=b.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,$,v.data);else{it.sort((vt,T)=>vt.start-T.start);let at=0;for(let vt=1;vt<it.length;vt++){let T=it[at],Z=it[vt],tt=T.start+T.count,nt=kt(Z.start,v.width,4),ct=kt(T.start,v.width,4);Z.start<=tt+1&&nt===ct&&kt(Z.start+Z.count-1,v.width,4)===nt?T.count=Math.max(T.count,Z.start+Z.count-T.start):(++at,it[at]=Z)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),X=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let vt=0,T=it.length;vt<T;vt++){let Z=it[vt],tt=Math.floor(Z.start/4),nt=Math.ceil(Z.count/4),ct=tt%v.width,ht=Math.floor(tt/v.width),wt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,wt,et,N,$,v.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(b,v,N){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let Q=ne(b,v),it=v.source;e.bindTexture($,b.__webglTexture,i.TEXTURE0+N);let at=n.get(it);if(it.version!==at.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let et=Ht.getPrimaries(Ht.workingColorSpace),Nt=v.colorSpace===un?null:Ht.getPrimaries(v.colorSpace),bt=v.colorSpace===un||et===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let X=_(v.image,!1,s.maxTextureSize);X=Tt(v,X);let st=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),T=A(v.internalFormat,st,vt,v.normalized,v.colorSpace,v.isVideoTexture);Kt($,v);let Z,tt=v.mipmaps,nt=v.isVideoTexture!==!0,ct=at.__version===void 0||Q===!0,ht=it.dataReady,wt=S(v,X);if(v.isDepthTexture)T=d(v.format===yn,v.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,T,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,T,X.width,X.height,0,st,vt,null));else if(v.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,wt,T,tt[0].width,tt[0].height);for(let et=0,Nt=tt.length;et<Nt;et++)Z=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Z.width,Z.height,st,vt,Z.data):e.texImage2D(i.TEXTURE_2D,et,T,Z.width,Z.height,0,st,vt,Z.data);v.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,wt,T,X.width,X.height),ht&&ve(v,X,st,vt)):e.texImage2D(i.TEXTURE_2D,0,T,X.width,X.height,0,st,vt,X.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,T,tt[0].width,tt[0].height,X.depth);for(let et=0,Nt=tt.length;et<Nt;et++)if(Z=tt[et],v.format!==Ge)if(st!==null)if(nt){if(ht)if(v.layerUpdates.size>0){let bt=Bo(Z.width,Z.height,v.format,v.type);for(let ut of v.layerUpdates){let Ft=Z.data.subarray(ut*bt/Z.data.BYTES_PER_ELEMENT,(ut+1)*bt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,Z.width,Z.height,1,st,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Z.width,Z.height,X.depth,st,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,T,Z.width,Z.height,X.depth,0,Z.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Z.width,Z.height,X.depth,st,vt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,T,Z.width,Z.height,X.depth,0,st,vt,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,wt,T,tt[0].width,tt[0].height);for(let et=0,Nt=tt.length;et<Nt;et++)Z=tt[et],v.format!==Ge?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Z.width,Z.height,st,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,et,T,Z.width,Z.height,0,Z.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Z.width,Z.height,st,vt,Z.data):e.texImage2D(i.TEXTURE_2D,et,T,Z.width,Z.height,0,st,vt,Z.data)}else if(v.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,T,X.width,X.height,X.depth),ht)if(v.layerUpdates.size>0){let et=Bo(X.width,X.height,v.format,v.type);for(let Nt of v.layerUpdates){let bt=X.data.subarray(Nt*et/X.data.BYTES_PER_ELEMENT,(Nt+1)*et/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Nt,X.width,X.height,1,st,vt,bt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,st,vt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,T,X.width,X.height,X.depth,0,st,vt,X.data);else if(v.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,wt,T,X.width,X.height,X.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,st,vt,X.data)):e.texImage3D(i.TEXTURE_3D,0,T,X.width,X.height,X.depth,0,st,vt,X.data);else if(v.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,wt,T,X.width,X.height);else{let et=X.width,Nt=X.height;for(let bt=0;bt<wt;bt++)e.texImage2D(i.TEXTURE_2D,bt,T,et,Nt,0,st,vt,null),et>>=1,Nt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==et){et.appendChild(X),m.add(v),et.onpaint=Ft=>{let he=Ft.changedElements;for(let en of m)he.includes(en.image)&&(en.needsUpdate=!0)},et.requestPaint();return}let Nt;try{Nt=et.getElementImageDefaultSize(X)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;et.requestPaint();return}let bt=Math.ceil(Nt.width),ut=Math.ceil(Nt.height);if(bt===0||ut===0)return;(ct||b.__width!==bt||b.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=bt,b.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Pt(tt[0]);e.texStorage2D(i.TEXTURE_2D,wt,T,et.width,et.height)}for(let et=0,Nt=tt.length;et<Nt;et++)Z=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,vt,Z):e.texImage2D(i.TEXTURE_2D,et,T,st,vt,Z);v.generateMipmaps=!1}else if(nt){if(ct){let et=Pt(X);e.texStorage2D(i.TEXTURE_2D,wt,T,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,vt,X)}else e.texImage2D(i.TEXTURE_2D,0,T,st,vt,X);C(v)&&v.mipmapsAutoUpdate===!0&&E($),at.__version=it.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ke(b,v,N){if(v.image.length!==6)return;let $=ne(b,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);let it=n.get(Q);if(Q.version!==it.__version||$===!0){e.activeTexture(i.TEXTURE0+N);let at=Ht.getPrimaries(Ht.workingColorSpace),q=v.colorSpace===un?null:Ht.getPrimaries(v.colorSpace),X=v.colorSpace===un||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let st=v.isCompressedTexture||v.image[0].isCompressedTexture,vt=v.image[0]&&v.image[0].isDataTexture,T=[];for(let ut=0;ut<6;ut++)!st&&!vt?T[ut]=_(v.image[ut],!0,s.maxCubemapSize):T[ut]=vt?v.image[ut].image:v.image[ut],T[ut]=Tt(v,T[ut]);let Z=T[0],tt=r.convert(v.format,v.colorSpace),nt=r.convert(v.type),ct=A(v.internalFormat,tt,nt,v.normalized,v.colorSpace),ht=v.isVideoTexture!==!0,wt=it.__version===void 0||$===!0,et=Q.dataReady,Nt=S(v,Z);Kt(i.TEXTURE_CUBE_MAP,v);let bt;if(v.isDepthTexture){if(ct=d(v.format===yn,v.type),wt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,Z.width,Z.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,Z.width,Z.height,0,tt,nt,null)}else if(st){ht&&wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ct,Z.width,Z.height);for(let ut=0;ut<6;ut++){bt=T[ut].mipmaps;for(let Ft=0;Ft<bt.length;Ft++){let he=bt[Ft];v.format!==Ge?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,he.width,he.height,0,he.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(bt=v.mipmaps,ht&&wt){bt.length>0&&Nt++;let ut=Pt(T[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(vt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,T[ut].width,T[ut].height,tt,nt,T[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,T[ut].width,T[ut].height,0,tt,nt,T[ut].data);for(let Ft=0;Ft<bt.length;Ft++){let en=bt[Ft].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,en.width,en.height,tt,nt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,en.width,en.height,0,tt,nt,en.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,T[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,T[ut]);for(let Ft=0;Ft<bt.length;Ft++){let he=bt[Ft];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,tt,nt,he.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,tt,nt,he.image[ut])}}}C(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),it.__version=Q.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ie(b,v,N,$,Q,it){let at=r.convert(N.format,N.colorSpace),q=r.convert(N.type),X=A(N.internalFormat,at,q,N.normalized,N.colorSpace),st=n.get(v),vt=n.get(N);if(vt.__renderTarget=v,!st.__hasExternalTextures){let T=Math.max(1,v.width>>it),Z=Math.max(1,v.height>>it);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,it,X,T,Z,v.depth,0,at,q,null):e.texImage2D(Q,it,X,T,Z,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,vt.__webglTexture,0,re(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,vt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(b,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let $=v.depthTexture,Q=$&&$.isDepthTexture?$.type:null,it=d(v.stencilBuffer,Q),at=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(v),it,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(v),it,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,it,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,b)}else{let $=v.textures;for(let Q=0;Q<$.length;Q++){let it=$[Q],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),X=A(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(v),X,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(v),X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(b,v,N){let $=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let it=$?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||it.width!==v.width||it.height!==v.height)&&(it.width=v.width,it.height=v.height,v.depthTexture.needsUpdate=!0),$?pt(v.depthTexture,0):ft(v.depthTexture,0);let at=Q.__webglTexture,q=re(v),X=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,st=v.depthTexture.format===yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===gn)rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,X,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,X,at,0);else if(v.depthTexture.format===yn)rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,X,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,X,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(b){let v=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let $=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=$}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let $=0;$<6;$++)ye(v.__webglFramebuffer[$],b,$);else b.texture.mipmaps.length>0?ye(v.__webglFramebuffer[0],b,0):ye(v.__webglFramebuffer,b,0);else if(N){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),tn(v.__webglDepthbuffer[$],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),tn(v.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(b,v,N){let $=n.get(b);v!==void 0&&ie($.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Pe(b)}function He(b){let v=b.texture,N=n.get(b),$=n.get(v);b.addEventListener("dispose",O),P(b);let Q=b.textures,it=b.isWebGLCubeRenderTarget===!0,at=Q.length>1;if(at||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),it){N.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){N.__webglFramebuffer[q]=[];for(let X=0;X<v.mipmaps.length;X++)N.__webglFramebuffer[q][X]=i.createFramebuffer()}else N.__webglFramebuffer[q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)N.__webglFramebuffer[q]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,X=Q.length;q<X;q++){let st=n.get(Q[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&rt(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let X=Q[q];N.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[q]);let st=r.convert(X.format,X.colorSpace),vt=r.convert(X.type),T=A(X.internalFormat,st,vt,X.normalized,X.colorSpace,b.isXRRenderTarget===!0),Z=re(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,T,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,N.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(N.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let X=0;X<v.mipmaps.length;X++)ie(N.__webglFramebuffer[q][X],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,X);else ie(N.__webglFramebuffer[q],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);C(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,X=Q.length;q<X;q++){let st=Q[q],vt=n.get(st),T=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(T=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(T,vt.__webglTexture),Kt(T,st),ie(N.__webglFramebuffer,b,st,i.COLOR_ATTACHMENT0+q,T,0),C(st)&&E(T)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,$.__webglTexture),Kt(q,v),v.mipmaps.length>0)for(let X=0;X<v.mipmaps.length;X++)ie(N.__webglFramebuffer[X],b,v,i.COLOR_ATTACHMENT0,q,X);else ie(N.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,q,0);C(v)?E(q):v.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Pe(b)}function L(b){let v=b.textures;for(let N=0,$=v.length;N<$;N++){let Q=v[N];if(C(Q)&&Q.mipmapsAutoUpdate===!0){let it=D(b),at=n.get(Q).__webglTexture;e.bindTexture(it,at),E(it),e.unbindTexture()}}}let We=[];function se(b){if(b.samples>0){if(rt(b)===!1){let v=b.textures,N=b.width,$=b.height,Q=i.COLOR_BUFFER_BIT,it=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(b),q=v.length>1;if(q)for(let st=0;st<v.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<v.length;st++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=n.get(v[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,N,$,0,0,N,$,Q,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+st),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&We.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<v.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=n.get(v[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function re(b){return Math.min(s.maxSamples,b.samples)}function rt(b){let v=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function de(b){let v=a.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Tt(b,v){let N=b.colorSpace,$=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==ni&&N!==un&&(Ht.getTransfer(N)===Yt?($!==Ge||Q!==Ie)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",N)),v}function Pt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=j,this.getTextureUnits=gt,this.setTextureUnits=xt,this.setTexture2D=ft,this.setTexture2DArray=yt,this.setTexture3D=Et,this.setTextureCube=pt,this.rebindTextures=Ve,this.setupRenderTarget=He,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=rt,this.dispose=H}function Rm(i,t){function e(n,s=un){let r,a=Ht.getTransfer(s);if(n===Ie)return i.UNSIGNED_BYTE;if(n===Gr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Do)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bo)return i.BYTE;if(n===_o)return i.SHORT;if(n===Ui)return i.UNSIGNED_SHORT;if(n===zr)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===$e)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===To)return i.ALPHA;if(n===wo)return i.RGB;if(n===Ge)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===yn)return i.DEPTH_STENCIL;if(n===gs)return i.RED;if(n===Vr)return i.RED_INTEGER;if(n===Xn)return i.RG;if(n===Hr)return i.RG_INTEGER;if(n===Wr)return i.RGBA_INTEGER;if(n===xs||n===vs||n===ys||n===Ss)if(a===Yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zr||n===qr||n===Xr||n===Yr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===Qr||n===Jr||n===jr||n===$r||n===Ms||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kr||n===Qr)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jr)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jr)return r.COMPRESSED_R11_EAC;if(n===$r)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ms)return r.COMPRESSED_RG11_EAC;if(n===ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===aa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===la)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ca)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===ga||n===xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===va||n===ya||n===As||n===Sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===As)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Im=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lm=`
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

}`,$o=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:Im,fragmentShader:Lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends xn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,x=null,M=typeof XRWebGLBinding<"u",p=new $o,f={},_=e.getContextAttributes(),C=null,E=null,D=[],A=[],d=new zt,S=null,P=null,w=new Ce;w.viewport=new Jt;let U=new Ce;U.viewport=new Jt;let O=[w,U],I=new Pr,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=D[Y];return ft===void 0&&(ft=new Ti,D[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=D[Y];return ft===void 0&&(ft=new Ti,D[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=D[Y];return ft===void 0&&(ft=new Ti,D[Y]=ft),ft.getHandSpace()};function K(Y){let ft=A.indexOf(Y.inputSource);if(ft===-1)return;let yt=D[ft];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<D.length;Y++){let ft=A[Y];ft!==null&&(A[Y]=null,D[Y].disconnect(ft))}B=null,H=null,p.reset();for(let Y in f)delete f[Y];if(t.setRenderTarget(C),g=null,u=null,m=null,s=null,E=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(d.width,d.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Et=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?yn:gn,Et=_.stencil?oi:hn);let Ut={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Re(u.textureWidth,u.textureHeight,{format:Ge,type:Ie,depthTexture:new Cn(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Re(g.framebufferWidth,g.framebufferHeight,{format:Ge,type:Ie,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(Y){for(let ft=0;ft<Y.removed.length;ft++){let yt=Y.removed[ft],Et=A.indexOf(yt);Et>=0&&(A[Et]=null,D[Et].disconnect(yt))}for(let ft=0;ft<Y.added.length;ft++){let yt=Y.added[ft],Et=A.indexOf(yt);if(Et===-1){for(let Ut=0;Ut<D.length;Ut++)if(Ut>=A.length){A.push(yt),Et=Ut;break}else if(A[Ut]===null){A[Ut]=yt,Et=Ut;break}if(Et===-1)break}let pt=D[Et];pt&&pt.connect(yt)}}function W(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ft=Y.near,yt=Y.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),I.near=U.near=w.near=ft,I.far=U.far=w.far=yt,(B!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,H=I.far),I.layers.mask=Y.layers.mask|6,w.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let Et=Y.parent,pt=I.cameras;W(I,Et);for(let Ut=0;Ut<pt.length;Ut++)W(pt[Ut],Et);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,I,Et)};function j(Y,ft,yt){yt===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=pr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Y){return f[Y]};let gt=null;function xt(Y,ft){if(h=ft.getViewerPose(c||a),x=ft,h!==null){let yt=h.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let Et=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,Et=!0);for(let Dt=0;Dt<yt.length;Dt++){let Kt=yt[Dt],ne=null;if(g!==null)ne=g.getViewport(Kt);else{let ve=m.getViewSubImage(u,Kt);ne=ve.viewport,Dt===0&&(t.setRenderTargetTextures(E,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(E))}let kt=O[Dt];kt===void 0&&(kt=new Ce,kt.layers.enable(Dt),kt.viewport=new Jt,O[Dt]=kt),kt.matrix.fromArray(Kt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Kt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ne.x,ne.y,ne.width,ne.height),Dt===0&&(I.matrix.copy(kt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Et===!0&&I.cameras.push(kt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Dt=m.getDepthInformation(yt[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,s.renderState)}if(pt&&pt.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let Dt=0;Dt<yt.length;Dt++){let Kt=yt[Dt].camera;if(Kt){let ne=f[Kt];ne||(ne=new rs,f[Kt]=ne);let kt=m.getCameraImage(Kt);ne.sourceTexture=kt}}}}for(let yt=0;yt<D.length;yt++){let Et=A[yt],pt=D[yt];Et!==null&&pt!==void 0&&pt.update(Et,ft,c||a)}gt&&gt(Y,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),x=null}let Gt=new Hc;Gt.setAnimationLoop(xt),this.setAnimationLoop=function(Y){gt=Y},this.dispose=function(){}}},Pm=new ee,$c=new Lt;$c.set(-1,0,0,0,1,0,0,0,1);function Um(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,No(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,C,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),m(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,_,C):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ae&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ae&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=t.get(f),C=_.envMap,E=_.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($c),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=C*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,_){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ae&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let _=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nm(i,t,e,n){let s={},r={};function a(_,C){let E=C.program;n.uniformBlockBinding(_,E,s[_.id])}function o(_,C){let E=s[_.id];E===void 0&&(x(_),E=l(_),s[_.id]=E,_.addEventListener("dispose",p));let D=C.program;n.updateUBOMapping(_,D);let A=t.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let C=i.createBuffer(),E=_.__size,D=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,D),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(_){let C=s[_.id],E=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let A=0,d=E.length;A<d;A++){let S=E[A];if(Array.isArray(S))for(let P=0,w=S.length;P<w;P++)h(S[P],A,P,D);else h(S,A,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,C,E,D){if(u(_,C,E,D)===!0){let A=_.__offset,d=_.value;if(Array.isArray(d)){let S=0;for(let P=0;P<d.length;P++){let w=d[P],U=M(w,!0);m(w,_.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function m(_,C,E){typeof _=="number"||typeof _=="boolean"?C[E]=_:_.isMatrix3?(C[E]=_.elements[0],C[E+1]=_.elements[1],C[E+2]=_.elements[2],C[E+3]=0,C[E+4]=_.elements[3],C[E+5]=_.elements[4],C[E+6]=_.elements[5],C[E+7]=0,C[E+8]=_.elements[6],C[E+9]=_.elements[7],C[E+10]=_.elements[8],C[E+11]=0):ArrayBuffer.isView(_)?C.set(_.subarray(0,C.length-E),E):_.toArray(C,E)}function u(_,C,E,D){let A=_.value,d=C+"_"+E;if(Array.isArray(A)){D[d]===void 0&&(D[d]=[]);let S=D[d],P=!1;for(let w=0;w<A.length;w++)g(A[w],S,w)===!0&&(P=!0);return P}return g(A,D,d)}function g(_,C,E){if(C[E]===void 0)return typeof _=="number"||typeof _=="boolean"?C[E]=_:ArrayBuffer.isView(_)?C[E]=_.slice():C[E]=_.clone(),!0;{let D=C[E];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return C[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(D.equals(_)===!1)return D.copy(_),!0}}return!1}function x(_){let C=_.uniforms,E=0,D=16;for(let d=0,S=C.length;d<S;d++){let P=Array.isArray(C[d])?C[d]:[C[d]];for(let w=0,U=P.length;w<U;w++){let O=P[w],I=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(C[d])||Array.isArray(O.value),H=E;for(let V=0,J=I.length;V<J;V++){let W=I[V],j=M(W,B),gt=E%D,xt=gt%j.boundary,Gt=gt+xt;E+=xt,Gt!==0&&D-Gt<j.storage&&(E+=D-Gt),V===0&&(H=E),E+=j.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((E-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let A=E%D;return A>0&&(E+=D-A),_.__size=E,_.__cache={},this}function M(_,C){let E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=16,E.storage=48):_.isMatrix4?(E.boundary=16,E.storage=64):_.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):It("WebGLRenderer: Unsupported uniform value type.",_),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(_){let C=_.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var Fm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function Om(){return Sn===null&&(Sn=new wi(Fm,16,16,Xn,ze),Sn.name="DFG_LUT",Sn.minFilter=Se,Sn.magFilter=Se,Sn.wrapS=qe,Sn.wrapT=qe,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Ta=class{constructor(t={}){let{canvas:e=pc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ie}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=g,p=new Set([Wr,Hr,Vr]),f=new Set([Ie,hn,Ui,oi,Gr,kr]),_=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,d=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=je,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,U=!1,O=null,I=null,B=null,H=null;this._outputColorSpace=Fe;let K=0,V=0,J=null,W=-1,j=null,gt=new Jt,xt=new Jt,Gt=null,Y=new Zt(0),ft=0,yt=e.width,Et=e.height,pt=1,Ut=null,ce=null,Dt=new Jt(0,0,yt,Et),Kt=new Jt(0,0,yt,Et),ne=!1,kt=new si,ve=new yr,oe=!1,ke=!1,ie=new ee,tn=new G,ye=new Jt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function He(){return J===null?pt:1}let L=n;function We(y,R){return e.getContext(y,R)}let se,re,rt,de,Tt,Pt,b,v,N,$,Q,it,at,q,X,st,vt,T,Z,tt,nt,ct,ht;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){let R="webgl2";if(L=We(R,y),L===null)throw We(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}wt()}catch(y){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ct("WebGLRenderer: "+y.message),y}function wt(){se=new Yf(L),se.init(),nt=new Rm(L,se),re=new Of(L,se,t,nt),rt=new wm(L,se),re.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),I=L.createFramebuffer(),B=L.createFramebuffer(),H=L.createFramebuffer(),de=new Jf(L),Tt=new pm,Pt=new Cm(L,se,rt,Tt,re,nt,de),b=new Xf(w),v=new Kh(L),ct=new Nf(L,v),N=new Kf(L,v,de,ct),$=new $f(L,N,v,ct,de),T=new jf(L,re,Pt),X=new Bf(Tt),Q=new fm(w,b,se,re,ct,X),it=new Um(w,Tt),at=new gm,q=new Am(se),vt=new Uf(w,b,rt,$,x,l),st=new Tm(w,$,re),ht=new Nm(L,de,re,rt),Z=new Ff(L,se,de),tt=new Qf(L,se,de),de.programs=Q.programs,w.capabilities=re,w.extensions=se,w.properties=Tt,w.renderLists=at,w.shadowMap=st,w.state=rt,w.info=de}M!==Ie&&(P=new ep(M,e.width,e.height,o,s,r));let et=new tl(w,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=se.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=se.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(y){y===void 0||y===pt||(pt=y,this.setSize(yt,Et,!1))},this.getSize=function(y){return y.set(yt,Et)},this.setSize=function(y,R,k=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=y,Et=R,e.width=Math.floor(y*pt),e.height=Math.floor(R*pt),k===!0&&(e.style.width=y+"px",e.style.height=R+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,R)},this.getDrawingBufferSize=function(y){return y.set(yt*pt,Et*pt).floor()},this.setDrawingBufferSize=function(y,R,k){yt=y,Et=R,pt=k,e.width=Math.floor(y*k),e.height=Math.floor(R*k),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,R)},this.setEffects=function(y){if(M===Ie){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let R=0;R<y.length;R++)if(y[R].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(gt)},this.getViewport=function(y){return y.copy(Dt)},this.setViewport=function(y,R,k,F){y.isVector4?Dt.set(y.x,y.y,y.z,y.w):Dt.set(y,R,k,F),rt.viewport(gt.copy(Dt).multiplyScalar(He()).round())},this.getScissor=function(y){return y.copy(Kt)},this.setScissor=function(y,R,k,F){y.isVector4?Kt.set(y.x,y.y,y.z,y.w):Kt.set(y,R,k,F),rt.scissor(xt.copy(Kt).multiplyScalar(He()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){rt.setScissorTest(ne=y)},this.setOpaqueSort=function(y){Ut=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(y=!0,R=!0,k=!0){let F=0;if(y){let z=!1;if(J!==null){let ot=J.texture.format;z=p.has(ot)}if(z){let ot=J.texture.type,St=f.has(ot),lt=vt.getClearColor(),mt=vt.getClearAlpha(),_t=lt.r,Rt=lt.g,Vt=lt.b;St?(_[0]=_t,_[1]=Rt,_[2]=Vt,_[3]=mt,L.clearBufferuiv(L.COLOR,0,_)):(C[0]=_t,C[1]=Rt,C[2]=Vt,C[3]=mt,L.clearBufferiv(L.COLOR,0,C))}else F|=L.COLOR_BUFFER_BIT}R&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),P!==null&&P.dispose(),vt.dispose(),at.dispose(),q.dispose(),Pt.dispose(),Tt.dispose(),b.dispose(),$.dispose(),N.dispose(),ct.dispose(),ht.dispose(),Q.dispose(),et.dispose(),et.removeEventListener("sessionstart",nl),et.removeEventListener("sessionend",il),Yn.stop()};function Nt(y){y.preventDefault(),Po("WebGLRenderer: Context Lost."),U=!0}function bt(){Po("WebGLRenderer: Context Restored."),U=!1;let y=de.autoReset,R=st.enabled,k=st.autoUpdate,F=st.needsUpdate,z=st.type;wt(),de.autoReset=y,st.enabled=R,st.autoUpdate=k,st.needsUpdate=F,st.type=z}function ut(y){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ft(y){let R=y.target;R.removeEventListener("dispose",Ft),he(R)}function he(y){en(y),Tt.remove(y)}function en(y){let R=Tt.get(y).programs;R!==void 0&&(R.forEach(function(k){Q.releaseProgram(k)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,R,k,F,z,ot){R===null&&(R=Pe);let St=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=ah(y,R,k,F,z);rt.setMaterial(F,St);let mt=k.index,_t=1;if(F.wireframe===!0){if(mt=N.getWireframeAttribute(k),mt===void 0)return;_t=2}let Rt=k.drawRange,Vt=k.attributes.position,At=Rt.start*_t,Bt=(Rt.start+Rt.count)*_t;ot!==null&&(At=Math.max(At,ot.start*_t),Bt=Math.min(Bt,(ot.start+ot.count)*_t)),mt!==null?(At=Math.max(At,0),Bt=Math.min(Bt,mt.count)):Vt!=null&&(At=Math.max(At,0),Bt=Math.min(Bt,Vt.count));let le=Bt-At;if(le<0||le===1/0)return;ct.setup(z,F,lt,k,mt);let jt,Qt=Z;if(mt!==null&&(jt=v.get(mt),Qt=tt,Qt.setIndex(jt)),z.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*He()),Qt.setMode(L.LINES)):Qt.setMode(L.TRIANGLES);else if(z.isLine){let be=F.linewidth;be===void 0&&(be=1),rt.setLineWidth(be*He()),z.isLineSegments?Qt.setMode(L.LINES):z.isLineLoop?Qt.setMode(L.LINE_LOOP):Qt.setMode(L.LINE_STRIP)}else z.isPoints?Qt.setMode(L.POINTS):z.isSprite&&Qt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let be=z._multiDrawStarts,Mt=z._multiDrawCounts,we=z._multiDrawCount,Xt=mt?v.get(mt).bytesPerElement:1,Kn=Tt.get(F).currentProgram.getUniforms();for(let _e=0;_e<we;_e++)Kn.setValue(L,"_gl_DrawID",_e),Qt.render(be[_e]/Xt,Mt[_e])}else if(z.isInstancedMesh)Qt.renderInstances(At,le,z.count);else if(k.isInstancedBufferGeometry){let be=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Mt=Math.min(k.instanceCount,be);Qt.renderInstances(At,le,Mt)}else Qt.render(At,le)};function el(y,R,k,F){O!==null&&y.isNodeMaterial&&O.setObject(F,y),oe===!0&&X.setState(y,k,!1),y.transparent===!0&&y.side===Je&&y.forceSinglePass===!1?(y.side=Ae,y.needsUpdate=!0,Bi(y,R,F),y.side=Wn,y.needsUpdate=!0,Bi(y,R,F),y.side=Je):Bi(y,R,F)}this.compile=function(y,R,k=null){k===null&&(k=y),O!==null&&O.renderStart(y,R,k),A=q.get(k),A.init(R),S.push(A),k.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),y!==k&&y.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),ke=this.localClippingEnabled,oe=X.init(this.clippingPlanes,ke),oe===!0&&X.setGlobalState(this.clippingPlanes,R),O!==null&&st.render(A.state.shadowsArray,k,R);let F=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let St=0;St<ot.length;St++){let lt=ot[St];el(lt,k,R,z),F.add(lt)}else el(ot,k,R,z),F.add(ot)}),A=S.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(y,R,k=null){let F=this.compile(y,R,k);return new Promise(z=>{function ot(){if(F.forEach(function(St){let mt=Tt.get(St).currentProgram;(mt===void 0||mt.isReady())&&F.delete(St)}),F.size===0){z(y);return}setTimeout(ot,10)}se.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ra=null;function sh(y){Ra&&Ra(y)}function nl(){Yn.stop()}function il(){Yn.start()}let Yn=new Hc;Yn.setAnimationLoop(sh),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(y){Ra=y,et.setAnimationLoop(y),y===null?Yn.stop():Yn.start()},et.addEventListener("sessionstart",nl),et.addEventListener("sessionend",il),this.render=function(y,R){if(R!==void 0&&R.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(y,R);let k=et.enabled===!0&&et.isPresenting===!0,F=P!==null&&(J===null||k)&&P.begin(w,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(R),R=et.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,R,J),A=q.get(y,S.length),A.init(R),A.state.textureUnits=Pt.getTextureUnits(),S.push(A),ie.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?ve.setFromArrayCamera(R):kt.setFromProjectionMatrix(ie,Xe,R.reversedDepth),ke=this.localClippingEnabled,oe=X.init(this.clippingPlanes,ke),D=at.get(y,d.length),D.init(),d.push(D),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let St=w.xr.getDepthSensingMesh();St!==null&&Ia(St,R,-1/0,w.sortObjects)}Ia(y,R,0,w.sortObjects),D.finish(),O!==null&&O.updateLights(A.state.lightsArray),w.sortObjects===!0&&D.sort(Ut,ce),Ve=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ve&&vt.addToRenderList(D,y),this.info.autoReset===!0&&this.info.reset(),oe===!0&&X.beginShadows();let z=A.state.shadowsArray;if(st.render(z,y,R),oe===!0&&X.endShadows(),(F&&P.hasRenderPass())===!1){let St=D.opaque,lt=D.transmissive;if(A.setupLights(),R.isArrayCamera){let mt=R.cameras;if(lt.length>0)for(let _t=0,Rt=mt.length;_t<Rt;_t++){let Vt=mt[_t];rl(St,lt,y,Vt)}Ve&&vt.render(y);for(let _t=0,Rt=mt.length;_t<Rt;_t++){let Vt=mt[_t];sl(D,y,Vt,Vt.viewport)}}else lt.length>0&&rl(St,lt,y,R),Ve&&vt.render(y),sl(D,y,R)}J!==null&&V===0&&(Pt.updateMultisampleRenderTarget(J),Pt.updateRenderTargetMipmap(J)),F&&P.end(w),y.isScene===!0&&y.onAfterRender(w,y,R),ct.resetDefaultState(),W=-1,j=null,S.pop(),S.length>0?(A=S[S.length-1],Pt.setTextureUnits(A.state.textureUnits),oe===!0&&X.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,d.pop(),d.length>0?D=d[d.length-1]:D=null,O!==null&&O.renderEnd()};function Ia(y,R,k,F){if(y.visible===!1)return;if(y.layers.test(R.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(R);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let St=R.isArrayCamera?ve:kt;if(!y.frustumCulled||y.intersectsFrustum(St)){F&&ye.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ie);let lt=$.update(y),mt=y.material;mt.visible&&D.push(y,lt,mt,k,ye.z,null,R)}}else if(y.isMesh||y.isLine||y.isPoints){let St=R.isArrayCamera?ve:kt;if(!y.frustumCulled||y.intersectsFrustum(St)){let lt=$.update(y),mt=y.material;if(F&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ye.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ye.copy(lt.boundingSphere.center)),ye.applyMatrix4(y.matrixWorld).applyMatrix4(ie)),Array.isArray(mt)){let _t=lt.groups;for(let Rt=0,Vt=_t.length;Rt<Vt;Rt++){let At=_t[Rt],Bt=mt[At.materialIndex];Bt&&Bt.visible&&D.push(y,lt,Bt,k,ye.z,At,R)}}else mt.visible&&D.push(y,lt,mt,k,ye.z,null,R)}}}let ot=y.children;for(let St=0,lt=ot.length;St<lt;St++)Ia(ot[St],R,k,F)}function sl(y,R,k,F){let{opaque:z,transmissive:ot,transparent:St}=y;A.setupLightsView(k),oe===!0&&X.setGlobalState(w.clippingPlanes,k),F&&rt.viewport(gt.copy(F)),z.length>0&&ws(z,R,k),ot.length>0&&ws(ot,R,k),St.length>0&&ws(St,R,k),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function rl(y,R,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let At=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new Re(1,1,{generateMipmaps:!0,type:At?ze:Ie,minFilter:Ln,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let ot=A.state.transmissionRenderTarget[F.id],St=F.viewport||gt;ot.setSize(St.z*w.transmissionResolutionScale,St.w*w.transmissionResolutionScale);let lt=w.getRenderTarget(),mt=w.getActiveCubeFace(),_t=w.getActiveMipmapLevel();w.setRenderTarget(ot),w.getClearColor(Y),ft=w.getClearAlpha(),ft<1&&w.setClearColor(16777215,.5),w.clear(),Ve&&vt.render(k);let Rt=w.toneMapping;w.toneMapping=je;let Vt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),oe===!0&&X.setGlobalState(w.clippingPlanes,F),ws(y,k,F),Pt.updateMultisampleRenderTarget(ot),Pt.updateRenderTargetMipmap(ot),se.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Bt=0,le=R.length;Bt<le;Bt++){let jt=R[Bt],{object:Qt,geometry:be,material:Mt,group:we}=jt;if(Mt.side===Je&&Qt.layers.test(F.layers)){let Xt=Mt.side;Mt.side=Ae,Mt.needsUpdate=!0,al(Qt,k,F,be,Mt,we),Mt.side=Xt,Mt.needsUpdate=!0,At=!0}}At===!0&&(Pt.updateMultisampleRenderTarget(ot),Pt.updateRenderTargetMipmap(ot))}w.setRenderTarget(lt,mt,_t),w.setClearColor(Y,ft),Vt!==void 0&&(F.viewport=Vt),w.toneMapping=Rt}function ws(y,R,k){let F=R.isScene===!0?R.overrideMaterial:null;for(let z=0,ot=y.length;z<ot;z++){let St=y[z],{object:lt,geometry:mt,group:_t}=St,Rt=St.material;Rt.allowOverride===!0&&F!==null&&(Rt=F),lt.layers.test(k.layers)&&al(lt,R,k,mt,Rt,_t)}}function al(y,R,k,F,z,ot){O!==null&&z.isNodeMaterial&&O.setObject(y,z),y.onBeforeRender(w,R,k,F,z,ot),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(w,R,k,F,y,ot),z.transparent===!0&&z.side===Je&&z.forceSinglePass===!1?(z.side=Ae,z.needsUpdate=!0,w.renderBufferDirect(k,R,F,z,y,ot),z.side=Wn,z.needsUpdate=!0,w.renderBufferDirect(k,R,F,z,y,ot),z.side=Je):w.renderBufferDirect(k,R,F,z,y,ot),y.onAfterRender(w,R,k,F,z,ot)}function ol(y){let R=0;for(let k of y)k.texture!==null&&R++;return R}function Bi(y,R,k){R.isScene!==!0&&(R=Pe);let F=Tt.get(y),z=A.state.lights,ot=A.state.shadowsArray,St=z.state.version,lt=Q.getParameters(y,z.state,ot,R,k,A.state.lightProbeGridArray),mt=Q.getProgramCacheKey(lt),_t=F.programs;F.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,F.fog=R.fog;let Rt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;F.envMap=b.get(y.envMap||F.environment,Rt),F.envMapRotation=F.environment!==null&&y.envMap===null?R.environmentRotation:y.envMapRotation,_t===void 0&&(y.addEventListener("dispose",Ft),_t=new Map,F.programs=_t,F.programVariants=new Map);let Vt=_t.get(mt);if(Vt!==void 0){if(F.currentProgram===Vt&&F.lightsStateVersion===St)return cl(y,lt),Vt}else lt.uniforms=Q.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,k,lt),y.onBeforeCompile(lt,w),Vt=Q.acquireProgram(lt,mt),_t.set(mt,Vt),F.uniforms=lt.uniforms;let At=F.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=X.uniform),cl(y,lt),F.needsLights=lh(y),F.lightsStateVersion=St,F.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.sunLights.value=z.state.sun,At.sunLightShadows.value=z.state.sunShadow,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.sunShadowMatrix.value=z.state.sunShadowMatrix,At.sunShadowCascade.value=z.state.sunShadowCascade,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=ol(A.state.lightProbeGridArray),F.currentProgram=Vt,F.uniformsList=null,Vt}function rh(y,R,k,F,z){let ot=Tt.get(y),St=ot.currentProgram.id+","+F+","+z,lt=ot.programVariants.get(St);return lt===void 0?(lt=Bi(y,R,k),ot.programVariants.set(St,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=F,ot.toneMapping=z),lt}function ll(y){if(y.uniformsList===null){let R=y.currentProgram.getUniforms();y.uniformsList=Ni.seqWithValue(R.seq,y.uniforms)}return y.uniformsList}function cl(y,R){let k=Tt.get(y);k.outputColorSpace=R.outputColorSpace,k.batching=R.batching,k.batchingColor=R.batchingColor,k.instancing=R.instancing,k.instancingColor=R.instancingColor,k.instancingMorph=R.instancingMorph,k.skinning=R.skinning,k.morphTargets=R.morphTargets,k.morphNormals=R.morphNormals,k.morphColors=R.morphColors,k.morphTargetsCount=R.morphTargetsCount,k.numClippingPlanes=R.numClippingPlanes,k.numIntersection=R.numClipIntersection,k.vertexAlphas=R.vertexAlphas,k.vertexTangents=R.vertexTangents,k.toneMapping=R.toneMapping}function ah(y,R,k,F,z){R.isScene!==!0&&(R=Pe),Pt.resetTextureUnits();let ot=R.fog,St=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?R.environment:null,lt=J===null?w.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ht.workingColorSpace,mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,_t=b.get(F.envMap||St,mt),Rt=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Vt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),At=!!k.morphAttributes.position,Bt=!!k.morphAttributes.normal,le=!!k.morphAttributes.color,jt=je;F.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(jt=w.toneMapping);let Qt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,be=Qt!==void 0?Qt.length:0,Mt=Tt.get(F),we=A.state.lights;if(oe===!0&&(ke===!0||y!==j)){let $t=y===j&&F.id===W;X.setState(F,y,$t)}let Xt=!1,Kn=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==we.state.version||z.isBatchedMesh&&Mt.batching===!1||!z.isBatchedMesh&&Mt.batching===!0||z.isBatchedMesh&&Mt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Mt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Mt.instancing===!1||!z.isInstancedMesh&&Mt.instancing===!0||z.isSkinnedMesh&&Mt.skinning===!1||!z.isSkinnedMesh&&Mt.skinning===!0||z.isInstancedMesh&&Mt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Mt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Mt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Mt.instancingMorph===!1&&z.morphTexture!==null||Mt.envMap!==_t||F.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==X.numPlanes||Mt.numIntersection!==X.numIntersection)||Mt.vertexAlphas!==Rt||Mt.vertexTangents!==Vt||Mt.morphTargets!==At||Mt.morphNormals!==Bt||Mt.morphColors!==le||Mt.morphTargetsCount!==be||Mt.numLightProbeGrids!==ol(A.state.lightProbeGridArray)?Xt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==jt)&&(Kn=!0):(Xt=!0,Mt.__version=F.version);let _e=Mt.currentProgram;(Xt===!0||Kn===!0)&&(_e=Kn===!0?rh(F,R,z,lt,jt):Bi(F,R,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,_e,Mt));let Cs=!1,Pn=!1,Qn=!1,qt=_e.getUniforms(),ge=Mt.uniforms;if(rt.useProgram(_e.program)&&(Cs=!0,Pn=!0,Qn=!0),F.id!==W&&(W=F.id,Pn=!0),Cs||j!==y){rt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),qt.setValue(L,"projectionMatrix",y.projectionMatrix),qt.setValue(L,"viewMatrix",y.matrixWorldInverse);let fe=qt.map.cameraPosition;fe!==void 0&&fe.setValue(L,tn.setFromMatrixPosition(y.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&qt.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Pn=!0,Qn=!0)}if(Mt.needsLights&&(we.state.sunShadowMap.length>0&&qt.setValue(L,"sunShadowMap",we.state.sunShadowMap,Pt),we.state.directionalShadowMap.length>0&&qt.setValue(L,"directionalShadowMap",we.state.directionalShadowMap,Pt),we.state.spotShadowMap.length>0&&qt.setValue(L,"spotShadowMap",we.state.spotShadowMap,Pt),we.state.pointShadowMap.length>0&&qt.setValue(L,"pointShadowMap",we.state.pointShadowMap,Pt)),z.isSkinnedMesh){qt.setOptional(L,z,"bindMatrix"),qt.setOptional(L,z,"bindMatrixInverse");let $t=z.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),qt.setValue(L,"boneTexture",$t.boneTexture,Pt))}z.isBatchedMesh&&(qt.setOptional(L,z,"batchingTexture"),qt.setValue(L,"batchingTexture",z._matricesTexture,Pt),qt.setOptional(L,z,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",z._indirectTexture,Pt),qt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",z._colorsTexture,Pt));let nn=k.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&T.update(z,k,_e),(Pn||Mt.receiveShadow!==z.receiveShadow)&&(Mt.receiveShadow=z.receiveShadow,qt.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&R.environment!==null&&(ge.envMapIntensity.value=R.environmentIntensity),ge.dfgLUT!==void 0&&(ge.dfgLUT.value=Om()),Pn){if(qt.setValue(L,"toneMappingExposure",w.toneMappingExposure),Mt.needsLights&&oh(ge,Qn),ot&&F.fog===!0&&it.refreshFogUniforms(ge,ot),it.refreshMaterialUniforms(ge,F,pt,Et,A.state.transmissionRenderTarget[y.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let $t=E,fe=0;for(let dn of A.state.lightProbeGridArray)dn.texture!==null&&($t.textures[fe]=dn.texture,$t.min[fe]=dn.boundingBox.min,$t.max[fe]=dn.boundingBox.max,$t.resolution[fe]=dn.resolution,$t.intensity[fe]=dn.intensity,fe++);for(let dn in $t)$t[dn].length=fe;ge.probesSH.value=$t.textures,ge.probesMin.value=$t.min,ge.probesMax.value=$t.max,ge.probesResolution.value=$t.resolution,ge.probesIntensity.value=$t.intensity}Ni.upload(L,ll(Mt),ge,Pt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ni.upload(L,ll(Mt),ge,Pt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&qt.setValue(L,"center",z.center),qt.setValue(L,"modelViewMatrix",z.modelViewMatrix),qt.setValue(L,"normalMatrix",z.normalMatrix),qt.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let $t=F.uniformsGroups;for(let fe=0,dn=$t.length;fe<dn;fe++){let ul=$t[fe];ht.update(ul,_e),ht.bind(ul,_e)}}return _e}function oh(y,R){y.ambientLightColor.needsUpdate=R,y.sunLights.needsUpdate=R,y.sunLightShadows.needsUpdate=R,y.directionalLights.needsUpdate=R,y.directionalLightShadows.needsUpdate=R,y.pointLights.needsUpdate=R,y.pointLightShadows.needsUpdate=R,y.spotLights.needsUpdate=R,y.spotLightShadows.needsUpdate=R,y.rectAreaLights.needsUpdate=R,y.hemisphereLights.needsUpdate=R}function lh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,R,k){let F=Tt.get(y);F.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Tt.get(y.texture).__webglTexture=R,Tt.get(y.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:k,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,R){let k=Tt.get(y);k.__webglFramebuffer=R,k.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(y,R=0,k=0){J=y,K=R,V=k;let F=null,z=!1,ot=!1;if(y){let lt=Tt.get(y);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(L.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(y.viewport),xt.copy(y.scissor),Gt=y.scissorTest,rt.viewport(gt),rt.scissor(xt),rt.setScissorTest(Gt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Pt.setupRenderTarget(y);else if(lt.__hasExternalTextures)Pt.rebindTextures(y,Tt.get(y.texture).__webglTexture,Tt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Rt=y.depthTexture;if(lt.__boundDepthTexture!==Rt){if(Rt!==null&&Tt.has(Rt)&&(y.width!==Rt.image.width||y.height!==Rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(y)}}let mt=y.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let _t=Tt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(_t[R])?F=_t[R][k]:F=_t[R],z=!0):y.samples>0&&Pt.useMultisampledRTT(y)===!1?F=Tt.get(y).__webglMultisampledFramebuffer:Array.isArray(_t)?F=_t[k]:F=_t,gt.copy(y.viewport),xt.copy(y.scissor),Gt=y.scissorTest}else gt.copy(Dt).multiplyScalar(pt).round(),xt.copy(Kt).multiplyScalar(pt).round(),Gt=ne;if(k!==0&&(F=I),rt.bindFramebuffer(L.FRAMEBUFFER,F)&&rt.drawBuffers(y,F),rt.viewport(gt),rt.scissor(xt),rt.setScissorTest(Gt),z){let lt=Tt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+R,lt.__webglTexture,k)}else if(ot){let lt=R;for(let mt=0;mt<y.textures.length;mt++){let _t=Tt.get(y.textures[mt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+mt,_t.__webglTexture,k,lt)}}else if(y!==null&&k!==0){let lt=Tt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,k)}W=-1};function hl(y){let R=Tt.get(y);return(R.__readFormat!==y.format||R.__readType!==y.type)&&(R.__readFormat=y.format,R.__readType=y.type,R.__formatReadable=re.textureFormatReadable(y.format),R.__typeReadable=re.textureTypeReadable(y.type)),R}this.readRenderTargetPixels=function(y,R,k,F,z,ot,St,lt=0){if(!(y&&y.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(mt=mt[St]),Array.isArray(mt)&&(mt=mt[0]),mt){let _t=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);try{let Rt=y.textures[lt],Vt=Rt.format,At=Rt.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let Bt=hl(Rt);if(Bt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=y.width-F&&k>=0&&k<=y.height-z&&L.readPixels(R,k,F,z,nt.convert(Vt),nt.convert(At),ot)}finally{rt.bindFramebuffer(L.READ_FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(y,R,k,F,z,ot,St,lt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(mt=mt[St]),Array.isArray(mt)&&(mt=mt[0]),mt)if(R>=0&&R<=y.width-F&&k>=0&&k<=y.height-z){let _t=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);let Rt=y.textures[lt],Vt=Rt.format,At=Rt.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let Bt=hl(Rt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,le),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(R,k,F,z,nt.convert(Vt),nt.convert(At),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(L.READ_FRAMEBUFFER,_t);let jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await gc(L,jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,le),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(le),L.deleteSync(jt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,R=null,k=0){let F=Math.pow(2,-k),z=Math.floor(y.image.width*F),ot=Math.floor(y.image.height*F),St=R!==null?R.x:0,lt=R!==null?R.y:0;Pt.setTexture2D(y,0),rt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,St,lt,z,ot),rt.unbindTexture()},this.copyTextureToTexture=function(y,R,k=null,F=null,z=0,ot=0){let St,lt,mt,_t,Rt,Vt,At,Bt,le,jt=y.isCompressedTexture?y.mipmaps[ot]:y.image;if(k!==null)St=k.max.x-k.min.x,lt=k.max.y-k.min.y,mt=k.isBox3?k.max.z-k.min.z:1,_t=k.min.x,Rt=k.min.y,Vt=k.isBox3?k.min.z:0;else{let qt=Math.pow(2,-z);St=Math.floor(y.width*qt),lt=Math.floor(y.height*qt),y.isDataArrayTexture?mt=jt.depth:y.isData3DTexture?mt=Math.floor(jt.depth*qt):mt=1,_t=0,Rt=0,Vt=0}F!==null?(At=F.x,Bt=F.y,le=F.z):(At=0,Bt=0,le=0);let Qt=nt.convert(R.format),be=nt.convert(R.type),Mt;R.isData3DTexture?(Pt.setTexture3D(R,0),Mt=L.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Pt.setTexture2DArray(R,0),Mt=L.TEXTURE_2D_ARRAY):(Pt.setTexture2D(R,0),Mt=L.TEXTURE_2D),rt.activeTexture(L.TEXTURE0),rt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,R.flipY),rt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),rt.pixelStorei(L.UNPACK_ALIGNMENT,R.unpackAlignment);let we=rt.getParameter(L.UNPACK_ROW_LENGTH),Xt=rt.getParameter(L.UNPACK_IMAGE_HEIGHT),Kn=rt.getParameter(L.UNPACK_SKIP_PIXELS),_e=rt.getParameter(L.UNPACK_SKIP_ROWS),Cs=rt.getParameter(L.UNPACK_SKIP_IMAGES);rt.pixelStorei(L.UNPACK_ROW_LENGTH,jt.width),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jt.height),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,_t),rt.pixelStorei(L.UNPACK_SKIP_ROWS,Rt),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);let Pn=y.isDataArrayTexture||y.isData3DTexture,Qn=R.isDataArrayTexture||R.isData3DTexture;if(y.isDepthTexture){let qt=Tt.get(y),ge=Tt.get(R),nn=Tt.get(qt.__renderTarget),$t=Tt.get(ge.__renderTarget);rt.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let fe=0;fe<mt;fe++)Pn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(y).__webglTexture,z,Vt+fe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(R).__webglTexture,ot,le+fe)),L.blitFramebuffer(_t,Rt,_t+St,Rt+lt,At,Bt,At+St,Bt+lt,L.DEPTH_BUFFER_BIT,L.NEAREST);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Tt.has(y)){let qt=Tt.get(y),ge=Tt.get(R);rt.bindFramebuffer(L.READ_FRAMEBUFFER,B),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let nn=0;nn<mt;nn++)Pn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,z,Vt+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,z),Qn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ge.__webglTexture,ot,le+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,ot),z!==0?L.blitFramebuffer(_t,Rt,_t+St,Rt+lt,At,Bt,At+St,Bt+lt,L.COLOR_BUFFER_BIT,L.NEAREST):Qn?L.copyTexSubImage3D(Mt,ot,At,Bt,le+nn,_t,Rt,St,lt):L.copyTexSubImage2D(Mt,ot,At,Bt,_t,Rt,St,lt);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qn?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Mt,ot,At,Bt,le,St,lt,mt,Qt,be,jt.data):R.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,ot,At,Bt,le,jt.width,jt.height,mt,Qt,jt.data):L.texSubImage3D(Mt,ot,At,Bt,le,St,lt,mt,Qt,be,jt):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,At,Bt,St,lt,Qt,be,jt.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,At,Bt,jt.width,jt.height,Qt,jt.data):L.texSubImage2D(L.TEXTURE_2D,ot,At,Bt,St,lt,Qt,be,jt);rt.pixelStorei(L.UNPACK_ROW_LENGTH,we),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Kn),rt.pixelStorei(L.UNPACK_SKIP_ROWS,_e),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,Cs),ot===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&L.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(y){Tt.get(y).__webglFramebuffer===void 0&&Pt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Pt.setTextureCube(y,0):y.isData3DTexture?Pt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Pt.setTexture2DArray(y,0):Pt.setTexture2D(y,0),rt.unbindTexture()},this.resetState=function(){K=0,V=0,J=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var th='@font-face{font-family:"Big Shoulders Display";font-weight:500;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Big Shoulders Display";font-weight:800;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Big Shoulders Display";font-weight:900;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Alegreya Sans";font-weight:500;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Alegreya Sans";font-weight:700;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Alegreya";font-weight:500;font-style:italic;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}';var eh="data:image/jpeg;base64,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/bHUz6yEObRwMEVM1zcO2jkk+5JJ+mAtVRERERERERERERERERERERERERERERASDkHBCIvpfwp00/TmjIfP/wC0VzvipBtALNzRtbnvgAfclbqiItG8Qa6+6WojfrNW1M7POHn0MkAmi27eXZHzRgBueuMn3XNLn446lrrfLSwU9HRSSZHnwhxe1vtkkA+65uSScnkoiIiIiIiIiIiIiIiKZ01qy8aTrHVNpqRHvx5kbmhzJAM4Dh9ypq5+LesrmJWfiYpIpRjy6WNrNo9nfqH7qG/tnqja5p1Dcy17S1wNW85B+6iJqiapldLPK+WR7i5z3uLiSepJPdUIiIiIiIiIiIiIiIiIiIiu0lXPQVkNZSyGKeCRskbx1a4HIP7rp1q8eLxSUUcFwtlPXSsbgzCQxuf7kAEZ+mFq2o/EnUupJg6audSwsc4shpSY2jPqQcu+6g473doozHHc6xjHZy1tQ8A54PGVgoiLodt1jU6mvNpfdqimp6WywscyCasMMU0rDlrnbmuJJw0EcnjjGSuqeH+uKG/0kdrmuTaq7U8W6d2za2Tk5LP5gOBn7rdURcn8ctUfB2uDTtPJIyerxNOWnA8oEgNP1cM/+H3XC0RERFs2i7XZNQVjrLdap1BPOf7nVNaCPM6bH57Ht0578qFulrqbTWzUtSwtMUr4skYyWnB4WGiIiIiIiIiIiIiIiIiIiIiIiIimdICidq61suMUUtI+pYyVsxIZtJxk49M5+y+sh0XqKl72xsL3uDWtGST2UBV6+0lRB3nahoPlGSI5g8/s3P7LmniN4uUV1sr7RpySYiqG2oqHMLPk7saDzz3Ppx3XH0RERERERERERERERERERERERERERERERERERERERERERERTWkdTVGktQQXanhZOWAtfG/8AjYeoB7H3XbbV43aWrnRx1gqre9zfmdLHvY056Zbk/fHdZcXi/pKW9voDXhkLQA2qexwY9+eg44Hucf6qH1R43261V7qOzUP4kYyRJM+QxsDgcYHBLvrwPquRax1VUawvrrpUU8dOfLbG2OMkgNGepPU8lQSIiIiv0VHV19XHS0NPLUVEh+SOFhc52OeAOV9E3jw7pNV6VomXJ/wV0bG2aeqjjbl0xjAeXjv0GeR06rjWvbDYtOVtHbrNXPr5Wwb6qo3gsc4njaAMDj3PULVERERERERERERERERERERERERFuHhZRUdXrqkkrwDTUjJKl5e3LG7Gkhzj2AODk9wF9LUtTBW0sVVTSCSGZgex46OBGQVeWJda02201dc2LzjTQvl8vdt37QTjPbouWag8abVXaVqaalo7jTV9XA+NmWtAjzkbt2eR9B+y4jlERERERERERERERERERERERERERERERERERERERERERERERERbxpLRzPEKCrLLrDSXSkZG1kDoQGSRBrWh3HPGOTg8kE9VL3nwtqNI6IutzuFZR1cuyICNkJzE4yNG5shwehIxjBB56BcwREREVUUb5pWxRMc973BrWtGSSegC6vS+DNwp7Xb7o27vt1U2B89YXfK6nO3LQ3B69jkjv9FlVPitHbvDqno47qbvfamNzZJXRECAEn9WQMkA4HqeenXjiLIq4aeIQmnqvPD4w5+WFpY7u33x691joiIiIiIiIiIiIiIiIiIiIiIt20DSXeWhvf4VRNlkqKP4aSWVxAY2R7WjaAQSTh3t8q+i7XRRW61UtFAMR08LY2/RoA/0WWoLWl+GnNKV1yHlmSOPETXuLQ554AyOf2/cL5jvmoblqGaGS4z+b8PH5UIAxsZnOM9T9SSfdRiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIim9I6prdIX2O6UbWyfL5csTukkZIJbnt0HPsti154p1esqCO3RULaKjDmyPaX73veM98DjnpjstCRERFM6Z0nd9WXAUdrp9+OZJn8RxD1c7/TqfRdo0r4WWXRcBvt7qBW1VGwzl+0iKn2jJLR1cRg8n7ALTvEvxQptS25tssk1VFTF/wDeBJCGiYdvm3ZxnsRz9sLl6IiIiIiIiIiIiIiIiIiIiIiIiIu9eD9Lp82uppqKnqaioyyWoq56fZHJg5Y1uSeGuB+7SV1JeHODjqvmrX+ldXWmaW66hqRVxTT+W2obPuDicuADOrRweMYC0lEREREREREREREREREREREREVRY0RNcJGlxJBYAct6c+nP+ipREVTvL8tu3dvyd2emO2P6qlERERERERERERERERERERERERERdU0F4pQaesQt81spIaejjLnvZK5stS8u7Nwcux1yQOOo4Cx9deME2pLY+02qjdSUk7AJ5JT+Y7nO0bTgDgZ9eVzNEREREREREREREREREREREREREQL6k0NUUdVpq1shiLCyhhJjMYAZ8oI56nJyR+/dbQonUGpbXpq3vqrlWQwkMc6ONzwHykDo0dSvmfVOtL1q+pElzqcxMJMVPGNscf0Hc+55UCiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIi2CwQaTnt08d+q66kqzK3yJaaISNawD5tzTjr2x/8wU/k+fJ8PvEO47PMxu254zjjOFQiIiIiIiIiIiIiIiIiIiIiL1zXMcWuBBHBB7LxERERERERERERERERERERERERERF2Dwr1S1sdFbhUTReQJPOjdIHMk9Dt5fnaMZ/SNp9V1qpvtvoYXyVdQGNjZvc4MLhjIGRjPUuAA6lcy8b7RPcKGnvEVLNsoh5b5Q5haWuPcA5GCBz05XEkWy6fuekqKhdFerJU3CeV3zSNm2iIDOCzBGScgEH0zz0WBqG42i41Ub7PZG2mFjAHMFQ+UvPHJLvv0wolERERERERERERERERERERERERERERERVzQSU8hjlbtcADjKoREREREREREREREREREREQEg5BwQqpJHzSOkle573klznHJJ9SV49oa7DXh49Rn/VeIiIiIiIiIiIiIiIiIiIiIiIiIiK9R1tTb6yKro53wTwuDo5GHBaV0HT3izNHHNS6ngkuEU7w4yxBrSOAMFmA13TPPc854W82vxQ0WbDHQSSyOaYQx1JPD1BGCzOA133wCD9lyzVNToWeomdZLdcqWUOc3aJ2GHh2A4Z3Hkc4Bx0WsVRpjNmkZKyPA4lcHOz9gFZRERERZ1rugtr3+Zb6OtjfjdHVRbuno4EOb9irVxmo566SWgpX0lO/BbC6TzNhxyA7GSM5xnnHUnqsZERERERERERERERERERERERERERERERERERERERERERERFVlnlbdh37s7t3GPTCpREREREREREREREREREREREREREREREREREREREREXoaS1zsj5exPK8RERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERCCACQcHoVfFLmBsvnw5cHHZv+YY9R79lYRXaZtM5zhVSSxt2naY2B3zds5I4VpERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERTFu0zd6yJtQ21TOp5WPMc0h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ScDlZ0Vju07N8NrrJG/zMp3kf0C2Gn05fJLPPbhoSs+KlDCys8iUPbtOT+rI5Hpj/RTWkPBm7Xlz574ZbVTMcW+W5n50hx2B4A56n06LsumtNy6cpIqJl1mqKSFu1kToImfclrQT/wC85U6vURERERERERERERERERUvjZKwskY17T1DhkFetaGtDWgADgADovUREREREREREREREREREREUTfb/AB2K31FW+jq6jyW7gyGEu3ffoB6k8DBXJb344GvoIhbqGpoK2P8AMbKJWuYH/MC1zSPnbg55xz2455vdNT3y9/8A8SulTUgHIa9/AP0+6wZqueeGKGWTcyEEMBAyATk89Tz6qyiIiIi9a0ucGtBJPAA7r2SN8TyyRjmOHVrhgqV0xRWSuvLINQXGS30RY7M0bC47sfKOhxz/AJLpFr8KtGXWJ3wWq6muez9TqaIODfqAD/msqX/o/wALiDDqN7RjkPowT/8AcFk0Pg3+Fupx5FBctku99RLNJC8jHDdmHMLfXPPPULaKrRdwqI5vKuVJAySDy2UrqGOVkJ4/S/AfjjOD0yfZbNaaWeitVNTVMkck0UYa98bS1pPsCTgLLwvUREREREREXi9RERR0uoLRBcXW6e400NW0B3kyyBjiD0Iz1+yrqLk+Bxxb6uVmMiSJrXg/QB2f6LV9S62tNNSNhqbxctO1L8mJ8lucd2MZ4cwhw+hC01+ta+nhdUN8UqGoaAS2N1oO53pkBuQtYf4yayEjgy4U7mg8O+EYMhRj79rzU075Iau81ZeS7ZS+ZsHXo1nACgbky401Q6kuLphLGeY5Xl20/v1WGiIi2ay+HOq79TtqaK0SfDv5bLM5sTXD1G4gke4U8/wP1aynEodb3vP+ybUHcPuW4/qtPv2nLppuqbT3OBsbpAXMLJWva4eoLSVFot70x4Q6i1DDT1k4ZbqGYbhLNy8txwQzrz7kdcre6TwEskbgay71s4B5EbWRg/5ra7X4Z6PtUbWx2WnqHAcyVQ85x/8ANx+wWw09soKP/s1FTwY/7uJrf8gsnCIvURERERERERERERERERERERERERERERERERERERERERYV2oYLtbam1zyFjauF0btmN208EjIPr6L551N4VXqy3WSCg2V9NtdIyRr2tc1oGcOBx83oBnKxLnpexWiipn19yuFNVOaGzQimil+fGSWESDLe2eeVqtQIGzuFM+R8P8LpGBrj9QCQP3VtERERFM6Xut8tN2E1gaXVhbgBtO2V2PYEHH1HK3Gv1/qt7BFqTSdDXNHBNbbXtd07Ht9lpF8ulHdahk9JZqW2EA720zn7XnscOJx9lm2KzagkYKu3UFdIx3yskppjGQfYhbI2n8VmOaymZqNjA5pAllc/kY6k449ui3Cw1XiaWOivUlwpw3AjfFbqecu9dx3jGPoV0y1PqH26I1b3vmx87nw+USf+HJx+6zERERERERERERERFjVdvoq9gZWUkFS0cgTRNeB+4ULFoDS1O14hs8AD3F+0lxAJ9Bngew4WFW+HVmq6KojFptTKh8ZbHK6nc7acdf1A/sVyCs8GtZU9TPHT0cVVFG7EcrJ2NEo9QHEEe+f6qZ0t4e68sL5JoLRZfMkAIdX7JXMx2bjOP/RU3WHxWfWS1lwtElTTtaGmia1slPjjpE13P15PJUDV0VoraQRV+nq+x3R8mZJYaWQwgZ7Rk5/bGM+ysN0jYi94l1PLBG0A+dNaJww/cZx9wFJXqyeGlt05NJQ3+suFz2tETYzgF2RngsADevU/1XPlmWqjpK6tbDW3KK3QYJdPLG94HsA0EkrdKDT/AIZwzNfXa1qalrTksioZIs89MlpXTZvGTRVE1kUNZU1Ia0DMVM7j/wA2FGzePWnG48m23KT13Njb/wDuK0rXfidb9XWQW+HT7YJRIHtqJXhzo8dduAOT0OcjH2xqtv0Vqa608dRRWOtmhl/RIIiGu9wTgY91Jf8AVbreMMk/AZTnkASRkj6jdx91uNr0d4rbYiy4wW0MJ2tdKwbePRjSFP0OkvElsDoa/UtPM3+B7aqdr2/doGfuCtnp7Nqqno46eHUUDdhd81TSuqXuBORlxc08cjvxhV/hesf/AO57d/8A6k//APVTFvjuMUThcaqnqJCflMFOYgB7gvdlZiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIix6t1Y1n9zhgkd382VzB/RpXy/q+tv9NqWupbjcamR8VQ8tPmv28925xgEccALXXvfI8ve4ucepcckqkkkAEnA6IiIr0lFVRN3yU0zG+royB/krW1w7FZ1N+Dk/3ltaBj/ZuYf8ws9tBpWeT5L7XUrTjPxFvDsfdkhz+ykafRdnqoxLHrizNjPQSiSN/3aRwpKyeFFRfJxJbr1QV1G3IklgdIwg+g3Mwf/lSVx8E9QxVAFqqmyRD+KebYc+2MqxTeDWtIA6Js1AyKXh+Zdwx64Leqmab/AKP79sbqjUQa7gvbHSZx9CXf6LqOn7LPZLeykmutTcAwBrTMyNu0eg2tB/clSuB6IvUREREREREREREREREReLFuFtgucAhqH1DWA5/IqJISeMYJYQSOenRa9XeG9hqqWeONtWyWZmzzH1s8g+7TJgj2XMbt4JaiNX5VBJbZKZn6ZcmJzs9dzfm7+5UtafAKL4cOvF5f5x6spGDa3/xO6/sFtlJ4PaLpXNc62yVBaMfnVDzn3IBAUpT+HmkKbHl6eoTg5HmRb/8A7srKGjtMDpp21/8A6OP/AJLAu3htpO7xRxy2enp2xu3f3SNsJdxjktGce2VVZvDrSlinFRRWeLzgMCSZxlI9xuJAPuFswaAAAAAOiYC9REREREREREREREREREREREREREREREREREREREREREREREWJcbdTXSikpaqNr45Bg7mNdj7OBH9FqFV4OaNqhIfgponydHxTFuz6D9P9FrVy8AaJwLrXe54yAcMqYmv3HsNwxj9itYn8DdWRfolt03GfkncPty0KOqfCHWtOzeLU2YdxFURuI+2VF1WgNXUhxLp24H/8uEyD/wCnKwanTF/o2b6myXCFv80lK9o/yX1wQCMHlUGnhc7cYmEkbclozj0Vk22hIwaOnI//ACm/8lj/ANnbH/8A0eg//Ss/5LFm0Tpadu2TTtsxnPFKwf5BeRaL05Bt8m0U8Wz9Plgt2/TB4Xv9j7KHl7IqljuzmVs7SPph/CuR6YoYn72VNzBHrc6g/wBC9SzGeWwMBccDGXHJP3VSIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiLxEXqIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiL4zREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREQAnoMq5GyMH87e36BXoaryiWRQxyA9DI3lWp45Gu3PYG57BWkWRSuAJ/ugn+uf9Fsthtlpro3uqrbUSOHaOQNA/dQN4hp4K18dNBLCwHhshyVgIiIqmRSSfoYXfQKlzS04IwURXoaKqqGl0NPJIB1LW5VpzHMcWuaQR2K8RERFkU9TDCR5lKyX/iJUjV3m31FKIYrJBA/H+I1xJUMeT0wiIiIiIiIiIiIiIiIiIiIiIiIiIiIr3wVT5PneQ/y/5scKyiIiIiIiIiIiIiIiIiIiIiIiIiIiIiYVwRxmMuMoDv5cFW0RERERFXDIIpA4549DhV1NS6ofuJdj/eOVZWfSWwTwmWacQNHQuHVXaC1x1cpYyUyPB4Abw77qzdKN9HP5b6cQkfyv3KwA0NHkOlL+4AV1l1r4IjCyoexvcDhYr5HyuLpHlzj3JykcUkzwyNjnuPQNGSsqezXOmi82egqI2fzOjICw0Rehzm9CR9F4Mud16rOmooYaRspe7ee2QR/msFXYqupgaWxTyMB6hriFfirYmxObNSMme7+NzjkLDJBJIGPZXoIGTA7p2RY/mzyqA1jZcPcXNzyWrLqKeldEHUbJzgfMXgYWCiIiIiIivQ/DgEy7iezQrTy0uJY3aPTK8REREREREREREREREREREREwVV5smzZ5jtvpnhUoiIiIiIq3xOYwOLmkH0OVQiIiIiIiIiIiIiIiIiIiIq4ZnQStkaGktOcOGQs25Xme5hglhp49owPKjDVHoiIiIvWt3ODQQM+qy3UUULC6apZnHDWHcq6Oa2xRu+Jglkk/hIcMLFlkZLNu2BjM9GhVyRU73tZTPe4nrvACyH0cVC0OqXNe88hrHAj7rIjqqCraBOHQbejGNJa768q3UNfJM1lDHsa7gGPcAf3WbRW11PM5ldII5HNyHcPWBLSTwvkljqWt54/hLvssKNsk1QG7TI4np6rMulBLRhhfSmHcPQ8rHpq6WkIdAGskByJB1Cl7hqq+1dA2nqbs6aIj9GP/AEWvk5OSirhgkqJRHE0ucewGVkGn+Aqg2tgc9o6t5bleV89HNIDR0pp2+hfuWKiAFxwBklZLoH0rPz6bO4fKSVjd1cED3R+YMEemeVKUdNTik8yqgcwDo+Pl37ZWHUR1ErTKzzHwt4DnLDRERERERFeFMTB5vmx/8O7lWURFcgp5amURwsL3noArtZbqugcG1UDoiemVjIiIiIiIiIiIiIiIiIilbbfn22nfC2jppd4xukjyQoyWQyyukLQ3cc4aMBUoiqjLGvBkaXN9AcJIWF5LGlrewJyqURERERERERERERERERERERERERERERA0uOGgk+yEEHBGCilLFRUNdVGKsNRjHAhAJ/qsW40zKWtfFE2VrAePNbhy23SOhZbzRvq5nQiPHAfnJWu11jnius1HTsEhYegP/NTNp0hJUCNr6ScTk9XSBjf3UvqLwmvdFQvucfkuhY3c5hm3OA/ZavYLjQUEkkFyY8Ru4L4mguH7rpOj6qwX6ilo6yqk+Fi/w2via12PqFCXSCzOuktLZ6OeXDsNcHBrXfUE8rbrV4c2G70bKiqqhBPtwY4XgbP3Wjap0ZS6evDfgbkyoBPG6QNOfqtUvdZXTVHk1MhcG8ACTeP3VqGw3WaFs8VFK6M9HAcK5cLddLX5ZuNOQ0j5Q85H9FgtqTHIXsYwZ7FuQsuG7CCldEyliL3dXuaCrFJU1lLP8TSF7HjncwdEr7jWXKXzayZ0r/Uq1DSyzyMa1hG84BPA/dSN109VWqON8rfleP1Ahw/oq6ixxRWllZHVQSOPVok+YfZYMFY4RfDO8tkZPL/LBI+6sT7RJhkpkaOhIwrgqYhTGI0sZd/3nOVm2O+mzzF5pY6hp/gkHCyqvVctXXiofQ0zWdPLa3AwrVzvNurodsNpZSv/AJo5Dg/ZQqIiIiIiIq4nRtdmVhePQHCpcQXHaMDsF4iL1kj43BzHFrh3BVc1RNOczSvkP+8cq2iIiLJit801O6dpjDW9cvAP7LGREREREREREREREREQHBBxlXJphKRiJjMD+EdVbREALjgDJPYL1zS04cCD6FeIr8lFLFTtncWbHdMOBP7KwiIiIiIiIiIiIiIiIiIiIiIiKuOQMBBja/Pr2U1Z9OV1yYJKWkrnvP8AFHEdo+6sXyzstMgjfVeZUfxsLcFqiVdp6makmE1PI6ORvRzVlNuM9VWedVM+MldwN5Wy09puMdB8fVz1NNTggmnhDhx/ktirf7OSWqnrLXbqgu4EkkjR/UqBmulTSymKj2NgIzuIBc37qDrtU3erpXUs12rZGZwI3SfJj6LCgtU09MZ3Nk5/TtbnJW0WzR88NodXuudFG0jmNzvnCifNdHUGJ1LmBpyZWN2vx9V5+JziuIswqJIhy5jzuyqKm5yXKu86qpmtEQwWYOM/spii03+OkG3MZFK4fNE8gE/QYWx0GhL5bRi4UdXPS9dscpwwfZZ1dpOzVtA+obUTxPjHDagl2PsVpP8AYG/ztfcKK3iakGS1zgG5H0UZR2SuvFWYIaBwmYcHY3DB9VLvuN70vHJRRUUYyMOPkBw/dUabs1VeZJmVNPCBIcky/JgqSittJpatbDdqBle08s2SEt/bosO+XqiqwG0FuEUG8ZD3Y2H6ZW7VWh6G/adpakupI37AS9r8H+i51ddP0VrkdTu3GUO5eXZaB9lRddPUcFBHW0NZBUAAF8bCeFDVM7auNohomRbB8zmAnP1WGrhhIhEm9mD2zyraLJp2yVZZSwwsdI44B7lSFy0pdbREJK2JsYcMj5s5/ZRQppy8MET9x6DbyVn0VLXU9V5f4YZ5HjiN8ZKt1lpuUE5E1vmhc7kM8shYckE0D9ksbmOHZwwVV+fUuawMLj0Aa3qst8TYoRTS297Kk9HuJH9Fj/BShj3OLG7OoLhlY6KtpjEZDmOLuxzwqETqsqSKppaYB4Zsk5HQlYqIiIiJlERERERERERERERERERFXI2Nobsk3EjnjGFQr8lLLBEyYloDum1wyqYpYwXGeMykjg7sYVo9eFLUOlrzcaB9dS0L5Kdn6nhRZY8PLC07h1Cp6JggZwcIiIiIiIiIiIiIiIiIiIiIiKuGJ00gaOnc46LoektGWXUFM4yw18LoG5fMxpcHH2GFtum9Q6huNTLp+0vjNNSt2MnMAY8AcfNngfss++eFdtuFimmfTzPvLm7jP52dzvp0x9lwa42+otddLR1LNssTsELHa1zjhoJPoApe06fvdVUxyUlpqJ+ePyzhdopdL312mYw6mgMgbl0Ezi3PssGu1LqJlnNtitttZhm3Y3JI/bhc8k0rfqh7nXOb4RrznY8nJ+g7qat3hdb621vqTe3NlYf0GLAwpVtpjtlubRUU+9hHJeGh2fYrMpbbaxaGRXhtS6QuwZWBrg0eywTo8XwyR26rjNPC/wCVs7NhI9yOqw22aOK41FHNT0rDHF/iQPLG/wDqoE221NY+OHz5aknkGXa0/T1WwaRqptOX2KW4wMp2bMt3OLi7911WfWdA21mtY+JzMc4lGR9lyjUWqS+8fJP8TD+psRaQB+yw6TVt4ucBoKCZ1KHu25LyGN+g6qzFPd7BXOa2oaHvdh88fLfutqup1FXWhpppKetp9oLnMhO4/cKMtl+lbaZ7fXRfCAHAnNMT/nyrNtt1Hca6SkuVbJcI2tzGIh84+w6KD/BLK+8T00NPWSCJ3+GXhrj7YPK2i3al09QxvtNVQy08bW/ofIeT9StGuFzbJXzvpaab4TfnG8uGPRYF1u0VwaxsNDFShowfL43fVV0MlO22zBoq/PI6x/ox7q1ZZbbFcGvusT5YM/M1p5WfqGr05NO11no5WMHUPdwVH0ZYHvmZTRTAD/Cfnj3WNFGaiqw2McnO0HC6TbaXTFVp93wlnqXXOBuflG7J+oWVZZptQ2mqtU9NEytAOxkpxwtFudFd9M1xbXwDeeGkuzgexCyaOo1TSxf2gp3OMbePMc4OwPosC4avvlynM1RXPLiMccKN+PqXTmZ8znPPBc7krJhqo2yh8VVNA5gy0nn5l7dXV8/l1FXVCoLhwQ7JA9/RRqrilMT9wa13s4ZVBO4k8DPoiIiuySRPjY1kRa4dTuzlUyQyRY3txuGQqERFUyKSRxaxhcR2AVJGDgoiIvSx7WhxaQD0JC8RERERERERERERERERE5PCvPoqqNm99PI1vXcWnCstBc4AdSt3ba77ZdJ/FxVmyGXnayo7e7VpbZ5WSmRryHnqQrsE8Re1tSzdHuy4t/Ufusitc2qfst8c5p2dGu5I/ZYXlO2FxIGDjBPKoTBxnCIiIiIiIiIiIiIiIiIiIilLFcYLfU7pgQ13DjjPH0U5Dryrs8M1NZZZYmyH9eev2K3bwmo6qqdLdTfJYJnyZmhdFlsg9yV2MFsrOCHNI6juufa70HRXGie210NM+4TvHMhw4e+VI6L8PLXpy0Rsq6Knnr3cyzObv59BnoFtYpIWbSxuzb028LErainlY+lLpCXjBDHYKx7daqK1wbaajZIHnJc4gu/cqDrbKbheW1Doj+WctjLuMK/8PvqXUUrJI6cDc5rGbm/uFRUUunzbnMgpQJcbWy9Dn1ytHvza1hEVNBLUPYMNeHjy/wCi1661t8tbGStgmbLI3adwy0fQYUpYvxWtgipZrZPW7xmVzx8oHsRyse42r4a7CnhpKSiiHzebglwPpysmlFeZM19a97n5FO9sW8kfRXLJZRHXGSumgETnEuMoO/Pu3ssS6V8FPfXU1NRULoJAWtkMZxn1yoGnkZa7iZaeZjZi/G5hIDPt3U9eW0UdEysrdSfENqMF9PEG78qKPiFd7QfhbVXufCRgCZjTgKOuVdcal4dXS0tSZxuOH4I/5K7p+oorXRTXGO6Op6wZaI9u4L2y0lbVVs1xhuFKJnAuzUOLD9lC1dXOZ5fxBxmLzwWuB5+q9dqKtFv+Ah2QwEcta3k/dRXJKkKW5TW5oFHUuw8fmMc3grLrba5tsFfK2nLpjkeXJy3/AMKjaOGllc74qoMIAyMNzkqRnuNphpoDb6N7Kpn63yHLXfZY9LRSXWpdK8imY7+PaduVkUt6udhdJBQTPiOcPewn5wvaq9U9TTtmjZJT1zTzJG4/N7kqNqK+erkbJUO8wt/mJOfqvTc6r4d1OyUshccmNvReRw0rqR8j6ktmH6Y9uc/dYyKb0vd6W13EGvp21FK7h8buhXt9ntN0vBdaqUUdOeoLuFYuNHamRMNvrHSvDcyCQYwfZRQxnnopSpitUlCw0XnfENGZPMIA+yji1nlAjduz6cKgAk4HVXn0dRHI2N8Lw5/LW45KrqQyNjIjSvhlb+ouJ5+yvstb5realhOWfqa7jj2UeivQ0dTUsc+GB8jWDLi1ucK01zo3hw4cCqnSyPeXl53HqVQiIikKq+VtZQxUUz2GKL9IDAD+6j0RERERERERERERERF6xxY8OABwc4IUzap6CvrIqW5RtjjkkGZIwAQF0PWegdN02lTdbDTVjnwgF0kZ3sI7k5/0XP26pq2WB1oEYIeeZDy4j0UY6jqKVrZaqkmbG8fKXNLQfuq46qeFjDOHTQH9MbnnCtNqnRxyNbEwMk9W5x9CsdZVLcq2kaWU87mB3GArbqed9QI3D8x/PJCSExN8h0bA5p5cOqmJb0ZdPNpBaoGtacfEBvJ+6gy8FgaGAEfxDqVT1OFfqaN9K1he+N28ZGx2cfVWF61u5wbkDJ6lXHUzxP5LXMefUO4/dez0z6cNLiCHDIIKsrPobS+upZZ2VNPH5QyWSPw4/RWoaVvlyPmO0NHyjOCVYdK90YjONrenCoRVObGI2lryXHqMdFSvXMezG5pbnpkLxEREREREREVUUjoZWyMxuacjIyt6pbnrGttfnw3JsdPINpbCADj7DhS9ulurKeAS1txFO0/M+Gsdlx9MZW76TpbTXiSsfVVlJUwPIf5tRyfQ5dlRmpdXz0tfLSUl8kMbHAbhjDh3wRytt0zdqKujb8LVVNRtaHPkklL2nP17qTuFJFU1cMuWvI42ZwT91qmoKu66frmTQP8AyCf8Jzst/de22tuWpq6ePY2JsQG5zHgH7YU/HUzW2kNPT07nvaODgvP3wtcqqiqmbLI6OKnlcOQ+Lg/soCa7UtNSOoqymNLN+oy4JjefYjorElUfhRHUwzyidwMYa7dtHsrkOs6q2VLhRDy4iAzbLEdwI9OyqcyHVFR5hkfHMOZQ4AuP/h7KTo6KewUIugbTSRsBBbI8k/8AoV7XaCn1LS/iprxSzTND2hnI9gSua6r0zfbNLHDVzNfvPyuacAqvTduo7m4RXO701C+H5myOb8x9jlRGpQ6Kve6KppqmIna2WJoGcd8KElbMWiWQOId0ce6t8oDg5UtLe6ipoGU75dpiGG/KOR+yi3sew4e0tJ55CpV2nmlieRD+pwxjGcqmWKSJ5bKxzHejhhSNgvMdluLaqahirWtGPLl6Kxd7gy53GSqjpY6Zrzny4+gWEpGnuVwZQmnEkhpAcua1ZE2o5JKZlMKWERt4J2/M8e5URI4PkLgwMBPDR2V00ksQjfURvjif0eW9V6wOjbI+KMSR9N7m9Fjr3adu7Bx6qpr2CJzTGHOPR2eiqpmQyTATymOPu4DJUrZqf4mtlpLfHJNJIMRv6H9lH3G3Vdsq3U9ZEY5R1BWKikLZcYaV/wDe4DURtHyN3Y2n1V2GWzSMfLVtqBMXZDY8AYVunprhVTuqLdHPIIj8rgclqk5bRW3Ewmqle6vmPytkIGB7pcDfp5o7PMxtR8MOGRtGMe5ChKuknp5nebD5Yz2HH7rPtNgZeLjDRwXCBhkGXPkO0N9lk3aC4aQrJrbBco5WyN+d0JyCoOAQyTf3mRzGnq5oyVS3yhIdxcWdiOqoOM8dEREREREREREREREREREREVUX+K3DQ456Huuy3+p1VYfDekpnut0dFPG2Nwa4+aGnnHPC535llrqaZ7530s7ABGzYHA491j3e/vuVrpqR9RUSOg4O93yEdsBRjJYHwshfE1h3cy5OcfRXqp++m2xTN8hjsBhPzE+qsvpGtpWTieNznHHlg/MFj9FcErNjQYgSDkuycn2V+WWGpq2mClZE0jGwvJBP1V9tZFBbZqOSga+Rz/lm3n5fYdlmWLR9+vodLaqP4h0XLmhwBA+6wrxTvgqfIfbZKOaI7JWuySXd1hCMxSgTxvAHUdCvI/L80F7XGLPIB5wvXmEz5Y1wiz0J5ws+dlsqZf7lDURtEfRxBy7/AJKm02ae9VcdHTSx+fI/a1jzj7rdrV4MXetuM1LVV1LAIACS127dn0VV0s9h0fTVVLV0LK10nyMnL8ljvbC546aT59uSw8DIzgLNpbfFsZNNM0U0nD5dhPln6Kia2sZBJNG97ow7Eb3N2h4+6sQxUbqSV81Q5kzf0MDMh33WMgJBBHULJrLhVV+z4mUyeW3a3IHAWMiIiIiIiIiIsikuNZQu3UtTJF67XYBXR9Paqqb1Z3UYpIviKcbjJHBlzvckKzVXqvlZmV7WwnEZYB0HqcYU3pbStNXGsmjq6KXAAa9zi/6gArZ6KSqt0rrbpyP4ieIt+IkkbiOMn1AXt9sutKispZjeKR0LZA58cLDH/nnIWsal0xcH3Jk141G1sNU7ApRKQCB/79FnWqltlFbJ4LdVw0zqd250mfzXD+UnuFn6d1PW+U9sHPzY2yRnn3ByqNQy1sVNVSRtbHNKMnzflDlgGjp6myw01TJ51XI3IdFkjB7+yvRU9XQllBNT+a+IflzSHDTnsFDXu8WeCriotRWzyWN+Zs1O/JJ+gUbT6otNfUPpLXbanz8/lTMeQ5w98LHrL9qOnh/C5/Nn3O4Lxt2j0yVsWmrtqCsMcEdreyGDho3FzT9exXuo33691cc3wpPw5IZFFgc+653cqCpfPLNdDI2QgkMjH6T6FQ9vfBHWs+Kc9sJOHloycK9eRbW1hbapJX0+ODJ1yqH3LfbmUfwsA2HPmBvzH7rGnlbK4FsLY8DGG91bV2OQOmaZvzG9MOJV99AXNfLFNC5oPAD+f6qy+Cppdkj45Is8tcRjP0VEs0s798r3Pce7jlUK9DNFHFIx9O2Rzh8riT8q8p6WercW08TpHAZIaMquSlqIKcSPG1jjjG7nP0VmNpfI1oIBJxkqTu9sfbhGJ54p5JGgtMLwQ0ehUdJUTysaySV7ms/SCeAreTjGTj0RXJHgtaxjnlo7O9V5EI3OPmPLRjggZTbF5RJc7fngY4wrtDU1FJUCamqDBI0ZDgcFeVdbU185nqpnzSO6ucckqwQWnBBH1VTywhuxpbgc85yqUW9aHZNQRPulDXQkRtJmhlbwuiWe327VRp66up3U1Y4Y3h42vHsFDa1trNMXKOsoXQybxhwOd2PTjqpGVlNdNECuqrUAIx8uSGlp9SCuPSNhgfPV7uriIwCAQfXhRbnOe4ucSSe5XimKSaGgt2+ptsU4mBDJC/kH6KHJySQMeyIiIiIiIiIiIiIiIiIiIiK5T7RM0ucW4ORgZ5W16gvFxrJaOStt75YIIMNDy4tcPVai9we9zg0NBOcDspWi/APweo+NFX+If7Hy8bPusD4V4fEJNrGy9CT2VVfHTRTiOmLnNaMOcTnJ9ljsc5rw5pwR0KyKnMTBG4xSF3zF7eT9MqieaOVkbWQNjLRgkH9SsjqpaljgqLZUMDJi5o3M6YHqpTReprtpyeWWie5scvyyEDdn04V+8V1dXzSuqqKZtW+TzRM6XLR68dCt+sGiqiv0/WPfJTVE1TEHCV0ByeP0g9lotDoGeqo/N/EIRiby5aYnY9hz7rNvPhLcaCj/ABKGeNtDtBJkflwz9Oy3vRlv0TbbQKWtraKrqZRiR02NvToOy1G701hbeZY7Q+3lwldjyw4+WB0O4cKItVBdLheKiWgvjC+Bu8tc8jd/ugHqpyyeE92vL5Lldy+Fok3fDu4dIOv0C5/f6lhulRT0sTqemY8tbEcZGOOVGbnY27jj0ypKr1Dca21Q2yeVrqaD9DQ0Aj7qMRERERERERERFNaS08/U9/htzXOax2S9zRktaFsE+ibTQ6rZb6irnNDkh7wAHg9lctGirDX3yspKmurKemhkwyURgjb6k9FOz2en0FFvseoaiQVTiyXYxp2t7EgZKjKWSzXWhIEdXLcRJsMjY/lPuR1Utp+TRFsrJLTcaqopal7D5k7i6NrT6D0XtRq7TOkBWss9zrbhWTEYcxw8t3pk+qydLeKEMk7n32ERSOH5Ton9R6EE9VI3egotXU4rJKKWl3Einqmt2vB7Z7ELmAlfYK+e33M1VM9rjmWE8yemcrb7bqH8QsbBb6eR1Ww5fK1wB49QttuFFW37TlNVXKPaxgEmGu3fvhYbKOvt80GyOItkbuywEuHsT6LI1Be5rmIaeohhgZCdzyW784C4/q+d1dc3TRUPkQs+VrmtIDvdRVpu9XZK5tZRODZW9CRlX7tqG7XuY1FbUPdn+UYapKx66vNqMNOa2X4RjvmY3g4+q2pmraituoms1Y+piaM/CzAMe445xgKU+LsF9jFFcaOex1e3MkoaTu+61aTSOnKqqkpqPUjJah2TumYWAf8ANafcaB9suElLMd3luxub0cPUK45lrlm/LkmhjDP4huJcsA4ycdFdpYPialkIcGl5wCVk3SzV1nmEVZA6MuGWk9wsEEg5CkJLzU1TI465xqY427WNcf0j2WdS6ebco2Pt7KioG0mUtYMMP+qs1mnnUtKydlbBNuOHMa75mfUKSbo2KW0i4sulM1oxuidINx+ilrrpqyW6yQVFlukj7mRl8bXc+/0Ws2u7UFK6Zt1torHOBAcXYcD6rGjjtclFPLJLLHUbvyow3Ix9VL6W1FQUG2ludtiqKUvBe8ty7CldXS6Wvv5lhbFReSzLt/y7/YBaFjnGVkVdG6kEeZY5N7d3yOzj6rHRVumfI1jXuy1nAXj9m78vO33VPRXBIHv3TlzuOx5Vvusipmgm8sQU3lEDDsOzuPqrlTaLhSMifPSSsbMMxkt/Uto07pisrGRRQUNwbUSH8whuGFn3XZbXQWixW5tK+nY6ojZlw6Ef8loF5qKC86sZJRVM1HWxuHlCZmYnY+qs3iCd18+E1Dd4TRVLc+ZGS1oI7Y6LTNUU1PQVMUdNUU1VEMlj4+SW9sqCnqH1Dw54aMDADRhXbbSNrrhBSvlETZXhpeRnC6heNC6b09Zoh8cyernxh8jgGt+o7LRL1TWhga+mexhLekb9+Xe/ooFERERERERERERERERERERXqM0ragGsbI6LByIyAVIwU1RX0Mjqaaoe6EEujJ4az91YqbHcKWgZcH07xSSHDJSMBywY/L3fmB23/dVyl8k1kPxJIg3jfjrtzyty8SYdLNmt0+mamORj4cSxsP6cdCfdaVK90hDy0N4xwMBbzo3QJ1NpivuW6NpptwZzy4gZ5WiPbseWnscK/EaR84MzXsix0YclbBY7vZaJ0rqu2yVzWZEMbumD6q5DdLvpuKpmitUdPSXMfI6WLcGD/dKyLRqCpghEM0cNRTB5bG2RocQT1Iyt4terqrTVM6C2zx11McOLKv5XxuPpt6j2V29Wm7XSjjrKgUtUa54MMUB8ohx7nuce6kxUXKxW9tReXUtVT0Q2Oo/MyfY4PBK0vVE+ntRW2e7UNY62Tl+BSsYSHnpzjgFRml9EXC5StqKKCV9OHAvkkBAdzzjC7LbNNaa0xRmpqIqSORx3vnmx19srnOsPGW4RXOqorCac0mNjZ3MJd05I5XJ6mokqqh88pBfIdziBjlW0REREREREREREW4+FlQ+l1nBOKYzsaxwcASNvHVSWo6mKv1Q+qp4g2PzXOliHQAd8rcrBadP6k02XV90bTPZuaI4pWtLB2J9VrOmv7QT1tdZbMKesZJnMsreWszjOey2Cy62i07c5NP0tgdX3IHbJNG9rN7h2Jx0XMNZNuU9/q625xRwTySndC1wOz0ChqJsTq2JszntYXDJYOfspG/U3wlUx4bUBzvmDpm4JHbst2034uzRw0tpv1NHJbWjZJJG0+Zt7d1O1GrdFV91ZSUdsfc6JzMytMRLmH1Bdzha7UHR9n1NSXaz1z/g5JC2ajwd0f264+q2hmtxNObfRRzwUpJwQ0OGPp2Wtam1jBZ705lvkrJCGDc55MfPpjuFOaIulPdZ2VVxp2VDJHcvkGSz2Jwt/vtNp242iSKeGCZgbw2LAP79lolDoS16ltT56KnpaWON2GA8uJHXJUXRWqx22YtuETDkub5eMsBHsoq6UekY7l5JtkjJC4YY2fAfn064WQykoaSpndYaCOmlibiR81Ruc3/hCl9IUb/jH1dZcyxzYt355BYf36qK/DrRfKyuqauWRtRvIDmMDWE9i1XptKWatp3P1Hem0ksUWIZG4Jfx35K5oKVslVJFFMza0nD3nAICokpJ4mNkfE4MeMtdjgq0CWuDgcEdCFsUmta+qswtdbT09TGBhsj2fOPuo602OtvVWynpmBu/+N5w0fdSzdCXGV2ylmp6iRhIkY2QZbhdC05Xab09p+po6n4R1QGkPdvwScdPVRELPDWK0yefUk1YdnfGXbjn07Lnh2S3csoI3zxGT8uN/Vw91ZrRPBWSNljMD88sHGPZZ9sqLRJSGjroPLe45+KGSR7YUfNPtY6micHQh+WuLcEr2C4T09LLTR7fLl/VloJ/dYyIsq322ouc/k02wvxn5nBv+atVNNLS1D4JQA+M4dg5VpSNgt/4peIKUwySte75mxjnHdbdX6asFw1PSWmzidpzioa7q316q9qLTWktN3B9DUOqnyvjBZkjAcr1PpDTH4tQxT1AfFVRYDYZMkP8AdbZ/1IWpm2WOokkOc7HHAP3WIbNW6Vqmz3UQ1NFTyYY0yF8u09A0FbNS6xorTQioqbbVUrZP8PzWYG369lFXytu092beLNBFcYnRAStp3AmNvXr6rT77T11DbDeriylcKmQPiL5MzR+wGMLQ73e6q+VnxFQ7gDDWgYACjkWyaCtguOpoN0jo2Q/O5zcZ49MqU8SrW+kuQq2uncyXhxkbgey0dEREREREREREREREREREREX0F4YQ6ZfpSO4RtgfWxxFlWX8ub9Qe2FzPXNpvERlrGP8AOsjpnOp3Rf4bcnOMdlpccb5XhkbHPceA1oySs6Oz1Aimlqf7sIRy2ThxPoAVHrNEtRLbCx+DBGflz2PspPTOrajTkFZAyLzYqqMtc0uxj3UCTvkJ6bisp5gpnFrcv3cOY4Dp9Qp8yR01tpZbVLLJUu4fB5WMY5BzjlSdXqXU2p7PT2+rloRTRAuBewN5b2J9Vhaf1gLLe21f4dTVzzD5b2PjGBjuFbc2G5agNSWGMVDy6SKlHysJ5AAWw23U9usDaWK5x3GOqimLo5g/9EeMfpKiKjU9PVG6CG1z1/nymVlVI4h7B74UdbrO2saK+asi+D3lxgdId37DK6XpO/Xqs0mLZpqehdVNLw2OYESQs9c9D7cLlGo628i4zUVyqZi+F210ZlLmg+yhURERERERERFVGGF+JHFrfUDKpPXhERFuOgtcVGlhVUcFupKo1uBvnO0tP19PZbRp7TV0ulTNBDXW6mbIwukDcSuZnvx2UvS6DNlttRNTzPkkc04fgN3u9iQrdg1LZ9F2+f8AGZH/AIzGxwbF1Lh2GQueRVOodU3p4ttO6N9ZUGRnlN24d/xLKvPhlrKjeZ6mhfVbuXSMkD/35ysGDQOqjGKmO2StDcuDsgEYUjJo/WOpLKbrO81LaTLBE9/ztA9AvNIW/SNVBJS3mWRtwflrQ9+xjD25U7drVb/DmwRVdJO2puVYC0SB3DW/TuFzGoqJaqd00rtz3nJKndO3GNrX08xJef8ACO7aG+pJU7qas0NVaUjNIamS/ggPe4uwT3znjHphTvhnrCyUVlltlXRbJGguMuQQ7P1UlFFTV93ioKEyHe1z3RvZ8o9OSeQsCpo4Lc6dsVRU2+t35MLHExu9fb9lKRafuV0tb3RU1KwVLR+dJ/iY/wB1UN0HbbNGamoije4NDmvmOcHv1KpMen20oqvPja9zsDBaMn7c4Vi52S5zVdMbjRxspvM3skjDnNe3sDjp91iauobVbbIJHUUkk73cPaXbf/RYFzsB1FYoXUxioDTxgiOcndJx6rTGaQ1DI8tjtNS/A3ZDOMequvsN4gtUlRVzCnhiGBHI/k+wClNN6estdbTLXTGSeRpEUcJw7d6HKiKzTFTb6hra4OpmOd0cwkhvqrU1dNavOt9DXNnppMfOG9f+S2O21F7ro6ehoy4uDSC4NDXFmOfmUjUUturNLzQSWoU8sLnB1RjLw4erj1yue1FG6nj3l7XfNj5ef6qzHI+GQSRvLHN5BBwQr01WKiHEke6cuy6YuJJXj6R7KRlSXMLXnAAdz+ysIiIgJByCR9FkUlRUMc6KEBzphtILckrY66yRttVPRm2VEd2IyGsZkPb6rCsd4qNJXCd0tG4VBYWYcS1zFHw3aphuv4gJZBKX7iWuwT91sulXUOotVGov0kjqdo3EyPyAPcrqdhs2jJ62qudqp/OFOf8AEaPkYcdlssFdeZ6PNDDFKHH5JJSWho+ndc5rdIaqqtbCur6lro4yHtfgln0AWJ4r3meqtsNN8bRyiN2HxxcPB+iy/BXUsLopbBNtY95LmOJwXey2fXmi7ZW2lpeZQI87eSQz3XzvURCGokiDtwY4gHGMq2p2xaLv2o4Hz2yhdLDGcOeSGj+q7Fozw7o9Pspp5o55quZv94G3LGffC594uXT4nU7qGKN8UNM0DYX5BPrjstBRERERERERERERERERERERFlUFwqaCX8ipliY/AkEbiNw9CuwaYszdU2autdFWsltsjQWb5Pmhd3+XHPK1+9aIv3h1W098oPKqmQkuc5rMtYB6g+q13Ud1qtZXalqpA34ypwzy4m8DsOByo7UFgqrBNHBV0s8DyOTK3Af7jPZYdE+kdVU8dYHspg4ecWHkhZmo5LM64eXYo3ilYOHv/U76qm10lO4vNQx0+6IlrYuS33PosSnp21laIoyItzgGtOSt/qdQ0lsgpZLHbjHVUQ2VEzx5jX8YPBWuyagfdqf8MqNtPFNUGSZ/DW5/bhZ9JQaYtOpKaKSudW2+WImaVrRlv0VmtktdJqNktknMVFHIDFO8bi7joWjsttutNJq+8sp6jMlUIB8KIIg1kjhzh25Rb6eut9xq6e/RxW6VsY2QU8eRLjtwccrYzqS0WKSioaKzGOEjfUtliBLiRxj1Wn6r1BE+Y19EwWuqeSYxTOwS33x0+i0WWWSaR0kr3Pe45LnHJKpREREREREREREREVUcbpZGsY0uc44AHddb8OND6ls9WLzK0QwPZgxGTDnj3Hos3Vkc9RVyG/Pq6WJ72mnZDUhrGNHUkZ6qLoX6H0xBNWV1R+MVVSRsZK3eWN+qyaTX8RgjpLRTGm8uTdEWtDWhvr7q/UeIdzpLyylqq+ndA8bnlwPyj291cd4jQ1l0/DhBJLRvYWtkBLecfToo+wX+WgvNbiOSaila4OyXFoOOANvVctrHB1fM+Nm1vmEhp5xz0Strpa6USSNawAABrBho+yx0WXRTUMYLaymfLk53MfghWHSBs5fBuYA7LeeQr8V2uME/nxVszJMY3B5yp3Tt2ilfI29XadsG0naPmdn1BK37w0t10rbjNd/PqZ7awlsEksnP/lUd4k6sqm6gmpWSwzQU7cNilZyCeq0101NLS0s1sqzT1DX/AJkUr+N38w9l03TOpNUX22viq6EVUEI8twibgnjrnv8AZUwUkGpIZaORht7aPOYXycE/dZMNrqNKXGhdR3N1bb3fNUMmYDsHseuFZ194lWmKm+Ctu59SCNzonbRjuMhcer73WVzXROlcIC4kR5zj791Jaavk9smjiJe3Y7zI8Bo5+4WZqHVFRqmV4qqgwSxkMiaRjIPXOFBVFG+11vw5+HqX4DgWu3Ad1XTXWpdI5nxXwjeSCwEbfYYXQbbptl60RNPU3xuASWAgNyf949SrFi8Iam6UJmfVjy3HDHtOR9QFE37wrvVmhqqpr4pqam5LgcOI9cLShC8xOlwNrTg8qhERERese6N4ewlrmnII7La9Oa+rbJXvrKiP46Us2MdK79IWzMsFu1bbqnVNxuELKg5d8ODgcdvVUaS8KINRUM9dPXtijyRG2I7sfUr2zWzTlqudVYa6v2uk+Rz2/od9+y6bDabZpfTMzrTG7yJBuMYy7f8ARZFou8rLLJIYyGRZALuv0wtbvWvK6024VFFQOrGyZLtwIcwepHouFXe5SXa5zVsrQ10ri4gdlJ6GmpqfVtDNWTvhhjkDi5jSScduF33/AKytJuqHQyXNnAxtcwjn7hc3vHh/cNY6nmutupRS2udwIlfhu4eoC22m8HtOeVCypYGuaMPLZDl/utma3SukLfHbHVsFDCMljJJsH6+6wqnxS0fQtcx12bM+Mf7Jhdu+h6L5+1deo9Q6mrbnFH5bJ5CWtPYKGREREREREREREREREREREREUjY7/AHLT1c2rtlU+nkHBLehHoR3XW7r4n6fvWmKU1kck0zHNFTTbtvmcc9OozyudV93gp77Dd9OUT6JtHtcBK7dznjg9ltV+vX/WDo/424jyrjRybIo4wGsOcZJzyueUduEl6ioKuVsAdIGPfkYb91O6tsdHpS7QQUVfFVxujyXxEF3PY9lH2uWmipaiobcDRSNbt2AbnTA/0CxTTww07XPeRUSHex7XjAb6EDuuqDUtvsfh5HbZ9PujnqoiGve1pDyf9oe60OoqrWykdC6GUmoG5jvMGA4HqRhYdOaGG4ZrWzxUpI80Qlpdn1C9FRLbJ2y0AkkYHmRge0Pw3sT7raGavfNO28ufWmrbHs8zc1oif0B24xhRF0vtZUXyCpL5W1LxskqWv3GTPB7f0Vm5XW22+ikoKNr6uqc4P+NlBZJE7u0ey1d73PcXPcXOPJJK8RERERERERERERXqOSCKrjkqYTNC12Xxh2Nw9MqmpfFJUyPgi8qJziWsJztHplW1P6XjpYaltdUvc0xyARFuCA73B7LoV+15cKKF1vrJRK0sBgmpH7QD2DlzzUFfWXeKOtq6wzSBxjLS/dj6eywJ4oKJ8Yc1lRuiydsmQCVZlr5ZGxtZ+WIv07SeFIRSWutq6MSSvgIGaiaTLtzldv8AqKvr3ClfUROgiOWGFuO2OqxLfe62mkdioI3t27nEnb7rcbBqbTFPp90FwtEE9W8kSTY5Oe/P+i1m7x2a4TRx2GmmZM4nex7st+xUNDGz4psVQ4sZuw8jnCnrxDYbTUxR0cUtZlmXmUlo59FDTfBywvmjJilL/lhAyAPqrMUEkrHvYBiMZdk4W2ac8NL1qa1Or6IxBg4a17sFxWPefDrUVhhilr6ZjGzPDG7ZA45K7zpi3UGjNF09PU1jItkfmTSucMbiMn/kvn++1NVNfq6uM8bm1O5zXvwd7c8fdQvlTS0/mtg/Li4c9rf811bwq8Q6ago32i6zshDRmGR/T6FU3emqLhdn1tGZdz3Oxg7mSP7YAUXe6fUVnigqq24zvDwGvhDASGd1i6ruGnKyw01NY7TJFOxu6adwwSB1z91rt1tFup6OlqLfcWzulj3SRO/Uw+ij3uqKaqhdVMLiwAhrz29FW58lyuhkpqYhznbhGzlJ4TVXLDpGxeYeTJgbfrjorlXZJKagirGTxTsfnIjOS36+iu0F2uYYIm1ThTxABzTggN+nddp0WzfV01LBXShjIPNwzIZz0GD0W5XzT1Pebe+GQuErmbQ8O/06FfOusNIXTTkw+Jjf5DnkRnGRj6rV0RFVHE6QOwWjaMnJwqVcFPK6B04YTG04LuwKtqSslguGoKwUtugMsnt2W8U3hXfqSmna6HzpWND2gSYZ7gjuoFl2vmnaipZPFNTxS8GOFxaxp+y3i0XLR9/oaaB1tkbVR4Jm8snLx6nutsNLdv7LzyUs0xkcd0IDMljfTBWDompoL5aqqmrH7akvxPGXEYd64W3R6ftslC+khe5wLNhcXbiAfquT698KKWx2yS5W+oe5jT8zX9VzC33CotVfHWUrg2aI5aSMhXX3WSou5uVWxs0jn73DoCV32bW0T9BxXRk1JT5h/wAFzsnOMbcLitz1zfbkzyn1jmRjo1hx98qEqKypq376meSZ3q9xJVlERERERERERERERERERERERERVMe6Mkt7jHReb3ZzuOVPtpGTabluL7sfiC8A04HJ7clRFMZJGup4iDJM4NALef37KXumlquy08FZcD5sEw6wuyWnsCoGJgkmaznBOOBkraaS0We16hp2XWoc+ie0Ozj5mj3x0W2XTW9uqdT0M7mD8Dph5GNuHyN9fpwobW2pNKTXF79P2qGXzWDdLIwtDXd8BRli1lT28shr7TBU0gaA+INAMhHTJXkmvq6nrC+00tLRU7XksiETXfLnIBPdRVZqGrr6t9XPHAZnvD9zYwAMdsdMLavD+kvF8v5ubaE1McLsBz2/ksefVYPifY5rPqqR8gjxUjzPym4aD3AWnIiIiIiIiIiIiIivU1HNVu2QgOfkANzy4k4AHqpa66Mv1lcwV1A+Nri0bxy0E9ASOMrAuVt/D7h8GyojqHADLo+mT2U1S32Wx6cmt0YgfNUPIka9gLmBa6yqmYf1bm5yWu5B+ytElxJ9SvWjc4A55PZVTNjbK5sTy9g6OIxlUIiK7A1mHudN5Tmty3APzH0VrJznPKu1NXPVvD6iV0jgA0E+itIuh+FGpK216kprdNJKaSoz+WOR064U54p65t14jls1BA+aWndkzdAwjrhc5pamWupmUMElRPWTnY5sj8sx2x7rAq4qm3yy0M4DXNdhw4OCPdJq3fTMggjMLQ38wNccPPqQsVbrou83LS14ttZWS7LfUO27pDua1p6nClvEXVRqNbQyUFwa6k8to8yIYBB65z1ViCv0pNFVR3KTz544j5Tx8rC4+y1ql+AtU/nSTRzB2SxzG7i1w6DB7Ki6Xpl/DBOyGk8iM7XNbzIfdW7QKAUNVI91S2uY3MJh6D1yohznPcXOJJJySe62LTd3ZYHSyzUrKoSx4MbzluD3+qy6bSt1utwgdS2yaOlfIHNMke3IJycn0XT6nXNn04YbaIHfiEbhG+OJuT+/dTVh1e66zuEtJVwNDsZkjwAtnrLbTXKm8uqjZMC04Lmg4yuJax8KxaTJNRPfMZDloAxg59FzsWevfWPpI6d8krASQ0dh3ViaiqaZjXzQSRtd+lzmkArxjITTvc+UtkBG1m39X3V2plo5KaEQQOjmaMSHdkO91jsjfISGMLsdcDK83ODSzcQ3uMptdt3bTj1wtt0bq/wDsvd4qptL5UD2bJCBnd78rtVDr2yPrGQ1Fc1sk8Qftxxz24XI9Y3eKfVdRT2OI1EUzuYnt3Av9QFK+HdS6hurrf8VHuf8AM+mkhwWyegXSL3qqt03HTQOtj5xMQwSkhrGk+q0/UVJUW65TPop2U0tcwPdFTAEuPfk9FsXh5erfBZp6d9WX1TJDuikfuePQZWueMuriyGOyQs2ueBI9wfkY9FxfqvWtL3BrRkk4AVb3TRB1O9zgAeWZ7q2iIiIiIiIiIiIiIiIiIiIiIiIiIikrReai0zN2tEkBcHPheMtcsm92isikFxjpRHT1PzsEbw7bn6dFjC4ufbfgtssj3u5Ln5Ge2Apem03c9N3u3S3Ohkc2bD2MhkG456c9uq2276TuljtQFxfQx094qA188o3yU5PIyfp6LXNfWiqs0dHSuu1LcKTb+S6EAEfUBaYiIt48O9ZPsr57PVVrqW31mS6Vg+aJ2OoK2TUNiparwogvFZcXzvZUl0Mzzlz2OeW49zjlcomiDXPdDvdAHYa9zcZVpERERERERERERF6x74pGyRuLXNOQ4HBBUrVaqvldbDbaq5TTUxk8wtecku+vVYslTRzNgb8MYixpD3sdkvPrysTcd27POe6qlldNIZH43H0GFQq4ZXQyte1xaQeo6q6Zadsoc2EvAJzvPX9ljnk9MIiyKVsLns3H8zePldw0j3KuXaopqq4SS0tMKeM4GwOyM91hoiKS09cam1XylrqWPzZIHbgz1HcLctR2m032nl1baKiNjGgOq6R/BD+4C0iWWJle91OWRsectcM/lqxKQ8FzpHvmLuSehHqrlBXSW6d0jYY3ktLcSNyOVn2+z0tbbKiuqLjFTvYfkiPV3qsEUddPTmSOOaWni/jAJaFtOgdN2u/x15vLpKeniYMVQPyxu91BXmzVOn61w2+bTSFwp6gs+WVv8wUtpjSVz1FIyso6L4qCnIEgkwxpHcZ7qEv3lsus0LKJtI6J5a6MOJ5yqIHMjtUxa0ea5wG4ZyB6eixn0r46Zs5Iw44Le4+q2DSenr1d2yut0LpIcgSgD9Tc9l0fxFqNTU2naV1tZ8NR7QHtjGJRgd/QLn2nbd+LXeKd0hhc8bviJJdzmkdTj6rstkmZSiQVNR8S5zgDsB5OOv8A6KTtmp6Wa41FsxI10QyN4PRZTq6glpnGoka4/paCepUHFpikfJUVL6PypZW7Sc4zz6heam0Yy+0NFSVb3R01M7IbG1v+ahB4ZafpqV74onefGXkSPILT6AgrR/7DWUsrKmW9HFOfnjZFtwfQZVVPDb9M2g3A09NLNy1rXv37x2yOxWjTCSrknqmQBrN25wYPlZlbDZai1yaXrILhTTSyRuzG9p4Znusiew1r46est1JUV9rjbgGVmBk9cK9Y/wCzsdxhnlrXUgpjvdvbl5d6D2CjbtdBRasdcrXWio8x24PazBGe2PVbBaNUz2TUs9fdKf4SOpaHtjMOS89iD2WbqzxEu7rgIiwTW0s3Nw3BII7labZ7g+svBfWVLthacF5LiB2A91uDbRXWOmhvttf5lbXS7IIpc7tp9lqeqtM6htMorb1C8GoOd5OeVrimqu02un0xS3GK7Mlr5pCH0jW8xj1JUKSScnlEREREREREREREREREREREREREREUlaQyuq2Us8RnLmFkQ3hgaexJWTZr3V6euE0bWQyh4MThKN7W+4Wd8FbbXJI+5y/FQy/NH8OeA4+v0Vuto7rV2+C80s9RPCx/ltJeS5mOmBnKvSV1fchLb7rcq+YMi8xkUjSSHjtg9Atdr4ayGYCshkie4Bwa9u3j1AWMiIt80j4X3LUNDPXSyx0YiGY2TtP5nGf291D3nSeprXTvjqYJ5KOB2fy3F0bc9wOygzXVIovgjIfJ3btmO6x0RERERERERERERXJWwtjjMcjnPI+cEY2lUiJ5iMoadjTglUoiIqoonzStjjGXOOAF49jo3ljhhzTghetkc1jmA/K7qFSiIrkz4XtjEURYWtw8l2dx9VbXrXOYctcWn1BUpartHQ0NdTStkeKmPa0B3APqVFKdsFwo4KunlqaN1XPDIHNaSNrmjsQvNXXym1BenVtLb2ULC0N8tvt3UUJYYiDHHvyzDhJ2PqFvGl/EWksum5rNWW0TNe1wD24yc+q0sXOrijqIKeokip6g5fE12A4e6qqLrV18UMFdUyzRQN2xNc7hgW8WzxQFjs8NotdAyNrQWyTh2DIT3x2VU9j07f4qi71tyNLUOafljO8SvA6+q5/J59JIYsvYAdwB4z6HColqZ5s+ZK527Gcnrhb94f+JMekaKWknpPNY85BacHKuVOpNQ+IlzloqJ7IKc5LWO6D2yth0D4ez0/wAVHcYjFO05hk45UtQ0t2N5ktszmQzQ4MTsHD8d+PVX6m3CigqrjXTRmoY78wxD5vQYz2UNWyx0NCytNfHUMkdtjjqCBsd1ySOih/7Y36CKKOaORzPP3B4ly1+em3PULo9vqHXS3RyV10lic1uHiAYDT7qdo7a2ngYwgSsxgyOPzOHqVr+r7NFFTOq7bRxmUuHxBa0H5PXC4Zf7hJXsFv8AIaHwzOLHNjw+XJ6kqPFsrYKeSGSExve3zDuk2/KPULFt1TFS1kclREZoA7L4s43BdFs3iH8XZ5rGW09HTAFsIcCSQTwOPRaRcrQygvb6d83xUAy4yQdwr1t05VSUrLu5rRQtl2bnOGc9shdBtGlKvVVdELnWQ5p4wIh5fIH36rbdR+G/x2l222jrnN8hpLQWN+fvglR9t0np7QtnZfKjy5qyGH8xjnAhx74HqojTV1drLXL782BwpqBnywAj5eOD6ZWveJuvpNRSstrKd0MVO47mvAzlaDLUB7XMjjbGwkHA55+qsoiIiIiIiIiIiIiIiIpTT1XaKK5ebeqB9bTbHDy2P2kO7FYs8VPK5rqPeXPLiYi39Azxz34WKiIiIiIiIiICQcg4RbPpeO2VFBVU1c5jpZntZEwg7m+rh9PRdlsWk7JYqEUVNVmrgqA1z3cbmnsfYKNvug7vcb38ZbaynnZz5hkY0OHGMA49FofiLYruxtPca58s72DyZQQCIiOgyPZaCsq2Ubq6tZHse5gO6TYOQ3uVsV3s+m4boxtvrJH0rwwguIPf5snsofUUdshu8kdocXUzMAOJzkq1LfbpNF5cldM5uA0fOeAOymrX4i6gtdCKFs7Z4Af0zN3fZbTbLRpjXEQqpg2gqnHEmx4buf7A+60/UekpLFVeS2qimLnYDA4bhzgLEOlL78X8K22TvlLdwa1ucj1UVJE+GR0cjCx7TgtIwQVSiIiIiIiIiIirhERmaJnObHn5i0ZIVLtoedpJbngleubtjaQ8Hd1aOypRERASDkHBTqiIiIiInVbNpSrpNNXyKpv1tdLA9mWtc3178rN1fcdOahqWz2G2SU72NLpsYaD6cLUJ4JKaTy5W7XYBxlUyMDCAHNdkZ4VKIq2zSsADZHAA5GD0VL5HyO3PcXH1JyvEWwaN1M7TV5jqHtL4CcPbnoPVdn0trql1NqFtNSUkrowwudO0HDT6KSFokZdquvqHTMkkefLLXZdsHTjoFgVFDbJqx1bV1c8oe4NETx8rce3crXNTV+mbbqqjoLhQSspHjzXOHc9uPRYtVqeGepqKmSnzbIT5VJHNFjkjAPRXI6avNlGo7ld3MipwR8HnyiXD9OSOT91qtx8W9UV1A2jZUNp2tORJEMPOOnKrsPiVe4aWpt1TUunNU0sZJIclpPusLScMkeo6mSpc2SanYTs3j5znoCsvxHlqamuZLWxinlY1rY42RbQ5hHUlatT0dRFbnXJjotgcYtrsE9PRURxNhMbntJMgDmvyW7eeV0LRlPpS4afqzd3NhqKY8zDpjPBz3KgX323QXiaio4HXCildtb5nylzuxx2wt71tqkaRpLcLZQfDVkkWS5+CCCPX1UFD44XptodSzUsMlQWlon6H64XOqm41dW97pqiRweckFxwrtrvdxsz3voKp8BkGHbT1Cw5JHyyOkkcXOccknuqURERERERERERERERERF617mO3NcWn1BXiIiIiIiIiIiLJt9dLba2Orhaxz4zkB4yCtpodbXSpnrZXXKOjmma0Rjy/l47A9lv2ktfVtr03NLX0pmjjdmOV8oG8nrg45WPcfEMXijknfbHNo2c1U0YDg3Iw0YK0+ksGlLxXUrKetrY5Jy50sIhLtgxxzhRV2p2WaXyaNm1x3R7mvIe8E8EhRsUTIbdVCZjmVGRty/HGeeO6jkBIII6hVSPdI8vd1PXhbXYrdpWrs1XU1t1moq6CPMUf87vUKEt9VRfEPfcxLN0LXtd82QV06TxS03TXO3VFtpKqNsUeydxHJHHGM89+VAeIOo9HXqZ0totsnxUmC+o/QM/TuoupOiDpqKClbVfirnjdK8/KB3ytUcz80sYd3OAR3Xjmlji1wwQcELxERERERE6nCqfG+N5Y9ha4diOVSik7lTWuOio30FRJLO9v57XNwGn0CjSxzXFpBDhxheJg4zg4PdAC44AJJ7BERXqWkqK2byaaJ0smCdrRzgKyQQSD1CIiqbG57XOaMhoyfZUoiuxMZNLFEBsycOcTn7q7caaOiuEsEFQ2djD8sjehVVfc6i4sh+JkdI+FuwEnjb2WPTu2TsJzjcM49FP3yyU5qppKASwQwwte8VXyucT6LXERXZ6WamLRNGWF7Q5ue49VaRERdC8L9dUWk55oa2Bzo6jA3sGSF1K/3Nl6p6KS3vmp4p34fVAY2j+X6rKjoPxER0vmRuja3h54JI4yMLRtfaPku1dFUW+CNhoothaM7pnA8AFXKqKOm0v5mrYaeGagb/d6UOAkf6E+q5Te9QV18rJJqiQhjyMRtOGgDpwoxFO6PbUu1BAYIjIXHY44yBnjK2DXmmtQ0raWormST7W7SWku4B4JWBdqenlsbauntxpGs2tfAQSC7GN2eoVMGmXDTfxr6xgeXbXQtPJaenKjnQtt9BLbqiBpqakh8col4YB2IVWlYbQ2+xjUBkipQCSW5HPZXdZX4Xi4thp5TJR0o2QF3Uj1K11Fn2WhhuFwEM5lEYY5zjE3LuB6K7e7K+0Ckc5wIqYRIBnkfVRaIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIssXWuFC2iFS8U7XbhHngFVNukwhliOdsxBkAOA7HThSVFq+4Ut0+Oj2RSGNse6NuC1oGOFv8AR6Bj1xBFd23yCWdrfnDOD0746HKhqfSlugramhu9LVT1skJNKWfKHuA+2Vp19oo6KqETaSSmcOrHuyeFGFrgA4tIB6H1XiIiIvWOLHteACWnOCpnUrJpp6e5SikYK2IPbHTYAYBxyB0KhURERERETostjTJFJVOrGiVo4a7Jc7ssRbVoXRg1hWTxOro6UQN3fOM7vssvXVlFlpaaNtREWuedsUI+UY4Jz15WrsLqmqj8lohnAAaBxuPqsSQOEjg/9WeV6ZZXxNhLiWNJIb6K4yCeOnFYz5WB20OB5yqYjLHKyUR7juyNwyHFVz087iZzH+skkNH6f+Sppac1VQ2Le1mc/M7ovWNqqV3mRF7HcjLTg4VuaJ0T8OzyM5IwqQxzmlwBIb1Pom120OwcHjK8XuHAZwcHv6rwAk4A5Qgg4IwUXQtL0tguGjp6eKkkN8y4xzcgD79MLT6KgAq3S3CGY0cL9s74xnB+qzLNRWiqr521PnmmwdjmA5Z6Z+qhqmMQ1ckbQ5oa8gB3ULpFl05aqizy1F5r31kzqbzYnRuJawNHQrnM0HzyujBEbORu4OCqnUEzbc2uJZ5Tn7AN3OfosZVPlkkxve52BgZOcBUoiIgOCCOy+gdDXi2XDT1Lb6eaYxiMbmvA/wAT+If6rKkZTQGSGBz9/Icd+3YT6LX67WNx0hpl0lPQh80s7ovMmfuxjv7rkd5vlxv9c6tuVS6eV3GT0A9AFgIikLLfa6w1raqhl2vBBIIyHfULaj4n366VpFVGyoZLH5ZiY3HHXj3WfpC33vUFFXOgpXvb5m7dMflLc5I9yseqqn2qFkTZqSVzGO81jm/MCM8fVa7qD4OcRVMdw82Xyh+Xs6c9MrIq7w646VjpKq3t89p/Jqms5eB1C1hEXSvA+CkqNU1TKjYZPhj5bXdTyM4WJ4q6buVBquZ+6arpnRCWNxGfLZ0wcehytAREREVcTY3PxK8sbg8gZ5VCIiIiIiIiIiIiIiIiIiIiIiIiIiIiyKSvq6FxdS1MkJPXY4jP1W3u8UbzcTRw3PyHRwOaPOZF+Y0dyPdSWtqG21FrorpRXKOpnqSQzL/mAPZw7YXP5Ymw1LIZp/Mjb1MZzj6LHdt3HbnbnjK8We2x3R1AK4UM3wxOBLtO39146y3COSNstM9ge4NDiOOuOqvXeym1yOY6Q7t2GxuHzEY68cYUbJDJFjzI3MzyNwwvHMewAuaQCMjI6rJFUzc10lKHMEewNJOM+qxUREREREREWRQ101vqmTwuILHAkZ4d7FbRqCthu9My6udGI3n5YAdoY8DnDRzgrWiJ698s5a9zgBy0cD6pAwVFcwzOMkYwZXDs3uthvtVbWXqn/AInGGSLy8yRg5J4JCjZKIAOc+OZ1PDkNdsIbuHXKn6q3WWus0U9PcmmtGPlDS0MwO37KCtV2qrXJVxxeTVOmj8vD2lxOfRSdqdb7ZMJ6prJJwC6OlacgAt5yfX2U7pC1Ul6Z5FM0Pjmy6aR/Bgdn17jHZW9TaViobm59QXXBgDYotr2tA/+FC2vSLro2paXRUzaYZewyZe76f8AJYt5sVHZ7TTVVLdYquWYkmIcGLtyFBRhgpi9xj3B2QDnJ9voqmVs0UkRIaWxO3tjcPl/ZSNlgF1vLCyWKklGZNzxlpd1AAWLdaarjrPPrY8GoJeC0Y3DPUBZVDVW+iNRM2m+Iikb5YZJ+pme47LIt2o47NHLBFbQXl7XNMjydvrx7hWr7X1TJ5Y2CCCnq2iQwwOy0Z9fdePpjbKG31UTiHTkOe0uyXc+ncLEusM01xqpfL2YduII2nB9lPUVTX6Yt8XxUbRbbo0eYxrsvLR1+mVrl1npqi4yyUbHsp84ja85ICxxDM6EyBjjGD17K2iIiIi6T4TV7HmrtMbWiteRPTvc7GSOo+4XYKVlI61Oa6hfL5jS9+5mOfTJ7rUfEO+2S2aPbQzUAdLVMIgBAJZjvnquCHqiKuGJ88zImY3POBk4XkkbopHRuxuacHBVVNIYqhjxI6LB5e3qAumaO8RoNH2WSmO6rp3VR2AjD9pHJ/dQddqCkr5ZaqGF9RE6Qve2ZozEXHtjqFVcdC3ukp6eoihM/wASwOjiYzc4c56dgsizWeup6f46qnbSvi80PiqCMcjs3stCecyOOc8leIs+xXSezXmmr6eZ8L4n53tPIHdbyzWV8q7x+NucLlSRO2PZIwEbMYPyjlaxqa3b2i901K6Gkq5HbW7cNZz0C15EREV/4yT4AUWyPYJPM3bBuzjGM+isIiIiIiIiIiIiIiIiIiIiIiIiIiIiIikrNX0lJUbK+F81LIQJAw4cB3wpDUsen6qsmm0zTVMdJG1rj5uTj1z6c+6p07pGfUVBcKqKtp6b4GLzC2Y43jnp+yiLdC+e5U8TGB7nSNAaeh5XZNV3x9JTUlmjjovhYow+WBpOcjBwMdVB0V4uWobDUWqnsjBDUPy6c9Y+euPT0WdR3LRemK+liuNrdPcGN2Ssf+ZsPbrwsDWmrbBqO6UDm0EcUFBKWysfgOlHoNvZYWoY2V0ssdJRg/DlpgYxm6JsWO7vutPv91Zdq8TR0cNGxjAwRQ/pyOM/dRiIiIiIiIiIs2zR0813pYqucw07pQHyfyjuVvOudPUFndDDZTJJRzQ7nSF3H29T/wA1pZo6mgo5ZJqXcJAWbjnMfuqKMQsfHvqdhc0fMWH8s56hXq+tke9tvZWGSkY7IcWlu4nqSsq2SRyms2VxpGsjBjY5u8ux2BUg2gt0trp6x1XEyrmny0s4wOnPdXn6SurZI7pDCyaIguc57+uemT7ra9LtNltdXBRywfOAZwXDewnrs9Qtaut4s9NfGQU1HLJEZvzg+QhxPQt9MZWTbn0VHUmtNVSROy9zIHOO5mD0PZx7ZWvXR7dQ1E88EEUUjcyO2gg46YI6f/KhnUJjp3SyzRsIxhmcuKx3yPkIL3EkDAz6JHI+J4fG4tcOhBwQs+3UtbdqhzIpxvijLsyPxx6BYZlmijfTFxDC7Lm+4VVVHBH5ZhnMpcwF+RjafRXRSsmpg9oeyQNyNwyH/RbbpTSsusYHhs8UBpG/I/o4kdsKIuFGam+vN2riyMP8p8riC7IHoOypi/DwJJKu5OqH0oBgjcCWSe3so2pcyS4uko2NkDxu2NZw3I5GPZYrjMxgjcXtYfmDT0+qtoiIiIs+xXKS0Xyjr43lhgla4kemeV9SS1sElpdXguNOIhMxzT2xlcN1ze26vYDT7ppaSUtjbE35Nh7k9c8LnxBBIPBCInRF6zb5jd4JbnkDrhS91oWCihq4BiAgbWt+bb/xHsVH0VY6imMjY2PJaRh4yF1Sx+KNPb7IysrY2T1sLNkTA7nHTGOy0LVWrqvVFc+eSKOnjLi4Rxj19T3UAiDkjKzLg2ijeyOie6QBoL3u/m7gey33wl1RTWU1tFPC2V1QA5jdmS7HUDCydZW+7akpqutipJKC20+JaemkwzP8zg3/AN9Vy0jBwiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIirjnliY9kcjmtkGHgHhw916+pmkxukPA28ccKU0x8XJdBSUgjD6oCIySNyIwSPm9l0G52CSyaloYLlNNWbGAOmoxhxaezvpg/uoTV2rny3owQCWipKVpgayHMckgHILvutINRUVFaJ3OdNM52cv8AmLj7+qtzPc+Z73gNcSSQBjBUnS6nu1FRfB09SWQ7XNIwOQeqiTycrOrKKCCjp5op973tzIw8YPsrMlBUxUsVS+IiKbOx3rjqsdERERERERFK0t9uTqqmD6nzBEPLjE3zNaD7KUvkEljuW+eqhrvOAkDI/wDCyeoIWVbfwitnipnlsMjo9hj/AFZOeOfopu76ddU+ZfmUuae3sa0NjhwHkeq9n0pSaqsFHPY2tbcZSSYGHAaP4slSWntCWxtTGa6eOlBBiDJXAPLx+rg/QrotZWWTTVHRWuOGFzKlwhZECOeOpWo3jw+bcphdKV0NF5A+VsY4e4Hnd7cLntVZLldoK2qpaeMx003mSkDueuB3C1qnNFBUCSdxqY8FoaSWlpx1+gK8dTSwVcoMv5ZHL9+0OyMhWI4oXOLX75PlLi6PnHHRUMpyWCR7hGw52l3dWVdppzTVDJg0P2nO13Qr2Z8UxfKMse52dnUe6tyRmMgEg5APBysqmrJA5jHeZJggMYHcdei2yiqYKWiqJA2anrpS47aQ4H2+mCtOqZIpHlzTK57jlznnqVYV2mLRMN8rohg5c0crwzyHOXl3y7fm54VtEREREUwNW35to/CW3OcUeMeWHdvTPotyom6bp/DqCtpZJJLgxwFSCcCN27IyPTp+657cKmOrr5qiKFsDJHZEbTwFjoiuU9PNVTCGCN0kjujWjJKuUdTLba+KqZG0yQPDg2RuW5HqFuunYn6ptF3NZGPKizM5sAwQ498dMBQ2otF1Nht9NcBUR1FNVDdGWdQPcLW0RACTgDJKmKrTFxo20bZoSJa0B0DQQQ5p/wAlGy0c8NYaSRm2ZrthaT0K2ClrKHTQoK2im825se74iN7MtZ24K67dtTadr9Hi/PldI0QmJrcjex5GOi+fpHB0rnNzgkkZVKIiIiIiIiL1mzeN+duecdV4cZOOiIiIiIiIiIiIiIiIiIiIiIiIiIt78LNM099vJqJ6wRCjc2Qwn/agc4PsunVPiDpunZVQV1O+kmcwlu5g+cY4LSFwS73CS4Vr5HPc5gcdm4c4WI54EgdECzGO/OVQSXEknJPUor8sEgp45/h3Mid8of2cQrCrE8waGiV21oIAzwM9VdmrDNSQ05hjb5Ofna3DnZ9SsdERERERERFUJXAkn5uMfNysyGup6emexlIHyvaB5jzktPqFPW7xGvNt0zNYoiwwy5G9wy4A9VbovEG8Wykpobe2CmfANvnNZ87x6ElQdZdq6vrX1lRUvfM95eXZ7r115uL6iKofVyulhIMbnOztIW92nxfrLdZRRSULKipe8mWeRxw8H1Cl4rvZf7NNpbTXshqKyo/vgDDh27qB6ABaVqOCyWO/CGkhbWU3lncS4/MT3+ygfMp3xVW1haSAYw85wpGiNm/AZ48SG5yua2I5wGjuo2ogbT0+yTJnbIW8PBbgK06MyjzI4yM5+VoOBhURRPlftjjc8jkgDsr0cTZ6lrhE5kTn7QG88+ilrxD8VTCcU0MLoGNZ+V0OOufdQflSsLjtLSzBPsrkUsjyY/MDS85L3OIVuNrHShsj9re7gMq/8DL5ZqIm+dA14buA6n0wvKmFralwe3yMt3BpaRj25WMiIiIiDGeeiu1PkCY/DF5jwMb+qtL0OcAWgkA9RnqvERFdpqmaknbNTyOjkb0c3qFNWp4vt4pLVVThtPUSNa6R7QC0njOVv9ms1doHWDbRDL8fa7wBC52AA5xBwD6d/wB1gaj07Jpeqq6Wvr2RUtVTPMETSSOvABK5giqjjfK/ZG0ud6AKcoaiksULnVVF5lxBa+BznZYB7hW6S4S3W9RT3CZ5jiy4BrgNoHOBlYdzr46upmkihDBI/duPVYKq8x/l+XvdsznbnhUoiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIikLPQNrpnA5e6MBwhaCTJzyAtqFNPpWlfUPnfT3CZvNLj9EPoT2ytTu9xdc651Rl+3ADWvdnaPRYT3ukduecnGF4hBBwRhFcdUzPgbA6VxiYctYTwCraK9SUVTXSmKlhfK8Au2tGTgKy5pacOGCPVERERERERERERFW6F7ImSkfK/O0564UrUUlRbrJR1D4WN8+QyMlbJyQOxCjKmbz53SDIB6AnOFQwsAduaSSPlwehVwwP8Ag21AheGbtpk7E+i9p6p1NkiJj9xBy9uehWbQU8t1qWU9PUthllccscdrBn0WK/z7XXyRtkHmROLCWnIPr9lI2yyVU1E65lg8r5jGQ/GHDvhT9q01dLxa6i4wvh+ADvzxNIMk9XOHYKPu+iKm30fxTZ2y7nAtY05JYe49VrtRTT00bQ9hEbySxzm4Jwrbnt3sMUewtAzk5yfVTFuq5NP36CqudIZWZEpgzgOzyFd1nqSDU93FZBRtpWhgbtHda8iIiIiIiIiIiuQTugeXMxkjHIU/DdZq+poaajdMwsmbIZHPJdG7pw7sF0Sh1ZQ3DUL7FrMUs0EDT5NS45JPbJC5prKltNJqaqisk7ZqLOYy05Az2ysG02w3SWWJr8PZGXtYBkvI7BZ9TcrfRFwtdO6J7oBHKJW7ju7keihJJDI/cRjjoFVDTzT7vJjc/Y3c7A6BW1epqV9V5mxzB5bC87nYyB6LKqnWo2mlFM2YVwJ88u/TjthY1RTNgiheJ45PNbuLWnlnsVYRERERERERFX+X5PV3mbunbCoREREREREREREREREREREREREXX9I2KlGmorrFHTxVVHHu3RP3PkJ5/fHZaJrC/S3W81UhJImwCXgbgB0HstbRFU4Pe3zHZIzjJVKyae3VlXBJPT00kkcQy9zW5DR7qzHBJM/Yxhc7GceyzHWsmjfVx1Eb4WEAk8HJHTCtUdTJSVDJKapkp3OG18g4wD1W0aSpNNufVVGopnzMLC2maOryP8lC3MUFXWsp7fTujc4gBzjj7EK3eNO3CyvhbVR8TM3sLTnIUe+mnjzvhe3HXLVQWkdQRleIiIiIiIiIiA4I747FZctW+sl2uayNjsAAA4Z9ArcLKdzXCZz2YzhzRkE9gvIGF8coD2N+XOHD9X0VTxNHRNY+VzWF2REc8+6smR5jEZPytOQFSCWnIJB9QqpGSMcPMa5pcMjcOq6Lp3S3w9h/EH1WKsRGSKnlGWcg44B5yFDR2653GEQUjqqKkZEH1LSdrTzzgd8LJptRssmoKSkfLK6iph5UjSOSM8nosXxAutlud4jlsjXMhYwDaW4GVrMj5ZXmqdtDtw6YH9FVX3CpuVT8RVSb5MBufYLGREREREREREREWwab1FDZqOupX0ccslYzY2V/8CxrWygF4kZdJPMh2uG9mTl3bCqqdO1FLvkqj8Ix0ZlhbNwXjsPqo+nlrbbIypgMkDiPleOMgq35U0zXT7S4Zy5yyW2erdGHANLi8N8vd83PQ/RTdBebfaNJXK1SUzxdKh+wyYBAaO2VC0M0LaWeGWiM2/B81v6ox3wsRr2NbI3y927hrieWq2ivQzsjhlY6BshkGGuPVnuFQyRrI3tMbXFwwCerfoqFXDC+eZkMTdz3kNaPUr2op5aWofBM3bJGdrm+hVtEREREREREREREREREREREREREREREREaAXAE4BPVb+91TpSx0kW+GalrR5kb6d2Jt3bPstEnErqh5la/zC4l24c591ct9RDSV0U9RTtqI2HLo3HAcqKmWOaqkljjETHuJDB/CPReT+T5p+H3+Xxjf1XgJhka4FrsYd6heufG+N5c0+a52QRwAPopW2aquVptNTbaZzBBUgh+W8/uo19ZLLtEjv08ZAwceiomMYkc2BzzFnjd1R08joGwEjY0kgY7rJdTTSUEVRHT7WMdsLw7lzj04V+l+Kpr5G6rpnSzNIyx7cnpxwtthtLdR1D81DY5qeLe5s7g35evGOMYWBS1kEscjI4jVOZM0DzDnPr35HCmtZSW3Utopm2mggpKmjBE2C0b8DnGFzyS21sVIKx9NI2nc7aJdvyk/VYyIiIiIiIiIqoyWyNLXbTnr6LZaqyUVvpAfiH1wkjEm6H9LSf8Akt2vFt0VT+HENRTOibcPLa5jg75y/vlc1buu3nVdTKwGnYDs4bvHt7q02hZVxB1GXukaPnYRySTwB6q3UxSxU0LZImsxnkD5uvQq7VGaWjBqNzpoyAS4dG44GVP26+1Q0v8ADCSnY6F2IgeHv9c+oV213+vipXTVDYJIqFpG0SY3ZPTA6qzVS26MPvDqrz6uqb5kcWwYYQRw4FIpjqmqFVMyjgeHBkkQGwPb14PrwozVdRSzXgsoofJghYGMZkHHHqFCoiKpjWuDtz9uBkcdVSiIiIiIiIiIp6hv1BT0UFJNbGuaw7pHtOHPdng59lMXq26k1TT0VwjYaqnmJZTRM5cwD1AWq3KjuFtmNFXxyxPZ/s35GFiBzgCASAeqkrNf6qyuqDAyOT4iMxuErd3CjXOLnFx6k5W5Utomi0M65Pkjgjlyxro3AOd7OHdavH8L+GS7o81G8bXbug+ixFnUtxiprfLB8JG+Z7stmdyWj0WCvXMcwgOaWnGeQqpZXTP3ODQcAfKMKgEtIIJBHQhelxc/c47iTkk91XsfNKdrA0nJx0Ctr0tcGhxBAPQ+q9kDA/8ALJLfUhUoiIiIiIiIiIiIiIiIiIiIiIiIiIiItu0dTUN6gqrXNBJJc3M3UcxkwI8c4Cjap0sFwqqYSyPcwZ3bQXlzf5ioo0lS6l+MMTvJL9vmY4yvJafZN5cb2y8Zyzp0Vp5a52Wt2j0yvFcMJbEXvOw8bWkH5h6hW0RXqeSBhPnwGQc4w7HbhSNW90j6YVb3xwMiADmNHXGR0WNLI/Msgry93ykcnLv/AIVLLi8wmKYvIxgOa7BH/NSNp+CdVmVtUadjNhcCBkjPOB3U5NHSz1dSKSDzCMlgzgvx0w3t1W4XXSUx8KZjLJLGaYeeISWhoPf7criyIiIiIiIiIinLZV3yW2SQ0AmfDE0hwZHkbT1yVFzEjZK57HbiSYhn5fZWCcuJAwD2CkYbtNRxUjqaBkMtO4ubMBy/6qUuuqhcrBT0BgDqlpJklLBzk84Wuec/y3R5+VxBOfZX46p83w9PPK1sMR+XLcgK7c6eWmrHBhGyYB7fL6EfRZdrkc9s7pJIy8swWTNHzDIwAfVbPYbxpq1amh+NoI3BjSJJN2Wg47D1Wqaoq6Cv1BV1Nsi8qlkeSxuMKJREREREREREREREW7+HOvW6SuR+PZJPRvZtwDkx+7V0S7ap8MtWhn4m5hlcP1vY5j247ZCrqfDfRNbHQUdKYmPePML2T5e5i1fWPhJFSxvm06587mvDfJLwTyuZ1dsrqGd0NVSyxSNzlrmkdEdFcPhzE5k/kx4cWkHDc98LGLXAZIOD3VTIJZWOfHE9zW9SBkBUOaWnDgQfQovXPc85c4uIGOSvEQHByrslVLKSXEcjbjA4Hsvah0DiwQRloa0BxJ/UfVWckgAk4HQIq3yl7WNLWjYMDAxn6qhERERERERERERERERERERERERERERXqOrloaqOphdh8bsjnqtoitk13qIrrNSGKGoLnvliHyn/AHcdlrVTNUMa+mJeyASEiM5wCsZZlvZTufis3MpifmexuSDjhUR0E07ZJYG5hZn5nEDgLKbLNehFSyyjzomhkAOA3HoSsGZr4c08kYa5jjk91aRFlUDKaaVzayYxxhhIOM/NjhYp6q9TRyyOcYmB21pJz0AWdQ0u+31rXwNbLGGua9+Q4HPQBbRpix19VUQmOBhdTMMk05kw4tPZea41vFdKKG12iapipm/9oY53EjloiIiIiIiIiIi2TTOsrhp6iqqGjhjkFWMHc3JH0UdVXKlqfJD7exhjjLXFhwXu9SoxXXbZjHHHluBg7ncZVVCJjWxNgeGSOdta49BlSlfpu6RslqW07JIon+W58B3AkDqouZg/KJidFkDcSOD7qTtt6fabsJYmRVwaQ1vmM4x7BZ10qKushlrWxx07InPaGvDQ4gnkY9uFCW23m5zeSyRscnUue7Ax/wA0utAy31AiZMJeOSB0PosJEREREREREREREREVbJ5o3h7JXtcOhDiCFIW/Ut5tlQ2eluE7XA7sF5IJ9wqbnf7pd5/Prat8j8EZ6cHqFbiulSPNEs8zhIzacP646ZSCf46eCnranyqdvG4N/SPXCyJrs6kp5KC3vLIC4FzxwXkd1Fve6Rxc9xc49yvERF6x2xwdgHHYjhedSsyorIHU0MdNT+S8M2yuznzPf2WGiKuF7I5A6SMSN/lJwqD1RERERFVHG+V4Yxu5zugVJBBIPUIiIiIiIiIiIiIiIiIiIiIi67oTXlsi0y3TklMG1Tw5rHOHykkcZWjX57LnK4ShlLWQEMdFtx5pz1z9FF11oloqZlSZGOY9xbgOBcCPUBYkhg+HjEfmeZz5menthW9xxtyceiqha10gDpPLH82FdlqBUsc+oke6YANZgDBHusdXaipdUCMOYxvlt2ja3GfqrSy2RyGndCySEsc4E8jOcK1FthfHM5glaHfMwjj6ZV97PO8yWFjAZDlsTCSWhTtjD6uqNPIyVz2Oa92XA4GR9zwtn8SKix0dtpzYK7bUTu/vLI3cu47+i5ciIiIiIiIiIizrTUUFNUSPr4JJm+WRGI3bSH9ilO22fBvlqJJXVIkG2ID5S3vkrHqpopql0kEIhj/hYDnCtPeZHlxxk+gwvOi2jR2qzY60QVA/udR8k7sZdg9wsLVkFDS3iSG2VctRSHD2eYCMZ7LGttFV3GsY+BjdzHNGAO/bjurt4o66OWaStmJma4b43cOzjrj0UZTsbJKGvlEQ/mPZXJms+FicJ3PfkgsI4aPqqWTghkcrQ6NuQOORnuvKkQCoeKZz3RZ+UvGCR7rKqKSKmt8eXMknlO75HZLW4WAiIiIiIiIiIiIiIiIiIr4fS/AuYYnmp3gtfu+UN9MKwiIiIiIiIiIiIgJByDgoiIiIiIiIiIiIiIiIiIiIiL1j3RvD2OLXNOQR2V6qqn1bmvky6THzPJyXFS1vsdWbXJc5XtbSRvDZWF3zEewVZsBu9bOyzSxy01PGXhzyGux7qIa58MjJnUzXMj+U5adrj7qy4BzXSZAJd+kBetaIyx8rdzHc4DuVlWh1Ka5kVV8kL3jdJ3YM8kLJvVspIqiqntc5moopA0OeRu5CwRCJaaIRyMMmXZZjBA9z3XQNO6FintdLX3Bwgt8jtss28ZJPH254Wqarttutl5lpbZUvkpN/yFxz9VbjoDRwMq45ZI2zHy2SFvyu9SCpK0XE0XksjihqKnzhtkc7a7jsc9uFE6plM2oKqQxRxFzslkeNo49lEoiIiIiIiIiIsplTTxhuKUPdsLXbzkE+oWKqnyF4aCGjaMcDGVSq5XROLfKYWgNGcnOSpGwRUj7jG+vGKRjg6WT+UDssrV76apvktTQNkNK5rdjnjtjhRdG+d1fGWVHky7hiRzsbVPzVtOzTz53V3xNwknxMxwyHNHqVBU9XTC5sqamka+Hdl0LDgFZFyrW/DmhihhbCZPNYWHJaD/DlRazmUDH2wVTHl0ofgx7eo9QrlHUPjM0xiYBGzhpbxyo08nKIiIiIiIiIiIiIiIiIiIiIq4oZJ3bYmOe7GcNGeFQiIiIiIiqjjdISG44GTk4VKIiIiIiu01R8NIX+VHJlpbiQZHPdWkRERERERERERERERERSVquQp5WwVJc6le4CQDqG98K3V1MMNzmdbzJHTOdhrdxBLfQrZPxh1308+zUVJDDQwgyufLw5rvTd3WBHqKhZo+Syvtkbqlz9zanjIWuK98N/c/ifNj/Xt2bvm+uPReBjfhS/zDu3Y2e3qs62VUEZDp7fHUiPHGSCR9O62vT0n4hRPtT67yaZ8jntgkJw0dgB2Kia+1yRQQGnkE8rZPkD24I59+qlKjRupKgweZQTOimzJGHDbG0kZPA6LBis/kVM0/ltMMDcPmZuOSOpz2OVqk8nnTvk/mcSqERERERERERERVB7RE5hYC4kYd3C9a0t2yPYTHn9/ZeSuY6RzmM2NJ4bnOFUyV0cT2bGkSY5LeRj0Kv1lRTzBvwsLoMgB8YOQSO6ntLtpreJbpXUr6iCmLBJTux8+T6FVXttu1XeZq20Nit7DgCCVwb26hQElDVUbY31MT200j+H4O1+OuPVWq2aCeqc+ngEMZ6MByrCqYA4ObsLnEcY7LZdI6WfqCrdTvrTSsa3dIT0aO2VRfZ6WlhqraxzJHMlDY5If0uA7rW0TacZwceqIiIiIiIiIiIiIiIiIiIiuQTzU8m6GRzHEYy044KuV1DPQStjqA0Oe0PG1wPBWOiIiKqJ4jfucwPGOhVKL1p2uBIBweh7rIq56eoBfHB5MjnZIaflA9AsZVM2Ydv3Zx8uPVUoiIiIiIiIiIiIiIiIiIiIiIirge6Odj2AFzXAgHosiu+KqZZK2aENDn4LmNw3PolDEZg+N1SYIyRv9MZ6quvpJKSniBfvjc5xjOMZHr6rBVUTDJI1g7lbNLUupNN1ETrXTgSPA81zSHN44wD69VXom1fGyyzeWx+0YLi8AsHc4PVdNsWnrYbi2V9I7cwAmdo259MjoEumlI6DUTLiwGJjw5xBYXfQeyz2y33Uun3NqIZ6eKJzsOaza5wHQjB5C0TUV8g0zbKu2UlNFJPcgRM5/wCpg/4exXM0RERERERERERFchY81DGNj3OJADSOqqqKaop5nwTRuY+M5cwjorKrfM+RrGPdlrBhvsFm26kY+oMhc/y2fok28F3YHKyq7UFxuNU+qc2MOYwNOxoAAHQ4UXLOHZ2Zy/l5IHX2V2outbVUMNFNO58EH+Gw9GrERXqV0rZCIQC5zSOnQd1N6cnkpX1bW1ogMsZYHHpJ7BRl3nMlSIy3b5TdpHv3KwVNWD+z3w1w/GxP53k/3Tyum/3VubUVTPpuGwuhpxTwymVsgj/MJPqVEoiIiIiIiIiIiIiIiIiKoOaI3Asy49HZ6KlFU0h0jfNLtuecdcL2byxK7yS4x5+Xd1wqEREV6qo6iikbHURljnNDgD6HorKIiIiIiIiIiIiIiIiIiIiIiIiIiIr9FJTxVcb6qIywg/MwHBIXtTUiR8jIN8dMXlzYi7IClNL2SmvFROaurFNFTxmQnjLsdlg3esmrKzMvDWDEYxgbe3CwVOQaYvMmnZLxHbXPow4Dzx1b9l7Z7fdL1WFknmOjA2vfKDhuOgz2K2q13+itUM1BHp5tVUNcW+ZIc+Wc4zwOVsENfe7WGXStpJBTlzN72M2sIHqVs928VtMQ2R9RFUiaqLcNgaMuB+vRc/t3jXdKK2yUr6SKV/PlPP8ACD6+q55dbpVXm5TV9Y/fNM7LisREREREREREREToVfkrJ5KltQ5/5jcYIGMY6JV1k9ZUvqJnl0kn6jnqrCrgiM87IWkAvcGgn3U3cbJX26qZZoJY6t82H4gy7B9CsuOkgscZpaiGaWtkyHx+WCB9Ceqi47LNXVr46WN8bDnZ5w259ljGOkgpZ4Z2y/GtfhhaRsA75WGizaGoYIzTiBhkeTtlzgjjp9Fcp6atoiKp9M4xMzkO4BWBI8ySOeerjlUoiIiIiIiIiIiIiIiIiIqgWeW4FpLz0OeipRERX4pIfJMUkWXE5Dwefp9F5U0k1I5ombjcNzTnIIVlEReue55y5xcenJXiIiIiIiIiIiIiIiIiIiIiIiIiIiIrlPEJp2Rl7WBxxuceAvaljY6l7GFpa04Bacgqa0nRWesqagXmplgjEf5fl/xP7BRt1t09srXQTNx3bzn5eylLfb7fPDSUxqo/iZpRtfwGtz1DifRTV2v11sJZpeGvZ5EZbvMTsse4nOT7K674y3WuvtcdxFV8S7zJXQu4aeMDplexU7YmQVD5WwvkjIfG0ObuI6fXlbdQ3GW6eH92ttVUbKimjcQOjcdRyepXED1IREREREREREREREXp2bG4B3d89EJZsAAO7PJzxheYOM44WXbqX4mrEZc5hxuBDcrsOhZaGx0kmpbjmYn8gyRs+Vvv9eyxdS3eHWtV5tuoX05pJQ50jwA846HHdapcddyR2qusjbdHtlkJEshy5h74+60gkk5JySiIDg5CrfPLIMPle4DsSqERERERERERERERERERERERERVwxGaZkTSAXnALjgLeb34eVNDoinv34g2p28PY05DATxhaGiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIilLVRxS0VZVmrbFLTsyyMs3b8rAjYMec4BzWuGW5wSs6Sta5vwdrjeyOfG9jsEl3sVYqqe4U05p6lkjZHgDDxyR2WXZ4fh6h8tTQvl2NOASWhvusmnp6aqc2qqpHsndnY2To9wPAJPbClKF8lLX/ETzOiif8AM5+Nu7I7N9M91uei4tO3ClmbeLoJnRMJa6U7BHn0PqtCv+onU9JLYLXV+dQCRxMu3DpOehK1VEREREREREREREREVxtRK2B0Ad+W45Ix3WTS1lTTl1UGtkG3y8vGcLbLdqKg/s8ylbRSQviy7JmIjkfjuFd0e2kv99cy+XCWGF8Z2GB21uepBWD4gvtlPXRW20vhmp4BxM0ZeT6F3daeiIiIiIiIiIiIiIiIiIqo5DHuw1p3DHIzhU4wiIiIiIiKuKJ8rtrBk+voss3G4x2w0Xx0nwr3cwCQ4yO+FgoiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIt80N4bz6utVRWRXCGEA7Awt3Oz/AKK/NaJNKacu9vnqre+dztro5GZkx6tK1K20lZRyU90jhZK1rtzfm6EdyPRbJqXUn47copKgsZVxbQwRMD2O+6nbvbX3DQtLJCaKWqEg3+XkSn2K1nUVouUFtt8D4HENBftLAAM9s9f3UNTXCeaaXzpHhmzZ5bTkAdMAH/RXbleKV9pbbIKHyZIn8zZwXD0IUEiIiIiIiIiIiIiIiLY6PQd+uFoZc6KlM8LgSQ3q3H1UGykm+L+HfC/eDhzAOVfpIWurTDHBNI9xxEwDkn3C2Si03DsmpK/y6F0jvlfUZDm47e2VrdxlMNc+OF7AIvkD4uNw9VgkknJOUREREREREREREREREREWRbnxsuEDpovNjDxuZ/MM9Fs3iBc7JX10EdntvwYhjAk4A3H7LUUREREVTnNIbtZtwOTnqqVcp2xvmDZASHcDBxyto0zoS+36SZlM10VM3iWUcj1A46qCvEMlFWvoHhv92cW5aMZ91gIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiKqKGSeVsULHSPccNa0ZJW+2K4VehbFUV8U0sVXUflshkbjae5wtQqLxPXVNRU17RVTz9XvPLT6hYTJZWAtje4B3BAPVZjnPoIWNLz5jvm24wWfutr0jqy32i4U1TUUznsidlw5OCepPYrf8AU/iZpWsoYD8M6sYJAXAs6D0XJ9TXm0XGsmfarY2mje7LSTyAteJyclERERERERERERERERbZb/Ei/WyxG0U8jBCWloO3kArXGXGqZOZxKTI45Lnc5VyK818NbFWMnImh/Q4AcKq73yvvlWaqvmMkhGM9FgIiIiIiIiIiIiIiIiIiIiAkHIOCq43MModNuc3vg8lUHGTjp2RERF7GWiRpeMtB5C2LUtx05WUVFHZre+mmjZiZ7j+orXxK8QmIY2k56KuKCo3B7IXHHPLeFchhiZXRsry6OInLyzkgLbLR4iVek46qhse2SklOWumHzA+q1CurZrhWSVU7t0kri5x91YRERFXDF50zYw4N3HGSq6ukmopzDPG5jh03NIyPXlWUREREREREREREREREREREREREUjp+5PtF6p62JgdJE7LcnjKn/ECsqbhXU00pBMjNzix2Wlx/ooi06Yr7tVGGEREtYXkGZoyAoypp5aKpdDK3ZIw9M5WXbqae9XFrJKiPfjO6d+AQO2Vcgq5KEzQieIN8zDocZa4fX0WXUusMdtm2uc6vceAzmPn0WvoiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiNxuG7kd8K80QF7n7i1rTlrHcl33XWYL74dSaJ8iojxWiDaG7HF4f2wemMrklR5fnv8pxczPBIwVbRERERX6F08dbFJS/4zHBzfqFtF51BDqtvnXGGR1fFGIx5YAzj0AWqTReUR87Tu5wDyPqraIiIiIiIiIiIiIiIiIiIiIiIikbC90V2gmDWubG7Lt3QD3WdeXR1FTWvdUMcxrvyg3LmjPYHsoFr3sOWuLT7FetLTJmXcR3weVW3yPKeSXiTPyY6fdWkRERERERERERERERERERERERERERERERERERERERERERERERFVGGOeA921vrjKu1FKII43ieOTzBnDTy36qwiIiIiyqGliqXYfVsgOQPm9PVTt9fQWWWmbZrg2oqGs+aoibt69lrL3ue8vccucck+q8REREREREREREREREREREREREV2nqHU7nEDO5pBC8bLtjezY07u5HIVtZltrIKKd0k9MKgFpAaTjB9ViPdueXYxk5wvEREREREREREREREREREREREREREREREREREREREREREREREREWXUXDz6KKm+HhZ5f8AG1uHO+qxERERFXBF50rWFwaD1JPRSFf+DtoomUYmNS0/mPd+k/RRiIiIiIiIiIiIiIiIiIiIiIiIiInRXpqqSdjWPaz5ehDQCUo5Yoapkk0YkjB+Zp7pVyxTVT5IYxHGT8rR2VlERERERERERERERERERERERERERERERERERERERERERERERERERERERXIPJ8z8/fsx/B1V2Opijp5YjTMeX/pkd1asZERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERZUNJJXOIpID8jcu+ZUzSRGFsLaUMlafmeHE5WOiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiL1r3N/S4j6FZNHPFTudI8yCQD5S3GPvlY8jzI8vccknKpRERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERF//Z";var nh={S:{w:.53,y0:-.0125,y1:1.0125,c:[["M",.2656,-.0125],["L",.2656,-.0125],["Q",.1281,-.0125,.0697,.0456],["Q",.0113,.1038,.0056,.2388],["L",.0056,.2388],["Q",.005,.2588,.005,.2828],["Q",.005,.3069,.0063,.3309],["Q",.0075,.355,.0106,.375],["L",.0106,.375],["L",.1869,.375],["Q",.1844,.3294,.1838,.285],["Q",.1831,.2406,.1869,.2037],["L",.1869,.2037],["Q",.19,.1731,.2091,.1566],["Q",.2281,.14,.2656,.14],["L",.2656,.14],["Q",.3025,.14,.3197,.1566],["Q",.3369,.1731,.3406,.2037],["L",.3406,.2037],["Q",.3431,.225,.3441,.2459],["Q",.345,.2669,.3441,.2878],["Q",.3431,.3088,.3406,.33],["L",.3406,.33],["Q",.3381,.3563,.3244,.3775],["Q",.3106,.3988,.2806,.4063],["L",.2806,.4063],["L",.1781,.4325],["Q",.1131,.4494,.075,.4809],["Q",.0369,.5125,.0197,.5594],["Q",.0025,.6063,6e-4,.6688],["L",6e-4,.6688],["Q",0,.6963,0,.7178],["Q",0,.7394,6e-4,.7625],["L",6e-4,.7625],["Q",.0044,.8519,.0309,.9069],["Q",.0575,.9619,.1144,.9872],["Q",.1713,1.0125,.2656,1.0125],["L",.2656,1.0125],["Q",.3988,1.0125,.4588,.9547],["Q",.5188,.8969,.5244,.7625],["L",.5244,.7625],["Q",.5256,.7356,.5247,.6969],["Q",.5238,.6581,.5219,.625],["L",.5219,.625],["L",.3419,.625],["Q",.3438,.6681,.3444,.7113],["Q",.345,.7544,.3431,.7975],["L",.3431,.7975],["Q",.3425,.8275,.3216,.8438],["Q",.3006,.86,.2656,.86],["L",.2656,.86],["Q",.2281,.86,.21,.8438],["Q",.1919,.8275,.1881,.7975],["L",.1881,.7975],["Q",.1844,.7656,.1844,.7331],["Q",.1844,.7006,.1881,.6688],["L",.1881,.6688],["Q",.1913,.6438,.2056,.6231],["Q",.22,.6025,.2519,.595],["L",.2519,.595],["L",.3406,.5738],["Q",.4106,.5569,.4509,.5241],["Q",.4913,.4913,.5091,.4428],["Q",.5269,.3944,.5294,.33],["L",.5294,.33],["Q",.53,.3156,.53,.3],["Q",.53,.2844,.5294,.2688],["Q",.5288,.2531,.5281,.2388],["L",.5281,.2388],["Q",.5225,.1038,.4634,.0456],["Q",.4044,-.0125,.2656,-.0125],["Z"]]},E:{w:.4325,y0:0,y1:1,c:[["M",.4325,0],["L",0,0],["L",0,1],["L",.4325,1],["L",.4325,.835],["L",.1875,.835],["L",.1875,.5913],["L",.42,.5913],["L",.42,.4263],["L",.1875,.4263],["L",.1875,.165],["L",.4325,.165],["L",.4325,0],["Z"]]},N:{w:.57875,y0:0,y1:1,c:[["M",.1813,0],["L",0,0],["L",0,1],["L",.2713,1],["L",.3463,.6813],["L",.415,.165],["L",.4475,.165],["L",.4125,.5713],["L",.3975,1],["L",.5788,1],["L",.5788,0],["L",.2938,0],["L",.2188,.3275],["L",.1675,.8363],["L",.1325,.8363],["L",.165,.3838],["L",.1813,0],["Z"]]},M:{w:.83125,y0:0,y1:1,c:[["M",.1875,0],["L",0,0],["L",0,1],["L",.3013,1],["L",.3838,.6213],["L",.4,.165],["L",.4325,.165],["L",.4475,.6213],["L",.5313,1],["L",.8313,1],["L",.8313,0],["L",.6438,0],["L",.6438,.3075],["L",.68,.835],["L",.6463,.835],["L",.5938,.295],["L",.5163,0],["L",.315,0],["L",.2388,.295],["L",.185,.835],["L",.1525,.835],["L",.1875,.3075],["L",.1875,0],["Z"]]},B:{w:.50125,y0:0,y1:1,c:[["M",.2313,0],["L",0,0],["L",0,1],["L",.2313,1],["Q",.3713,1,.4356,.9434],["Q",.5,.8869,.5,.7563],["L",.5,.7563],["L",.5,.7225],["Q",.5,.7063,.4988,.69],["L",.4988,.69],["Q",.4944,.6219,.4681,.5816],["Q",.4419,.5413,.3863,.5225],["L",.3863,.5225],["L",.3863,.4925],["Q",.4438,.4738,.4706,.4328],["Q",.4975,.3919,.5,.3213],["L",.5,.3213],["Q",.5013,.3006,.5013,.2831],["Q",.5013,.2656,.5,.2438],["L",.5,.2438],["Q",.4944,.1138,.4328,.0569],["Q",.3713,0,.2313,0],["L",.2313,0],["Z"],["M",.1875,.4263],["L",.1875,.165],["L",.2313,.165],["Q",.2706,.165,.2916,.1859],["Q",.3125,.2069,.3125,.2463],["L",.3125,.2463],["L",.3125,.3125],["Q",.3125,.3744,.2934,.4003],["Q",.2744,.4263,.2313,.4263],["L",.2313,.4263],["L",.1875,.4263],["Z"],["M",.1875,.835],["L",.1875,.5913],["L",.2313,.5913],["Q",.2706,.5913,.2916,.6184],["Q",.3125,.6456,.3125,.695],["L",.3125,.695],["L",.3125,.7663],["Q",.3125,.7994,.2916,.8172],["Q",.2706,.835,.2313,.835],["L",.2313,.835],["L",.1875,.835],["Z"]]},I:{w:.1875,y0:0,y1:1,c:[["M",.1875,0],["L",0,0],["L",0,1],["L",.1875,1],["L",.1875,0],["Z"]]},Z:{w:.47875,y0:0,y1:1,c:[["M",.46,0],["L",0,0],["L",0,.1563],["L",.2788,.835],["L",.015,.835],["L",.015,1],["L",.4788,1],["L",.4788,.84],["L",.1875,.165],["L",.46,.165],["L",.46,0],["Z"]]}};window.THREE_SEN={AddEquation:Rn,AdditiveBlending:ds,BackSide:Ae,BoxGeometry:Gn,BufferAttribute:Oe,BufferGeometry:Le,CanvasTexture:is,ClampToEdgeWrapping:qe,Color:Zt,ConeGeometry:as,CustomBlending:Nr,CylinderGeometry:Ci,DataTexture:wi,DoubleSide:Je,Euler:vn,GLSL3:bs,Group:Tn,HalfFloatType:ze,InstancedBufferAttribute:ts,InstancedBufferGeometry:hs,LinearFilter:Se,LinearMipmapLinearFilter:Ln,LinearSRGBColorSpace:ni,Matrix4:ee,Mesh:Ke,NoColorSpace:un,NoToneMapping:je,NormalBlending:Zn,OneFactor:Or,OrthographicCamera:Ii,PerspectiveCamera:Ce,PlaneGeometry:ri,Points:es,Quaternion:Ye,RGBAFormat:Ge,RawShaderMaterial:Ri,RedFormat:gs,RepeatWrapping:_i,Scene:Ki,ShaderMaterial:Qe,SphereGeometry:os,SrcAlphaFactor:fs,Texture:Me,UnsignedByteType:Ie,Vector2:zt,Vector3:G,Vector4:Jt,WebGLRenderTarget:Re,WebGLRenderer:Ta,ZeroFactor:Fr};window.SEN_DATA={earth:eh,letters:nh};var ih=document.createElement("style");ih.textContent=th;document.head.append(ih);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
