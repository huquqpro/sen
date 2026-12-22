(()=>{var ec=0,So=1,nc=2;var ms=1,ic=2,Ni=3,qn=0,Ae=1,je=2,ai=0,Ui=1,Mo=2,Ao=3,bo=4,Wr=5;var Pn=100,sc=101,rc=102,ac=103,oc=104,Xr=200,qr=201,lc=202,cc=203,Eo=204,gs=205,hc=206,uc=207,Zr=208,dc=209,fc=210,pc=211,mc=212,gc=213,xc=214,hr=0,ur=1,dr=2,bi=3,fr=4,pr=5,mr=6,gr=7,_o=0,vc=1,yc=2,$e=0,To=1,wo=2,Co=3,Ro=4,Io=5,Lo=6,Po=7;var Do=300,Dn=301,Zn=302,xs=303,vs=304,Ei=1e3,qe=1001,xr=1002,ne=1003,Yr=1004;var No=1005;var Se=1006,Sc=1007;var Nn=1008;var Pe=1009,Uo=1010,Fo=1011,Fi=1012,Jr=1013,hn=1014,tn=1015,ze=1016,Qr=1017,Kr=1018,oi=1020,Oo=35902,Bo=35899,zo=1021,Vo=1022,Ve=1023,gn=1026,yn=1027,ys=1028,jr=1029,Yn=1030,$r=1031;var ta=1033,Ss=33776,Ms=33777,As=33778,bs=33779,ea=35840,na=35841,ia=35842,sa=35843,ra=36196,aa=37492,oa=37496,la=37488,ca=37489,Es=37490,ha=37491,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,xa=37814,va=37815,ya=37816,Sa=37817,Ma=37818,Aa=37819,ba=37820,Ea=37821,_a=36492,Ta=36494,wa=36495,Ca=36283,Ra=36284,_s=36285,Ia=36286;var qi=2300,vr=2301,lr=2302,fo=2303,po=2400,mo=2401,go=2402;var Mc=3200;var Go=0,Ac=1,un="",Fe="srgb",ii="srgb-linear",Zi="linear",Yt="srgb";var cr=7680;var bc=519,Ec=512,_c=513,Tc=514,ko=515,wc=516,Cc=517,Ho=518,Wo=519,Rc=35044,Xo=35048;var Ts="300 es",Ze=2e3,Yi=2001;function Eh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _h={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_h.Float16Array=Float16Array);function Th(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ic(){let i=Ji("canvas");return i.style.display="block",i}var _l={},_i=null;function qo(...i){let t="THREE."+i.shift();_i?_i("log",t,...i):console.log(t,...i)}function Lc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Tt(...i){i=Lc(i);let t="THREE."+i.shift();if(_i)_i("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=Lc(i);let t="THREE."+i.shift();if(_i)_i("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mn(...i){let t=i.join(" ");t in _l||(_l[t]=!0,Tt(...i))}function Pc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dc={[hr]:hr,[dr]:mr,[fr]:fr,[bi]:pr,[ur]:ur,[mr]:dr,[gr]:gr,[pr]:bi},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ka=Math.PI/180,yr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function wh(i,t){return(i%t+t)%t}function Ha(i,t,e){return(1-e)*i+e*t}function La(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jo=class jo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jo.prototype.isVector2=!0;var zt=jo,Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],x=r[a+2],S=r[a+3];if(m!==S||o!==u||c!==g||h!==x){let p=o*u+c*g+h*x+m*S;p<0&&(u=-u,g=-g,x=-x,S=-S,p=-p);let f=1-l;if(p<.9995){let E=Math.acos(p),R=Math.sin(E);f=Math.sin(f*E)/R,l=Math.sin(l*E)/R,o=o*f+u*l,c=c*f+g*l,h=h*f+x*l,m=m*f+S*l}else{o=o*f+u*l,c=c*f+g*l,h=h*f+x*l,m=m*f+S*l;let E=1/Math.sqrt(o*o+c*c+h*h+m*m);o*=E,c*=E,h*=E,m*=E}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],g=r[a+2],x=r[a+3];return t[e]=l*x+h*m+o*g-c*u,t[e+1]=o*x+h*u+c*m-l*g,t[e+2]=c*x+h*g+l*u-o*m,t[e+3]=h*x-l*m-o*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),m=l(r/2),u=o(n/2),g=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"YXZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"ZXY":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"ZYX":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"YZX":this._x=u*h*m+c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m-u*g*x;break;case"XZY":this._x=u*h*m-c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m+u*g*x;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],m=e[10],u=n+l+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>l&&n>m){let g=2*Math.sqrt(1+n-l-m);this._w=(h-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>m){let g=2*Math.sqrt(1+l-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+h)/g}else{let g=2*Math.sqrt(1+m-n-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$o=class $o{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),m=2*(r*n-a*e);return this.x=e+o*c+a*m-l*h,this.y=n+o*h+l*c-r*m,this.z=s+o*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$o.prototype.isVector3=!0;var V=$o,Wa=new V,Tl=new Ye,tl=class tl{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],x=n[8],S=s[0],p=s[3],f=s[6],E=s[1],R=s[4],_=s[7],T=s[2],A=s[5],d=s[8];return r[0]=a*S+l*E+o*T,r[3]=a*p+l*R+o*A,r[6]=a*f+l*_+o*d,r[1]=c*S+h*E+m*T,r[4]=c*p+h*R+m*A,r[7]=c*f+h*_+m*d,r[2]=u*S+g*E+x*T,r[5]=u*p+g*R+x*A,r[8]=u*f+g*_+x*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],m=h*a-l*c,u=l*o-h*r,g=c*r-a*o,x=e*m+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=m*S,t[1]=(s*c-h*n)*S,t[2]=(l*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*o)*S,t[5]=(s*r-l*e)*S,t[6]=g*S,t[7]=(n*o-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xa.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xa.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tl.prototype.isMatrix3=!0;var Pt=tl,Xa=new Pt,wl=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ih(){let i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?Zi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:t,whitePoint:n,transfer:Zi,toXYZ:wl,fromXYZ:Cl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Yt,toXYZ:wl,fromXYZ:Cl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var Wt=Ih();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ci,Sr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ci===void 0&&(ci=Ji("canvas")),ci.width=t.width,ci.height=t.height;let s=ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lh=0,Ti=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(qa(s[a].image)):r.push(qa(s[a]))}else r=qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}var Ph=0,Za=new V,Me=class i extends xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qe,s=qe,r=Se,a=Nn,l=Ve,o=Pe,c=i.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=ws(),this.name="",this.source=new Ti(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Tt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Tt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Do)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case qe:t.x=t.x<0?0:1;break;case xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case qe:t.y=t.y<0?0:1;break;case xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Do;Me.DEFAULT_ANISOTROPY=1;var el=class el{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Gt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],m=o[8],u=o[1],g=o[5],x=o[9],S=o[2],p=o[6],f=o[10];if(Math.abs(h-u)<.01&&Math.abs(m-S)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+S)<.1&&Math.abs(x+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,_=(g+1)/2,T=(f+1)/2,A=(h+u)/4,d=(m+S)/4,M=(x+p)/4;return R>_&&R>T?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=A/n,r=d/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=d/r,s=M/r),this.set(n,s,r,e),this}let E=Math.sqrt((p-x)*(p-x)+(m-S)*(m-S)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(p-x)/E,this.y=(m-S)/E,this.z=(u-h)/E,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};el.prototype.isVector4=!0;var Kt=el,Mr=class extends xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Me({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Se,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ti(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Mr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qi=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ne,this.minFilter=ne,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ar=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ne,this.minFilter=ne,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hr=class Hr{constructor(t,e,n,s,r,a,l,o,c,h,m,u,g,x,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,m,u,g,x,S,p)}set(t,e,n,s,r,a,l,o,c,h,m,u,g,x,S,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=g,f[7]=x,f[11]=S,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hi.setFromMatrixColumn(t,0).length(),r=1/hi.setFromMatrixColumn(t,1).length(),a=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*m,x=l*h,S=l*m;e[0]=o*h,e[4]=-o*m,e[8]=c,e[1]=g+x*c,e[5]=u-S*c,e[9]=-l*o,e[2]=S-u*c,e[6]=x+g*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,g=o*m,x=c*h,S=c*m;e[0]=u+S*l,e[4]=x*l-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-l,e[2]=g*l-x,e[6]=S+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,g=o*m,x=c*h,S=c*m;e[0]=u-S*l,e[4]=-a*m,e[8]=x+g*l,e[1]=g+x*l,e[5]=a*h,e[9]=S-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,g=a*m,x=l*h,S=l*m;e[0]=o*h,e[4]=x*c-g,e[8]=u*c+S,e[1]=o*m,e[5]=S*c+u,e[9]=g*c-x,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,g=a*c,x=l*o,S=l*c;e[0]=o*h,e[4]=S-u*m,e[8]=x*m+g,e[1]=m,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=g*m+x,e[10]=u-S*m}else if(t.order==="XZY"){let u=a*o,g=a*c,x=l*o,S=l*c;e[0]=o*h,e[4]=-m,e[8]=c*h,e[1]=u*m+S,e[5]=a*h,e[9]=g*m-x,e[2]=x*m-g,e[6]=l*h,e[10]=S*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dh,t,Nh)}lookAt(t,e,n){let s=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Fn.crossVectors(n,Ne),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Fn.crossVectors(n,Ne)),Fn.normalize(),Ds.crossVectors(Ne,Fn),s[0]=Fn.x,s[4]=Ds.x,s[8]=Ne.x,s[1]=Fn.y,s[5]=Ds.y,s[9]=Ne.y,s[2]=Fn.z,s[6]=Ds.z,s[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],x=n[2],S=n[6],p=n[10],f=n[14],E=n[3],R=n[7],_=n[11],T=n[15],A=s[0],d=s[4],M=s[8],D=s[12],C=s[1],N=s[5],O=s[9],L=s[13],B=s[2],H=s[6],J=s[10],k=s[14],K=s[3],W=s[7],j=s[11],gt=s[15];return r[0]=a*A+l*C+o*B+c*K,r[4]=a*d+l*N+o*H+c*W,r[8]=a*M+l*O+o*J+c*j,r[12]=a*D+l*L+o*k+c*gt,r[1]=h*A+m*C+u*B+g*K,r[5]=h*d+m*N+u*H+g*W,r[9]=h*M+m*O+u*J+g*j,r[13]=h*D+m*L+u*k+g*gt,r[2]=x*A+S*C+p*B+f*K,r[6]=x*d+S*N+p*H+f*W,r[10]=x*M+S*O+p*J+f*j,r[14]=x*D+S*L+p*k+f*gt,r[3]=E*A+R*C+_*B+T*K,r[7]=E*d+R*N+_*H+T*W,r[11]=E*M+R*O+_*J+T*j,r[15]=E*D+R*L+_*k+T*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],x=t[3],S=t[7],p=t[11],f=t[15],E=o*g-c*u,R=l*g-c*m,_=l*u-o*m,T=a*g-c*h,A=a*u-o*h,d=a*m-l*h;return e*(S*E-p*R+f*_)-n*(x*E-p*T+f*A)+s*(x*R-S*T+f*d)-r*(x*_-S*A+p*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],x=t[12],S=t[13],p=t[14],f=t[15],E=e*l-n*a,R=e*o-s*a,_=e*c-r*a,T=n*o-s*l,A=n*c-r*l,d=s*c-r*o,M=h*S-m*x,D=h*p-u*x,C=h*f-g*x,N=m*p-u*S,O=m*f-g*S,L=u*f-g*p,B=E*L-R*O+_*N+T*C-A*D+d*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(l*L-o*O+c*N)*H,t[1]=(s*O-n*L-r*N)*H,t[2]=(S*d-p*A+f*T)*H,t[3]=(u*A-m*d-g*T)*H,t[4]=(o*C-a*L-c*D)*H,t[5]=(e*L-s*C+r*D)*H,t[6]=(p*_-x*d-f*R)*H,t[7]=(h*d-u*_+g*R)*H,t[8]=(a*O-l*C+c*M)*H,t[9]=(n*C-e*O-r*M)*H,t[10]=(x*A-S*_+f*E)*H,t[11]=(m*_-h*A-g*E)*H,t[12]=(l*D-a*N-o*M)*H,t[13]=(e*N-n*D+s*M)*H,t[14]=(S*R-x*T-p*E)*H,t[15]=(h*T-m*R+u*E)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,m=l+l,u=r*c,g=r*h,x=r*m,S=a*h,p=a*m,f=l*m,E=o*c,R=o*h,_=o*m,T=n.x,A=n.y,d=n.z;return s[0]=(1-(S+f))*T,s[1]=(g+_)*T,s[2]=(x-R)*T,s[3]=0,s[4]=(g-_)*A,s[5]=(1-(u+f))*A,s[6]=(p+E)*A,s[7]=0,s[8]=(x+R)*d,s[9]=(p-E)*d,s[10]=(1-(u+S))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hi.set(s[0],s[1],s[2]).length(),l=hi.set(s[4],s[5],s[6]).length(),o=hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/l,m=1/o;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=m,rn.elements[9]*=m,rn.elements[10]*=m,e.setFromRotationMatrix(rn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Ze,o=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),x,S;if(o)x=r/(a-r),S=a*r/(a-r);else if(l===Ze)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===Yi)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Ze,o=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),x,S;if(o)x=1/(a-r),S=a/(a-r);else if(l===Ze)x=-2/(a-r),S=-(a+r)/(a-r);else if(l===Yi)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hr.prototype.isMatrix4=!0;var $t=Hr,hi=new V,rn=new $t,Dh=new V(0,0,0),Nh=new V(1,1,1),Fn=new V,Ds=new V,Ne=new V,Rl=new $t,Il=new Ye,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Gt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Ki=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uh=0,Ll=new V,ui=new Ye,An=new $t,Ns=new V,Gi=new V,Fh=new V,Oh=new Ye,Pl=new V(1,0,0),Dl=new V(0,1,0),Nl=new V(0,0,1),Ul={type:"added"},Bh={type:"removed"},di={type:"childadded",child:null},Ya={type:"childremoved",child:null},Ja=!0,Qa=!0,Je=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new vn,n=new Ye,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Pt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Ja,this.matrixWorldAutoUpdate=Qa,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Dl,t)}rotateZ(t){return this.rotateOnAxis(Nl,t)}translateOnAxis(t,e){return Ll.copy(t).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Dl,t)}translateZ(t){return this.translateOnAxis(Nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Gi,Ns,this.up):An.lookAt(Ns,Gi,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(An),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ul),di.child=t,this.dispatchEvent(di),di.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bh),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ul),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,t,Fh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,Oh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let m=o[c];r(t.shapes,m)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),g=a(t.animations),x=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ja}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ja=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qa=t}};Je.DEFAULT_UP=new V(0,1,0);var Cn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},zh={type:"move"},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),f=this._getHandJoint(c,S);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&u>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(zh)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=wh(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ka(a,r,t+1/3),this.g=Ka(a,r,t),this.b=Ka(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Tt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Tt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Tt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Nc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Tt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Wt.workingToColorSpace(Te.copy(this),t),Math.round(Gt(Te.r*255,0,255))*65536+Math.round(Gt(Te.g*255,0,255))*256+Math.round(Gt(Te.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let m=a-l;switch(c=h<=.5?m/(a+l):m/(2-a-l),a){case n:o=(s-r)/m+(s<r?6:0);break;case s:o=(r-n)/m+2;break;case r:o=(n-s)/m+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Fe){Wt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(jn),an.s===0&&(an.h=jn.h),jn.s===0&&(jn.h=an.h);let n=Ha(an.h,jn.h,e),s=Ha(an.s,jn.s,e),r=Ha(an.l,jn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Xt;Xt.NAMES=Nc;var ji=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},on=new V,bn=new V,ja=new V,En=new V,fi=new V,pi=new V,Fl=new V,$a=new V,to=new V,eo=new V,no=new Kt,io=new Kt,so=new Kt,$i=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),bn.subVectors(n,e),ja.subVectors(t,e);let a=on.dot(on),l=on.dot(bn),o=on.dot(ja),c=bn.dot(bn),h=bn.dot(ja),m=a*c-l*l;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*o-l*h)*u,x=(a*h-l*o)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,En)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,En.x),o.addScaledVector(a,En.y),o.addScaledVector(l,En.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(no,r.x),a.addScaledVector(io,r.y),a.addScaledVector(so,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),bn.subVectors(t,e),on.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),on.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;fi.subVectors(s,n),pi.subVectors(r,n),$a.subVectors(t,n);let o=fi.dot($a),c=pi.dot($a);if(o<=0&&c<=0)return e.copy(n);to.subVectors(t,s);let h=fi.dot(to),m=pi.dot(to);if(h>=0&&m<=h)return e.copy(s);let u=o*m-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(fi,a);eo.subVectors(t,r);let g=fi.dot(eo),x=pi.dot(eo);if(x>=0&&g<=x)return e.copy(r);let S=g*c-o*x;if(S<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(n).addScaledVector(pi,l);let p=h*x-g*m;if(p<=0&&m-h>=0&&g-x>=0)return Fl.subVectors(r,s),l=(m-h)/(m-h+(g-x)),e.copy(s).addScaledVector(Fl,l);let f=1/(p+S+u);return a=S*f,l=u*f,e.copy(n).addScaledVector(fi,a).addScaledVector(pi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ki),Fs.subVectors(this.max,ki),mi.subVectors(t.a,ki),gi.subVectors(t.b,ki),xi.subVectors(t.c,ki),!ro(Vh,mi,gi,xi,Fs)))return!1;On.subVectors(gi,mi),Bn.subVectors(xi,gi),$n.subVectors(mi,xi);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-$n.z,$n.y,On.z,0,-On.x,Bn.z,0,-Bn.x,$n.z,0,-$n.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-$n.y,$n.x,0];return ro(e,mi,gi,xi,Fs)?(Os.crossVectors(On,Bn),e=[Os.x,Os.y,Os.z],ro(e,mi,gi,xi,Fs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_n=[new V,new V,new V,new V,new V,new V,new V,new V],ln=new V,Us=new Vn,mi=new V,gi=new V,xi=new V,On=new V,Bn=new V,$n=new V,ki=new V,Fs=new V,Os=new V,ti=new V,Vh=[1,0,0,0,1,0,0,0,1];function ro(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let l=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),o=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var ue=new V,Bs=new zt,Gh=0,Oe=class extends xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?Zo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ch(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rh(t,this.array)}};var ts=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var es=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},kh=new Vn,Hi=new V,ao=new V,Gn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);let e=Hi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(ao)),this.expandByPoint(Hi.copy(t.center).sub(ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hh=0,Xe=new $t,oo=new Je,vi=new V,Ue=new Vn,Wi=new Vn,fn=new V,zs=new V,Vs=new V,Le=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eh(t)?es:ts)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(zs.addVectors(this.boundingBox.min,Ue.min),Vs.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(zs),this.boundingBox.expandByPoint(Vs)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Wi.setFromBufferAttribute(l),this.morphTargetsRelative?(zs.addVectors(Ue.min,Wi.min),Vs.addVectors(Ue.max,Wi.max),Ue.expandByPoint(zs),Ue.expandByPoint(Vs)):(Ue.expandByPoint(Wi.min),Ue.expandByPoint(Wi.max))}Ue.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)fn.fromBufferAttribute(l,c),o&&(vi.fromBufferAttribute(t,c),fn.add(vi)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new V,o[D]=new V;let h=new V,m=new V,u=new V,g=new zt,x=new zt,S=new zt,p=new V,f=new V;function E(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(n,D),m.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),g.fromBufferAttribute(r,D),x.fromBufferAttribute(r,C),S.fromBufferAttribute(r,N),m.sub(h),u.sub(h),x.sub(g),S.sub(g);let O=1/(x.x*S.y-S.x*x.y);isFinite(O)&&(p.copy(m).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(O),f.copy(u).multiplyScalar(x.x).addScaledVector(m,-S.x).multiplyScalar(O),l[D].add(p),l[C].add(p),l[N].add(p),o[D].add(f),o[C].add(f),o[N].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let D=0,C=R.length;D<C;++D){let N=R[D],O=N.start,L=N.count;for(let B=O,H=Math.min(t.count,O+L);B<H;B+=3)E(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new V,T=new V,A=new V,d=new V;function M(D){A.fromBufferAttribute(s,D),d.copy(A);let C=l[D];_.copy(C),_.sub(A.multiplyScalar(A.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),T.crossVectors(d,C);let O=T.dot(o[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,O)}for(let D=0,C=n.count;D<C;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,l=new V,o=new V,c=new V,h=new V,m=new V;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),S=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),l.fromBufferAttribute(n,x),o.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),l.add(h),o.add(h),c.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,m=l.normalized,u=new c.constructor(o.length*h),g=0,x=0;for(let S=0,p=o.length;S<p;S++){l.isInterleavedBufferAttribute?g=o[S]*l.data.stride+l.offset:g=o[S]*h;for(let f=0;f<h;f++)u[x++]=c[g++]}return new Oe(u,h,m)}if(this.index===null)return Tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,n);o.push(g)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lo=new V,Wh=new V,Xh=new Pt,cn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lo.subVectors(n,e).cross(Wh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(lo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xh.getNormalMatrix(t),s=this.coplanarPoint(lo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qh=0,In=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Ui,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=gs,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Tt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Tt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Tn=new V,co=new V,Gs=new V,ks=new V,Ci=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){co.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(co);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gs),l=ks.dot(this.direction),o=-ks.dot(Gs),c=ks.lengthSq(),h=Math.abs(1-a*a),m,u,g,x;if(h>0)if(m=a*o-l,u=a*l-o,x=r*h,m>=0)if(u>=-x)if(u<=x){let S=1/h;m*=S,u*=S,g=m*(m+a*u+2*l)+u*(a*m+u+2*o)+c}else u=r,m=Math.max(0,-(a*u+l)),g=-m*m+u*(u+2*o)+c;else u=-r,m=Math.max(0,-(a*u+l)),g=-m*m+u*(u+2*o)+c;else u<=-x?(m=Math.max(0,-(-a*r+l)),u=m>0?-r:Math.min(Math.max(-r,-o),r),g=-m*m+u*(u+2*o)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-o),r),g=u*(u+2*o)+c):(m=Math.max(0,-(a*r+l)),u=m>0?r:Math.min(Math.max(-r,-o),r),g=-m*m+u*(u+2*o)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+l)),g=-m*m+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(co).addScaledVector(Gs,u),g}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(l=(t.min.z-u.z)*m,o=(t.max.z-u.z)*m):(l=(t.max.z-u.z)*m,o=(t.min.z-u.z)*m),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,m=t.x-a.x,u=t.y-a.y,g=t.z-a.z,x=e.x-a.x,S=e.y-a.y,p=e.z-a.z,f=n.x-a.x,E=n.y-a.y,R=n.z-a.z,_=Math.abs(o),T=Math.abs(c),A=Math.abs(h),d,M,D,C,N,O,L,B,H,J,k,K;if(_>=T&&_>=A?(D=o,O=m,H=x,K=f,o>=0?(d=c,M=h,C=u,N=g,L=S,B=p,J=E,k=R):(d=h,M=c,C=g,N=u,L=p,B=S,J=R,k=E)):T>=A?(D=c,O=u,H=S,K=E,c>=0?(d=h,M=o,C=g,N=m,L=p,B=x,J=R,k=f):(d=o,M=h,C=m,N=g,L=x,B=p,J=f,k=R)):(D=h,O=g,H=p,K=R,h>=0?(d=o,M=c,C=m,N=u,L=x,B=S,J=f,k=E):(d=c,M=o,C=u,N=m,L=S,B=x,J=E,k=f)),D===0)return null;let W=d/D,j=M/D,gt=1/D,xt=C-W*O,Vt=N-j*O,Y=L-W*H,ft=B-j*H,yt=J-W*K,_t=k-j*K,pt=yt*ft-_t*Y,Nt=xt*_t-Vt*yt,ce=Y*Vt-ft*xt;if(s){if(pt<0||Nt<0||ce<0)return null}else if((pt<0||Nt<0||ce<0)&&(pt>0||Nt>0||ce>0))return null;let wt=pt+Nt+ce;if(wt===0)return null;let Jt=gt*(pt*O+Nt*H+ce*K);return(wt>0?Jt<0:Jt>0)?null:this.at(Jt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},br=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ol=new $t,ei=new Ci,Hs=new Gn,Bl=new V,Ws=new V,Xs=new V,qs=new V,zl=new V,Vl=new V,Gl=new V,Zs=new zt,Ys=new zt,Js=new zt,ho=new Kt,Qs=new Kt,kl=new V,Ks=new V,Qe=class extends Je{constructor(t=new Le,e=new br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Qs.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=o[c];m!==0&&(ho.fromBufferAttribute(a[c],e),l?Qs.addScaledVector(ho,m):Qs.addScaledVector(ho.sub(n),m))}n.add(Qs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Hs.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Hs,Bl)===null||ei.origin.distanceToSquared(Bl)>(t.far-t.near)**2))&&(Ol.copy(r).invert(),ei.copy(t.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let p=u[x],f=a[p.materialIndex],E=Math.max(p.start,g.start),R=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let _=E,T=R;_<T;_+=3){let A=l.getX(_),d=l.getX(_+1),M=l.getX(_+2);s=js(this,f,t,n,c,h,m,A,d,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let p=x,f=S;p<f;p+=3){let E=l.getX(p),R=l.getX(p+1),_=l.getX(p+2);s=js(this,a,t,n,c,h,m,E,R,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let p=u[x],f=a[p.materialIndex],E=Math.max(p.start,g.start),R=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let _=E,T=R;_<T;_+=3){let A=_,d=_+1,M=_+2;s=js(this,f,t,n,c,h,m,A,d,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let p=x,f=S;p<f;p+=3){let E=p,R=p+1,_=p+2;s=js(this,a,t,n,c,h,m,E,R,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Zh(i,t,e,n,s,r,a,l){let o;if(t.side===Ae?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===qn,l),o===null)return null;Ks.copy(l),Ks.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function js(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Ws),i.getVertexAttribute("position",o,Xs),i.getVertexAttribute("position",c,qs);let h=Zh(i,t,e,n,Ws,Xs,qs,kl);if(h){let m=new V;$i.getBarycoord(kl,Ws,Xs,qs,m),s&&(i.getVertexAttribute("uv",l,Zs),i.getVertexAttribute("uv",o,Ys),i.getVertexAttribute("uv",c,Js),h.uv=new zt().addScaledVector(Zs,m.x).addScaledVector(Ys,m.y).addScaledVector(Js,m.z)),r&&(i.getVertexAttribute("uv1",l,Zs),i.getVertexAttribute("uv1",o,Ys),i.getVertexAttribute("uv1",c,Js),h.uv1=new zt().addScaledVector(Zs,m.x).addScaledVector(Ys,m.y).addScaledVector(Js,m.z)),a&&(i.getVertexAttribute("normal",l,zl),i.getVertexAttribute("normal",o,Vl),i.getVertexAttribute("normal",c,Gl),h.normal=new V().addScaledVector(zl,m.x).addScaledVector(Vl,m.y).addScaledVector(Gl,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new V,materialIndex:0};$i.getNormal(Ws,Xs,qs,u.normal),h.face=u,h.barycoord=m}return h}var Ri=class extends Me{constructor(t=null,e=1,n=1,s,r,a,l,o,c=ne,h=ne,m,u){super(null,a,l,o,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ni=new Gn,Yh=new zt(.5,.5),$s=new V,si=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ze,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],x=r[8],S=r[9],p=r[10],f=r[11],E=r[12],R=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,g-h,f-x,T-E).normalize(),s[1].setComponents(c+a,g+h,f+x,T+E).normalize(),s[2].setComponents(c+l,g+m,f+S,T+R).normalize(),s[3].setComponents(c-l,g-m,f-S,T-R).normalize(),n)s[4].setComponents(o,u,p,_).normalize(),s[5].setComponents(c-o,g-u,f-p,T-_).normalize();else if(s[4].setComponents(c-o,g-u,f-p,T-_).normalize(),e===Ze)s[5].setComponents(c+o,g+u,f+p,T+_).normalize();else if(e===Yi)s[5].setComponents(o,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){ni.center.set(0,0,0);let e=Yh.distanceTo(t.center);return ni.radius=.7071067811865476+e,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($s.x=s.normal.x>0?t.max.x:t.min.x,$s.y=s.normal.y>0?t.max.y:t.min.y,$s.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hl=new $t,Er=class i{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new si),n[s].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _r=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tr=new V,wr=new V,Wl=new $t,Xi=new Ci,tr=new Gn,uo=new V,Xl=new V,Cr=class extends Je{constructor(t=new Le,e=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tr.fromBufferAttribute(e,s-1),wr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tr.distanceTo(wr);t.setAttribute("lineDistance",new de(n,1))}else Tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=r,t.ray.intersectsSphere(tr)===!1)return;Wl.copy(s).invert(),Xi.copy(t.ray).applyMatrix4(Wl);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=g,p=x-1;S<p;S+=c){let f=h.getX(S),E=h.getX(S+1),R=er(this,t,Xi,o,f,E,S);R&&e.push(R)}if(this.isLineLoop){let S=h.getX(x-1),p=h.getX(g),f=er(this,t,Xi,o,S,p,x-1);f&&e.push(f)}}else{let g=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=g,p=x-1;S<p;S+=c){let f=er(this,t,Xi,o,S,S+1,S);f&&e.push(f)}if(this.isLineLoop){let S=er(this,t,Xi,o,x-1,g,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function er(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Tr.fromBufferAttribute(l,s),wr.fromBufferAttribute(l,r),e.distanceSqToSegment(Tr,wr,uo,Xl)>n)return;uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uo);if(!(c<t.near||c>t.far))return{distance:c,point:Xl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ql=new V,Zl=new V,is=class extends Cr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ql.fromBufferAttribute(e,s),Zl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ql.distanceTo(Zl);t.setAttribute("lineDistance",new de(n,1))}else Tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rr=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yl=new $t,xo=new Ci,nr=new Gn,ir=new V,ss=class extends Je{constructor(t=new Le,e=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(s),nr.radius+=r,t.ray.intersectsSphere(nr)===!1)return;Yl.copy(s).invert(),xo.copy(t.ray).applyMatrix4(Yl);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,m=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=u,S=g;x<S;x++){let p=c.getX(x);ir.fromBufferAttribute(m,p),Jl(ir,p,o,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let x=u,S=g;x<S;x++)ir.fromBufferAttribute(m,x),Jl(ir,x,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Jl(i,t,e,n,s,r,a){let l=xo.distanceSqToPoint(i);if(l<e){let o=new V;xo.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var rs=class extends Me{constructor(t=[],e=Dn,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends Me{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends Me{constructor(t,e,n=hn,s,r,a,l=ne,o=ne,c,h=gn,m=1){if(h!==gn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ti(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},os=class extends Ln{constructor(t,e=hn,n=Dn,s,r,a=ne,l=ne,o,c=gn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ls=class extends Me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],m=[],u=0,g=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(m,2));function x(S,p,f,E,R,_,T,A,d,M,D){let C=_/d,N=T/M,O=_/2,L=T/2,B=A/2,H=d+1,J=M+1,k=0,K=0,W=new V;for(let j=0;j<J;j++){let gt=j*N-L;for(let xt=0;xt<H;xt++){let Vt=xt*C-O;W[S]=Vt*E,W[p]=gt*R,W[f]=B,c.push(W.x,W.y,W.z),W[S]=0,W[p]=0,W[f]=A>0?1:-1,h.push(W.x,W.y,W.z),m.push(xt/d),m.push(1-j/M),k+=1}}for(let j=0;j<M;j++)for(let gt=0;gt<d;gt++){let xt=u+gt+H*j,Vt=u+gt+H*(j+1),Y=u+(gt+1)+H*(j+1),ft=u+(gt+1)+H*j;o.push(xt,Vt,ft),o.push(Vt,Y,ft),K+=6}l.addGroup(g,K,D),g+=K,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ii=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],g=[],x=0,S=[],p=n/2,f=0;E(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(g,2));function E(){let _=new V,T=new V,A=0,d=(e-t)/n;for(let M=0;M<=r;M++){let D=[],C=M/r,N=C*(e-t)+t;for(let O=0;O<=s;O++){let L=O/s,B=L*o+l,H=Math.sin(B),J=Math.cos(B);T.x=N*H,T.y=-C*n+p,T.z=N*J,m.push(T.x,T.y,T.z),_.set(H,d,J).normalize(),u.push(_.x,_.y,_.z),g.push(L,1-C),D.push(x++)}S.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let C=S[D][M],N=S[D+1][M],O=S[D+1][M+1],L=S[D][M+1];(t>0||D!==0)&&(h.push(C,N,L),A+=3),(e>0||D!==r-1)&&(h.push(N,O,L),A+=3)}c.addGroup(f,A,0),f+=A}function R(_){let T=x,A=new zt,d=new V,M=0,D=_===!0?t:e,C=_===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,p*C,0),u.push(0,C,0),g.push(.5,.5),x++;let N=x;for(let O=0;O<=s;O++){let B=O/s*o+l,H=Math.cos(B),J=Math.sin(B);d.x=D*J,d.y=p*C,d.z=D*H,m.push(d.x,d.y,d.z),u.push(0,C,0),A.x=H*.5+.5,A.y=J*.5*C+.5,g.push(A.x,A.y),x++}for(let O=0;O<s;O++){let L=T+O,B=N+O;_===!0?h.push(B,B+1,L):h.push(B+1,B,L),M+=3}c.addGroup(f,M,_===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cs=class i extends Ii{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ri=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,m=t/l,u=e/o,g=[],x=[],S=[],p=[];for(let f=0;f<h;f++){let E=f*u-a;for(let R=0;R<c;R++){let _=R*m-r;x.push(_,-E,0),S.push(0,0,1),p.push(R/l),p.push(1-f/o)}}for(let f=0;f<o;f++)for(let E=0;E<l;E++){let R=E+c*f,_=E+c*(f+1),T=E+1+c*(f+1),A=E+1+c*f;g.push(R,_,A),g.push(_,T,A)}this.setIndex(g),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(S,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hs=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],m=new V,u=new V,g=[],x=[],S=[],p=[];for(let f=0;f<=n;f++){let E=[],R=f/n,_=a+R*l,T=t*Math.cos(_),A=Math.sqrt(t*t-T*T),d=0;f===0&&a===0?d=.5/e:f===n&&o===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let D=M/e,C=s+D*r;m.x=-A*Math.cos(C),m.y=T,m.z=A*Math.sin(C),x.push(m.x,m.y,m.z),u.copy(m).normalize(),S.push(u.x,u.y,u.z),p.push(D+d,1-R),E.push(c++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){let R=h[f][E+1],_=h[f][E],T=h[f+1][E],A=h[f+1][E+1];(f!==0||a>0)&&g.push(R,_,A),(f!==n-1||o<Math.PI)&&g.push(_,T,A)}this.setIndex(g),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(S,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ql(s))s.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ql(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function we(i){let t={};for(let e=0;e<i.length;e++){let n=li(i[e]);for(let s in n)t[s]=n[s]}return t}function Ql(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Uc={clone:li,merge:we},Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=Kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=li(t.uniforms),this.uniformsGroups=Jh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Li=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ir=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lr=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:po,endingEnd:po}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case mo:r=t,l=2*e-n;break;case go:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case mo:a=t,o=2*n-e;break;case go:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),S=x*x,p=S*x,f=-u*p+2*u*S-u*x,E=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*x+1,R=(-1-g)*p+(1.5+g)*S+.5*x,_=g*p-g*S;for(let T=0;T!==l;++T)r[T]=f*a[h+T]+E*a[c+T]+R*a[o+T]+_*a[m+T];return r}},Dr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*m+a[o+u]*h;return r}},Nr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ur=class extends Hn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,m=this.outTangents;if(!h||!m){let x=(n-e)/(s-e),S=1-x;for(let p=0;p!==l;++p)r[p]=a[c+p]*S+a[o+p]*x;return r}let u=l*2,g=t-1;for(let x=0;x!==l;++x){let S=a[c+x],p=a[o+x],f=g*u+x*2,E=m[f],R=m[f+1],_=t*u+x*2,T=h[_],A=h[_+1],d=$h(n,e,E,T,s);r[x]=Fc(d,S,R,A,p)}return r}};function Fc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $h(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Fc(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=jh(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Be=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yi(e,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yi(t.times,Array),values:yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sr(t.settings)&&(n.settings={inTangents:yi(t.settings.inTangents,Array),outTangents:yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ur(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qi:e=this.InterpolantFactoryMethodDiscrete;break;case vr:e=this.InterpolantFactoryMethodLinear;break;case lr:e=this.InterpolantFactoryMethodSmooth;break;case fo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Tt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qi;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return lr;case this.InterpolantFactoryMethodBezier:return fo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sr(this.settings)&&(Kl(this.settings.inTangents,t),Kl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sr(this.settings)&&(jl(this.settings.inTangents,t),jl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){It("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){It("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Th(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lr,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let m=l*n,u=m-n,g=m+n;for(let x=0;x!==n;++x){let S=e[m+x];if(S!==e[u+x]||S!==e[g+x]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let m=l*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Be.prototype.ValueTypeName="";Be.prototype.TimeBufferType=Float32Array;Be.prototype.ValueBufferType=Float32Array;Be.prototype.DefaultInterpolation=vr;var Wn=class extends Be{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=qi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Fr.prototype.ValueTypeName="color";var Or=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Or.prototype.ValueTypeName="number";var Br=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-l,a,c,o);return r}},us=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Br(this.times,this.values,this.getValueSize(),t)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Be{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=qi;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};zr.prototype.ValueTypeName="vector";var Vr=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oc=new Vr,Gr=class{constructor(t){this.manager=t!==void 0?t:Oc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new V,ar=new Ye,pn=new V,ds=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rr,ar,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(rr,ar,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zn=new V,$l=new zt,tc=new zt,Re=class extends ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,$l,tc),e.subVectors(tc,$l)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pi=class extends ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var fs=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Si=-90,Mi=1,Di=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Si,Mi,t,e);s.layers=this.layers,this.add(s);let r=new Re(Si,Mi,t,e);r.layers=this.layers,this.add(r);let a=new Re(Si,Mi,t,e);a.layers=this.layers,this.add(a);let l=new Re(Si,Mi,t,e);l.layers=this.layers,this.add(l);let o=new Re(Si,Mi,t,e);o.layers=this.layers,this.add(o);let c=new Re(Si,Mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Ze)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Yi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},kr=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jo="\\[\\]\\.:\\/",tu=new RegExp("["+Jo+"]","g"),Qo="[^"+Jo+"]",eu="[^"+Jo.replace("\\.","")+"]",nu=/((?:WC+[\/:])*)/.source.replace("WC",Qo),iu=/(WCOD+)?/.source.replace("WCOD",eu),su=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qo),ru=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qo),au=new RegExp("^"+nu+iu+su+ru+"$"),ou=["material","materials","bones","map"],or=["__proto__","constructor","prototype"],vo=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tu,"")}static parseTrackName(t){let e=au.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ou.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(or.includes(n)||or.includes(e.objectIndex)||or.includes(s)||or.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=vo;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sg=new Float32Array(1);var nl=class nl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nl.prototype.isMatrix2=!0;var yo=nl;var wn=lu();function lu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function cu(i){Math.abs(i)>65504&&Tt("DataUtils.toHalfFloat(): Value out of range."),i=Gt(i,-65504,65504),wn.floatView[0]=i;let t=wn.uint32View[0],e=t>>23&511;return wn.baseTable[e]+((t&8388607)>>wn.shiftTable[e])}function hu(i){let t=i>>10;return wn.uint32View[0]=wn.mantissaTable[wn.offsetTable[t]+(i&1023)]+wn.exponentTable[t],wn.floatView[0]}var ps=class{static toHalfFloat(t){return cu(t)}static fromHalfFloat(t){return hu(t)}};function Ko(i,t,e,n){let s=uu(n);switch(e){case zo:return i*t;case ys:return i*t/s.components*s.byteLength;case jr:return i*t/s.components*s.byteLength;case Yn:return i*t*2/s.components*s.byteLength;case $r:return i*t*2/s.components*s.byteLength;case Vo:return i*t*3/s.components*s.byteLength;case Ve:return i*t*4/s.components*s.byteLength;case ta:return i*t*4/s.components*s.byteLength;case Ss:case Ms:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case As:case bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:case sa:return Math.max(i,16)*Math.max(t,8)/4;case ea:case ia:return Math.max(i,8)*Math.max(t,8)/2;case ra:case aa:case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case Es:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case Ta:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _s:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uu(i){switch(i){case Pe:case Uo:return{byteLength:1,components:1};case Fi:case Fo:case ze:return{byteLength:2,components:1};case Qr:case Kr:return{byteLength:2,components:4};case hn:case Jr:case tn:return{byteLength:4,components:1};case Oo:case Bo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fu(i){let t=new WeakMap;function e(o,c){let h=o.array,m=o.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),o.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let S=u[g],p=u[x];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++g,u[g]=p)}u.length=g+1;for(let x=0,S=u.length;x<S;x++){let p=u[x];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=t.get(o);(!m||m.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mu=`#ifdef USE_ALPHAHASH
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
#endif`,gu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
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
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Cu=`#ifdef USE_BUMPMAP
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ou=`#define PI 3.141592653589793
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
} // validated`,Bu=`vec3 transformedNormal = objectNormal;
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
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ku=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rd=`#ifdef USE_ANISOTROPY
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`uniform sampler2D dfgLUT;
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
}`,dd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,Ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Td=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jd=`float getShadowMask() {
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
}`,$d=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mf=`uniform sampler2D t2D;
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform float backgroundBlurriness;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,Af=`#define DISTANCE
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
}`,bf=`#define DISTANCE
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`uniform float scale;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Rf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,Lf=`#define LAMBERT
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
}`,Pf=`#define MATCAP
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
}`,Df=`#define MATCAP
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
}`,Nf=`#define NORMAL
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
}`,Uf=`#define NORMAL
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
}`,Ff=`#define PHONG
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
}`,Of=`#define PHONG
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
}`,Bf=`#define STANDARD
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
}`,zf=`#define STANDARD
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
}`,Vf=`#define TOON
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
}`,Gf=`#define TOON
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
}`,kf=`uniform float size;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Xf=`uniform vec3 color;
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
}`,qf=`uniform float rotation;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:pu,alphahash_pars_fragment:mu,alphamap_fragment:gu,alphamap_pars_fragment:xu,alphatest_fragment:vu,alphatest_pars_fragment:yu,aomap_fragment:Su,aomap_pars_fragment:Mu,batching_pars_vertex:Au,batching_vertex:bu,begin_vertex:Eu,beginnormal_vertex:_u,bsdfs:Tu,iridescence_fragment:wu,bumpmap_pars_fragment:Cu,clipping_planes_fragment:Ru,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Lu,clipping_planes_vertex:Pu,color_fragment:Du,color_pars_fragment:Nu,color_pars_vertex:Uu,color_vertex:Fu,common:Ou,defaultnormal_vertex:Bu,displacementmap_pars_vertex:zu,displacementmap_vertex:Vu,emissivemap_fragment:Gu,emissivemap_pars_fragment:ku,colorspace_fragment:Hu,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:qu,envmap_pars_fragment:Zu,envmap_pars_vertex:Yu,envmap_physical_pars_fragment:rd,envmap_vertex:Ju,fog_vertex:Qu,fog_pars_vertex:Ku,fog_fragment:ju,fog_pars_fragment:$u,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:ad,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:fd,lights_fragment_end:pd,lightprobes_pars_fragment:md,logdepthbuf_fragment:gd,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:yd,map_fragment:Sd,map_pars_fragment:Md,map_particle_fragment:Ad,map_particle_pars_fragment:bd,metalnessmap_fragment:Ed,metalnessmap_pars_fragment:_d,morphinstance_vertex:Td,morphcolor_vertex:wd,morphnormal_vertex:Cd,morphtarget_pars_vertex:Rd,morphtarget_vertex:Id,normal_fragment_begin:Ld,normal_fragment_maps:Pd,normal_pars_fragment:Dd,normal_pars_vertex:Nd,normal_vertex:Ud,normalmap_pars_fragment:Fd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Vd,opaque_fragment:Gd,packing:kd,premultiplied_alpha_fragment:Hd,project_vertex:Wd,dithering_fragment:Xd,dithering_pars_fragment:qd,roughnessmap_fragment:Zd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:Qd,shadowmap_vertex:Kd,shadowmask_pars_fragment:jd,skinbase_vertex:$d,skinning_pars_vertex:tf,skinning_vertex:ef,skinnormal_vertex:nf,specularmap_fragment:sf,specularmap_pars_fragment:rf,tonemapping_fragment:af,tonemapping_pars_fragment:of,transmission_fragment:lf,transmission_pars_fragment:cf,uv_pars_fragment:hf,uv_pars_vertex:uf,uv_vertex:df,worldpos_vertex:ff,background_vert:pf,background_frag:mf,backgroundCube_vert:gf,backgroundCube_frag:xf,cube_vert:vf,cube_frag:yf,depth_vert:Sf,depth_frag:Mf,distance_vert:Af,distance_frag:bf,equirect_vert:Ef,equirect_frag:_f,linedashed_vert:Tf,linedashed_frag:wf,meshbasic_vert:Cf,meshbasic_frag:Rf,meshlambert_vert:If,meshlambert_frag:Lf,meshmatcap_vert:Pf,meshmatcap_frag:Df,meshnormal_vert:Nf,meshnormal_frag:Uf,meshphong_vert:Ff,meshphong_frag:Of,meshphysical_vert:Bf,meshphysical_frag:zf,meshtoon_vert:Vf,meshtoon_frag:Gf,points_vert:kf,points_frag:Hf,shadow_vert:Wf,shadow_frag:Xf,sprite_vert:qf,sprite_frag:Zf},Is=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:ai});r.uniforms.tEquirect.value=e;let a=new Qe(s,r),l=e.minFilter;return e.minFilter===Nn&&(e.minFilter=Se),new Di(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Na=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Di(1,10,null),this._boxMesh=new Qe(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Dn||t.mapping===Zn?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ua(i,t,e){return new Is(i,{minFilter:Nn,generateMipmaps:t,type:ze,colorSpace:ii,depthBuffer:e})}function Bi(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:Ot.cube_vert,fragmentShader:e,side:Ae,blending:ai,depthTest:!1,depthWrite:!1})}function Bc(i){return Bi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zc(i){return Bi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yf=256,Vc=256,Jf=512,rl=class{constructor(t){this._cubeMapGenerator=new Na(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(La(6/r),16),Yf),l=Math.min(2*a,Vc),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ua(a,!1,!1),n.texture.minFilter=Se);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qf());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Dn||t.mapping===Zn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(La(s),Vc),Jf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ua(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qf(){return Bi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Mn={basic:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:we([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:we([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:we([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:we([dt.points,dt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:we([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:we([dt.common,dt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:we([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:we([dt.sprite,dt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:we([dt.common,dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:we([dt.lights,dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Mn.physical={uniforms:we([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Pa={r:0,b:0,g:0},Kf=new $t,ah=new Pt;ah.set(-1,0,0,0,1,0,0,0,1);function jf(i,t,e,n,s,r){let a=new Xt(0),l=s===!0?0:1,o,c,h=null,m=0,u=null,g=new WeakMap,x=null;function S(T){let A=T.isScene===!0?T.background:null;if(A&&A.isTexture){let d=A.mapping;(d===Dn||d===Zn||d===xs||d===vs)&&T.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(T):A=t.get(A)}return A}function p(T){let A=T.background,d=g.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(T,d));let M=T.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==M){let D=A.image;if(!(D&&(A.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new rl(i)),d.renderTarget=x.fromTexture(A,M,d.renderTarget),d.texture!==A&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),A.addEventListener("dispose",d.onTextureDispose),d.texture=A),d.version=A.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(T){let A=!1,d=S(T);d===null?R(a,l):d&&d.isColor&&(R(d,1),A=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(T,A){let d=S(A);d&&d.isCubeTexture?(c===void 0&&(c=new Qe(new kn(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:li(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kf.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ah),c.material.toneMapped=Wt.getTransfer(d.colorSpace)!==Yt,(h!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(o===void 0&&(o=new Qe(new ri(2,2),new Ke({name:"BackgroundMaterial",uniforms:li(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=d,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=Wt.getTransfer(d.colorSpace)!==Yt,d.matrixAutoUpdate===!0&&d.updateMatrix(),o.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||m!==d.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function R(T,A){T.getRGB(Pa,Yo(i)),e.buffers.color.setClear(Pa.r,Pa.g,Pa.b,A,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),l=A,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,R(a,l)},render:f,addToRenderList:E,dispose:_}}function $f(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(N,O,L,B,H){let J=!1,k=m(N,B,L,O);r!==k&&(r=k,c(r.object)),J=g(N,B,L,H),J&&x(N,B,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(N,O,L,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function o(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function m(N,O,L,B){let H=B.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let k=N.isInstancedMesh===!0?N.id:0,K=J[k];K===void 0&&(K={},J[k]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let j=W[H];return j===void 0&&(j=u(o()),W[H]=j),j}function u(N){let O=[],L=[],B=[];for(let H=0;H<e;H++)O[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:N,attributes:{},index:null}}function g(N,O,L,B){let H=r.attributes,J=O.attributes,k=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],xt=J[W];if(xt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(xt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(xt=N.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function x(N,O,L,B){let H={},J=O.attributes,k=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=J[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),H[W]=xt,k++}r.attributes=H,r.attributesNum=k,r.index=B}function S(){let N=r.newAttributes;for(let O=0,L=N.length;O<L;O++)N[O]=0}function p(N){f(N,0)}function f(N,O){let L=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;L[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),H[N]!==O&&(i.vertexAttribDivisor(N,O),H[N]=O)}function E(){let N=r.newAttributes,O=r.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==N[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function R(N,O,L,B,H,J,k){k===!0?i.vertexAttribIPointer(N,O,L,H,J):i.vertexAttribPointer(N,O,L,B,H,J)}function _(N,O,L,B){S();let H=B.attributes,J=L.getAttributes(),k=O.defaultAttributeValues;for(let K in J){let W=J[K];if(W.location>=0){let j=H[K];if(j===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let gt=j.normalized,xt=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;let Y=Vt.buffer,ft=Vt.type,yt=Vt.bytesPerElement,_t=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===Jr;if(j.isInterleavedBufferAttribute){let pt=j.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=j.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)f(W.location+wt,pt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let wt=0;wt<W.locationSize;wt++)p(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let wt=0;wt<W.locationSize;wt++)R(W.location+wt,xt/W.locationSize,ft,gt,Nt*yt,(ce+xt/W.locationSize*wt)*yt,_t)}else{if(j.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt,j.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pt=0;pt<W.locationSize;pt++)R(W.location+pt,xt/W.locationSize,ft,gt,xt*yt,xt/W.locationSize*pt*yt,_t)}}else if(k!==void 0){let gt=k[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}E()}function T(){D();for(let N in n){let O=n[N];for(let L in O){let B=O[L];for(let H in B){let J=B[H];for(let k in J)h(J[k].object),delete J[k];delete B[H]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let L in O){let B=O[L];for(let H in B){let J=B[H];for(let k in J)h(J[k].object),delete J[k];delete B[H]}}delete n[N.id]}function d(N){for(let O in n){let L=n[O];for(let B in L){let H=L[B];if(H[N.id]===void 0)continue;let J=H[N.id];for(let k in J)h(J[k].object),delete J[k];delete H[N.id]}}}function M(N){for(let O in n){let L=n[O],B=N.isInstancedMesh===!0?N.id:0,H=L[B];if(H!==void 0){for(let J in H){let k=H[J];for(let K in k)h(k[K].object),delete k[K];delete H[J]}delete L[B],Object.keys(L).length===0&&delete n[O]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:p,disableUnusedAttributes:E}}function tp(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ep(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Ve&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let M=d===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Pe&&d!==tn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:_,maxSamples:T,samples:A}}function np(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,l=new Pt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,S=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let E=r?0:n,R=E*4,_=f.clippingState||null;o.value=_,_=h(x,u,R,g);for(let T=0;T!==R;++T)_[T]=e[T];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,g,x){let S=m!==null?m.length:0,p=null;if(S!==0){if(p=o.value,x!==!0||p===null){let f=g+S*4,E=u.matrixWorldInverse;l.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let R=0,_=g;R!==S;++R,_+=4)a.copy(m[R]).applyMatrix4(E,l),a.normal.toArray(p,_),p[_+3]=a.constant}o.value=p,o.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var Gc=256,ip=3,sp=20,oh=256,lh=16,rp=3,ap=new V,op=new Xt,Fa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Na(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=ap}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=o.autoClear,u=o.autoClearColor,g=o.autoClearDepth,x=o.autoClearStencil,S=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(t.background=o.getClearColor(op));let p=new Di(n,s,h);return p.position.copy(l),p.update(o,t),o.autoClear=m,o.autoClearColor=u,o.autoClearDepth=g,o.autoClearStencil=x,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gc,La(t))}_fromTexture(t,e){t.mapping===Dn||t.mapping===Zn?this._setSize(t.image.length===0?Gc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ua(t,!1,!1),n=Math.log2(t)-ip;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ua(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lp(),this._integrationMaterial=cp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-rp)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(oh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lp(){return Bi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oh}u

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
	`)}function cp(){return Bi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lh}},`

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
	`)}function hp(){return Bi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sp}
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
	`)}function up(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===xs||g===vs)if(t.has(u)){let x=t.get(u).texture;return l(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new Is(x.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),l(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===xs||g===vs,S=g===Dn||g===Zn;if(x||S){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Fa(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let E=u.image;return x&&E&&E.height>0||S&&E&&o(E)?(n===null&&(n=new Fa(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function l(u,g){return g===xs?u.mapping=Dn:g===vs&&(u.mapping=Zn),u}function o(u){let g=0,x=6;for(let S=0;S<x;S++)u[S]!==void 0&&g++;return g===x}function c(u){let g=u.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function dp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mn("WebGLRenderer: "+n+" extension not supported."),s}}}function fp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){o(x.target)}function o(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(x){let S=x.attributes;for(let p in S)t.update(S[p],i.ARRAY_BUFFER)}function m(x){let S=x.index,p=x.attributes.position,f=0;if(p===void 0)return;let E=S!==null?S.count:p.count-1,R=p.count>=65535?es:ts,_=new R(Math.ceil(E/3)*6,1),T=_.array;if(S!==null){let d=S.array;f=S.version;for(let M=0,D=0;M<E;M+=3){let C=d[M+0],N=d[M+1],O=d[M+2];T[D++]=C,T[D++]=N,T[D++]=N,T[D++]=O,T[D++]=O,T[D++]=C}}else{f=p.version;for(let d=0,M=0;d<E;d+=3){let D=d+0,C=d+1,N=d+2;T[M++]=D,T[M++]=C,T[M++]=C,T[M++]=N,T[M++]=N,T[M++]=D}}_.version=f;let A=r.get(x);A&&t.remove(A),r.set(x,_)}function u(x){let S=r.get(x);if(S){let p=x.index;p!==null&&S.version<p.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let S=s[x].deref();S!==void 0&&o(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function pp(i,t,e){let n;function s(m){n=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function o(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let S=0;for(let p=0;p<g;p++)S+=u[p];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function mp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gp(i,t,e){let n=new WeakMap,s=new Kt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==m){let D=function(){d.dispose(),n.delete(l),l.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],R=0;g===!0&&(R=1),x===!0&&(R=2),S===!0&&(R=3);let _=l.attributes.position.count*R,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*T*4*m),d=new Qi(A,_,T,m);d.type=tn,d.needsUpdate=!0;let M=R*4;for(let C=0;C<m;C++){let N=p[C],O=f[C],L=E[C],B=_*T*4*C;for(let H=0;H<N.count;H++){let J=H*M;g===!0&&(s.fromBufferAttribute(N,H),A[B+J+0]=s.x,A[B+J+1]=s.y,A[B+J+2]=s.z,A[B+J+3]=0),x===!0&&(s.fromBufferAttribute(O,H),A[B+J+4]=s.x,A[B+J+5]=s.y,A[B+J+6]=s.z,A[B+J+7]=0),S===!0&&(s.fromBufferAttribute(L,H),A[B+J+8]=s.x,A[B+J+9]=s.y,A[B+J+10]=s.z,A[B+J+11]=L.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new zt(_,T)},n.set(l,u),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let x=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var vp={[To]:"LINEAR_TONE_MAPPING",[wo]:"REINHARD_TONE_MAPPING",[Co]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Lo]:"AGX_TONE_MAPPING",[Po]:"NEUTRAL_TONE_MAPPING",[Io]:"CUSTOM_TONE_MAPPING"};function yp(i,t,e,n,s,r){let a=new Ie(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Le;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let m=new Li({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qe(h,m),g=new Pi(-1,1,1,-1,0,1),x=null,S=null,p=!1,f,E=null,R=[],_=!1,T=performance.now();this.setSize=function(A,d){a.setSize(A,d),l!==null&&l.setSize(A,d),o!==null&&o.setSize(A,d);for(let M=0;M<R.length;M++){let D=R[M];D.setSize&&D.setSize(A,d)}},this.setEffects=function(A){R=A,_=R.length>0&&R[0].isRenderPass===!0;let d=a.width,M=a.height;R.length>0&&l===null&&(l=new Ie(d,M,{type:ze,depthBuffer:!1,stencilBuffer:!1}),o=new Ie(d,M,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&R.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ln(d,M),r===!0&&(c.format=yn,c.type=oi)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<R.length;C++){let N=R[C];N.setSize&&N.setSize(d,M),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(A,d){if(p||A.toneMapping===$e&&R.length===0)return!1;if(E=d,d!==null){let M=d.width,D=d.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return _===!1&&A.setRenderTarget(a),f=A.toneMapping,A.toneMapping=$e,!0},this.hasRenderPass=function(){return _},this.end=function(A){A.toneMapping=f,p=!0;let d=performance.now(),M=(d-T)/1e3;T=d;let D=a,C=l;for(let N=0;N<R.length;N++){let O=R[N];O.enabled!==!1&&(O.render(A,C,D,M),O.needsSwap!==!1&&(D=C,C=C===l?o:l))}if(x!==A.outputColorSpace||S!==A.toneMapping){x=A.outputColorSpace,S=A.toneMapping,m.defines={},Wt.getTransfer(x)===Yt&&(m.defines.SRGB_TRANSFER="");let N=vp[S];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,A.setRenderTarget(E),A.render(u,g),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var ch=new Me,hh=new Ln(1,1),uh=new os(1),dh=new Qi,fh=new Ar,ph=new rs,kc=[],Hc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),qc=new Float32Array(4);function zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kc[s];if(r===void 0&&(r=new Float32Array(s),kc[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function Ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;qc.set(n),i.uniformMatrix2fv(this.addr,!1,qc),ge(e,n)}}function _p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),ge(e,n)}}function Tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),ge(e,n)}}function wp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function Lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function za(i){return i.version===0&&(i.compareFunction=Wo,i.needsUpdate=!0),i}function Up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=za(hh):r=ch,e.setTexture2D(t||r,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fh,s)}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=za(uh):r=ph,e.setTextureCube(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dh,s)}function zp(i){switch(i){case 5126:return Sp;case 35664:return Mp;case 35665:return Ap;case 35666:return bp;case 35674:return Ep;case 35675:return _p;case 35676:return Tp;case 5124:case 35670:return wp;case 35667:case 35671:return Cp;case 35668:case 35672:return Rp;case 35669:case 35673:return Ip;case 5125:return Lp;case 36294:return Pp;case 36295:return Dp;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}function Vp(i,t){i.uniform1fv(this.addr,t)}function Gp(i,t){let e=zi(t,this.size,2);i.uniform2fv(this.addr,e)}function kp(i,t){let e=zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Hp(i,t){let e=zi(t,this.size,4);i.uniform4fv(this.addr,e)}function Wp(i,t){let e=zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xp(i,t){let e=zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qp(i,t){let e=zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zp(i,t){i.uniform1iv(this.addr,t)}function Yp(i,t){i.uniform2iv(this.addr,t)}function Jp(i,t){i.uniform3iv(this.addr,t)}function Qp(i,t){i.uniform4iv(this.addr,t)}function Kp(i,t){i.uniform1uiv(this.addr,t)}function jp(i,t){i.uniform2uiv(this.addr,t)}function $p(i,t){i.uniform3uiv(this.addr,t)}function tm(i,t){i.uniform4uiv(this.addr,t)}function em(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=za(hh):a=ch;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function nm(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fh,r[a])}function im(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=za(uh):a=ph;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function sm(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dh,r[a])}function rm(i){switch(i){case 5126:return Vp;case 35664:return Gp;case 35665:return kp;case 35666:return Hp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return Zp;case 35667:case 35671:return Yp;case 35668:case 35672:return Jp;case 35669:case 35673:return Qp;case 5125:return Kp;case 36294:return jp;case 36295:return $p;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}var al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zp(e.type)}},ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function Zc(i,t){i.seq.push(t),i.map[t.id]=t}function am(i,t,e){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),a=il.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Zc(e,c===void 0?new al(l,i,t):new ol(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new ll(l),Zc(e,m)),e=m}}}var Oi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);am(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var om=37297,lm=0;function cm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Jc=new Pt;function hm(i){Wt._getMatrix(Jc,Wt.workingColorSpace,i);let t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Zi:return[t,"LinearTransferOETF"];case Yt:return[t,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cm(i.getShaderSource(t),l)}else return r}function um(i,t){let e=hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dm={[To]:"Linear",[wo]:"Reinhard",[Co]:"Cineon",[Ro]:"ACESFilmic",[Lo]:"AgX",[Po]:"Neutral",[Io]:"Custom"};function fm(i,t){let e=dm[t];return e===void 0?(Tt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Da=new V;function pm(){Wt.getLuminanceCoefficients(Da);let i=Da.x.toFixed(4),t=Da.y.toFixed(4),e=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function gm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Rs(i){return i!==""}function Kc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(i){return i.replace(vm,ym)}function ym(i,t){let e=Ot[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cl(e)}var Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(i){return i.replace(Sm,Mm)}function Mm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Am={[ms]:"SHADOWMAP_TYPE_PCF",[Ni]:"SHADOWMAP_TYPE_VSM"};function bm(i){return Am[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Em={[Zn]:"ENVMAP_MODE_REFRACTION"};function _m(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Em[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tm={[_o]:"ENVMAP_BLENDING_MULTIPLY",[vc]:"ENVMAP_BLENDING_MIX",[yc]:"ENVMAP_BLENDING_ADD"};function wm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tm[i.combine]||"ENVMAP_BLENDING_NONE"}function Cm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=bm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_m(e),m=wm(e),u=mm(e),g=gm(r),x=s.createProgram(),S,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(S=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$e?"#define TONE_MAPPING":"",e.toneMapping!==$e?Ot.tonemapping_pars_fragment:"",e.toneMapping!==$e?fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,um("linearToOutputTexel",e.outputColorSpace),pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=cl(a),a=Kc(a,e),a=jc(a,e),l=cl(l),l=Kc(l,e),l=jc(l,e),a=$c(a),l=$c(l),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",e.glslVersion===Ts?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ts?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=f+S+a,R=f+p+l,_=Yc(s,s.VERTEX_SHADER,E),T=Yc(s,s.FRAGMENT_SHADER,R);s.attachShader(x,_),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(T)||"",B=N.trim(),H=O.trim(),J=L.trim(),k=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,T);else{let W=Qc(s,_,"vertex"),j=Qc(s,T,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+W+`
`+j)}else B!==""?Tt("WebGLProgram: Program Info Log:",B):(H===""||J==="")&&(K=!1);K&&(C.diagnostics={runnable:k,programLog:B,vertexShader:{log:H,prefix:S},fragmentShader:{log:J,prefix:p}})}s.deleteShader(_),s.deleteShader(T),d=new Oi(s,x),M=xm(s,x)}let d;this.getUniforms=function(){return d===void 0&&A(this),d};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,om)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=T,this}var Rm=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ul(t),e.set(t,n)),n}},ul=class{constructor(t){this.id=Rm++,this.code=t,this.usedTimes=0}};function Im(i){return i===Yn||i===Es||i===_s}function Lm(i,t,e,n,s,r){let a=new Ki,l=new hl,o=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return o.add(d),d===0?"uv":`uv${d}`}function x(d,M,D,C,N,O){let L=C.fog,B=N.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,k=t.get(d.envMap||H,J),K=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Tt("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=j!==void 0?j.length:0,xt=0;B.morphAttributes.position!==void 0&&(xt=1),B.morphAttributes.normal!==void 0&&(xt=2),B.morphAttributes.color!==void 0&&(xt=3);let Vt,Y,ft,yt;if(K){let ut=Mn[K];Vt=ut.vertexShader,Y=ut.fragmentShader}else{Vt=d.vertexShader,Y=d.fragmentShader;let ut=l.getVertexShaderStage(d),Ft=l.getFragmentShaderStage(d);l.update(d,ut,Ft),ft=ut.id,yt=Ft.id}let _t=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ce=N.isBatchedMesh===!0,wt=!!d.map,Jt=!!d.matcap,ie=!!k,kt=ie&&k.isPMREMTexture===!0,ve=!!d.aoMap,oe=!!d.lightMap,Ge=!!d.bumpMap&&d.wireframe===!1,se=!!d.normalMap,en=!!d.displacementMap,ye=!!d.emissiveMap,De=!!d.metalnessMap,ke=!!d.roughnessMap,He=d.anisotropy>0,P=d.clearcoat>0,We=d.diffuseRoughness>0,re=d.dispersion>0,ae=d.retroreflectivity>0,rt=d.iridescence>0,fe=d.sheen>0,Ct=d.transmission>0,Dt=He&&!!d.anisotropyMap,b=P&&!!d.clearcoatMap,v=P&&!!d.clearcoatNormalMap,U=P&&!!d.clearcoatRoughnessMap,$=We&&!!d.diffuseRoughnessMap,Q=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=fe&&!!d.sheenColorMap,q=fe&&!!d.sheenRoughnessMap,Z=!!d.specularMap,st=!!d.specularColorMap,vt=!!d.specularIntensityMap,w=Ct&&!!d.transmissionMap,X=Ct&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,Rt=!!d.extensions,et=$e;d.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=kt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,bt={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Vt,fragmentShader:Y,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:yt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ce,batchingColor:ce&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:wt,matcap:Jt,envMap:ie,envMapMode:ie&&k.mapping,envMapPMREM:kt,envMapMaxLod:kt?Ut.length-1:null,envMapSize:kt?Ut[0].width:null,aoMap:ve,lightMap:oe,bumpMap:Ge,normalMap:se,displacementMap:en,emissiveMap:ye,normalMapObjectSpace:se&&d.normalMapType===Ac,normalMapTangentSpace:se&&d.normalMapType===Go,packedNormalMap:se&&d.normalMapType===Go&&Im(d.normalMap.format),metalnessMap:De,roughnessMap:ke,anisotropy:He,anisotropyMap:Dt,clearcoat:P,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:We,diffuseRoughnessMap:$,dispersion:re,retroreflection:ae,iridescence:rt,iridescenceMap:Q,iridescenceThicknessMap:it,sheen:fe,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Z,specularColorMap:st,specularIntensityMap:vt,transmission:Ct,transmissionMap:w,thicknessMap:X,gradientMap:tt,opaque:d.transparent===!1&&d.blending===Ui&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:wt&&g(d.map.channel),aoMapUv:ve&&g(d.aoMap.channel),lightMapUv:oe&&g(d.lightMap.channel),bumpMapUv:Ge&&g(d.bumpMap.channel),normalMapUv:se&&g(d.normalMap.channel),displacementMapUv:en&&g(d.displacementMap.channel),emissiveMapUv:ye&&g(d.emissiveMap.channel),metalnessMapUv:De&&g(d.metalnessMap.channel),roughnessMapUv:ke&&g(d.roughnessMap.channel),anisotropyMapUv:Dt&&g(d.anisotropyMap.channel),clearcoatMapUv:b&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:Z&&g(d.specularMap.channel),specularColorMapUv:st&&g(d.specularColorMap.channel),specularIntensityMapUv:vt&&g(d.specularIntensityMap.channel),transmissionMapUv:w&&g(d.transmissionMap.channel),thicknessMapUv:X&&g(d.thicknessMap.channel),alphaMapUv:nt&&g(d.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(se||He),vertexNormals:!!B.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(wt||nt),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||B.attributes.normal===void 0&&se===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:xt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:wt&&d.map.isVideoTexture===!0&&Wt.getTransfer(d.map.colorSpace)===Yt,decodeVideoTextureEmissive:ye&&d.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(d.emissiveMap.colorSpace)===Yt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===je,flipSided:d.side===Ae,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Rt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&d.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=o.has(1),bt.vertexUv2s=o.has(2),bt.vertexUv3s=o.has(3),o.clear(),bt}function S(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)M.push(D),M.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(p(M,d),f(M,d)),M.push(d.customProgramCacheKey),M.join()}function p(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function E(d){let M=u[d.type],D;if(M){let C=Mn[M];D=Uc.clone(C.uniforms)}else D=d.uniforms;return D}function R(d,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Cm(i,M,d,s),c.push(D),h.set(M,D)),D}function _(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function T(d){l.remove(d)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:E,acquireProgram:R,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:A}}function Pm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function l(u,g,x,S,p,f){let E=i[t];return E===void 0?(E={id:u.id,object:u,geometry:g,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:f},i[t]=E):(E.id=u.id,E.object=u,E.geometry=g,E.material=x,E.materialVariant=a(u),E.groupOrder=S,E.renderOrder=u.renderOrder,E.z=p,E.group=f),t++,E}function o(u,g,x,S,p,f,E){E.reversedDepth===!0&&(p=-p);let R=l(u,g,x,S,p,f);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function c(u,g,x,S,p,f){let E=l(u,g,x,S,p,f);x.transmission>0?n.unshift(E):x.transparent===!0?s.unshift(E):e.unshift(E)}function h(u,g){e.length>1&&e.sort(u||Dm),n.length>1&&n.sort(g||eh),s.length>1&&s.sort(g||eh)}function m(){for(let u=t,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:m,sort:h}}function Nm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nh,i.set(n,[a])):s>=r.length?(a=new nh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Um(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Xt};break;case"SpotLight":e={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Om=0;function Bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zm(i){let t=new Um,e=Fm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new $t,a=new $t;function l(c){let h=0,m=0,u=0,g=0,x=0,S=0,p=0,f=0,E=0,R=0,_=0,T=0,A=0,d=0,M=0,D=0;c.sort(Bm);for(let N=0,O=c.length;N<O;N++){let L=c[N],B=L.color,H=L.intensity,J=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yn?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*H,m+=B.g*H,u+=B.b*H;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=k;let gt=W.getViewportCount();for(let xt=0;xt<gt;xt++)n.sunShadowMatrix[S+xt]=W.getMatrix(xt),n.sunShadowCascade[S+xt]=W._cascadeData[xt];S+=gt,x++}n.sun[g]=K,g++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=L.shadow.matrix,T++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[E]=K;let W=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[E]=W.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[E]=j,n.spotShadowMap[E]=k,d++}E++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=K,R++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=k,n.pointShadowMatrix[f]=L.shadow.matrix,A++}n.point[f]=K,f++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(H),K.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[_]=K,_++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let C=n.hash;(C.sunLength!==g||C.directionalLength!==p||C.pointLength!==f||C.spotLength!==E||C.rectAreaLength!==R||C.hemiLength!==_||C.numSunShadows!==x||C.numDirectionalShadows!==T||C.numPointShadows!==A||C.numSpotShadows!==d||C.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=p,n.spot.length=E,n.rectArea.length=R,n.point.length=f,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,C.sunLength=g,C.directionalLength=p,C.pointLength=f,C.spotLength=E,C.rectAreaLength=R,C.hemiLength=_,C.numSunShadows=x,C.numDirectionalShadows=T,C.numPointShadows=A,C.numSpotShadows=d,C.numSpotMaps=M,n.version=Om++)}function o(c,h){let m=0,u=0,g=0,x=0,S=0,p=0,f=h.matrixWorldInverse;for(let E=0,R=c.length;E<R;E++){let _=c[E];if(_.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),m++}else if(_.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(_.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let T=n.rectArea[S];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(_.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),g++}else if(_.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:l,setupView:o,state:n}}function ih(i){let t=new zm(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function l(m){n.push(m)}function o(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Vm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new ih(i),t.set(s,[l])):r>=a.length?(l=new ih(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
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
}`,Hm=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Wm=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],sh=new $t,Cs=new V,sl=new V;function Xm(i,t,e){let n=new si,s=new zt,r=new zt,a=new Kt,l=new Ir,o=new Lr,c={},h=e.maxTextureSize,m={[qn]:Ae,[Ae]:qn,[je]:je},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Gm,fragmentShader:km}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new Le;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Qe(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let f=this.type;this.render=function(A,d,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===ic&&(Tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ai),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=f!==this.type;L&&d.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=A.length;B<H;B++){let J=A[B],k=J.shadow;if(k===void 0){Tt("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ni){if(J.isPointLight){Tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ie(s.x,s.y,{format:Yn,type:ze,minFilter:Se,magFilter:Se,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new Ln(s.x,s.y,tn),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=gn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ne,k.map.depthTexture.magFilter=ne}else J.isPointLight?(k.map=new Is(s.x),k.map.depthTexture=new os(s.x,hn)):(k.map=new Ie(s.x,s.y),k.map.depthTexture=new Ln(s.x,s.y,hn)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=gn,this.type===ms?(k.map.depthTexture.compareFunction=W?Ho:ko,k.map.depthTexture.minFilter=Se,k.map.depthTexture.magFilter=Se):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ne,k.map.depthTexture.magFilter=ne);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,M);let gt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let xt=0;xt<j;xt++){let Vt=k.getCamera(xt);if(J.isPointLight){let Y=k.camera,ft=k.matrix,yt=J.distance||Y.far;yt!==Y.far&&(Y.far=yt,Y.updateProjectionMatrix()),Cs.setFromMatrixPosition(J.matrixWorld),Y.position.copy(Cs),sl.copy(Y.position),sl.add(Hm[xt]),Y.up.copy(Wm[xt]),Y.lookAt(sl),Y.updateMatrixWorld(),ft.makeTranslation(-Cs.x,-Cs.y,-Cs.z),sh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(sh,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(xt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=k.getFrustum(xt),_(d,M,Vt,J,gt,this.type)}k.isPointLightShadow!==!0&&this.type===Ni&&E(k,M),k.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(D,C,N)};function E(A,d){let M=t.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ie(s.x,s.y,{format:Yn,type:ze}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,S,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(d,null,M,g,S,null)}function R(A,d,M,D){let C=null,N=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)C=N;else if(C=M.isPointLight===!0?o:l,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let O=C.uuid,L=d.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[L];H===void 0&&(H=C.clone(),B[L]=H,d.addEventListener("dispose",T)),C=H}if(C.visible=d.visible,C.wireframe=d.wireframe,D===Ni?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:m[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=M}return C}function _(A,d,M,D,C,N){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Ni)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let B=t.update(A),H=A.material;if(Array.isArray(H)){let J=B.groups;for(let k=0,K=J.length;k<K;k++){let W=J[k],j=H[W.materialIndex];if(j&&j.visible){let gt=R(A,j,D,N);A.onBeforeShadow(i,A,d,M,B,gt,W),i.renderBufferDirect(M,null,B,gt,A,W),A.onAfterShadow(i,A,d,M,B,gt,W)}}}else if(H.visible){let J=R(A,H,D,N);A.onBeforeShadow(i,A,d,M,B,J,null),i.renderBufferDirect(M,null,B,J,A,null),A.onAfterShadow(i,A,d,M,B,J,null)}}let L=A.children;for(let B=0,H=L.length;B<H;B++)_(L[B],d,M,D,C,N)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let D=c[M],C=A.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function qm(i,t){function e(){let w=!1,X=new Kt,tt=null,nt=new Kt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!w&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){w=ct},setClear:function(ct,ht,Rt,et,Ut){Ut===!0&&(ct*=et,ht*=et,Rt*=et),X.set(ct,ht,Rt,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Rt,et),nt.copy(X))},reset:function(){w=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let w=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!w&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=Dc[ht]),nt!==ht){switch(ht){case hr:i.depthFunc(i.NEVER);break;case ur:i.depthFunc(i.ALWAYS);break;case dr:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case fr:i.depthFunc(i.EQUAL);break;case pr:i.depthFunc(i.GEQUAL);break;case mr:i.depthFunc(i.GREATER);break;case gr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){w=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){w=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null;return{setTest:function(bt){w||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!w&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Ft){(tt!==bt||nt!==ut||ct!==Ft)&&(i.stencilFunc(bt,ut,Ft),tt=bt,nt=ut,ct=Ft)},setOp:function(bt,ut,Ft){(ht!==bt||Rt!==ut||et!==Ft)&&(i.stencilOp(bt,ut,Ft),ht=bt,Rt=ut,et=Ft)},setLocked:function(bt){w=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},m={},u={},g=new WeakMap,x=[],S=null,p=!1,f=null,E=null,R=null,_=null,T=null,A=null,d=null,M=new Xt(0,0,0),D=0,C=!1,N=null,O=null,L=null,B=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let j=null,gt={},xt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Y=new Kt().fromArray(xt),ft=new Kt().fromArray(Vt);function yt(w,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(w,ht),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let _t={};_t[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),pt(i.DEPTH_TEST),a.setFunc(bi),se(!1),en(So),pt(i.CULL_FACE),oe(ai);function pt(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Nt(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function ce(w,X){return w===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[w]===X?!1:(i.bindFramebuffer(w,X),u[w]=X,!0)}function wt(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),u[w]||null}function Jt(w,X){let tt=x,nt=!1;if(w){tt=g.get(X),tt===void 0&&(tt=[],g.set(X,tt));let ct=w.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=ct.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ie(w){return S!==w?(i.useProgram(w),S=w,!0):!1}let kt={[Pn]:i.FUNC_ADD,[sc]:i.FUNC_SUBTRACT,[rc]:i.FUNC_REVERSE_SUBTRACT};kt[ac]=i.MIN,kt[oc]=i.MAX;let ve={[Xr]:i.ZERO,[qr]:i.ONE,[lc]:i.SRC_COLOR,[Eo]:i.SRC_ALPHA,[fc]:i.SRC_ALPHA_SATURATE,[Zr]:i.DST_COLOR,[hc]:i.DST_ALPHA,[cc]:i.ONE_MINUS_SRC_COLOR,[gs]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[uc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[mc]:i.ONE_MINUS_CONSTANT_COLOR,[gc]:i.CONSTANT_ALPHA,[xc]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(w,X,tt,nt,ct,ht,Rt,et,Ut,bt){if(w===ai){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),w!==Wr){if(w!==f||bt!==C){if((E!==Pn||T!==Pn)&&(i.blendEquation(i.FUNC_ADD),E=Pn,T=Pn),bt)switch(w){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case Ao:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",w);break}else switch(w){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ao:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bo:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",w);break}R=null,_=null,A=null,d=null,M.set(0,0,0),D=0,f=w,C=bt}return}ct=ct||X,ht=ht||tt,Rt=Rt||nt,(X!==E||ct!==T)&&(i.blendEquationSeparate(kt[X],kt[ct]),E=X,T=ct),(tt!==R||nt!==_||ht!==A||Rt!==d)&&(i.blendFuncSeparate(ve[tt],ve[nt],ve[ht],ve[Rt]),R=tt,_=nt,A=ht,d=Rt),(et.equals(M)===!1||Ut!==D)&&(i.blendColor(et.r,et.g,et.b,Ut),M.copy(et),D=Ut),f=w,C=!1}function Ge(w,X){w.side===je?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=w.side===Ae;X&&(tt=!tt),se(tt),w.blending===Ui&&w.transparent===!1?oe(ai):oe(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let nt=w.stencilWrite;l.setTest(nt),nt&&(l.setMask(w.stencilWriteMask),l.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),l.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),De(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(w){N!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),N=w)}function en(w){w!==ec?(pt(i.CULL_FACE),w!==O&&(w===So?i.cullFace(i.BACK):w===nc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),O=w}function ye(w){w!==L&&(k&&i.lineWidth(w),L=w)}function De(w,X,tt){w?(pt(i.POLYGON_OFFSET_FILL),(B!==X||H!==tt)&&(B=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Nt(i.POLYGON_OFFSET_FILL)}function ke(w){w?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function He(w){w===void 0&&(w=i.TEXTURE0+J-1),j!==w&&(i.activeTexture(w),j=w)}function P(w,X,tt){tt===void 0&&(j===null?tt=i.TEXTURE0+J-1:tt=j);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==w||nt.texture!==X)&&(j!==tt&&(i.activeTexture(tt),j=tt),i.bindTexture(w,X||_t[w]),nt.type=w,nt.texture=X)}function We(){let w=gt[j];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function rt(){try{i.texSubImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function fe(){try{i.texSubImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function b(){try{i.texStorage2D(...arguments)}catch(w){It("WebGLState:",w)}}function v(){try{i.texStorage3D(...arguments)}catch(w){It("WebGLState:",w)}}function U(){try{i.texImage2D(...arguments)}catch(w){It("WebGLState:",w)}}function $(){try{i.texImage3D(...arguments)}catch(w){It("WebGLState:",w)}}function Q(w){return m[w]!==void 0?m[w]:i.getParameter(w)}function it(w,X){m[w]!==X&&(i.pixelStorei(w,X),m[w]=X)}function at(w){Y.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Y.copy(w))}function q(w){ft.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),ft.copy(w))}function Z(w,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(w);nt===void 0&&(nt=i.getUniformBlockIndex(X,w.name),i.uniformBlockBinding(X,nt,nt),tt.set(w,nt))}function st(w,X,tt){let ct=c.get(X).get(w);o[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),o[ct]=tt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},j=null,gt={},u={},o={},g=new WeakMap,x=[],S=null,p=!1,f=null,E=null,R=null,_=null,T=null,A=null,d=null,M=new Xt(0,0,0),D=0,C=!1,N=null,O=null,L=null,B=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:pt,disable:Nt,bindFramebuffer:ce,getBoundFramebuffer:wt,drawBuffers:Jt,useProgram:ie,setBlending:oe,setMaterial:Ge,setFlipSided:se,setCullFace:en,setLineWidth:ye,setPolygonOffset:De,setScissorTest:ke,activeTexture:He,bindTexture:P,unbindTexture:We,compressedTexImage2D:re,compressedTexImage3D:ae,texImage2D:U,texImage3D:$,pixelStorei:it,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:st,texStorage2D:b,texStorage3D:v,texSubImage2D:rt,texSubImage3D:fe,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:vt}}function Zm(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,m=new Set,u,g=new WeakMap,x=new Set,S=new FinalizationRegistry(b=>x.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,v){return p?new OffscreenCanvas(b,v):Ji("canvas")}function E(b,v,U){let $=1,Q=Dt(b);if((Q.width>U||Q.height>U)&&($=U/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let it=Math.floor($*Q.width),at=Math.floor($*Q.height);u===void 0&&(u=f(it,at));let q=v?f(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(b,0,0,it,at),Tt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+it+"x"+at+")."),q}else return"data"in b&&Tt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function R(b){return b.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function _(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,v,U,$,Q,it=!1){if(b!==null){if(i[b]!==void 0)return i[b];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let at;$&&(at=t.get("EXT_texture_norm16"),at||Tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=v;if(v===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8),U===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),U===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),v===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),v===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8),U===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),U===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),v===i.RGB&&(U===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),U===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),v===i.RGBA){let Z=it?Zi:Wt.getTransfer(Q);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=Z===Yt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),U===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(b,v){let U;return b?v===null||v===hn||v===oi?U=i.DEPTH24_STENCIL8:v===tn?U=i.DEPTH32F_STENCIL8:v===Fi&&(U=i.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hn||v===oi?U=i.DEPTH_COMPONENT24:v===tn?U=i.DEPTH_COMPONENT32F:v===Fi&&(U=i.DEPTH_COMPONENT16),U}function M(b,v){return R(b)===!0||b.isFramebufferTexture&&b.minFilter!==ne&&b.minFilter!==Se?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function D(b){let v=new WeakRef(b);n.get(b).__ref=v,x.add(v),S.register(b,v,v)}function C(b){let v=n.get(b).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function N(b){L(b.target)}function O(b){B(b.target)}function L(b){b.removeEventListener("dispose",N),C(b),J(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&m.delete(b)}function B(b){b.removeEventListener("dispose",O),C(b),K(b)}function H(){for(let b of x){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):L(v))}x.clear(),m.clear()}function J(b){let v=n.get(b);if(v.__webglInit===void 0)return;let U=b.source,$=g.get(U);if($){let Q=$[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(b),Object.keys($).length===0&&g.delete(U)}n.remove(b)}function k(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let U=b.source,$=g.get(U);delete $[v.__cacheKey],a.memory.textures--}function K(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&L(U),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let it=0;it<v.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(v.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let $=b.textures;for(let Q=0,it=$.length;Q<it;Q++){let at=n.get($[Q]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove($[Q])}n.remove(b)}let W=0;function j(){W=0}function gt(){return W}function xt(b){W=b}function Vt(){let b=W;return b>=s.maxTextures&&Tt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,b}function Y(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function ft(b,v){let U=n.get(b);if(b.isVideoTexture&&fe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let $=b.image;if($===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(U,b,v);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+v)}function yt(b,v){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){oe(U,b,v);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+v)}function _t(b,v){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){oe(U,b,v);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+v)}function pt(b,v){let U=n.get(b);if(b.version>0&&U.__version!==b.version){Ge(U,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+v)}let Nt={[Ei]:i.REPEAT,[qe]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},ce={[ne]:i.NEAREST,[Yr]:i.NEAREST_MIPMAP_NEAREST,[No]:i.NEAREST_MIPMAP_LINEAR,[Se]:i.LINEAR,[Sc]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},wt={[Ec]:i.NEVER,[Wo]:i.ALWAYS,[_c]:i.LESS,[ko]:i.LEQUAL,[Tc]:i.EQUAL,[Ho]:i.GEQUAL,[wc]:i.GREATER,[Cc]:i.NOTEQUAL};function Jt(b,v){let U=v.magFilter,$=v.minFilter;if(v.type===tn&&v.format!==gn&&v.format!==yn&&t.has("OES_texture_float_linear")===!1&&((U!==ne||$!==ne&&$!==Yr)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=ne,$=$!==ne&&$!==Se&&v.mipmaps.length>0?Yr:ne),i.texParameteri(b,i.TEXTURE_WRAP_S,Nt[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Nt[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Nt[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ce[U]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ce[$]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ne||v.minFilter!==No&&v.minFilter!==Nn||v.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ie(b,v){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",N),D(v));let $=v.source,Q=g.get($);Q===void 0&&(Q={},g.set($,Q));let it=Y(v);if(it!==b.__cacheKey){Q[it]===void 0&&(Q[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Q[it].usedTimes++;let at=Q[b.__cacheKey];at!==void 0&&(Q[b.__cacheKey].usedTimes--,at.usedTimes===0&&k(v)),b.__cacheKey=it,b.__webglTexture=Q[it].texture}return U}function kt(b,v,U){return Math.floor(Math.floor(b/U)/v)}function ve(b,v,U,$){let it=b.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,U,$,v.data);else{it.sort((vt,w)=>vt.start-w.start);let at=0;for(let vt=1;vt<it.length;vt++){let w=it[at],X=it[vt],tt=w.start+w.count,nt=kt(X.start,v.width,4),ct=kt(w.start,v.width,4);X.start<=tt+1&&nt===ct&&kt(X.start+X.count-1,v.width,4)===nt?w.count=Math.max(w.count,X.start+X.count-w.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let vt=0,w=it.length;vt<w;vt++){let X=it[vt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%v.width,ht=Math.floor(tt/v.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Rt,et,U,$,v.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(b,v,U){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let Q=ie(b,v),it=v.source;e.bindTexture($,b.__webglTexture,i.TEXTURE0+U);let at=n.get(it);if(it.version!==at.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let et=Wt.getPrimaries(Wt.workingColorSpace),Ut=v.colorSpace===un?null:Wt.getPrimaries(v.colorSpace),bt=v.colorSpace===un||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=E(v.image,!1,s.maxTextureSize);Z=Ct(v,Z);let st=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),w=A(v.internalFormat,st,vt,v.normalized,v.colorSpace,v.isVideoTexture);Jt($,v);let X,tt=v.mipmaps,nt=v.isVideoTexture!==!0,ct=at.__version===void 0||Q===!0,ht=it.dataReady,Rt=M(v,Z);if(v.isDepthTexture)w=d(v.format===yn,v.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,w,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,w,Z.width,Z.height,0,st,vt,null));else if(v.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,vt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,vt,X.data);v.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,Z.width,Z.height),ht&&ve(v,Z,st,vt)):e.texImage2D(i.TEXTURE_2D,0,w,Z.width,Z.height,0,st,vt,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,w,tt[0].width,tt[0].height,Z.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],v.format!==Ve)if(st!==null)if(nt){if(ht)if(v.layerUpdates.size>0){let bt=Ko(X.width,X.height,v.format,v.type);for(let ut of v.layerUpdates){let Ft=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Z.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Z.depth,0,X.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Z.depth,st,vt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Z.depth,0,st,vt,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],v.format!==Ve?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,X.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,vt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,vt,X.data)}else if(v.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,w,Z.width,Z.height,Z.depth),ht)if(v.layerUpdates.size>0){let et=Ko(Z.width,Z.height,v.format,v.type);for(let Ut of v.layerUpdates){let bt=Z.data.subarray(Ut*et/Z.data.BYTES_PER_ELEMENT,(Ut+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Z.width,Z.height,1,st,vt,bt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,st,vt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,Z.width,Z.height,Z.depth,0,st,vt,Z.data);else if(v.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Rt,w,Z.width,Z.height,Z.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,st,vt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,w,Z.width,Z.height,Z.depth,0,st,vt,Z.data);else if(v.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,w,Z.width,Z.height);else{let et=Z.width,Ut=Z.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,w,et,Ut,0,st,vt,null),et>>=1,Ut>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==et){et.appendChild(Z),m.add(v),et.onpaint=Ft=>{let he=Ft.changedElements;for(let nn of m)he.includes(nn.image)&&(nn.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Z)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;et.requestPaint();return}let bt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(bt===0||ut===0)return;(ct||b.__width!==bt||b.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=bt,b.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,w,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,vt,X):e.texImage2D(i.TEXTURE_2D,et,w,st,vt,X);v.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Z);e.texStorage2D(i.TEXTURE_2D,Rt,w,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,vt,Z)}else e.texImage2D(i.TEXTURE_2D,0,w,st,vt,Z);R(v)&&v.mipmapsAutoUpdate===!0&&_($),at.__version=it.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Ge(b,v,U){if(v.image.length!==6)return;let $=ie(b,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let it=n.get(Q);if(Q.version!==it.__version||$===!0){e.activeTexture(i.TEXTURE0+U);let at=Wt.getPrimaries(Wt.workingColorSpace),q=v.colorSpace===un?null:Wt.getPrimaries(v.colorSpace),Z=v.colorSpace===un||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let st=v.isCompressedTexture||v.image[0].isCompressedTexture,vt=v.image[0]&&v.image[0].isDataTexture,w=[];for(let ut=0;ut<6;ut++)!st&&!vt?w[ut]=E(v.image[ut],!0,s.maxCubemapSize):w[ut]=vt?v.image[ut].image:v.image[ut],w[ut]=Ct(v,w[ut]);let X=w[0],tt=r.convert(v.format,v.colorSpace),nt=r.convert(v.type),ct=A(v.internalFormat,tt,nt,v.normalized,v.colorSpace),ht=v.isVideoTexture!==!0,Rt=it.__version===void 0||$===!0,et=Q.dataReady,Ut=M(v,X);Jt(i.TEXTURE_CUBE_MAP,v);let bt;if(v.isDepthTexture){if(ct=d(v.format===yn,v.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=w[ut].mipmaps;for(let Ft=0;Ft<bt.length;Ft++){let he=bt[Ft];v.format!==Ve?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,he.width,he.height,0,he.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(bt=v.mipmaps,ht&&Rt){bt.length>0&&Ut++;let ut=Dt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(vt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,w[ut].width,w[ut].height,tt,nt,w[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,w[ut].width,w[ut].height,0,tt,nt,w[ut].data);for(let Ft=0;Ft<bt.length;Ft++){let nn=bt[Ft].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,nn.width,nn.height,tt,nt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,nn.width,nn.height,0,tt,nt,nn.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,w[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,w[ut]);for(let Ft=0;Ft<bt.length;Ft++){let he=bt[Ft];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,tt,nt,he.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,tt,nt,he.image[ut])}}}R(v)&&v.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),it.__version=Q.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function se(b,v,U,$,Q,it){let at=r.convert(U.format,U.colorSpace),q=r.convert(U.type),Z=A(U.internalFormat,at,q,U.normalized,U.colorSpace),st=n.get(v),vt=n.get(U);if(vt.__renderTarget=v,!st.__hasExternalTextures){let w=Math.max(1,v.width>>it),X=Math.max(1,v.height>>it);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,it,Z,w,X,v.depth,0,at,q,null):e.texImage2D(Q,it,Z,w,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),rt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,vt.__webglTexture,0,ae(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,vt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(b,v,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let $=v.depthTexture,Q=$&&$.isDepthTexture?$.type:null,it=d(v.stencilBuffer,Q),at=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(v),it,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(v),it,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,it,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,b)}else{let $=v.textures;for(let Q=0;Q<$.length;Q++){let it=$[Q],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Z=A(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(v),Z,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(b,v,U){let $=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let it=$?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||it.width!==v.width||it.height!==v.height)&&(it.width=v.width,it.height=v.height,v.depthTexture.needsUpdate=!0),$?pt(v.depthTexture,0):ft(v.depthTexture,0);let at=Q.__webglTexture,q=ae(v),Z=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,st=v.depthTexture.format===yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===gn)rt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,at,0);else if(v.depthTexture.format===yn)rt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(b){let v=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let $=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=$}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let $=0;$<6;$++)ye(v.__webglFramebuffer[$],b,$);else b.texture.mipmaps.length>0?ye(v.__webglFramebuffer[0],b,0):ye(v.__webglFramebuffer,b,0);else if(U){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),en(v.__webglDepthbuffer[$],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),en(v.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(b,v,U){let $=n.get(b);v!==void 0&&se($.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&De(b)}function He(b){let v=b.texture,U=n.get(b),$=n.get(v);b.addEventListener("dispose",O),D(b);let Q=b.textures,it=b.isWebGLCubeRenderTarget===!0,at=Q.length>1;if(at||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),it){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Z=0;Z<v.mipmaps.length;Z++)U.__webglFramebuffer[q][Z]=i.createFramebuffer()}else U.__webglFramebuffer[q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)U.__webglFramebuffer[q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Z=Q.length;q<Z;q++){let st=n.get(Q[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&rt(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let Z=Q[q];U.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let st=r.convert(Z.format,Z.colorSpace),vt=r.convert(Z.type),w=A(Z.internalFormat,st,vt,Z.normalized,Z.colorSpace,b.isXRRenderTarget===!0),X=ae(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,w,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,U.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),en(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)se(U.__webglFramebuffer[q][Z],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else se(U.__webglFramebuffer[q],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);R(v)?_(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Z=Q.length;q<Z;q++){let st=Q[q],vt=n.get(st),w=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(w=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,vt.__webglTexture),Jt(w,st),se(U.__webglFramebuffer,b,st,i.COLOR_ATTACHMENT0+q,w,0),R(st)&&_(w)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,$.__webglTexture),Jt(q,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)se(U.__webglFramebuffer[Z],b,v,i.COLOR_ATTACHMENT0,q,Z);else se(U.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,q,0);R(v)?_(q):v.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&De(b)}function P(b){let v=b.textures;for(let U=0,$=v.length;U<$;U++){let Q=v[U];if(R(Q)&&Q.mipmapsAutoUpdate===!0){let it=T(b),at=n.get(Q).__webglTexture;e.bindTexture(it,at),_(it),e.unbindTexture()}}}let We=[];function re(b){if(b.samples>0){if(rt(b)===!1){let v=b.textures,U=b.width,$=b.height,Q=i.COLOR_BUFFER_BIT,it=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(b),q=v.length>1;if(q)for(let st=0;st<v.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<v.length;st++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=n.get(v[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,U,$,0,0,U,$,Q,i.NEAREST),o===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+st),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&We.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<v.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=n.get(v[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&o){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ae(b){return Math.min(s.maxSamples,b.samples)}function rt(b){let v=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function fe(b){let v=a.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Ct(b,v){let U=b.colorSpace,$=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==ii&&U!==un&&(Wt.getTransfer(U)===Yt?($!==Ve||Q!==Pe)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",U)),v}function Dt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=j,this.getTextureUnits=gt,this.setTextureUnits=xt,this.setTexture2D=ft,this.setTexture2DArray=yt,this.setTexture3D=_t,this.setTextureCube=pt,this.rebindTextures=ke,this.setupRenderTarget=He,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=se,this.useMultisampledRTT=rt,this.dispose=H}function Ym(i,t){function e(n,s=un){let r,a=Wt.getTransfer(s);if(n===Pe)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uo)return i.BYTE;if(n===Fo)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===Jr)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===zo)return i.ALPHA;if(n===Vo)return i.RGB;if(n===Ve)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===yn)return i.DEPTH_STENCIL;if(n===ys)return i.RED;if(n===jr)return i.RED_INTEGER;if(n===Yn)return i.RG;if(n===$r)return i.RG_INTEGER;if(n===ta)return i.RGBA_INTEGER;if(n===Ss||n===Ms||n===As||n===bs)if(a===Yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ss)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ss)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ra||n===aa||n===oa||n===la||n===ca||n===Es||n===ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ra||n===aa)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===la)return r.COMPRESSED_R11_EAC;if(n===ca)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Es)return r.COMPRESSED_RG11_EAC;if(n===ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===va||n===ya||n===Sa||n===Ma||n===Aa||n===ba||n===Ea)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===Ta||n===wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ca||n===Ra||n===_s||n===Ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_s)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:Jm,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fl=class extends xn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,m=null,u=null,g=null,x=null,S=typeof XRWebGLBinding<"u",p=new dl,f={},E=e.getContextAttributes(),R=null,_=null,T=[],A=[],d=new zt,M=null,D=null,C=new Re;C.viewport=new Kt;let N=new Re;N.viewport=new Kt;let O=[C,N],L=new kr,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=T[Y];return ft===void 0&&(ft=new wi,T[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=T[Y];return ft===void 0&&(ft=new wi,T[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=T[Y];return ft===void 0&&(ft=new wi,T[Y]=ft),ft.getHandSpace()};function J(Y){let ft=A.indexOf(Y.inputSource);if(ft===-1)return;let yt=T[ft];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<T.length;Y++){let ft=A[Y];ft!==null&&(A[Y]=null,T[Y].disconnect(ft))}B=null,H=null,p.reset();for(let Y in f)delete f[Y];if(t.setRenderTarget(R),g=null,u=null,m=null,s=null,_=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,_t=null,pt=null;E.depth&&(pt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=E.stencil?yn:gn,_t=E.stencil?oi:hn);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ie(u.textureWidth,u.textureHeight,{format:Ve,type:Pe,depthTexture:new Ln(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Ie(g.framebufferWidth,g.framebufferHeight,{format:Ve,type:Pe,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Y){for(let ft=0;ft<Y.removed.length;ft++){let yt=Y.removed[ft],_t=A.indexOf(yt);_t>=0&&(A[_t]=null,T[_t].disconnect(yt))}for(let ft=0;ft<Y.added.length;ft++){let yt=Y.added[ft],_t=A.indexOf(yt);if(_t===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=A.length){A.push(yt),_t=Nt;break}else if(A[Nt]===null){A[Nt]=yt,_t=Nt;break}if(_t===-1)break}let pt=T[_t];pt&&pt.connect(yt)}}function W(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ft=Y.near,yt=Y.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),L.near=N.near=C.near=ft,L.far=N.far=C.far=yt,(B!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=Y.layers.mask|6,C.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let _t=Y.parent,pt=L.cameras;W(L,_t);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],_t);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,L,_t)};function j(Y,ft,yt){yt===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return o},this.setFoveation=function(Y){o=Y,u!==null&&(u.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Y){return f[Y]};let gt=null;function xt(Y,ft){if(h=ft.getViewerPose(c||a),x=ft,h!==null){let yt=h.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let _t=!1;yt.length!==L.cameras.length&&(L.cameras.length=0,_t=!0);for(let wt=0;wt<yt.length;wt++){let Jt=yt[wt],ie=null;if(g!==null)ie=g.getViewport(Jt);else{let ve=m.getViewSubImage(u,Jt);ie=ve.viewport,wt===0&&(t.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(_))}let kt=O[wt];kt===void 0&&(kt=new Re,kt.layers.enable(wt),kt.viewport=new Kt,O[wt]=kt),kt.matrix.fromArray(Jt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Jt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ie.x,ie.y,ie.width,ie.height),wt===0&&(L.matrix.copy(kt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),_t===!0&&L.cameras.push(kt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let wt=m.getDepthInformation(yt[0]);wt&&wt.isValid&&wt.texture&&p.init(wt,s.renderState)}if(pt&&pt.includes("camera-access")&&S){t.state.unbindTexture(),m=n.getBinding();for(let wt=0;wt<yt.length;wt++){let Jt=yt[wt].camera;if(Jt){let ie=f[Jt];ie||(ie=new ls,f[Jt]=ie);let kt=m.getCameraImage(Jt);ie.sourceTexture=kt}}}}for(let yt=0;yt<T.length;yt++){let _t=A[yt],pt=T[yt];_t!==null&&pt!==void 0&&pt.update(_t,ft,c||a)}gt&&gt(Y,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),x=null}let Vt=new rh;Vt.setAnimationLoop(xt),this.setAnimationLoop=function(Y){gt=Y},this.dispose=function(){}}},Km=new $t,mh=new Pt;mh.set(-1,0,0,0,1,0,0,0,1);function jm(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Yo(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,E,R,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),m(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),S(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&l(p,f)):f.isPointsMaterial?o(p,f,E,R):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ae&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ae&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let E=t.get(f),R=E.envMap,_=E.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(_)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(mh),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function l(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function o(p,f,E,R){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=R*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,E){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ae&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function S(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $m(i,t,e,n){let s={},r={};function a(E,R){let _=R.program;n.uniformBlockBinding(E,_,s[E.id])}function l(E,R){let _=s[E.id];_===void 0&&(x(E),_=o(E),s[E.id]=_,E.addEventListener("dispose",p));let T=R.program;n.updateUBOMapping(E,T);let A=t.render.frame;r[E.id]!==A&&(c(E),r[E.id]=A)}function o(E){let R=i.createBuffer(),_=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(E){let R=s[E.id],_=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let A=0,d=_.length;A<d;A++){let M=_[A];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)h(M[D],A,D,T);else h(M,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,R,_,T){if(u(E,R,_,T)===!0){let A=E.__offset,d=E.value;if(Array.isArray(d)){let M=0;for(let D=0;D<d.length;D++){let C=d[D],N=S(C,!0);m(C,E.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,E.__data)}}function m(E,R,_){typeof E=="number"||typeof E=="boolean"?R[_]=E:E.isMatrix3?(R[_]=E.elements[0],R[_+1]=E.elements[1],R[_+2]=E.elements[2],R[_+3]=0,R[_+4]=E.elements[3],R[_+5]=E.elements[4],R[_+6]=E.elements[5],R[_+7]=0,R[_+8]=E.elements[6],R[_+9]=E.elements[7],R[_+10]=E.elements[8],R[_+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-_),_):E.toArray(R,_)}function u(E,R,_,T){let A=E.value,d=R+"_"+_;if(Array.isArray(A)){T[d]===void 0&&(T[d]=[]);let M=T[d],D=!1;for(let C=0;C<A.length;C++)g(A[C],M,C)===!0&&(D=!0);return D}return g(A,T,d)}function g(E,R,_){if(R[_]===void 0)return typeof E=="number"||typeof E=="boolean"?R[_]=E:ArrayBuffer.isView(E)?R[_]=E.slice():R[_]=E.clone(),!0;{let T=R[_];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return R[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function x(E){let R=E.uniforms,_=0,T=16;for(let d=0,M=R.length;d<M;d++){let D=Array.isArray(R[d])?R[d]:[R[d]];for(let C=0,N=D.length;C<N;C++){let O=D[C],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(R[d])||Array.isArray(O.value),H=_;for(let k=0,K=L.length;k<K;k++){let W=L[k],j=S(W,B),gt=_%T,xt=gt%j.boundary,Vt=gt+xt;_+=xt,Vt!==0&&T-Vt<j.storage&&(_+=T-Vt),k===0&&(H=_),_+=j.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((_-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let A=_%T;return A>0&&(_+=T-A),E.__size=_,E.__cache={},this}function S(E,R){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):Tt("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(E){let R=E.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:l,dispose:f}}var tg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function eg(){return Sn===null&&(Sn=new Ri(tg,16,16,Yn,ze),Sn.name="DFG_LUT",Sn.minFilter=Se,Sn.magFilter=Se,Sn.wrapS=qe,Sn.wrapT=qe,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Oa=class{constructor(t={}){let{canvas:e=Ic(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Pe}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=g,p=new Set([ta,$r,jr]),f=new Set([Pe,hn,Fi,oi,Qr,Kr]),E=new Uint32Array(4),R=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,A=null,d=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$e,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,O=null,L=null,B=null,H=null;this._outputColorSpace=Fe;let J=0,k=0,K=null,W=-1,j=null,gt=new Kt,xt=new Kt,Vt=null,Y=new Xt(0),ft=0,yt=e.width,_t=e.height,pt=1,Nt=null,ce=null,wt=new Kt(0,0,yt,_t),Jt=new Kt(0,0,yt,_t),ie=!1,kt=new si,ve=new Er,oe=!1,Ge=!1,se=new $t,en=new V,ye=new Kt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function He(){return K===null?pt:1}let P=n;function We(y,I){return e.getContext(y,I)}let re,ae,rt,fe,Ct,Dt,b,v,U,$,Q,it,at,q,Z,st,vt,w,X,tt,nt,ct,ht;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),P===null){let I="webgl2";if(P=We(I,y),P===null)throw We(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(y){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),It("WebGLRenderer: "+y.message),y}function Rt(){re=new dp(P),re.init(),nt=new Ym(P,re),ae=new ep(P,re,t,nt),rt=new qm(P,re),ae.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),L=P.createFramebuffer(),B=P.createFramebuffer(),H=P.createFramebuffer(),fe=new mp(P),Ct=new Pm,Dt=new Zm(P,re,rt,Ct,ae,nt,fe),b=new up(C),v=new fu(P),ct=new $f(P,v),U=new fp(P,v,fe,ct),$=new xp(P,U,v,ct,fe),w=new gp(P,ae,Dt),Z=new np(Ct),Q=new Lm(C,b,re,ae,ct,Z),it=new jm(C,Ct),at=new Nm,q=new Vm(re),vt=new jf(C,b,rt,$,x,o),st=new Xm(C,$,ae),ht=new $m(P,fe,ae,rt),X=new tp(P,re,fe),tt=new pp(P,re,fe),fe.programs=Q.programs,C.capabilities=ae,C.extensions=re,C.properties=Ct,C.renderLists=at,C.shadowMap=st,C.state=rt,C.info=fe}S!==Pe&&(D=new yp(S,e.width,e.height,l,s,r));let et=new fl(C,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(y){y===void 0||y===pt||(pt=y,this.setSize(yt,_t,!1))},this.getSize=function(y){return y.set(yt,_t)},this.setSize=function(y,I,G=!0){if(et.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=y,_t=I,e.width=Math.floor(y*pt),e.height=Math.floor(I*pt),G===!0&&(e.style.width=y+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(yt*pt,_t*pt).floor()},this.setDrawingBufferSize=function(y,I,G){yt=y,_t=I,pt=G,e.width=Math.floor(y*G),e.height=Math.floor(I*G),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(S===Pe){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(gt)},this.getViewport=function(y){return y.copy(wt)},this.setViewport=function(y,I,G,F){y.isVector4?wt.set(y.x,y.y,y.z,y.w):wt.set(y,I,G,F),rt.viewport(gt.copy(wt).multiplyScalar(He()).round())},this.getScissor=function(y){return y.copy(Jt)},this.setScissor=function(y,I,G,F){y.isVector4?Jt.set(y.x,y.y,y.z,y.w):Jt.set(y,I,G,F),rt.scissor(xt.copy(Jt).multiplyScalar(He()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(y){rt.setScissorTest(ie=y)},this.setOpaqueSort=function(y){Nt=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,G=!0){let F=0;if(y){let z=!1;if(K!==null){let ot=K.texture.format;z=p.has(ot)}if(z){let ot=K.texture.type,St=f.has(ot),lt=vt.getClearColor(),mt=vt.getClearAlpha(),Et=lt.r,Lt=lt.g,Ht=lt.b;St?(E[0]=Et,E[1]=Lt,E[2]=Ht,E[3]=mt,P.clearBufferuiv(P.COLOR,0,E)):(R[0]=Et,R[1]=Lt,R[2]=Ht,R[3]=mt,P.clearBufferiv(P.COLOR,0,R))}else F|=P.COLOR_BUFFER_BIT}I&&(F|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),D!==null&&D.dispose(),vt.dispose(),at.dispose(),q.dispose(),Dt.dispose(),Ct.dispose(),b.dispose(),$.dispose(),U.dispose(),ct.dispose(),ht.dispose(),Q.dispose(),et.dispose(),et.removeEventListener("sessionstart",ml),et.removeEventListener("sessionend",gl),Jn.stop()};function Ut(y){y.preventDefault(),qo("WebGLRenderer: Context Lost."),N=!0}function bt(){qo("WebGLRenderer: Context Restored."),N=!1;let y=fe.autoReset,I=st.enabled,G=st.autoUpdate,F=st.needsUpdate,z=st.type;Rt(),fe.autoReset=y,st.enabled=I,st.autoUpdate=G,st.needsUpdate=F,st.type=z}function ut(y){It("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ft(y){let I=y.target;I.removeEventListener("dispose",Ft),he(I)}function he(y){nn(y),Ct.remove(y)}function nn(y){let I=Ct.get(y).programs;I!==void 0&&(I.forEach(function(G){Q.releaseProgram(G)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,G,F,z,ot){I===null&&(I=De);let St=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=Mh(y,I,G,F,z);rt.setMaterial(F,St);let mt=G.index,Et=1;if(F.wireframe===!0){if(mt=U.getWireframeAttribute(G),mt===void 0)return;Et=2}let Lt=G.drawRange,Ht=G.attributes.position,At=Lt.start*Et,Bt=(Lt.start+Lt.count)*Et;ot!==null&&(At=Math.max(At,ot.start*Et),Bt=Math.min(Bt,(ot.start+ot.count)*Et)),mt!==null?(At=Math.max(At,0),Bt=Math.min(Bt,mt.count)):Ht!=null&&(At=Math.max(At,0),Bt=Math.min(Bt,Ht.count));let le=Bt-At;if(le<0||le===1/0)return;ct.setup(z,F,lt,G,mt);let jt,Qt=X;if(mt!==null&&(jt=v.get(mt),Qt=tt,Qt.setIndex(jt)),z.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*He()),Qt.setMode(P.LINES)):Qt.setMode(P.TRIANGLES);else if(z.isLine){let be=F.linewidth;be===void 0&&(be=1),rt.setLineWidth(be*He()),z.isLineSegments?Qt.setMode(P.LINES):z.isLineLoop?Qt.setMode(P.LINE_LOOP):Qt.setMode(P.LINE_STRIP)}else z.isPoints?Qt.setMode(P.POINTS):z.isSprite&&Qt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let be=z._multiDrawStarts,Mt=z._multiDrawCounts,Ce=z._multiDrawCount,Zt=mt?v.get(mt).bytesPerElement:1,Qn=Ct.get(F).currentProgram.getUniforms();for(let Ee=0;Ee<Ce;Ee++)Qn.setValue(P,"_gl_DrawID",Ee),Qt.render(be[Ee]/Zt,Mt[Ee])}else if(z.isInstancedMesh)Qt.renderInstances(At,le,z.count);else if(G.isInstancedBufferGeometry){let be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,be);Qt.renderInstances(At,le,Mt)}else Qt.render(At,le)};function pl(y,I,G,F){O!==null&&y.isNodeMaterial&&O.setObject(F,y),oe===!0&&Z.setState(y,G,!1),y.transparent===!0&&y.side===je&&y.forceSinglePass===!1?(y.side=Ae,y.needsUpdate=!0,Vi(y,I,F),y.side=qn,y.needsUpdate=!0,Vi(y,I,F),y.side=je):Vi(y,I,F)}this.compile=function(y,I,G=null){G===null&&(G=y),O!==null&&O.renderStart(y,I,G),A=q.get(G),A.init(I),M.push(A),G.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),y!==G&&y.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),Ge=this.localClippingEnabled,oe=Z.init(this.clippingPlanes,Ge),oe===!0&&Z.setGlobalState(this.clippingPlanes,I),O!==null&&st.render(A.state.shadowsArray,G,I);let F=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let St=0;St<ot.length;St++){let lt=ot[St];pl(lt,G,I,z),F.add(lt)}else pl(ot,G,I,z),F.add(ot)}),A=M.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(y,I,G=null){let F=this.compile(y,I,G);return new Promise(z=>{function ot(){if(F.forEach(function(St){let mt=Ct.get(St).currentProgram;(mt===void 0||mt.isReady())&&F.delete(St)}),F.size===0){z(y);return}setTimeout(ot,10)}re.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Va=null;function yh(y){Va&&Va(y)}function ml(){Jn.stop()}function gl(){Jn.start()}let Jn=new rh;Jn.setAnimationLoop(yh),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(y){Va=y,et.setAnimationLoop(y),y===null?Jn.stop():Jn.start()},et.addEventListener("sessionstart",ml),et.addEventListener("sessionend",gl),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(y,I);let G=et.enabled===!0&&et.isPresenting===!0,F=D!==null&&(K===null||G)&&D.begin(C,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,I,K),A=q.get(y,M.length),A.init(I),A.state.textureUnits=Dt.getTextureUnits(),M.push(A),se.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ve.setFromArrayCamera(I):kt.setFromProjectionMatrix(se,Ze,I.reversedDepth),Ge=this.localClippingEnabled,oe=Z.init(this.clippingPlanes,Ge),T=at.get(y,d.length),T.init(),d.push(T),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let St=C.xr.getDepthSensingMesh();St!==null&&Ga(St,I,-1/0,C.sortObjects)}Ga(y,I,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(Nt,ce),ke=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ke&&vt.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Z.beginShadows();let z=A.state.shadowsArray;if(st.render(z,y,I),oe===!0&&Z.endShadows(),(F&&D.hasRenderPass())===!1){let St=T.opaque,lt=T.transmissive;if(A.setupLights(),I.isArrayCamera){let mt=I.cameras;if(lt.length>0)for(let Et=0,Lt=mt.length;Et<Lt;Et++){let Ht=mt[Et];vl(St,lt,y,Ht)}ke&&vt.render(y);for(let Et=0,Lt=mt.length;Et<Lt;Et++){let Ht=mt[Et];xl(T,y,Ht,Ht.viewport)}}else lt.length>0&&vl(St,lt,y,I),ke&&vt.render(y),xl(T,y,I)}K!==null&&k===0&&(Dt.updateMultisampleRenderTarget(K),Dt.updateRenderTargetMipmap(K)),F&&D.end(C),y.isScene===!0&&y.onAfterRender(C,y,I),ct.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(A=M[M.length-1],Dt.setTextureUnits(A.state.textureUnits),oe===!0&&Z.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,O!==null&&O.renderEnd()};function Ga(y,I,G,F){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let St=I.isArrayCamera?ve:kt;if(!y.frustumCulled||y.intersectsFrustum(St)){F&&ye.setFromMatrixPosition(y.matrixWorld).applyMatrix4(se);let lt=$.update(y),mt=y.material;mt.visible&&T.push(y,lt,mt,G,ye.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let St=I.isArrayCamera?ve:kt;if(!y.frustumCulled||y.intersectsFrustum(St)){let lt=$.update(y),mt=y.material;if(F&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ye.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ye.copy(lt.boundingSphere.center)),ye.applyMatrix4(y.matrixWorld).applyMatrix4(se)),Array.isArray(mt)){let Et=lt.groups;for(let Lt=0,Ht=Et.length;Lt<Ht;Lt++){let At=Et[Lt],Bt=mt[At.materialIndex];Bt&&Bt.visible&&T.push(y,lt,Bt,G,ye.z,At,I)}}else mt.visible&&T.push(y,lt,mt,G,ye.z,null,I)}}}let ot=y.children;for(let St=0,lt=ot.length;St<lt;St++)Ga(ot[St],I,G,F)}function xl(y,I,G,F){let{opaque:z,transmissive:ot,transparent:St}=y;A.setupLightsView(G),oe===!0&&Z.setGlobalState(C.clippingPlanes,G),F&&rt.viewport(gt.copy(F)),z.length>0&&Ls(z,I,G),ot.length>0&&Ls(ot,I,G),St.length>0&&Ls(St,I,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function vl(y,I,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let At=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new Ie(1,1,{generateMipmaps:!0,type:At?ze:Pe,minFilter:Nn,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ot=A.state.transmissionRenderTarget[F.id],St=F.viewport||gt;ot.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),mt=C.getActiveCubeFace(),Et=C.getActiveMipmapLevel();C.setRenderTarget(ot),C.getClearColor(Y),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),ke&&vt.render(G);let Lt=C.toneMapping;C.toneMapping=$e;let Ht=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),oe===!0&&Z.setGlobalState(C.clippingPlanes,F),Ls(y,G,F),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),re.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Bt=0,le=I.length;Bt<le;Bt++){let jt=I[Bt],{object:Qt,geometry:be,material:Mt,group:Ce}=jt;if(Mt.side===je&&Qt.layers.test(F.layers)){let Zt=Mt.side;Mt.side=Ae,Mt.needsUpdate=!0,yl(Qt,G,F,be,Mt,Ce),Mt.side=Zt,Mt.needsUpdate=!0,At=!0}}At===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}C.setRenderTarget(lt,mt,Et),C.setClearColor(Y,ft),Ht!==void 0&&(F.viewport=Ht),C.toneMapping=Lt}function Ls(y,I,G){let F=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ot=y.length;z<ot;z++){let St=y[z],{object:lt,geometry:mt,group:Et}=St,Lt=St.material;Lt.allowOverride===!0&&F!==null&&(Lt=F),lt.layers.test(G.layers)&&yl(lt,I,G,mt,Lt,Et)}}function yl(y,I,G,F,z,ot){O!==null&&z.isNodeMaterial&&O.setObject(y,z),y.onBeforeRender(C,I,G,F,z,ot),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(C,I,G,F,y,ot),z.transparent===!0&&z.side===je&&z.forceSinglePass===!1?(z.side=Ae,z.needsUpdate=!0,C.renderBufferDirect(G,I,F,z,y,ot),z.side=qn,z.needsUpdate=!0,C.renderBufferDirect(G,I,F,z,y,ot),z.side=je):C.renderBufferDirect(G,I,F,z,y,ot),y.onAfterRender(C,I,G,F,z,ot)}function Sl(y){let I=0;for(let G of y)G.texture!==null&&I++;return I}function Vi(y,I,G){I.isScene!==!0&&(I=De);let F=Ct.get(y),z=A.state.lights,ot=A.state.shadowsArray,St=z.state.version,lt=Q.getParameters(y,z.state,ot,I,G,A.state.lightProbeGridArray),mt=Q.getProgramCacheKey(lt),Et=F.programs;F.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let Lt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;F.envMap=b.get(y.envMap||F.environment,Lt),F.envMapRotation=F.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Et===void 0&&(y.addEventListener("dispose",Ft),Et=new Map,F.programs=Et,F.programVariants=new Map);let Ht=Et.get(mt);if(Ht!==void 0){if(F.currentProgram===Ht&&F.lightsStateVersion===St)return Al(y,lt),Ht}else lt.uniforms=Q.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,G,lt),y.onBeforeCompile(lt,C),Ht=Q.acquireProgram(lt,mt),Et.set(mt,Ht),F.uniforms=lt.uniforms;let At=F.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=Z.uniform),Al(y,lt),F.needsLights=bh(y),F.lightsStateVersion=St,F.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.sunLights.value=z.state.sun,At.sunLightShadows.value=z.state.sunShadow,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.sunShadowMatrix.value=z.state.sunShadowMatrix,At.sunShadowCascade.value=z.state.sunShadowCascade,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=Sl(A.state.lightProbeGridArray),F.currentProgram=Ht,F.uniformsList=null,Ht}function Sh(y,I,G,F,z){let ot=Ct.get(y),St=ot.currentProgram.id+","+F+","+z,lt=ot.programVariants.get(St);return lt===void 0?(lt=Vi(y,I,G),ot.programVariants.set(St,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=F,ot.toneMapping=z),lt}function Ml(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=Oi.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Al(y,I){let G=Ct.get(y);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Mh(y,I,G,F,z){I.isScene!==!0&&(I=De),Dt.resetTextureUnits();let ot=I.fog,St=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,lt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Wt.workingColorSpace,mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Et=b.get(F.envMap||St,mt),Lt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ht=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),At=!!G.morphAttributes.position,Bt=!!G.morphAttributes.normal,le=!!G.morphAttributes.color,jt=$e;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(jt=C.toneMapping);let Qt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=Qt!==void 0?Qt.length:0,Mt=Ct.get(F),Ce=A.state.lights;if(oe===!0&&(Ge===!0||y!==j)){let te=y===j&&F.id===W;Z.setState(F,y,te)}let Zt=!1,Qn=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Ce.state.version||z.isBatchedMesh&&Mt.batching===!1||!z.isBatchedMesh&&Mt.batching===!0||z.isBatchedMesh&&Mt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Mt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Mt.instancing===!1||!z.isInstancedMesh&&Mt.instancing===!0||z.isSkinnedMesh&&Mt.skinning===!1||!z.isSkinnedMesh&&Mt.skinning===!0||z.isInstancedMesh&&Mt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Mt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Mt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Mt.instancingMorph===!1&&z.morphTexture!==null||Mt.envMap!==Et||F.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Z.numPlanes||Mt.numIntersection!==Z.numIntersection)||Mt.vertexAlphas!==Lt||Mt.vertexTangents!==Ht||Mt.morphTargets!==At||Mt.morphNormals!==Bt||Mt.morphColors!==le||Mt.morphTargetsCount!==be||Mt.numLightProbeGrids!==Sl(A.state.lightProbeGridArray)?Zt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==jt)&&(Qn=!0):(Zt=!0,Mt.__version=F.version);let Ee=Mt.currentProgram;(Zt===!0||Qn===!0)&&(Ee=Qn===!0?Sh(F,I,z,lt,jt):Vi(F,I,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,Ee,Mt));let Ps=!1,Un=!1,Kn=!1,qt=Ee.getUniforms(),xe=Mt.uniforms;if(rt.useProgram(Ee.program)&&(Ps=!0,Un=!0,Kn=!0),F.id!==W&&(W=F.id,Un=!0),Ps||j!==y){rt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),qt.setValue(P,"projectionMatrix",y.projectionMatrix),qt.setValue(P,"viewMatrix",y.matrixWorldInverse);let pe=qt.map.cameraPosition;pe!==void 0&&pe.setValue(P,en.setFromMatrixPosition(y.matrixWorld)),ae.logarithmicDepthBuffer&&qt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&qt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Un=!0,Kn=!0)}if(Mt.needsLights&&(Ce.state.sunShadowMap.length>0&&qt.setValue(P,"sunShadowMap",Ce.state.sunShadowMap,Dt),Ce.state.directionalShadowMap.length>0&&qt.setValue(P,"directionalShadowMap",Ce.state.directionalShadowMap,Dt),Ce.state.spotShadowMap.length>0&&qt.setValue(P,"spotShadowMap",Ce.state.spotShadowMap,Dt),Ce.state.pointShadowMap.length>0&&qt.setValue(P,"pointShadowMap",Ce.state.pointShadowMap,Dt)),z.isSkinnedMesh){qt.setOptional(P,z,"bindMatrix"),qt.setOptional(P,z,"bindMatrixInverse");let te=z.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),qt.setValue(P,"boneTexture",te.boneTexture,Dt))}z.isBatchedMesh&&(qt.setOptional(P,z,"batchingTexture"),qt.setValue(P,"batchingTexture",z._matricesTexture,Dt),qt.setOptional(P,z,"batchingIdTexture"),qt.setValue(P,"batchingIdTexture",z._indirectTexture,Dt),qt.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&qt.setValue(P,"batchingColorTexture",z._colorsTexture,Dt));let sn=G.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&w.update(z,G,Ee),(Un||Mt.receiveShadow!==z.receiveShadow)&&(Mt.receiveShadow=z.receiveShadow,qt.setValue(P,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(xe.envMapIntensity.value=I.environmentIntensity),xe.dfgLUT!==void 0&&(xe.dfgLUT.value=eg()),Un){if(qt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Mt.needsLights&&Ah(xe,Kn),ot&&F.fog===!0&&it.refreshFogUniforms(xe,ot),it.refreshMaterialUniforms(xe,F,pt,_t,A.state.transmissionRenderTarget[y.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let te=_,pe=0;for(let dn of A.state.lightProbeGridArray)dn.texture!==null&&(te.textures[pe]=dn.texture,te.min[pe]=dn.boundingBox.min,te.max[pe]=dn.boundingBox.max,te.resolution[pe]=dn.resolution,te.intensity[pe]=dn.intensity,pe++);for(let dn in te)te[dn].length=pe;xe.probesSH.value=te.textures,xe.probesMin.value=te.min,xe.probesMax.value=te.max,xe.probesResolution.value=te.resolution,xe.probesIntensity.value=te.intensity}Oi.upload(P,Ml(Mt),xe,Dt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Oi.upload(P,Ml(Mt),xe,Dt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&qt.setValue(P,"center",z.center),qt.setValue(P,"modelViewMatrix",z.modelViewMatrix),qt.setValue(P,"normalMatrix",z.normalMatrix),qt.setValue(P,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let te=F.uniformsGroups;for(let pe=0,dn=te.length;pe<dn;pe++){let El=te[pe];ht.update(El,Ee),ht.bind(El,Ee)}}return Ee}function Ah(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function bh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,I,G){let F=Ct.get(y);F.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ct.get(y.texture).__webglTexture=I,Ct.get(y.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let G=Ct.get(y);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,G=0){K=y,J=I,k=G;let F=null,z=!1,ot=!1;if(y){let lt=Ct.get(y);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(y.viewport),xt.copy(y.scissor),Vt=y.scissorTest,rt.viewport(gt),rt.scissor(xt),rt.setScissorTest(Vt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(y);else if(lt.__hasExternalTextures)Dt.rebindTextures(y,Ct.get(y.texture).__webglTexture,Ct.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Lt=y.depthTexture;if(lt.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(y.width!==Lt.image.width||y.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(y)}}let mt=y.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Et=Ct.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Et[I])?F=Et[I][G]:F=Et[I],z=!0):y.samples>0&&Dt.useMultisampledRTT(y)===!1?F=Ct.get(y).__webglMultisampledFramebuffer:Array.isArray(Et)?F=Et[G]:F=Et,gt.copy(y.viewport),xt.copy(y.scissor),Vt=y.scissorTest}else gt.copy(wt).multiplyScalar(pt).round(),xt.copy(Jt).multiplyScalar(pt).round(),Vt=ie;if(G!==0&&(F=L),rt.bindFramebuffer(P.FRAMEBUFFER,F)&&rt.drawBuffers(y,F),rt.viewport(gt),rt.scissor(xt),rt.setScissorTest(Vt),z){let lt=Ct.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,G)}else if(ot){let lt=I;for(let mt=0;mt<y.textures.length;mt++){let Et=Ct.get(y.textures[mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+mt,Et.__webglTexture,G,lt)}}else if(y!==null&&G!==0){let lt=Ct.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,G)}W=-1};function bl(y){let I=Ct.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=ae.textureFormatReadable(y.format),I.__typeReadable=ae.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,G,F,z,ot,St,lt=0){if(!(y&&y.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(mt=mt[St]),Array.isArray(mt)&&(mt=mt[0]),mt){let Et=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);try{let Lt=y.textures[lt],Ht=Lt.format,At=Lt.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Bt=bl(Lt);if(Bt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-F&&G>=0&&G<=y.height-z&&P.readPixels(I,G,F,z,nt.convert(Ht),nt.convert(At),ot)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(y,I,G,F,z,ot,St,lt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(mt=mt[St]),Array.isArray(mt)&&(mt=mt[0]),mt)if(I>=0&&I<=y.width-F&&G>=0&&G<=y.height-z){let Et=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);let Lt=y.textures[lt],Ht=Lt.format,At=Lt.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Bt=bl(Lt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(I,G,F,z,nt.convert(Ht),nt.convert(At),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,Et);let jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Pc(P,jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(le),P.deleteSync(jt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,G=0){let F=Math.pow(2,-G),z=Math.floor(y.image.width*F),ot=Math.floor(y.image.height*F),St=I!==null?I.x:0,lt=I!==null?I.y:0;Dt.setTexture2D(y,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,St,lt,z,ot),rt.unbindTexture()},this.copyTextureToTexture=function(y,I,G=null,F=null,z=0,ot=0){let St,lt,mt,Et,Lt,Ht,At,Bt,le,jt=y.isCompressedTexture?y.mipmaps[ot]:y.image;if(G!==null)St=G.max.x-G.min.x,lt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Et=G.min.x,Lt=G.min.y,Ht=G.isBox3?G.min.z:0;else{let qt=Math.pow(2,-z);St=Math.floor(y.width*qt),lt=Math.floor(y.height*qt),y.isDataArrayTexture?mt=jt.depth:y.isData3DTexture?mt=Math.floor(jt.depth*qt):mt=1,Et=0,Lt=0,Ht=0}F!==null?(At=F.x,Bt=F.y,le=F.z):(At=0,Bt=0,le=0);let Qt=nt.convert(I.format),be=nt.convert(I.type),Mt;I.isData3DTexture?(Dt.setTexture3D(I,0),Mt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Dt.setTexture2DArray(I,0),Mt=P.TEXTURE_2D_ARRAY):(Dt.setTexture2D(I,0),Mt=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Ce=rt.getParameter(P.UNPACK_ROW_LENGTH),Zt=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),Qn=rt.getParameter(P.UNPACK_SKIP_PIXELS),Ee=rt.getParameter(P.UNPACK_SKIP_ROWS),Ps=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,jt.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jt.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Et),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Lt),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht);let Un=y.isDataArrayTexture||y.isData3DTexture,Kn=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let qt=Ct.get(y),xe=Ct.get(I),sn=Ct.get(qt.__renderTarget),te=Ct.get(xe.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let pe=0;pe<mt;pe++)Un&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(y).__webglTexture,z,Ht+pe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(I).__webglTexture,ot,le+pe)),P.blitFramebuffer(Et,Lt,Et+St,Lt+lt,At,Bt,At+St,Bt+lt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Ct.has(y)){let qt=Ct.get(y),xe=Ct.get(I);rt.bindFramebuffer(P.READ_FRAMEBUFFER,B),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let sn=0;sn<mt;sn++)Un?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,z,Ht+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,z),Kn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.__webglTexture,ot,le+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xe.__webglTexture,ot),z!==0?P.blitFramebuffer(Et,Lt,Et+St,Lt+lt,At,Bt,At+St,Bt+lt,P.COLOR_BUFFER_BIT,P.NEAREST):Kn?P.copyTexSubImage3D(Mt,ot,At,Bt,le+sn,Et,Lt,St,lt):P.copyTexSubImage2D(Mt,ot,At,Bt,Et,Lt,St,lt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Kn?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Mt,ot,At,Bt,le,St,lt,mt,Qt,be,jt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,ot,At,Bt,le,jt.width,jt.height,mt,Qt,jt.data):P.texSubImage3D(Mt,ot,At,Bt,le,St,lt,mt,Qt,be,jt):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,At,Bt,St,lt,Qt,be,jt.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,At,Bt,jt.width,jt.height,Qt,jt.data):P.texSubImage2D(P.TEXTURE_2D,ot,At,Bt,St,lt,Qt,be,jt);rt.pixelStorei(P.UNPACK_ROW_LENGTH,Ce),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Zt),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Qn),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Ee),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ps),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(y){Ct.get(y).__webglFramebuffer===void 0&&Dt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Dt.setTextureCube(y,0):y.isData3DTexture?Dt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Dt.setTexture2DArray(y,0):Dt.setTexture2D(y,0),rt.unbindTexture()},this.resetState=function(){J=0,k=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var gh='@font-face{font-family:"Big Shoulders Display";font-weight:500;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Big Shoulders Display";font-weight:800;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Big Shoulders Display";font-weight:900;font-style:normal;font-display:block;src:url(data:font/woff2;base64,d09GMgABAAAAADbAABAAAAAAgDgAADZcAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoJ0G8cIHIUsBmA/U1RBVCoAhTQRCAqBjRjvbwuEEgABNgIkA4ggBCAFhT4HiCkMBxtkbgXjmAk4D4DU/TJvQRSlgzV8ZCDGOIB55J+T/08JnAyxdC5gdX/R2e6cpOJKORJXZNeksmVIxWlSxxcZWlg2LBiUQvnuXOxB0iNRXF9jtzyYllkwr/39U24MoOek2fsS3ZoGYc0Z2DbyJ+clEaI1sMzsQQFJVTHKCk2oCFWFIV1ZyaBqBKEieLyf53Xzz73vveRBIAQSEtghjBUgrDCCEpAxJUwZCltAZIjBydgqgqACWiduHChVVLC6caNSmSoqIrWW2gXWan/9wvu1mC/J/dhDGIwHBwaH8LSdTo0xnV2e/v8CvfPm/U2EY5gTDGAwaa0OBasVafd/9+N3R9y+yew9R9wT50wQ9W8blPDNGpWEJ0J7gsl+dl+TwZvNQNl19+GDW6EHm+ZMAd5eYBSMB5IlMAgw5oBy7prdB5u2VWvpL+WjTJQFHeVmA6SBnxh7ZkJ4NVf1JIfdMyf0GUnGBo5Q6Afq2I3FwQckS+qrAlV/qpo80vWOZ0HIMGZcVbq/lCKJi4VsNLKVVqcgw9S67Uf+z1Sz3cHnPoEgZWkvZQW+B2dS77lPoVLo3JSuBvMH2DA7wnIBSSBAmvBS5iEoICiQS+qYLpC45BRytaQixYukc46Ve5eVmzKlMrUuytZlaf//11pd3GP31EmcuX9dE1UstNE3b0WkdCqEHJZNG5lIaFQgdlVTXJ/9JMlK1vlu7/fNUWjvPgZ6KUGCBAlBxJUgRbqP53ztMp0EvBMkmN07N+97Vm4nFU4aqIrat7+D3uoFrBFYBAwCCAQwBRgCDICAwOAtU6PtDvsDguRiowTxJGbGAEIpVaZchRoICWU2nW4JmCoGVI1fFi0nD2WWjFT+fWoBU4GwcCHarCFi9hAJF4iUFOJuHsSbN4KcL8SfPyRECCRGLCRVGiRTJkK2bEiuXIQ8hZBSFbAaNbBNNkEaNSJssw2y3XaENrshe+2HHHQQcthhhOOOQ7p0Qc7ogVxxFTJsGDJuHPLOO8gf/kD42xfIV18h3xRAENCLFQW86hUWA+xdX8oCYCMB3RYgYMTO3+ICEH1R82DwkxdRwAMy/lkg4gdV061TaV9xZET1RY3Ei4fMp4ZBzIKQHh42FMvnTyhu1S1Q6DQ6kMEwKIrmHmRnLzJAsybJMjKLzCQzGk5yg25KQDNgQPg4VJ+eewYEDHEEghRefhqqf68+wvVRapjlklPkBDlKDpIPqtmf5CrpJWfJKe0o2THdLrKV3EJuJKvJUiGrSBFZNnsmmUzGk1FkGBlAyklP0kWIPbEiostnQPJJDqlKksT/8zmz+UC8IyZl8HNimHhM3CNuYl6GXCDdLGeeYPbDxD5iJ7GNaCTqiUpiHaEUUkBySHrHxUQcoSBCCL+O8wl3wokQExYkJwiJXpEHSj8zaRR8fP6Xn/x/5kxO56sc16+apzmQdyDXySXSM/vp6ZyDswfkuWmZhqkVtZysIcWDl3upU53omD54oYPsa6+UcpokbYqwOc0UoypAjsCUQLRMtZfpGRjQ36U+H+P3eA+ZIhNktONgPIj+uJpe5SxrcQadylEotgHSvN1HXDr3mG+8YtBtSFnOy28RUSakrgp9SMdMymMEYNQ8G0idBWRFObQ39b/CtkS8UbFfpy6IKFP+ZYgAxnqFAQCWHuf9JfdiCoDB8+EuAgqEk+/t92KE/Y6NAExDv7jxJ9xUVYnEUCQeRkI/FT/WZz+JPLoA2BGhCa3vkmcz6SGdk6nambtBuw3EiKJ42472tjll2SGdL3JoAW/gLTwJvW2JvaG9XtxtO6t0QcpYrwgBQQE4ae/bePkuYogAlGUPA2CEZ/AMPsK4Nts2HOnVdpL4pj8Zji+jwB4UuwDYflbYNiACkM3OAKAYTsGFrBYA5rTvnw+hX1wSC9c707TplJMIwIChKdACIpL2qYzTCk1Goj0drYGTCMAAA/BR/Dgs+Fn8zEYoXjG1V7TXkVbMThJvT6QMKXy1FyCCV+RVDoPhegMAGjTBAqzBXjgsNnAFd/AAT+G10sT8ZSa8F5jwW13Cf2lBAIQLxbqCSIiCaEiAJFgsliwqSIYMLROYwvd2oCGQtkkAwMYyWiQR8ihOkph1pahPtR4AKBI7iWAujWTuXo2BBmyQ6BeLBXIgrcRx0zs4O+po88Gnbkl/Jp6/3WYKvymmPO2B1udnSCTGSfceSsbRH6z07LBIPtNh+932zu+WMHXeuiXWQAXj7hFr25n0sw7vF/v+rn1sj112YKvuiHZBJRD6M0VHrS/ewG64BumdolrKHg/Y3pznk3IEZGea26h3/NTJfMfjzPNoHi1yDwMsTH1Wo98aaw27vy11uLel9/ck6D7CQu9NysWp3j3zC0HkKwfBzQ7Z1VzKP844XSMcyz8tah9iqld+HvVDxY7NPOEf7ZmjeufEOS0pzRElyAKmXtrcnvdOtKnlbWWzk04to3zdofCs8Cf+1dFpn3TK8MAsZo463XLkLvX9Kct055TOKSt2mVbezP5vCgMPuuXSVxt9sE2H646OT5p1XDHdl+KVlHBp8oluEwtfMCZdJaxrM2QGdPLo19p/W+RbEjAv/Z/LunFKf6k9HcXtu8LDB49drMKr3pnln/d114SHGe4D07/I53qB3lMEOFL/ckbXZuBhoe0xB8+VrlqDnfF5z36TlvexkyFs3a097+xNGVfa008+6E8LxIHvzpTvedb28u/Y5o+Of8+H8im6+l3bC4tKnTss/wUu1nz+e/2mLwqnLv+CmPEzj9mxdScd5fxTpPQxpjIr7x239Ml7N/32YV+bftJ93y/uy7hL/DqJ9y6ZOiHtXZRH3fNtzsDNTtyw9FVcRz/qgnWm0Pc+/XFA8HpWqiPz3KcacDpvcEwrHsqeD7gxUxbDucvRfUTvCr8d+yTLt0+HTIu37tVhAbU91cfA/s9vdNUOxtUDFztxdyG4fqq/JWepwGmtPzMd122k7FXuwNwjhUBNREL8kQhtzh3Rf8WWWpIYpg2MZYRHRIzPngMTruYxJedLzJ8/B0GCSIQI5SiCgrMYsVzFi+dmscXcpUnjIU8hTyuU8Lbaan7WK+WvSrVAdRoE22abCK1aKeyzX6SDDop23HExTuoS64we8a64Jlm/29Lcd1+GRx7LNGjQUk89lW3YsBzjxuWa8Moyk6ble+edYu+9t9KM3yj95aM1/guC0hCIgOpQiAE1sDiYChKLGkybNsyAASERa5gtW5g9expcuTInJaXFjRsL7jyo8uSJS2Yegpwvgj9/hCBBLIUIQQgVimmhhaxEiGAtUiQbMWIh8eIhSZKYWGwxTWnSIOnS2cpTCFlhBZ5ixURWWkmTUgmW1VZD1qvAUaWajho1OGrVEqtTT9dGG9nZZBM1DRowbbMNU6tWLG12o+2xl5599mM66CCG445jOOkUfV26MJzRA7ngIgNXXIVccw3DTTeZ6nebpvvuQx54wN6AAQ4eeUTTYz8SeOopTUOGSAwbxjBihKNx41S88IKJCROcvPSKoUmTeN54w8yUKc7eeotl2jQX77yj7r33mGb8ysif/uRq1hxjf/uC8p//SH31Fd///Z+bbxKwg0AEaIdCDODBYmAYgUAgkVQQVKkyxqKGg00LiYfHijZtmgwZMmXEiBZTpkg2bJgRE2OwZ4/LgQMzrlxZk5LS4caNDXceVHjypE1mHkRODvHhg+LrT1TQR2ALSGAHXbmYgoIdsAXbO8AXTNcABbpgDnxQFcwJBSExyG1g6JRrtgdjQF2q9kWvif0eAUQQRdN1SlhEgopnYefQKD0CTzRg4BMmReN7rFka1Cw91fiGNQ3jFu2FFg7EKPeGyAUgAVVwBJbA804E1EwnzX2kN35wBn1wAXXg9ehCf0hTTlb423RG3iEpn1OSpJW83Yrceez/FOfoIoNq1LeeC7zyGSME0WdUqBA4oNsKJAKJgcmq1NEDmUyV8FwEO9Ibf/KLIJE80q+CwnyI+f8154CQ79zsNPD7LsxYDvMfe3f/VZJfDE5AYD6AAJKw6wsVqlhPoKtB/9iS0jgtR+IwqvLZjFHtKpZJvRCJhnYhpc88xYIRHVrU1MD2q4C1KYWtV46w3H5loIOGoB4EdJJhfSi6UEUo0ZJe9Sy8L0TVClXqnHTBS5NmzIYSExtVC/ospFi1eqdc9Mobv5oLw/SaN+YY3ctf89Sd8CBRGMaxfuKVap1w3oTXfvFXSKHgiznDT8L2IbdhfNY9RhARwMF+2D+1tiRkL9LG74kpYLvs7Q+YCdjKGI/4KfOPooCQov7dBRB/bIdDeUr2INO81KJAPaTqBs7RR553Wc2g4xpPgq3ATi+1db8VAA8J37SZ3Xcc0GtOPp8AnQZUFy85YAIm1JQGhuwPjIEP/OUoEVQ8DIheRC0uB4pYEkX1ZHYATL189tZjAOXwDTmiaHwZ38HP8QSBCJJQIUyFKkKWkCfUExoJRUILobPQU+gnVApPmYhMtppsF2mJtL99A4TQgRxRFP5BoQ0IgqBXcIU6QoN1Owk9ZoRvuQDg6/av/63PLP1lCZh8NfkfwGQvwKTjZDjA5KJJv0nu64HXj18vezX2qvVVuhEJ8fIZxNVcABCXH/xM7OPjf5LfWmvAadluWWDIDTcFuWuxVv2mQsJ5f/lFrUqvTShyQpIXOqzS5IFgmCoWdWw82vgEDBgyYkxIxIYtMTv2JFxJuXHnSSFMpAD/2kwmVIw0edbbZJs2e+yz30HHnXHNfcPGvfO3/3z1f98UWChchEDIOvF+khoMUZ7LkOIHWxzw1ohD0t3z0W/mO+K62+JcclmzPr0+eIiJRFHBQCOo0aKBQ5M+Hbr0cJmwZMacNQudrLhw5MSZBwcNfHmZJ4ScPx+xCi2Xr8Bu7XbYabUuPbp976qzslzxxSf/+ByAj0Fg6pxkfhp5+8NhmbYrofTYE48c8wyCOk5A9AAgBwD/g0F/AEb9A9UOoAwBqIGEuyMlGndiiOXvOpbImOjKZ4wEjdYZXQLCZ/w5OSKC17sgEfk+SiOekEhctIQwpqbR+gpGktDU91FtuKSVyEUc4+s2VJUYdZrQS2Acs0T2lhFKiyiGUW1Nxso2WTI2h1JMBLIktJfYdW6i8eE+pm4PVbmCgj6OO0aIu9ogMKCj9lVQZTk5oq4m44J0T0FfSKc7ZQ9p1MLBfdQbr0UVHjyrADg5kZKdBtt4KPYqhMXNnCrvEGLjFvxybGYxjYOvKszSioOPqpZbq4LvAVeZjkBBbOeBz4RzFhQfQQuY12lhO2hIiN3Q5KxQhdL75RijUIkIlV+Dz3EuIof7evuuQDx9igLohcLcw0G1Fz2dVZKO1gOlolAPKvvPM1P8///+6aeP56dP9vCE+1JNhiudYDSkJKGNshtJya/uQDVY7eQbz2MGJtpDwUipPckeOKGxosagQjCqYtC8FTOKr+2klPWYtpDypvowrLBdbBuu7dxeWmedvXJVqODhKBk9sIzDzmST8k5zx9B+0sGK5nerGFxq39+at0JGIqVw5+6aNFmqmfU4xgyRxf4WtbnSbWxxBgENCSZSDmVAdAn1uTfqWhlFlKa8Zo4oPGlxppjnNBzemEEZLCOd1Fg1LIsrKgqjaNGpMfxBRiyXdplyLZWXCRxDL8Z2v6NtcmQjcJBzV5VRuYbp7cSjYJ8CikZOttZ/eveOSETnv0VJH8outc9X6Z0Vvc/VRAzMh6z0cP0J5vwuf5uLWDxKta8LbF0zHA3DHKEWJiXzYEuQdVkl7oTMMohlQauWRANuUeJ5bzp1s2lNU7RHo9HKHVl9blkQBQ3b4636/+iEmjx91Xz50NnrN6P+Hx7tQWquchoaLgsld4phYmUSNMtfFwMKRiGsWM5KyVbGtogV1OX7FJjAaOXIkiVVjpjcU2H/6n7RtLCtyAolk41Q9HyVcFENcAJbzpfH75D/guyo0y97dikCwRKrWEO3ZHsLxbQN8Ta18atg3JqXUzAT8JSM65k1qaqz1ZizYkbJjGtrXfToEeLOG9Qa3NTwbAJMt2YLwTUbTZytEAaWqXOeVaDjOS8NEtJtduofb01erRZ9mzhd409i+lnvEtQ9jAcD9/zU12ISbKE99xxSjkl0aqWSVDpGdo0yCl5H1KMnD0I/II8Ynh8R+Bh6+/ZnOhn/hfxOkYH8Mny2iNlCdusI1oDlShLUGlWLUjy6q/VQF9vulruLbzcWcWMg/pwuxyI2o5VwgFLu6iCtWRR6QccnFOMdYylbj+5uFzOHGp5hydxzvidr3gDNfWsgGWM0GTjDCDSeo6bOzwOJsCiAnaWjLAcFKaWZKeDCIzGMe9qu7husgKXMUkZBjmOrkFqKhCJonZ8v37ErjtCXWOyzgY0Gx3BHS/QPFcvTm1p1ESor21Xjqsy3BfF1tF4yHdsoq1inGfGnE70Ms3PZChbT6/MhwfoVrE+iGAMPB3MNu+IU1bwj45HQIty2P99Q8/qfXPyfM3r6Y6TAlGKAtOws3iy+Fhj59UMHti5UhCLrFr1GsHdp4cgaTvUt7WGz8A2O3vLM+vqNJpu817IyllTqgolld3Idc00+5BqcYx+3bL7Atujy+RfCIuU9vtqjVkEkgdsgpQxaCXjZIxij2HGIXMWIRPa4oytUzsNsi0K+nqV7V8E4JH6yDKuTlljHpD9ZmotYMiey2OE5Na4JJKuUwwbh2idTV3wV9PoqocsGNeIAKawvskddgkWTjDhTrifszMSH4dD1YfFeTGO6IbIhFOlR9gjoGAMS5krEmzsXPFGW5s/ERuIVu3MFXGs4hak6S+a9kt7IriQIX8imvOQjue9Nn7Xnwt5Io6P3HmbYInYok9vLZmmVDMKQXhmykhKOtGhLAJXoyBp1jg2q01qxLJeidkOqpFY111IXgaBB762FhnOqHyIQ4ELTuamuO+iu7mxba690IcbYmdPcWWE7eE/lojsrkt7y3779IM5hXrlJ1QXo4Ki2LNr7ka4w74dh7AgN9JS/mL6SmpUGwx2SKDcoTTE6lSQQUGhI4zBEzxsYKpetmMYmbup+8VHSxhTCzknX5acBn/Lph7qVRAPT8Bjt2UI0oEx91vNPUDH79JOwd12mtErnQavHTl0tz5TtyKqveGht2H4HN818k/QXyVjvLq0fQd96VI9p28SUeurlxZ6E4hQWF2FhASpp1LJcUqvyIGsa7XRWKommJGnjEizIbiP/uiULV87frWnbblar00nhm6twjxCLpQZZJ+5bFBcZv6vR0arYax8yozDkaF0nfthTZWplRGqqSEs7VANwl/osrMBoHKCm55hX6WzXF5i9WYAuX1SdEQfSSIjPFhs+bc10dzewZ/wK4Y7LDl9bgyaFckh88y/ItgoX3+lqVqvfBgzPX1SP5+U8enCCeQCGthEMBa0a15lKdxnhtQGuw0WhO1bG8QVFsPmGnsTmjV0MX1s4avEwrFNz2L2leWsRGCR9q73NhdGxfmIwCKmi9tue1qbVFX77UdcbGzexaV5b0TRgc9ekQ/UVgIVd4CtHJCMKw/Od/F1iue8WuAio3zXjZ2dyvXY6N9XRW+WQaE6NXTHhj5fVExf8o5jwez12hYXB527RvWkNx3Ozn5neWsxwYXGCKhyBl9Bgdnn2YuQK3y1N3kTF81d9jmeNKHThw9DUA376YiPsbV2XjGhh+t40PwWXlzB2j8LDp2R18HFni+iz2YHEKqGBFUkWOlqFUgMSPthDrhUUMjWO9VPgTjfGc8OXn17JZnoPu/kwXSNouFROpJGqZ0LLU1eTrxUgk600uTzNKK2Zv1nWKHckhhRq7V6iAPCdqS2ZVGneqzENXG8SRTLiTMGolCJlDxLb+A02h1NNDR+oL6FsthOsgLtwBQeO31R4Fkbcfi6WmglcZQ2cjwb1raNYuHhhoQCyUrQcB4RSZ3OJgqgapSHarW4Ruz316NgQETPlEi2qcV0jX3cDnFybloKKcXFpqgwzs93KOaY7IelJrbljskkPW2bup3OQTVIpKYUjKfCuvi287AG4b7spZ5vAlnZm3TPb8U7SEbvd9LgYj+cgM1DuXKShBkdke7rki+RHMI1Rae0zB7heoLemiS8Q5WbWh3d4uVEOTpO8Y5+RPoH8e2IzD+0cQE/HUyNptIsToMJjOnjsiJRST53cIkdBd/Tofb1jVTRxKimdnQTqR2DsAI1o2wpqHzGWsgLn9ix1eQKPMsfMwVleq+j/KDZPwYhNsnWTsqEqCVa1cj8vGivLpVx7ikFrTDjhv5wRgxCBPW/KoNtDI/pGH9/iWUQiGYOGH96QMt4Trx5OYESKfJ/CkCSCWZ4RgwB9wQoy42c1ER3e0S+NLiL0k5Z3fDIdo3yhkg/vAoCK6LAzuyt9T+9Fa7qakMYuOzuxsd0lyKLfmkseAAWUMPMTt0Oi59XOqMU56ouRoSrpHFSXxpQmy0K8ih9Q+2hYMAMZzvLmtgC9KLaZp8+zHEMwJq7cCAj0OnpXuxkIMHSFmXvdpbo4N/x+KcHa3Un3jJY9jl0we7queo85CmDIo4XQWBLgEkknnCTz6T5dP+szJ8dewVlOF70EeOrv5OMq72IS/p63mxfbbZomqHB/loDHuyMfoDfWK2nlwY10z8LhwPCK2D1TLrZPAPALt3jyUc+PBi66jOXRlfGGkiTD2GqiiOOuRT/pPz/pzwzw9vX11nfRz/CK8g+gG2+ScRGGHgauvu7eAfA7d+pqHzkGUejZr+g5xOALd0Ynxm/0UqMQjsJATKLMLFLjltTjrTGRg+eWZ5PNmfaQfQQCMiGTEBuvM6bG+vuAlBdb+5t7V4nnuAF90Rc3EC/uXXuTy1zm7eNB4WV4aBgP41zSx917WY9kD0sfJ4AwPSttkdKECM5b2gn4i7vjvCK6m2zG0Xh0Gg9hBbUj7mJPZOvT671qo3YV9mLLIxYO51w9bzlQOdTsmtnJEfZ7evi5SPgQAiH8AnIbmYjGySSVsZsPJfGWp1vE2e4TT0+UxvAioJu7/YQitJto1linoceHfXGUnjIzx3/FN8cvDH4q5USNa5Y0Jau5Jkhlq2bGaUlXWuFfRXD6KPcGOj/TVM0S3Wcugmd1SyZrF/aBOBQmpRakrh/zXTtGZaS6EDVhH1rPdHb1V8ZbTxe3TYIuLr1J3FvNokzt3Z2HdLPgD+5Efx85htLQ0HM0hNLI0f7eiZfXehmjRAYx9Ix4SqQxxq71TczJeoDMIuZMzB1ZGkMeCm2XRc6ZnEvWmQC1PT+AiyvV5FTimrU8GmiNq1EjtEBLQovzYQ3vLOEVZE9sgZ0RX91M7NWPhwUZf5Np4BRjsHU4iDiKvhfBTzfVk3d6GIM4ugVHM57cOT8Z9x8Z5/3FVIjWoXVCs8/eceA2+fmk2vU8Ue2LW+N/sES537EA+ytjfzf9zJcbc042+u4pEkA0RAuIqoVHomx/CJ+/Q9/PwIyEo5ahZe+Jz7kTl/roMY1wIixCjwhCTYnyfi9ZpsIR+2JfRw/bBf87ZJ2ttzZT2oYzWP4ktSXmzHnFjpFrvfSoHl5vJsR+aBP20/B1dvfanhKVExVo52PbZFKoV5njvotYynDSZNBjl/tAHSh3RNvTCCj3GXVr/4wTz41T4z0jP3Pf3OjDY4RdNiEWE/fgHD6H7jl+9JT1O6bPJD4H54h7YlKcTdrhset98B+7Xi5lZog0td01tYkpbWXgkkoUZO/8wjBJSiRt/rFSGkRBDa2a9qPqmeArqGadC9IsGAQah+Rz38bZJbqaVuFQGSUW7BpV9lupRe4mXXMrcqj8TSArxVr9N51iawxH3Al9m06Nd0lcCqb/6k/PP0q/A0Mz9x4aAjTqSivV9yEXxIj0Lq6OzbOIztRbvkuSIXNMcFAHX/BDZqooAcg1od8dC2pu61T4n24EU3dxtYVpaIK/3YjlC1OO1Jd30s0s3AEbsSNMgMyCG9rXH2pDgMaqLZWq8L8Aquu2NO+WRmfoLdZzdtYTfmi3PJ/MMPag/maJXK19/Jd12mH3zx+g+zQgaAlK0/1z3vr50jKppMtcEMc100VxHPpKz5E7G7sDxeF8s/CtC8xGdNdYxkGSEIVavfPXeuQmCvJDxuwIk0d2jy1QnK7ki5NLgsQ8FFS4UwN99AiimARRkbszUGoR7rhTNUiv7/wvQ/dO/8i7ppK69Fx6VF/r8+MyxXugF6b8mU/v2EMtKE3J0LrWdyr+oW2KW6mu/69m1WvO+EdtOC6LmxIaaxsZ65EhYQqc4TIrlX8XqJlkuSJknn0utcDBZDlQxOJv1PXg7F/AX3Nww9InzTrcNdja2rEssEP1bOvOVUGplkGufpa20ht2HXTnjhbAru5r3da6ybLzwll169Rr8kNl2aVL88PV3/lZNXmh8KPPG35y9SN8FBWiH5+iSVSOT1eP8dPfvNROrx+nzuBovKsVt+BgYvmugpqK9e7LJF07vKOi8lWrXKAGr9FmViYURHkc7DFKfBdgJjDQeW/mSDbCEXyKjGS0nq99+ex8FbmDKMI//4zfEHlkw4VV4yO9yiaCQUzji+dI6R1uwscuzfnVDe3r1HS8+GQArCTWEgsN3aCKm5wUbh0orNbpjpZLTmvPZHJZxW76vBFu78TtRnTP9j0zzxz2OngSu08Rhwg5VFgl2fPX8KNfo+GfZrEuc1AMFNNADLSaGJ5sLx/yqzjQxEcKnIZTUCg3Uu6a/jHdVR7JRWEoFaWjSH5T+cGnC8pbrMPlTtkyTQr5In/w1V+TfCyTa5Wpldy5Rh98kT/ypTRlTtnhcmuQbe9x06Z0ZmhZZXBTjr0OW8qfLig/2MRHkSgdpaIwbqTCJf1juosikotCcQpOQwp+U8WBIT+IaAbmoFcjBxi9nEbY3BwJL5oCzMSTYloMEXml7lsYpG8Q+IGvusN9J5dnxigA7dyL2pG/9te5PvejH46oXtFEjUfRVp76jd4j99fHoTgoQQ+Cwxvl3j5rWbE7w8Vo1pSt3Anh16sEpUfo74Ycjt5bdqRScJ28Ws8rO8DY1fP8mqE+BGNf+ZE6/mWgKHxI+xTLXPco5LUQsYgfw4++fsYhV3+9frtBHD7kCjzGugXfLZ3UupN2Dr5TuUw1bdDo70ea/sNyWc9OZtFfr0E2/bB54MXc1NsXswOPJmbfTk3MPc4rLcqiSwgUHIvCKObqoqz1ZbkZ9AotLe2zRjw1oz6h8XFDK1iGlnmYzBgbNQg5QqOzfCMuXZKbBU/sVmfvPxeqvZIMRLi4Fq3mkYF85eLjF1dkH+hKcD7am+B95vyKvBu3dbVysFwTraxFJdrYh5en33WtJHf3yQSPs0cTnL+dlPEA+eHWXbgV+WlwZR4LjJEfavsOtaEFHD9QcEvr99A9Rqi9E7Ub0ecbdpemJIZbB9poTe1wtU1NcrjBM+vEuUujZ8TavsuBjMNv8Ssy3KELtPr3eWXIZOkyL1kGM70EBdOrRaHCs8TmOxtxCLA9LrY5DnpZRnek+RkHQkTCZMuk86Ln0PnsePS1CCjmLZUPzquXQ9yLp9sElT8wz1m9zxXMc9V9OwXvyHfNgvpLjLPXe2P01F7eIRgExk+Ak6WdmY57R2519lemxtt2Eqm9K2CcOyU/HBQUQK3l73JcSk/jYVxTesBMg8WYd298BITAHPfZ7T56jKGmr62aH1URaSrOjE1mBwYyQnEwRY9d6xsZudqnMkbhYEZoIDswJllpH2waX6GWJwcfLXqsv+/ZnPeAh8jfX+Qx4F1knHOceef8Meh2SLEvLwgcJA4C9aYDPqyW9UnLaHWmg10tb1zsT/qytFSYWfkRDQ2r47JUOCpEoG2gNiffKoFSUaGWlSU1HdPp4VIsUvuCju5RbZJFcQ/zbV2sKq/QrucDmTedKwc6awwkHSnCYDJnUlpV+fsDvnInbvapjgnQKqik8M4DvSWKHFmVnqFncXW+q0NKpPWHQKe6A19DxOvTLet8HFJWuCXVxM2jfxBACSj5jOaY7rOK9jmPYaENbkJbZLZfZW5yZ0012IC2G3E+QseOPkVMd4skWXLCvK12jdKyLcxusd3t+4MTymCmjcdbYxVcKO22bauvv1whbrhQlTPtofBnwuaLuIanFCvBFVxcyd2b/5mo/M6D/AZi+DGw8fHGqY2+1+4dfmIawnR9bhZi5lwjSRyYGngc37oQeWjGb/znYlA8GPIYmNyfBvqoMQ1vM7E1CgI/bvwHb2+5lzszHp1khjgOuVtfNNQw2GVP407xmRULIurr++i9pmgZzvRQb17UfUYBoazkdcZeSYkc3VFKnaF1R1/AdKUZLA1rV/233Ac9cNmmwIj05duHR8UnqPJ4qrilMRksts38K7jVs7HzBOPEtp92DFgWmji4L3EAlScNiZcSGx80CnteNvtsMqwTBIrMA2V1sM53qXzat14Ot7dfOJvKjRN7iBb7hI7aZPvKigyFWknRLj60zSKLmO/ocramrQ7JXK/Ydzps+4a9PnaBNltCpAunhM4bZe5coQYpYFZH7T8RsCV1gY4hg3fnSxiM4htVvFUu9vNUYlIKz7pVPpQGarYoFYbJ9V3+bOeIQNGZFJiXJffl2L72aXPjoaAoFMSbPzhvnqamAQqVc3nSZFB0NyecuaTYPnnt4EnKv6Ap+kk1xEqKwWRQDQknexe2iWjR9RF8Wu2lLcRY6Nrp7ZFvDGavgHMbLmpf79KGiK0fv7c2JdxNie9tP8qELemgSwRw5i16Ucr0Yh8IDgWk4nrmVoBqfSsQpWXlhzTuvlAsbpSo2/N5tAJ7evLZt7IioTGhvanEuOrZaiHkzK7JU+IprdvJ3eJuiHrjUv6V34a6x2hRKNP1VUciNnA+JAGKLf509cER0D1eh8ifIh2JqaU44Wv2fencNf0/nI7dDsyPxyuG7UBusk0mbEzf3PLxe1uK/dYwtqN242RO5uh2Ne4ViWsj9BMk+Zb8tOSyBibqf3Mwj3Jz3lLg7ByK8VNxR30HRDdDgFwMpt3jv9pbJz6T4t4IdtU78QaWT6C4qwxlTpVChD+dQ8Nvbnv3zrlxM3z0iUX2W/gz98XVvlGOGUXYMFCoSHzUy8PZAQdS/VAsVmT4KiK2BCXsrzKVe4MPQY7d65uYvNZHjOEOxEMU3kSM3OxTX7nY41ECRFNdeBGau3v6ODuJIRzCIApxwlwggLV2S1QJxSKHSRVKpVVHp1rNQGYknNnpEB+5JJmprs6srVyxuWn9ClyHIQRCMC7frlx1SK8fc0yM7Vwd7LAJyxp6Y08+9Zi756E/6EYzEc1iLa6G+Tuuc9c7Rn8/fyn2pJgpVy+2bv9VD/2rMMndfjoispvZYrAvhrlFcea0orXtVGTEGWaTiaYdJ6K7eju0vrbL/89HJ1DuS6nck3s/AEMOLaKlKHBHVucgWP6Vm7SYo1Q1U1NNyE2ttLgSyv5ctkCt1dnqYQTDFeEpbGTJpuuq1h5fVSVzqcLZFKSvhHVQJpvRUWcKD/m5Gh4RLvnHJtp26Irr7gMRLAYl+gptf3RurWceVkdqclVtOt+nuta94NzmJno3pSefp6lOZ8tq6+eXnJRksi1R+hK8mKOeIZGsNCR88FpcToQYKWFD3iKftNxY748CMaQjm10QPo+mbPKsP8Xf7SnzTfezV9hoVcU6vPSwn+nwu2B7N27+9q6IyG66BQgGxdgSefp0RKtnRxQwcnqQ+L4AwK05ZHmRp/f6xz2uyoKAuPzh0MlICp00S/QPdWoDjeZh9dQHhJomnkQKKmxyOC6/MMBF2fN4/voVnpDst/xK5Spr/YZqco02KCBKl1xVX1m6fkMlY5URe76qAWP1hpp1JwVrRGY4Mh0vsoF2Ab+d44Ir8Fovh81NNwa7oDBrbsSY/7TtGIqPn3yhjebzh7XJyckv48NuzJ6WHkhv1rKwU6T5+ZXuc/RC1Q++K1ZyN9zBe9P4DbL6qEVUgqA0NDnQTjvcl5KLHkvmvNyGHIhQ2GgvYiE/WKhPj17pHZm+3Tum6+BoWGRVPy/Yx6zpSxsnIpi5SLcPX+enIzM31Dcabd74pV1zoceU6TFanRgl91sOZFiSwX4RvGbkSp/gbzmkAbQf7axv8MkgkjjrA2MejQ+57vTS1/+X6wdGDO22r2eH9wQUSbdadHg0YLZp/Wltd6HjY/0W6M19Px21Msn/ZBgYHrp5ZWCk/87A0JUrD4bu9D8YuZyws21/x8G2vTt37Nx7sGPnfuH6zvLAUSwnGTRBu7MtPlNsYxHO1DPQsxLq7Zo10EQcWlNFz0wPNP0+xZeVxSeUlcYnlJYmxJeWxX+np6Wrp6mna6KnK4Iu7o1jR+grgOJUGEQc0zxfMr9MqkszdYweWDVZJuhWhfuvjtcwUL955tj4rUP7I8k56LwkNzlJ+4wpwsz83PP1hpuFzVsa1A3Zl84fgIeHqva5hTZS5VSQAYOB1UEDeIWJ3MRo0W7+HNabtzWRNSiAwlnRpe8tquKiqUjrNHtWZXD9AccWVO0hworDgnBYoNStUpJiXkTwtr34wd94gbHJWmZPRUbmLRKeV2ThYEPkI2CuC288KmMOGcj6Feb6+uYpt2QeRIokw7to+lCVZZkqpfvi3meQ5e5FL+Xo10lA+T9u0GWL/i8s+Jv7+mYfGoONoPYejiD64fNbV++MPmD0G48oXRVKX23pfN8a43B8s9Bla7FPxIGSfbiXgnQUL7jg+pJ4Pif7CEaQEBuGkNzZfZ6fszFaCMdwHGcaglhNpcWo1gI826h6XdHmpjWL80gW9ZShxtBx0i3gsFhGItUZ+0VBySlGY75lKzadFOyguEL9BLHuIS5TF7Q3gKz5EB/DL01owOstkvh78s0iQutb0l/rpXLyF1z23pEFgRAaxDq/pD34SmGFenB3yz6evqDI9fK/Yhca5nF/unfkannxlDLGPubB1OMOqV2E4IbBqP/crvsOINbSiPJvN3WAioqG+LKHn5f+e3yBF22wim/nHBuHbiDm/66bp2h34pv15n0abdfoGyTTkmbQY7f6IJhV11KUi5k0MUqoUtrPDQzvcGkNps59/Upq99olf17+jC5uTVKw43IXUSwWld1QBMY/PS6iisNzgm3F5l6GQn3zImapYlmwbZJ/qJ4eAtXanYr4eK34OMW6zj3Wd6lNHGKT7d09nTmVuk+0DMesVydarjYe4wieVEKMOgpUdWeReKnPierNWW51wVPmy5nmBeYOt7zcaoyxXwP2s9JCERCqRo9e6x3ZcV4Rc4baghlWKhTOkHesr0hy2h0bYx2ssdDA9/80yEgvbJSSG20WaXryhaWRjhFbKbA2sROwhlkCRBbVrllVtXHNCkpFhVoYvzRKlGWdHkJj/mVI4pa27TnvxsiXHtEn1S2utrJTLPMD2WqrTivwOjwGnoWHLGW3JChBfa1vCAhJkLBau+GyqlmdOFcE0WulCc8KhSbqgRLVmO5ZsyHmt8Ae33QgqD1af99ZFPwP65Y7Cw78R3TX42GJKNSa9deN1L6t4fURUaSbqKS+UBS/ZbEStqoPd0vkhuLz/uzzDoYSNb9ZrbLkPReCQBb/OOexF56bzqXRos5gzqAXPEPxYHVVN4O/ZWKgX/cWZ9cEfOHefTZIXsf1SF/S5Bkmbzx7dPf2+CPqBpFFDI0QPxKZ1PXxwf65YiqLsZP0AQp5nFGyGgtEMfn7LKf2AYOzIMAqXhpgC8AAwARvFIBaljOrJ8K21TOhYPVGiF99DB4s+wOK0S5gLVsE3wPPZpu0wP9VNoSobLBQ2cCRgtLJC8Pqid92rZ75bdWRjd8+UlgP9EhRi5CoiuCoKoJqVSSXB64E9aoEFKoE9qgSWKNKIF26l4KDlEELBVBlhR0AwBj4humSzJVZaFxCJg8V3fEYPJFrf6xWlTFdV5odYFTMikRiL1ENgcyrATzUPFnHoBTSuHlQKGAmrAAgCsBJf9kS+tHpwqh+YjEAiFJm9TaKp+6H9V4b3gdapCpZlFH3h+oSlNlijLSM51qQTnWw65a8FWlr4h7ug8lrhK05fO4J8c1vPAxdzDLhZEMKlscHrG0BVfWMFgygnpFtDPbmZisAsqvnYZ7bmKRNLvQWgyXNbUS98oc0i6YBcv116DKUJpV6vj9KVIEBt8ftYHFuMZrKisUQY/GOh1B7U/JlF8lkuACL1kxoJg2WlFm34pe3hN9ImCkyYrY8QXss4O+eQIz6t+yIiEmlaaRxqfxWBiL7m1ApDb1nW0Qpv1TP+y+/RDzWLDwV1/eiIWmdBxGDA/t8eW1StEJhpH/9MWAIKBdejlK1s4Eyt/jVabZqAfedfHfFoACl2vCgdk5RBieH4T0zwIuQEctet8o9ebTU+qSZf2TPLR7VzkbKnFZtvrlVeVA7k8pQ1ADlNFctff5Mbvm76gg4gJ7ETTMt2VmxNAqoHPIgLv8sn/tOUo5+IfdZdQDrD8Z+1anBgDZ0HcpjlMtneht+bCgfTTqjcwuVNt2KhqAANTQMdKvbrziEth1PNZZaOdOJlXNkzDJhi5yZCGbMD87jxqN42mfbFqJAjrAh3QcgXjY6cdnbelrU8uNzp7sQe9m9YD8UNlXcaq1b0x3ZEKlTzoO1kgpOm3R4C6fPyqNf8oFZtVg59d2Bal2ITUQp/UoPP8tqxgMTZynu6WyMQQjrqM/8/RQzzcFawngipl1FXqgLkTXd0Q3Ba+SRJwiXZr6Wu+AC6t3oXPCync2Cec+zBQ580cNVhzzSevGbdDad6dw23p2YpYhR9Gq6Y15fcwhINf8v38ymnF4/aYI5CHj69zQUgGcfx02/1q+4DvZwAhoYIMDfyzptn0X4f/ZOIcc8ogf1lCK9oNzFO/Hw6MTnlX9P0WEB5qt+LhJUrRynijGf75QHGzMQFncz1T3ZRNQ3GGYw+/TOR+yeCThRMDoxcl0UIJcG93BqAGrlRL/zj80Pc03gXXJEPU3QgzQeV+uHaS+SRg0bAgBD+rTwq+woRdopnKYSXvud8pnp6UTtG1F14dWWVzXwOk+YexQsOGPACW3nE5V7QgBLK6aVAtCcj/ITlLPh45Ta963RnRI3zfRSAntXMtsBrVYBewCyQ3/c80p/ETr1pM5ZQ9WLGnitHwZNuJPuZlrzwJYpW7rp5m1orvZcaQMR00rKuDOU/3lNIyF8yP9O5VdivYrREQPosFEoZgpvmSIPeE2n6O+igLktta5B0ShRrd2HVlHtugt62sVoOJ2tPNNj9dZdGKJ6uN3uPasWcRx2v76v7/hMI7eTcYVznVe5Fp/0OQHfmPFKLytE7ZLdBjFU1EJkxSRK2Egrdg2KCYLF8InBfinrvNiwGgULdIslwisss6Do+BHbhLKR6lDavbkq6kqpmAHzAX3Nw2Uusp0iZDv0AatZFVbpTxSzmYx5C/tX7AXVuCl7mVEaLp+c/ok3TVzO9MmnFTWwDOC2fDYpp8xaPG9i3wnpO0JePqpfB+9CoDdDveXwApuTmUSs+knEtPDClxArIED0gJUomcgrRBQu20d7skelAuBmivY2RB5JG8YOURthoeHJpKyNoudSG4OnyjY2qZA2Dhf8lZpUqVmoDglBqOYWukiWXNlyKPlaLk2GPL58l1A0WqGS6kxZiq2k3k+ulYrk1WsJxchxUaBiKqfqlTw5cDAtQ7FZBO2avZXm8rrvQsWyOYgQIMxsom3spm+T7eqUcWIz9xQLCDlZl4SkjtqrZYIUUnAOWZEokV12909T3J3JQsX6BQoVWQvsPFa/VcKRR9Fdn0VoZCpqfaFlsmQomD4boZRyNLYaRi5b7pNaMZ29DDfzB22NQnOtiqzPFJFuvPYUK3ut4RdoXUerl2r0AIgEMy3uuytdlwynmbOQyZKVLPc88NAvrF9vIAZeC1X/hB17Dl146pZy0m3Qj7IN2eoMZy4vQDB/84UMG5FjlAdPMl5+Na/vb/J5mkLAch2WUQkSCvhIo85UPn/eUiRLNZ/cexsEKPQqFNQaDwMMaQQT0bDZFYFqbIkK9EYVmMFCakgdghSJ/wxYQT9spAEnnXOW0Ew4SIcERzO0gus6nfBC2w2C8EMQOi4LscmC6DJx3AlXXRMaPRxhlFZZHX1jSoTHwEIRjB2m8DyGYeSPGPtTJIMIw8QaDFHWWq/U99bhRRSmPvo7Zvba54Ay0TZiUUPTdCvm2LaLIXIQ5bYe511wUT9VsRq8jIW4WKpnRC9WYU03NmFLK2KEOoti53f82IeDT5F4FkeNtCPICTkjF4iHcqiEKqgAX+QKCZAISbAYPsAlaIclwEVS5IbcmSUFuRKJj0QlLaNEmZVRmJ/O5px8F9CjnJ3cKBzEESXSN4cqt3BycnTlym5qmYVK+U9DYwDzKmnFxQX7QxP48+/ZO+zE8+zDdCzypzwViaUpSylMpeSe3eUqX9WGnbGANxSMQobVGGGIyO9V4uai8st2kfyyek5hYd7Xs+Gjm2v/sT3dMVGhZC92drNdGO/2dWV85p2h0pAFo7IChhvownKWw8p4z7QH/7PgZMYXACKangU+MfDTPox/kQe/Kg+h8DyHfOTK3DV4Nyp0ffyy7PeS4KfQYTd8HIu+zllFmbs8k8I+Wrm6sCPmRt+lnJhiz5YUqXwiH15hQY9NJ1Hbi77VdZNNAAAA) format("woff2")}@font-face{font-family:"Alegreya Sans";font-weight:500;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Alegreya Sans";font-weight:700;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Alegreya";font-weight:500;font-style:italic;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}@font-face{font-family:"Marck Script";font-weight:400;font-style:normal;font-display:block;src:url(data:font/woff2;base64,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) format("woff2")}';var xh={S:{w:.53,y0:-.0125,y1:1.0125,c:[["M",.2656,-.0125],["L",.2656,-.0125],["Q",.1281,-.0125,.0697,.0456],["Q",.0113,.1038,.0056,.2388],["L",.0056,.2388],["Q",.005,.2588,.005,.2828],["Q",.005,.3069,.0063,.3309],["Q",.0075,.355,.0106,.375],["L",.0106,.375],["L",.1869,.375],["Q",.1844,.3294,.1838,.285],["Q",.1831,.2406,.1869,.2037],["L",.1869,.2037],["Q",.19,.1731,.2091,.1566],["Q",.2281,.14,.2656,.14],["L",.2656,.14],["Q",.3025,.14,.3197,.1566],["Q",.3369,.1731,.3406,.2037],["L",.3406,.2037],["Q",.3431,.225,.3441,.2459],["Q",.345,.2669,.3441,.2878],["Q",.3431,.3088,.3406,.33],["L",.3406,.33],["Q",.3381,.3563,.3244,.3775],["Q",.3106,.3988,.2806,.4063],["L",.2806,.4063],["L",.1781,.4325],["Q",.1131,.4494,.075,.4809],["Q",.0369,.5125,.0197,.5594],["Q",.0025,.6063,6e-4,.6688],["L",6e-4,.6688],["Q",0,.6963,0,.7178],["Q",0,.7394,6e-4,.7625],["L",6e-4,.7625],["Q",.0044,.8519,.0309,.9069],["Q",.0575,.9619,.1144,.9872],["Q",.1713,1.0125,.2656,1.0125],["L",.2656,1.0125],["Q",.3988,1.0125,.4588,.9547],["Q",.5188,.8969,.5244,.7625],["L",.5244,.7625],["Q",.5256,.7356,.5247,.6969],["Q",.5238,.6581,.5219,.625],["L",.5219,.625],["L",.3419,.625],["Q",.3438,.6681,.3444,.7113],["Q",.345,.7544,.3431,.7975],["L",.3431,.7975],["Q",.3425,.8275,.3216,.8438],["Q",.3006,.86,.2656,.86],["L",.2656,.86],["Q",.2281,.86,.21,.8438],["Q",.1919,.8275,.1881,.7975],["L",.1881,.7975],["Q",.1844,.7656,.1844,.7331],["Q",.1844,.7006,.1881,.6688],["L",.1881,.6688],["Q",.1913,.6438,.2056,.6231],["Q",.22,.6025,.2519,.595],["L",.2519,.595],["L",.3406,.5738],["Q",.4106,.5569,.4509,.5241],["Q",.4913,.4913,.5091,.4428],["Q",.5269,.3944,.5294,.33],["L",.5294,.33],["Q",.53,.3156,.53,.3],["Q",.53,.2844,.5294,.2688],["Q",.5288,.2531,.5281,.2388],["L",.5281,.2388],["Q",.5225,.1038,.4634,.0456],["Q",.4044,-.0125,.2656,-.0125],["Z"]]},E:{w:.4325,y0:0,y1:1,c:[["M",.4325,0],["L",0,0],["L",0,1],["L",.4325,1],["L",.4325,.835],["L",.1875,.835],["L",.1875,.5913],["L",.42,.5913],["L",.42,.4263],["L",.1875,.4263],["L",.1875,.165],["L",.4325,.165],["L",.4325,0],["Z"]]},N:{w:.57875,y0:0,y1:1,c:[["M",.1813,0],["L",0,0],["L",0,1],["L",.2713,1],["L",.3463,.6813],["L",.415,.165],["L",.4475,.165],["L",.4125,.5713],["L",.3975,1],["L",.5788,1],["L",.5788,0],["L",.2938,0],["L",.2188,.3275],["L",.1675,.8363],["L",.1325,.8363],["L",.165,.3838],["L",.1813,0],["Z"]]},M:{w:.83125,y0:0,y1:1,c:[["M",.1875,0],["L",0,0],["L",0,1],["L",.3013,1],["L",.3838,.6213],["L",.4,.165],["L",.4325,.165],["L",.4475,.6213],["L",.5313,1],["L",.8313,1],["L",.8313,0],["L",.6438,0],["L",.6438,.3075],["L",.68,.835],["L",.6463,.835],["L",.5938,.295],["L",.5163,0],["L",.315,0],["L",.2388,.295],["L",.185,.835],["L",.1525,.835],["L",.1875,.3075],["L",.1875,0],["Z"]]},B:{w:.50125,y0:0,y1:1,c:[["M",.2313,0],["L",0,0],["L",0,1],["L",.2313,1],["Q",.3713,1,.4356,.9434],["Q",.5,.8869,.5,.7563],["L",.5,.7563],["L",.5,.7225],["Q",.5,.7063,.4988,.69],["L",.4988,.69],["Q",.4944,.6219,.4681,.5816],["Q",.4419,.5413,.3863,.5225],["L",.3863,.5225],["L",.3863,.4925],["Q",.4438,.4738,.4706,.4328],["Q",.4975,.3919,.5,.3213],["L",.5,.3213],["Q",.5013,.3006,.5013,.2831],["Q",.5013,.2656,.5,.2438],["L",.5,.2438],["Q",.4944,.1138,.4328,.0569],["Q",.3713,0,.2313,0],["L",.2313,0],["Z"],["M",.1875,.4263],["L",.1875,.165],["L",.2313,.165],["Q",.2706,.165,.2916,.1859],["Q",.3125,.2069,.3125,.2463],["L",.3125,.2463],["L",.3125,.3125],["Q",.3125,.3744,.2934,.4003],["Q",.2744,.4263,.2313,.4263],["L",.2313,.4263],["L",.1875,.4263],["Z"],["M",.1875,.835],["L",.1875,.5913],["L",.2313,.5913],["Q",.2706,.5913,.2916,.6184],["Q",.3125,.6456,.3125,.695],["L",.3125,.695],["L",.3125,.7663],["Q",.3125,.7994,.2916,.8172],["Q",.2706,.835,.2313,.835],["L",.2313,.835],["L",.1875,.835],["Z"]]},I:{w:.1875,y0:0,y1:1,c:[["M",.1875,0],["L",0,0],["L",0,1],["L",.1875,1],["L",.1875,0],["Z"]]},Z:{w:.47875,y0:0,y1:1,c:[["M",.46,0],["L",0,0],["L",0,.1563],["L",.2788,.835],["L",.015,.835],["L",.015,1],["L",.4788,1],["L",.4788,.84],["L",.1875,.165],["L",.46,.165],["L",.46,0],["Z"]]}};window.THREE_SEN={AddEquation:Pn,BackSide:Ae,BoxGeometry:kn,BufferAttribute:Oe,BufferGeometry:Le,CanvasTexture:as,ClampToEdgeWrapping:qe,ConeGeometry:cs,CustomBlending:Wr,CylinderGeometry:Ii,DataTexture:Ri,DataUtils:ps,DoubleSide:je,DstColorFactor:Zr,DynamicDrawUsage:Xo,Euler:vn,GLSL3:Ts,Group:Cn,HalfFloatType:ze,InstancedBufferAttribute:ns,InstancedBufferGeometry:fs,LineSegments:is,LinearFilter:Se,LinearMipmapLinearFilter:Nn,LinearSRGBColorSpace:ii,Matrix3:Pt,Matrix4:$t,Mesh:Qe,NearestFilter:ne,NoColorSpace:un,NoToneMapping:$e,OneFactor:qr,OneMinusSrcAlphaFactor:gs,OrthographicCamera:Pi,PerspectiveCamera:Re,PlaneGeometry:ri,Points:ss,Quaternion:Ye,RGBAFormat:Ve,RawShaderMaterial:Li,RedFormat:ys,RepeatWrapping:Ei,Scene:ji,ShaderMaterial:Ke,SphereGeometry:hs,Texture:Me,UnsignedByteType:Pe,Vector2:zt,Vector3:V,Vector4:Kt,WebGLRenderTarget:Ie,WebGLRenderer:Oa,ZeroFactor:Xr};window.SEN_DATA={letters:xh};var vh=document.createElement("style");vh.textContent=gh;document.head.append(vh);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
