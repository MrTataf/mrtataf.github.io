(()=>{var Bf=0,nu=1,kf=2;var Ts=1,zf=2,wr=3,ts=0,Jt=1,Wt=2,Bi=0,Qn=1,Ar=2,iu=3,su=4,Gf=5;var ws=100,Vf=101,Hf=102,Wf=103,qf=104,Xf=200,Yf=201,$f=202,Jf=203,ru=204,au=205,Zf=206,jf=207,Kf=208,Qf=209,ep=210,tp=211,np=212,ip=213,sp=214,cl=0,hl=1,ul=2,ar=3,dl=4,fl=5,pl=6,ml=7,Jl=0,rp=1,ap=2,Mi=0,ou=1,lu=2,cu=3,hu=4,uu=5,du=6,fu=7;var pu=300,ki=301,ns=302,Ga=303,Va=304,or=1e3,ui=1001,gl=1002,St=1003,Zl=1004;var mu=1005;var cn=1006,op=1007;var As=1008;var xn=1009,gu=1010,xu=1011,Er=1012,jl=1013,ei=1014,Cn=1015,_n=1016,Kl=1017,Ql=1018,Es=1020,_u=35902,vu=35899,yu=1021,Mu=1022,ti=1023,fi=1026,Si=1027,ec=1028,tc=1029,is=1030,nc=1031;var ic=1033,Ha=33776,Wa=33777,qa=33778,Xa=33779,sc=35840,rc=35841,ac=35842,oc=35843,lc=36196,cc=37492,hc=37496,uc=37488,dc=37489,Ya=37490,fc=37491,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,vc=37813,yc=37814,Mc=37815,Sc=37816,bc=37817,Tc=37818,wc=37819,Ac=37820,Ec=37821,Cc=36492,Rc=36494,Pc=36495,Ic=36283,Lc=36284,$a=36285,Dc=36286;var sa=2300,xl=2301,al=2302,Hh=2303,Wh=2400,qh=2401,Xh=2402;var lp=3200;var Ja=0,cp=1,zi="",ln="srgb",ra="srgb-linear",aa="linear",lt="srgb";var ol=7680;var hp=519,up=512,dp=513,fp=514,Su=515,pp=516,mp=517,bu=518,Tu=519,wu=35044;var Au="300 es",Bn=2e3,lr=2001;function dg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fg.Float16Array=Float16Array);function pg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=oa("canvas");return i.style.display="block",i}var qd={},cr=null;function la(...i){let e="THREE."+i.shift();cr?cr("log",e,...i):console.log(e,...i)}function xp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=xp(i);let e="THREE."+i.shift();if(cr)cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=xp(i);let e="THREE."+i.shift();if(cr)cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function di(...i){let e=i.join(" ");e in qd||(qd[e]=!0,Fe(...i))}function _p(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vp={[cl]:cl,[ul]:pl,[dl]:dl,[ar]:fl,[hl]:hl,[pl]:ul,[ml]:ml,[fl]:ar},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,_l=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function mg(i,e){return(i%e+e)%e}function ph(i,e,t){return(1-t)*i+t*e}function Nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Lu=class Lu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lu.prototype.isVector2=!0;var le=Lu,mi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||o!==u||c!==d||h!==m){let g=o*u+c*d+h*m+f*_;g<0&&(u=-u,d=-d,m=-m,_=-_,g=-g);let p=1-l;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);p=Math.sin(p*v)/w,l=Math.sin(l*v)/w,o=o*p+u*l,c=c*p+d*l,h=h*p+m*l,f=f*p+_*l}else{o=o*p+u*l,c=c*p+d*l,h=h*p+m*l,f=f*p+_*l;let v=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=v,c*=v,h*=v,f*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=l*m+h*f+o*d-c*u,e[t+1]=o*m+h*u+c*f-l*d,e[t+2]=c*m+h*d+l*u-o*f,e[t+3]=h*m-l*f-o*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=o(n/2),d=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],f=t[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Du=class Du{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),f=2*(r*n-a*t);return this.x=t+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Du.prototype.isVector3=!0;var U=Du,mh=new U,Xd=new mi,Nu=class Nu{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],w=s[4],y=s[7],A=s[2],S=s[5],x=s[8];return r[0]=a*_+l*v+o*A,r[3]=a*g+l*w+o*S,r[6]=a*p+l*y+o*x,r[1]=c*_+h*v+f*A,r[4]=c*g+h*w+f*S,r[7]=c*p+h*y+f*x,r[2]=u*_+d*v+m*A,r[5]=u*g+d*w+m*S,r[8]=u*p+d*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=h*a-l*c,u=l*o-h*r,d=c*r-a*o,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(l*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=d*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nu.prototype.isMatrix3=!0;var Ve=Nu,gh=new Ve,Yd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gg(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var st=gg();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=oa("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xg=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(xh(s[a].image)):r.push(xh(s[a]))}else r=xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var _g=0,_h=new U,hn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=cn,a=As,l=ti,o=xn,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=ss(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=pu;hn.DEFAULT_ANISOTROPY=1;var Uu=class Uu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],f=o[8],u=o[1],d=o[5],m=o[9],_=o[2],g=o[6],p=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(d+1)/2,A=(p+1)/2,S=(h+u)/4,x=(f+_)/4,T=(m+g)/4;return w>y&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uu.prototype.isVector4=!0;var pt=Uu,yl=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $l=class $l{constructor(e,t,n,s,r,a,l,o,c,h,f,u,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,f,u,d,m,_,g)}set(e,t,n,s,r,a,l,o,c,h,f,u,d,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=l*h,_=l*f;t[0]=o*h,t[4]=-o*f,t[8]=c,t[1]=d+m*c,t[5]=u-_*c,t[9]=-l*o,t[2]=_-u*c,t[6]=m+d*c,t[10]=a*o}else if(e.order==="YXZ"){let u=o*h,d=o*f,m=c*h,_=c*f;t[0]=u+_*l,t[4]=m*l-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-l,t[2]=d*l-m,t[6]=_+u*l,t[10]=a*o}else if(e.order==="ZXY"){let u=o*h,d=o*f,m=c*h,_=c*f;t[0]=u-_*l,t[4]=-a*f,t[8]=m+d*l,t[1]=d+m*l,t[5]=a*h,t[9]=_-u*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=l*h,_=l*f;t[0]=o*h,t[4]=m*c-d,t[8]=u*c+_,t[1]=o*f,t[5]=_*c+u,t[9]=d*c-m,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let u=a*o,d=a*c,m=l*o,_=l*c;t[0]=o*h,t[4]=_-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*o,d=a*c,m=l*o,_=l*c;t[0]=o*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=l*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vg,e,yg)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Wi.crossVectors(n,bn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Wi.crossVectors(n,bn)),Wi.normalize(),So.crossVectors(bn,Wi),s[0]=Wi.x,s[4]=So.x,s[8]=bn.x,s[1]=Wi.y,s[5]=So.y,s[9]=bn.y,s[2]=Wi.z,s[6]=So.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],w=n[7],y=n[11],A=n[15],S=s[0],x=s[4],T=s[8],D=s[12],E=s[1],C=s[5],L=s[9],P=s[13],F=s[2],G=s[6],k=s[10],O=s[14],Y=s[3],q=s[7],J=s[11],ae=s[15];return r[0]=a*S+l*E+o*F+c*Y,r[4]=a*x+l*C+o*G+c*q,r[8]=a*T+l*L+o*k+c*J,r[12]=a*D+l*P+o*O+c*ae,r[1]=h*S+f*E+u*F+d*Y,r[5]=h*x+f*C+u*G+d*q,r[9]=h*T+f*L+u*k+d*J,r[13]=h*D+f*P+u*O+d*ae,r[2]=m*S+_*E+g*F+p*Y,r[6]=m*x+_*C+g*G+p*q,r[10]=m*T+_*L+g*k+p*J,r[14]=m*D+_*P+g*O+p*ae,r[3]=v*S+w*E+y*F+A*Y,r[7]=v*x+w*C+y*G+A*q,r[11]=v*T+w*L+y*k+A*J,r[15]=v*D+w*P+y*O+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15],v=o*d-c*u,w=l*d-c*f,y=l*u-o*f,A=a*d-c*h,S=a*u-o*h,x=a*f-l*h;return t*(_*v-g*w+p*y)-n*(m*v-g*A+p*S)+s*(m*w-_*A+p*x)-r*(m*y-_*S+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=t*l-n*a,w=t*o-s*a,y=t*c-r*a,A=n*o-s*l,S=n*c-r*l,x=s*c-r*o,T=h*_-f*m,D=h*g-u*m,E=h*p-d*m,C=f*g-u*_,L=f*p-d*_,P=u*p-d*g,F=v*P-w*L+y*C+A*E-S*D+x*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return e[0]=(l*P-o*L+c*C)*G,e[1]=(s*L-n*P-r*C)*G,e[2]=(_*x-g*S+p*A)*G,e[3]=(u*S-f*x-d*A)*G,e[4]=(o*E-a*P-c*D)*G,e[5]=(t*P-s*E+r*D)*G,e[6]=(g*y-m*x-p*w)*G,e[7]=(h*x-u*y+d*w)*G,e[8]=(a*L-l*E+c*T)*G,e[9]=(n*E-t*L-r*T)*G,e[10]=(m*S-_*y+p*v)*G,e[11]=(f*y-h*S-d*v)*G,e[12]=(l*D-a*C-o*T)*G,e[13]=(t*C-n*D+s*T)*G,e[14]=(_*w-m*A-g*v)*G,e[15]=(h*A-f*w+u*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,f=l+l,u=r*c,d=r*h,m=r*f,_=a*h,g=a*f,p=l*f,v=o*c,w=o*h,y=o*f,A=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*A,s[1]=(d+y)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+w)*x,s[9]=(g-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Gs.set(s[0],s[1],s[2]).length(),l=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/l,f=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Bn,o=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(o)m=r/(a-r),_=a*r/(a-r);else if(l===Bn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===lr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Bn,o=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,_;if(o)m=1/(a-r),_=a/(a-r);else if(l===Bn)m=-2/(a-r),_=-(a+r)/(a-r);else if(l===lr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$l.prototype.isMatrix4=!0;var at=$l,Gs=new U,$n=new at,vg=new U(0,0,0),yg=new U(1,1,1),Wi=new U,So=new U,bn=new U,Jd=new at,Zd=new mi,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,jd=new U,Vs=new mi,Pi=new at,bo=new U,qr=new U,Sg=new U,bg=new mi,Kd=new U(1,0,0),Qd=new U(0,1,0),ef=new U(0,0,1),tf={type:"added"},Tg={type:"removed"},Hs={type:"childadded",child:null},vh={type:"childremoved",child:null},yh=!0,Mh=!0,Et=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new gi,n=new mi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ve}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=yh,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return jd.copy(e).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(qr,bo,this.up):Pi.lookAt(bo,qr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tg),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,Sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=e}};Et.DEFAULT_UP=new U(0,1,0);var At=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=mg(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sh(a,r,e+1/3),this.g=Sh(a,r,e),this.b=Sh(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return st.workingToColorSpace(en.copy(this),e),Math.round(Qe(en.r*255,0,255))*65536+Math.round(Qe(en.g*255,0,255))*256+Math.round(Qe(en.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=ln){st.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(fs),Jn.s===0&&(Jn.h=fs.h),fs.s===0&&(fs.h=Jn.h);let n=ph(Jn.h,fs.h,t),s=ph(Jn.s,fs.s,t),r=ph(Jn.l,fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Xe;Xe.NAMES=Sp;var $i=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new U,Ii=new U,bh=new U,Li=new U,Ws=new U,qs=new U,nf=new U,Th=new U,wh=new U,Ah=new U,Eh=new pt,Ch=new pt,Rh=new pt,_s=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Ii.subVectors(n,t),bh.subVectors(e,t);let a=Zn.dot(Zn),l=Zn.dot(Ii),o=Zn.dot(bh),c=Ii.dot(Ii),h=Ii.dot(bh),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*o-l*h)*u,m=(a*h-l*o)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,Li)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Li.x),o.addScaledVector(a,Li.y),o.addScaledVector(l,Li.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Eh.setScalar(0),Ch.setScalar(0),Rh.setScalar(0),Eh.fromBufferAttribute(e,t),Ch.fromBufferAttribute(e,n),Rh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Eh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Rh,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Ii.subVectors(e,t),Zn.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Zn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ws.subVectors(s,n),qs.subVectors(r,n),Th.subVectors(e,n);let o=Ws.dot(Th),c=qs.dot(Th);if(o<=0&&c<=0)return t.copy(n);wh.subVectors(e,s);let h=Ws.dot(wh),f=qs.dot(wh);if(h>=0&&f<=h)return t.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(Ws,a);Ah.subVectors(e,r);let d=Ws.dot(Ah),m=qs.dot(Ah);if(m>=0&&d<=m)return t.copy(r);let _=d*c-o*m;if(_<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(qs,l);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return nf.subVectors(r,s),l=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(nf,l);let p=1/(g+_+u);return a=_*p,l=u*p,t.copy(n).addScaledVector(Ws,a).addScaledVector(qs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xr),wo.subVectors(this.max,Xr),Xs.subVectors(e.a,Xr),Ys.subVectors(e.b,Xr),$s.subVectors(e.c,Xr),!Ph(Ag,Xs,Ys,$s,wo)))return!1;qi.subVectors(Ys,Xs),Xi.subVectors($s,Ys),ps.subVectors(Xs,$s);let t=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-ps.z,ps.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,ps.z,0,-ps.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-ps.y,ps.x,0];return Ph(t,Xs,Ys,$s,wo)?(Ao.crossVectors(qi,Xi),t=[Ao.x,Ao.y,Ao.z],Ph(t,Xs,Ys,$s,wo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new U,new U,new U,new U,new U,new U,new U,new U],jn=new U,To=new xi,Xs=new U,Ys=new U,$s=new U,qi=new U,Xi=new U,ps=new U,Xr=new U,wo=new U,Ao=new U,ms=new U,Ag=[1,0,0,0,1,0,0,0,1];function Ph(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let l=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),o=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Lt=new U,Eo=new le,Eg=0,Dt=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mp(e,this.array)}};var ha=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cg=new xi,Yr=new U,Ih=new U,_i=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Ih)),this.expandByPoint(Yr.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rg=0,Fn=new at,Lh=new Et,Js=new U,Tn=new xi,$r=new xi,ci=new U,Co=new U,Ro=new U,dt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dg(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,Tn.min),Ro.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];$r.setFromBufferAttribute(l),this.morphTargetsRelative?(Co.addVectors(Tn.min,$r.min),Ro.addVectors(Tn.max,$r.max),Tn.expandByPoint(Co),Tn.expandByPoint(Ro)):(Tn.expandByPoint($r.min),Tn.expandByPoint($r.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ci.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ci));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ci.fromBufferAttribute(l,c),o&&(Js.fromBufferAttribute(e,c),ci.add(Js)),s=Math.max(s,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new U,o[D]=new U;let h=new U,f=new U,u=new U,d=new le,m=new le,_=new le,g=new U,p=new U;function v(D,E,C){c[D]=c[E]=c[C]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(L),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(L),l[D].add(g),l[E].add(g),l[C].add(g),o[D].add(p),o[E].add(p),o[C].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,E=w.length;D<E;++D){let C=w[D],L=C.start,P=C.count;for(let F=L,G=Math.min(e.count,L+P);F<G;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new U,A=new U,S=new U,x=new U;function T(D){S.fromBufferAttribute(s,D),x.copy(S);let E=l[D];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,E);let L=A.dot(o[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,E=n.count;D<E;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,l=new U,o=new U,c=new U,h=new U,f=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,m),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ci.fromBufferAttribute(e,t),ci.normalize(),e.setXYZ(t,ci.x,ci.y,ci.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),d=0,m=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?d=o[_]*l.data.stride+l.offset:d=o[_]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Dt(u,h,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);o.push(d)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var on=new U,da=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mp(e,this.data.array)}},Dh=new U,Pg=new U,Ig=new Ve,wn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dh.subVectors(n,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ig.getNormalMatrix(e),s=this.coplanarPoint(Dh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lg=0,kn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Qn,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vs=class extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Jr=new U,js=new U,Ks=new U,Qs=new le,Zr=new le,bp=new at,Po=new U,jr=new U,Io=new U,rf=new le,Nh=new le,af=new le,fr=class extends Et{constructor(e=new vs){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sl(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new da(n,3,0,!1)),Zs.setAttribute("uv",new da(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Lo(Po.set(-.5,-.5,0),Ks,a,js,s,r),Lo(jr.set(.5,-.5,0),Ks,a,js,s,r),Lo(Io.set(.5,.5,0),Ks,a,js,s,r),rf.set(0,0),Nh.set(1,0),af.set(1,1);let l=e.ray.intersectTriangle(Po,jr,Io,!1,Jr);if(l===null&&(Lo(jr.set(-.5,.5,0),Ks,a,js,s,r),Nh.set(0,1),l=e.ray.intersectTriangle(Po,Io,jr,!1,Jr),l===null))return;let o=e.ray.origin.distanceTo(Jr);o<e.near||o>e.far||t.push({distance:o,point:Jr.clone(),uv:_s.getInterpolation(Jr,Po,jr,Io,rf,Nh,af,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Lo(i,e,t,n,s,r){Qs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*Qs.x-s*Qs.y,Zr.y=s*Qs.x+r*Qs.y):Zr.copy(Qs),i.copy(e),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(bp)}var Ni=new U,Uh=new U,Do=new U,No=new U,ys=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uh.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),No.copy(this.origin).sub(Uh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Do),l=No.dot(this.direction),o=-No.dot(Do),c=No.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*o-l,u=a*l-o,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u<=-m?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uh).addScaledVector(Do,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-u.z)*f,o=(e.max.z-u.z)*f):(l=(e.max.z-u.z)*f,o=(e.min.z-u.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,_=t.y-a.y,g=t.z-a.z,p=n.x-a.x,v=n.y-a.y,w=n.z-a.z,y=Math.abs(o),A=Math.abs(c),S=Math.abs(h),x,T,D,E,C,L,P,F,G,k,O,Y;if(y>=A&&y>=S?(D=o,L=f,G=m,Y=p,o>=0?(x=c,T=h,E=u,C=d,P=_,F=g,k=v,O=w):(x=h,T=c,E=d,C=u,P=g,F=_,k=w,O=v)):A>=S?(D=c,L=u,G=_,Y=v,c>=0?(x=h,T=o,E=d,C=f,P=g,F=m,k=w,O=p):(x=o,T=h,E=f,C=d,P=m,F=g,k=p,O=w)):(D=h,L=d,G=g,Y=w,h>=0?(x=o,T=c,E=f,C=u,P=m,F=_,k=p,O=v):(x=c,T=o,E=u,C=f,P=_,F=m,k=v,O=p)),D===0)return null;let q=x/D,J=T/D,ae=1/D,fe=E-q*L,Ke=C-J*L,Q=P-q*G,Te=F-J*G,Re=k-q*Y,Ue=O-J*Y,we=Re*Te-Ue*Q,Ye=fe*Ue-Ke*Re,Pt=Q*Ke-Te*fe;if(s){if(we<0||Ye<0||Pt<0)return null}else if((we<0||Ye<0||Pt<0)&&(we>0||Ye>0||Pt>0))return null;let Be=we+Ye+Pt;if(Be===0)return null;let ct=ae*(we*L+Ye*G+Pt*Y);return(Be>0?ct<0:ct>0)?null:this.at(ct/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},of=new at,gs=new ys,Uo=new _i,lf=new U,Oo=new U,Fo=new U,Bo=new U,cf=new U,hf=new U,uf=new U,ko=new le,zo=new le,Go=new le,Oh=new pt,Vo=new pt,df=new U,Ho=new U,ve=class extends Et{constructor(e=new dt,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Vo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(Oh.fromBufferAttribute(a[c],t),l?Vo.addScaledVector(Oh,f):Vo.addScaledVector(Oh.sub(n),f))}n.add(Vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Uo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Uo,lf)===null||gs.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(of.copy(r).invert(),gs.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=w;y<A;y+=3){let S=l.getX(y),x=l.getX(y+1),T=l.getX(y+2);s=Wo(this,p,e,n,c,h,f,S,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=l.getX(g),w=l.getX(g+1),y=l.getX(g+2);s=Wo(this,a,e,n,c,h,f,v,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=w;y<A;y+=3){let S=y,x=y+1,T=y+2;s=Wo(this,p,e,n,c,h,f,S,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=g,w=g+1,y=g+2;s=Wo(this,a,e,n,c,h,f,v,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Dg(i,e,t,n,s,r,a,l){let o;if(e.side===Jt?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===ts,l),o===null)return null;Ho.copy(l),Ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:i}}function Wo(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Oo),i.getVertexAttribute("position",o,Fo),i.getVertexAttribute("position",c,Bo);let h=Dg(i,e,t,n,Oo,Fo,Bo,df);if(h){let f=new U;_s.getBarycoord(df,Oo,Fo,Bo,f),s&&(i.getVertexAttribute("uv",l,ko),i.getVertexAttribute("uv",o,zo),i.getVertexAttribute("uv",c,Go),h.uv=new le().addScaledVector(ko,f.x).addScaledVector(zo,f.y).addScaledVector(Go,f.z)),r&&(i.getVertexAttribute("uv1",l,ko),i.getVertexAttribute("uv1",o,zo),i.getVertexAttribute("uv1",c,Go),h.uv1=new le().addScaledVector(ko,f.x).addScaledVector(zo,f.y).addScaledVector(Go,f.z)),a&&(i.getVertexAttribute("normal",l,cf),i.getVertexAttribute("normal",o,hf),i.getVertexAttribute("normal",c,uf),h.normal=new U().addScaledVector(cf,f.x).addScaledVector(hf,f.y).addScaledVector(uf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new U,materialIndex:0};_s.getNormal(Oo,Fo,Bo,u.normal),h.face=u,h.barycoord=f}return h}var fa=class extends hn{constructor(e=null,t=1,n=1,s,r,a,l,o,c=St,h=St,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pa=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new at,ff=new at,qo=[],pf=new xi,Ng=new at,Kr=new ve,Qr=new _i,Ji=class extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),pf.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Qr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),ff.multiplyMatrices(n,er),Kr.matrixWorld=ff,Kr.raycast(e,qo);for(let a=0,l=qo.length;a<l;a++){let o=qo[a];o.instanceId=r,o.object=this,t.push(o)}qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,ec,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xs=new _i,Ug=new le(.5,.5),Xo=new U,Zi=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],w=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,p-m,A-v).normalize(),s[1].setComponents(c+a,d+h,p+m,A+v).normalize(),s[2].setComponents(c+l,d+f,p+_,A+w).normalize(),s[3].setComponents(c-l,d-f,p-_,A-w).normalize(),n)s[4].setComponents(o,u,g,y).normalize(),s[5].setComponents(c-o,d-u,p-g,A-y).normalize();else if(s[4].setComponents(c-o,d-u,p-g,A-y).normalize(),t===Bn)s[5].setComponents(c+o,d+u,p+g,A+y).normalize();else if(t===lr)s[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=Ug.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new at,bl=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pr=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tl=new U,wl=new U,gf=new at,ea=new ys,Yo=new _i,Fh=new U,xf=new U,Al=class extends Et{constructor(e=new dt,t=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Tl.fromBufferAttribute(t,s-1),wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(wl);e.setAttribute("lineDistance",new qe(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;gf.copy(s).invert(),ea.copy(e.ray).applyMatrix4(gf);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=c){let p=h.getX(_),v=h.getX(_+1),w=$o(this,e,ea,o,p,v,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(d),p=$o(this,e,ea,o,_,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=c){let p=$o(this,e,ea,o,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=$o(this,e,ea,o,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function $o(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(Tl.fromBufferAttribute(l,s),wl.fromBufferAttribute(l,r),t.distanceSqToSegment(Tl,wl,Fh,xf)>n)return;Fh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fh);if(!(c<e.near||c>e.far))return{distance:c,point:xf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _f=new U,vf=new U,ma=class extends Al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_f.fromBufferAttribute(t,s),vf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_f.distanceTo(vf);e.setAttribute("lineDistance",new qe(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var El=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yf=new at,Yh=new ys,Jo=new _i,Zo=new U,mr=class extends Et{constructor(e=new dt,t=new El){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;yf.copy(s).invert(),Yh.copy(e.ray).applyMatrix4(yf);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,_=d;m<_;m++){let g=c.getX(m);Zo.fromBufferAttribute(f,g),Mf(Zo,g,o,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,_=d;m<_;m++)Zo.fromBufferAttribute(f,m),Mf(Zo,m,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Mf(i,e,t,n,s,r,a){let l=Yh.distanceSqToPoint(i);if(l<t){let o=new U;Yh.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ga=class extends hn{constructor(e=[],t=ki,n,s,r,a,l,o,c,h){super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xa=class extends hn{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends hn{constructor(e,t,n=ei,s,r,a,l=St,o=St,c,h=fi,f=1){if(h!==fi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends Oi{constructor(e,t=ei,n=ki,s,r,a=St,l=St,o,c=fi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ht=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function m(_,g,p,v,w,y,A,S,x,T,D){let E=y/x,C=A/T,L=y/2,P=A/2,F=S/2,G=x+1,k=T+1,O=0,Y=0,q=new U;for(let J=0;J<k;J++){let ae=J*C-P;for(let fe=0;fe<G;fe++){let Ke=fe*E-L;q[_]=Ke*v,q[g]=ae*w,q[p]=F,c.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[p]=S>0?1:-1,h.push(q.x,q.y,q.z),f.push(fe/x),f.push(1-J/T),O+=1}}for(let J=0;J<T;J++)for(let ae=0;ae<x;ae++){let fe=u+ae+G*J,Ke=u+ae+G*(J+1),Q=u+(ae+1)+G*(J+1),Te=u+(ae+1)+G*J;o.push(fe,Ke,Te),o.push(Ke,Q,Te),Y+=6}l.addGroup(d,Y,D),d+=Y,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ya=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=n*2+r,_=s+1,g=new U,p=new U;for(let v=0;v<=m;v++){let w=0,y=0,A=0,S=0;if(v<=n){let D=v/n,E=D*Math.PI/2;y=-h-e*Math.cos(E),A=e*Math.sin(E),S=-e*Math.cos(E),w=D*f}else if(v<=n+r){let D=(v-n)/r;y=-h+D*t,A=e,S=0,w=f+D*u}else{let D=(v-n-r)/n,E=D*Math.PI/2;y=h+e*Math.sin(E),A=e*Math.cos(E),S=e*Math.sin(E),w=f+u+D*f}let x=Math.max(0,Math.min(1,w/d)),T=0;v===0?T=-.5/s:v===m&&(T=.5/s);for(let D=0;D<=s;D++){let E=D/s,C=E*Math.PI*2,L=Math.sin(C),P=Math.cos(C);p.x=-A*P,p.y=y,p.z=A*L,l.push(p.x,p.y,p.z),g.set(-A*P,S,A*L),g.normalize(),o.push(g.x,g.y,g.z),c.push(E+T,x)}if(v>0){let D=(v-1)*_;for(let E=0;E<s;E++){let C=D+E,L=D+E+1,P=v*_+E,F=v*_+E+1;a.push(C,L,P),a.push(L,F,P)}}}this.setIndex(a),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ma=class i extends dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new U,h=new le;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,o.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kn=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,_=[],g=n/2,p=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function v(){let y=new U,A=new U,S=0,x=(t-e)/n;for(let T=0;T<=r;T++){let D=[],E=T/r,C=E*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,F=P*o+l,G=Math.sin(F),k=Math.cos(F);A.x=C*G,A.y=-E*n+g,A.z=C*k,f.push(A.x,A.y,A.z),y.set(G,x,k).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-E),D.push(m++)}_.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let E=_[D][T],C=_[D+1][T],L=_[D+1][T+1],P=_[D][T+1];(e>0||D!==0)&&(h.push(E,C,P),S+=3),(t>0||D!==r-1)&&(h.push(C,L,P),S+=3)}c.addGroup(p,S,0),p+=S}function w(y){let A=m,S=new le,x=new U,T=0,D=y===!0?e:t,E=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*E,0),u.push(0,E,0),d.push(.5,.5),m++;let C=m;for(let L=0;L<=s;L++){let F=L/s*o+l,G=Math.cos(F),k=Math.sin(F);x.x=D*k,x.y=g*E,x.z=D*G,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=G*.5+.5,S.y=k*.5*E+.5,d.push(S.x,S.y),m++}for(let L=0;L<s;L++){let P=A+L,F=C+L;y===!0?h.push(F,F+1,P):h.push(F+1,F,P),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gr=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let w=new U,y=new U,A=new U;for(let S=0;S<t.length;S+=3)d(t[S+0],w),d(t[S+1],y),d(t[S+2],A),o(w,y,A,v)}function o(v,w,y,A){let S=A+1,x=[];for(let T=0;T<=S;T++){x[T]=[];let D=v.clone().lerp(y,T/S),E=w.clone().lerp(y,T/S),C=S-T;for(let L=0;L<=C;L++)L===0&&T===S?x[T][L]=D:x[T][L]=D.clone().lerp(E,L/C)}for(let T=0;T<S;T++)for(let D=0;D<2*(S-T)-1;D++){let E=Math.floor(D/2);D%2===0?(u(x[T][E+1]),u(x[T+1][E]),u(x[T][E])):(u(x[T][E+1]),u(x[T+1][E+1]),u(x[T+1][E]))}}function c(v){let w=new U;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let v=new U;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let y=g(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(y,1-A)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let w=a[v+0],y=a[v+2],A=a[v+4],S=Math.max(w,y,A),x=Math.min(w,y,A);S>.9&&x<.1&&(w<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,w){let y=v*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function m(){let v=new U,w=new U,y=new U,A=new U,S=new le,x=new le,T=new le;for(let D=0,E=0;D<r.length;D+=9,E+=6){v.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),S.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),T.set(a[E+4],a[E+5]),A.copy(v).add(w).add(y).divideScalar(3);let C=g(A);_(S,E+0,v,C),_(x,E+2,w,C),_(T,E+4,y,C)}}function _(v,w,y,A){A<0&&v.x===1&&(a[w]=v.x-1),y.x===0&&y.z===0&&(a[w]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jo=new U,Ko=new U,Bh=new U,Qo=new _s,Sa=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ll*t),a=e.getIndex(),l=e.getAttribute("position"),o=a?a.count:l.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let m=0;m<o;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:g,c:p}=Qo;if(_.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),p.fromBufferAttribute(l,c[2]),Qo.getNormal(Bh),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let w=(v+1)%3,y=f[v],A=f[w],S=Qo[h[v]],x=Qo[h[w]],T=`${y}_${A}`,D=`${A}_${y}`,E=u.get(D);E?(Bh.dot(E.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(x.x,x.y,x.z)),u.set(D,null)):u.has(T)||u.set(T,{index0:c[v],index1:c[w],normal:Bh.clone()})}}for(let m of u.values())if(m){let{index0:_,index1:g}=m;jo.fromBufferAttribute(l,_),Ko.fromBufferAttribute(l,g),d.push(jo.x,jo.y,jo.z),d.push(Ko.x,Ko.y,Ko.z)}this.setAttribute("position",new qe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new le:new U);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],l=new U,o=new at;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,d=c-this.aY;o=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends xr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,d*=h,s(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Sf=new U,bf=new U,kh=new Eu,zh=new Eu,Gh=new Eu,Rl=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(bf.subVectors(s[0],s[1]).add(s[0]),c=bf);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Sf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),kh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,g),zh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,g),Gh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),zh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Gh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(kh.calc(o),zh.calc(o),Gh.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function Og(i,e){let t=1-i;return t*t*e}function Fg(i,e){return 2*(1-i)*i*e}function Bg(i,e){return i*i*e}function na(i,e,t,n){return Og(i,e)+Fg(i,t)+Bg(i,n)}function kg(i,e){let t=1-i;return t*t*t*e}function zg(i,e){let t=1-i;return 3*t*t*i*e}function Gg(i,e){return 3*(1-i)*i*i*e}function Vg(i,e){return i*i*i*e}function ia(i,e,t,n,s){return kg(i,e)+zg(i,t)+Gg(i,n)+Vg(i,s)}var ba=class extends An{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ia(e,s.x,r.x,a.x,l.x),ia(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends An{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ia(e,s.x,r.x,a.x,l.x),ia(e,s.y,r.y,a.y,l.y),ia(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends An{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends An{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends An{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends An{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y),na(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Tf(l,o.x,c.x,h.x,f.x),Tf(l,o.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},wf=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Rl,CubicBezierCurve:ba,CubicBezierCurve3:Pl,EllipseCurve:xr,LineCurve:Ta,LineCurve3:Il,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Ll,SplineCurve:Aa}),Dl=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ms=class extends Dl{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ta(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wa(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new ba(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new xr(e,t,n,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_r=class extends Ms{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ms().fromJSON(s))}return this}};function Hg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Tp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=$g(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let h=l,f=o;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<l&&(l=d),m<o&&(o=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-l,f-o),c=c!==0?32767/c:0}return Ea(r,a,t,l,o,c,0),a}function Tp(i,e,t,n,s){let r;if(s===r0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Af(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Af(a/n|0,i[a],i[a+1],r);return r&&vr(r,r.next)&&(Ra(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ea(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Qg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?qg(i,n,s,r):Wg(i)){e.push(o.i,i.i,c.i),Ra(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=Xg(Ss(i),e),Ea(i,e,t,n,s,r,2)):a===2&&Yg(i,e,t,n,s,r):Ea(Ss(i),e,t,n,s,r,1);break}}}function Wg(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(l,o,c),u=Math.max(s,r,a),d=Math.max(l,o,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&ta(s,l,r,o,a,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Mt(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(l,o,c),m=Math.min(h,f,u),_=Math.max(l,o,c),g=Math.max(h,f,u),p=$h(d,m,e,t,n),v=$h(_,g,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=p&&y&&y.z<=v;){if(w.x>=d&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&ta(l,h,o,f,c,u,w.x,w.y)&&Mt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ta(l,h,o,f,c,u,y.x,y.y)&&Mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&ta(l,h,o,f,c,u,w.x,w.y)&&Mt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ta(l,h,o,f,c,u,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vr(n,s)&&Ap(n,t,t.next,s)&&Ca(n,s)&&Ca(s,n)&&(e.push(n.i,t.i,s.i),Ra(t),Ra(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function Yg(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&n0(a,l)){let o=Ep(a,l);a=Ss(a,a.next),o=Ss(o,o.next),Ea(a,e,t,n,s,r,0),Ea(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function $g(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=Tp(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(t0(c))}s.sort(Jg);for(let r=0;r<s.length;r++)t=Zg(s[r],t);return t}function Jg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zg(i,e){let t=jg(i,e);if(!t)return e;let n=Ep(t,i);return Ss(n,n.next),Ss(t,t.next)}function jg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(vr(i,t))return t;do{if(vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&wp(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Ca(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Kg(a,t)))&&(a=t,h=f)}t=t.next}while(t!==l);return a}function Kg(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function Qg(i,e,t,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,e0(s)}function e0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function t0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wp(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function ta(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&wp(i,e,t,n,s,r,a,l)}function n0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!i0(i,e)&&(Ca(i,e)&&Ca(e,i)&&s0(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||vr(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vr(i,e){return i.x===e.x&&i.y===e.y}function Ap(i,e,t,n){let s=tl(Mt(i,e,t)),r=tl(Mt(i,e,n)),a=tl(Mt(t,n,i)),l=tl(Mt(t,n,e));return!!(s!==r&&a!==l||s===0&&el(i,t,e)||r===0&&el(i,n,e)||a===0&&el(t,i,n)||l===0&&el(t,e,n))}function el(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tl(i){return i>0?1:i<0?-1:0}function i0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ap(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ca(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function s0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ep(i,e){let t=Jh(i.i,i.x,i.y),n=Jh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Af(i,e,t,n){let s=Jh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zh=class{static triangulate(e,t,n=2){return Hg(e,t,n)}},rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ef(e),Cf(n,e);let a=e.length;t.forEach(Ef);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,Cf(n,t[o]);let l=Zh.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Ef(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Pa=class i extends gr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yr=class i extends dt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,f=new U,u=new le,d=new U,m=new U,_=new U,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),o.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=t;v++){let w=n+v*h*s,y=Math.sin(w),A=Math.cos(w);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*A,a.push(f.x,f.y,f.z),u.x=v/t,u.y=S/(e.length-1),l.push(u.x,u.y);let x=o[3*S+0]*y,T=o[3*S+1],D=o[3*S+0]*A;c.push(x,T,D)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let y=w+v*e.length,A=y,S=y+e.length,x=y+e.length+1,T=y+1;r.push(A,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(l,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ia=class i extends gr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fi=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,f=e/l,u=t/o,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let w=0;w<c;w++){let y=w*f-r;m.push(y,-v,0),_.push(0,0,1),g.push(w/l),g.push(1-p/o)}}for(let p=0;p<o;p++)for(let v=0;v<l;v++){let w=v+c*p,y=v+c*(p+1),A=v+1+c*(p+1),S=v+1+c*p;d.push(w,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mr=class i extends dt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],c=[],h=[],f=e,u=(t-e)/s,d=new U,m=new le;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),o.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let v=p+g,w=v,y=v+n+1,A=v+n+2,S=v+1;l.push(w,y,S),l.push(y,A,S)}}this.setIndex(l),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},La=class i extends dt{constructor(e=new _r([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(l,o,h),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;rr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];rr.isClockWise(v)===!0&&(m[g]=v.reverse())}let _=rr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,p=_.length;g<p;g++){let v=_[g],w=v[0]+f,y=v[1]+f,A=v[2]+f;n.push(w,y,A),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return a0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function a0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Sr=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new U,u=new U,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],w=p/n,y=a+w*l,A=e*Math.cos(y),S=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===n&&o===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let D=T/t,E=s+D*r;f.x=-S*Math.cos(E),f.y=A,f.z=S*Math.sin(E),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(D+x,1-w),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let w=h[p][v+1],y=h[p][v],A=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&d.push(w,y,S),(p!==n-1||o<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Da=class i extends gr{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vi=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],f=[],u=new U,d=new U,m=new U;for(let _=0;_<=n;_++){let g=a+_/n*l;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,y=(s+1)*_+g;o.push(p,v,y),o.push(v,w,y)}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rf(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Cp={clone:Cs,merge:sn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nl=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yi=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Na=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ul=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case qh:r=e,l=2*t-n;break;case Xh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case qh:a=e,o=2*n-t;break;case Xh:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,w=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let A=0;A!==l;++A)r[A]=p*a[h+A]+v*a[c+A]+w*a[o+A]+y*a[f+A];return r}},Bl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},kl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==l;++g)r[g]=a[c+g]*_+a[o+g]*m;return r}let u=l*2,d=e-1;for(let m=0;m!==l;++m){let _=a[c+m],g=a[o+m],p=d*u+m*2,v=f[p],w=f[p+1],y=e*u+m*2,A=h[y],S=h[y+1],x=u0(n,t,v,A,s);r[m]=Rp(x,_,w,S,g)}return r}};function Rp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function h0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function u0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Rp(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=h0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),nl(e.settings)&&(n.settings={inTangents:tr(e.settings.inTangents,Array),outTangents:tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case xl:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break;case Hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;nl(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;nl(this.settings)&&(If(this.settings.inTangents,e),If(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Oe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Oe("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&pg(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let _=t[f+m];if(_!==t[u+m]||_!==t[d+m]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function If(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=xl;var Ki=class extends En{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=sa;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="color";var Vl=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="number";var Hl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)mi.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ua=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends En{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=sa;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="vector";var ql=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new ql,Xl=class{constructor(e){this.manager=e!==void 0?e:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Oa=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vh=new at,Lf=new U,Df=new U,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new U,sl=new mi,hi=new U,Ba=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(il,sl,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new U,Nf=new le,Uf=new le,tn=class extends Ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Uf),t.subVectors(Uf,Nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jh=class extends Fa{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},es=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends Ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kh=class extends Fa{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var nr=-90,ir=1,Tr=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new tn(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new tn(nr,ir,e,t);a.layers=this.layers,this.add(a);let l=new tn(nr,ir,e,t);l.layers=this.layers,this.add(l);let o=new tn(nr,ir,e,t);o.layers=this.layers,this.add(o);let c=new tn(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Yl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",d0=new RegExp("["+Ru+"]","g"),Pu="[^"+Ru+"]",f0="[^"+Ru.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Pu),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),_0=new RegExp("^"+p0+m0+g0+x0+"$"),v0=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"],Qh=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=_0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(n)||rl.includes(t.objectIndex)||rl.includes(s)||rl.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Qh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var Of=new at,za=class{constructor(e,t,n=0,s=1/0){this.ray=new ys(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(e,t=!0,n=[]){return eu(e,this,n,t),n.sort(Ff),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)eu(e[s],this,n,t);return n.sort(Ff),n}};function Ff(i,e){return i.distance-e.distance}function eu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)eu(r[a],e,t,!0)}}var Ou=class Ou{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ou.prototype.isMatrix2=!0;var tu=Ou;function Iu(i,e,t,n){let s=y0(n);switch(t){case yu:return i*e;case ec:return i*e/s.components*s.byteLength;case tc:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case nc:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case ic:return i*e*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case sc:case ac:return Math.max(i,8)*Math.max(e,8)/2;case lc:case cc:case uc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hc:case Ya:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ic:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case xn:case gu:return{byteLength:1,components:1};case Er:case xu:case _n:return{byteLength:2,components:1};case Kl:case Ql:return{byteLength:2,components:4};case ei:case jl:case Cn:return{byteLength:4,components:1};case _u:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function S0(i){let e=new WeakMap;function t(o,c){let h=o.array,f=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let _=u[d],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ANISOTROPY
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,yx=`uniform sampler2D dfgLUT;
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
}`,Mx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform float backgroundBlurriness;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,P_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,F_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,k_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,H_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,X_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,$_=`#define TOON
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
}`,J_=`#define TOON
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
}`,Z_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:b0,alphahash_pars_fragment:T0,alphamap_fragment:w0,alphamap_pars_fragment:A0,alphatest_fragment:E0,alphatest_pars_fragment:C0,aomap_fragment:R0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:O0,bumpmap_pars_fragment:F0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:G0,color_fragment:V0,color_pars_fragment:H0,color_pars_vertex:W0,color_vertex:q0,common:X0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:$0,displacementmap_vertex:J0,emissivemap_fragment:Z0,emissivemap_pars_fragment:j0,colorspace_fragment:K0,colorspace_pars_fragment:Q0,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ax,fog_fragment:ox,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:_x,lights_physical_fragment:vx,lights_physical_pars_fragment:yx,lights_fragment_begin:Mx,lights_fragment_maps:Sx,lights_fragment_end:bx,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Cx,map_fragment:Rx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Ux,morphcolor_vertex:Ox,morphnormal_vertex:Fx,morphtarget_pars_vertex:Bx,morphtarget_vertex:kx,normal_fragment_begin:zx,normal_fragment_maps:Gx,normal_pars_fragment:Vx,normal_pars_vertex:Hx,normal_vertex:Wx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Jx,opaque_fragment:Zx,packing:jx,premultiplied_alpha_fragment:Kx,project_vertex:Qx,dithering_fragment:e_,dithering_pars_fragment:t_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:a_,shadowmask_pars_fragment:o_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:h_,skinnormal_vertex:u_,specularmap_fragment:d_,specularmap_pars_fragment:f_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:x_,uv_pars_fragment:__,uv_pars_vertex:v_,uv_vertex:y_,worldpos_vertex:M_,background_vert:S_,background_frag:b_,backgroundCube_vert:T_,backgroundCube_frag:w_,cube_vert:A_,cube_frag:E_,depth_vert:C_,depth_frag:R_,distance_vert:P_,distance_frag:I_,equirect_vert:L_,equirect_frag:D_,linedashed_vert:N_,linedashed_frag:U_,meshbasic_vert:O_,meshbasic_frag:F_,meshlambert_vert:B_,meshlambert_frag:k_,meshmatcap_vert:z_,meshmatcap_frag:G_,meshnormal_vert:V_,meshnormal_frag:H_,meshphong_vert:W_,meshphong_frag:q_,meshphysical_vert:X_,meshphysical_frag:Y_,meshtoon_vert:$_,meshtoon_frag:J_,points_vert:Z_,points_frag:j_,shadow_vert:K_,shadow_frag:Q_,sprite_vert:ev,sprite_frag:tv},Ka=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Bi});r.uniforms.tEquirect.value=t;let a=new ve(s,r),l=t.minFilter;return t.minFilter===As&&(t.minFilter=cn),new Tr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new ve(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ki||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(i,e,t){return new Ka(i,{minFilter:As,generateMipmaps:e,type:_n,colorSpace:ra,depthBuffer:t})}function Pr(i,e,t){return new un({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Jt,blending:Bi,depthTest:!1,depthWrite:!1})}function Ip(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lp(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nv=256,Dp=256,iv=512,ku=class{constructor(e){this._cubeMapGenerator=new Bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nc(6/r),16),nv),l=Math.min(2*a,Dp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kc(a,!1,!1),n.texture.minFilter=cn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ki||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nc(s),Dp),iv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sv(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ti={basic:{uniforms:sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:sn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:sn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:sn([be.points,be.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:sn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:sn([be.common,be.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:sn([be.sprite,be.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:sn([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:sn([be.lights,be.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ti.physical={uniforms:sn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Oc={r:0,b:0,g:0},rv=new at,Qp=new Ve;Qp.set(-1,0,0,0,1,0,0,0,1);function av(i,e,t,n,s,r){let a=new Xe(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,d=new WeakMap,m=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ki||x===ns||x===Ga||x===Va)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=e.get(S)}return S}function g(A){let S=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let T=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new ku(i)),x.renderTarget=m.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(A){let S=!1,x=_(A);x===null?w(a,l):x&&x.isColor&&(w(x,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new ve(new Ht(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Cs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qp),c.material.toneMapped=st.getTransfer(x.colorSpace)!==lt,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new ve(new Fi(2,2),new un({name:"BackgroundMaterial",uniforms:Cs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=st.getTransfer(x.colorSpace)!==lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function w(A,S){A.getRGB(Oc,Cu(i)),t.buffers.color.setClear(Oc.r,Oc.g,Oc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,w(a,l)},render:p,addToRenderList:v,dispose:y}}function ov(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(C,L,P,F,G){let k=!1,O=f(C,F,P,L);r!==O&&(r=O,c(r.object)),k=d(C,F,P,G),k&&m(C,F,P,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(C,L,P,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function o(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,P,F){let G=F.wireframe===!0,k=n[L.id];k===void 0&&(k={},n[L.id]=k);let O=C.isInstancedMesh===!0?C.id:0,Y=k[O];Y===void 0&&(Y={},k[O]=Y);let q=Y[P.id];q===void 0&&(q={},Y[P.id]=q);let J=q[G];return J===void 0&&(J=u(o()),q[G]=J),J}function u(C){let L=[],P=[],F=[];for(let G=0;G<t;G++)L[G]=0,P[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:F,object:C,attributes:{},index:null}}function d(C,L,P,F){let G=r.attributes,k=L.attributes,O=0,Y=P.getAttributes();for(let q in Y)if(Y[q].location>=0){let ae=G[q],fe=k[q];if(fe===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),ae===void 0||ae.attribute!==fe||fe&&ae.data!==fe.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function m(C,L,P,F){let G={},k=L.attributes,O=0,Y=P.getAttributes();for(let q in Y)if(Y[q].location>=0){let ae=k[q];ae===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor));let fe={};fe.attribute=ae,ae&&ae.data&&(fe.data=ae.data),G[q]=fe,O++}r.attributes=G,r.attributesNum=O,r.index=F}function _(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function g(C){p(C,0)}function p(C,L){let P=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;P[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),G[C]!==L&&(i.vertexAttribDivisor(C,L),G[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,F=L.length;P<F;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function w(C,L,P,F,G,k,O){O===!0?i.vertexAttribIPointer(C,L,P,G,k):i.vertexAttribPointer(C,L,P,F,G,k)}function y(C,L,P,F){_();let G=F.attributes,k=P.getAttributes(),O=L.defaultAttributeValues;for(let Y in k){let q=k[Y];if(q.location>=0){let J=G[Y];if(J===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let ae=J.normalized,fe=J.itemSize,Ke=e.get(J);if(Ke===void 0)continue;let Q=Ke.buffer,Te=Ke.type,Re=Ke.bytesPerElement,Ue=Te===i.INT||Te===i.UNSIGNED_INT||J.gpuType===jl;if(J.isInterleavedBufferAttribute){let we=J.data,Ye=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Pt=J.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Be=0;Be<q.locationSize;Be++)p(q.location+Be,we.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Be=0;Be<q.locationSize;Be++)g(q.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Be=0;Be<q.locationSize;Be++)w(q.location+Be,fe/q.locationSize,Te,ae,Ye*Re,(Pt+fe/q.locationSize*Be)*Re,Ue)}else{if(J.isInstancedBufferAttribute){for(let we=0;we<q.locationSize;we++)p(q.location+we,J.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let we=0;we<q.locationSize;we++)g(q.location+we);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let we=0;we<q.locationSize;we++)w(q.location+we,fe/q.locationSize,Te,ae,fe*Re,fe/q.locationSize*we*Re,Ue)}}else if(O!==void 0){let ae=O[Y];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(q.location,ae);break;case 3:i.vertexAttrib3fv(q.location,ae);break;case 4:i.vertexAttrib4fv(q.location,ae);break;default:i.vertexAttrib1fv(q.location,ae)}}}}v()}function A(){D();for(let C in n){let L=n[C];for(let P in L){let F=L[P];for(let G in F){let k=F[G];for(let O in k)h(k[O].object),delete k[O];delete F[G]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let F=L[P];for(let G in F){let k=F[G];for(let O in k)h(k[O].object),delete k[O];delete F[G]}}delete n[C.id]}function x(C){for(let L in n){let P=n[L];for(let F in P){let G=P[F];if(G[C.id]===void 0)continue;let k=G[C.id];for(let O in k)h(k[O].object),delete k[O];delete G[C.id]}}}function T(C){for(let L in n){let P=n[L],F=C.isInstancedMesh===!0?C.id:0,G=P[F];if(G!==void 0){for(let k in G){let O=G[k];for(let Y in O)h(O[Y].object),delete O[Y];delete G[k]}delete P[F],Object.keys(P).length===0&&delete n[L]}}}function D(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function lv(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function cv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ti&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let T=x===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==xn&&x!==Cn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:S}}function hv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wn,l=new Ve,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,y=p.clippingState||null;o.value=y,y=h(m,u,w,d);for(let A=0;A!==w;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=o.value,m!==!0||g===null){let p=d+_*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,y=d;w!==_;++w,y+=4)a.copy(f[w]).applyMatrix4(v,l),a.normal.toArray(g,y),g[y+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Np=256,uv=3,dv=20,em=256,tm=16,fv=3,pv=new U,mv=new Xe,Rr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=pv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,m=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(mv));let g=new Tr(n,s,h);return g.position.copy(l),g.update(o,e),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Np,Nc(e))}_fromTexture(e,t){e.mapping===ki||e.mapping===ns?this._setSize(e.image.length===0?Np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kc(e,!1,!1),n=Math.log2(e)-uv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gv(),this._integrationMaterial=xv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tm);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-fv)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(em*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_v());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function gv(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${em}u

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
	`)}function xv(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tm}},`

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
	`)}function _v(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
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
	`)}function vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ga||d===Va)if(e.has(u)){let m=e.get(u).texture;return l(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Ka(m.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),l(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Ga||d===Va,_=d===ki||d===ns;if(m||_){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Rr(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||_&&v&&o(v)?(n===null&&(n=new Rr(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,d){return d===Ga?u.mapping=ki:d===Va&&(u.mapping=ns),u}function o(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function yv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?ua:ha,y=new w(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let x=_.array;p=_.version;for(let T=0,D=0;T<v;T+=3){let E=x[T+0],C=x[T+1],L=x[T+2];A[D++]=E,A[D++]=C,A[D++]=C,A[D++]=L,A[D++]=L,A[D++]=E}}else{p=g.version;for(let x=0,T=0;x<v;x+=3){let D=x+0,E=x+1,C=x+2;A[T++]=D,A[T++]=E,A[T++]=E,A[T++]=C,A[T++]=C,A[T++]=D}}y.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,y)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Sv(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function bv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tv(i,e,t){let n=new WeakMap,s=new pt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let D=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let y=l.attributes.position.count*w,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*f),x=new ca(S,y,A,f);x.type=Cn,x.needsUpdate=!0;let T=w*4;for(let E=0;E<f;E++){let C=g[E],L=p[E],P=v[E],F=y*A*4*E;for(let G=0;G<C.count;G++){let k=G*T;d===!0&&(s.fromBufferAttribute(C,G),S[F+k+0]=s.x,S[F+k+1]=s.y,S[F+k+2]=s.z,S[F+k+3]=0),m===!0&&(s.fromBufferAttribute(L,G),S[F+k+4]=s.x,S[F+k+5]=s.y,S[F+k+6]=s.z,S[F+k+7]=0),_===!0&&(s.fromBufferAttribute(P,G),S[F+k+8]=s.x,S[F+k+9]=s.y,S[F+k+10]=s.z,S[F+k+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new le(y,A)},n.set(l,u),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var Av={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function Ev(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new dt;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let f=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ve(h,f),d=new bs(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,w=[],y=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),l!==null&&l.setSize(S,x),o!==null&&o.setSize(S,x);for(let T=0;T<w.length;T++){let D=w[T];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){w=S,y=w.length>0&&w[0].isRenderPass===!0;let x=a.width,T=a.height;w.length>0&&l===null&&(l=new nn(x,T,{type:_n,depthBuffer:!1,stencilBuffer:!1}),o=new nn(x,T,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(E=>E.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Oi(x,T),r===!0&&(c.format=Si,c.type=Es)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let E=0;E<w.length;E++){let C=w[E];C.setSize&&C.setSize(x,T),D&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===Mi&&w.length===0)return!1;if(v=x,x!==null){let T=x.width,D=x.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return y===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=p,g=!0;let x=performance.now(),T=(x-A)/1e3;A=x;let D=a,E=l;for(let C=0;C<w.length;C++){let L=w[C];L.enabled!==!1&&(L.render(S,E,D,T),L.needsSwap!==!1&&(D=E,E=E===l?o:l))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,f.defines={},st.getTransfer(m)===lt&&(f.defines.SRGB_TRANSFER="");let C=Av[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(v),S.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nm=new hn,im=new Oi(1,1),sm=new _a(1),rm=new ca,am=new Ml,om=new ga,Up=[],Op=[],Fp=new Float32Array(16),Bp=new Float32Array(9),kp=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;kp.set(n),i.uniformMatrix2fv(this.addr,!1,kp),zt(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Bp.set(n),i.uniformMatrix3fv(this.addr,!1,Bp),zt(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Fp.set(n),i.uniformMatrix4fv(this.addr,!1,Fp),zt(t,n)}}function Uv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Vc(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(im):r=nm,t.setTexture2D(e||r,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||am,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(sm):r=om,t.setTextureCube(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rm,s)}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Rv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Ov;case 35668:case 35672:return Fv;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}function $v(i,e){i.uniform1fv(this.addr,e)}function Jv(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function Zv(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function jv(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function Kv(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function ay(i,e){i.uniform2uiv(this.addr,e)}function oy(i,e){i.uniform3uiv(this.addr,e)}function ly(i,e){i.uniform4uiv(this.addr,e)}function cy(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(im):a=nm;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function hy(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||am,r[a])}function uy(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc(sm):a=om;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function dy(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rm,r[a])}function fy(i){switch(i){case 5126:return $v;case 35664:return Jv;case 35665:return Zv;case 35666:return jv;case 35674:return Kv;case 35675:return Qv;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fy(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function zp(i,e){i.seq.push(e),i.map[e.id]=e}function py(i,e,t){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),a=Fu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){zp(t,c===void 0?new zu(l,i,e):new Gu(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new Vu(l),zp(t,f)),t=f}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);py(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var my=37297,gy=0;function xy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Vp=new Ve;function _y(i){st._getMatrix(Vp,st.workingColorSpace,i);let e=`mat3( ${Vp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xy(i.getShaderSource(e),l)}else return r}function vy(i,e){let t=_y(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[hu]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};function My(i,e){let t=yy[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new U;function Sy(){st.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),e=Fc.y.toFixed(4),t=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Ty(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function ja(i){return i!==""}function Wp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(Ay,Ey)}function Ey(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hu(t)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xp(i){return i.replace(Cy,Ry)}function Ry(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Py={[Ts]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function Iy(i){return Py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[ns]:"ENVMAP_MODE_REFRACTION"};function Dy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ny={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[i.combine]||"ENVMAP_BLENDING_NONE"}function Oy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Iy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dy(t),f=Uy(t),u=by(t),d=Ty(r),m=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ja).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ja).join(`
`),g.length>0&&(g+=`
`)):(_=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),g=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?je.tonemapping_pars_fragment:"",t.toneMapping!==Mi?My("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),Sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=Hu(a),a=Wp(a,t),a=qp(a,t),l=Hu(l),l=Wp(l,t),l=qp(l,t),a=Xp(a),l=Xp(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+a,w=p+g+l,y=Gp(s,s.VERTEX_SHADER,v),A=Gp(s,s.FRAGMENT_SHADER,w);s.attachShader(m,y),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(A)||"",F=C.trim(),G=L.trim(),k=P.trim(),O=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,A);else{let q=Hp(s,y,"vertex"),J=Hp(s,A,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+q+`
`+J)}else F!==""?Fe("WebGLProgram: Program Info Log:",F):(G===""||k==="")&&(Y=!1);Y&&(E.diagnostics={runnable:O,programLog:F,vertexShader:{log:G,prefix:_},fragmentShader:{log:k,prefix:g}})}s.deleteShader(y),s.deleteShader(A),x=new Cr(s,m),T=wy(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,my)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var Fy=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function By(i){return i===is||i===Ya||i===$a}function ky(i,e,t,n,s,r){let a=new ur,l=new Wu,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return o.add(x),x===0?"uv":`uv${x}`}function m(x,T,D,E,C,L){let P=E.fog,F=C.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||G,k),Y=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ae=J!==void 0?J.length:0,fe=0;F.morphAttributes.position!==void 0&&(fe=1),F.morphAttributes.normal!==void 0&&(fe=2),F.morphAttributes.color!==void 0&&(fe=3);let Ke,Q,Te,Re;if(Y){let Se=Ti[Y];Ke=Se.vertexShader,Q=Se.fragmentShader}else{Ke=x.vertexShader,Q=x.fragmentShader;let Se=l.getVertexShaderStage(x),Ze=l.getFragmentShaderStage(x);l.update(x,Se,Ze),Te=Se.id,Re=Ze.id}let Ue=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ye=C.isInstancedMesh===!0,Pt=C.isBatchedMesh===!0,Be=!!x.map,ct=!!x.matcap,xt=!!O,nt=xt&&O.isPMREMTexture===!0,Yt=!!x.aoMap,Tt=!!x.lightMap,Dn=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,qn=!!x.displacementMap,$t=!!x.emissiveMap,Sn=!!x.metalnessMap,Nn=!!x.roughnessMap,Un=x.anisotropy>0,z=x.clearcoat>0,On=x.diffuseRoughness>0,vt=x.dispersion>0,yt=x.retroreflectivity>0,pe=x.iridescence>0,Ft=x.sheen>0,ke=x.transmission>0,We=Un&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,H=z&&!!x.clearcoatRoughnessMap,ne=On&&!!x.diffuseRoughnessMap,ee=pe&&!!x.iridescenceMap,he=pe&&!!x.iridescenceThicknessMap,me=Ft&&!!x.sheenColorMap,j=Ft&&!!x.sheenRoughnessMap,K=!!x.specularMap,ue=!!x.specularColorMap,Ce=!!x.specularIntensityMap,N=ke&&!!x.transmissionMap,Z=ke&&!!x.thicknessMap,ie=!!x.gradientMap,ce=!!x.alphaMap,_e=x.alphaTest>0,Me=!!x.alphaHash,ze=!!x.extensions,se=Mi;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(se=i.toneMapping);let Je=nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,De={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Ke,fragmentShader:Q,defines:x.defines,customVertexShaderID:Te,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Pt,batchingColor:Pt&&C._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&C.instanceColor!==null,instancingMorph:Ye&&C.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:ct,envMap:xt,envMapMode:xt&&O.mapping,envMapPMREM:nt,envMapMaxLod:nt?Je.length-1:null,envMapSize:nt?Je[0].width:null,aoMap:Yt,lightMap:Tt,bumpMap:Dn,normalMap:_t,displacementMap:qn,emissiveMap:$t,normalMapObjectSpace:_t&&x.normalMapType===cp,normalMapTangentSpace:_t&&x.normalMapType===Ja,packedNormalMap:_t&&x.normalMapType===Ja&&By(x.normalMap.format),metalnessMap:Sn,roughnessMap:Nn,anisotropy:Un,anisotropyMap:We,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:On,diffuseRoughnessMap:ne,dispersion:vt,retroreflection:yt,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Ft,sheenColorMap:me,sheenRoughnessMap:j,specularMap:K,specularColorMap:ue,specularIntensityMap:Ce,transmission:ke,transmissionMap:N,thicknessMap:Z,gradientMap:ie,opaque:x.transparent===!1&&x.blending===Qn&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:_e,alphaHash:Me,combine:x.combine,mapUv:Be&&d(x.map.channel),aoMapUv:Yt&&d(x.aoMap.channel),lightMapUv:Tt&&d(x.lightMap.channel),bumpMapUv:Dn&&d(x.bumpMap.channel),normalMapUv:_t&&d(x.normalMap.channel),displacementMapUv:qn&&d(x.displacementMap.channel),emissiveMapUv:$t&&d(x.emissiveMap.channel),metalnessMapUv:Sn&&d(x.metalnessMap.channel),roughnessMapUv:Nn&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ue&&d(x.specularColorMap.channel),specularIntensityMapUv:Ce&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:ce&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||Un),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Be||ce),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:we,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wt,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=o.has(1),De.vertexUv2s=o.has(2),De.vertexUv3s=o.has(3),o.clear(),De}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)T.push(D),T.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=u[x.type],D;if(T){let E=Ti[T];D=Cp.clone(E.uniforms)}else D=x.uniforms;return D}function w(x,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new Oy(i,T,x,s),c.push(D),h.set(T,D)),D}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function zy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,m,_,g,p){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=p),e++,v}function o(u,d,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let w=l(u,d,m,_,g,p);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(u,d,m,_,g,p){let v=l(u,d,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||Gy),n.length>1&&n.sort(d||$p),s.length>1&&s.sort(d||$p)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Jp,i.set(n,[a])):s>=r.length?(a=new Jp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qy=0;function Xy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yy(i){let e=new Hy,t=Wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new at,a=new at;function l(c){let h=0,f=0,u=0,d=0,m=0,_=0,g=0,p=0,v=0,w=0,y=0,A=0,S=0,x=0,T=0,D=0;c.sort(Xy);for(let C=0,L=c.length;C<L;C++){let P=c[C],F=P.color,G=P.intensity,k=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===is?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*G,f+=F.g*G,u+=F.b*G;else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,J=t.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=O;let ae=q.getViewportCount();for(let fe=0;fe<ae;fe++)n.sunShadowMatrix[_+fe]=q.getMatrix(fe),n.sunShadowCascade[_+fe]=q._cascadeData[fe];_+=ae,m++}n.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,J=t.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=P.shadow.matrix,A++}n.directional[g]=Y,g++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(F).multiplyScalar(G),Y.distance=k,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;let q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,q.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[v]=q.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=O,x++}v++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(F).multiplyScalar(G),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=Y,w++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let q=P.shadow,J=t.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(G),Y.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[y]=Y,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==p||E.spotLength!==v||E.rectAreaLength!==w||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,E.sunLength=d,E.directionalLength=g,E.pointLength=p,E.spotLength=v,E.rectAreaLength=w,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=T,n.version=qy++)}function o(c,h){let f=0,u=0,d=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:l,setupView:o,state:n}}function Zp(i){let e=new Yy(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function o(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function $y(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Zp(i),e.set(s,[l])):r>=a.length?(l=new Zp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`,jy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ky=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],jp=new at,Za=new U,Bu=new U;function Qy(i,e,t){let n=new Zi,s=new le,r=new le,a=new pt,l=new Ul,o=new Ol,c={},h=t.maxTextureSize,f={[ts]:Jt,[Jt]:ts,[Wt]:Wt},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Jy,fragmentShader:Zy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let p=this.type;this.render=function(S,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===zf&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let D=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=S.length;F<G;F++){let k=S[F],O=k.shadow;if(O===void 0){Fe("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Y=O.getFrameExtents();s.multiply(Y),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===wr){if(k.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new nn(s.x,s.y,{format:is,type:_n,minFilter:cn,magFilter:cn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Oi(s.x,s.y,Cn),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=fi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St}else k.isPointLight?(O.map=new Ka(s.x),O.map.depthTexture=new _a(s.x,ei)):(O.map=new nn(s.x,s.y),O.map.depthTexture=new Oi(s.x,s.y,ei)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=fi,this.type===Ts?(O.map.depthTexture.compareFunction=q?bu:Su,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,T);let ae=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let fe=0;fe<J;fe++){let Ke=O.getCamera(fe);if(k.isPointLight){let Q=O.camera,Te=O.matrix,Re=k.distance||Q.far;Re!==Q.far&&(Q.far=Re,Q.updateProjectionMatrix()),Za.setFromMatrixPosition(k.matrixWorld),Q.position.copy(Za),Bu.copy(Q.position),Bu.add(jy[fe]),Q.up.copy(Ky[fe]),Q.lookAt(Bu),Q.updateMatrixWorld(),Te.makeTranslation(-Za.x,-Za.y,-Za.z),jp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(jp,Q.coordinateSystem,Q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(O.map),i.clear());let Q=O.getViewport(fe);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),L.viewport(a)}n=O.getFrustum(fe),y(x,T,Ke,k,ae,this.type)}O.isPointLightShadow!==!0&&this.type===wr&&v(O,T),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(D,E,C)};function v(S,x){let T=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new nn(s.x,s.y,{format:is,type:_n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,d,_,null)}function w(S,x,T,D){let E=null,C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=T.isPointLight===!0?o:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=E.uuid,P=x.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let G=F[P];G===void 0&&(G=E.clone(),F[P]=G,x.addEventListener("dispose",A)),E=G}if(E.visible=x.visible,E.wireframe=x.wireframe,D===wr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=T}return E}function y(S,x,T,D,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===wr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let F=e.update(S),G=S.material;if(Array.isArray(G)){let k=F.groups;for(let O=0,Y=k.length;O<Y;O++){let q=k[O],J=G[q.materialIndex];if(J&&J.visible){let ae=w(S,J,D,C);S.onBeforeShadow(i,S,x,T,F,ae,q),i.renderBufferDirect(T,null,F,ae,S,q),S.onAfterShadow(i,S,x,T,F,ae,q)}}}else if(G.visible){let k=w(S,G,D,C);S.onBeforeShadow(i,S,x,T,F,k,null),i.renderBufferDirect(T,null,F,k,S,null),S.onAfterShadow(i,S,x,T,F,k,null)}}let P=S.children;for(let F=0,G=P.length;F<G;F++)y(P[F],x,T,D,E,C)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let D=c[T],E=S.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function e1(i,e){function t(){let N=!1,Z=new pt,ie=null,ce=new pt(0,0,0,0);return{setMask:function(_e){ie!==_e&&!N&&(i.colorMask(_e,_e,_e,_e),ie=_e)},setLocked:function(_e){N=_e},setClear:function(_e,Me,ze,se,Je){Je===!0&&(_e*=se,Me*=se,ze*=se),Z.set(_e,Me,ze,se),ce.equals(Z)===!1&&(i.clearColor(_e,Me,ze,se),ce.copy(Z))},reset:function(){N=!1,ie=null,ce.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,ie=null,ce=null,_e=null;return{setReversed:function(Me){if(Z!==Me){let ze=e.get("EXT_clip_control");Me?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Z=Me;let se=_e;_e=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(Me){Me?we(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Me){ie!==Me&&!N&&(i.depthMask(Me),ie=Me)},setFunc:function(Me){if(Z&&(Me=vp[Me]),ce!==Me){switch(Me){case cl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Me}},setLocked:function(Me){N=Me},setClear:function(Me){_e!==Me&&(_e=Me,Z&&(Me=1-Me),i.clearDepth(Me))},reset:function(){N=!1,ie=null,ce=null,_e=null,Z=!1}}}function s(){let N=!1,Z=null,ie=null,ce=null,_e=null,Me=null,ze=null,se=null,Je=null;return{setTest:function(De){N||(De?we(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(De){Z!==De&&!N&&(i.stencilMask(De),Z=De)},setFunc:function(De,Se,Ze){(ie!==De||ce!==Se||_e!==Ze)&&(i.stencilFunc(De,Se,Ze),ie=De,ce=Se,_e=Ze)},setOp:function(De,Se,Ze){(Me!==De||ze!==Se||se!==Ze)&&(i.stencilOp(De,Se,Ze),Me=De,ze=Se,se=Ze)},setLocked:function(De){N=De},setClear:function(De){Je!==De&&(i.clearStencil(De),Je=De)},reset:function(){N=!1,Z=null,ie=null,ce=null,_e=null,Me=null,ze=null,se=null,Je=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,w=null,y=null,A=null,S=null,x=null,T=new Xe(0,0,0),D=0,E=!1,C=null,L=null,P=null,F=null,G=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Y>=2);let J=null,ae={},fe=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),Q=new pt().fromArray(fe),Te=new pt().fromArray(Ke);function Re(N,Z,ie,ce){let _e=new Uint8Array(4),Me=i.createTexture();i.bindTexture(N,Me),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ie;ze++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Z+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Me}let Ue={};Ue[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),we(i.DEPTH_TEST),a.setFunc(ar),_t(!1),qn(nu),we(i.CULL_FACE),Tt(Bi);function we(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ye(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Pt(N,Z){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[N]===Z?!1:(i.bindFramebuffer(N,Z),u[N]=Z,!0)}function Be(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function ct(N,Z){let ie=m,ce=!1;if(N){ie=d.get(Z),ie===void 0&&(ie=[],d.set(Z,ie));let _e=N.textures;if(ie.length!==_e.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,ze=_e.length;Me<ze;Me++)ie[Me]=i.COLOR_ATTACHMENT0+Me;ie.length=_e.length,ce=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ie)}function xt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let nt={[ws]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};nt[Wf]=i.MIN,nt[qf]=i.MAX;let Yt={[Xf]:i.ZERO,[Yf]:i.ONE,[$f]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(N,Z,ie,ce,_e,Me,ze,se,Je,De){if(N===Bi){g===!0&&(Ye(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),N!==Gf){if(N!==p||De!==E){if((v!==ws||A!==ws)&&(i.blendEquation(i.FUNC_ADD),v=ws,A=ws),De)switch(N){case Qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",N);break}else switch(N){case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",N);break}w=null,y=null,S=null,x=null,T.set(0,0,0),D=0,p=N,E=De}return}_e=_e||Z,Me=Me||ie,ze=ze||ce,(Z!==v||_e!==A)&&(i.blendEquationSeparate(nt[Z],nt[_e]),v=Z,A=_e),(ie!==w||ce!==y||Me!==S||ze!==x)&&(i.blendFuncSeparate(Yt[ie],Yt[ce],Yt[Me],Yt[ze]),w=ie,y=ce,S=Me,x=ze),(se.equals(T)===!1||Je!==D)&&(i.blendColor(se.r,se.g,se.b,Je),T.copy(se),D=Je),p=N,E=!1}function Dn(N,Z){N.side===Wt?Ye(i.CULL_FACE):we(i.CULL_FACE);let ie=N.side===Jt;Z&&(ie=!ie),_t(ie),N.blending===Qn&&N.transparent===!1?Tt(Bi):Tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ce=N.stencilWrite;l.setTest(ce),ce&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Sn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function qn(N){N!==Bf?(we(i.CULL_FACE),N!==L&&(N===nu?i.cullFace(i.BACK):N===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),L=N}function $t(N){N!==P&&(O&&i.lineWidth(N),P=N)}function Sn(N,Z,ie){N?(we(i.POLYGON_OFFSET_FILL),(F!==Z||G!==ie)&&(F=Z,G=ie,a.getReversed()&&(Z=-Z,ie=-ie),i.polygonOffset(Z,ie))):Ye(i.POLYGON_OFFSET_FILL)}function Nn(N){N?we(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function Un(N){N===void 0&&(N=i.TEXTURE0+k-1),J!==N&&(i.activeTexture(N),J=N)}function z(N,Z,ie){ie===void 0&&(J===null?ie=i.TEXTURE0+k-1:ie=J);let ce=ae[ie];ce===void 0&&(ce={type:void 0,texture:void 0},ae[ie]=ce),(ce.type!==N||ce.texture!==Z)&&(J!==ie&&(i.activeTexture(ie),J=ie),i.bindTexture(N,Z||Ue[N]),ce.type=N,ce.texture=Z)}function On(){let N=ae[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function pe(){try{i.texSubImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function M(){try{i.texStorage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Oe("WebGLState:",N)}}function ne(){try{i.texImage3D(...arguments)}catch(N){Oe("WebGLState:",N)}}function ee(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function he(N,Z){f[N]!==Z&&(i.pixelStorei(N,Z),f[N]=Z)}function me(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function j(N){Te.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Te.copy(N))}function K(N,Z){let ie=c.get(Z);ie===void 0&&(ie=new WeakMap,c.set(Z,ie));let ce=ie.get(N);ce===void 0&&(ce=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,ce,ce),ie.set(N,ce))}function ue(N,Z,ie){let _e=c.get(Z).get(N);o[_e]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,ie),o[_e]=ie)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,ae={},u={},o={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,w=null,y=null,A=null,S=null,x=null,T=new Xe(0,0,0),D=0,E=!1,C=null,L=null,P=null,F=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:we,disable:Ye,bindFramebuffer:Pt,getBoundFramebuffer:Be,drawBuffers:ct,useProgram:xt,setBlending:Tt,setMaterial:Dn,setFlipSided:_t,setCullFace:qn,setLineWidth:$t,setPolygonOffset:Sn,setScissorTest:Nn,activeTexture:Un,bindTexture:z,unbindTexture:On,compressedTexImage2D:vt,compressedTexImage3D:yt,texImage2D:H,texImage3D:ne,pixelStorei:he,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:ue,texStorage2D:R,texStorage3D:M,texSubImage2D:pe,texSubImage3D:Ft,compressedTexSubImage2D:ke,compressedTexSubImage3D:We,scissor:me,viewport:j,reset:Ce}}function t1(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return g?new OffscreenCanvas(R,M):oa("canvas")}function v(R,M,H){let ne=1,ee=We(R);if((ee.width>H||ee.height>H)&&(ne=H/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let he=Math.floor(ne*ee.width),me=Math.floor(ne*ee.height);u===void 0&&(u=p(he,me));let j=M?p(he,me):u;return j.width=he,j.height=me,j.getContext("2d").drawImage(R,0,0,he,me),Fe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+me+")."),j}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function w(R){return R.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,H,ne,ee,he=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;ne&&(me=e.get("EXT_texture_norm16"),me||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&me&&(j=me.R16_EXT),H===i.SHORT&&me&&(j=me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),M===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&me&&(j=me.RG16_EXT),H===i.SHORT&&me&&(j=me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&me&&(j=me.RGB16_EXT),H===i.SHORT&&me&&(j=me.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let K=he?aa:st.getTransfer(ee);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=K===lt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&me&&(j=me.RGBA16_EXT),H===i.SHORT&&me&&(j=me.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(R,M){let H;return R?M===null||M===ei||M===Es?H=i.DEPTH24_STENCIL8:M===Cn?H=i.DEPTH32F_STENCIL8:M===Er&&(H=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ei||M===Es?H=i.DEPTH_COMPONENT24:M===Cn?H=i.DEPTH_COMPONENT32F:M===Er&&(H=i.DEPTH_COMPONENT16),H}function T(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==St&&R.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function D(R){let M=new WeakRef(R);n.get(R).__ref=M,m.add(M),_.register(R,M,M)}function E(R){let M=n.get(R).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function C(R){P(R.target)}function L(R){F(R.target)}function P(R){R.removeEventListener("dispose",C),E(R),k(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",L),E(R),Y(R)}function G(){for(let R of m){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):P(M))}m.clear(),f.clear()}function k(R){let M=n.get(R);if(M.__webglInit===void 0)return;let H=R.source,ne=d.get(H);if(ne){let ee=ne[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(R),Object.keys(ne).length===0&&d.delete(H)}n.remove(R)}function O(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let H=R.source,ne=d.get(H);delete ne[M.__cacheKey],a.memory.textures--}function Y(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&P(H),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let he=0;he<M.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(M.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=R.textures;for(let ee=0,he=ne.length;ee<he;ee++){let me=n.get(ne[ee]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ne[ee])}n.remove(R)}let q=0;function J(){q=0}function ae(){return q}function fe(R){q=R}function Ke(){let R=q;return R>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Te(R,M){let H=n.get(R);if(R.isVideoTexture&&Ft(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let ne=R.image;if(ne===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Re(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Tt(H,R,M);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function Ue(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Tt(H,R,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function we(R,M){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Dn(H,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let Ye={[or]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},Pt={[St]:i.NEAREST,[Zl]:i.NEAREST_MIPMAP_NEAREST,[mu]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[op]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Be={[up]:i.NEVER,[Tu]:i.ALWAYS,[dp]:i.LESS,[Su]:i.LEQUAL,[fp]:i.EQUAL,[bu]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function ct(R,M){let H=M.magFilter,ne=M.minFilter;if(M.type===Cn&&M.format!==fi&&M.format!==Si&&e.has("OES_texture_float_linear")===!1&&((H!==St||ne!==St&&ne!==Zl)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=St,ne=ne!==St&&ne!==cn&&M.mipmaps.length>0?Zl:St),i.texParameteri(R,i.TEXTURE_WRAP_S,Ye[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ye[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ye[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Pt[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Pt[ne]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===St||M.minFilter!==mu&&M.minFilter!==As||M.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function xt(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C),D(M));let ne=M.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let he=Q(M);if(he!==R.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[he].usedTimes++;let me=ee[R.__cacheKey];me!==void 0&&(ee[R.__cacheKey].usedTimes--,me.usedTimes===0&&O(M)),R.__cacheKey=he,R.__webglTexture=ee[he].texture}return H}function nt(R,M,H){return Math.floor(Math.floor(R/H)/M)}function Yt(R,M,H,ne){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,ne,M.data);else{he.sort((Ce,N)=>Ce.start-N.start);let me=0;for(let Ce=1;Ce<he.length;Ce++){let N=he[me],Z=he[Ce],ie=N.start+N.count,ce=nt(Z.start,M.width,4),_e=nt(N.start,M.width,4);Z.start<=ie+1&&ce===_e&&nt(Z.start+Z.count-1,M.width,4)===ce?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++me,he[me]=Z)}he.length=me+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ce=0,N=he.length;Ce<N;Ce++){let Z=he[Ce],ie=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),_e=ie%M.width,Me=Math.floor(ie/M.width),ze=ce,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,_e,Me,ze,se,H,ne,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function Tt(R,M,H){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=xt(R,M),he=M.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+H);let me=n.get(he);if(he.version!==me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=st.getPrimaries(st.workingColorSpace),Je=M.colorSpace===zi?null:st.getPrimaries(M.colorSpace),De=M.colorSpace===zi||se===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,s.maxTextureSize);K=ke(M,K);let ue=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),N=S(M.internalFormat,ue,Ce,M.normalized,M.colorSpace,M.isVideoTexture);ct(ne,M);let Z,ie=M.mipmaps,ce=M.isVideoTexture!==!0,_e=me.__version===void 0||ee===!0,Me=he.dataReady,ze=T(M,K);if(M.isDepthTexture)N=x(M.format===Si,M.type),_e&&(ce?t.texStorage2D(i.TEXTURE_2D,1,N,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,ue,Ce,null));else if(M.isDataTexture)if(ie.length>0){ce&&_e&&t.texStorage2D(i.TEXTURE_2D,ze,N,ie[0].width,ie[0].height);for(let se=0,Je=ie.length;se<Je;se++)Z=ie[se],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Ce,Z.data):t.texImage2D(i.TEXTURE_2D,se,N,Z.width,Z.height,0,ue,Ce,Z.data);M.generateMipmaps=!1}else ce?(_e&&t.texStorage2D(i.TEXTURE_2D,ze,N,K.width,K.height),Me&&Yt(M,K,ue,Ce)):t.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,ue,Ce,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ce&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,N,ie[0].width,ie[0].height,K.depth);for(let se=0,Je=ie.length;se<Je;se++)if(Z=ie[se],M.format!==ti)if(ue!==null)if(ce){if(Me)if(M.layerUpdates.size>0){let De=Iu(Z.width,Z.height,M.format,M.type);for(let Se of M.layerUpdates){let Ze=Z.data.subarray(Se*De/Z.data.BYTES_PER_ELEMENT,(Se+1)*De/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Se,Z.width,Z.height,1,ue,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,K.depth,ue,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,N,Z.width,Z.height,K.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,K.depth,ue,Ce,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,N,Z.width,Z.height,K.depth,0,ue,Ce,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ce&&_e&&t.texStorage2D(i.TEXTURE_2D,ze,N,ie[0].width,ie[0].height);for(let se=0,Je=ie.length;se<Je;se++)Z=ie[se],M.format!==ti?ue!==null?ce?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,se,N,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Ce,Z.data):t.texImage2D(i.TEXTURE_2D,se,N,Z.width,Z.height,0,ue,Ce,Z.data)}else if(M.isDataArrayTexture)if(ce){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,N,K.width,K.height,K.depth),Me)if(M.layerUpdates.size>0){let se=Iu(K.width,K.height,M.format,M.type);for(let Je of M.layerUpdates){let De=K.data.subarray(Je*se/K.data.BYTES_PER_ELEMENT,(Je+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,K.width,K.height,1,ue,Ce,De)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,Ce,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,ue,Ce,K.data);else if(M.isData3DTexture)ce?(_e&&t.texStorage3D(i.TEXTURE_3D,ze,N,K.width,K.height,K.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,Ce,K.data)):t.texImage3D(i.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,ue,Ce,K.data);else if(M.isFramebufferTexture){if(_e)if(ce)t.texStorage2D(i.TEXTURE_2D,ze,N,K.width,K.height);else{let se=K.width,Je=K.height;for(let De=0;De<ze;De++)t.texImage2D(i.TEXTURE_2D,De,N,se,Je,0,ue,Ce,null),se>>=1,Je>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==se){se.appendChild(K),f.add(M),se.onpaint=Ze=>{let It=Ze.changedElements;for(let Xn of f)It.includes(Xn.image)&&(Xn.needsUpdate=!0)},se.requestPaint();return}let Je;try{Je=se.getElementImageDefaultSize(K)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;se.requestPaint();return}let De=Math.ceil(Je.width),Se=Math.ceil(Je.height);if(De===0||Se===0)return;(_e||R.__width!==De||R.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=De,R.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:De,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&_e){let se=We(ie[0]);t.texStorage2D(i.TEXTURE_2D,ze,N,se.width,se.height)}for(let se=0,Je=ie.length;se<Je;se++)Z=ie[se],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ue,Ce,Z):t.texImage2D(i.TEXTURE_2D,se,N,ue,Ce,Z);M.generateMipmaps=!1}else if(ce){if(_e){let se=We(K);t.texStorage2D(i.TEXTURE_2D,ze,N,se.width,se.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ce,K)}else t.texImage2D(i.TEXTURE_2D,0,N,ue,Ce,K);w(M)&&M.mipmapsAutoUpdate===!0&&y(ne),me.__version=he.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Dn(R,M,H){if(M.image.length!==6)return;let ne=xt(R,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let he=n.get(ee);if(ee.version!==he.__version||ne===!0){t.activeTexture(i.TEXTURE0+H);let me=st.getPrimaries(st.workingColorSpace),j=M.colorSpace===zi?null:st.getPrimaries(M.colorSpace),K=M.colorSpace===zi||me===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,Ce=M.image[0]&&M.image[0].isDataTexture,N=[];for(let Se=0;Se<6;Se++)!ue&&!Ce?N[Se]=v(M.image[Se],!0,s.maxCubemapSize):N[Se]=Ce?M.image[Se].image:M.image[Se],N[Se]=ke(M,N[Se]);let Z=N[0],ie=r.convert(M.format,M.colorSpace),ce=r.convert(M.type),_e=S(M.internalFormat,ie,ce,M.normalized,M.colorSpace),Me=M.isVideoTexture!==!0,ze=he.__version===void 0||ne===!0,se=ee.dataReady,Je=T(M,Z);ct(i.TEXTURE_CUBE_MAP,M);let De;if(M.isDepthTexture){if(_e=x(M.format===Si,M.type),ze)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Z.width,Z.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,Z.width,Z.height,0,ie,ce,null)}else if(ue){Me&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,_e,Z.width,Z.height);for(let Se=0;Se<6;Se++){De=N[Se].mipmaps;for(let Ze=0;Ze<De.length;Ze++){let It=De[Ze];M.format!==ti?ie!==null?Me?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,0,0,It.width,It.height,ie,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,_e,It.width,It.height,0,It.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,0,0,It.width,It.height,ie,ce,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,_e,It.width,It.height,0,ie,ce,It.data)}}}else{if(De=M.mipmaps,Me&&ze){De.length>0&&Je++;let Se=We(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ce){Me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,N[Se].width,N[Se].height,ie,ce,N[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,N[Se].width,N[Se].height,0,ie,ce,N[Se].data);for(let Ze=0;Ze<De.length;Ze++){let Xn=De[Ze].image[Se].image;Me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,0,0,Xn.width,Xn.height,ie,ce,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,_e,Xn.width,Xn.height,0,ie,ce,Xn.data)}}else{Me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ie,ce,N[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ie,ce,N[Se]);for(let Ze=0;Ze<De.length;Ze++){let It=De[Ze];Me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,0,0,ie,ce,It.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,_e,ie,ce,It.image[Se])}}}w(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),he.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _t(R,M,H,ne,ee,he){let me=r.convert(H.format,H.colorSpace),j=r.convert(H.type),K=S(H.internalFormat,me,j,H.normalized,H.colorSpace),ue=n.get(M),Ce=n.get(H);if(Ce.__renderTarget=M,!ue.__hasExternalTextures){let N=Math.max(1,M.width>>he),Z=Math.max(1,M.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,K,N,Z,M.depth,0,me,j,null):t.texImage2D(ee,he,K,N,Z,0,me,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),pe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Ce.__webglTexture,0,yt(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Ce.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(R,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ne=M.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,he=x(M.stencilBuffer,ee),me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),he,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,R)}else{let ne=M.textures;for(let ee=0;ee<ne.length;ee++){let he=ne[ee],me=r.convert(he.format,he.colorSpace),j=r.convert(he.type),K=S(he.internalFormat,me,j,he.normalized,he.colorSpace);pe(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),K,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(R,M,H){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(M.depthTexture);ee.__renderTarget=M;let he=ne?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),ne?we(M.depthTexture,0):Te(M.depthTexture,0);let me=ee.__webglTexture,j=yt(M),K=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ue=M.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===fi)pe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,K,me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ue,K,me,0);else if(M.depthTexture.format===Si)pe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,K,me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ue,K,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(R){let M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ne}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)$t(M.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?$t(M.__webglFramebuffer[0],R,0):$t(M.__webglFramebuffer,R,0);else if(H){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),qn(M.__webglDepthbuffer[ne],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),qn(M.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(R,M,H){let ne=n.get(R);M!==void 0&&_t(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Sn(R)}function Un(R){let M=R.texture,H=n.get(R),ne=n.get(M);R.addEventListener("dispose",L),D(R);let ee=R.textures,he=R.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let K=0;K<M.mipmaps.length;K++)H.__webglFramebuffer[j][K]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(me)for(let j=0,K=ee.length;j<K;j++){let ue=n.get(ee[j]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let K=ee[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ue=r.convert(K.format,K.colorSpace),Ce=r.convert(K.type),N=S(K.internalFormat,ue,Ce,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Z=yt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ct(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)_t(H.__webglFramebuffer[j][K],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else _t(H.__webglFramebuffer[j],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let j=0,K=ee.length;j<K;j++){let ue=ee[j],Ce=n.get(ue),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ce.__webglTexture),ct(N,ue),_t(H.__webglFramebuffer,R,ue,i.COLOR_ATTACHMENT0+j,N,0),w(ue)&&y(N)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ne.__webglTexture),ct(j,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)_t(H.__webglFramebuffer[K],R,M,i.COLOR_ATTACHMENT0,j,K);else _t(H.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,j,0);w(M)?y(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Sn(R)}function z(R){let M=R.textures;for(let H=0,ne=M.length;H<ne;H++){let ee=M[H];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let he=A(R),me=n.get(ee).__webglTexture;t.bindTexture(he,me),y(he),t.unbindTexture()}}}let On=[];function vt(R){if(R.samples>0){if(pe(R)===!1){let M=R.textures,H=R.width,ne=R.height,ee=i.COLOR_BUFFER_BIT,he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(R),j=M.length>1;if(j)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let Ce=n.get(M[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,H,ne,0,0,H,ne,ee,i.NEAREST),o===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ue),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&On.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let Ce=n.get(M[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function yt(R){return Math.min(s.maxSamples,R.samples)}function pe(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ft(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function ke(R,M){let H=R.colorSpace,ne=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ra&&H!==zi&&(st.getTransfer(H)===lt?(ne!==ti||ee!==xn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),M}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=J,this.getTextureUnits=ae,this.setTextureUnits=fe,this.setTexture2D=Te,this.setTexture2DArray=Re,this.setTexture3D=Ue,this.setTextureCube=we,this.rebindTextures=Nn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=pe,this.dispose=G}function n1(i,e){function t(n,s=zi){let r,a=st.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===ti)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===is)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===Ha||n===Wa||n===qa||n===Xa)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===ac||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===hc||n===uc||n===dc||n===Ya||n===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uc)return r.COMPRESSED_R11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Rc||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Lc||n===$a||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new Xu,p={},v=t.getContextAttributes(),w=null,y=null,A=[],S=[],x=new le,T=null,D=null,E=new tn;E.viewport=new pt;let C=new tn;C.viewport=new pt;let L=[E,C],P=new Yl,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Te=A[Q];return Te===void 0&&(Te=new dr,A[Q]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(Q){let Te=A[Q];return Te===void 0&&(Te=new dr,A[Q]=Te),Te.getGripSpace()},this.getHand=function(Q){let Te=A[Q];return Te===void 0&&(Te=new dr,A[Q]=Te),Te.getHandSpace()};function k(Q){let Te=S.indexOf(Q.inputSource);if(Te===-1)return;let Re=A[Te];Re!==void 0&&(Re.update(Q.inputSource,Q.frame,c||a),Re.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<A.length;Q++){let Te=S[Q];Te!==null&&(S[Q]=null,A[Q].disconnect(Te))}F=null,G=null,g.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(w),d=null,u=null,f=null,s=null,y=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ue=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?Si:fi,Ue=v.stencil?Es:ei);let Ye={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new nn(u.textureWidth,u.textureHeight,{format:ti,type:xn,depthTexture:new Oi(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new nn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Q){for(let Te=0;Te<Q.removed.length;Te++){let Re=Q.removed[Te],Ue=S.indexOf(Re);Ue>=0&&(S[Ue]=null,A[Ue].disconnect(Re))}for(let Te=0;Te<Q.added.length;Te++){let Re=Q.added[Te],Ue=S.indexOf(Re);if(Ue===-1){for(let Ye=0;Ye<A.length;Ye++)if(Ye>=S.length){S.push(Re),Ue=Ye;break}else if(S[Ye]===null){S[Ye]=Re,Ue=Ye;break}if(Ue===-1)break}let we=A[Ue];we&&we.connect(Re)}}function q(Q,Te){Te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Te=Q.near,Re=Q.far;g.texture!==null&&(g.depthNear>0&&(Te=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),P.near=C.near=E.near=Te,P.far=C.far=E.far=Re,(F!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,G=P.far),P.layers.mask=Q.layers.mask|6,E.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ue=Q.parent,we=P.cameras;q(P,Ue);for(let Ye=0;Ye<we.length;Ye++)q(we[Ye],Ue);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,P,Ue)};function J(Q,Te,Re){Re===null?Q.matrix.copy(Te.matrixWorld):(Q.matrix.copy(Re.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Te.projectionMatrix),Q.projectionMatrixInverse.copy(Te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=_l*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Q){o=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Q){return p[Q]};let ae=null;function fe(Q,Te){if(h=Te.getViewerPose(c||a),m=Te,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ue=!1;Re.length!==P.cameras.length&&(P.cameras.length=0,Ue=!0);for(let Be=0;Be<Re.length;Be++){let ct=Re[Be],xt=null;if(d!==null)xt=d.getViewport(ct);else{let Yt=f.getViewSubImage(u,ct);xt=Yt.viewport,Be===0&&(e.setRenderTargetTextures(y,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(y))}let nt=L[Be];nt===void 0&&(nt=new tn,nt.layers.enable(Be),nt.viewport=new pt,L[Be]=nt),nt.matrix.fromArray(ct.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ct.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xt.x,xt.y,xt.width,xt.height),Be===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ue===!0&&P.cameras.push(nt)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Be=f.getDepthInformation(Re[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Be=0;Be<Re.length;Be++){let ct=Re[Be].camera;if(ct){let xt=p[ct];xt||(xt=new va,p[ct]=xt);let nt=f.getCameraImage(ct);xt.sourceTexture=nt}}}}for(let Re=0;Re<A.length;Re++){let Ue=S[Re],we=A[Re];Ue!==null&&we!==void 0&&we.update(Ue,Te,c||a)}ae&&ae(Q,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),m=null}let Ke=new Kp;Ke.setAnimationLoop(fe),this.setAnimationLoop=function(Q){ae=Q},this.dispose=function(){}}},r1=new at,lm=new Ve;lm.set(-1,0,0,0,1,0,0,0,1);function a1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Cu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?o(g,p,v,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Jt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Jt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),w=v.envMap,y=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(lm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,v,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o1(i,e,t,n){let s={},r={};function a(v,w){let y=w.program;n.uniformBlockBinding(v,y,s[v.id])}function l(v,w){let y=s[v.id];y===void 0&&(m(v),y=o(v),s[v.id]=y,v.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function o(v){let w=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,x=y.length;S<x;S++){let T=y[S];if(Array.isArray(T))for(let D=0,E=T.length;D<E;D++)h(T[D],S,D,A);else h(T,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,y,A){if(u(v,w,y,A)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let D=0;D<x.length;D++){let E=x[D],C=_(E,!0);f(E,v.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function u(v,w,y,A){let S=v.value,x=w+"_"+y;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let T=A[x],D=!1;for(let E=0;E<S.length;E++)d(S[E],T,E)===!0&&(D=!0);return D}return d(S,A,x)}function d(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let A=w[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let w=v.uniforms,y=0,A=16;for(let x=0,T=w.length;x<T;x++){let D=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,C=D.length;E<C;E++){let L=D[E],P=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(w[x])||Array.isArray(L.value),G=y;for(let O=0,Y=P.length;O<Y;O++){let q=P[O],J=_(q,F),ae=y%A,fe=ae%J.boundary,Ke=ae+fe;y+=fe,Ke!==0&&A-Ke<J.storage&&(y+=A-Ke),O===0&&(G=y),y+=J.storage}let k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((y-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function _(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:p}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function c1(){return bi===null&&(bi=new fa(l1,16,16,is,_n),bi.name="DFG_LUT",bi.minFilter=cn,bi.magFilter=cn,bi.wrapS=ui,bi.wrapT=ui,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var zc=class{constructor(e={}){let{canvas:t=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=d,g=new Set([ic,nc,tc]),p=new Set([xn,ei,Er,Es,Kl,Ql]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,L=null,P=null,F=null,G=null;this._outputColorSpace=ln;let k=0,O=0,Y=null,q=-1,J=null,ae=new pt,fe=new pt,Ke=null,Q=new Xe(0),Te=0,Re=t.width,Ue=t.height,we=1,Ye=null,Pt=null,Be=new pt(0,0,Re,Ue),ct=new pt(0,0,Re,Ue),xt=!1,nt=new Zi,Yt=new bl,Tt=!1,Dn=!1,_t=new at,qn=new U,$t=new pt,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Un(){return Y===null?we:1}let z=n;function On(b,B){return t.getContext(b,B)}let vt,yt,pe,Ft,ke,We,R,M,H,ne,ee,he,me,j,K,ue,Ce,N,Z,ie,ce,_e,Me;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Se,!1),z===null){let B="webgl2";if(z=On(B,b),z===null)throw On(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(b){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Oe("WebGLRenderer: "+b.message),b}function ze(){vt=new yv(z),vt.init(),ce=new n1(z,vt),yt=new cv(z,vt,e,ce),pe=new e1(z,vt),yt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),P=z.createFramebuffer(),F=z.createFramebuffer(),G=z.createFramebuffer(),Ft=new bv(z),ke=new zy,We=new t1(z,vt,pe,ke,yt,ce,Ft),R=new vv(E),M=new S0(z),_e=new ov(z,M),H=new Mv(z,M,Ft,_e),ne=new wv(z,H,M,_e,Ft),N=new Tv(z,yt,We),K=new hv(ke),ee=new ky(E,R,vt,yt,_e,K),he=new a1(E,ke),me=new Vy,j=new $y(vt),Ce=new av(E,R,pe,ne,m,o),ue=new Qy(E,ne,yt),Me=new o1(z,Ft,yt,pe),Z=new lv(z,vt,Ft),ie=new Sv(z,vt,Ft),Ft.programs=ee.programs,E.capabilities=yt,E.extensions=vt,E.properties=ke,E.renderLists=me,E.shadowMap=ue,E.state=pe,E.info=Ft}_!==xn&&(D=new Ev(_,t.width,t.height,l,s,r));let se=new Yu(E,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=vt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=vt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(b){b===void 0||b===we||(we=b,this.setSize(Re,Ue,!1))},this.getSize=function(b){return b.set(Re,Ue)},this.setSize=function(b,B,$=!0){if(se.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=b,Ue=B,t.width=Math.floor(b*we),t.height=Math.floor(B*we),$===!0&&(t.style.width=b+"px",t.style.height=B+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(Re*we,Ue*we).floor()},this.setDrawingBufferSize=function(b,B,$){Re=b,Ue=B,we=$,t.width=Math.floor(b*$),t.height=Math.floor(B*$),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(_===xn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ae)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,B,$,W){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,B,$,W),pe.viewport(ae.copy(Be).multiplyScalar(Un()).round())},this.getScissor=function(b){return b.copy(ct)},this.setScissor=function(b,B,$,W){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,B,$,W),pe.scissor(fe.copy(ct).multiplyScalar(Un()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(b){pe.setScissorTest(xt=b)},this.setOpaqueSort=function(b){Ye=b},this.setTransparentSort=function(b){Pt=b},this.getClearColor=function(b){return b.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,$=!0){let W=0;if(b){let X=!1;if(Y!==null){let ge=Y.texture.format;X=g.has(ge)}if(X){let ge=Y.texture.type,Pe=p.has(ge),xe=Ce.getClearColor(),Ae=Ce.getClearAlpha(),Ne=xe.r,Ge=xe.g,it=xe.b;Pe?(v[0]=Ne,v[1]=Ge,v[2]=it,v[3]=Ae,z.clearBufferuiv(z.COLOR,0,v)):(w[0]=Ne,w[1]=Ge,w[2]=it,w[3]=Ae,z.clearBufferiv(z.COLOR,0,w))}else W|=z.COLOR_BUFFER_BIT}B&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),D!==null&&D.dispose(),Ce.dispose(),me.dispose(),j.dispose(),We.dispose(),ke.dispose(),R.dispose(),ne.dispose(),H.dispose(),_e.dispose(),Me.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ud),se.removeEventListener("sessionend",Od),hs.stop()};function Je(b){b.preventDefault(),la("WebGLRenderer: Context Lost."),C=!0}function De(){la("WebGLRenderer: Context Restored."),C=!1;let b=Ft.autoReset,B=ue.enabled,$=ue.autoUpdate,W=ue.needsUpdate,X=ue.type;ze(),Ft.autoReset=b,ue.enabled=B,ue.autoUpdate=$,ue.needsUpdate=W,ue.type=X}function Se(b){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ze(b){let B=b.target;B.removeEventListener("dispose",Ze),It(B)}function It(b){Xn(b),ke.remove(b)}function Xn(b){let B=ke.get(b).programs;B!==void 0&&(B.forEach(function($){ee.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,$,W,X,ge){B===null&&(B=Sn);let Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=cg(b,B,$,W,X);pe.setMaterial(W,Pe);let Ae=$.index,Ne=1;if(W.wireframe===!0){if(Ae=H.getWireframeAttribute($),Ae===void 0)return;Ne=2}let Ge=$.drawRange,it=$.attributes.position,Le=Ge.start*Ne,et=(Ge.start+Ge.count)*Ne;ge!==null&&(Le=Math.max(Le,ge.start*Ne),et=Math.min(et,(ge.start+ge.count)*Ne)),Ae!==null?(Le=Math.max(Le,0),et=Math.min(et,Ae.count)):it!=null&&(Le=Math.max(Le,0),et=Math.min(et,it.count));let wt=et-Le;if(wt<0||wt===1/0)return;_e.setup(X,W,xe,$,Ae);let ft,ut=Z;if(Ae!==null&&(ft=M.get(Ae),ut=ie,ut.setIndex(ft)),X.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*Un()),ut.setMode(z.LINES)):ut.setMode(z.TRIANGLES);else if(X.isLine){let jt=W.linewidth;jt===void 0&&(jt=1),pe.setLineWidth(jt*Un()),X.isLineSegments?ut.setMode(z.LINES):X.isLineLoop?ut.setMode(z.LINE_LOOP):ut.setMode(z.LINE_STRIP)}else X.isPoints?ut.setMode(z.POINTS):X.isSprite&&ut.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let jt=X._multiDrawStarts,Ie=X._multiDrawCounts,an=X._multiDrawCount,ot=Ae?M.get(Ae).bytesPerElement:1,us=ke.get(W).currentProgram.getUniforms();for(let Kt=0;Kt<an;Kt++)us.setValue(z,"_gl_DrawID",Kt),ut.render(jt[Kt]/ot,Ie[Kt])}else if(X.isInstancedMesh)ut.renderInstances(Le,wt,X.count);else if($.isInstancedBufferGeometry){let jt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ie=Math.min($.instanceCount,jt);ut.renderInstances(Le,wt,Ie)}else ut.render(Le,wt)};function Nd(b,B,$,W){L!==null&&b.isNodeMaterial&&L.setObject(W,b),Tt===!0&&K.setState(b,$,!1),b.transparent===!0&&b.side===Wt&&b.forceSinglePass===!1?(b.side=Jt,b.needsUpdate=!0,Wr(b,B,W),b.side=ts,b.needsUpdate=!0,Wr(b,B,W),b.side=Wt):Wr(b,B,W)}this.compile=function(b,B,$=null){$===null&&($=b),L!==null&&L.renderStart(b,B,$),S=j.get($),S.init(B),T.push(S),$.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),b!==$&&b.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Dn=this.localClippingEnabled,Tt=K.init(this.clippingPlanes,Dn),Tt===!0&&K.setGlobalState(this.clippingPlanes,B),L!==null&&ue.render(S.state.shadowsArray,$,B);let W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ge=X.material;if(ge)if(Array.isArray(ge))for(let Pe=0;Pe<ge.length;Pe++){let xe=ge[Pe];Nd(xe,$,B,X),W.add(xe)}else Nd(ge,$,B,X),W.add(ge)}),S=T.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(b,B,$=null){let W=this.compile(b,B,$);return new Promise(X=>{function ge(){if(W.forEach(function(Pe){let Ae=ke.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&W.delete(Pe)}),W.size===0){X(b);return}setTimeout(ge,10)}vt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let dh=null;function og(b){dh&&dh(b)}function Ud(){hs.stop()}function Od(){hs.start()}let hs=new Kp;hs.setAnimationLoop(og),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(b){dh=b,se.setAnimationLoop(b),b===null?hs.stop():hs.start()},se.addEventListener("sessionstart",Ud),se.addEventListener("sessionend",Od),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(b,B);let $=se.enabled===!0&&se.isPresenting===!0,W=D!==null&&(Y===null||$)&&D.begin(E,Y);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,B,Y),S=j.get(b,T.length),S.init(B),S.state.textureUnits=We.getTextureUnits(),T.push(S),_t.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Yt.setFromArrayCamera(B):nt.setFromProjectionMatrix(_t,Bn,B.reversedDepth),Dn=this.localClippingEnabled,Tt=K.init(this.clippingPlanes,Dn),A=me.get(b,x.length),A.init(),x.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Pe=E.xr.getDepthSensingMesh();Pe!==null&&fh(Pe,B,-1/0,E.sortObjects)}fh(b,B,0,E.sortObjects),A.finish(),L!==null&&L.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(Ye,Pt),Nn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Nn&&Ce.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&K.beginShadows();let X=S.state.shadowsArray;if(ue.render(X,b,B),Tt===!0&&K.endShadows(),(W&&D.hasRenderPass())===!1){let Pe=A.opaque,xe=A.transmissive;if(S.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(xe.length>0)for(let Ne=0,Ge=Ae.length;Ne<Ge;Ne++){let it=Ae[Ne];Bd(Pe,xe,b,it)}Nn&&Ce.render(b);for(let Ne=0,Ge=Ae.length;Ne<Ge;Ne++){let it=Ae[Ne];Fd(A,b,it,it.viewport)}}else xe.length>0&&Bd(Pe,xe,b,B),Nn&&Ce.render(b),Fd(A,b,B)}Y!==null&&O===0&&(We.updateMultisampleRenderTarget(Y),We.updateRenderTargetMipmap(Y)),W&&D.end(E),b.isScene===!0&&b.onAfterRender(E,b,B),_e.resetDefaultState(),q=-1,J=null,T.pop(),T.length>0?(S=T[T.length-1],We.setTextureUnits(S.state.textureUnits),Tt===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,L!==null&&L.renderEnd()};function fh(b,B,$,W){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Pe=B.isArrayCamera?Yt:nt;if(!b.frustumCulled||b.intersectsFrustum(Pe)){W&&$t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);let xe=ne.update(b),Ae=b.material;Ae.visible&&A.push(b,xe,Ae,$,$t.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let Pe=B.isArrayCamera?Yt:nt;if(!b.frustumCulled||b.intersectsFrustum(Pe)){let xe=ne.update(b),Ae=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$t.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),$t.copy(xe.boundingSphere.center)),$t.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(Ae)){let Ne=xe.groups;for(let Ge=0,it=Ne.length;Ge<it;Ge++){let Le=Ne[Ge],et=Ae[Le.materialIndex];et&&et.visible&&A.push(b,xe,et,$,$t.z,Le,B)}}else Ae.visible&&A.push(b,xe,Ae,$,$t.z,null,B)}}}let ge=b.children;for(let Pe=0,xe=ge.length;Pe<xe;Pe++)fh(ge[Pe],B,$,W)}function Fd(b,B,$,W){let{opaque:X,transmissive:ge,transparent:Pe}=b;S.setupLightsView($),Tt===!0&&K.setGlobalState(E.clippingPlanes,$),W&&pe.viewport(ae.copy(W)),X.length>0&&yo(X,B,$),ge.length>0&&yo(ge,B,$),Pe.length>0&&yo(Pe,B,$),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Bd(b,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Le=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new nn(1,1,{generateMipmaps:!0,type:Le?_n:xn,minFilter:As,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ge=S.state.transmissionRenderTarget[W.id],Pe=W.viewport||ae;ge.setSize(Pe.z*E.transmissionResolutionScale,Pe.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),Ae=E.getActiveCubeFace(),Ne=E.getActiveMipmapLevel();E.setRenderTarget(ge),E.getClearColor(Q),Te=E.getClearAlpha(),Te<1&&E.setClearColor(16777215,.5),E.clear(),Nn&&Ce.render($);let Ge=E.toneMapping;E.toneMapping=Mi;let it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Tt===!0&&K.setGlobalState(E.clippingPlanes,W),yo(b,$,W),We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,wt=B.length;et<wt;et++){let ft=B[et],{object:ut,geometry:jt,material:Ie,group:an}=ft;if(Ie.side===Wt&&ut.layers.test(W.layers)){let ot=Ie.side;Ie.side=Jt,Ie.needsUpdate=!0,kd(ut,$,W,jt,Ie,an),Ie.side=ot,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge))}E.setRenderTarget(xe,Ae,Ne),E.setClearColor(Q,Te),it!==void 0&&(W.viewport=it),E.toneMapping=Ge}function yo(b,B,$){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ge=b.length;X<ge;X++){let Pe=b[X],{object:xe,geometry:Ae,group:Ne}=Pe,Ge=Pe.material;Ge.allowOverride===!0&&W!==null&&(Ge=W),xe.layers.test($.layers)&&kd(xe,B,$,Ae,Ge,Ne)}}function kd(b,B,$,W,X,ge){L!==null&&X.isNodeMaterial&&L.setObject(b,X),b.onBeforeRender(E,B,$,W,X,ge),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(E,B,$,W,b,ge),X.transparent===!0&&X.side===Wt&&X.forceSinglePass===!1?(X.side=Jt,X.needsUpdate=!0,E.renderBufferDirect($,B,W,X,b,ge),X.side=ts,X.needsUpdate=!0,E.renderBufferDirect($,B,W,X,b,ge),X.side=Wt):E.renderBufferDirect($,B,W,X,b,ge),b.onAfterRender(E,B,$,W,X,ge)}function zd(b){let B=0;for(let $ of b)$.texture!==null&&B++;return B}function Wr(b,B,$){B.isScene!==!0&&(B=Sn);let W=ke.get(b),X=S.state.lights,ge=S.state.shadowsArray,Pe=X.state.version,xe=ee.getParameters(b,X.state,ge,B,$,S.state.lightProbeGridArray),Ae=ee.getProgramCacheKey(xe),Ne=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Ge=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=R.get(b.envMap||W.environment,Ge),W.envMapRotation=W.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",Ze),Ne=new Map,W.programs=Ne,W.programVariants=new Map);let it=Ne.get(Ae);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===Pe)return Vd(b,xe),it}else xe.uniforms=ee.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,$,xe),b.onBeforeCompile(xe,E),it=ee.acquireProgram(xe,Ae),Ne.set(Ae,it),W.uniforms=xe.uniforms;let Le=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=K.uniform),Vd(b,xe),W.needsLights=ug(b),W.lightsStateVersion=Pe,W.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=zd(S.state.lightProbeGridArray),W.currentProgram=it,W.uniformsList=null,it}function lg(b,B,$,W,X){let ge=ke.get(b),Pe=ge.currentProgram.id+","+W+","+X,xe=ge.programVariants.get(Pe);return xe===void 0?(xe=Wr(b,B,$),ge.programVariants.set(Pe,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=W,ge.toneMapping=X),xe}function Gd(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=Cr.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Vd(b,B){let $=ke.get(b);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function cg(b,B,$,W,X){B.isScene!==!0&&(B=Sn),We.resetTextureUnits();let ge=B.fog,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,xe=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:st.workingColorSpace,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ne=R.get(W.envMap||Pe,Ae),Ge=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,it=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!$.morphAttributes.position,et=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color,ft=Mi;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ft=E.toneMapping);let ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,jt=ut!==void 0?ut.length:0,Ie=ke.get(W),an=S.state.lights;if(Tt===!0&&(Dn===!0||b!==J)){let mt=b===J&&W.id===q;K.setState(W,b,mt)}let ot=!1,us=!1;W.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==an.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==Ne||W.fog===!0&&Ie.fog!==ge||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==K.numPlanes||Ie.numIntersection!==K.numIntersection)||Ie.vertexAlphas!==Ge||Ie.vertexTangents!==it||Ie.morphTargets!==Le||Ie.morphNormals!==et||Ie.morphColors!==wt||Ie.morphTargetsCount!==jt||Ie.numLightProbeGrids!==zd(S.state.lightProbeGridArray)?ot=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==ft)&&(us=!0):(ot=!0,Ie.__version=W.version);let Kt=Ie.currentProgram;(ot===!0||us===!0)&&(Kt=us===!0?lg(W,B,X,xe,ft):Wr(W,B,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Kt,Ie));let Mo=!1,Hi=!1,ds=!1,rt=Kt.getUniforms(),Vt=Ie.uniforms;if(pe.useProgram(Kt.program)&&(Mo=!0,Hi=!0,ds=!0),W.id!==q&&(q=W.id,Hi=!0),Mo||J!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),rt.setValue(z,"projectionMatrix",b.projectionMatrix),rt.setValue(z,"viewMatrix",b.matrixWorldInverse);let Bt=rt.map.cameraPosition;Bt!==void 0&&Bt.setValue(z,qn.setFromMatrixPosition(b.matrixWorld)),yt.logarithmicDepthBuffer&&rt.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&rt.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,Hi=!0,ds=!0)}if(Ie.needsLights&&(an.state.sunShadowMap.length>0&&rt.setValue(z,"sunShadowMap",an.state.sunShadowMap,We),an.state.directionalShadowMap.length>0&&rt.setValue(z,"directionalShadowMap",an.state.directionalShadowMap,We),an.state.spotShadowMap.length>0&&rt.setValue(z,"spotShadowMap",an.state.spotShadowMap,We),an.state.pointShadowMap.length>0&&rt.setValue(z,"pointShadowMap",an.state.pointShadowMap,We)),X.isSkinnedMesh){rt.setOptional(z,X,"bindMatrix"),rt.setOptional(z,X,"bindMatrixInverse");let mt=X.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),rt.setValue(z,"boneTexture",mt.boneTexture,We))}X.isBatchedMesh&&(rt.setOptional(z,X,"batchingTexture"),rt.setValue(z,"batchingTexture",X._matricesTexture,We),rt.setOptional(z,X,"batchingIdTexture"),rt.setValue(z,"batchingIdTexture",X._indirectTexture,We),rt.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&rt.setValue(z,"batchingColorTexture",X._colorsTexture,We));let Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&N.update(X,$,Kt),(Hi||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,rt.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Vt.envMapIntensity.value=B.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=c1()),Hi){if(rt.setValue(z,"toneMappingExposure",E.toneMappingExposure),Ie.needsLights&&hg(Vt,ds),ge&&W.fog===!0&&he.refreshFogUniforms(Vt,ge),he.refreshMaterialUniforms(Vt,W,we,Ue,S.state.transmissionRenderTarget[b.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let mt=y,Bt=0;for(let li of S.state.lightProbeGridArray)li.texture!==null&&(mt.textures[Bt]=li.texture,mt.min[Bt]=li.boundingBox.min,mt.max[Bt]=li.boundingBox.max,mt.resolution[Bt]=li.resolution,mt.intensity[Bt]=li.intensity,Bt++);for(let li in mt)mt[li].length=Bt;Vt.probesSH.value=mt.textures,Vt.probesMin.value=mt.min,Vt.probesMax.value=mt.max,Vt.probesResolution.value=mt.resolution,Vt.probesIntensity.value=mt.intensity}Cr.upload(z,Gd(Ie),Vt,We)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cr.upload(z,Gd(Ie),Vt,We),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&rt.setValue(z,"center",X.center),rt.setValue(z,"modelViewMatrix",X.modelViewMatrix),rt.setValue(z,"normalMatrix",X.normalMatrix),rt.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let mt=W.uniformsGroups;for(let Bt=0,li=mt.length;Bt<li;Bt++){let Wd=mt[Bt];Me.update(Wd,Kt),Me.bind(Wd,Kt)}}return Kt}function hg(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function ug(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,B,$){let W=ke.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=B,ke.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let $=ke.get(b);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,$=0){Y=b,k=B,O=$;let W=null,X=!1,ge=!1;if(b){let xe=ke.get(b);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,xe.__webglFramebuffer),ae.copy(b.viewport),fe.copy(b.scissor),Ke=b.scissorTest,pe.viewport(ae),pe.scissor(fe),pe.setScissorTest(Ke),q=-1;return}else if(xe.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(xe.__hasExternalTextures)We.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ge=b.depthTexture;if(xe.__boundDepthTexture!==Ge){if(Ge!==null&&ke.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}let Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ge=!0);let Ne=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?W=Ne[B][$]:W=Ne[B],X=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?W=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[$]:W=Ne,ae.copy(b.viewport),fe.copy(b.scissor),Ke=b.scissorTest}else ae.copy(Be).multiplyScalar(we).round(),fe.copy(ct).multiplyScalar(we).round(),Ke=xt;if($!==0&&(W=P),pe.bindFramebuffer(z.FRAMEBUFFER,W)&&pe.drawBuffers(b,W),pe.viewport(ae),pe.scissor(fe),pe.setScissorTest(Ke),X){let xe=ke.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,$)}else if(ge){let xe=B;for(let Ae=0;Ae<b.textures.length;Ae++){let Ne=ke.get(b.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,$,xe)}}else if(b!==null&&$!==0){let xe=ke.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,$)}q=-1};function Hd(b){let B=ke.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=yt.textureFormatReadable(b.format),B.__typeReadable=yt.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,$,W,X,ge,Pe,xe=0){if(!(b&&b.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ne=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ae);try{let Ge=b.textures[xe],it=Ge.format,Le=Ge.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let et=Hd(Ge);if(et.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-W&&$>=0&&$<=b.height-X&&z.readPixels(B,$,W,X,ce.convert(it),ce.convert(Le),ge)}finally{pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(b,B,$,W,X,ge,Pe,xe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=b.width-W&&$>=0&&$<=b.height-X){let Ne=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ae);let Ge=b.textures[xe],it=Ge.format,Le=Ge.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let et=Hd(Ge);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(B,$,W,X,ce.convert(it),ce.convert(Le),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ne);let ft=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _p(z,ft,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(wt),z.deleteSync(ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,$=0){let W=Math.pow(2,-$),X=Math.floor(b.image.width*W),ge=Math.floor(b.image.height*W),Pe=B!==null?B.x:0,xe=B!==null?B.y:0;We.setTexture2D(b,0),pe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Pe,xe,X,ge),pe.unbindTexture()},this.copyTextureToTexture=function(b,B,$=null,W=null,X=0,ge=0){let Pe,xe,Ae,Ne,Ge,it,Le,et,wt,ft=b.isCompressedTexture?b.mipmaps[ge]:b.image;if($!==null)Pe=$.max.x-$.min.x,xe=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,Ne=$.min.x,Ge=$.min.y,it=$.isBox3?$.min.z:0;else{let rt=Math.pow(2,-X);Pe=Math.floor(b.width*rt),xe=Math.floor(b.height*rt),b.isDataArrayTexture?Ae=ft.depth:b.isData3DTexture?Ae=Math.floor(ft.depth*rt):Ae=1,Ne=0,Ge=0,it=0}W!==null?(Le=W.x,et=W.y,wt=W.z):(Le=0,et=0,wt=0);let ut=ce.convert(B.format),jt=ce.convert(B.type),Ie;B.isData3DTexture?(We.setTexture3D(B,0),Ie=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(We.setTexture2DArray(B,0),Ie=z.TEXTURE_2D_ARRAY):(We.setTexture2D(B,0),Ie=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let an=pe.getParameter(z.UNPACK_ROW_LENGTH),ot=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),us=pe.getParameter(z.UNPACK_SKIP_PIXELS),Kt=pe.getParameter(z.UNPACK_SKIP_ROWS),Mo=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,ft.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ft.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ne),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,it);let Hi=b.isDataArrayTexture||b.isData3DTexture,ds=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let rt=ke.get(b),Vt=ke.get(B),Yn=ke.get(rt.__renderTarget),mt=ke.get(Vt.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Yn.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Bt=0;Bt<Ae;Bt++)Hi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,X,it+Bt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(B).__webglTexture,ge,wt+Bt)),z.blitFramebuffer(Ne,Ge,Ne+Pe,Ge+xe,Le,et,Le+Pe,et+xe,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||ke.has(b)){let rt=ke.get(b),Vt=ke.get(B);pe.bindFramebuffer(z.READ_FRAMEBUFFER,F),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Yn=0;Yn<Ae;Yn++)Hi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.__webglTexture,X,it+Yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rt.__webglTexture,X),ds?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.__webglTexture,ge,wt+Yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Vt.__webglTexture,ge),X!==0?z.blitFramebuffer(Ne,Ge,Ne+Pe,Ge+xe,Le,et,Le+Pe,et+xe,z.COLOR_BUFFER_BIT,z.NEAREST):ds?z.copyTexSubImage3D(Ie,ge,Le,et,wt+Yn,Ne,Ge,Pe,xe):z.copyTexSubImage2D(Ie,ge,Le,et,Ne,Ge,Pe,xe);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ds?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Ie,ge,Le,et,wt,Pe,xe,Ae,ut,jt,ft.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,ge,Le,et,wt,ft.width,ft.height,Ae,ut,ft.data):z.texSubImage3D(Ie,ge,Le,et,wt,Pe,xe,Ae,ut,jt,ft):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,Le,et,Pe,xe,ut,jt,ft.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,Le,et,ft.width,ft.height,ut,ft.data):z.texSubImage2D(z.TEXTURE_2D,ge,Le,et,Pe,xe,ut,jt,ft);pe.pixelStorei(z.UNPACK_ROW_LENGTH,an),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ot),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,us),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,Mo),ge===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ie),pe.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){k=0,O=0,Y=null,pe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Qa=new U;function zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;Qa.copy(e),Qa[n]=0,Qa.normalize();let c=.5*a/(a+l),h=1-Qa.angleTo(i)/o;return Math.sign(Qa[t])===1?h*c:l/(a+l)+c+c*(1-h)}var Hc=class i extends Ht{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,_=new U,g=.5/a;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(o.fromArray(f,p),c.copy(o),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(o.x)+c.x*r,f[p+1]=h.y*Math.sign(o.y)+c.y*r,f[p+2]=h.z*Math.sign(o.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[v+0]=zn(_,c,"z","y",r,n),d[v+1]=1-zn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-zn(_,c,"z","y",r,n),d[v+1]=1-zn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-zn(_,c,"x","z",r,e),d[v+1]=zn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-zn(_,c,"x","z",r,e),d[v+1]=1-zn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-zn(_,c,"x","y",r,e),d[v+1]=1-zn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=zn(_,c,"x","y",r,e),d[v+1]=1-zn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Wc=class extends $i{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ht;e.deleteAttribute("uv");let t=new yi({side:Jt}),n=new yi,s=new es(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ve(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ji(e,n,6),l=new Et;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let o=new ve(e,Lr(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let c=new ve(e,Lr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ve(e,Lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ve(e,Lr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ve(e,Lr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new ve(e,Lr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lr(i){return new Na({color:0,emissive:16777215,emissiveIntensity:i})}var dn=[0,1,0,-1],fn=[-1,0,1,0],u1=4,ni=.22,te={vide:0,mur:1,sol:2,sortie:3,porte:4,pont:5,asc:6,fleche:7,tele:8,laser:9,recep:10,miroir:11,present:12,passe:13,silence:14,fragile:15,fosse:16,plaque:17,levier:18,ordre:19,duo:20},d1={" ":{k:"vide"},"#":{k:"mur"},".":{k:"sol"},S:{k:"sol",dep:1},E:{k:"sortie"},o:{k:"sol",caisse:1},"*":{k:"sol",cristal:1},"~":{k:"silence"},",":{k:"fragile"},_:{k:"fosse"},"^":{k:"fleche",d:0},">":{k:"fleche",d:1},v:{k:"fleche",d:2},"<":{k:"fleche",d:3},"/":{k:"miroir",m:0},"\\":{k:"miroir",m:1},1:{k:"sol",h:1},"=":{k:"sol",h:.5},N:{k:"present"},P:{k:"passe"}},qc="abcdfgh",wi=i=>{let e=0;for(let t of i||"")e|=1<<qc.indexOf(t);return e};function Rs(i){let e=i.map.length,t=Math.max(...i.map.map(r=>r.length)),n=t*e,s={L:i,W:t,H:e,n,T:i.t,k:new Uint8Array(n),d:new Uint8Array(n),h:new Float32Array(n),def:Array(n),bit:new Int8Array(n).fill(-1),dep:-1,caisses:[],cristaux:[],ouvrants:[],fragiles:[],fosses:[],miroirs:[],lasers:[],recep:[],plaques:[],minut:[],ordres:{},duos:{},tele:{},plats:[],gardes:[],per:1};for(let r=0;r<e;r++)for(let a=0;a<t;a++){let l=i.map[r][a]||" ",o=r*t+a,c=qc.indexOf(l.toLowerCase()),h=i.d?.[l]||d1[l]||(c>=0?l===qc[c]?{k:"plaque",c:l}:{k:"porte",c:qc[c]}:null);if(!h)throw Error("case inconnue \xAB "+l+" \xBB dans "+i.id);s.k[o]=te[h.k],s.def[o]=h,s.d[o]=h.d||0,s.h[o]=h.h||0;let f=u=>{s.bit[o]=u.length,u.push(o)};h.dep&&(s.dep=o),h.caisse&&s.caisses.push(o),h.cristal&&s.cristaux.push(o),(h.k==="porte"||h.k==="pont"||h.k==="asc")&&(f(s.ouvrants),h.ry&&(s.per=$u(s.per,h.ry[0]))),h.k==="fleche"&&h.c&&f(s.ouvrants),h.k==="fragile"&&f(s.fragiles),h.k==="fosse"&&f(s.fosses),h.k==="miroir"&&f(s.miroirs),h.k==="laser"&&s.lasers.push(o),h.k==="recep"&&s.recep.push(o),h.k==="plaque"&&(s.plaques.push(o),h.tps&&f(s.minut)),h.k==="ordre"&&((s.ordres[h.c]||=[])[h.i-1]=o),h.k==="duo"&&(s.duos[h.c]||=[]).push(o),h.k==="tele"&&(s.tele[h.p||"x"]||=[]).push(o)}s.duoL=Object.values(s.duos).flat(),s.ordL=Object.keys(s.ordres),s.jumeau={};for(let r of Object.values(s.tele))r.length===2&&(s.jumeau[r[0]]=r[1],s.jumeau[r[1]]=r[0]);for(let r of i.mv||[]){let a=r.p.map(([c,h])=>h*t+c),l=r.k||2,o=r.b??2;s.plats.push({ch:a,k:l,b:o,c:wi(r.c),cyc:2*((a.length-1)*l+o)}),r.c||(s.per=$u(s.per,s.plats.at(-1).cyc))}for(let r of i.gd||[])s.gardes.push({i:r.y*t+r.x,d:r.d,k:r.k||1}),s.per=$u(s.per,r.k||1);if(s.dep<0){if(!i.libre)throw Error("pas de d\xE9part : "+i.id);s.dep=0,s.sansDep=1}return s}var hm=(i,e)=>e?hm(e,i%e):i,$u=(i,e)=>i*e/hm(i,e);function um(i,e){let t=i.ch.length-1,n=e%i.cyc,s=i.cyc/2,r=n>=s;r&&(n-=s);let a=Math.max(0,Math.min(t,Math.floor((n-i.b)/i.k)+1)),l=n<i.b?0:a;return r?t-l:l}function Ai(i,e,t=!0){let n={t:0,n:e,j:t?e-1:-1,a:new Int16Array(e).fill(i.dep),viv:(1<<e)-1,cs:i.caisses.slice(),cri:(1<<i.cristaux.length)-1,lev:0,tim:i.minut.map(()=>0),ord:i.ordL.map(()=>0),duo:i.duoL.map(()=>9),ver:0,cas:0,comb:0,mir:0,ouv:0,pl:i.plats.map(s=>s.c?0:um(s,0)),gp:i.gardes.map(s=>s.i),gd:i.gardes.map(s=>s.d),can:0,fin:0};return i.miroirs.forEach((s,r)=>{i.def[s].m&&(n.mir|=1<<r)}),pm(i,n,null),n}function Vn(i){return{t:i.t,n:i.n,j:i.j,a:i.a.slice(),viv:i.viv,cs:i.cs.slice(),cri:i.cri,lev:i.lev,tim:i.tim.slice(),ord:i.ord.slice(),duo:i.duo.slice(),ver:i.ver,cas:i.cas,comb:i.comb,mir:i.mir,ouv:i.ouv,pl:i.pl.slice(),gp:i.gp.slice(),gd:i.gd.slice(),can:i.can,fin:i.fin}}var Gn=(i,e,t)=>i.k[t]===te.asc?e.ouv>>i.bit[t]&1:i.h[t],f1=(i,e,t)=>{for(let n=0;n<i.plats.length;n++)if(i.plats[n].ch[e.pl[n]]===t)return!0;return!1},dm=(i,e,t)=>(i.d[t]+(i.bit[t]>=0&&e.ouv>>i.bit[t]&1?2:0))%4;function Zu(i,e,t,n,s){switch(i.k[t]){case te.mur:case te.laser:case te.recep:case te.miroir:return!1;case te.vide:return f1(i,e,t);case te.porte:case te.pont:return!!(e.ouv>>i.bit[t]&1);case te.fosse:return!!(e.comb>>i.bit[t]&1)||s===2;case te.fragile:return!(e.cas>>i.bit[t]&1);case te.present:return s===1;case te.passe:return s===0;case te.fleche:return dm(i,e,t)!==(n+2)%4;case te.tele:case te.sortie:return s!==2}return!0}var Dr=(i,e,t)=>{let n=e%i.W+dn[t],s=(e/i.W|0)+fn[t];return n<0||s<0||n>=i.W||s>=i.H?-1:s*i.W+n};function ju(i,e,t,n){let s=e.a[t],r=Dr(i,s,n),a=t===e.j?1:0;if(r<0||i.k[s]===te.fleche&&dm(i,e,s)===(n+2)%4)return 0;if(i.k[r]===te.miroir)return Math.abs(Gn(i,e,s)-i.h[r])<=.5?3:0;if(!Zu(i,e,r,n,a)||Math.abs(Gn(i,e,s)-Gn(i,e,r))>.5)return 0;if(e.cs.includes(r)){let l=Dr(i,r,n);if(l<0||e.cs.includes(l)||!Zu(i,e,l,n,2)||Gn(i,e,r)!==Gn(i,e,l))return 0;for(let o=0;o<e.n;o++)if(e.viv>>o&1&&e.a[o]===l)return 0;return 2}return 1}var Ku=(i,e,t)=>{for(let n=0;n<e.n;n++)if(e.viv>>n&1&&e.a[n]===t)return!0;return e.cs.includes(t)},p1=(i,e)=>{let t=0;for(let n=0;n<i.n;n++)i.viv>>n&1&&i.a[n]===e&&t++;return t+(i.cs.includes(e)?1:0)};function fm(i,e,t,n){i.k[t]===te.fragile&&!(e.cas>>i.bit[t]&1)&&!Ku(i,e,t)&&(e.cas|=1<<i.bit[t],n?.push({e:"casse",i:t}))}function cm(i,e,t,n,s){let r=i.def[t];if(i.k[t]===te.levier&&(e.lev^=wi(r.c),s?.push({e:"levier",i:t,q:n})),i.k[t]===te.ordre){let a=i.ordL.indexOf(r.c),l=i.ordres[r.c].length;e.ord[a]<l&&(r.i===e.ord[a]+1?(e.ord[a]++,s?.push({e:"ordre",i:t,q:n,n:r.i})):(r.i>e.ord[a]+1||e.ord[a]>0&&r.i!==e.ord[a])&&(e.ord[a]=r.i===1?1:0,s?.push({e:"faux",i:t,q:n})))}if(i.k[t]===te.duo&&(e.duo[i.duoL.indexOf(t)]=0,s?.push({e:"duo",i:t,q:n})),n>=0){let a=i.cristaux.indexOf(t);a>=0&&e.cri>>a&1&&(e.cri^=1<<a,s?.push({e:"cristal",i:t,q:n}))}}function Qu(i,e){return i.lasers.map(t=>{let n=i.def[t],s=[t],r=t,a=n.d||0,l=-1;if(n.c&&(e.can&wi(n.c))!==wi(n.c)!=!!n.inv)return{pts:[t],fin:-1,coupe:1};for(let o=0;o<200;o++){let c=Dr(i,r,a);if(c<0)break;r=c,s.push(r);let h=i.k[r];if(h===te.recep){l=r;break}if(h===te.miroir){a=e.mir>>i.bit[r]&1?[3,2,1,0][a]:[1,0,3,2][a];continue}if(h===te.mur||h===te.laser||i.h[r]>=1||h===te.porte&&!(e.ouv>>i.bit[r]&1)||h===te.asc&&e.ouv>>i.bit[r]&1||Ku(i,e,r))break}return{pts:s,fin:l}})}function pm(i,e,t){let n=e.lev;for(let r of i.plaques){let a=i.def[r],l=p1(e,r)>=(a.n||1);if(a.tps){let o=i.bit[r];l?e.tim[o]=a.tps:e.tim[o]>0&&e.t>0&&e.tim[o]--,l=e.tim[o]>0}l&&(n|=wi(a.c))}if(i.ordL.forEach((r,a)=>{e.ord[a]===i.ordres[r].length&&(n|=wi(r))}),i.duoL.length){for(let r in i.duos){let a=i.duos[r],l=i.def[a[0]].w||0,o=wi(r);!(e.ver&o)&&a.every(c=>e.duo[i.duoL.indexOf(c)]<=l)&&(e.ver|=o,t?.push({e:"accord",i:a[0],l:a}))}for(let r=0;r<e.duo.length;r++)e.duo[r]=Math.min(9,e.duo[r]+1)}if(n|=e.ver,i.lasers.length){e.can=n|e.can&m1(i);for(let r of Qu(i,e))r.fin>=0&&(n|=wi(i.def[r.fin].c))}let s=e.can;e.can=n,t&&n!==s&&t.push({e:"canal",on:n&~s,off:s&~n});for(let r=0;r<i.ouvrants.length;r++){let a=i.ouvrants[r],l=i.def[a],o=!0;if(l.ry&&(o=(e.t+(l.ry[2]||0))%l.ry[0]<l.ry[1]),l.c){let h=wi(l.c);o=o&&(l.ou?!!(n&h):(n&h)===h)}l.inv&&(o=!o);let c=!!(e.ouv>>r&1);o!==c&&(!o&&(i.k[a]===te.porte||i.k[a]===te.pont)&&Ku(i,e,a)||(e.ouv^=1<<r,t?.push({e:o?"ouvre":"ferme",i:a})))}}var m1=i=>i.cr??=i.recep.reduce((e,t)=>e|wi(i.def[t].c),0);function Ju(i,e,t,n,s){e.viv>>t&1&&(e.viv&=~(1<<t),n?.push({e:"efface",q:t,i:e.a[t],pq:s}),fm(i,e,e.a[t],n),t===e.j&&(e.fin=-1))}function rs(i,e,t,n){let s=i.gardes.length?e.a.slice():null;for(let r=0;r<e.n;r++){let a=t[r];if(!(e.viv>>r&1)||a===void 0||a>3)continue;let l=ju(i,e,r,a),o=e.a[r];if(!l){n?.push({e:"bute",q:r,d:a,i:o});continue}let c=Dr(i,o,a);if(l===3){e.mir^=1<<i.bit[c],n?.push({e:"miroir",i:c,q:r,d:a});continue}if(l===2){let h=Dr(i,c,a),f=e.cs.indexOf(c);i.k[h]===te.fosse&&!(e.comb>>i.bit[h]&1)?(e.comb|=1<<i.bit[h],e.cs.splice(f,1),n?.push({e:"comble",i:h,de:c,q:r})):(e.cs[f]=h,cm(i,e,h,-1,n),n?.push({e:"pousse",i:h,de:c,q:r}))}if(e.a[r]=c,fm(i,e,o,n),i.k[c]===te.tele&&i.jumeau[c]!==void 0){let h=i.jumeau[c];e.a[r]=h,n?.push({e:"tele",q:r,de:c,i:h}),c=h}cm(i,e,c,r,n)}e.t++,i.plats.forEach((r,a)=>{let l=e.pl[a],o=l;if(r.c?e.t%r.k===0&&(o=Math.max(0,Math.min(r.ch.length-1,l+((e.can&r.c)===r.c?1:-1)))):o=um(r,e.t),o===l)return;let c=r.ch[l],h=r.ch[o];for(let u=0;u<e.n;u++)e.a[u]===c&&e.viv>>u&1&&(e.a[u]=h);let f=e.cs.indexOf(c);f>=0&&(e.cs[f]=h),e.pl[a]=o,n?.push({e:"plat",b:a,i:h,de:c})}),i.gardes.forEach((r,a)=>{if(e.t%r.k===0){let l=Dr(i,e.gp[a],e.gd[a]);if(l<0||e.cs.includes(l)||!Zu(i,e,l,e.gd[a],2)||i.k[l]===te.fosse||i.h[l]!==i.h[e.gp[a]])e.gd[a]=(e.gd[a]+2)%4,n?.push({e:"demitour",b:a});else{let o=e.gp[a];for(let c=0;c<e.n;c++)e.a[c]===o&&s[c]===l&&Ju(i,e,c,n,"garde");e.gp[a]=l}}for(let l=0;l<e.n;l++)e.a[l]===e.gp[a]&&Ju(i,e,l,n,"garde")});for(let r=0;r<e.n;r++)r!==e.j&&i.k[e.a[r]]===te.silence&&Ju(i,e,r,n,"silence");if(pm(i,e,n),!e.fin&&e.j>=0&&i.L.fin==="echo")for(let r=0;r<e.j;r++)e.viv>>r&1&&i.k[e.a[r]]===te.sortie&&!e.cri&&(e.fin=1,n?.push({e:"gagne",i:e.a[r],q:r}));else!e.fin&&e.j>=0&&i.k[e.a[e.j]]===te.sortie&&!e.cri&&(e.fin=1,n?.push({e:"gagne",i:e.a[e.j]}));return e}var eo=class{constructor(e){this.L=e,this.C=Rs(e),this.max=e.e,this.echos=[],this.relance()}relance(){this.s=Ai(this.C,this.echos.length+1),this.rec=[],this.etat="pret"}pas(e,t){if(this.etat==="gagne")return"gagne";this.etat="joue";let n=this.s.t;return this.rec.push(e),rs(this.C,this.s,[...this.echos.map(s=>s[n]??u1),e],t),this.s.fin===1?this.etat="gagne":this.s.fin===-1?this.etat="efface":this.s.t>=this.C.T?this.etat="temps":"joue"}boucle(){let e=this.etat!=="efface"&&this.echos.length<this.max&&this.rec.length>0;return e&&this.echos.push(this.rec.slice()),this.relance(),e}retire(){this.echos.pop(),this.relance()}zero(){this.echos=[],this.relance()}get actions(){return[...this.echos,this.rec].reduce((e,t)=>e+t.filter(n=>n<4).length,0)}};function ed(i,e){if(!Array.isArray(e)||!e.length||e.length>i.e+1)return{ok:!1};let t=new eo(i),n=[];for(let s=0;s<e.length;s++){let r=e[s],a=[t.s.a[t.s.j]];if(!r.length||r.length>i.t)return{ok:!1};let l="joue";for(let o of r){if(!(o>=0&&o<=4)||l!=="joue")return{ok:!1};l=t.pas(o),a.push(t.s.a[t.s.j])}if(n.push(a),l==="gagne")return{ok:s===e.length-1,echos:t.echos.length,actions:t.actions,pas:e.reduce((o,c)=>o+c.length,0),traj:n};if(l==="efface")return{ok:!1};if(!t.boucle())return{ok:!1}}return{ok:!1}}var as=i=>i.map(e=>e.join("").replace(/(\d)\1{2,}/g,(t,n)=>n+"x"+t.length+".")).join("|"),to=i=>i.split("|").map(e=>[...e.replace(/(\d)x(\d+)\./g,(t,n,s)=>n.repeat(Math.min(400,+s)))].map(Number));var Ls=[{ciel:["#1c3350","#070b18"],pierre:"#54657e",ac:"#5fe0ff",ac2:"#ffd08a",lum:"#cfe6ff",deco:"anneaux"},{ciel:["#4a2a4e","#120a1e"],pierre:"#6b5a78",ac:"#ff9ad5",ac2:"#8fd8ff",lum:"#ffe0ee",deco:"pendules"},{ciel:["#5a3d22","#160d0a"],pierre:"#8a715a",ac:"#ffb45a",ac2:"#79e6d0",lum:"#ffe3bd",deco:"ruines"},{ciel:["#0f4a4c","#04141b"],pierre:"#4b7276",ac:"#59ffd2",ac2:"#c7a2ff",lum:"#d2fff4",deco:"eclats"},{ciel:["#5b1f31","#16060f"],pierre:"#7d525d",ac:"#ff6f7f",ac2:"#8be0ff",lum:"#ffd6d6",deco:"inverse"},{ciel:["#39434d","#0b0e13"],pierre:"#87929c",ac:"#dfefff",ac2:"#9c8cff",lum:"#ffffff",deco:"monolithes"},{ciel:["#2f2470","#0a0722"],pierre:"#5f58a0",ac:"#a38bff",ac2:"#ffd35f",lum:"#ddd6ff",deco:"double"},{ciel:["#17523a","#05140f"],pierre:"#4f7a62",ac:"#9dff8a",ac2:"#ffa3c7",lum:"#e4ffd9",deco:"pendules"},{ciel:["#4c2114","#120605"],pierre:"#6e4a40",ac:"#ff8246",ac2:"#ffe08a",lum:"#ffcfae",deco:"chute"},{ciel:["#b39a72","#2c2140"],pierre:"#b9ab94",ac:"#fff1c4",ac2:"#78dfff",lum:"#fff4dc",deco:"origine"}],id={normal:["#4fd2ff","#ff7bd0","#ffc53d","#6dffab","#b392ff"],dalton:["#56b4e9","#e69f00","#f0e442","#ffffff","#cc79a7"]},ii={a:"#ffb52e",b:"#2fe3c9",c:"#ff5a86",d:"#a583ff",f:"#b5f03c",g:"#ff8a3c",h:"#e8f2ff"},io={veilleur:{cape:"#f1ead9",tete:"#1a2030",lueur:"#ffd98a",echarpe:"#ff8f4d",halo:5.2},cendre:{cape:"#59606c",tete:"#0e1116",lueur:"#ff6a5a",echarpe:"#c62f3b",halo:5.2},lagune:{cape:"#1f6f86",tete:"#07222b",lueur:"#8dffe6",echarpe:"#eafff8",halo:4},corail:{cape:"#ff8d7a",tete:"#3b1220",lueur:"#fff0a8",echarpe:"#7a2bd0",halo:6.2832},onyx:{cape:"#15171d",tete:"#000000",lueur:"#ffffff",echarpe:"#ffffff",halo:3.1416},aurore:{cape:"#7d5cff",tete:"#150b3a",lueur:"#6dffcf",echarpe:"#6dffcf",halo:6.2832},dore:{cape:"#e3a727",tete:"#3a2305",lueur:"#fff6d1",echarpe:"#7c1230",halo:6.2832},origine:{cape:"#ffffff",tete:"#ffffff",lueur:"#ffcf6a",echarpe:"#ffe9b0",halo:6.2832}},vn=.66,Gt=(i,e,t)=>new U(i,e,t),Ee=i=>new Xe(i),Ps=(i,e,t)=>i+(e-i)*t,Nt=(i,e,t,n)=>Ps(e,i,Math.exp(-t*n)),td=i=>i*i*(3-2*i);function xm(i,e,t){let n=document.createElement("canvas");n.width=n.height=i,e(n.getContext("2d"),i);let s=new xa(n);return s.colorSpace=ln,s.anisotropy=4,t&&(s.wrapS=s.wrapT=or),s}var Xc=(i,e,t,n,s,r=-Math.PI/2)=>{i.beginPath();for(let a=0;a<s;a++)i.lineTo(e+n*Math.cos(r+a*2*Math.PI/s),t+n*Math.sin(r+a*2*Math.PI/s));i.closePath()};function Ur(i,e,t,n,s){if(i.beginPath(),e==="a"||e===1)i.arc(t,n,s*.8,0,7);else if(e==="b"||e===2)Xc(i,t,n+s*.1,s,3);else if(e==="c"||e===3)Xc(i,t,n,s,4,Math.PI/4);else if(e==="d"||e===4)Xc(i,t,n,s,4);else if(e==="f"||e===5){let r=s*.32;i.rect(t-r,n-s*.9,2*r,s*1.8),i.rect(t-s*.9,n-r,s*1.8,2*r)}else if(e==="g")Xc(i,t,n,s,6);else for(let r=0;r<10;r++){let a=-Math.PI/2+r*Math.PI/5,l=r%2?s*.45:s;i.lineTo(t+l*Math.cos(a),n+l*Math.sin(a))}}var _m={},Ci=(i,e,t=128)=>_m[i]||=xm(t,e),no=i=>Ci("s"+i,(e,t)=>{e.fillStyle="#fff",Ur(e,i,t/2,t/2,t*.36),e.fill()}),mm=i=>Ci("n"+i,(e,t)=>{e.fillStyle="#fff",e.font=`700 ${t*.72}px Jura, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,t*.54)}),g1=i=>Ci("e"+i,(e,t)=>{e.strokeStyle="#fff",e.lineWidth=t*.07,Ur(e,i,t/2,t/2,t*.42),e.stroke(),e.fillStyle="#fff",e.font=`700 ${t*.38}px Jura, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,t*(i===2?.6:.53))}),gm=()=>Ci("rond",(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),x1=()=>Ci("ombre",(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(0,0,0,.75)"),t.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),Nr=i=>Ci("dalle"+i,(e,t)=>{e.fillStyle="#b9b9b9",e.fillRect(0,0,t,t);let n=i*97+5,s=()=>(n=n*16807%2147483647)/2147483647;for(let r=0;r<1600;r++)e.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.07})`,e.fillRect(s()*t,s()*t,1+s()*3,1+s()*3);if(e.strokeStyle="rgba(0,0,0,.42)",e.lineWidth=3,e.strokeRect(17,17,t-34,t-34),e.strokeStyle="rgba(255,255,255,.22)",e.lineWidth=1.5,e.strokeRect(19.5,19.5,t-38,t-38),i===1){e.strokeStyle="rgba(0,0,0,.3)",e.lineWidth=2;for(let r of[28,44])e.beginPath(),e.arc(t/2,t/2,r,s()*6,s()*6+4),e.stroke()}if(i===2&&(e.strokeStyle="rgba(0,0,0,.3)",e.lineWidth=2,e.beginPath(),e.moveTo(17,t*.6),e.lineTo(t*.4,t*.6),e.lineTo(t*.6,t*.4),e.lineTo(t-17,t*.4),e.stroke(),e.beginPath(),e.arc(t*.4,t*.6,4,0,7),e.stroke()),i===9){e.strokeStyle="rgba(0,0,0,.85)",e.lineWidth=4;for(let r=0;r<6;r++){let a=t/2+(s()-.5)*30,l=t/2+(s()-.5)*30,o=r*1.05+s()*.5;e.beginPath(),e.moveTo(a,l);for(let c=0;c<6;c++)o+=(s()-.5)*1.1,a+=Math.cos(o)*18,l+=Math.sin(o)*18,e.lineTo(a,l);e.stroke()}}},192),_1=()=>_m.chev||=xm(128,(i,e)=>{i.strokeStyle="#fff",i.lineWidth=13,i.lineJoin="round";for(let t of[.1,.6])i.beginPath(),i.moveTo(e*.22,e*(t+.3)),i.lineTo(e/2,e*(t+.06)),i.lineTo(e*.78,e*(t+.3)),i.stroke()},!0),vm="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,s=.5;for(int i=0;i<4;i++){a+=s*br(p);p=p*2.03+7.1;s*=.5;}return a;}",os={transparent:!0,depthWrite:!1,blending:Ar},Ei=(i,e,t={})=>new un({uniforms:{t:Is,...e},vertexShader:t.vert||"varying vec2 u;varying vec3 n,v,w;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform float t;varying vec2 u;varying vec3 n,v,w;${vm}${i}`,...os,...t.m}),Is={value:0},v1=i=>Ei("uniform vec3 c;uniform float o;void main(){float f=pow(max(0.,1.-abs(dot(normalize(n),normalize(v)))),1.6);float s=.75+.25*sin(w.y*70.-t*7.);gl_FragColor=vec4(c*(f*1.9+.38)*s,(f*.85+.34)*o);}",{c:{value:Ee(i)},o:{value:1}},{m:{blending:Qn,depthWrite:!0}}),nd=(i,e=1,t=0)=>Ei(`uniform vec3 c;uniform float f;void main(){float a=${t?"smoothstep(0.,.5,u.y)*pow(max(0.,1.-u.y),.8)":"pow(max(0.,1.-u.y),1.7)"}*(.55+.45*fb(vec2(u.x*14.,u.y*2.-t*.12)));float b=pow(abs(dot(normalize(n),normalize(v))),1.5);gl_FragColor=vec4(c*a*b*f,1.);}`,{c:{value:Ee(i)},f:{value:e}},{m:{side:Wt}}),Yc=class{constructor(e,t={}){this.op=t,this.R=new zc({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.photo}),this.R.shadowMap.enabled=!0,this.R.shadowMap.type=Ts,this.R.info.autoReset=!0,e.addEventListener("webglcontextlost",s=>s.preventDefault()),this.S=new $i,this.cam=new tn(22,1,1,160),this.yaw=.5,this.pit=.86,this.yaw0=.5,this.pit0=.86,this.dist=22,this.centre=Gt(0,0,0),this.zoom=1,this.secousse=0,this.disto=0,this.eclat=0;let n=new Rr(this.R);this.S.environment=n.fromScene(new Wc,.04).texture,this.S.environmentIntensity=.28,this.hemi=new Oa("#fff","#000",1.1),this.sol=new ka("#fff",2.6),this.sol.position.set(-6,12,5),this.sol.castShadow=!0,this.sol.shadow.bias=-6e-4,this.sol.shadow.normalBias=.03,this.sol.shadow.radius=5,this.lj=new es("#fff",.7,3.6,1.6),this.ls=new es("#fff",7,6,1.7),this.S.add(this.hemi,this.sol,this.sol.target,this.lj,this.ls),this.fond=new At,this.niv=new At,this.vie=new At,this.S.add(this.fond,this.niv,this.vie),this.ciel(),this.poussiere(),this.fx(),this.post(),this.qualite(t.qualite??2),this.pal=id.normal,this.tenue="veilleur",this.acteurs=[],this.marges=[120,0,170,0],this.monde(0)}qualite(e){this.q=e,this.R.setPixelRatio(Math.min(devicePixelRatio||1,[1,1.5,2][e])),this.sol.castShadow=e>0;let t=e===2?2048:1024;this.sol.shadow.mapSize.set(t,t),this.sol.shadow.map?.dispose(),this.sol.shadow.map=null,this.taille()}taille(){let e=this.R.domElement,t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight;this.w=t,this.h=n,this.R.setSize(t,n,!1),this.cam.aspect=t/n;let s=this.R.domElement.width,r=this.R.domElement.height;if(this.rt)for(let l of[this.rt,...this.rb])l.dispose();this.rt=new nn(s,r,{type:_n,samples:this.q>1?4:this.q?2:0});let a=l=>new nn(Math.max(2,s/l|0),Math.max(2,r/l|0),{type:_n,depthBuffer:!1});this.rb=[a(4),a(4),a(12),a(12)],this.cadre()}ciel(){this.uc={a:{value:Ee("#123")},b:{value:Ee("#000")},c:{value:Ee("#5ef")},k:{value:1}};let e=Ei("uniform vec3 a,b,c;uniform float k;varying vec2 q;void main(){vec2 p=q;float y=p.y*.5+.5;vec3 o=mix(b,a,smoothstep(.0,1.,y+.12*sin(p.x*2.)));float d=length(p*vec2(.85,1.)-vec2(.12,.28));o+=c*.16*exp(-d*2.4);float f=fb(p*vec2(1.6,2.6)+vec2(t*.012,-t*.008));o*=.72+.62*f;o+=a*.35*smoothstep(.55,.9,fb(p*3.+f*2.-t*.01));float r=abs(length(p-vec2(.1,.22))-.62);o+=c*.05*smoothstep(.012,.0,r);float r2=abs(length(p-vec2(.1,.22))-.86);o+=c*.03*smoothstep(.006,.0,r2);gl_FragColor=vec4(o*k,1.);}",this.uc,{vert:"varying vec2 q;varying vec2 u;varying vec3 n,v,w;void main(){q=position.xy;u=uv;n=v=w=vec3(0.);gl_Position=vec4(position.xy,.9999,1.);}",m:{blending:Bi,depthTest:!1,transparent:!1}}),t=new ve(new Fi(2,2),e);t.frustumCulled=!1,t.renderOrder=-10,this.S.add(t)}monde(e){if(this.im===e)return;this.im=e;let t=this.M=Ls[e];this.uc.a.value.set(t.ciel[0]),this.uc.b.value.set(t.ciel[1]),this.uc.c.value.set(t.ac),this.hemi.color.set(t.lum),this.hemi.groundColor.set(t.ciel[0]),this.sol.color.set(t.lum),this.lj.color.set("#ffdca0"),this.ls.color.set(t.ac),this.hemi.intensity=e===9?1.1:.8,this.fond.traverse(n=>{n.geometry?.dispose(),n.material?.dispose()}),this.fond.clear(),this.deco(t)}deco(e){let t=11+this.im*7,n=()=>(t=t*16807%2147483647)/2147483647,s=this.fond,r=Ee(e.ciel[0]).lerp(Ee(e.ciel[1]),.45),a=(u=.5)=>new tt({color:r.clone().lerp(Ee(e.ciel[0]),u).multiplyScalar(this.im===9?.8:1.1)}),l=(u=.5)=>new tt({color:Ee(e.ac).multiplyScalar(u),...os}),o=(u,d,m,_,g=0,p=0)=>(u.position.set(d,m,_),u.userData={vr:g,vy:p,y0:m,ph:n()*6},s.add(u),u),c=(u,d,m,_,g=.35,p=5)=>{let v=o(new ve(new vi(u,g,6,90,p),a(.7)),d,m,_,(n()-.5)*.06);v.rotation.set(n()*1.2-.6,n()*1.2-.6,n()*6);let w=new ve(new vi(u*.93,.035,4,90,p*.9),l(.75));return v.add(w),v},h=(u,d,m,_,g,p,v=0)=>{let w=o(new ve(new Ht(_,g,p),a(n()*.7)),u,d,m,0,.25+n()*.3);w.rotation.y=v+n(),w.rotation.z=(n()-.5)*.15;let y=new ve(new Ht(.05,g*.55,.05),l(.6));return y.position.set(_/2,0,p/2),w.add(y),w},f=e.deco;if((f==="anneaux"||f==="double")&&(c(13,-5,-7,-22),c(7,11,-4,-16,.25,4),f==="double"&&c(13,6,-9,-26,.35,4.4)),f==="pendules")for(let u=0;u<6;u++){let d=-14+u*5.6,m=9+n()*8,_=o(new At,d,9,-12-n()*12);_.userData.bal=.16+n()*.1,_.userData.per=.35+u*.09;let g=new ve(new Ht(.08,m,.08),a(.8));g.position.y=-m/2;let p=new ve(new Kn(1.3,1.3,.3,40),a(.6));p.rotation.x=Math.PI/2,p.position.y=-m;let v=new ve(new vi(1.05,.04,4,50),l(.9));v.position.set(0,-m,.2),_.add(g,p,v)}if(f==="ruines"||f==="chute")for(let u=0;u<13;u++){let d=h(-17+n()*34,-7-n()*9,-8-n()*20,1.6+n()*2,6+n()*14,1.6+n()*2);f==="chute"&&(d.rotation.z=(n()-.5)*1.2,d.rotation.x=n()-.5)}if(f==="monolithes")for(let u=0;u<9;u++)h(-16+u*4,-8-n()*3,-14-n()*12,2.2,13+n()*9,1);if(f==="eclats")for(let u=0;u<26;u++)o(new ve(new Da(.6+n()*2.1),a(n())),-16+n()*32,-12+n()*15,-6-n()*20,(n()-.5)*.2,.4).rotation.set(n()*6,n()*6,0);if(f==="inverse")for(let u=0;u<9;u++)h(-15+u*3.8,-11,-12-n()*10,1.8,9+n()*6,1.8),h(-15+u*3.8+1,9+n()*2,-16-n()*8,1.8,7+n()*5,1.8);if(f==="origine")for(let u=0;u<4;u++)c(7+u*4.2,1,-6,-20-u,.22,6.2832)}poussiere(){let t=new Float32Array(780),n=new Float32Array(260);for(let l=0;l<260;l++)t.set([(Math.random()-.5)*24,Math.random()*14-6,(Math.random()-.5)*20],l*3),n[l]=Math.random();let s=new dt;s.setAttribute("position",new Dt(t,3)),s.setAttribute("g",new Dt(n,1)),this.up={c:{value:Ee("#fff")},e:{value:1},t:Is,sens:{value:1}};let r=new un({uniforms:this.up,...os,vertexShader:"attribute float g;uniform float t,e,sens;varying float a;void main(){vec3 p=position;p.y=mod(p.y+6.+sens*t*(.08+g*.22),14.)-6.;p.x+=sin(t*.3+g*40.)*.5;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=e*(1.2+g*g*5.)*26./-q.z;a=(.25+.75*abs(sin(t*(.4+g)+g*30.)))*smoothstep(-6.,-3.,p.y)*smoothstep(8.,5.,p.y);}",fragmentShader:"uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*smoothstep(.5,.0,d)*.8,1.);}"}),a=new mr(s,r);a.frustumCulled=!1,this.S.add(a)}fx(){let e=this.np=700,t=this.gp=new dt;this.pp=new Float32Array(e*3).fill(-99),this.pc=new Float32Array(e*4),this.ps=new Float32Array(e),this.pv=Array.from({length:e},()=>({l:0})),this.ip=0,t.setAttribute("position",new Dt(this.pp,3)),t.setAttribute("c",new Dt(this.pc,4)),t.setAttribute("s",new Dt(this.ps,1));let n=new un({uniforms:{e:this.up.e},...os,vertexShader:"attribute vec4 c;attribute float s;uniform float e;varying vec4 k;void main(){k=c;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=s*e*420./-q.z;}",fragmentShader:"varying vec4 k;void main(){vec2 p=abs(gl_PointCoord-.5);float d=max(p.x,p.y);float a=smoothstep(.5,.34,d)*.55+smoothstep(.5,.0,length(p))*.8;gl_FragColor=vec4(k.rgb*a*k.a,1.);}"}),s=new mr(t,n);s.frustumCulled=!1,s.renderOrder=5,this.S.add(s),this.ondes=Array.from({length:8},()=>{let r=new ve(new Mr(.94,1,64),new tt({...os,color:"#fff",side:Wt}));return r.rotation.x=-Math.PI/2,r.visible=!1,r.userData.l=0,this.S.add(r),r}),this.io=0}grain(e,t,n,s,r={}){let a=this.ip=(this.ip+1)%this.np,l=this.pv[a],o=s.isColor?s:Ee(s);l.l=l.L=r.l||.8,l.x=r.vx||0,l.y=r.vy||0,l.z=r.vz||0,l.g=r.g||0,l.f=r.f||0,l.s=r.s||.08,l.but=r.but,l.x0=e,l.y0=t,l.z0=n,this.pp.set([e,t,n],a*3),this.pc.set([o.r,o.g,o.b,1],a*4),this.ps[a]=l.s}gerbe(e,t,n=24,s={}){this.calme&&(n=n/3|0);let r=s.v||1.6;for(let a=0;a<n;a++){let l=Math.random()*6.28,o=Math.random()*(s.haut??1),c=r*(.4+Math.random()*.8);this.grain(e.x+Math.cos(l)*(s.r||.1),e.y+(s.y??.3)+Math.random()*(s.h||.2),e.z+Math.sin(l)*(s.r||.1),t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:o*r*1.4,g:s.g??2.5,f:1.5,l:(s.l||.7)*(.6+Math.random()*.7),s:(s.s||.07)*(.5+Math.random())})}}onde(e,t,n=1.3,s=.6){let r=this.ondes[this.io=(this.io+1)%8];r.position.set(e.x,e.y+.04,e.z),r.material.color.set(t),r.visible=!0,r.userData={l:s,L:s,r:n}}post(){let e=new Fi(2,2),t="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",n=(s,r)=>new un({uniforms:r,vertexShader:t,fragmentShader:s,depthTest:!1,depthWrite:!1});this.pq=new ve(e),this.pq.frustumCulled=!1,this.pS=new $i,this.pS.add(this.pq),this.pC=new bs,this.mB=n("uniform sampler2D a;uniform vec2 p;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i-(i/2)*2)*2.-1.,float(i/2)*2.-1.)*p;vec3 k=clamp(texture2D(a,u+o).rgb,vec3(0.),vec3(6.));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float l=max(k.r,max(k.g,k.b));c+=k*smoothstep(.75,1.7,l);}gl_FragColor=vec4(c*.25,1.);}",{a:{value:null},p:{value:new le}}),this.mF=n("uniform sampler2D a;uniform vec2 d;varying vec2 u;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+d*1.38).rgb+texture2D(a,u-d*1.38).rgb)*.316;c+=(texture2D(a,u+d*3.23).rgb+texture2D(a,u-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{a:{value:null},d:{value:new le}}),this.uf={a:{value:null},b:{value:null},c:{value:null},d:{value:0},e:{value:0},m:{value:new le(.5,.5)},k:{value:Ee("#fff")},t:Is,as:{value:1},g:{value:0}},this.mP=n(`uniform sampler2D a,b,c;uniform float d,e,t,as,g;uniform vec2 m;uniform vec3 k;varying vec2 u;${vm}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 p=u,q=p-m;q.x*=as;float r=length(q);float w=d*(.045*sin(r*34.-t*26.)*exp(-r*1.6)+.10*r*(1.-r));vec2 dir=q/(r+1e-4);dir.x/=as;p-=dir*w;float ban=step(.93-.10*d,h2(vec2(floor(p.y*46.),floor(t*24.))))*d;p.x+=ban*(h2(vec2(floor(p.y*46.),t))-.5)*.07;float s=.0011+.011*d;vec2 o=(p-.5)*s;vec3 x=vec3(texture2D(a,p+o).r,texture2D(a,p).g,texture2D(a,p-o).b);vec3 bl=texture2D(b,p).rgb*.75+texture2D(c,p).rgb*.95;x+=bl;float l=dot(x,vec3(.3,.55,.15));x=mix(x,l*(k*.9+.35),d*.62);x+=k*d*.5*smoothstep(.05,.0,abs(r-fract(t*1.4)*1.3));x+=k*e;x=mix(x,vec3(l)*.55,g*.55);float v=smoothstep(1.25,.35,length((u-.5)*vec2(1.05,1.15)));x*=.62+.38*v;x=aces(x*1.02);x=mix(x*12.92,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));x+=(h2(u*917.+fract(t))-.5)*.022;gl_FragColor=vec4(x,1.);}`,this.uf)}passe(e,t){this.pq.material=e,this.R.setRenderTarget(t),this.R.render(this.pS,this.pC)}rend(){let e=this.R,[t,n,s,r]=this.rb;e.setRenderTarget(this.rt),e.clear(),e.render(this.S,this.cam),this.mB.uniforms.a.value=this.rt.texture,this.mB.uniforms.p.value.set(1/t.width,1/t.height),this.passe(this.mB,t);let a=(o,c,h,f,u)=>{this.mF.uniforms.a.value=o.texture,this.mF.uniforms.d.value.set(u/h,0),this.passe(this.mF,c),this.mF.uniforms.a.value=c.texture,this.mF.uniforms.d.value.set(0,u/f),this.passe(this.mF,o)};a(t,n,t.width,t.height,1),this.mF.uniforms.a.value=t.texture,this.mF.uniforms.d.value.set(1/t.width,0),this.passe(this.mF,s),a(s,r,s.width,s.height,1),this.q&&a(s,r,s.width,s.height,2);let l=this.uf;l.a.value=this.rt.texture,l.b.value=t.texture,l.c.value=s.texture,l.d.value=this.calme?0:this.disto,l.e.value=this.eclat*(this.calme?.4:1),l.as.value=this.w/this.h,this.passe(this.mP,null)}pos(e,t=0){return Gt(e%this.C.W-(this.C.W-1)/2,t,(e/this.C.W|0)-(this.C.H-1)/2)}vide(){for(let e of[this.niv,this.vie])e.traverse(t=>{t.geometry&&!t.geometry.commun&&t.geometry.dispose(),t.material&&!t.material.commun&&t.material.dispose()}),e.clear();this.acteurs=[],this.lignes=null}charge(e,t,n={}){this.monde(t),this.vide(),this.C=e,this.grille=n.grille;let s=this.M,r=this.niv,a=Ee(s.pierre),l=this.O={ouv:[],pl:[],cs:[],gd:[],cri:[],pq:[],lev:[],mir:[],ord:[],duo:[],frag:[],faisc:[],fos:[]};this.geoC||=this.commun();let o=this.geoC,c=e.W,h=e.H,f={},u=5,d=()=>(u=u*16807%2147483647)/2147483647,m=t===9,_=C=>new yi({roughness:.5,metalness:.25,...C}),g=(C,L={})=>new tt({color:Ee(C),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...L}),p=(C,L,P,F=0,G=!0)=>{let k=new ve(C,L);return k.position.copy(this.pos(P,F)),k.castShadow=k.receiveShadow=G,r.add(k),k},v=(C,L,P,F,G=.6,k=r,O=1.5)=>{let Y=new ve(o.plan,g(L,{map:C,blending:Ar}));return Y.material.color.multiplyScalar(O),Y.scale.setScalar(G),Y.rotation.x=-Math.PI/2,k===r?Y.position.copy(this.pos(P,F)):Y.position.y=F,k.add(Y),Y},w=[[],[],[]],y=[],A=[];for(let C=0;C<e.n;C++){let L=e.k[C],P=e.h[C]*vn;L!==te.vide&&([te.porte,te.pont,te.asc,te.fosse,te.fragile].includes(L)||w[d()<.62?0:d()<.5?1:2].push([C,P]),L===te.mur&&y.push([C,P]),L!==te.pont&&A.push([C,L===te.fosse?-vn:L===te.fragile?-.12:P]))}let S=(C,L,P,F)=>{if(!P.length)return;let G=new Ji(C,L,P.length),k=new Et,O=new Xe;return P.forEach((Y,q)=>{k.position.copy(this.pos(Y[0],Y[1])),k.scale.set(1,1,1),k.rotation.set(0,0,0),F?.(k,Y,O),k.updateMatrix(),G.setMatrixAt(q,k.matrix),G.setColorAt(q,O)}),G.castShadow=G.receiveShadow=!0,r.add(G),G};if(w.forEach((C,L)=>S(o.dalle,_({map:Nr(L)}),C,(P,F,G)=>{P.position.y-=.14,P.rotation.y=(d()*4|0)*Math.PI/2,G.copy(a).multiplyScalar(1.05+d()*.32)})),S(o.mur,_({map:Nr(0),roughness:.38,metalness:.4}),y,(C,L,P)=>{C.position.y+=.21+d()*.03,P.copy(a).multiplyScalar(.62+d()*.16)}),y.length){let C=S(o.lisere,new tt({color:"#fff"}),y,(L,P,F)=>{L.position.y+=.512,F.set(s.ac).multiplyScalar(m?.9:.42)});C.castShadow=!1}let x=Ei("uniform vec3 c,b;void main(){float l=.35+.65*max(0.,n.x*.7+n.y*.4+.25);float y=u.y;gl_FragColor=vec4(mix(b,c*l,y*y),smoothstep(0.,.75,y));}",{c:{value:a.clone().multiplyScalar(.5)},b:{value:Ee(s.ciel[1])}},{vert:"varying vec2 u;varying vec3 n,v,w;void main(){u=vec2(0.,position.y+1.);vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=w=vec3(0.);gl_Position=projectionMatrix*p;}",m:{blending:Qn,depthWrite:!0}}),T=S(o.pilier,x,A,(C,L)=>{C.position.y-=.27,C.scale.y=1.2+d()*3.4});T&&(T.castShadow=T.receiveShadow=!1,T.renderOrder=-1);for(let C=0;C<e.n;C++){let L=e.k[C],P=e.def[C],F=e.h[C]*vn,G=ii[P.c?.[0]]||s.ac;if(L===te.sortie){let k=new At;k.position.copy(this.pos(C,F)),r.add(k);let O=this.O.sortie={G:k,i:C};O.p=new ve(o.cone,nd(s.ac,1.5)),O.p.position.y=1.9,O.a=new ve(o.anneau,new tt({color:Ee(s.ac).multiplyScalar(1.6)})),O.a.rotation.x=-Math.PI/2,O.a.position.y=.03,O.b=new ve(o.anneau,new tt({color:Ee(s.ac).multiplyScalar(1.2)})),O.b.rotation.x=-Math.PI/2,O.b.scale.setScalar(.66),O.d=new ve(o.disque,Ei("uniform vec3 c;uniform float o;void main(){vec2 p=u-.5;float r=length(p)*2.,a=atan(p.y,p.x);float s=.5+.5*sin(a*3.+r*9.-t*2.4);gl_FragColor=vec4(c*(s*.7+.4)*smoothstep(1.,.2,r)*o,1.);}",{c:{value:Ee(s.ac)},o:{value:1}})),O.d.rotation.x=-Math.PI/2,O.d.position.y=.02,k.add(O.p,O.a,O.b,O.d)}if(L===te.porte){let k=new At;k.position.copy(this.pos(C,F)),r.add(k);let O=new ve(o.porte,_({color:Ee(G).lerp(a,.72).multiplyScalar(.75),metalness:.55,roughness:.3,emissive:Ee(G),emissiveIntensity:.06}));O.castShadow=O.receiveShadow=!0;let Y=new ve(o.bandeau,new tt({color:Ee(G).multiplyScalar(1.5)}));Y.position.y=.17,O.add(Y),(P.c||"").split("").forEach((J,ae,fe)=>v(no(J),ii[J],0,.302,fe.length>1?.4:.55,O).position.x=(ae-(fe.length-1)/2)*.4),k.add(O);let q={m:O,k:L,i:C,b:Y,inv:P.inv};P.ry&&(q.ry=this.cadran(k,.33,s.ac2,P.ry,L),O.add(q.ry.g),q.ry.g.position.y=.306),l.ouv[e.bit[C]]=q}if(L===te.pont){let k={c:{value:Ee(P.c?G:s.ac2)},o:{value:0}},O=new ve(o.plan,Ei("uniform vec3 c;uniform float o;void main(){vec2 p=abs(u-.5);float b=smoothstep(.43,.49,max(p.x,p.y));vec2 q=u*5.+vec2(0.,floor(mod(u.x*5.,2.))*.5);vec2 f=abs(fract(q)-.5);float x=smoothstep(.36,.5,max(f.x,f.y));float a=(x*.55+.28+.2*sin(u.y*9.-t*5.))*o+b*(.35+o*1.2);gl_FragColor=vec4(c*a,1.);}",k,{m:{side:Wt}}));O.rotation.x=-Math.PI/2,O.scale.setScalar(.97),O.position.copy(this.pos(C,F-.01)),r.add(O);let Y={m:O,k:L,i:C,u:k};P.ry&&(Y.ry=this.cadran(r,.2,s.ac2,P.ry,L),Y.ry.g.position.copy(this.pos(C,F+.01))),l.ouv[e.bit[C]]=Y}if(L===te.asc){let k=p(o.dalle,_({color:Ee(G).lerp(a,.7),map:Nr(1),emissive:Ee(G),emissiveIntensity:.1}),C,-.14),O=new ve(o.lisere,new tt({color:Ee(G).multiplyScalar(1.3)}));O.position.y=.15,k.add(O),v(no(P.c[0]),G,0,.155,.42,k);let Y=new ve(o.pilier,_({color:a.clone().multiplyScalar(.5),metalness:.6}));Y.scale.set(.6,1.4,.6),Y.position.y=-.13,k.add(Y),l.ouv[e.bit[C]]={m:k,k:L,i:C}}if(L===te.fleche){let k=_1().clone();k.needsUpdate=!0;let O=v(k,P.c?G:s.ac2,C,F+.012,.86,r,1.25);P.c&&v(no(P.c),G,C,F+.015,.2).position.add(Gt(.36,0,.36)),l.fl=[...l.fl||[],{m:O,t:k,d:P.d,b:e.bit[C],a:-P.d*Math.PI/2}],O.rotation.z=-P.d*Math.PI/2}if(L===te.tele){let k={x:"#c58bff",y:"#6bf0c0"}[P.p||"x"]||"#8fd0ff",O=new ve(o.disque,Ei("uniform vec3 c;void main(){vec2 p=u-.5;float r=length(p)*2.,a=atan(p.y,p.x);float s=smoothstep(.2,1.,sin(a*2.-r*11.+t*4.)*.5+.5);gl_FragColor=vec4(c*(s*1.3+.15)*smoothstep(1.,.82,r)*(r*.6+.5),1.);}",{c:{value:Ee(k)}}));O.rotation.x=-Math.PI/2,O.position.copy(this.pos(C,F+.02)),O.scale.setScalar(1.12),r.add(O),p(o.cone,nd(k,.8),C,F+.75,!1).scale.set(.8,.4,.8),p(o.anneau,new tt({color:Ee(k).multiplyScalar(1.4)}),C,F+.02,!1).rotation.x=-Math.PI/2,(P.p||"x")==="y"&&v(mm("Y"),k,C,F+.03,.3)}if(L===te.laser||L===te.recep){let k=p(o.emet,_({color:Ee("#20242e"),metalness:.7,roughness:.3}),C,F+.28),O=L===te.laser?"#ff4d4d":G;if(L===te.laser){let Y=new ve(o.bille,new tt({color:Ee(O).multiplyScalar(2.4)}));Y.position.set(dn[P.d]*.3,.02,fn[P.d]*.3),k.add(Y)}else v(no(P.c),G,0,.29,.5,k),l.rec=[...l.rec||[],{m:k,i:C,l:new ve(o.lisere2,new tt({color:Ee(O)}))}],l.rec.at(-1).l.position.y=.1,k.add(l.rec.at(-1).l)}if(L===te.miroir){p(o.socle,_({color:Ee("#2a3040"),metalness:.6}),C,F+.06);let k=p(o.glace,_({color:"#dff2ff",metalness:1,roughness:.04,emissive:Ee(s.ac),emissiveIntensity:.16}),C,F+.36);l.mir[e.bit[C]]={m:k,a:null}}if(L===te.present||L===te.passe){let k=L===te.passe,O=k?"#6ad4ff":"#ffd98a",Y=new ve(o.voile,Ei(`uniform vec3 c;void main(){float y=u.y;float s=${k?"step(.45,fract(y*9.-t*.7))*(.6+.4*h2(vec2(floor(u.x*12.),floor(t*9.))))":".45+.55*fb(vec2(u.x*7.,y*3.-t*.7))"};gl_FragColor=vec4(c*s*pow(max(0.,1.-y),1.1)*.62,1.);}`,{c:{value:Ee(O)}},{m:{side:Wt}}));Y.position.copy(this.pos(C,F+.5)),r.add(Y),v(Ci(k?"pp":"pn",(q,J)=>{q.strokeStyle=q.fillStyle="#fff",q.lineWidth=7;let ae=(fe,Ke)=>{q.globalAlpha=Ke,q.beginPath(),q.arc(fe,40,13,0,7),q.moveTo(fe-24,100),q.quadraticCurveTo(fe,34,fe+24,100),q.closePath(),k?q.stroke():q.fill()};k?(ae(46,.5),ae(64,.75),ae(84,1)):ae(64,1)}),O,C,F+.015,.8)}if(L===te.silence){let k=new ve(o.plan,Ei("void main(){vec2 p=w.xz;float f=fb(p*2.2+vec2(t*.15,-t*.1)),e=max(abs(u.x-.5),abs(u.y-.5));float a=.80*smoothstep(.5,.40,e);gl_FragColor=vec4(vec3(.05,.03,.10)+vec3(.45,.3,.85)*smoothstep(.55,.75,f)*.55,a);}",{},{m:{blending:Qn}}));k.rotation.x=-Math.PI/2,k.position.copy(this.pos(C,F+.012)),r.add(k),v(Ci("sil",(O,Y)=>{O.strokeStyle="#fff",O.lineWidth=8,O.beginPath(),O.arc(64,64,30,0,7),O.moveTo(40,88),O.lineTo(88,40),O.stroke()}),"#9c84ff",C,F+.02,.5,r,.8)}if(L===te.fragile){let k=p(o.dalle2,_({map:Nr(9),color:a.clone().multiplyScalar(1.7),roughness:.8}),C,F-.06);l.frag[e.bit[C]]={m:k,v:0}}if(L===te.fosse){let k=p(o.lisere,new tt({color:Ee(s.ac2).multiplyScalar(.9)}),C,.005,!1);l.fos[e.bit[C]]={l:k}}if(L===te.plaque||L===te.levier||L===te.ordre||L===te.duo){let k=new At;k.position.copy(this.pos(C,F)),r.add(k);let O=new ve(o.bague,_({color:"#232836",metalness:.7,roughness:.35}));O.receiveShadow=!0,O.position.y=.02;let Y=new ve(L===te.levier?o.carre:o.pastille,_({color:Ee(G).multiplyScalar(.55),emissive:Ee(G),emissiveIntensity:.25,roughness:.35}));Y.position.y=.06,Y.castShadow=!0,k.add(O,Y);let q={G:k,m:Y,i:C,c:Ee(G),k:L};if(v(L===te.ordre?mm(P.i):no(P.c),"#fff",0,.055,L===te.ordre?.5:.36,Y,1.3),L===te.duo){let J=new ve(o.anneau,new tt({color:Ee(G).multiplyScalar(1.3)}));J.rotation.x=-Math.PI/2,J.scale.setScalar(1.12),J.position.y=.05,k.add(J),q.an=J}if(L===te.levier){let J=v(Ci("lev",ae=>{ae.strokeStyle="#fff",ae.lineWidth=9,ae.beginPath(),ae.arc(64,64,50,.4,2.6),ae.moveTo(114,64),ae.stroke(),ae.beginPath(),ae.arc(64,64,50,3.54,5.74),ae.stroke()}),G,0,.054,.72,Y);q.tour=J}if(P.n)for(let J=0;J<P.n;J++){let ae=J/P.n*6.283,fe=new ve(o.bille,new tt({color:Ee(G).multiplyScalar(.5)}));fe.scale.setScalar(.55),fe.position.set(Math.cos(ae)*.42,.05,Math.sin(ae)*.42),k.add(fe),(q.pts||=[]).push(fe)}P.tps&&(q.min=new ve(o.anneauP.clone(),new tt({color:Ee("#fff").multiplyScalar(1.4),side:Wt})),q.min.rotation.x=-Math.PI/2,q.min.position.y=.07,k.add(q.min),q.b=e.bit[C],q.tps=P.tps,v(Ci("chr",J=>{J.strokeStyle="#fff",J.lineWidth=6;for(let ae=0;ae<12;ae++){let fe=ae*Math.PI/6;J.beginPath(),J.moveTo(64+46*Math.cos(fe),64+46*Math.sin(fe)),J.lineTo(64+58*Math.cos(fe),64+58*Math.sin(fe)),J.stroke()}}),"#fff",0,.056,.78,Y,.8)),l.pq.push(q)}}if(n.grille){let C=new Ji(o.lisere,new tt({color:"#ffffff",transparent:!0,opacity:.13,depthWrite:!1}),e.n),L=new Et;for(let P=0;P<e.n;P++)L.position.copy(this.pos(P,-.03)),L.updateMatrix(),C.setMatrixAt(P,L.matrix);r.add(C)}l.cab=[];for(let C=0;C<e.n;C++){let L=e.def[C];if(!(!L?.c||![te.plaque,te.levier,te.ordre,te.duo,te.recep].includes(e.k[C])))for(let P of[...e.ouvrants,...e.lasers])e.def[P].c?.includes(L.c)&&this.cable(C,P,L.c)}for(let C of e.plats)if(C.c)for(let L=0;L<e.n;L++)e.def[L]?.c&&e.k[L]===te.plaque&&1<<"abcdfgh".indexOf(e.def[L].c)&C.c&&this.cable(L,C.ch[0],e.def[L].c);if(e.cristaux.forEach((C,L)=>{let P=p(o.cristal,_({color:s.ac2,emissive:Ee(s.ac2),emissiveIntensity:.9,roughness:.1,metalness:.1}),C,e.h[C]*vn+.5);P.receiveShadow=!1;let F=new fr(new vs({map:gm(),color:Ee(s.ac2).multiplyScalar(.55),...os}));F.scale.setScalar(1.1),P.add(F),l.cri[L]={m:P,v:1,y:P.position.y}}),e.caisses.forEach((C,L)=>{let P=new At,F=new ve(o.caisse,_({color:a.clone().lerp(Ee(s.ac2),.22),metalness:.45,roughness:.4}));F.castShadow=F.receiveShadow=!0,F.position.y=.33,P.add(F);let G=new ma(o.aretes,new pr({color:Ee(s.ac2).multiplyScalar(.9)}));G.position.y=.33,P.add(G);for(let k of[0,1]){let O=new ve(o.plan,new tt({map:Nr(1),color:a.clone().multiplyScalar(.9),transparent:!0,opacity:.4}));O.visible=!1,F.add(O)}this.vie.add(P),l.cs[L]={G:P,p:null}}),e.plats.forEach((C,L)=>{let P=new At,F=new ve(o.dalle,_({map:Nr(1),color:a.clone().lerp(Ee(s.ac),.3),emissive:Ee(s.ac),emissiveIntensity:.06}));F.position.y=-.14,F.castShadow=F.receiveShadow=!0;let G=new ve(o.lisere,new tt({color:Ee(s.ac).multiplyScalar(1.4)}));G.position.y=.01,P.add(F,G),this.vie.add(P),l.pl[L]={G:P},C.ch.forEach((k,O)=>{let Y=new ve(o.bille,new tt({color:Ee(s.ac).multiplyScalar(.55)}));Y.scale.setScalar(.6),Y.position.copy(this.pos(k,-.2)),r.add(Y)})}),e.gardes.forEach((C,L)=>{let P=new At,F=new ve(o.garde,_({color:"#0d0a10",metalness:.8,roughness:.2,emissive:Ee("#ff2a3d"),emissiveIntensity:.05}));F.castShadow=!0,F.position.y=.45;let G=new ve(o.bille,new tt({color:Ee("#ff3b4e").multiplyScalar(2.4)}));G.position.set(0,.47,.24);let k=new ve(o.anneau,new tt({color:Ee("#ff3b4e").multiplyScalar(1.7)}));k.position.y=.45;let O=v(gm(),"#ff2a3d",0,.02,1.5,P,.7);P.add(F,G,k),this.vie.add(P),l.gd[L]={G:P,a:k,oe:G}}),this.q)for(let C=0;C<3;C++){let L=new ve(o.cone,nd(s.lum,.11,1));L.scale.set(3+d()*2,3.2,3+d()*2),L.position.set((d()-.5)*c,4.2,(d()-.5)*h),L.rotation.z=.25,r.add(L)}let D=Math.max(c,h)*.75+1,E=this.sol.shadow.camera;E.left=E.bottom=-D,E.right=E.top=D,E.near=1,E.far=40,E.updateProjectionMatrix(),l.sortie?this.ls.position.copy(this.pos(l.sortie.i,1)):this.ls.position.set(0,-50,0),this.cadre(),this.nAct=-1,n.sans||this.etat(n.s,n.s,0,!0)}commun(){let e=(o,c,h,f=.04,u=2)=>new Hc(o,c,h,u,f),t=(o,c)=>{let h=new _r,f=o/2,u=f-c;h.moveTo(-f,-f),h.lineTo(f,-f),h.lineTo(f,f),h.lineTo(-f,f),h.closePath();let d=new Ms;return d.moveTo(-u,-u),d.lineTo(-u,u),d.lineTo(u,u),d.lineTo(u,-u),d.closePath(),h.holes.push(d),new La(h).rotateX(-Math.PI/2)},n=new yr([[.001,0],[.245,0],[.262,.02],[.236,.1],[.24,.14],[.192,.32],[.158,.44],[.166,.5],[.1,.57],[.001,.58]].map(o=>new le(...o)),22),s=new yr([[.165,-.1],[.19,0],[.186,.1],[.15,.2],[.085,.3],[.03,.4],[.001,.43]].map(o=>new le(...o)),24,.95,6.283-1.9);{let o=s.attributes.position;for(let c=0;c<o.count;c++){let h=o.getY(c);h>.1&&o.setZ(c,o.getZ(c)-(h-.1)*(h-.1)*1.9)}s.computeVertexNormals()}let r=new Kn(.3,.42,3.8,28,1,!0),a=new Ht(.92,1,.92).translate(0,-.5,0),l={dalle:e(.95,.28,.95),dalle2:e(.92,.12,.92,.03),mur:e(.93,.54,.93,.05),porte:e(.9,.6,.9,.05),bandeau:new Ht(.912,.05,.912),lisere:t(.86,.035),lisere2:new Ht(.84,.05,.84),pilier:a,plan:new Fi(1,1),cone:r,anneau:new vi(.36,.02,6,48),anneauP:new Mr(.4,.46,40,1),disque:new Ma(.4,40),emet:e(.8,.56,.8,.08),bille:new Sr(.09,12,10),socle:new Kn(.3,.36,.12,24),glace:e(.86,.56,.06,.02),voile:new Kn(.44,.44,1,4,1,!0).rotateY(Math.PI/4),bague:new Kn(.42,.45,.06,36),pastille:new Kn(.33,.35,.1,32),carre:e(.6,.1,.6,.04),cristal:new Ia(.2).scale(1,1.5,1),caisse:e(.76,.66,.76,.06),garde:new Pa(.25,1),cape:n,tete:new Sr(.158,20,14),capuche:s,visiere:new ya(.024,.13,4,8).rotateZ(Math.PI/2)};l.aretes=new Sa(new Ht(.775,.675,.775));for(let o in l)l[o].commun=!0;return l}cadran(e,t,n,s,r){let a=new At,l=[];for(let o=0;o<s[0];o++){let c=o/s[0]*6.283,h=new ve(this.geoC.bille,new tt({color:"#fff"}));h.scale.setScalar(.5),h.position.set(Math.sin(c)*t,0,-Math.cos(c)*t),h.userData.on=o<s[1],a.add(h),l.push(h)}return e.add(a),{g:a,l,ry:s,c:Ee(n)}}cable(e,t,n){let s=this.C.W,r=[e%s,e/s|0],a=[t%s,t/s|0],l=[],[o,c]=r;l.push([o,c]);let h=Math.abs(a[1]-c)>=1,f=("abcdfgh".indexOf(n)-2)*.07;if(h){let p=a[1]-Math.sign(a[1]-c)*.5;l.push([o,p],[a[0],p])}l.push(a);let u=[],d=.022,m=l.map(([p,v])=>[p-(s-1)/2+f,v-(this.C.H-1)/2+f]);for(let p=0;p<m.length-1;p++){let[v,w]=m[p],[y,A]=m[p+1],S=Math.abs(y-v)>Math.abs(A-w);if(S?v===y:w===A)continue;let x=Math.sign(S?y-v:A-w),T=S?[v-d*x,w-d,y+d*x,w+d]:[v-d,w-d*x,v+d,A+d*x],[D,E,C,L]=[Math.min(T[0],T[2]),Math.min(T[1],T[3]),Math.max(T[0],T[2]),Math.max(T[1],T[3])];u.push(D,0,E,D,0,L,C,0,E,C,0,E,D,0,L,C,0,L)}let _=new dt;_.setAttribute("position",new qe(u,3));let g=new ve(_,new tt({color:ii[n],transparent:!0,opacity:.3,depthWrite:!1}));g.position.y=.008,this.niv.add(g),this.O.cab.push({m:g,bit:1<<"abcdfgh".indexOf(n),c:Ee(ii[n])})}perso(e){let t=this.geoC,n=new At,s=io[this.tenue],r={G:n,gen:e,cible:0,ang:0,pas:0,vu:1,x:0,z:0,y:0,buter:0,pts:[]},a,l,o=!e&&this.spectre;(e||o)&&(l=e?this.pal[e-1]:"#ffffff",a=v1(l),a.commun=!1);let c=new At;r.corps=c,n.add(c);let h=y=>new yi({roughness:.62,metalness:.05,...y}),f=new ve(t.cape,a||h({color:Ee(s.cape).multiplyScalar(.6)})),u=new ve(t.tete,a||h({color:s.tete,roughness:.25})),d=new ve(t.capuche,a||h({color:Ee(s.cape).multiplyScalar(.6),side:Wt})),m=new ve(t.visiere,new tt({color:Ee(e?l:s.lueur).multiplyScalar(e?1.6:2.6)})),_=new ve(new vi(.3,.015,6,48,e?5.2:s.halo),new tt({color:Ee(e?l:s.lueur).multiplyScalar(e?1.2:1.35)})),g=new ve(new vi(.125,.05,8,24),a||h({color:s.echarpe,emissive:s.echarpe,emissiveIntensity:.25}));g.rotation.x=Math.PI/2,g.position.y=.53,g.castShadow=!e,c.add(g),u.position.y=.67,d.position.y=.66,m.position.set(0,.685,.148),_.position.set(0,.74,-.17),r.halo=_;for(let y of[f,u,d])y.castShadow=!e;c.add(f,u,d,m,_),r.mats=[a,m.material,_.material].filter(Boolean);let p=9,v=new dt;v.setAttribute("position",new Dt(new Float32Array(p*6),3)),v.setAttribute("uv",new Dt(new Float32Array(Array.from({length:p*2},(y,A)=>[(A>>1)/(p-1),A&1]).flat()),2)),v.setIndex(Array.from({length:p-1},(y,A)=>[A*2,A*2+1,A*2+2,A*2+1,A*2+3,A*2+2]).flat()),r.ech=new ve(v,Ei("uniform vec3 c;uniform float o;void main(){gl_FragColor=vec4(c,(1.-u.x)*o);}",{c:{value:Ee(e?l:s.echarpe).multiplyScalar(e?1.5:1.15)},o:{value:e?.75:1}},{m:{side:Wt,blending:Qn}})),r.ech.frustumCulled=!1,r.pts=Array.from({length:p},()=>Gt(0,-90,0)),this.vie.add(r.ech);let w=new ve(t.plan,new tt({map:x1(),transparent:!0,depthWrite:!1,opacity:e?.4:.8}));if(w.rotation.x=-Math.PI/2,w.position.y=.012,w.scale.setScalar(.85),n.add(w),e){let y=new fr(new vs({map:g1(e),color:Ee(l).multiplyScalar(1.25),transparent:!0,depthTest:!1,depthWrite:!1}));y.scale.setScalar(.34),y.position.y=1.42,y.renderOrder=6,n.add(y),r.num=y;let A=new ve(t.anneau,new tt({color:Ee(l).multiplyScalar(1.1),transparent:!0}));A.rotation.x=-Math.PI/2,A.position.y=.03,A.scale.setScalar(.85),n.add(A),r.mats.push(A.material)}return this.vie.add(n),r}habille(e){this.tenue=e,this.nAct=-1}acteurs_(e){let t=e.n+(e.j>=0?"j":"")+this.tenue+this.pal[0];if(this.nAct!==t){this.nAct=t;for(let n of this.acteurs)for(let s of[n.G,n.ech])s.removeFromParent(),s.traverse(r=>{r.geometry&&!r.geometry.commun&&r.geometry.dispose(),r.material?.dispose()});this.acteurs=Array.from({length:e.n},(n,s)=>this.perso(s===e.j?0:s+1))}}etat(e,t,n,s){if(!t)return;let r=this.C,a=this.O;this.acteurs_(t);let l=td(n);this.sE=n>.5?t:e;let o=this.sE;this.acteurs.forEach((h,f)=>{let u=e.a[f]??t.a[f],d=t.a[f],m=this.pos(u,Gn(r,e,u)*vn),_=this.pos(d,Gn(r,t,d)*vn),g=Math.abs(m.x-_.x)+Math.abs(m.z-_.z)>1.6;h.tp=g?Math.abs(n-.5)*2:1;let p=g?n<.5?0:1:l,v=s?1:0;h.x=Ps(m.x,_.x,p),h.z=Ps(m.z,_.z,p),h.y=Ps(m.y,_.y,p),h.vit=u!==d&&!g?1:0,h.av=n,h.vit&&(h.cible=Math.atan2(_.x-m.x,_.z-m.z)+(this.arriere?Math.PI:0)),h.viv=o.viv>>f&1}),a.cs.forEach((h,f)=>{h.p0=e.cs[f]});let c=t.cs.slice();e.cs.forEach((h,f)=>{let u=a.cs[f];if(!u)return;let d=c.indexOf(h);if(d<0&&(d=c.findIndex(p=>Math.abs(p%r.W-h%r.W)+Math.abs((p/r.W|0)-(h/r.W|0))===1)),d<0){u.but=null;return}let m=c[d];c[d]=-9;let _=this.pos(h,Gn(r,e,h)*vn),g=this.pos(m,Gn(r,t,m)*vn);u.but=_.lerp(g,l)});for(let h=Math.max(e.cs.length,0);h<a.cs.length;h++)a.cs[h].but=null;a.cs.forEach(h=>{h.G.visible=!!h.but||h.chute>0,h.but&&(h.G.position.copy(h.but),h.chute=0)}),a.pl.forEach((h,f)=>{let u=this.pos(r.plats[f].ch[e.pl[f]]),d=this.pos(r.plats[f].ch[t.pl[f]]);h.G.position.copy(u.lerp(d,l))}),a.gd.forEach((h,f)=>{let u=this.pos(e.gp[f]),d=this.pos(t.gp[f]);u.distanceTo(d)>.1?h.ang=Math.atan2(d.x-u.x,d.z-u.z):h.ang=Math.atan2(dn[t.gd[f]],fn[t.gd[f]]),h.G.position.copy(u.lerp(d,l))}),a.fos.forEach((h,f)=>{let u=o.comb>>f&1;u&&!h.m&&(h.m=new ve(this.geoC.caisse,new yi({color:Ee(this.M.pierre).multiplyScalar(.8),roughness:.5})),h.m.scale.set(1.2,.9,1.2),h.m.receiveShadow=!0,h.m.position.copy(this.pos(r.fosses[f],-.31)),this.niv.add(h.m)),h.m&&(h.m.visible=!!u),h.l.visible=!u}),this.tps=Ps(e.t,t.t,n),s&&(this.net=!0)}tourne(e,t){let n=this.acteurs[e];n&&(n.cible=Math.atan2(dn[t],fn[t]))}ev(e,t){let n=this.M,s=this.acteurs,r=a=>this.pos(a,Gn(this.C,t,a)*vn);for(let a of e){if(a.e==="bute"){let l=s[a.q];l&&(l.cible=Math.atan2(dn[a.d],fn[a.d]),l.buter=1,l.bd=a.d)}if(a.e==="cristal"&&(this.gerbe(r(a.i),n.ac2,34,{v:2,y:.5}),this.onde(r(a.i),n.ac2)),a.e==="levier"||a.e==="ordre"||a.e==="duo"){let l=ii[this.C.def[a.i].c];this.onde(r(a.i),l,1),this.gerbe(r(a.i),l,10,{v:1,y:.08})}if(a.e==="faux"&&this.onde(r(a.i),"#ff3040",1.4),a.e==="accord")for(let l of a.l)this.onde(r(l),"#fff",2.2,.9),this.gerbe(r(l),ii[this.C.def[l].c],26,{v:1.8});if(a.e==="tele"&&(this.gerbe(r(a.de),"#c58bff",18,{v:1.2,g:-1}),this.gerbe(r(a.i),"#c58bff",18,{v:1.2,g:-1}),this.onde(r(a.i),"#c58bff")),a.e==="casse"){this.gerbe(r(a.i),n.pierre,22,{v:.9,haut:.3,y:-.05,g:7,s:.12,r:.3});let l=this.O.frag[this.C.bit[a.i]];l&&(l.v=.01)}if(a.e==="comble"&&(this.gerbe(r(a.i),n.ac2,20,{v:1.2,y:0}),this.secousse=.5),a.e==="pousse"){let l=r(a.de);this.gerbe(l,n.pierre,6,{v:.7,haut:.3,y:0,s:.06})}if(a.e==="efface"){let l=a.pq==="garde"?"#ff4356":a.q===t.j?"#ffe0a0":this.pal[a.q];this.gerbe(r(a.i),l,46,{v:1.8,h:.7,g:a.pq==="silence"?-.6:1.5,l:1.1}),this.onde(r(a.i),l,1.6),a.pq==="garde"&&(this.secousse=1)}if(a.e==="gagne"){let l=r(a.i);for(let o=0;o<5;o++)this.onde(l,o%2?"#fff":n.ac,1.5+o*1.5,.7+o*.22);this.gerbe(l,n.ac,80,{v:2.8,h:1,g:-.5,l:1.5}),this.gerbe(l,"#fff",40,{v:1.6,h:1,g:-1,l:1.6})}}}fragmente(e,t){let n=this.acteurs[e];if(!n)return;let s=io[this.tenue],r=[Ee(s.cape),Ee(s.lueur),Ee(s.echarpe),Ee(this.M.ac)],a=this.pos(t),l=this.calme?20:130;for(let o=0;o<l;o++){let c=Math.random()*6.28,h=Math.random()*.85,f=.24*(1-h*.6);this.grain(n.x+Math.cos(c)*f,n.y+h,n.z+Math.sin(c)*f,r[o&3],{vx:Math.cos(c)*3,vz:Math.sin(c)*3,vy:1+Math.random()*3,f:3,l:.75+Math.random()*.25,s:.05+Math.random()*.1,but:[a.x+Math.cos(c)*f,h,a.z+Math.sin(c)*f]})}this.onde(Gt(n.x,n.y,n.z),"#fff",3,.7)}traces(e){this.lignes?.removeFromParent(),this.lignes?.traverse(n=>{n.geometry&&!n.geometry.commun&&n.geometry.dispose(),n.material?.dispose()});let t=this.lignes=new At;this.vie.add(t);for(let{gen:n,pts:s,y:r}of e||[]){let a=this.pal[n-1],l=(n-2)*.075,o=[],c=.03,h=s.map((d,m)=>this.pos(d,(r?.[m]||0)*vn+.03).add(Gt(l,0,l)));for(let d=1;d<h.length;d++){let m=h[d-1],_=h[d],g=Math.abs(m.x-_.x)+Math.abs(m.z-_.z);if(g<.1||g>1.5)continue;let p=Math.abs(m.x-_.x)>.5,v=Math.min(m.x,_.x)-c,w=Math.max(m.x,_.x)+c,y=Math.min(m.z,_.z)-c,A=Math.max(m.z,_.z)+c,S=Math.max(m.y,_.y);o.push(v,S,y,v,S,A,w,S,y,w,S,y,v,S,A,w,S,A)}let f=new dt;f.setAttribute("position",new qe(o,3)),t.add(new ve(f,new tt({color:Ee(a).multiplyScalar(1.1),transparent:!0,opacity:.55,depthWrite:!1})));let u=0;for(let d=1;d<=h.length;d++){if(d<h.length&&s[d]===s[d-1]){u++;continue}if(u>1||d===h.length){let m=new ve(this.geoC.disque,new tt({color:Ee(a).multiplyScalar(1.1),transparent:!0,opacity:d===h.length?.75:.45,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.copy(h[d-1]),m.scale.setScalar(d===h.length?.42:.24),t.add(m)}u=0}}}cadre(){if(!this.C)return;let[e,t,n,s]=this.marges,r=this.w,a=this.h,l=Math.max(80,r-s-t),o=Math.max(80,a-e-n),c=this.cam,h=[];for(let w=0;w<this.C.n;w++)if(this.C.k[w]||this.grille)for(let[y,A]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]]){let S=this.pos(w);h.push(Gt(S.x+y,-.2,S.z+A),Gt(S.x+y,.9,S.z+A))}for(let w of this.C.plats)for(let y of w.ch)h.push(this.pos(y));if(!h.length)return;let f=Gt(Math.sin(this.yaw0)*Math.cos(this.pit0),Math.sin(this.pit0),Math.cos(this.yaw0)*Math.cos(this.pit0)),u=Gt(Math.cos(this.yaw0),0,-Math.sin(this.yaw0)),d=Gt().crossVectors(f,u),m=Gt(0,0,0),_=20,g=Math.tan(c.fov*Math.PI/360);for(let w=0;w<6;w++){let y=9,A=-9,S=9,x=-9;for(let D of h){let E=D.clone().sub(m),C=_-E.dot(f),L=E.dot(u)/(C*g*c.aspect),P=E.dot(d)/(C*g);y=Math.min(y,L),A=Math.max(A,L),S=Math.min(S,P),x=Math.max(x,P)}let T=Math.max((A-y)/2*r/l,(x-S)/2*a/o)*1.04;m.add(u.clone().multiplyScalar((y+A)/2*_*g*c.aspect)).add(d.clone().multiplyScalar((S+x)/2*_*g)),_*=T,_=Math.max(_,13)}this.dist=_;let p=(s-t)/2/(r/2),v=(n-e)/2/(a/2);this.dec=[p,v],this.centre=m,this.dr=u,this.ht=d}camera(e){let t=Is.value,n=this.cam,s=this.calme?0:1;this.yaw=Nt(this.yaw,this.yaw0+s*Math.sin(t*.13)*.025,3,e),this.pit=Nt(this.pit,this.pit0+s*Math.sin(t*.17)*.012,3,e),this.d2=Nt(this.d2??this.dist*1.5,this.dist*this.zoom,3.2,e),this.c2=(this.c2||this.centre.clone()).lerp(this.vise||this.centre,1-Math.exp(-4*e)),this.secousse=Nt(this.secousse,0,6,e);let r=this.secousse*s*.07,a=this.d2;n.position.set(this.c2.x+Math.sin(this.yaw)*Math.cos(this.pit)*a+(Math.random()-.5)*r,this.c2.y+Math.sin(this.pit)*a+(Math.random()-.5)*r,this.c2.z+Math.cos(this.yaw)*Math.cos(this.pit)*a),n.lookAt(this.c2),n.updateProjectionMatrix();let[l,o]=this.dec||[0,0];n.projectionMatrix.elements[8]=-l,n.projectionMatrix.elements[9]=-o,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),this.sol.position.set(this.centre.x-6,13,this.centre.z+4),this.sol.target.position.copy(this.centre),this.fond.position.set(this.c2.x,0,this.c2.z),this.fond.rotation.y=this.yaw,this.up.e.value=this.R.getPixelRatio()*this.h/900}ecran(e,t=0){let n=(e.isVector3?e.clone():this.pos(e,t)).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.h]}touche(e,t){let n=new za;n.setFromCamera(new le(e/this.w*2-1,1-t/this.h*2),this.cam),n.ray.direction.copy(Gt(e/this.w*2-1,1-t/this.h*2,.5).unproject(this.cam).sub(this.cam.position).normalize()),n.ray.origin.copy(this.cam.position);for(let s of[vn,0]){let r=Gt(),a=new wn(Gt(0,1,0),-s);if(!n.ray.intersectPlane(a,r))continue;let l=Math.round(r.x+(this.C.W-1)/2),o=Math.round(r.z+(this.C.H-1)/2);if(l<0||o<0||l>=this.C.W||o>=this.C.H)continue;let c=o*this.C.W+l;if(!(s&&!(this.sE&&Gn(this.C,this.sE,c)>=1)))return c}return-1}dirEcran(e,t){let n=0,s=-2,r=this.ecran(Gt(0,0,0));for(let a=0;a<4;a++){let[l,o]=this.ecran(Gt(dn[a],0,fn[a])),c=l-r[0],h=o-r[1],f=(c*e+h*t)/Math.hypot(c,h)/Math.hypot(e,t);f>s&&(s=f,n=a)}return n}image(e){e=Math.min(e,.1),Is.value+=e;let t=Is.value,n=this.O,s=this.C,r=this.sE,a=this.net?1e3:this.arriere?40:15;this.net=!1;for(let l of this.fond.children){let o=l.userData;if(this.calme)break;l.rotation.z+=(o.vr||0)*e,o.vy&&(l.position.y=o.y0+Math.sin(t*o.vy+o.ph)*.5),o.bal&&(l.rotation.z=Math.sin(t*o.per*2+o.ph)*o.bal)}if(s&&r){this.acteurs.forEach((o,c)=>{o.vu=Nt(o.vu,o.viv===0||o.cache?0:1,14,e);let h=Math.atan2(Math.sin(o.cible-o.ang),Math.cos(o.cible-o.ang));o.ang+=h*(1-Math.exp(-18*e)),o.buter=Nt(o.buter,0,9,e);let f=o.buter>.02?Math.sin(Math.min(1,o.buter)*Math.PI)*.13:0;o.marche=Nt(o.marche||0,o.vit,12,e);let u=o.av*Math.PI,d=o.vit?Math.sin(u)*.07:0,m=f?dn[o.bd]*f:0,_=f?fn[o.bd]*f:0,g=this.acteurs.length>1?this.ecart(c):[0,0];o.ex=Nt(o.ex||0,g[0],10,e),o.ez=Nt(o.ez||0,g[1],10,e),o.G.position.set(o.x+m+o.ex,o.y,o.z+_+o.ez),o.G.visible=o.vu>.02;let p=1+Math.sin(t*2.2+c)*.012,v=o.vu*(o.tp??1);o.corps.scale.set(v*(1.2-d*.5),Math.max(.01,v)*(1.2*p+d*.6),v*(1.2-d*.5)),o.corps.position.y=d+Math.sin(t*2+c*2)*.012,o.corps.rotation.set(o.marche*.2,o.ang,Math.sin(u)*o.marche*.06),o.halo.rotation.z=t*(o.gen?-1.1:.7),o.num&&(o.num.material.opacity=o.vu);let w=o.pts,y=Math.cos(o.ang),A=Math.sin(o.ang),S=Gt(o.G.position.x-A*.1,o.y+.53*1.2*v+d,o.G.position.z-y*.1);(w[0].y<-50||w[0].distanceTo(S)>1.2)&&w.forEach((D,E)=>D.set(S.x-A*E*.06,S.y-E*.05,S.z-y*E*.06)),w[0].copy(S);let x=o.gen?.11:.1;for(let D=1;D<w.length;D++){let E=w[D];E.y-=e*.55,E.x+=(-A*.25+Math.sin(t*3+D*.8+c)*.12)*e,E.z+=(-y*.25+Math.cos(t*2.6+D*.7)*.1)*e;let C=E.clone().sub(w[D-1]),L=C.length()||1;E.copy(w[D-1]).addScaledVector(C,Math.min(1,x/L)),E.y=Math.max(E.y,o.y+.06)}let T=o.ech.geometry.attributes.position;w.forEach((D,E)=>{let C=.07*(1-E/w.length*.5)*o.vu;T.setXYZ(E*2,D.x,D.y+C,D.z),T.setXYZ(E*2+1,D.x,D.y-C,D.z)}),T.needsUpdate=!0,o.ech.visible=o.vu>.1,o.gen&&(o.mats[0].uniforms.o.value=o.vu),o.gen||this.lj.position.set(o.x,o.y+1,o.z+.2)}),n.ouv.forEach((o,c)=>{if(!o)return;let h=r.ouv>>c&1;if(o.v=Nt(o.v??h,h,a*.8,e),o.k===te.porte){let f=s.h[o.i]*vn;o.m.position.y=Ps(.3,-.312,o.v),o.m.material.emissiveIntensity=.06+(1-o.v)*.1}if(o.k===te.pont&&(o.u.o.value=o.v),o.k===te.asc&&(o.m.position.y=-.14+(this.arriere||this.net?o.v:td(Math.min(1,Math.max(0,o.v))))*vn),o.ry){let f=o.ry,u=((this.tps||0)+(f.ry[2]||0))%f.ry[0];f.l.forEach((d,m)=>{let _=Math.floor(u+.02)%f.ry[0]===m;d.material.color.copy(f.c).multiplyScalar(_?2.6:d.userData.on?.9:.12),d.scale.setScalar(_?.85:d.userData.on?.55:.35)})}});for(let o of n.fl||[]){let c=o.b>=0&&r.ouv>>o.b&1,h=-o.d*Math.PI/2-(c?Math.PI:0);o.a=Nt(o.a,h,12,e),o.m.rotation.z=o.a,o.t.offset.y-=e*.7}for(let o of n.pq){let c=s.def[o.i].c,h=1<<"abcdfgh".indexOf(c),f=o.k===te.ordre?r.ord[s.ordL.indexOf(c)]>=s.def[o.i].i:o.k===te.duo?r.ver&h||r.duo[s.duoL.indexOf(o.i)]<=2:o.k===te.levier?r.lev&h:0,u=r.cs.includes(o.i)?1:0;for(let m=0;m<r.n;m++)r.viv>>m&1&&r.a[m]===o.i&&u++;let d=(o.k===te.plaque?s.def[o.i].tps?r.tim[o.b]>0:u>=(s.def[o.i].n||1):f)?1:0;if(o.p=Nt(o.p||0,u?1:0,a,e),o.v=Nt(o.v||0,d,a,e),o.m.position.y=.06-o.p*.045,o.m.material.emissiveIntensity=.22+o.v*1.5,o.tour&&(o.tour.rotation.z=Nt(o.tour.rotation.z,r.lev&h?1.57:0,12,e)),o.an&&o.an.scale.setScalar(1.12+Math.sin(t*3)*.04),o.pts?.forEach((m,_)=>m.material.color.copy(o.c).multiplyScalar(_<u?2.4:.3)),o.min){let m=r.tim[o.b]/o.tps;o.min.geometry.setDrawRange(0,Math.round(40*m)*6),o.min.visible=m>0}}n.cri.forEach((o,c)=>{let h=r.cri>>c&1;o.v=Nt(o.v,h,16,e),o.m.scale.setScalar(Math.max(.001,o.v)),o.m.rotation.y=t*1.3+c,o.m.position.y=o.y+Math.sin(t*2+c)*.06,o.m.visible=o.v>.02}),n.mir.forEach((o,c)=>{let h=r.mir>>c&1?-Math.PI/4:Math.PI/4;o.a=o.a===null?h:Nt(o.a,h,14,e),o.m.rotation.y=o.a}),n.frag.forEach((o,c)=>{let h=r.cas>>c&1;o.v=h?Math.min(3,(o.v||0)+e*2):0,o.m.visible=!h||o.v<1.2,o.m.position.y=s.h[s.fragiles[c]]*vn-.06-o.v*o.v*2.4,o.m.rotation.set(o.v*.7,0,o.v*.5)}),n.gd.forEach(o=>{let c=Math.atan2(Math.sin(o.ang-o.G.rotation.y),Math.cos(o.ang-o.G.rotation.y));o.G.rotation.y+=c*(1-Math.exp(-14*e)),o.a.rotation.set(t*2,t*1.3,0)});for(let o of n.cab){let c=r.can&o.bit;o.v=Nt(o.v||0,c?1:0,12,e),o.m.material.opacity=.22+o.v*.7,o.m.material.color.copy(o.c).multiplyScalar(.7+o.v*1.4)}let l=n.sortie;if(l){let o=!r.cri,c=this.vs=Nt(this.vs??1,o?1:.16,6,e);l.a.scale.setScalar(1+Math.sin(t*2)*.03),l.b.position.y=.06+(.5+.5*Math.sin(t*1.4))*.3*c,l.p.material.uniforms.f.value=1.5*c,l.d.material.uniforms.o.value=c,l.a.material.color.set(this.M.ac).multiplyScalar(.3+1.4*c),l.b.visible=o,this.ls.intensity=7*c}s.lasers.length&&this.faisceaux(s,r,e);for(let o of n.rec||[]){let c=r.can&1<<"abcdfgh".indexOf(s.def[o.i].c);o.v=Nt(o.v||0,c?1:0,12,e),o.l.material.color.set(ii[s.def[o.i].c]).multiplyScalar(.2+o.v*2)}}for(let l=0;l<this.np;l++){let o=this.pv[l];if(o.l<=0)continue;o.l-=e;let c=l*3;if(o.l<=0){this.pp[c+1]=-99;continue}let h=1-o.l/o.L,f=Math.exp(-o.f*e);if(o.but&&h>.35){let u=td((h-.35)/.65);o.fx||(o.fx=[this.pp[c],this.pp[c+1],this.pp[c+2]]);for(let d=0;d<3;d++)this.pp[c+d]=Ps(o.fx[d],o.but[d],u)}else o.fx=null,o.x*=f,o.z*=f,o.y=o.y*f-o.g*e,this.pp[c]+=o.x*e,this.pp[c+1]+=o.y*e,this.pp[c+2]+=o.z*e;this.pc[l*4+3]=o.but?1:Math.min(1,o.l/o.L*1.8),this.ps[l]=o.s*(o.but?1:.4+.6*o.l/o.L)}for(let l of["position","c","s"])this.gp.attributes[l].needsUpdate=!0;for(let l of this.ondes){let o=l.userData;if(o.l<=0){l.visible=!1;continue}o.l-=e;let c=1-Math.max(0,o.l)/o.L;l.scale.setScalar(.15+o.r*(1-(1-c)**3)),l.material.opacity=(1-c)**1.5}this.up.c.value.set(this.M.ac),this.eclat=Nt(this.eclat,0,5,e),this.camera(e),this.rend()}ecart(e){let t=this.sE;if(!(t.viv>>e&1))return[0,0];let n=0,s=0;for(let a=0;a<t.n;a++)t.viv>>a&1&&t.a[a]===t.a[e]&&(a<e&&s++,n++);if(n<2)return[0,0];let r=s/n*6.283+.6;return[Math.cos(r)*.19,Math.sin(r)*.19]}faisceaux(e,t,n){let s=Qu(e,t),r=this.O,a=Is.value,l=0,o=(c,h)=>{let f=r.faisc[l];if(!f){f=r.faisc[l]=new ve(this.gf||=Object.assign(new Kn(1,1,1,8,1,!0),{commun:!0}),new tt({color:Ee("#ff5b4d").multiplyScalar(2.6),...os}));let d=new ve(this.gf,new tt({color:Ee("#ff3b2f").multiplyScalar(.35),...os}));d.scale.set(3.6,1,3.6),f.add(d),this.vie.add(f)}l++;let u=h.clone().sub(c);f.visible=!0,f.position.copy(c).addScaledVector(u,.5),f.scale.set(.017+.004*Math.sin(a*30),u.length(),.017+.004*Math.sin(a*30)),f.quaternion.setFromUnitVectors(Gt(0,1,0),u.normalize())};for(let c of s){if(c.coupe)continue;let h=this.pos(c.pts[0],.36);for(let f=1;f<c.pts.length;f++){let u=f===c.pts.length-1,d=c.pts[f];if(u||e.k[d]===te.miroir){let m=this.pos(d,.36);if(u&&c.fin<0){let _=this.pos(c.pts[f-1],.36),g=m.clone().sub(_),p=e.k[d]===te.mur||e.k[d]===te.porte||e.k[d]===te.laser;m.sub(g.multiplyScalar(p?.46:e.k[d]?.15:0)),Math.random()<n*40&&this.grain(m.x,m.y,m.z,"#ff7a5a",{vx:(Math.random()-.5)*2,vy:Math.random()*1.6,vz:(Math.random()-.5)*2,g:4,l:.35,s:.045})}o(h,m),h=m}}}for(;l<r.faisc.length;l++)r.faisc[l].visible=!1}};function sd(i,e,t,n,s){let r=e.a[t];if(r===n)return 4;let a=new Map([[r,-1]]),l=[r],o={...e,a:e.a.slice()};for(;l.length;){let c=l.shift();o.a[t]=c;for(let h=0;h<4;h++){let f=ju(i,o,t,h);if(f!==1&&f!==2)continue;let u=c+dn[h]+fn[h]*i.W;if(f===2&&u!==n)continue;let d=i.jumeau[u]??u;if(a.has(u)||a.has(d))continue;let m=a.get(c)<0?h:a.get(c);if(a.set(d,m),u===n||d===n)return m;l.push(d)}}return s?-1:4}var ym=(i,e)=>({k:"plaque",c:"a",...i&&{tps:i},...e&&{n:e}}),pn=[{id:"1-1",t:28,e:1,map:["S..",".a.","...","#A#"," E "]},{id:"1-2",t:8,e:1,map:["   #   ","E..S..*","   #   "]},{id:"1-3",t:40,e:1,map:["a...b",".....","..S..","##A##"," #.# "," #B# ","  E  "]},{id:"1-4",t:44,e:1,map:["S...l",".....","##A##"," #.# "," #B# ","  E  "],d:{l:{k:"levier",c:"a"},B:{k:"porte",c:"a",inv:1}}},{id:"1-5",t:40,e:1,map:["S....",".....","..p..",".....",".....","##A##","  .  ","  B  ","  E  "],d:{p:ym(6,2),B:{k:"porte",c:"a"}}},{id:"2-1",t:44,e:2,map:["S...a",".....","##A##",".....","b....","##B##","  E  "]},{id:"2-2",t:30,e:1,map:["u......u","#.S....#"," ##A##  ","   E    "],d:{u:{k:"duo",c:"a",w:1}}},{id:"2-3",t:40,e:1,map:["p.....q","#..S..#"," ##D## ","  ...  "," ##D## ","   E   "],d:{p:ym(9),q:{k:"plaque",c:"b",tps:9},D:{k:"porte",c:"ab"}}},{id:"2-4",t:10,e:2,map:["1.....2","...S...","3.....#","  #A#  ","   E   "],d:{1:{k:"ordre",c:"a",i:1},2:{k:"ordre",c:"a",i:2},3:{k:"ordre",c:"a",i:3}}},{id:"2-5",t:40,e:2,map:["a.S.b",".....","##G##","  *  ","##H##","f...f","##F##","  E  "],d:{G:{k:"porte",c:"ab"},H:{k:"porte",c:"ab",ou:1},f:{k:"plaque",c:"f",tps:5}}},{id:"3-1",t:60,e:1,map:["S....",".o...","....a",".....","##A##","  E  "]},{id:"3-2",t:60,e:1,map:["S...a  ","..o....","......#","##_##  "," #.#   "," #A#   ","  E    "]},{id:"3-3",t:60,e:1,map:["S..     ...","...     ...","a..     ##A","          E"],mv:[{p:[[3,1],[4,1],[5,1],[6,1],[7,1]],k:1,b:4}]},{id:"3-4",t:44,e:1,map:["a....",".....","S....","     ","     ","     "," ... "," .E. "],mv:[{p:[[2,3],[2,4],[2,5]],k:1,c:"a"}]},{id:"3-5",t:60,e:1,map:["a..     ",".o.LL11b","S..   B ","      E "],d:{L:{k:"asc",c:"a"},b:{k:"plaque",c:"b",h:1},B:{k:"porte",c:"b",h:1},E:{k:"sortie",h:1}}},{id:"4-1",t:40,e:1,map:["S..  a",".T.  .","...  T","#A#   "," E    "],d:{T:{k:"tele"}}},{id:"4-2",t:40,e:2,map:["*<.S.>*"," #...# ","  #.#  ","   E   "]},{id:"4-3",t:60,e:1,map:["S.a  x.b",".x.  ...","#B#  #A#"," E    y ","        ","  y.*   "],d:{x:{k:"tele",p:"x"},y:{k:"tele",p:"y"}}},{id:"4-4",t:50,e:1,map:["S.x.b",".....","##A##","##B##","  E  ","     ","a.o.x"],d:{x:{k:"tele",p:"x"}}},{id:"4-5",t:34,e:1,map:["p>>>v","^###v","^#E#v","^#D#v","^S<<q"],d:{p:{k:"plaque",c:"a",tps:9},q:{k:"plaque",c:"b",tps:9},D:{k:"porte",c:"ab"},S:{k:"sol",dep:1}}},{id:"5-1",t:30,e:1,map:["S>l>.AE"],d:{l:{k:"levier",c:"a"},A:{k:"porte",c:"a",inv:1}}},{id:"5-2",t:40,e:1,map:["*.f..","###S.","E...a"],d:{f:{k:"fleche",d:3,c:"a"}}},{id:"5-3",t:50,e:1,map:[".a...",".....","S.L11M..E"],d:{L:{k:"asc",c:"a"},M:{k:"asc",c:"a",inv:1}}},{id:"5-4",t:50,e:1,map:["S...#",".oA..","...#*","#B#  "," E   "],d:{A:{k:"porte",c:"b",inv:1},"*":{k:"plaque",c:"b"}}},{id:"5-5",t:50,e:2,map:["a..S..b","#..#..#","#A#*#B#","...H...","##F#G##","  .#.  ","  E#*  "],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},H:{k:"porte",c:"a",inv:1},F:{k:"porte",c:"ab",inv:1},G:{k:"porte",c:"a"}}},{id:"6-1",t:24,e:1,map:["S...#..",".##~~.a",".##.#..",".......","#A#    "," E     "]},{id:"6-2",t:8,e:1,map:["a.S.*","##N##"," ... "," #A# ","  E  "]},{id:"6-3",t:36,e:1,map:[".S...","L~~.r",".....","##A##","  E  "],d:{L:{k:"laser",d:1},r:{k:"recep",c:"a"},A:{k:"porte",c:"a",inv:1}}},{id:"6-4",t:50,e:1,map:["L....m","#S....","#a....","#....r","##A###","  .   ","  B   ","  E   "],d:{L:{k:"laser",d:1},m:{k:"miroir",m:0},r:{k:"recep",c:"b"}}},{id:"6-5",t:40,e:2,map:["L.....r","#a.S.b#","#~~.~~#","##A####"," ....* ","  #B#  ","   .   ","   C   ","   E   "],d:{L:{k:"laser",d:1},r:{k:"recep",c:"c"},C:{k:"porte",c:"c",inv:1}}},{id:"7-1",t:24,e:1,map:["S.P.a","..###","#A#  "," E   "]},{id:"7-2",t:40,e:1,map:["S..a",".###","A...","###b","EB.."],d:{}},{id:"7-3",t:40,e:1,map:["S.P..#.","..##.#.","#A##..."," E ###a"]},{id:"7-4",t:44,e:1,map:["S....","a###A",".###.","B###b",".###.","c###C",".###.","D###d","E### "]},{id:"7-5",t:50,e:2,map:["a.S.b","#...#","#P#A#","c.#.d","###D#","  .C.","  E  "]},{id:"8-1",t:22,e:1,map:["a.S.H..I..AE"],d:{H:{k:"porte",ry:[4,1,0]},I:{k:"porte",ry:[6,1,3]}}},{id:"8-2",t:40,e:1,map:["a.S..E.","###.###","*...A.."],d:{A:{k:"porte",c:"a",inv:1}},gd:[{x:0,y:2,d:1}]},{id:"8-3",t:40,e:1,map:["S.H.I.. ","a.   .. ","..   #A#","      E "],d:{H:{k:"pont",ry:[8,3,0]},I:{k:"pont",ry:[8,3,4]}}},{id:"8-4",t:40,e:1,map:["u.H.S.I.u","###.A.###","    E    "],d:{u:{k:"duo",c:"a",w:0},H:{k:"porte",ry:[7,1,0]},I:{k:"porte",ry:[5,1,2]}}},{id:"8-5",t:44,e:2,map:["  S....","..p...q","#.....#","##D#D##"," *...* ","  #D#  ","   E   "],d:{p:{k:"plaque",c:"a",tps:5},q:{k:"plaque",c:"b",tps:5},D:{k:"porte",c:"ab"}},gd:[{x:0,y:1,d:1}]},{id:"9-1",t:40,e:1,map:["S.,.a",".###.",",....","#A###"," E   "]},{id:"9-2",t:50,e:1,map:["S.,..","..#o.",",,#..","a.#_#","##A..","  #B#","   E "],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a"}}},{id:"9-3",t:50,e:1,map:["S...a",".,,,.",".,*,.",".,,,.","#A#B#"," E  b"],d:{}},{id:"9-4",t:50,e:2,map:["L.,.m",".S,..","a.,.r","##,##","b...*","##C##","  E  "],d:{L:{k:"laser",d:1},m:{k:"miroir",m:0},r:{k:"recep",c:"c"},C:{k:"porte",c:"abc"}}},{id:"9-5",t:60,e:2,map:["a.S.b",",,,,,",".o...","..#_#","##A.."," ...*"," #B##","  E  "]},{id:"10-1",t:60,e:3,map:["S...a","....#","#A#C#","b.#E ","#B#  ","*.c  "],plan:[[[4,0]],[[0,1],1,[0,3]],[[1,1],2,[1,3],2,[0,5],[2,5]],[[3,1],8,[3,3]]]},{id:"10-2",t:60,e:3,map:["a.S.b","##A##","L...m","#....","c...r","##B##","..*..","##C##","  E  "],d:{L:{k:"laser",d:1},m:{k:"miroir",m:0},r:{k:"recep",c:"d"},C:{k:"porte",c:"cd"}},plan:[[[0,0]],[[4,0]],[2,[2,3],[0,4]],[2,[3,2],"d","b",[2,6],[2,8]]]},{id:"10-3",t:40,e:4,map:["   u   ","   .   ","u..S..u","   .   ","   .   ","  u.u  ","   A   ","   E   "],d:{u:{k:"duo",c:"a",w:1}},plan:[[2,[3,0]],[1,[0,2]],[1,[6,2]],[[2,5]],[[4,5],[3,7]]]},{id:"10-4",t:40,e:5,map:["...S..",",,,,,,",",,,,,,","...p..","##A###","  E   "],d:{p:{k:"plaque",c:"a",n:5}},plan:[["ggbbbdd"],["gbbbd"],["bbb"],["dbbbg"],["ddbbbgg"],["gggbbb",2,[2,5]]]},{id:"10-5",t:34,e:5,fin:"echo",map:["a.f.b","..S..","c.P.d","##A##","##B##","##C##","##D##","##F##","  .  ","  E  "],plan:[[7,"bbbbbbbb"],[[0,0]],[[2,0]],[[4,0]],[[0,2]],[[4,2],14]]}];var so={"1-1":{h:"065a2329",e:1,a:7,p:8,nat:1,ok:1,s:"412|12x4."},"1-2":{h:"3aed9531",e:1,a:6,p:6,nat:1,ok:1,s:"1x3.|3x3."},"1-3":{h:"eb20e946",e:1,a:12,p:18,nat:1,ok:1,s:"00331x4.|4x4.2442x3."},"1-4":{h:"f51b1501",e:1,a:13,p:14,nat:1,ok:1,s:"1x4.20|4112x5."},"1-5":{h:"89d2ad3c",e:1,a:14,p:14,nat:1,ok:1,s:"1122|112x8."},"2-1":{h:"0880a19a",e:2,a:20,p:24,nat:1,ok:1,s:"1x4.|4112x4.33|4x3.112x6."},"2-2":{h:"b540c20a",e:1,a:15,p:17,nat:1,ok:1,s:"01x5.|440331x3.2x3."},"2-3":{h:"2db4939b",e:1,a:14,p:24,nat:1,ok:1,s:"01x3.3x6.|4x10.2x4."},"2-4":{h:"231902a6",e:2,a:13,p:20,nat:1,ok:1,s:"4401x3.|03x3.22|4x5.2x3."},"2-5":{h:"003b078f",e:2,a:15,p:16,nat:1,ok:1,s:"11|33|42x5.113322"},"3-1":{h:"29e7547f",e:0,a:11,p:11,nat:1,ok:1,s:"12321x3.2322"},"3-2":{h:"b40319a2",e:1,a:12,p:14,nat:1,ok:1,s:"441x4.|112x6."},"3-3":{h:"2e11680e",e:1,a:11,p:22,nat:1,ok:1,s:"4x8.22|11214x3.1x3.22"},"3-4":{h:"16b2ba50",e:1,a:7,p:8,nat:1,ok:1,s:"00|112422"},"3-5":{h:"6348f592",e:1,a:11,p:13,nat:1,ok:1,s:"4400|01x6.22"},"4-1":{h:"1d8e1861",e:1,a:9,p:10,nat:1,ok:1,s:"1200|422122"},"4-2":{h:"ff23cb23",e:2,a:9,p:9,nat:1,ok:1,s:"1x3.|3x3.|2x3."},"4-3":{h:"cee5bcf3",e:1,a:22,p:30,nat:1,ok:1,s:"44114x6.2311|1212x3.11330x3.322"},"4-4":{h:"4786eb88",e:1,a:16,p:22,nat:1,ok:1,s:"113x3.1x5.|4x6.1212x3."},"4-5":{h:"77552bac",e:1,a:22,p:32,nat:1,ok:1,s:"4x10.30x4.|30x4.1x4.2x4.3300"},"5-1":{h:"20e9266d",e:1,a:8,p:10,nat:1,ok:1,s:"4411|1x6."},"5-2":{h:"404d782f",e:1,a:8,p:8,nat:1,ok:1,s:"03x3.|23x3."},"5-3":{h:"80423d35",e:1,a:13,p:15,nat:1,ok:1,s:"001413|41x8."},"5-4":{h:"731077bf",e:1,a:11,p:14,nat:1,ok:1,s:"1x3.212|4x3.212x3."},"5-5":{h:"196cd10f",e:1,a:27,p:37,nat:1,ok:1,s:"3x3.4414x3.34x5.1|32322110212x3.0x3.332x3."},"6-1":{h:"a0f3372b",e:1,a:17,p:24,nat:1,ok:1,s:"2x3.1x5.001|4x7.2x3.122"},"6-2":{h:"694370b4",e:1,a:10,p:12,nat:1,ok:1,s:"331x4.|2x3.442"},"6-3":{h:"69603397",e:1,a:8,p:8,nat:1,ok:1,s:"112|12x4."},"6-4":{h:"af2a1427",e:1,a:15,p:22,nat:1,ok:1,s:"442001x4.2|12x3.4x5.2x3."},"6-5":{h:"116d33c0",e:1,a:20,p:24,nat:1,ok:1,s:"334x3.1x4.40|23221x3.332x4."},"7-1":{h:"76a61b98",e:1,a:8,p:10,nat:0,ok:1,s:"1x4.|4412x3."},"7-2":{h:"f1fd4807",e:1,a:22,p:28,nat:0,ok:1,s:"1x3.3x3.2241x3.2|44224x3.1x3.223x3."},"7-3":{h:"a13d3cba",e:1,a:13,p:20,nat:0,ok:1,s:"1x4.22112|4x7.12x3."},"7-4":{h:"a3e1125d",e:1,a:19,p:28,nat:0,ok:1,s:"1x4.2x3.442x4.|4x3.2442x4.442x3."},"7-5":{h:"12f4631b",e:2,a:20,p:23,nat:0,ok:1,s:"412x3.1|3312x3.3|122442x3.32"},"8-1":{h:"0eee60d0",e:1,a:11,p:26,nat:1,ok:1,s:"4x10.33|4x3.11441x7."},"8-2":{h:"535436c5",e:1,a:9,p:14,nat:1,ok:1,s:"41223x3.|4x4.1x3."},"8-3":{h:"93135133",e:1,a:10,p:18,nat:1,ok:1,s:"4x7.2|41x6.2x3."},"8-4":{h:"273604c7",e:1,a:14,p:30,nat:1,ok:1,s:"4x6.334433|4x7.114113x3.232"},"8-5":{h:"120f26a4",e:1,a:24,p:54,nat:1,ok:1,s:"4x12.1x4.2440423x4.|4x14.2242231x4.3322"},"9-1":{h:"5c13079a",e:1,a:9,p:10,nat:1,ok:1,s:"1x4.|422122"},"9-2":{h:"e7c1f4eb",e:1,a:12,p:16,nat:1,ok:1,s:"4x4.2x3.|1x3.2x6."},"9-3":{h:"dc9624e0",e:1,a:12,p:14,nat:1,ok:1,s:"441x4.|112x3.322"},"9-4":{h:"6eb634b5",e:2,a:23,p:38,nat:1,ok:0,s:"4x10.23|01x3.22324233|4x4.12x3.113322"},"9-5":{h:"58bae66e",e:1,a:21,p:26,nat:1,ok:1,s:"323211440011|4x3.12x4.123322"},"10-1":{h:"a1701625",e:3,a:24,p:40,nat:1,ok:0,s:"1x4.|24x3.1223|1244224422311|1x3.24x9.22"},"10-2":{h:"5126cd76",e:3,a:21,p:25,nat:1,ok:0,s:"33|11|442x4.33|4422112232x4."},"10-3":{h:"104bbd21",e:4,a:19,p:23,nat:1,ok:0,s:"4400|43x3.|41x3.|2x3.3|2x3.1322"},"10-4":{h:"4a7242a0",e:5,a:37,p:39,nat:1,ok:0,s:"332x3.11|32x3.1|2x3.|12x3.3|112x3.33|3x3.2x3.441122"},"10-5":{h:"b9097e20",e:5,a:21,p:40,nat:0,ok:0,s:"4x7.2x8.|033|0|011|323|1124x12."}};var rd=[{t:25,e:3,map:[".#.a..",".b,.#S","A#####",".#.#..","B#####","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[2,20,"4x4.033|403323443|03323x3.2x4."]},{t:34,e:2,map:["a~..S.","......",".....#",".#####","......","#####B","E....."],d:{B:{k:"porte",c:"a"}},r:[1,26,"4x7.23x4.0|223x4.221x5.223x5."]},{t:29,e:2,map:["S....a","..b...","#####A","......","###B##","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,24,"41x5.23x3.|1x5.2x3.33223x3."]},{t:30,e:2,map:[".#...a",".bS.#.","#####A","......","..#.#.","#####B","#E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,23,"401x3.33233|01x3.22442x4.3x4."]},{t:28,e:2,map:[".S...",".#..b",".a#..","###A#",".....","B####","E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,23,"32213001x4.2|112x3.4x3.23x3.22"]},{t:26,e:2,map:[".....b",".a....","..S<.#","####A#","......","#####B","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,21,"440301x4.|011224421223x5."]},{t:28,e:2,map:[".....S",".a...b","A#####","......","##B###","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,23,"423x4.1x4.|23x5.22112233"]},{t:28,e:2,map:["...._b","a.#...",".....S","####A#","......","####B#",".....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,20,"3x4.0301x3.2110|4x5.324x6.2x3.1"]},{t:29,e:2,map:[".a..b","#....","....S","A####",".....","###B#","E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,22,"003x3.441x3.|43x4.221x3.223x3."]},{t:30,e:2,map:["#..b##","S.a...","#*.#..","#####.","......","##B###",".....E"],d:{B:{k:"porte",c:"b"}},r:[1,22,"4x5.120011|1x5.2x3.3x3.221x3."]},{t:29,e:2,map:["S#..a","...#.","..b..","###A#","#.#..","###B#","E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,22,"2110112233|4211212442x3.3x3."]},{t:31,e:2,map:[".....","l#..S","##A##","#.b..","#B###","....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,22,"03x4.20112x3.|4x7.33223221x3."]},{t:28,e:2,map:[".S...",".....","...~l","##A##",".b...","###B#","...E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,20,"1x3.220332x3.3|4x6.12x4.122"]},{t:28,e:2,map:[".S...b","a.....","#####A","......","###B##","..#...","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,21,"4x3.2301x5.|1x4.22442332212"]},{t:27,e:2,map:["b....S","..#...","a.....","#A####","......","###B##","...E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,21,"223x5.4400|4223x4.221122"]},{t:30,e:2,map:["S.~b..","....#.","...l..","####.#","......","B#####","..E..."],d:{B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,21,"4x7.12110|1x3.221223x4.2211"]},{t:27,e:2,map:[".S....",".b....",".#...a","A#####","......","###B##","...E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,21,"1x4.2203x4.|4x3.232x3.1x3.22"]},{t:31,e:2,map:["ab>S..","......","###A##","......","......","B#####","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,19,"233034x5.1|4x4.2x4.3x3.221x4."]},{t:26,e:2,map:["....S",".....","b...a",".####",".....","####B",".E..."],d:{B:{k:"porte",c:"b"}},r:[1,23,"4x6.223x4.|223x4.221x4.223x3."]},{t:28,e:2,map:["...a..","......",".S..b.","#####A","......","B#####",".E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,21,"00114x4.122|1x4.223x5.221"]},{t:27,e:2,map:[".....b","....S.","...a..","##A###","....*.","##B###","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,19,"423440011|2332211332211"]},{t:28,e:2,map:[".....",".a.#S","#.###","...b#","#....","###B#","#E..#"],d:{B:{k:"porte",c:"b"}},r:[1,23,"4033232211|0332322112x3.33"]},{t:28,e:2,map:["....S.","a.....",".b..#.","#A####","......","B#####","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,21,"23x4.412|23233223221x4."]},{t:29,e:2,map:[".l~..",".~.S.",".b...","###A#",".....","B####",".E..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,18,"4x9.233|033112x4.3x3.221"]},{t:27,e:2,map:[".b#.l.",".S....","...#..","A#####","......","#####B",".#...E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,20,"11014423x3.0|4423221x5.22"]},{t:26,e:2,map:["a.b.S",".#...","A####","...#.","B####","...#.","....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,20,"43x4.11|3x4.2x5.11211"]},{t:29,e:2,map:["....#.","a.....","..#..S","#A####","......","B#####","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,22,"03x5.440|03x4.2x3.3221x4."]},{t:27,e:2,map:[".S...a",".....#","..b...","###A##","......","####B#","..E..#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,20,"1x4.32233|112x3.44212233"]},{t:28,e:2,map:["a..b..","....S.","......","#####A","......","#B####","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,19,"03x4.4x3.1x3.|4x3.12x3.3x4.223"]},{t:27,e:2,map:["..#S.","a...b","####A","#....","....#","###B#","E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,19,"23x3.1x4.|4412x3.32x3.3x3."]},{t:30,e:2,map:[".S.a..","......","......","###A##",".....q","#####B",".E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1},q:{k:"levier",c:"a"}},r:[1,19,"44114x5.1|112x4.1131223x4."]},{t:27,e:2,map:["#.#..S","....#.","...a.b","A#####","......","B#####","..E#.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,19,"4x3.223311|223x5.2x4.11"]},{t:28,e:2,map:["....#","bSa..","A####",".....","....*","#B###","..E#."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"14x8.33|3221x4.23x3.221"]},{t:26,e:2,map:[".....l",".S#b..","###A##","..#...",".#....","##B###","...E.#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,19,"01x4.4233|40112x4.3221"]},{t:26,e:2,map:["...*#","..a.S","##.##","b#...",".....","##B##","....E"],d:{B:{k:"porte",c:"b"}},r:[1,19,"332x3.330|430232x5.11"]},{t:26,e:2,map:[".S...a","b.....","####A#","......","#####B",".....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,19,"1x4.23x5.|1x3.224x3.2122"]},{t:26,e:2,map:["S....",".b...","....a","##A##",".....","###B#","...E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,19,"1x4.2203x3.|44112x3.42122"]},{t:27,e:2,map:[".p.S.b","......","#####A","......","......","B#####","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:5}},r:[1,19,"4334x4.1x4.|112x4.3x5.22"]},{t:27,e:2,map:[".a.bS",".....","#A###",".....",".....","####B","...E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"43x3.4x4.11|23x3.221x3.2x3.3"]},{t:26,e:2,map:["......","..b#Sa","#A####","....##","#.....","##B###","#..E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"4x4.103x3.2|0332324212x3.1"]},{t:27,e:2,map:["...#a.",".Sb...","####A#","#.....","####B#","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"1x3.0233|41x3.242x3.3x4."]},{t:28,e:2,map:["......","*....S","....l.","A#####","..##..","B#####","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1},l:{k:"levier",c:"a"}},r:[1,18,"4x4.2302|3x5.2x5.1x4."]},{t:27,e:2,map:["....b.",".S....",".a....","#####A","......","###B##","..E..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"4x4.2001x3.|1x4.224233223"]},{t:27,e:2,map:[".p#.S.","#..b.#","......","####A#","......","B#####","E..#.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:5}},r:[1,18,"23x3.04x3.211|4x3.2x4.3x4.22"]},{t:29,e:2,map:[".a...","#....","..b.S","####A",".....","B####","..E.#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"003x3.4x3.122|4x5.223x4.2211"]},{t:27,e:2,map:[".#aS..","......","....b.","A#####","......","###B##","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"4x4.341122|223x3.221x3.221"]},{t:29,e:2,map:["....S*","..a#..","..#...","A#####","..#*..","..E.#."],d:{A:{k:"porte",c:"a"}},r:[1,20,"413x3.2|332323221211023"]},{t:26,e:2,map:[".#...a","#b...S","####A#",".....#","#B####","#....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"023x4.|3223x3.221x4."]},{t:26,e:2,map:["......","...S..","..b..a","A#####","......","###B##","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"4112443x3.|23x3.221x3.221"]},{t:27,e:2,map:["...#l","..b..","S....","####A","..#..","####B",".E..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,18,"4x7.011|01x4.02x6.3x3."]},{t:27,e:2,map:["S...b","....a","###A#",".....","....#","###B#","E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,18,"1x4.2440|41x3.2x6.3x3."]},{t:27,e:2,map:["..#S.",".p..b","####A",".....","....#","B####",".E..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:8}},r:[1,18,"2334x4.1x3.|412x3.323x3.221"]},{t:27,e:2,map:[".#.bS","p....","####A",".....","#B###","..E.#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:9}},r:[1,18,"23x4.41101|4x4.2x3.3x3.221"]},{t:26,e:2,map:["S....#","..a...","...b..",".#####","....*.","###B##","..E.#."],d:{B:{k:"porte",c:"b"}},r:[1,17,"4x4.1x3.22|2x4.1x4.3223"]},{t:23,e:2,map:["*#..#","..Tl.","..S.T","##A##","....#","B####","E#.#."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1},l:{k:"levier",c:"a"},T:{k:"tele"}},r:[1,15,"100212330|4x3.223322"]},{t:25,e:2,map:[".#S.l",".b...","#A###",".....","####B","..E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,17,"11423x3.|23221x3.2233"]},{t:27,e:2,map:[".b.S.",".a...","A####",".....","....#","B####","....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"4233440|23x3.2x5.1x4."]},{t:25,e:2,map:["a..b.",".....",".S...","####A",".....","##B##","E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"00341x3.|1x3.22332233"]},{t:27,e:2,map:[".b..S.",".p....","......","#####A","......","B#####","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:9}},r:[1,17,"23x3.4x6.0|412x4.3x5.22"]},{t:26,e:2,map:["a.....","..bS..","##A###","......","##B###",".E.*.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,15,"03x3.112|4x3.3242x3.133"]},{t:27,e:2,map:["S#...","....l","#....","##A##",".....","#B###","....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1},l:{k:"levier",c:"a"}},r:[1,19,"21x4.402|42112x3.3221x3."]},{t:26,e:2,map:["a...b#","...S..","#A####","......","##B###","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"03x3.1x4.|443324212233"]},{t:28,e:2,map:["...S.",".a...","####A","...q.","#B###",".....","..E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1},q:{k:"levier",c:"a"}},r:[1,17,"2334x6.0|412x3.313x3.2212"]},{t:27,e:2,map:["....aS",".....b","#A####","......","####B#","......",".....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"4x4.34x3.12|23x4.221x3.2212"]},{t:27,e:2,map:["....Sa","......",".b....","####A#","......","###B##","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"41223x4.|2x3.4x3.23223x3."]},{t:26,e:2,map:["a..b..","...S..","#####A","......","####B#",".E...."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"03x3.1x3.|4411223223x3."]},{t:28,e:2,map:[".##.S",".a.b.","####A",".....","#B###",".....","..#E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"23x3.4x3.11|4x3.2x3.3x3.22112"]},{t:26,e:2,map:["S.b..#","#.#.a.","#A####","......","####B#","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,17,"1x4.244033|4x3.12x3.1x3.22"]},{t:25,e:2,map:["...b..","..#...",".aS...","#####A",".#....","###B##",".....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"4430011|1x3.22332211"]},{t:26,e:2,map:["....S.","..lb..","......","###A##","......","#B####","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,16,"2334x3.1|2232233221x3."]},{t:25,e:2,map:["....a","b...S","#A###",".....","###B#",".....","...E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"44023x4.|3x3.242112x3."]},{t:28,e:2,map:[".S....","..l.b.",".#####","......","......","#####B","...E.."],d:{B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,18,"4x6.1x3.2|23221x5.2x3.33"]},{t:26,e:2,map:["..b.S",".a...","###A#",".....",".....","####B","..E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"23x3.4401|44232212x3.33"]},{t:26,e:2,map:["##S...","....p.","####.#","..b...","#####B","......","...E.."],d:{B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:5}},r:[1,18,"112x3.33|4112x3.12x3.33"]},{t:25,e:2,map:["....a.","b.S...","###A##","......","#B####","#.E..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"01123x4.|44124233221"]},{t:25,e:2,map:["Sb..#","#..a.","#A###","...##","B####","..E.#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"1x3.2033|4412x3.32211"]},{t:28,e:2,map:["#.#..a","...Sb#","###A##","......","B#####","....E#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"0114x3.32|4x3.223x3.221x4."]},{t:26,e:2,map:["#l....","b.S...","A#####","......","......","###B##",".#...E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,16,"034x4.23|33221x3.2x3.11"]},{t:26,e:2,map:["...b..","..S.a.","A#####","..#...","......","####B#","...#.E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"114x5.03|3322121x3.221"]},{t:26,e:2,map:["bl....","....#.",".....S","##.###","......","#B####","#...E."],d:{B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,18,"003x5.|43x3.223221x3."]},{t:26,e:2,map:["b.#.a",".S...","##A##","...#.",".....","##B##","..E#."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"110123x3.03|4x3.124x3.2x4."]},{t:27,e:2,map:["......",".a....","....S.","A#####","......","##B###",".....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,18,"03x3.4x3.0|3x4.2211221x3."]},{t:25,e:2,map:["..bS.","a....","##A##",".....",".....","####B","....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"23x3.44011|442322112x3."]},{t:25,e:2,map:["....b",".a#S.","####A",".....","#B###","#E..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"0332401x3.|4x3.1223x3.22"]},{t:29,e:2,map:[".S...#",".....a","##A###",".....#","B#####","......","...E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,18,"1x3.214x3.3|4x3.12x3.33221x3.2"]},{t:25,e:2,map:[".S..b",".a...","####A",".....","##B##",".E.##"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"4x3.201x3.|1x3.2x3.33223"]},{t:27,e:2,map:["abS..#",".#....","#####A","......","#B####","......",".E...#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"44334x5.1|1121223x4.2x3."]},{t:28,e:2,map:["...a..","..Sb..","###A##","......","#####B","......","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,16,"014x3.2|4122112x3.3x5."]},{t:27,e:2,map:["......","S..a..","......","#####A","#.....","##B###","..E..#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,17,"4x3.1x3.4x4.0|1x5.2x3.3x3.22"]},{t:26,e:2,map:["a....",".S...","####A",".....","....q","####B","..E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1},q:{k:"levier",c:"a"}},r:[1,15,"4034x4.1|1x3.2x3.02x3.33"]},{t:27,e:2,map:["...S..","...l.b","......",".#####","......","B#####",".....E"],d:{B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,17,"4x4.112|223x3.2x4.1x5."]},{t:27,e:2,map:[".....","ao..S","###A#",".....","##B##",".....",".E..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,15,"03x4.2440|4x5.32232x3.3"]},{t:26,e:2,map:["...pS","b....","####.",".....","#B###",".....","....E"],d:{B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:8}},r:[1,17,"423x4.|2x3.3x3.221x3.2"]},{t:24,e:2,map:["S..p.",".....","###.#",".##..","..b..","###B#","#..E."],d:{B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:5}},r:[1,17,"1x3.2x4.3|41x3.2x6."]},{t:28,e:2,map:[".b..S","...l#","#.###",".....",".....","####B","..E.."],d:{B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,17,"4x7.3x3.|3233221x3.2x3.33"]},{t:24,e:2,map:["....S",".p...","#.###","..b..",".....","B####","E...."],d:{B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:7}},r:[1,17,"423x3.221|23x3.2x3.322"]},{t:24,e:2,map:[".a#..","..S..","....b","####A",".....","###B#","...E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,15,"43021x3.2|1122442322"]},{t:24,e:2,map:["a...S","..b..","###A#",".....","##B##","...E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,15,"3x4.112|4423223221"]},{t:26,e:2,map:["b....",".l..S","####.",".....","B####","....E"],d:{B:{k:"porte",c:"b"},l:{k:"levier",c:"a"}},r:[1,17,"403x4.|223x4.221x4."]},{t:26,e:2,map:[".....","S#..a","##A##",".....","#B###","..E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,17,"01x4.2440|440112x3.3221"]},{t:24,e:2,map:[".*..#","Sa##.","..b..",".####",".....","####B","...E."],d:{B:{k:"porte",c:"b"}},r:[1,15,"4401221|2x3.1x4.223"]},{t:25,e:2,map:["..S.ba",".#....",".....#","#A####","..#...","B#####","...E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,15,"1x3.443|223223221x3."]},{t:25,e:2,map:["...S.","..#.a",".b...","####A",".....","####B",".#E.."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,15,"41223x3.|12x3.442x3.33"]},{t:25,e:2,map:["p....","#.bS#","##A##",".#...",".....","B####","E#..."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:9}},r:[1,15,"03x3.44112|4x3.32x3.3322"]},{t:25,e:2,map:[".S...b","....a.","......","#A####","......","##B###","E....."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,15,"1x3.2401|442x4.12233"]},{t:25,e:2,map:[".S....","..#..a","......","#####A",".#....","####B#","....E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,17,"41x4.2440|1x4.2x4.322"]},{t:26,e:2,map:[".....a","S.....","......","###A##","......","####B#",".....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,17,"01x5.442|441x3.2x3.1221"]},{t:25,e:2,map:["a.#S#","...b.","##A##","....#","##B##","#.E.#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"b"}},r:[1,15,"233031211|4x3.232442x3."]},{t:25,e:2,map:["S.....","#.....","...a..","A#####","......","#B####","E....#"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,16,"1x3.22440|41223221223"]},{t:27,e:2,map:["......","..b...","..a.S#",".#####","......","###B##",".....E"],d:{B:{k:"porte",c:"b"}},r:[1,16,"4x6.033|3x4.221x3.2211"]},{t:27,e:2,map:["S..b.",".p...","##.##",".....","#....","####B",".E..."],d:{B:{k:"porte",c:"b"},p:{k:"plaque",c:"a",tps:9}},r:[1,16,"4x5.1x3.|112x3.112x3.3x3."]},{t:26,e:2,map:["....S","a....","#....","###R#",".....","#B###","..E.."],d:{B:{k:"porte",c:"a",inv:1},R:{k:"porte",c:"a",ry:[6,3,3]}},r:[1,16,"23x4.4x3.0|442232233221"]},{t:24,e:2,map:["......","...a.S","b.....","###.##","......","#####B","....E."],d:{B:{k:"porte",c:"b"}},r:[1,16,"423x5.|2332211223"]},{t:27,e:2,map:["..#..","#a.S.","...#.","####A",".....","B####","...E."],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,16,"334x5.0|12x3.3x4.221x3."]},{t:26,e:2,map:["S....","....#","#..a.","##A##","...*.","E...."],d:{A:{k:"porte",c:"a"}},r:[1,16,"1x3.22|4112x4.123x3."]},{t:27,e:2,map:["b.aS.","#..##",".#...","###.#",".....","####B","E...."],d:{B:{k:"porte",c:"b"}},r:[1,16,"4x4.3x3.|3221221223x4."]},{t:28,e:2,map:["....a#","S.#...","#R####","...#..","B#####","....E."],d:{B:{k:"porte",c:"a",inv:1},R:{k:"porte",c:"a",ry:[6,3,1]}},r:[1,16,"01x4.442|4x4.1223221x4."]},{t:25,e:2,map:["S..a..","....b.",".#####","......","####B#",".....#","...E.."],d:{B:{k:"porte",c:"b"}},r:[1,16,"441x4.2|2x3.1x4.2x3.3"]},{t:26,e:2,map:["ba...","...S.",".....",".####",".....","##B##","....E"],d:{B:{k:"porte",c:"b"}},r:[1,16,"4x4.03x3.|23x3.22112211"]},{t:27,e:2,map:["..S...","...a..","......","##A###","......","B#####",".....E"],d:{A:{k:"porte",c:"a"},B:{k:"porte",c:"a",inv:1}},r:[1,16,"124x3.0|2x4.33221x5."]}];var ad=(i=Date.now())=>Math.floor((i+36e5)/864e5),y1={"<":">",">":"<"},M1=[0,3,2,1];function S1(i){return{...i,map:i.map.map(e=>[...e].reverse().map(t=>y1[t]||t).join("")),r:[i.r[0],i.r[1],as(to(i.r[2]).map(e=>e.map(t=>t<4?M1[t]:t)))]}}function od(i){let e=rd.length,t=Math.floor(i/e),n=(i*7+t*3)%e,s=rd[e%7?n:i%e];return t%2&&(s=S1(s)),{L:{...s,id:"jour"},m:(i*3+1)%9}}var $e,Ds,si,Or,ro,bm=!0,Mm=.7,ld=.9,ao=null,Sm,Ns=0,cd=0,ls=0,Gi,hd=[[110,[0,2,3,7,10],[0,3,1,4],66,"sine"],[123.5,[0,3,5,7,10],[0,2,3,1],76,"triangle"],[98,[0,2,5,7,9],[0,1,3,2],70,"triangle"],[116.5,[0,2,4,7,11],[0,4,2,3],72,"sine"],[103.8,[0,1,5,7,8],[0,3,0,1],80,"square"],[92.5,[0,2,3,7,8],[0,2,4,2],54,"sine"],[110,[0,3,5,6,10],[0,1,3,1],78,"triangle"],[98,[0,2,3,7,9],[0,3,2,4],92,"square"],[87.3,[0,1,3,7,8],[0,4,1,3],86,"triangle"],[130.8,[0,2,4,7,9],[0,3,2,4],64,"sine"]],ht=(i,e)=>{let[t,n]=hd[i],s=n.length;return t*2**((n[(e%s+s)%s]+12*Math.floor(e/s))/12)};function Jc(i=window.AudioContext||window.webkitAudioContext,e){if($e){$e.state==="suspended"&&$e.resume();return}if(!e&&!i)return;$e=e||new i({latencyHint:.12}),Ds=$e.createDynamicsCompressor(),Ds.threshold.value=-14,Ds.ratio.value=5,Ds.connect($e.destination),Gi=$e.createBiquadFilter(),Gi.type="lowpass",Gi.frequency.value=18e3,si=$e.createGain(),Or=$e.createGain(),si.connect(Gi).connect(Ds),Or.connect(Ds),ro=$e.createConvolver();let t=$e.sampleRate*2.8|0,n=$e.createBuffer(2,t,$e.sampleRate);for(let l=0;l<2;l++){let o=n.getChannelData(l);for(let c=0;c<t;c++)o[c]=(Math.random()*2-1)*(1-c/t)**3.2}ro.buffer=n;let s=$e.createGain();s.gain.value=.34,ro.connect(s).connect(Ds);let r=$e.createGain();r.gain.value=.6,Gi.connect(r).connect(ro);let a=$e.createGain();a.gain.value=.4,Or.connect(a).connect(ro),ud({})}function ud({musique:i,effets:e,vibrations:t}){i!==void 0&&(Mm=i),e!==void 0&&(ld=e),t!==void 0&&(bm=t),$e&&(si.gain.setTargetAtTime(Mm*1.5,$e.currentTime,.1),Or.gain.setTargetAtTime(ld*1.9,$e.currentTime,.02))}var oo=i=>{if(bm)try{navigator.vibrate?.(i)}catch{}};function Tm(i){$e&&(i?$e.suspend():$e.resume())}function He(i,e,t,n,s,r={}){let a=$e.createOscillator(),l=$e.createGain();a.type=i,a.frequency.setValueAtTime(e,t),r.f2&&a.frequency.exponentialRampToValueAtTime(r.f2,t+(r.df||n)),r.det&&(a.detune.value=r.det),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+(r.att||.005)),l.gain.exponentialRampToValueAtTime(1e-4,t+n);let o=a;if(r.lp){let c=$e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r.lp,t),r.lp2&&c.frequency.exponentialRampToValueAtTime(r.lp2,t+n),c.Q.value=r.q||.7,a.connect(c),o=c}if(r.pan){let c=$e.createStereoPanner();c.pan.value=r.pan,o.connect(c),o=c}o.connect(l).connect(r.but||Or),a.start(t),a.stop(t+n+.05)}var $c;function mn(i,e,t,n,s,r=1,a={}){if(!$c){$c=$e.createBuffer(1,$e.sampleRate*2,$e.sampleRate);let h=$c.getChannelData(0);for(let f=0;f<h.length;f++)h[f]=Math.random()*2-1}let l=$e.createBufferSource();l.buffer=$c,l.loop=!0;let o=$e.createBiquadFilter();o.type=a.t||"bandpass",o.Q.value=r,o.frequency.setValueAtTime(n,i),o.frequency.exponentialRampToValueAtTime(s,i+e);let c=$e.createGain();c.gain.setValueAtTime(1e-4,i),a.inv?(c.gain.exponentialRampToValueAtTime(t,i+e*.85),c.gain.linearRampToValueAtTime(1e-4,i+e)):(c.gain.linearRampToValueAtTime(t,i+.008),c.gain.exponentialRampToValueAtTime(1e-4,i+e)),l.connect(o).connect(c).connect(a.but||Or),l.start(i,Math.random()),l.stop(i+e+.05)}function wm(i){ao!==i&&(ao=i,!(i===null||!$e)&&(cd=0,Ns=Math.max(Ns,$e.currentTime+.1),clearInterval(Sm),Sm=setInterval(b1,90)))}var Fr=i=>{ls=i};function b1(){if(!(!$e||$e.state!=="running"||ao===null))for(Ns<$e.currentTime&&(Ns=$e.currentTime+.05);Ns<$e.currentTime+.35;)T1(ao,cd,Ns),Ns+=60/hd[ao][3]/4,cd++}function T1(i,e,t){let[n,,s,r,a]=hd[i],l=e>>4,o=e&15,c=s[(l>>1)%4],h=60/r,f=u=>{let d=Math.sin(u*127.1+i*31.7)*43758.5;return d-Math.floor(d)};if(e%32===0)for(let[u,d,m]of[[0,.06,0],[2,.042,-.4],[4,.036,.4],[6,.022,.2]])for(let _ of[-7,6])He("sawtooth",ht(i,c+u)*(u?1:.5)*1,t,h*9.6,d,{att:h*2.6,lp:260+130*f(l),lp2:700,det:_,pan:m,but:si});(o===0||ls>2&&o===10)&&He("sine",ht(i,c)/2,t,h*2.4,.2,{att:.03,but:si}),(e%64===28||e%64===44)&&He("sine",ht(i,c+10+(f(e)*5|0)),t,3.4,.05,{att:.01,pan:f(e+1)-.5,but:si}),ls>0&&f(e%32+3)<.42+ls*.07&&He(a,ht(i,c+5+[0,2,4,7,4,2,5,9][e+(l&1)*3&7]),t,.55,a==="square"?.022:.05,{lp:1500,pan:o&1?.5:-.5,but:si}),ls>1&&o%4===2&&He("triangle",ht(i,c+12+(f(o+l)*3|0)),t,1.2,.028,{pan:.6*(f(e)-.5),but:si}),ls>2&&o%2===0&&mn(t,.05,o%8===4?.06:.025,7e3,5200,1.5,{but:si}),ls>3&&o%8===0&&He("sine",120,t,.32,.34,{f2:42,df:.12,but:si}),ls>4&&o%4===0&&He("sawtooth",ht(i,c+15+(o>>2)),t,.8,.016,{lp:2600,but:si})}var bt=0,Am=i=>{bt=i},Em={pas:i=>{mn(i,.05,.09,900+Math.random()*300,380,1.2),He("sine",170+Math.random()*25,i,.06,.07,{f2:90})},bute:i=>{He("sine",130,i,.12,.22,{f2:70}),mn(i,.05,.08,400,200)},plaque:i=>{He("sine",ht(bt,7),i,.5,.15),He("triangle",ht(bt,7)/2,i,.14,.2,{f2:ht(bt,7)/2.4})},relache:i=>He("sine",ht(bt,5),i,.25,.08,{f2:ht(bt,4)}),levier:i=>{mn(i,.04,.25,2600,1200,3),He("triangle",ht(bt,5),i+.03,.3,.16),He("triangle",ht(bt,9),i+.1,.4,.13)},ouvre:i=>{mn(i,.45,.13,240,900,1.4),He("sawtooth",62,i,.4,.1,{lp:300,f2:88})},ferme:i=>{mn(i,.3,.12,800,180,1.4),He("sine",95,i+.16,.22,.26,{f2:48})},cristal:i=>[10,12,14,17].forEach((e,t)=>He("sine",ht(bt,e),i+t*.055,.9,.12,{pan:t*.3-.45})),pousse:i=>{mn(i,.24,.2,320,210,2.2),He("sine",74,i,.2,.16)},comble:i=>{He("sine",110,i+.08,.5,.5,{f2:34}),mn(i+.08,.35,.3,500,90,.7,{t:"lowpass"})},tele:i=>{He("sine",300,i,.34,.14,{f2:1900}),He("sine",1900,i+.1,.4,.08,{f2:420}),mn(i,.35,.1,800,5200,2)},miroir:i=>{He("sine",1250,i,.7,.08),He("sine",1875,i+.02,.9,.06),mn(i,.1,.08,3e3,1500,4)},ordre:(i,e=1)=>{He("sine",ht(bt,7+e*2),i,.7,.16),He("triangle",ht(bt,2+e*2),i,.3,.1)},faux:i=>{He("sawtooth",150,i,.35,.11,{lp:700,f2:90}),He("sawtooth",159,i,.35,.1,{lp:700,f2:94})},duo:i=>He("sine",ht(bt,9),i,.6,.16),accord:i=>[5,7,9,12,14].forEach(e=>He("sine",ht(bt,e),i,1.8,.11,{att:.01})),casse:i=>{mn(i,.3,.3,1500,220,.8);for(let e=0;e<4;e++)He("triangle",220+Math.random()*400,i+Math.random()*.14,.1,.08,{f2:90})},efface:i=>{He("sawtooth",520,i,.6,.13,{lp:1800,lp2:200,f2:55}),mn(i,.5,.2,4e3,260,1.2)},echo:i=>{[0,.13,.26,.39].forEach((e,t)=>{He("sine",ht(bt,9),i+e,.8,.2/(t+1),{pan:t%2?.5:-.5}),He("sine",ht(bt,12),i+e+.04,.8,.13/(t+1))})},rembobine:i=>{mn(i,.75,.35,300,5200,1.6,{inv:1}),He("sawtooth",70,i,.72,.1,{att:.5,f2:560,lp:1500}),He("sine",1500,i,.6,.05,{f2:210}),Gi&&(Gi.frequency.cancelScheduledValues(i),Gi.frequency.setTargetAtTime(260,i,.08),Gi.frequency.setTargetAtTime(18e3,i+.75,.35))},gagne:i=>{[0,2,4,5,7,9,10,12].forEach((e,t)=>He("sine",ht(bt,e+5),i+t*.07,1.4,.13,{pan:Math.sin(t)*.6}));for(let e of[0,2,4,7])He("triangle",ht(bt,e+5),i+.56,3,.1,{att:.02}),He("sawtooth",ht(bt,e),i+.56,3.2,.035,{att:.15,lp:1400});He("sine",ht(bt,0)/2,i+.56,2.6,.36),mn(i+.4,1.4,.06,6e3,2e3,1)},etoile:(i,e=0)=>{He("sine",ht(bt,10+e*2),i,1,.18),He("sine",ht(bt,15+e*2),i+.05,1,.09)},tic:i=>{He("sine",1150,i,.05,.09),mn(i,.02,.08,4e3,3e3,3)},part:i=>{He("sine",ht(bt,5),i,.3,.13,{f2:ht(bt,7)})},clic:i=>{He("sine",720,i,.07,.1,{f2:980})},retour:i=>He("sine",760,i,.09,.09,{f2:480}),pose:i=>{He("triangle",330,i,.08,.14,{f2:260})}};function Rt(i,e){!$e||$e.state!=="running"||ld===0||Em[i]?.($e.currentTime+.005,e)}var d2=Object.keys(Em);var Cm=["fr","en"],jc=0,dd=i=>{jc=Math.max(0,Cm.indexOf(i)),document.documentElement.lang=Cm[jc]},yn=i=>Array.isArray(i)?i[jc]??i[0]:i,V=(i,...e)=>{let t=A1[i];return t?yn(t).replace(/\$(\d)/g,(n,s)=>e[s]):i},A1={slogan:["Ton pass\xE9 est la cl\xE9 de ton avenir","Your past is the key to your future"],continuer:["Continuer","Continue"],commencer:["Commencer","Begin"],campagne:["Campagne","Campaign"],jour:["\xC9CHO du jour","Daily ECHO"],classements:["Classements","Leaderboards"],createur:["Cr\xE9ateur","Creator"],collection:["Collection","Collection"],reglages:["Param\xE8tres","Settings"],autres:["Autres jeux","Other games"],pause:["Pause","Pause"],reprendre:["Reprendre","Resume"],recommencer:["Tout recommencer","Restart room"],quitter:["Quitter la salle","Leave room"],suivant:["Salle suivante","Next room"],rejouer:["Rejouer","Replay"],carte:["Carte","Map"],fini:["Salle franchie","Room cleared"],partager:["Partager","Share"],e1:["Termin\xE9e","Cleared"],e2:["$0 \xC9CHO ou moins","$0 ECHO or fewer"],e2p:["$0 \xC9CHOS ou moins","$0 ECHOES or fewer"],e20:["Sans aucun \xC9CHO","Without any ECHO"],e3:["$0 actions ou moins","$0 actions or fewer"],echos:["\xC9CHOS","ECHOES"],actions:["actions","actions"],record:["Record","Best"],paradoxe:["Paradoxe","Paradox"],mieux:["Moins d\u2019\xC9CHOS que pr\xE9vu !","Fewer ECHOES than intended!"],boucle:["Boucle $0","Loop $0"],derniere:["Derni\xE8re boucle","Last loop"],efface:["Effac\xE9","Erased"],pret:["Bouge pour lancer le temps","Move to start time"],glisse:["Glisse ou touche une case","Swipe or tap a tile"],fin1:["Reste ici, puis referme la boucle","Stay here, then close the loop"],fin2:["Il refait tes gestes","It repeats your moves"],fige:["Temps fig\xE9","Time frozen"],indice:["Indice","Hint"],indices:["Indices","Hints"],i2:["Un m\xE9canisme","A mechanism"],i3:["La prochaine boucle","The next loop"],i4:["Voir la solution","Watch the solution"],voir:["Montrer","Show"],demo:["D\xE9monstration","Demonstration"],arreter:["Arr\xEAter","Stop"],i3a:["Ton prochain \xC9CHO doit suivre cette trace.","Your next ECHO should follow this trail."],i3b:["\xC0 toi, maintenant : la sortie est accessible.","Your turn now: the exit can be reached."],i3c:["Tes \xC9CHOS actuels ne m\xE8nent pas \xE0 la solution connue. Repars de z\xE9ro pour suivre la trace.","Your current ECHOES don\u2019t lead to the known solution. Restart to follow the trail."],mplaque:["Quelqu\u2019un doit rester sur cette dalle.","Someone must stay on this plate."],mlevier:["Chaque passage sur ce levier l\u2019inverse.","Each step on this lever flips it."],mordre:["Les num\xE9ros se marchent dans l\u2019ordre.","Step on the numbers in order."],mduo:["Ces dalles doivent \xEAtre foul\xE9es au m\xEAme instant.","These plates must be stepped on at the same instant."],mcristal:["Un \xC9CHO peut ramasser un cristal pour toi.","An ECHO can pick up a crystal for you."],mpasse:["Ce voile te bloque, mais pas ton \xC9CHO. Continue d\u2019avancer contre lui : le geste est enregistr\xE9.","This veil stops you, not your ECHO. Keep walking into it: the move is recorded."],mlaser:["Un corps coupe le faisceau.","A body cuts the beam."],mfragile:["Ces dalles ne portent qu\u2019un seul passage par boucle.","These tiles hold only one crossing per loop."],mmiroir:["Pousse le miroir pour le tourner.","Push the mirror to turn it."],mcaisse:["Une caisse p\xE8se autant que toi.","A crate weighs as much as you do."],monde:["Monde $0","World $0"],verrou:["$0 \xE9toiles pour ouvrir ce monde","$0 stars to open this world"],stats:["Statistiques","Statistics"],trophees:["Troph\xE9es","Trophies"],tenues:["Apparences","Outfits"],effets:["Effets temporels","Time effects"],secret:["Secret","Secret"],porte:["Port\xE9","Worn"],etoiles:["\xE9toiles","stars"],sboucles:["Boucles referm\xE9es","Loops closed"],sechos:["\xC9CHOS cr\xE9\xE9s","ECHOES created"],spas:["Pas effectu\xE9s","Steps taken"],stemps:["Temps de jeu","Play time"],ssalles:["Salles franchies","Rooms cleared"],sjours:["D\xE9fis du jour r\xE9ussis","Daily rooms cleared"],seff:["Fois effac\xE9","Times erased"],musique:["Musique","Music"],sons:["Effets sonores","Sound effects"],vibr:["Vibrations","Vibration"],langue:["Langue","Language"],calme:["R\xE9duire les animations","Reduce motion"],dalton:["Mode daltonien","Colour-blind mode"],pasapas:["Temps pas \xE0 pas","Step-by-step time"],pasapas2:["Le temps n\u2019avance que si tu bouges","Time only moves when you do"],qualite:["Qualit\xE9","Quality"],q0:["L\xE9g\xE8re","Light"],q1:["Normale","Normal"],q2:["Haute","High"],traces:["Traces au sol","Floor trails"],compte:["Sauvegarde en ligne","Online save"],pseudo:["Ton pseudo","Your nickname"],creer:["Cr\xE9er","Create"],jai:["J\u2019ai d\xE9j\xE0 un code","I have a code"],code:["Ton code","Your code"],codeq:["Entre ton code","Enter your code"],garde:["Garde ce code : il rend ta partie sur un autre t\xE9l\xE9phone.","Keep this code: it restores your game on another phone."],valider:["Valider","OK"],deco:["D\xE9connecter","Sign out"],suppr:["Supprimer mon compte en ligne","Delete my online account"],sur:["Toucher encore pour confirmer","Tap again to confirm"],synchro:["Partie synchronis\xE9e","Game synced"],reseau:["Pas de connexion","No connection"],pris:["Pseudo d\xE9j\xE0 pris","Nickname taken"],mauvais:["Code inconnu","Unknown code"],errnom:["2 \xE0 14 lettres","2 to 14 letters"],plein:["R\xE9essaie plus tard","Try again later"],refuse:["Refus\xE9 par le serveur","Rejected by server"],cjour:["Jour","Day"],csem:["Semaine","Week"],ctout:["Historique","All time"],cvide:["Personne encore. La place est libre.","No one yet. The spot is yours."],points:["pts","pts"],jouer:["Jouer","Play"],tonres:["Ton r\xE9sultat","Your result"],envoi:["R\xE9sultat enregistr\xE9","Result saved"],pseudoq:["Choisis un pseudo pour entrer au classement","Pick a nickname to join the leaderboard"],mes:["Mes salles","My rooms"],commu:["Communaut\xE9","Community"],neuve:["Nouvelle salle","New room"],essayer:["Essayer","Test"],publier:["Publier","Publish"],publie:["Publi\xE9e","Published"],avant:["Termine d\u2019abord ta salle","Clear your room first"],effacer:["Supprimer","Delete"],duree:["Dur\xE9e","Duration"],recent:["R\xE9centes","New"],aime:["Populaires","Popular"],signaler:["Signaler","Report"],signale:["Signal\xE9e, merci","Reported, thanks"],parcode:["Code de salle","Room code"],vide:["Rien ici pour l\u2019instant","Nothing here yet"],manque:["Il faut un d\xE9part et une sortie","A start and an exit are needed"],trop:["Limite atteinte pour aujourd\u2019hui","Daily limit reached"],double:["Cette salle existe d\xE9j\xE0","This room already exists"],copie:["Copi\xE9","Copied"],gomme:["Gomme","Eraser"],regler:["R\xE9gler","Tune"],par:["par $0","by $0"],circuit:["Circuit","Circuit"],inverse:["Invers\xE9","Inverted"],poids:["Poids","Weight"],minuteur:["Minuteur","Timer"],rythme:["Rythme","Rhythm"],sens:["Sens","Direction"],numero:["Num\xE9ro","Number"],hauteur:["En hauteur","Raised"],paire:["Paire","Pair"],cote:["C\xF4t\xE9","Side"],psol:["Sol","Floor"],pmur:["Mur","Wall"],pdep:["D\xE9part","Start"],psortie:["Sortie","Exit"],pplaque:["Dalle","Plate"],pporte:["Porte","Door"],plevier:["Levier","Lever"],pcaisse:["Caisse","Crate"],pcristal:["Cristal","Crystal"],pfosse:["Fosse","Pit"],ppont:["Pont","Bridge"],pasc:["Ascenseur","Lift"],ptele:["Portail","Portal"],pfleche:["Sens unique","One-way"],psilence:["Silence","Silence"],pfragile:["Fragile","Fragile"],plaser:["Laser","Laser"],precep:["Capteur","Sensor"],pmiroir:["Miroir","Mirror"],ppresent:["Voile du pr\xE9sent","Present veil"],ppasse:["Voile du pass\xE9","Past veil"],pordre:["S\xE9quence","Sequence"],pduo:["Accord","Accord"],pgarde:["Gardien","Warden"],pplat:["Plateforme","Platform"],sans3d:["La 3D est d\xE9sactiv\xE9e sur ce navigateur","3D is disabled in this browser"],finA:["Il est sorti.","He is out."],finB:["Il ne se retournera pas. Il croit avoir march\xE9 seul.","He won\u2019t look back. He thinks he walked alone."],finC:["Tu n\u2019\xE9tais pas le prisonnier.","You were never the prisoner."],finD:["Tu \xE9tais la voix qui r\xE9pond.","You were the voice that answers."]},Zc=[[["Le Couloir","Corridor"],["La Chambre","Chamber"],["Le Puits","Well"],["La Galerie","Gallery"],["Le Seuil","Threshold"],["La Serre","Greenhouse"],["Le Hangar","Hangar"],["La Crypte","Crypt"],["Le Jardin","Garden"],["La Tour","Tower"],["Le Th\xE9\xE2tre","Theatre"],["La Machine","Machine"],["Le Quai","Dock"],["La Verri\xE8re","Skylight"],["Le Labyrinthe","Maze"],["La Clairi\xE8re","Clearing"]],[["des absents","of the Absent"],["de minuit","of Midnight"],["du retour","of Return"],["sans fin","without End"],["des reflets","of Reflections"],["de verre","of Glass"],["aux pas perdus","of Lost Steps"],["de l\u2019aube","of Dawn"],["des murmures","of Whispers"],["du dimanche","of Sunday"],["de sel","of Salt"],["du vertige","of Vertigo"],["des promesses","of Promises"],["d\u2019hier","of Yesterday"],["du dernier train","of the Last Train"],["en sourdine","in Mute"]]],Vi=(i,e)=>jc?`${Zc[0][i][1]} ${Zc[1][e][1]}`:`${Zc[0][i][0]} ${Zc[1][e][0]}`,Rm=[["L\u2019\xC9veil","Awakening"],["La Synchronisation","Synchrony"],["Les Vestiges","Remnants"],["La Fracture","Fracture"],["L\u2019Inversion","Inversion"],["Le Silence","Silence"],["Le Paradoxe","Paradox"],["La D\xE9synchronisation","Desync"],["L\u2019Effondrement","Collapse"],["L\u2019Origine","Origin"]],fd=[[`Si tu lis ceci, c\u2019est que je n\u2019ai pas r\xE9ussi.
Pas encore.`,`If you are reading this, I did not make it.
Not yet.`],[`On m\u2019avait dit que le temps \xE9tait une ligne.
Ici, il est tomb\xE9 et il s\u2019est cass\xE9.`,`They told me time was a line.
Here, it fell and it broke.`],[`Des traces de pas dans la poussi\xE8re.
Elles \xE9taient \xE0 ma taille.`,`Footprints in the dust.
They were my size.`],[`J\u2019ai entendu une voix derri\xE8re le mur.
Elle disait ce que j\u2019allais dire.`,`I heard a voice behind the wall.
It was saying what I was about to say.`],[`L\u2019exp\xE9rience devait ramener quelqu\u2019un.
Une seule personne.`,`The experiment was meant to bring someone back.
Only one.`],[`Ici, m\xEAme les \xC9CHOS se taisent.
C\u2019est l\xE0 que j\u2019ai su que je n\u2019avais jamais \xE9t\xE9 seul.`,`Here, even ECHOES fall silent.
That is how I knew I had never been alone.`],[`Je fais des gestes qui ne servent \xE0 rien.
Plus tard, quelqu\u2019un les terminera.`,`I make gestures that lead nowhere.
Later, someone will finish them.`],[`Combien de boucles ?
L\u2019horloge du hall a renonc\xE9 \xE0 compter.`,`How many loops?
The clock in the hall gave up counting.`],[`Tout s\u2019effondre.
Il ne reste assez d\u2019\xE9nergie que pour une seule sortie.`,`Everything is collapsing.
There is only enough power left for one exit.`],[`Je me souviens, maintenant.
Ce n\u2019est pas moi qu\u2019on devait ramener.`,`I remember now.
I was never the one they meant to bring back.`]],Br={"1-1":[["Le premier pas","First Step"],["La porte ne tient que si la dalle est foul\xE9e. Et si tu y \xE9tais d\xE9j\xE0 ?","The door only holds while the plate is pressed. What if you were already there?"]],"1-2":[["Deux directions","Two Ways"],["La boucle est trop courte pour tout faire. Pas pour deux.","The loop is too short for one. Not for two."]],"1-3":[["Un seul pour deux","One for Two"],["Un \xC9CHO n\u2019est pas oblig\xE9 de rester immobile.","An ECHO doesn\u2019t have to stand still."]],"1-4":[["Vases communicants","Seesaw"],["Quand une porte s\u2019ouvre, l\u2019autre se ferme. Quelqu\u2019un doit changer d\u2019avis.","When one door opens, the other shuts. Someone has to change their mind."]],"1-5":[["Rendez-vous","Rendezvous"],["Cette dalle est trop lourde pour toi seul.","This plate is too heavy for you alone."]],"2-1":[["Passe-muraille","Through the Walls"],["Le deuxi\xE8me profite du premier. Et toi des deux.","The second relies on the first. You rely on both."]],"2-2":[["D\u2019un m\xEAme pas","In Step"],["M\xEAme instant, distances diff\xE9rentes : le plus proche doit patienter.","Same instant, different distances: the closest one must wait."]],"2-3":[["Deux mains","Two Hands"],["Les deux dalles gardent leur \xE9lan quelques instants.","Both plates stay lit for a moment."]],"2-4":[["Un, deux, trois","One, Two, Three"],["Seul, tu cours trop. Partage les num\xE9ros.","Alone you run too far. Share the numbers."]],"2-5":[["Le sas","The Airlock"],["L\u2019une des portes demande deux \xC9CHOS, la suivante un seul.","One door needs two ECHOES, the next only one."]],"3-1":[["Poids mort","Dead Weight"],["Une caisse ne se lasse jamais d\u2019attendre.","A crate never tires of waiting."]],"3-2":[["Combler le vide","Filling the Void"],["Une seule caisse. \xC0 quoi sert-elle le mieux ?","Only one crate. Where does it help most?"]],"3-3":[["La navette","The Shuttle"],["La navette ne t\u2019attend pas. Ton \xC9CHO, si.","The shuttle won\u2019t wait for you. Your ECHO will."]],"3-4":[["Le passeur","The Ferryman"],["Il faut quelqu\u2019un \xE0 la man\u0153uvre pendant la travers\xE9e.","Someone has to run the ferry while you cross."]],"3-5":[["Monte-charge","Freight Lift"],["La caisse et toi pouvez monter ensemble.","You and the crate can ride together."]],"4-1":[["L\u2019autre rive","The Far Shore"],["Ce qui entre d\u2019un c\xF4t\xE9 ressort de l\u2019autre.","What goes in one side comes out the other."]],"4-2":[["Sans retour","No Return"],["On ne revient pas de ces impasses. Alors n\u2019y va pas toi-m\xEAme.","No one returns from those dead ends. So don\u2019t go yourself."]],"4-3":[["Trois \xEEles","Three Isles"],["Un m\xEAme \xC9CHO peut servir sur deux \xEEles.","One ECHO can serve on two isles."]],"4-4":[["De l\u2019autre c\xF4t\xE9","The Other Side"],["La caisse se pousse d\u2019un seul c\xF4t\xE9. Trouve comment y arriver.","The crate only moves from one side. Find the way there."]],"4-5":[["Le man\xE8ge","The Carousel"],["Un tour entier est long. Partez \xE0 deux moments diff\xE9rents.","A full lap is long. Leave at different times."]],"5-1":[["Le tourniquet","The Turnstile"],["Ton passage referme la porte. Il en faudrait un second.","Passing through shuts the door. It would take a second pass."]],"5-2":[["Contresens","Wrong Way"],["Le sens unique n\u2019est pas d\xE9finitif.","One-way is not forever."]],"5-3":[["Bascule","The Balance"],["Quand l\u2019un monte, l\u2019autre descend. Il faudra changer en route.","As one rises the other falls. It must change midway."]],"5-4":[["Le poids de trop","One Weight Too Many"],["Cette porte-l\xE0 pr\xE9f\xE8re qu\u2019on la laisse tranquille.","That door prefers to be left alone."]],"5-5":[["Tout et son contraire","Opposites"],["Le m\xEAme geste ouvre ici et ferme l\xE0. Note l\u2019ordre des portes.","One gesture opens here and shuts there. Mind the order of the doors."]],"6-1":[["La zone muette","The Mute Zone"],["Les \xC9CHOS ne survivent pas au silence. Fais le tour.","ECHOES don\u2019t survive silence. Go around."]],"6-2":[["Toi seul","Only You"],["Le voile dor\xE9 n\u2019accepte que toi. Que peut faire ton \xC9CHO, en haut ?","The golden veil only lets you through. What can your ECHO do up here?"]],"6-3":[["\xC0 contre-jour","Backlit"],["La porte s\u2019ouvre dans le noir.","The door opens in the dark."]],"6-4":[["Le miroir","The Mirror"],["La lumi\xE8re part du mauvais c\xF4t\xE9.","The light goes the wrong way."]],"6-5":[["\xC9clipse","Eclipse"],["Un \xC9CHO peut tenir une porte, puis cacher la lumi\xE8re.","An ECHO can hold a door, then hide the light."]],"7-1":[["Geste inutile","Useless Gesture"],["Avance contre le voile. Insiste. Ton \xC9CHO, lui, passera.","Walk into the veil. Insist. Your ECHO will get through."]],"7-2":[["Je t\u2019ouvre, tu m\u2019ouvres","You First"],["Ton \xC9CHO aura besoin de toi pour finir ses gestes.","Your ECHO will need you to finish its moves."]],"7-3":[["\xC0 l\u2019aveugle","Blind Walk"],["Dessine le chemin dans ta t\xEAte, puis marche-le sans avancer.","Draw the path in your mind, then walk it without moving."]],"7-4":[["\xC0 tour de r\xF4le","Taking Turns"],["Une porte chacun, jusqu\u2019en bas. Laisse-toi du temps entre chaque.","One door each, all the way down. Leave time in between."]],"7-5":[["Le n\u0153ud","The Knot"],["L\u2019un traverse le voile, l\u2019autre attend une porte qui n\u2019est pas encore ouverte.","One crosses the veil, the other waits for a door that isn\u2019t open yet."]],"8-1":[["Contretemps","Offbeat"],["Regarde les cadrans tourner avant de partir.","Watch the dials turn before you go."]],"8-2":[["Le gardien","The Warden"],["Un gardien enferm\xE9 ne fait de mal \xE0 personne.","A locked-up warden harms no one."]],"8-3":[["Pas japonais","Stepping Stones"],["Le deuxi\xE8me pont appara\xEEt quand le premier s\u2019\xE9teint.","The second bridge appears as the first fades."]],"8-4":[["Horloges f\xE2ch\xE9es","Quarrelling Clocks"],["Les deux portes ne s\u2019ouvrent jamais ensemble, mais on peut attendre derri\xE8re.","The doors never open together, but you can wait behind them."]],"8-5":[["La ronde","The Patrol"],["Suis le gardien plut\xF4t que de le croiser.","Follow the warden rather than cross it."]],"9-1":[["Un seul passage","Single Crossing"],["Chaque dalle ne porte qu\u2019une personne. \xC0 chacun son chemin.","Each tile holds one crossing. To each their own path."]],"9-2":[["Terrain meuble","Loose Ground"],["La caisse a d\xE9j\xE0 trouv\xE9 sa place : en dessous d\u2019elle.","The crate\u2019s place is right below it."]],"9-3":[["Marelle","Hopscotch"],["Un chemin pour toi, un chemin pour lui, jamais le m\xEAme.","One path for you, one for it, never the same."]],"9-4":[["Derni\xE8re lumi\xE8re","Last Light"],["Trois choses doivent tenir en m\xEAme temps, dont la lumi\xE8re.","Three things must hold at once, light included."]],"9-5":[["Le grand \xE9cart","The Great Divide"],["Pousse avant que le sol ne manque.","Push before the floor runs out."]],"10-1":[["Poup\xE9es russes","Nesting Dolls"],["Chaque \xC9CHO ouvre la voie au suivant, toujours plus loin.","Each ECHO opens the way for the next, ever deeper."]],"10-2":[["Le ch\u0153ur","The Choir"],["Trois \xC9CHOS aux dalles, et toi \xE0 la lumi\xE8re.","Three ECHOES on the plates, and you on the light."]],"10-3":[["L\u2019accord parfait","Perfect Accord"],["Cinq dalles, un seul instant. Compte les pas de chacun.","Five plates, one instant. Count everyone\u2019s steps."]],"10-4":[["Le poids du pass\xE9","The Weight of the Past"],["Cinq pr\xE9sences sur une dalle, six chemins, et aucun ne sert deux fois.","Five presences on one plate, six paths, none used twice."]],"10-5":[["\xC9cho","Echo"],["Une seule sortie. Et si ce n\u2019\xE9tait pas la tienne ?","One exit. What if it isn\u2019t yours?"]]},Kc=[["eveil",["Premier \xC9CHO","First ECHO"],["Refermer une boucle","Close a loop"]],["m1",["\xC9veill\xE9","Awake"],["Finir le monde 1","Finish world 1"]],["m5",["\xC0 l\u2019envers","Upside Down"],["Finir le monde 5","Finish world 5"]],["m10",["Celui qui reste","The One Who Stays"],["Atteindre l\u2019Origine","Reach the Origin"]],["parf",["Monde parfait","Perfect World"],["Toutes les \xE9toiles d\u2019un monde","Every star in a world"]],["e75",["Astronome","Astronomer"],["75 \xE9toiles","75 stars"]],["e150",["Ciel plein","Full Sky"],["Toutes les \xE9toiles","Every star"]],["cinq",["Foule intime","Intimate Crowd"],["5 \xC9CHOS en m\xEAme temps","5 ECHOES at once"]],["jour1",["Aujourd\u2019hui","Today"],["R\xE9ussir un \xC9CHO du jour","Clear a daily ECHO"]],["jour7",["Une semaine","One Week"],["R\xE9ussir 7 \xC9CHOS du jour","Clear 7 daily ECHOES"]],["archi",["Architecte","Architect"],["Terminer une salle de ta cr\xE9ation","Clear a room you built"]],["b100",["Cent retours","A Hundred Returns"],["Refermer 100 boucles","Close 100 loops"]],["paradoxe",["Paradoxe","Paradox"],["Finir avec moins d\u2019\xC9CHOS que pr\xE9vu","Finish with fewer ECHOES than intended"],1],["immobile",["Rien du tout","Nothing at All"],["Laisser filer une boucle sans bouger","Let a loop run out without moving"],1],["seul",["Face \xE0 face","Face to Face"],["\xCAtre six sur la m\xEAme case","Stand six on one tile"],1],["garde",["Mauvaise rencontre","Bad Encounter"],["\xCAtre effac\xE9 10 fois","Be erased 10 times"],1],["silence",["Chut","Hush"],["Perdre un \xC9CHO dans le silence","Lose an ECHO to silence"],1]];var Rn=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,Ri={retour:Rn('<path d="M15 5l-7 7 7 7"/>'),gauche:Rn('<path d="M15 4l-8 8 8 8"/>'),droite:Rn('<path d="M9 4l8 8-8 8"/>'),menu:Rn('<path d="M5 8h14M5 16h14"/>'),indice:Rn('<path d="M9 17h6M10 20h4M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/>'),retire:Rn('<circle cx="10" cy="7" r="3"/><path d="M4 19c0-4 2.5-6.500 6-6.500 1.500 0 2.800.4 3.800 1.200M15 17h6"/>'),zero:Rn('<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400M7 3v4h4"/>'),oeil:Rn('<path d="M2.500 12S6 6 12 6s9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"/><circle cx="12" cy="12" r="2.600"/>'),fige:Rn('<path d="M9 6v12M15 6v12"/>'),va:Rn('<path d="M8 5l11 7-11 7z"/>'),boucle:Rn('<path d="M12 5l-7 7 7 7M19 5l-7 7 7 7"/>'),fini:Rn('<path d="M5 12l5 5 9-10"/>'),plus:Rn('<path d="M12 5v14M5 12h14"/>')};var E1="https://wnslwzysltikdmxxqmop.supabase.co",pd="sb_publishable_b_wloQIHDCDBTA2A9OcyAQ_OUZ92kP6";async function Pm(i,e){let t=new AbortController,n=setTimeout(()=>t.abort(),12e3);try{let s=await fetch(E1+i,{method:"POST",signal:t.signal,headers:{apikey:pd,...pd.startsWith("ey")&&{Authorization:"Bearer "+pd},"Content-Type":"application/json"},body:JSON.stringify(e)});return s.ok?await s.json():{erreur:"reseau"}}catch{return{erreur:"reseau"}}finally{clearTimeout(n)}}var Us=(i,e={})=>Pm("/rest/v1/rpc/echo_"+i,e),md=i=>Pm("/functions/v1/echo-jeu",i);var Im={mur:{},sol:{h:[0,1],dep:[1],caisse:[1],cristal:[1]},sortie:{h:[0,1]},plaque:{c:1,n:[1,2,3,4,5],tps:[0,4,8,12],h:[0,1]},levier:{c:1},porte:{c:1,inv:[0,1],ry:2},pont:{c:1,inv:[0,1],ry:2},asc:{c:1,inv:[0,1]},fleche:{d:[0,1,2,3]},tele:{p:["x","y"]},laser:{d:[0,1,2,3]},recep:{c:1},miroir:{m:[0,1]},present:{},passe:{},silence:{},fragile:{},fosse:{},ordre:{c:1,i:[1,2,3,4]},duo:{c:1,w:[1]}},Hn=(i,e,t)=>Number.isInteger(i)&&i>=e&&i<=t;function gd(i){if(!i||typeof i!="object"||JSON.stringify(i).length>6e3||!Hn(i.t,15,140)||!Hn(i.e,0,5)||!Array.isArray(i.map)||!Hn(i.map.length,1,9))return!1;let e=i.map[0]?.length;if(!Hn(e,1,8)||i.map.some(s=>typeof s!="string"||s.length!==e)||!i.d||typeof i.d!="object")return!1;let t=i.map.join(""),n={};for(let s of t){if(s===" ")continue;let r=i.d[s];if(!Object.hasOwn(i.d,s)||!r||!Object.hasOwn(Im,r.k))return!1;n[r.k]=(n[r.k]||0)+1,r.dep&&(n.dep=(n.dep||0)+1),r.k==="tele"&&(n[r.p]=(n[r.p]||0)+1)}for(let s in i.d){let r=i.d[s],a=Im[r.k];if(s.length!==1||!a)return!1;for(let l in r){if(l==="k")continue;let o=a[l];if(o===void 0||(o===1?!/^[a-dfgh]$/.test(r[l]):o===2?!(Array.isArray(r[l])&&r[l].length===3&&[4,6,8].includes(r[l][0])&&Hn(r[l][1],1,4)&&Hn(r[l][2],0,7)):!o.includes(r[l])))return!1}if(["plaque","levier","recep","ordre","duo","asc"].includes(r.k)&&!r.c||["porte","pont"].includes(r.k)&&!r.c==!r.ry)return!1}return!(n.dep!==1||!n.sortie||n.x&&n.x!==2||n.y&&n.y!==2||i.gd&&(!Array.isArray(i.gd)||i.gd.length>4||i.gd.some(s=>!Hn(s.x,0,e-1)||!Hn(s.y,0,i.map.length-1)||!Hn(s.d,0,3)||Object.keys(s).length!==3))||i.mv&&(!Array.isArray(i.mv)||i.mv.length>4||i.mv.some(s=>Object.keys(s).some(r=>!"pkb".includes(r))||s.k!==1||s.b!==4||!Array.isArray(s.p)||!Hn(s.p.length,2,9)||s.p.some(r=>!Array.isArray(r)||!Hn(r[0],0,e-1)||!Hn(r[1],0,i.map.length-1))))||Object.keys(i).some(s=>!["t","e","map","d","gd","mv"].includes(s)))}var cs=8,Lm=9,C1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!$%&()+,-.:;=?@[]^_{}~",R1=i=>`<svg viewBox="0 0 24 24">${i}</svg>`,Qc={gomme:['<path d="M5 14l8-9 6 5-8 9H8z"/><path d="M5 20h14"/>'],sol:['<path d="M3 12l9-5 9 5-9 5z"/>',["h"]],mur:['<path d="M3 9l9-5 9 5v6l-9 5-9-5zM3 9l9 5 9-5M12 14v6"/>'],dep:['<path d="M12 4c-4 4-3 8-3 9l-3 7h12l-3-7c0-1 1-5-3-9z"/>'],sortie:['<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',["h"]],plaque:['<ellipse cx="12" cy="13" rx="8" ry="5"/><path d="M12 3v7M9 7l3 3 3-3"/>',["c","n","tps"]],porte:['<path d="M5 20V5h14v15M5 12h14"/>',["cr","inv"]],levier:['<path d="M4 18h16M12 18L7 6"/><circle cx="7" cy="5" r="2"/>',["c"]],cristal:['<path d="M12 3l5 9-5 9-5-9zM7 12h10"/>'],caisse:['<path d="M5 5h14v14H5zM5 5l14 14"/>'],fosse:['<path d="M4 6h16v12H4zM8 10h8v4H8z"/>'],pont:['<path d="M3 9h18M3 15h18M7 9v6M12 9v6M17 9v6"/>',["cr","inv"]],asc:['<path d="M5 19h14M12 15V4M8 8l4-4 4 4"/>',["c","inv"]],tele:['<path d="M12 5a7 7 0 1 1-7 7 5 5 0 1 1 5 5"/>',["p"]],fleche:['<path d="M7 6l6 6-6 6M13 6l6 6-6 6"/>',["d"]],passe:['<path d="M5 20V4M9 20V4M13 20V4M17 20V4" stroke-dasharray="3 3"/>'],present:['<path d="M5 20V4M9 20V4M13 20V4M17 20V4"/>'],silence:['<circle cx="12" cy="12" r="8"/><path d="M6.500 17.500l11-11"/>'],fragile:['<path d="M4 5h16v14H4zM12 5l-2 5 4 3-3 6"/>'],laser:['<path d="M3 9h6v6H3zM9 12h12"/>',["d"]],recep:['<path d="M15 7h6v10h-6zM3 12h8M8 9l3 3-3 3"/>',["c"]],miroir:['<path d="M5 19L19 5M4 12h5M12 9V4"/>',["m"]],ordre:['<path d="M6 8l2-2v8M12 6h4l-4 8h4"/><path d="M4 19h16"/>',["c","i"]],duo:['<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',["c"]],garde:['<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.500"/>',["d"]],plat:['<path d="M7 13h10v3H7zM4 9h3M4 9l2-2M4 9l2 2M20 9h-3M20 9l-2-2M20 9l-2 2"/>',["d"]]},P1={c:[..."abcdfg"],cr:[..."abcdfg","r1","r2","r3"],n:[1,2,3,4,5],tps:[0,4,8,12],inv:[0,1],h:[0,1],p:["x","y"],d:[0,1,2,3],m:[0,1],i:[1,2,3,4]},Dm={r1:[4,2,0],r2:[6,3,3],r3:[8,3,4]},I1=["\u2191","\u2192","\u2193","\u2190"],L1=i=>{let e={a:'<circle r="6"/>',b:'<path d="M0-7L7 5.500H-7z"/>',c:'<path d="M-5.500-5.500h11v11h-11z"/>',d:'<path d="M0-8L8 0 0 8-8 0z"/>',f:'<path d="M-2.500-7h5v4.500H7v5H2.500V7h-5V2.500H-7v-5h4.500z"/>',g:'<path d="M0-7l6 3.500v7L0 7l-6-3.500v-7z"/>'}[i];return`<svg viewBox="-9 -9 18 18" style="width:17px;height:17px" fill="${ii[i]}">${e}</svg>`},eh=class{constructor(e){Object.assign(this,e),this.opt={c:"a",cr:"a",n:1,tps:0,inv:0,h:0,p:"x",d:1,m:0,i:1},this.outil="sol";let t=this.$("#editeur"),n=this.h;this.nom=n("h2"),this.out=n("div",{id:"eout"}),this.op=n("div",{id:"eopt"}),this.bas=n("div",{id:"ebas"}),t.append(n("header",{},n("button",{class:"rd","aria-label":"retour",html:Ri.retour,onclick:()=>{this.clic("retour"),this.mes()}}),n("button",{class:"titre",onclick:()=>{this.clic(),this.cur.nom=[Math.random()*16|0,Math.random()*16|0],this.garde(1),this.titre()}},this.nom),n("button",{class:"rd","aria-label":"annuler",html:Ri.zero,onclick:()=>this.annule()})),n("div",{id:"epal"},this.op,this.out,this.bas))}niveau(e){let t=this.cur.g,n=0,s=cs-1,r=0,a=Lm-1,l=(m,_)=>t[_*cs+m];if(!e){let m=[];for(let _=0;_<t.length;_++)t[_]&&m.push([_%cs,_/cs|0]);if(!m.length)return null;n=Math.min(...m.map(_=>_[0])),s=Math.max(...m.map(_=>_[0])),r=Math.min(...m.map(_=>_[1])),a=Math.max(...m.map(_=>_[1]))}let o={},c={},h=[],f=[],u=[],d=0;for(let m=r;m<=a;m++){let _="";for(let g=n;g<=s;g++){let p=l(g,m);if(!p){_+=" ";continue}if(p.k==="garde"&&(f.push({x:g-n,y:m-r,d:p.d}),p={k:"sol"}),p.k==="plat"){let w=[[g-n,m-r]],y=g+dn[p.d],A=m+fn[p.d];for(;y>=n&&A>=r&&y<=s&&A<=a&&!l(y,A);)w.push([y-n,A-r]),y+=dn[p.d],A+=fn[p.d];w.length>1&&u.push({p:w,k:1,b:4}),_+=" ";continue}let v=JSON.stringify(p);c[v]||(c[v]=C1[d++],o[c[v]]=p),_+=c[v]}h.push(_)}return{t:this.cur.t,e:this.cur.e,map:h,d:o,...f.length&&{gd:f},...u.length&&{mv:u}}}mes(e=0){this.enEdition(null),this.fini(),this.teinte(0);let{h:t,bt:n,clic:s}=this,r=this.E,a=t("div"),l=e===0?[n("+ "+V("neuve"),()=>{let o=Array(cs*Lm).fill(null);for(let c=2;c<7;c++)for(let h=2;h<6;h++)o[c*cs+h]={k:"sol"};o[2*cs+2]={k:"sol",dep:1},o[6*cs+5]={k:"sortie"},r.mes.unshift({g:o,t:45,e:2,m:Math.random()*9|0,nom:[Math.random()*16|0,Math.random()*16|0]}),this.sauve(),this.ouvre(0)},"plein"),...r.mes.map((o,c)=>t("button",{class:"lg",onclick:()=>{s(),this.ouvre(c)}},t("span",{},Vi(...o.nom),t("small",{},o.id?`${V("publie")} \xB7 ${this.cd(o.id)}`:o.ok?V("e1"):"\u2026")),t("b",{html:Ri.droite,style:"width:22px"})))]:[t("div",{style:"display:flex;gap:8px;margin-bottom:14px"},this.champ=t("input",{type:"text",placeholder:V("parcode"),"aria-label":V("parcode"),maxlength:9}),n(V("valider"),()=>this.ouvreCode(this.champ.value))),t("div",{style:"display:grid;place-items:center;margin-bottom:8px"},this.segm([["nouveau",V("recent")],["aime",V("aime")]],"nouveau",o=>this.liste(o,a))),a];this.feuille(V("createur"),[t("div",{style:"display:grid;place-items:center;margin:2px 0 18px"},this.segm([[0,V("mes")],[1,V("commu")]],e,o=>this.mes(o))),...l],this.accueil),e&&this.liste("nouveau",a)}cd(e){return"E"+(e*7919+100003).toString(36).toUpperCase()}dc(e){let t=parseInt(String(e).trim().replace(/^E/i,""),36),n=(t-100003)/7919;return Number.isInteger(n)&&n>0?n:0}async liste(e,t){let{h:n}=this,s=a=>t.replaceChildren(n("p",{class:"vide"},a));s("\u2026");let r=await this.rpc("niveaux",{p_tri:e,p_code:this.E.cp?.code||""});if(r?.erreur)return s(V("reseau"));if(!r.length)return s(V("vide"));t.replaceChildren(...r.map(a=>n("button",{class:"lg",onclick:()=>{this.clic(),this.joue(a)}},n("span",{},Vi(a.a,a.b),n("small",{},`${V("par",a.auteur)} \xB7 ${a.niveau.e} ${V("echos")} \xB7 \u2713 ${a.reussis}`)),n("b",{},"\u2665 "+a.coeurs))))}async ouvreCode(e){let t=this.dc(e),n=t?await this.rpc("niveau",{p_id:t,p_code:this.E.cp?.code||""}):null;if(!n||n.erreur)return this.dis(V(n?.erreur?"reseau":"vide"));this.joue(n)}joue(e){let{h:t,bt:n}=this;if(!gd(e.niveau))return this.dis(V("refuse"));this.lance({...e.niveau,id:"c"+e.id},{type:"commu",m:e.id%9,nom:Vi(e.a,e.b),quitte:()=>this.mes(1),fin:async({e:s,a:r,b:a})=>{let l=this.E.cp?.code;l&&this.juge({a:"reussi",code:l,id:e.id,boucles:as(a)});let o=n((e.aime?"\u2665 ":"\u2661 ")+(e.coeurs||0),async()=>{if(!l)return this.dis(V("pseudoq"));e.aime=!e.aime,e.coeurs+=e.aime?1:-1,o.textContent=(e.aime?"\u2665 ":"\u2661 ")+e.coeurs;let c=await this.rpc("avis",{p_code:l,p_id:e.id,p_quoi:"coeur",p_oui:e.aime});c.erreur&&this.err(c)});this.boite(t("h2",{},Vi(e.a,e.b)),t("p",{},`${s} ${s>1?V("echos"):"\xC9CHO"} \xB7 ${r} ${V("actions")}`),n(V("commu"),()=>this.mes(1),"plein"),t("div",{class:"ln"},o,n(V("signaler"),async()=>{if(!l)return this.dis(V("pseudoq"));let c=await this.rpc("avis",{p_code:l,p_id:e.id,p_quoi:"signale",p_oui:!0});c.erreur?this.err(c):this.dis(V("signale"))})))}})}ouvre(e){this.fini(),this.i=e,this.cur=this.E.mes[e],this.hist=[],this.montre("editeur"),this.teinte(this.cur.m),this.musiqueDe(this.cur.m),this.enEdition(this),this.Sc.marges=innerWidth>innerHeight?[60,20,190,20]:[70,10,262,10],this.Sc.zoom=1,this.Sc.vise=null,this.titre(),this.palette(),this.dessine()}titre(){this.nom.textContent=Vi(...this.cur.nom)}garde(e){let t=this.cur;t.id&&(t.id=0),e||(t.ok=null),this.sauve(),this.boutons()}annule(){let e=this.hist.pop();e&&(this.clic("retour"),this.cur.g=JSON.parse(e),this.garde(),this.dessine())}dessine(){let e={...this.niveau(1),id:"ed",libre:1},t=Rs(e),n=Ai(t,1);this.Sc.charge(t,this.cur.m,{s:n,grille:!0}),this.Sc.traces([]);let s=this.Sc.acteurs[0];t.sansDep&&s&&(s.cache=!0,s.G.visible=!1,s.vu=0)}touche(e,t){if(e<0||!this.cur||!t&&(e===this.dern||!["gomme","sol","mur","silence","fragile"].includes(this.outil)))return;this.dern=e;let n=this.cur.g,s=this.outil,r=this.opt,a={k:s};if(s==="gomme")a=null;else if(s==="sol")a={k:s,...r.h&&{h:1}};else if(s==="dep")a={k:"sol",dep:1};else if(s==="cristal"||s==="caisse")a={k:"sol",[s]:1};else for(let l of Qc[s][1]||[])l==="cr"?Dm[r.cr]?a.ry=Dm[r.cr]:a.c=r.cr:l==="n"?r.n>1&&(a.n=r.n):["tps","inv","h"].includes(l)?r[l]&&(a[l]=r[l]):a[l]=r[l];if(s==="duo"&&(a.w=1),s==="sortie"&&!a.h&&delete a.h,JSON.stringify(n[e])!==JSON.stringify(a)){if(s==="garde"&&n.filter(l=>l?.k==="garde").length>3||s==="plat"&&n.filter(l=>l?.k==="plat").length>3)return this.dis("4 max");if(this.hist.push(JSON.stringify(n)),this.hist.length>40&&this.hist.shift(),s==="dep"&&n.forEach((l,o)=>{l?.dep&&(n[o]={k:"sol"})}),s==="tele"){let l=n.map((o,c)=>o?.k==="tele"&&o.p===a.p&&c!==e?c:-1).filter(o=>o>=0);l.length>1&&(n[l[0]]={k:"sol"})}n[e]=a,this.clic("pose"),this.garde(),this.dessine()}}palette(){let{h:e}=this;this.out.replaceChildren(...Object.keys(Qc).map(t=>e("button",{class:t===this.outil?"on":"",onclick:()=>{this.clic(),this.outil=t;for(let n of this.out.children)n.classList.toggle("on",n.dataset.k===t);this.options()},"data-k":t,html:R1(Qc[t][0])+(t==="gomme"?V("gomme"):V("p"+t))}))),this.options(),this.boutons()}options(){let{h:e}=this,t=this.opt,n=Qc[this.outil][1]||[],s={c:"circuit",cr:"circuit",n:"poids",tps:"minuteur",inv:"inverse",h:"hauteur",p:"paire",d:"sens",m:"sens",i:"numero"},r=(a,l)=>a==="c"||a==="cr"?l[0]==="r"?"\u25F7"+l[1]:L1(l):a==="d"?I1[l]:a==="m"?"\u2571\u2572"[l]:a==="tps"?l?Math.round(l*.22*10)/10+" s":"\u2013":a==="inv"||a==="h"?l?"\u2713":"\u2013":String(l).toUpperCase();if(!n.length){let a=this.cur,l=o=>Math.round(o*.22)+" s";this.op.replaceChildren(e("small",{},V("duree")),this.segm([[23,l(23)],[45,l(45)],[68,l(68)],[91,l(91)],[136,l(136)]],a.t,o=>{a.t=o,this.garde()}),e("small",{},V("echos")),this.segm([0,1,2,3,4,5].map(o=>[o,o+""]),a.e,o=>{a.e=o,this.garde()}));return}this.op.replaceChildren(...n.flatMap(a=>[e("small",{},V(s[a])),e("div",{class:"seg"},P1[a].map(l=>e("button",{class:t[a]===l?"on":"",html:r(a,l),onclick:o=>{this.clic(),t[a]=l;for(let c of o.currentTarget.parentNode.children)c.classList.toggle("on",c===o.currentTarget)}})))]))}boutons(){let{h:e,bt:t}=this,n=this.cur;this.bas.replaceChildren(e("button",{class:"creux",style:"color:#ff9aa4",onclick:s=>{if(!s.target.dataset.s){s.target.dataset.s=1,s.target.textContent="?";return}n.id&&this.E.cp&&this.rpc("retirer",{p_code:this.E.cp.code,p_id:n.id}),this.E.mes.splice(this.i,1),this.sauve(),this.mes()}},V("effacer")),t(V("essayer"),()=>this.essaie(),"plein"),n.id?t(this.cd(n.id),()=>this.partage(n)):t(V("publier"),()=>this.publie()))}async partage(e){let t=location.origin+location.pathname+"?salle="+this.cd(e.id);try{if(navigator.share)return await navigator.share({title:"\xC9CHO",text:Vi(...e.nom),url:t})}catch(n){if(n.name==="AbortError")return}try{await navigator.clipboard.writeText(t),this.dis(V("copie"))}catch{this.dis(this.cd(e.id))}}essaie(){let e=this.niveau();if(!e||!gd(e))return this.dis(V("manque"));let t=this.i,n=this.cur;this.enEdition(null),this.lance({...e,id:"essai"},{type:"test",m:n.m,nom:Vi(...n.nom),quitte:()=>this.ouvre(t),fin:({b:s,e:r,a})=>{n.ok=as(s),this.sauve(),this.trophee("archi"),this.boite(this.h("h2",{},Vi(...n.nom)),this.h("p",{},`${r} ${r>1?V("echos"):"\xC9CHO"} \xB7 ${a} ${V("actions")}`),this.bt(V("publier"),()=>{this.ouvre(t),this.publie()},"plein"),this.bt(V("regler"),()=>this.ouvre(t)))}})}async publie(){let e=this.cur,t=this.niveau();if(!e.ok)return this.dis(V("avant"));let n=this.i;if(!this.E.cp)return this.enEdition(null),this.feuille(V("compte"),this.compte(()=>{this.ouvre(n),this.E.cp&&this.publie()}),()=>this.ouvre(n));let s=await this.juge({a:"publie",code:this.E.cp.code,niveau:t,nom:e.nom,boucles:e.ok});if(s.erreur)return this.err(s);e.id=s.id,this.sauve(),this.boutons(),this.dis(`${V("publie")} \xB7 ${this.cd(s.id)}`,3500)}};var D1="1.3",de=i=>document.querySelector(i),ye=(i,e={},...t)=>{let n=document.createElement(i);for(let s in e)s==="html"?n.innerHTML=e[s]:s.startsWith("on")?n[s]=e[s]:e[s]===!0?n.setAttribute(s,""):e[s]!==!1&&e[s]!=null&&n.setAttribute(s,e[s]);return n.append(...t.flat().filter(s=>s!=null)),n},Os=i=>new Promise(e=>setTimeout(e,i)),Fm="echo.sauve",N1=()=>({v:1,n:{},r:{musique:.7,effets:.9,vibrations:!0,langue:(navigator.language||"fr").startsWith("fr")?"fr":"en",calme:matchMedia("(prefers-reduced-motion: reduce)").matches,dalton:!1,pas:!1,qualite:null,traces:!0},s:{b:0,e:0,p:0,t:0,x:0},tr:{},te:"veilleur",ef:"eclat",j:{},vu:{},mes:[],cp:null,der:"1-1"}),re=N1();try{let i=JSON.parse(localStorage.getItem(Fm));i?.v&&(re={...re,...i,r:{...re.r,...i.r},s:{...re.s,...i.s}})}catch{}var Ot=()=>{try{localStorage.setItem(Fm,JSON.stringify(re))}catch{}},mo=i=>{let e=re.n[i];return e?1+(e[0]<=so[i].e?1:0)+(e[2]?1:0):0},ih=()=>pn.reduce((i,e)=>i+mo(e.id),0),Bm=pn.length*3,km=i=>Math.ceil(so[i].a*1.15)+2,kr=i=>pn.filter(e=>+e.id.split("-")[0]===i+1),zm=i=>i===0||kr(i-1).filter(e=>re.n[e.id]).length>=3,nh=i=>{let e=+i.id.split("-")[0]-1,t=kr(e),n=t.indexOf(i);return zm(e)&&n<t.filter(s=>re.n[s.id]).length+2};dd(re.r.langue);var oe=(()=>{try{return new Yc(de("#vue"),{qualite:re.r.qualite??2,photo:/photo/.test(location.hash)})}catch(i){throw de("#charge").textContent=V("sans3d"),i}})(),ri=null,lo=0,xd=0,Cd=()=>{oe.calme=re.r.calme,oe.pal=id[re.r.dalton?"dalton":"normal"],oe.nAct=-1,document.body.classList.toggle("calme",re.r.calme),oe.habille(re.te),ud(re.r)};Cd();var ch=i=>{let e=document.documentElement.style;e.setProperty("--ac",Ls[i].ac),e.setProperty("--ac2",Ls[i].ac2)},Nm,xo=(i,e=1900)=>{let t=de("#msg");t.textContent=i,t.classList.add("on"),clearTimeout(Nm),Nm=setTimeout(()=>t.classList.remove("on"),e)};function Hr(i){for(let e of document.querySelectorAll(".ecran"))e.hidden=e.id!==i;ri=i,de("#voile").hidden=!0}var Xt=(i="clic")=>{Jc(),Rt(i)};for(let i of document.querySelectorAll("[data-i]"))i.innerHTML=Ri[i.dataset.i];document.addEventListener("pointerdown",()=>{Jc(),_d||(_d=1,_o(Gm))},!0);var _d=0,Gm=0,_o=i=>{Gm=i,_d&&(Am(i),wm(i))};document.addEventListener("visibilitychange",()=>{Tm(document.hidden),document.hidden&&(I?.phase==="joue"&&(I.phase="fige",gn()),Ot())});function Zt(i){if(re.tr[i])return;re.tr[i]=1,Ot();let e=Kc.find(t=>t[0]===i);setTimeout(()=>{xo("\u2605 "+yn(e[1]),2600),Rt("etoile",1)},700)}var Vm=()=>{let i='<path d="M62 4H4v92h58M4 50h46M22-16l20-14"/><path d="M160 18a46 46 0 1 0 0 64"/><path d="M196 0v100M254 0v100M196 50h58"/><circle cx="336" cy="50" r="46"/>',e=oe.pal;return`<svg viewBox="-14 -44 420 170">${[5,4,3,2,1].map(t=>`<g class="g" stroke="${e[t-1]}" style="--dx:${t*5}px;--dy:${t*4.2}px;--o:${.62-t*.1};animation-delay:${t*.12}s">${i}</g>`).join("")}<g stroke="#fff">${i}</g><g stroke="#fff" style="stroke-width:3"><circle cx="336" cy="50" r="30" opacity=".6"/><circle cx="336" cy="50" r="17" opacity=".35"/></g></svg>`},U1={id:"accueil",t:999,e:5,map:["  ...  "," ..... ",".......","...S...","......."," ..... ","  ...  "]},vd=[[1,1],[2,1],[3,1],[4,1],[5,1],[5,2],[5,3],[5,4],[5,5],[4,5],[3,5],[2,5],[1,5],[1,4],[1,3],[1,2]].map(([i,e])=>e*7+i),qt=null;function Hm(i){let e=Rs(U1),t=Ai(e,6);for(let n=0;n<5;n++)t.a[n]=vd[Math.round(n*3.2)];t.a[5]=24,oe.marges=innerWidth>innerHeight?[20,20,20,innerWidth*.42]:[innerHeight*.2,10,innerHeight*.4,10],oe.zoom=1,oe.vise=null,oe.charge(e,i,{s:t}),oe.traces([]),qt={C:e,p:Vn(t),s:t,a:0,k:0}}function oi(){if(ag){location.reload();return}I=null;let i=Math.min(9,+re.der.split("-")[0]-1);ch(i),Hr("accueil"),Hm(i),_o(i),Fr(1),de("#logo").innerHTML=Vm(),de("#slogan").textContent=V("slogan"),de("#ver").textContent=D1,de("#bautres").textContent=V("autres");let e=Wm(),t=(r,a,l)=>ye("button",{onclick:()=>{Xt(),a()},class:l||null},V(r)),n=!Object.keys(re.n).length,s=t(n?"commencer":"continuer",()=>Wn(e),"un");n||s.append(ye("small",{},`${e.id} \xB7 ${yn(Br[e.id][0])}`)),de("#menu").replaceChildren(s,t("campagne",()=>ai()),t("jour",po),t("createur",()=>j1()),ye("div",{class:"duo"},t("classements",()=>Z1()),t("collection",wd)),t("reglages",oh))}var Wm=()=>pn.find(i=>i.id===re.der&&!re.n[i.id])||pn.find(i=>!re.n[i.id]&&nh(i))||pn.find(i=>i.id===re.der)||pn[0],Ut=0,ho=0;function ai(i,e){I=null,qt=null;let t=Wm().id.split("-");Ut=i??+t[0]-1;let n=kr(Ut);ho=e??Math.max(0,i===void 0?+t[1]-1:Math.max(0,n.findIndex(c=>!re.n[c.id])));let s=n[ho],r=zm(Ut);ch(Ut),_o(Ut),Fr(0),Hr("carte");let a=Rs(s),l=Ai(a,1);oe.marges=innerWidth>innerHeight?[60,60,230,60]:[100+Pd(),44,350,44],oe.zoom=1,oe.vise=null,oe.charge(a,Ut,{s:l}),oe.traces([]),de("#cnum").textContent=V("monde",Ut+1),de("#cnom").textContent=yn(Rm[Ut]),de("#cet").textContent=n.reduce((c,h)=>c+mo(h.id),0)+"/"+n.length*3+" \u2605",de("#cjour").textContent=r&&re.vu["r"+(Ut+1)]?yn(fd[Ut]):"",de("#cg").disabled=Ut===0,de("#cd").disabled=Ut===9,de("#noeuds").replaceChildren(...n.map((c,h)=>{let f=mo(c.id),u=[0,1,2].map(d=>`<path class="et ${d<f?"on":""}" transform="translate(${14+d*14} 63) scale(.55)" d="M0-9l2.600 5.800 6.300.7-4.700 4.200 1.300 6.200L0 4.700l-5.500 3.200 1.300-6.200-4.700-4.200 6.300-.7z"/>`).join("");return ye("button",{class:"nd"+(f?" ok":"")+(h===ho?" sel":""),disabled:!nh(c),"aria-label":yn(Br[c.id][0]),onclick:()=>{Xt(),h===ho?Wn(c):ai(Ut,h)},html:`<svg viewBox="0 0 56 70"><circle class="c" cx="28" cy="27" r="23"/><text x="28" y="33">${h+1}</text>${u}</svg>`})}));let o=re.n[s.id];de("#cs").textContent=nh(s)?yn(Br[s.id][0]):"\u2026",de("#cr").textContent=o?`${V("record")} : ${o[0]} ${o[0]>1?V("echos"):"\xC9CHO"} \xB7 ${o[1]} ${V("actions")}`:"",de("#cjoue").textContent=V("jouer"),de("#cjoue").hidden=!nh(s),de("#cjoue").onclick=()=>{Xt(),Wn(s)}}de("#cg").onclick=()=>{Xt(),ai(Ut-1)};de("#cd").onclick=()=>{Xt(),ai(Ut+1)};for(let i of document.querySelectorAll("[data-r]"))i.onclick=()=>{Xt("retour"),oi()};var I=null,Um=0,Mn=[],zr=[],In=-1,rn=null;async function Wn(i,e){if(e||={type:"camp"},e.type==="camp"){let[n,s]=i.id.split("-").map(Number);e.m=n-1,e.nom=yn(Br[i.id][0]),e.ref=so[i.id],e.sol=to(e.ref.s),re.der=i.id,Ot(),s===1&&!re.vu["r"+n]&&(re.vu["r"+n]=1,Ot(),await Zm([yn(fd[n-1])]))}qt=null;let t=new eo(i);I={L:i,P:t,ctx:e,phase:"pret",acu:0,hist:[Vn(t.s)],ev:[[]],actif:0,indice:0,zero:0},zr=[],Mn.length=0,In=-1,Hr("jeu"),ch(e.m),_o(e.m),Fr(0),oe.spectre=0,qm(),oe.vise=null,oe.zoom=1,oe.charge(t.C,e.m,{s:t.s}),oe.d2=oe.dist*1.7,oe.traces([]),hh(),de("#jnum").textContent=e.type==="camp"?i.id.replace("-"," \xB7 "):e.type==="jour"?V("jour"):"",de("#jnom").textContent=e.nom,de("#bind").hidden=e.type==="test"||!e.sol&&e.type!=="camp",gn(),Ln()}var qm=()=>{oe.marges=innerWidth>innerHeight?[80,220,24,24]:[124+Pd(),12,218,12]};function Ln(){let i=de("#bandeau"),e="";I&&!I.demo&&I.phase==="pret"&&I.ctx.type==="camp"&&I.L.id==="1-1"&&!re.n["1-1"]&&(e=I.P.echos.length?V("fin2"):V("glisse")),I?.demo&&(e=V("demo")),I?.phase==="fige"&&(e=V("fige")),I?.phase==="joue"&&I.L.id==="1-1"&&!re.n["1-1"]&&!I.P.echos.length&&I.P.C.k[I.P.s.a[0]]===te.plaque&&(e=V("fin1")),I?.bref&&(e=I.bref),i.textContent=e||i.textContent,i.classList.toggle("on",!!e)}var yd=i=>{I.bref=i,Ln();let e=I;setTimeout(()=>{I===e&&(e.bref=null,Ln())},1500)};function gn(){if(!I)return;let i=I.P,e=i.echos.length,t=I.phase,n=!!I.demo;de("#bretire").disabled=!e||n||t==="retour",de("#bzero").disabled=n||t==="retour"||!e&&t==="pret",de("#bvoir").disabled=!e||t!=="pret"||n,de("#bfige").disabled=n||!["joue","fige"].includes(t)||re.r.pas,de("#bfige").innerHTML=t==="fige"?Ri.va:Ri.fige,de("#bicone").innerHTML=n||t==="apercu"?'<svg viewBox="0 0 24 24"><path d="M7 7h10v10H7z"/></svg>':t==="pret"?Ri.va:Ri.boucle,de("#jech").innerHTML=Array.from({length:I.L.e},(s,r)=>{let a=oe.pal[r];return`<svg viewBox="-12 -12 24 24" fill="${r<e?a:"none"}" stroke="${a}" stroke-width="1.800" opacity="${r<e?1:.55}">${O1[r]}</svg>`}).join(""),de("#jech").setAttribute("aria-label",`${e}/${I.L.e} ${V("echos")}`),uo()}var O1=['<circle r="8"/>','<path d="M0-8.500L8.500 7h-17z"/>','<path d="M-7-7h14v14H-7z"/>','<path d="M0-10L10 0 0 10-10 0z"/>','<path d="M-3-9h6v6h6v6H3v6h-6V3h-6v-6h6z"/>'];function F1(i){let e=I.P.C,t=i.length,n=Ai(e,t,!1),s=[Vn(n)],r=i.map(()=>[]);for(let a=0;a<I.L.t;a++){let l=[];rs(e,n,i.map(o=>o[a]??4),l),s.push(Vn(n)),B1(e,s[a],n,l,r)}return{et:s,ev:r}}function B1(i,e,t,n,s){for(let r=0;r<s.length;r++)if(e.a[r]!==t.a[r]){let a=i.k[t.a[r]],l=i.def[t.a[r]];(a===te.plaque||a===te.levier||a===te.duo||a===te.ordre)&&s[r].push([t.t,l.c,a])}for(let r of n)r.e==="cristal"&&r.q>=0&&s[r.q]?.push([t.t,"*",0]),r.e==="efface"&&s[r.q]?.push([t.t,"x",0])}function hh(i){let e=I.trj=I.P.echos.length?F1(I.P.echos):{et:[],ev:[]},t=I.P.echos.map((n,s)=>{let r=[],a=[];for(let l of e.et){if(!(l.viv>>s&1))break;r.push(l.a[s]),a.push(I.P.C.h[l.a[s]])}return{gen:s+1,pts:r,y:a}});re.r.traces||i?oe.traces([...re.r.traces?t:[],...i||[]]):oe.traces([])}function uo(){let i=de("#frise");if(!I||!i.clientWidth)return;let e=Math.min(3,devicePixelRatio||1),t=i.clientWidth,n=i.clientHeight;i.width!==t*e&&(i.width=t*e,i.height=n*e);let s=i.getContext("2d");s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,n);let r=I.P,a=I.L.t,l=r.echos.length,o=l+1,c=Math.min(9,(n-6)/o),h=16,f=t-h-4,u=v=>4+(n-6-c*o)/2+c*(v+.5),d=v=>h+v/a*f,m=(v,w,y,A,S)=>{s.lineCap="round",s.strokeStyle="#ffffff24",s.lineWidth=2,s.beginPath(),s.moveTo(h,u(v)),s.lineTo(h+f,u(v)),s.stroke(),s.strokeStyle=w;let x=0,T=y.length;for(let D=0;D<=T;D++)(D===T||y[D]<4!=y[x]<4)&&(D>x&&(s.lineWidth=y[x]<4?4:1.8,s.globalAlpha=y[x]<4?1:.55,s.beginPath(),s.moveTo(d(x),u(v)),s.lineTo(d(D),u(v)),s.stroke()),x=D);T<S&&(s.globalAlpha=.4,s.lineWidth=1.8,s.beginPath(),s.moveTo(d(T),u(v)),s.lineTo(d(S),u(v)),s.stroke()),s.globalAlpha=1;for(let[D,E]of A||[])s.fillStyle=E==="*"?"#fff":E==="x"?"#ff4d5e":ii[E?.[0]]||"#fff",Ur(s,E==="*"?"h":E==="x"?"f":E?.[0],d(D),u(v),Math.min(4.6,c*.55)),s.strokeStyle="#060a16",s.lineWidth=1.5,s.stroke(),s.fill(),s.strokeStyle=w};for(let v=0;v<l;v++)s.fillStyle=oe.pal[v],Ur(s,v+1,7,u(v),Math.min(4.5,c*.5)),s.fill(),m(v,oe.pal[v],r.echos[v],I.trj?.ev[v],a);s.fillStyle="#fff",s.beginPath(),s.arc(7,u(l),2.6,0,7),s.fill(),m(l,"#ffffff",r.rec,I.ev[0],r.rec.length);let _=I.phase==="apercu"||I.phase==="retour"?I.tv||0:Math.max(0,r.s.t-(I.phase==="joue"?1-Math.min(1,I.acu/ni):0));s.strokeStyle="#fff",s.lineWidth=1.6,s.beginPath(),s.moveTo(d(_),1),s.lineTo(d(_),n-1),s.stroke();let g=1-_/a,p=(a-_)*ni;de("#anneau").style.strokeDashoffset=1-g,de("#chrono").textContent=p.toFixed(p<10?1:0),de("#bboucle").classList.toggle("urg",p<2&&I.phase==="joue")}function k1(){let i=I.P,e=i.s,t=i.C;if(I.auto)return I.auto[i.echos.length]?.[e.t]??4;if(I.demo)return I.demo.b[i.echos.length]?.[e.t]??4;if(zr.length)return In=-1,zr.shift();if(Mn.length)return In=-1,Mn.at(-1);if(In>=0){if(e.a[e.j]===In)return In=-1,null;let n=sd(t,e,e.j,In,!0);return n>=0?n:(In===I.butOk||(In=-1),null)}return null}function vo(i){!I||I.demo||(I.phase==="fige"&&(I.phase="joue",gn(),Ln()),zr.length<2&&zr.push(i),oe.tourne(I.P.s.j,i),I.phase==="pret"&&Gr())}function Gr(){I.phase==="pret"&&(I.phase="joue",I.acu=ni,Rt("part"),gn(),Ln())}var z1={levier:1,cristal:1,pousse:1,comble:1,tele:1,miroir:1,faux:1,duo:1,accord:1,casse:1,efface:1};function Xm(){let i=I.P,e=k1();if(re.r.pas&&e===null&&!I.demo&&!I.attente)return!1;I.attente=0,I.prec=Vn(i.s);let t=[],n=i.s.a[i.s.j],s=i.pas(e??4,t);I.hist.push(Vn(i.s)),G1(t),oe.ev(t,i.s),I.res=s,!I.demo&&e!==null&&e<4&&re.s.p++,i.s.a[i.s.j]!==n&&Rt("pas");let r=0,a=0,l=0;for(let c of t)c.e==="bute"&&c.q===i.s.j&&(Rt("bute"),oo(12)),z1[c.e]&&Rt(c.e),c.e==="ordre"&&Rt("ordre",c.n),c.e==="ouvre"&&(r=1),c.e==="ferme"&&(a=1),c.e==="canal"&&(l=c.on?1:l||-1),c.e==="efface"&&(oo([30,40,60]),I.demo||(c.pq==="silence"&&Zt("silence"),c.q===i.s.j&&++re.s.x>=10&&Zt("garde")));l&&Rt(l>0?"plaque":"relache"),r&&Rt("ouvre"),a&&Rt("ferme");let o=I.L.t-i.s.t;if(o>0&&o*ni<2.3&&o%3===0&&!re.r.pas&&Rt("tic"),!I.demo&&i.s.n===6){let c=i.s.a[0];i.s.a.every(h=>h===c)&&i.s.t>1&&c!==i.C.dep&&Zt("seul")}return Ln(),!0}var G1=i=>{let e=I.P.s,t=I.P.C,n=e.j,s=e.a[n];if(I.prec.a[n]!==s){let r=t.k[s],a=t.def[s];[te.plaque,te.levier,te.duo,te.ordre].includes(r)&&I.ev[0].push([e.t,a.c,r])}for(let r of i)r.q===n&&r.e==="cristal"&&I.ev[0].push([e.t,"*",0])};function Fs(i){if(!(!I||I.phase==="retour")){if(I.phase="retour",I.tr=0,I.pq=i,I.dur=re.r.calme?.35:Math.min(1.05,.6+I.hist.length*.008),In=-1,zr=[],Rt("rembobine"),oo(25),oe.arriere=!0,i!=="zero"&&i!=="retire"){oe.fragmente(I.P.s.j,I.P.C.dep);let e=oe.acteurs[I.P.s.j];e&&(e.cache=!0)}gn(),Ln()}}function V1(){let i=I.P,e=i.echos.length;oe.arriere=!1,I.pq==="zero"?i.zero():I.pq==="retire"?i.retire():(!I.demo&&I.pq==="temps"&&i.rec.every(n=>n===4)&&Zt("immobile"),i.boucle(),I.demo||(re.s.b++,re.s.b>=100&&Zt("b100")));let t=i.echos.length>e;if(t&&!I.demo&&(re.s.e++,Zt("eveil"),i.echos.length===5&&Zt("cinq")),I.phase="pret",I.hist=[Vn(i.s)],I.ev=[[]],I.prec=null,I.acu=0,oe.nAct=-1,oe.etat(i.s,i.s,1,!0),hh(),oe.eclat=.25,t){let n=oe.pos(i.C.dep);oe.onde(n,oe.pal[i.echos.length-1],2.6,.9),oe.gerbe(n,oe.pal[i.echos.length-1],26,{v:1.5,h:.8,g:-.5}),Rt("echo")}Fr(i.echos.length),I.demo||(I.pq==="efface"?yd(V("efface")):!t&&I.pq!=="zero"&&I.pq!=="retire"&&yd(V("derniere"))),Ot(),gn(),Ln(),I.demo&&setTimeout(()=>I?.demo&&Gr(),500)}function Ym(i){requestAnimationFrame(Ym);let e=Math.min(.1,(i-Um)/1e3||.016);if(Um=i,!document.hidden){if(qt){if(qt.a+=e/.42,qt.a>=1&&(qt.a=0,qt.k++,qt.p=Vn(qt.s),!re.r.calme)){for(let t=0;t<5;t++)if((qt.k+t)%3){let n=vd.indexOf(qt.s.a[t]);qt.s.a[t]=vd[(n+1)%16]}}oe.etat(qt.p,qt.s,qt.a)}if(I){if(I.phase==="joue"){if(I.demo||(re.s.t+=e,I.actif+=e),I.acu+=e*(I.demo?1.5:1),I.acu>=ni)if(I.res&&I.res!=="joue"){let t=I.res;I.res=null,t==="gagne"?$m():t==="efface"?(I.phase="mort",setTimeout(()=>I&&Fs("efface"),480)):Fs("temps")}else{let t=Xm();I.acu=t?Math.min(I.acu-ni,ni*.5):ni,t||(I.prec=null)}I?.phase==="joue"&&(I.prec?oe.etat(I.prec,I.P.s,Math.min(1,I.acu/ni)):oe.etat(I.P.s,I.P.s,1),uo())}else if(I.phase==="retour"){I.tr+=e/I.dur;let t=Math.min(1,I.tr),n=(1-t*t*(3-2*t))*(I.hist.length-1),s=Math.floor(n);oe.disto=Math.sin(Math.PI*Math.min(1,t*1.02))*(Md[re.ef]?.d??1),oe.uf.k.value.set(Md[re.ef]?.c||Ls[I.ctx.m].ac),I.tv=n,oe.etat(I.hist[s],I.hist[Math.min(s+1,I.hist.length-1)],n-s),uo(),t>=1&&(oe.disto=0,V1())}else if(I.phase==="apercu"){I.tv+=e/ni*2.4;let t=I.trj.et,n=Math.floor(I.tv);if(n>=t.length-1||I.tv>I.fa)uh();else{if(oe.etat(t[n],t[n+1],I.tv-n),n>I.iv){I.iv=n;let s=[],r=Vn(t[n]);rs(I.P.C,r,I.P.echos.map(a=>a[n]??4),s),oe.ev(s.filter(a=>a.e!=="gagne"),r)}uo()}}}oe.image(e),(I||qt)&&H1(e)}}function uh(){I.phase="pret",oe.nAct=-1,oe.etat(I.P.s,I.P.s,1,!0),gn()}function H1(i){re.r.qualite===null&&(xd++,xd>40&&(i>.03?lo++:lo=Math.max(0,lo-.5),lo>45&&oe.q>0&&(oe.qualite(oe.q-1),lo=0,xd=0)))}var Md={eclat:{n:["\xC9clat","Shatter"],d:1},or:{n:["Sablier","Hourglass"],c:"#ffc95a",d:1.1,e:20},encre:{n:["Encre","Ink"],c:"#3a2b8a",d:1.35,e:45},tempete:{n:["Temp\xEAte","Storm"],c:"#8affd9",d:1.7,e:80},rouge:{n:["Braise","Ember"],c:"#ff4a2a",d:1.3,e:110}},sh={veilleur:0,cendre:12,lagune:28,corail:48,onyx:72,aurore:96,dore:125,origine:"fin"},W1=i=>sh[i]==="fin"?!!re.n["10-5"]:ih()>=sh[i];async function $m(){let i=I,e=I.P;if(I.phase="fin",Rt("gagne"),oo([20,50,20,50,90]),oe.eclat=.5,oe.zoom=.82,gn(),I.demo){await Os(1500),I===i&&Wn(I.L,I.ctx);return}let t=e.echos.length,n=e.actions,s=[...e.echos.map(l=>l.slice()),e.rec.slice()],r=I.ctx,a=[];if(r.type==="camp"){let l=I.L.id,o=re.n[l],c=t<=r.ref.e&&n<=km(l),h=o?mo(l):0;re.n[l]=o?[Math.min(o[0],t),t<o[0]?n:t===o[0]?Math.min(o[1],n):o[1],o[2]||c?1:0]:[t,n,c?1:0],I.gain=h;let f=r.m;t<r.ref.e&&Zt("paradoxe"),kr(f).every(u=>re.n[u.id])&&(f===0&&Zt("m1"),f===4&&Zt("m5")),kr(f).every(u=>mo(u.id)===3)&&Zt("parf"),ih()>=75&&Zt("e75"),ih()>=Bm&&Zt("e150"),l==="10-5"&&Zt("m10"),Ot(),Ld()}if(await Os(1250),I===i){if(r.type==="camp"&&I.L.id==="10-5")return Jm();if(r.fin)return r.fin({e:t,a:n,b:s,t:Math.round(I.actif),boite:Bs,j:i});X1(t,n)}}var q1='<svg viewBox="-12 -12 24 24"><path d="M0-10l2.900 6.500 7 .8-5.200 4.700 1.400 6.900L0 5.300l-6.100 3.600 1.400-6.900-5.200-4.700 7-.8z"/></svg>';function Bs(...i){de("#boite").replaceChildren(...i.flat().filter(Boolean));let e=de("#voile");e.hidden=!0,e.offsetWidth,e.hidden=!1}var Ct=(i,e,t="creux")=>ye("button",{class:t,onclick:()=>{Xt(),e()}},i);async function X1(i,e){let t=I.L.id,n=I.ctx.ref,s=km(t),r=[1,i<=n.e,i<=n.e&&e<=s],a=pn.indexOf(I.L),l=pn[a+1],o=ye("div",{class:"etl"},r.map(()=>ye("span",{html:q1}))),c=n.e?V(n.e>1?"e2p":"e2",n.e):V("e20");Bs(ye("h2",{},I.ctx.nom),o,ye("div",{class:"obj"},ye("span",{class:r[1]?"on":""},c+" \xB7 "+i),ye("span",{class:r[2]?"on":""},V("e3",s)+" \xB7 "+e),i<n.e?ye("span",{class:"on"},V("mieux")):null),l?Ct(V("suivant"),()=>l.id.endsWith("-1")?ai(+l.id.split("-")[0]-1,0):Wn(l),"plein"):null,ye("div",{class:"ln"},Ct(V("rejouer"),()=>Wn(I.L)),Ct(V("carte"),()=>ai(I.ctx.m,pn.filter(h=>h.id.split("-")[0]===t.split("-")[0]).indexOf(I.L)))));for(let h=0;h<3;h++)await Os(260),r[h]&&(o.children[h].classList.add("on"),Rt("etoile",h))}async function Jm(){oe.spectre=1,oe.nAct=-1,oe.etat(I.P.s,I.P.s,1,!0),de("#jeu").hidden=!0,oe.marges=[40,20,40,20],oe.cadre(),oe.zoom=.55,oe.vise=oe.pos(I.P.s.a[I.P.s.j],.5),Fr(5),Rt("echo"),await Os(3600),re.vu.fin=1,Ot(),await Zm([V("finA"),V("finB"),V("finC"),V("finD")],"transparent"),oe.vise=null,de("#recit").hidden=!1,de("#recit").innerHTML=`<div style="width:min(80vw,420px)" id="logo">${Vm()}</div>`,Rt("gagne"),await Os(4600),de("#recit").hidden=!0,de("#recit").innerHTML="<p></p>",oe.spectre=0,oi()}function Zm(i,e){let t=de("#recit");return t.style.background=e?"#04070fa0":"",t.hidden=!1,new Promise(async n=>{for(let s of i){t.innerHTML="<p></p>",t.firstChild.textContent=s;let r,a=new Promise(l=>r=l);t.onclick=r,await Promise.race([a,Os(1500+s.length*62)])}t.hidden=!0,t.onclick=null,t.style.background="",n()})}de("#bboucle").onclick=()=>{if(I){if(Jc(),I.demo)return Wn(I.L,I.ctx);if(I.phase==="apercu")return uh();if(I.phase==="pret")return re.r.pas&&(I.attente=1),Gr();if(["joue","fige"].includes(I.phase)&&I.res!=="gagne"){if(I.res==="efface")return;I.res=null,I.P.rec.length&&Fs("main")}}};de("#bretire").onclick=()=>{!I?.P.echos.length||["retour","fin","mort"].includes(I.phase)||(I.phase==="apercu"&&uh(),Fs("retire"))};de("#bzero").onclick=()=>{I&&!["retour","fin","mort"].includes(I.phase)&&(I.phase==="apercu"&&uh(),Fs("zero"))};de("#bfige").onclick=()=>{I&&(Xt(),I.phase==="joue"?I.phase="fige":I.phase==="fige"&&(I.phase="joue"),gn(),Ln())};de("#bvoir").onclick=()=>{I?.phase!=="pret"||!I.P.echos.length||(Xt(),I.phase="apercu",I.tv=0,I.iv=-1,I.fa=Math.max(...I.P.echos.map(i=>i.length))+3,oe.nAct=-1,oe.etat(I.trj.et[0],I.trj.et[0],0,!0),gn())};de("#bpause").onclick=()=>{if(!I||(Xt(),I.phase==="fin"))return;I.phase==="joue"&&(I.phase="fige",gn(),Ln());let i=I.ctx;Bs(ye("h2",{},V("pause")),Ct(V("reprendre"),()=>{de("#voile").hidden=!0},"plein"),Ct(V("reglages"),()=>oh("jeu")),Ct(V("quitter"),()=>{Ot(),i.quitte?i.quitte():i.type==="camp"?ai(i.m,kr(i.m).indexOf(I.L)):oi()}))};de("#voile").onclick=i=>{i.target.id==="voile"&&I&&I.phase!=="fin"&&(de("#voile").hidden=!0)};de("#bind").onclick=()=>{!I||["retour","fin","mort"].includes(I.phase)||I.demo||(Xt(),I.phase==="joue"&&(I.phase="fige",gn(),Ln()),Rd())};var Y1=[[te.passe,"mpasse"],[te.duo,"mduo"],[te.ordre,"mordre"],[te.laser,"mlaser"],[te.miroir,"mmiroir"],[te.fragile,"mfragile"],[te.levier,"mlevier"]];function Rd(){let i=I.L,e=I.ctx,t=I.indice,n=(a,l,o)=>ye("div",{class:"lg"},ye("span",{},ye("small",{},l),...a<=t?[o]:[]),a<=t?null:a===t+1?Ct(V("voir"),()=>{I.indice=a,(a===2?Om:a===3?Sd:a===4?bd:Rd)()}):ye("b",{style:"opacity:.4"},"\xB7\xB7\xB7")),s=a=>ye("p",{},a),r=e.type==="camp"?yn(Br[i.id][1]):V(i.map.join("").includes("*")?"mcristal":"mplaque");Bs(ye("h2",{},V("indices")),ye("div",{class:"ind"},n(1,V("indice"),s(r)),n(2,V("i2"),ye("div",{},s(V(jm()[1])),Ct(V("voir"),Om))),n(3,V("i3"),Ct(V("voir"),Sd)),n(4,V("i4"),Ct(V("voir"),bd))),Ct(V("reprendre"),()=>{de("#voile").hidden=!0}))}function jm(){let i=I.P.C;for(let[n,s]of Y1){let r=i.k.indexOf(n);if(r>=0)return[r,s]}if(i.caisses.length)return[i.caisses[0],"mcaisse"];let e=Ai(i,1);for(let n of I.ctx.sol[0])rs(i,e,[n]);return i.k[e.a[0]]===te.plaque?[e.a[0],"mplaque"]:i.cristaux.length?[i.cristaux[0],"mcristal"]:[i.plaques[0]??i.dep,"mplaque"]}async function Om(){de("#voile").hidden=!0;let[i,e]=jm(),t=I;yd(V(e)),xo(V(e),4500);for(let n=0;n<5&&I===t;n++)oe.onde(oe.pos(i,.1),"#ffffff",1.8,.9),await Os(650)}function Sd(){de("#voile").hidden=!0;let i=I.ctx.sol,e=I.P.echos.length;if(!(e<i.length&&ed(I.L,[...I.P.echos,...i.slice(e)]).ok)&&e){Bs(ye("h2",{},V("i3")),ye("p",{},V("i3c")),Ct(V("recommencer"),()=>{de("#voile").hidden=!0,I.trace=1,Fs("zero")},"plein"),Ct(V("reprendre"),()=>{de("#voile").hidden=!0}));return}let n=I.P.C,s=Ai(n,e+1),r=[...I.P.echos,i[e]],a=[s.a[e]];for(let o=0;o<i[e].length;o++)rs(n,s,r.map(c=>c[o]??4)),a.push(s.a[e]);I.phase==="fige"&&Fs("garde_");let l=()=>{hh([{gen:Math.min(5,e+1),pts:a,y:a.map(o=>n.h[o])}]),xo(V(e===i.length-1?"i3b":"i3a"),4200)};I.phase==="retour"?setTimeout(l,1300):l()}function bd(){let i=I.L,e=I.ctx,t=I.indice;Wn(i,e).then(()=>{I.indice=t,I.demo={b:e.sol},gn(),Ln(),setTimeout(()=>I?.demo&&Gr(),700)})}var Km={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,KeyW:0,KeyD:1,KeyS:2,KeyA:3};addEventListener("keydown",i=>{if(i.target.tagName==="INPUT")return;let e=Km[i.code];if(ri==="jeu"&&I&&de("#voile").hidden){if(e!==void 0){i.preventDefault(),i.repeat||(vo(e),setTimeout(()=>{rh.has(i.code)&&!Mn.includes(e)&&Mn.push(e)},90)),rh.add(i.code);return}let t={Space:"#bfige",Enter:"#bboucle",KeyR:"#bzero",Backspace:"#bretire",KeyP:"#bvoir",KeyH:"#bind",Escape:"#bpause"}[i.code];t&&!i.repeat&&(i.preventDefault(),i.code==="Space"&&I.phase==="pret"?de("#bboucle").click():re.r.pas&&i.code==="Space"?I.attente=1:de(t).disabled||de(t).click())}else i.code==="Escape"&&ri!=="accueil"&&oi()});var rh=new Set;addEventListener("keyup",i=>{rh.delete(i.code);let e=Km[i.code],t=Mn.indexOf(e);t>=0&&Mn.splice(t,1)});addEventListener("blur",()=>{rh.clear(),Mn.length=0});var Vr=de("#vue"),go=null,$1=i=>{go=i};Vr.addEventListener("pointerdown",i=>{if(go)return go.touche(oe.touche(i.clientX,i.clientY),1);!I||ri!=="jeu"||I.demo||(Vr.setPointerCapture?.(i.pointerId),rn={x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,d:-1})});Vr.addEventListener("pointermove",i=>{if(go&&i.buttons)return go.touche(oe.touche(i.clientX,i.clientY),0);if(!rn||!I)return;let e=i.clientX-rn.x,t=i.clientY-rn.y,n=Math.hypot(e,t);if(n>(rn.d<0?20:30)){let s=oe.dirEcran(e,t);if(s!==rn.d){Mn.length=0,rn.d=s,vo(s),clearTimeout(rn.m);let a=rn;rn.m=setTimeout(()=>{rn===a&&a.d===s&&(Mn.length=0,Mn.push(s))},120)}let r=Math.max(0,n-30)/n;rn.x+=e*r,rn.y+=t*r}});var Qm=i=>{if(!rn)return;let e=rn;rn=null,clearTimeout(e.m),Mn.length=0,e.d<0&&i.type==="pointerup"&&I&&eg(oe.touche(e.x0,e.y0))};Vr.addEventListener("pointerup",Qm);Vr.addEventListener("pointercancel",Qm);function eg(i){if(i<0||!["pret","joue","fige"].includes(I.phase))return;let e=I.P.s,t=I.P.C,n=e.a[e.j];if(i===n){I.phase==="pret"?Gr():re.r.pas&&(I.attente=1),In=-1;return}let s=i%t.W-n%t.W,r=(i/t.W|0)-(n/t.W|0);if(Math.abs(s)+Math.abs(r)===1)return In=-1,vo(dn.findIndex((a,l)=>a===s&&fn[l]===r));sd(t,e,e.j,i,!0)>=0?(In=I.butOk=i,oe.onde(oe.pos(i,.02),"#ffffff",.7,.45),I.phase==="fige"&&(I.phase="joue",gn(),Ln()),I.phase==="pret"&&Gr()):(oe.onde(oe.pos(i,.02),"#ff5a6a",.5,.3),Rt("bute"))}var th={};setInterval(()=>{let i=[...navigator.getGamepads?.()||[]].find(Boolean);if(!i||!I||ri!=="jeu")return;let e=r=>i.buttons[r]?.pressed,[t,n]=i.axes,s=e(12)?0:e(15)?1:e(13)?2:e(14)?3:Math.hypot(t,n)>.55?Math.abs(t)>Math.abs(n)?t>0?1:3:n>0?2:0:-1;s!==th.d&&(Mn.length=0,s>=0&&(vo(s),Mn.push(s)),th.d=s);for(let[r,a]of[[0,"#bboucle"],[1,"#bretire"],[2,"#bfige"],[3,"#bvoir"],[8,"#bzero"],[9,"#bpause"]])e(r)&&!th[r]&&(de(a).disabled||de(a).click()),th[r]=e(r)},30);var Pd=()=>parseFloat(getComputedStyle(de("#mesure")).height)||0;{let i=a=>{let l=document.documentElement;a.pointerType==="mouse"||document.fullscreenElement||!l.requestFullscreen||!matchMedia("(pointer:coarse)").matches||a.target.closest?.("a,input")||l.requestFullscreen({navigationUI:"hide"}).catch(()=>{})};addEventListener("click",i),addEventListener("pointerup",i);let e=de("meta[name=viewport]"),t=e.content,n=0,s=()=>matchMedia("(display-mode: fullscreen),(display-mode: standalone)").matches&&innerHeight>innerWidth&&screen.height-innerHeight>8&&Pd()<1,r=()=>{n||!s()||(e.content=t.replace("viewport-fit=cover","viewport-fit=auto"),n=setTimeout(()=>{e.content=t,n=setTimeout(()=>{n=0},120)},90))};for(let a of[150,700,1600,3e3,5e3])setTimeout(r,a);for(let a of["focus","pageshow","orientationchange","fullscreenchange"])addEventListener(a,()=>setTimeout(r,250));document.addEventListener("visibilitychange",()=>{document.hidden||setTimeout(r,250)}),addEventListener("pointerup",()=>setTimeout(r,400))}var fo=null;de("#carte").addEventListener("pointerdown",i=>fo=i.clientX);Vr.addEventListener("pointerdown",i=>{ri==="carte"&&(fo=i.clientX)});addEventListener("pointerup",i=>{if(ri==="carte"&&fo!==null){let e=i.clientX-fo;e>60&&Ut>0&&ai(Ut-1),e<-60&&Ut<9&&ai(Ut+1)}fo=null});addEventListener("resize",()=>{oe.taille(),ri==="jeu"?(qm(),oe.cadre(),uo()):ri==="accueil"?Hm(oe.im):ri==="carte"&&ai(Ut,ho)});var tg=oi;function ks(i,e,t=oi,n){Hr("feuille"),de("#ftitre").textContent=i,de("#fcorps").replaceChildren(...e.flat().filter(Boolean)),de("#fcorps").scrollTop=0,de("#fdroite").replaceChildren(n||""),de("#fdroite").style.minWidth="46px",tg=t}de("#fretour").onclick=()=>{Xt("retour"),tg()};var ah=(i,e,t)=>ye("div",{class:"seg"},i.map(([n,s])=>ye("button",{class:n===e?"on":"",onclick:r=>{Xt();for(let a of r.target.parentNode.children)a.classList.toggle("on",a===r.target);t(n)}},s))),Pn=(i,e,t)=>ye("div",{class:"lg"},ye("span",{},i,t?ye("small",{},t):null),e),co=(i,e,t)=>ye("button",{class:"it"+(i?" on":""),role:"switch","aria-checked":!!i+"","aria-label":t,onclick:n=>{Xt();let s=n.target.classList.toggle("on");n.target.setAttribute("aria-checked",s),e(s)}});function oh(i){let e=re.r,t=(a,l)=>{e[a]=l,Ot(),Cd()},n=a=>ye("input",{type:"range",min:0,max:1,step:.05,value:e[a],"aria-label":V(a==="musique"?"musique":"sons"),oninput:l=>t(a,+l.target.value),onchange:()=>Rt("etoile")}),s=i==="jeu",r=s?()=>{Hr("jeu"),I.phase==="pret"&&(hh(),oe.etat(I.P.s,I.P.s,1,!0)),gn()}:oi;ks(V("reglages"),[Pn(V("musique"),n("musique")),Pn(V("sons"),n("effets")),Pn(V("vibr"),co(e.vibrations,a=>t("vibrations",a),V("vibr"))),Pn(V("langue"),ah([["fr","Fran\xE7ais"],["en","English"]],e.langue,a=>{t("langue",a),dd(a),oh(i)})),Pn(V("pasapas"),co(e.pas,a=>t("pas",a),V("pasapas")),V("pasapas2")),Pn(V("traces"),co(e.traces,a=>t("traces",a),V("traces"))),Pn(V("dalton"),co(e.dalton,a=>t("dalton",a),V("dalton"))),Pn(V("calme"),co(e.calme,a=>t("calme",a),V("calme"))),Pn(V("qualite"),ah([[0,V("q0")],[1,V("q1")],[2,V("q2")]],oe.q,a=>{t("qualite",a),oe.qualite(a)})),s?null:[ye("h3",{},V("compte")),...Id(()=>oh())]],r)}var ng={nom:"errnom",pris:"pris",code:"mauvais",plein:"plein",reseau:"reseau",trop:"trop",double:"double"},Td=i=>xo(V(ng[i?.erreur]||"refuse"));function Id(i){if(re.cp)return[Pn(re.cp.nom,ye("b",{},re.cp.code.replace(/(.{5})/,"$1-")),V("garde")),Pn("",ye("div",{style:"display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end"},Ct(V("deco"),()=>{re.cp=null,Ot(),i()}),ye("button",{class:"creux",style:"color:#ff9aa4",onclick:async s=>{if(!s.target.dataset.s){s.target.dataset.s=1,s.target.textContent=V("sur");return}let r=await Us("supprimer",{p_code:re.cp.code});r===!0?(re.cp=null,Ot(),i()):Td(r)}},V("suppr"))))];let e=ye("input",{type:"text",maxlength:14,placeholder:V("pseudo"),"aria-label":V("pseudo")}),t=0,n=Ct(V("creer"),async()=>{n.disabled=!0;let s=t?await Us("sync",{p_code:e.value,p_faits:sg()}):await Us("creer",{p_nom:e.value});if(n.disabled=!1,s.erreur)return Td(s);re.cp={nom:s.nom,code:s.code||e.value.toUpperCase().replace(/[^A-Z0-9]/g,"")},Ot(),await Ld(),i()},"plein");return[e,ye("div",{style:"display:flex;gap:10px;margin-top:12px;flex-wrap:wrap"},n,Ct(V("jai"),()=>{t=1,e.placeholder=V("codeq"),e.maxLength=12,e.value="",n.textContent=V("valider"),e.focus()}))]}var ig=i=>{let[e,t]=i.split("-");return(e-1)*10+(t-1)},sg=()=>Object.fromEntries(pn.map(i=>[ig(i.id),re.n[i.id]]).filter(i=>i[1]));async function Ld(){if(!re.cp)return;let i=await Us("sync",{p_code:re.cp.code,p_faits:sg()});if(!i?.erreur){for(let e in i.faits){let t=pn.find(r=>ig(r.id)===+e),n=i.faits[e],s=re.n[t?.id];t&&Array.isArray(n)&&(re.n[t.id]=s?[Math.min(s[0],n[0]),s[0]===n[0]?Math.min(s[1],n[1]):s[0]<n[0]?s[1]:n[1],s[2]||n[2]?1:0]:n)}Ot()}}addEventListener("online",Ld);function wd(){let i=s=>{let r=io[s];return`<svg viewBox="0 0 46 54"><circle cx="23" cy="17" r="15" fill="none" stroke="${r.lueur}" stroke-width="1.600" stroke-dasharray="${r.halo*15} 200"/><path d="M23 2C13 8 13 18 14 25L7 50q16 5 32 0L32 25C33 18 33 8 23 2z" fill="${r.cape}"/><ellipse cx="23" cy="20" rx="7" ry="8" fill="${r.tete}"/><path d="M18 21h10" stroke="${r.lueur}" stroke-width="2.400" stroke-linecap="round"/><path d="M14 28q9 5 18 0l1 4q-10 5-20 0z" fill="${r.echarpe}"/></svg>`},e=ih(),t=re.s,n=s=>s>=3600?`${s/3600|0} h ${s%3600/60|0}`:`${s/60|0} min`;ks(V("collection"),[ye("h3",{},V("tenues")),ye("div",{class:"gr"},Object.keys(io).map(s=>{let r=W1(s);return ye("button",{class:re.te===s?"on":"",disabled:!r,"aria-label":s,onclick:()=>{Xt(),re.te=s,Ot(),Cd(),wd()},html:i(s)+(r?"":sh[s]==="fin"?"10 \xB7 5":sh[s]+" \u2605")})})),ye("h3",{},V("effets")),ye("div",{class:"gr"},Object.entries(Md).map(([s,r])=>{let a=e>=(r.e||0);return ye("button",{class:re.ef===s?"on":"",disabled:!a,onclick:()=>{Xt(),Rt("rembobine"),re.ef=s,Ot(),wd()},html:`<svg viewBox="-23 -27 46 54" fill="none" stroke="${r.c||"#5fe0ff"}">${[6,12,18].map((l,o)=>`<circle r="${l}" stroke-width="${3-o*.8}" stroke-dasharray="${l*4} ${l}" transform="rotate(${o*70*r.d})"/>`).join("")}</svg>${a?yn(r.n):r.e+" \u2605"}`})})),ye("h3",{},`${V("trophees")} ${Object.keys(re.tr).length}/${Kc.length}`),...Kc.map(([s,r,a,l])=>{let o=re.tr[s];return ye("div",{class:"tro"+(o?" on":"")},ye("span",{html:`<svg viewBox="-12 -12 24 24" fill="none" stroke="${o?"var(--ac2)":"#fff"}" stroke-width="1.300"><circle r="10"/><circle r="6.500" ${o?'fill="var(--ac2)"':""}/></svg>`}),ye("span",{},l&&!o?V("secret"):yn(r),ye("small",{},l&&!o?"\u2026":yn(a))))}),ye("h3",{},V("stats")),...[["ssalles",Object.keys(re.n).length+"/"+pn.length],["etoiles",e+"/"+Bm],["sboucles",t.b],["sechos",t.e],["spas",t.p],["stemps",n(t.t)],["sjours",Object.keys(re.j).length],["seff",t.x]].map(([s,r])=>Pn(V(s)[0].toUpperCase()+V(s).slice(1),ye("b",{},r+"")))],oi,ye("span",{style:"display:block;padding-top:12px"},e+" \u2605"))}var Ad=i=>new Date(i*864e5).toLocaleDateString(re.r.langue,{day:"numeric",month:"long",timeZone:"UTC"});function po(){let i=ad(),e=od(i),t=re.j[i],n=()=>Wn(e.L,{type:"jour",m:e.m,nom:Ad(i),sol:to(e.L.r[2]),quitte:po,fin:s=>J1(i,e,s)});ks(V("jour"),[ye("h3",{},Ad(i)),t?Pn(V("tonres"),ye("b",{},`${t[0]} ${t[0]>1?V("echos"):"\xC9CHO"} \xB7 ${t[1]} ${V("actions")}`)):null,ye("div",{style:"display:flex;gap:10px;margin:14px 0 6px"},Ct(V(t?"rejouer":"jouer"),n,"plein"),t?Ct(V("partager"),()=>rg(i,t)):null),ye("div",{id:"rangs"})]),Ed("jour",de("#rangs"))}async function J1(i,e,{e:t,a:n,b:s,t:r}){let a=re.j[i];(!a||t<a[0]||t===a[0]&&(n<a[1]||n===a[1]&&r<a[2]))&&(re.j[i]=[t,n,r]),Zt("jour1"),Object.keys(re.j).length>=7&&Zt("jour7"),Ot();let o=ye("p",{class:"obj"},""),c=re.j[i];if(Bs(ye("h2",{},V("jour")),ye("p",{},`${t} ${t>1?V("echos"):"\xC9CHO"} \xB7 ${n} ${V("actions")} \xB7 ${r} s`),o,Ct(V("classements"),po,"plein"),ye("div",{class:"ln"},Ct(V("rejouer"),()=>Wn(I.L,I.ctx)),Ct(V("partager"),()=>rg(i,c)))),!re.cp){o.textContent=V("pseudoq"),o.append(ye("br"),ye("button",{style:"text-decoration:underline;padding:8px",onclick:()=>{re.att={j:i,b:as(s),s:r},Ot(),ks(V("compte"),Id(async()=>{re.cp&&re.att&&await lh(re.att),po()}),po)}},V("creer")));return}let h=await lh({j:i,b:as(s),s:r});o.textContent=h?.ok?V("envoi"):V(ng[h?.erreur]||"refuse")}async function lh(i){let e=await md({a:"jour",code:re.cp.code,jour:i.j,boucles:i.b,temps:i.s});return e?.ok?(delete re.att,Ot()):e?.erreur==="reseau"&&(re.att=i,Ot()),e}addEventListener("online",()=>{re.att&&re.cp&&lh(re.att)});async function Ed(i,e){e.replaceChildren(ye("p",{class:"vide"},"\u2026"));let t=await Us("classement",{p_quoi:i,p_jour:ad(),p_code:re.cp?.code||""});if(e.isConnected){if(t?.erreur)return e.replaceChildren(ye("p",{class:"vide"},V("reseau")));e.replaceChildren(...t.length?t.map(n=>ye("div",{class:"rang"+(n.moi?" moi":"")},ye("b",{},n.r+""),ye("span",{},n.nom),ye("span",{},i==="jour"?`${n.e} ${n.e>1?V("echos"):"\xC9CHO"} \xB7 ${n.a} \xB7 ${n.t} s`:`${n.pts} ${V("points")}`))):[ye("p",{class:"vide"},V("cvide"))])}}function Z1(i="jour"){let e=ye("div");ks(V("classements"),[ye("div",{style:"display:grid;place-items:center;margin:6px 0 14px"},ah([["jour",V("cjour")],["semaine",V("csem")],["tout",V("ctout")]],i,t=>Ed(t,e))),e]),Ed(i,e)}async function rg(i,e){let s=document.createElement("canvas");s.width=1080,s.height=1350;let r=s.getContext("2d"),a=od(i),l=Ls[a.m],o=r.createLinearGradient(0,0,0,1350);o.addColorStop(0,l.ciel[0]),o.addColorStop(1,l.ciel[1]),r.fillStyle=o,r.fillRect(0,0,1080,1350),o=r.createRadialGradient(1080/2,600,0,1080/2,600,620),o.addColorStop(0,l.ac+"66"),o.addColorStop(1,l.ac+"00"),r.fillStyle=o,r.fillRect(0,0,1080,1350);for(let d=e[0]+1;d>=0;d--)r.strokeStyle=d?oe.pal[(d-1)%5]:"#fff",r.globalAlpha=d?.85:1,r.lineWidth=12,r.beginPath(),r.arc(1080/2,600,130+d*52,-Math.PI/2+d*.35,-Math.PI/2+d*.35+5.3),d<=e[0]&&r.stroke(),d&&d<=e[0]&&(r.fillStyle=oe.pal[d-1],Ur(r,d,1080/2+(130+d*52)*Math.cos(-Math.PI/2+d*.35-.25),600+(130+d*52)*Math.sin(-Math.PI/2+d*.35-.25),20),r.fill());r.globalAlpha=1,await document.fonts.load("700 60px Jura"),r.textAlign="center",r.fillStyle="#fff",r.font="700 150px Jura",r.fillText(e[0],1080/2,652),r.font="600 92px Jura",r.fillText("\xC9CHO",1080/2,168),r.font="500 40px Jura",r.fillText(Ad(i),1080/2,236),r.font="600 54px Jura",r.fillText(`${e[0]} ${e[0]>1?V("echos"):"\xC9CHO"}  \xB7  ${e[1]} ${V("actions")}`,1080/2,1130),r.font="500 36px Jura",r.fillStyle=l.ac,r.fillText("mrtataf.github.io/echo",1080/2,1254);let c=await new Promise(d=>s.toBlob(d,"image/png")),h=new File([c],"echo.png",{type:"image/png"});try{if(navigator.canShare?.({files:[h]}))return await navigator.share({files:[h]})}catch(d){if(d.name==="AbortError")return}let f=URL.createObjectURL(c);ye("a",{href:f,download:"echo.png"}).click(),setTimeout(()=>URL.revokeObjectURL(f),5e3)}var Dd=new eh({Sc:oe,h:ye,$:de,bt:Ct,clic:Xt,segm:ah,dis:xo,montre:Hr,teinte:ch,lance:Wn,feuille:ks,boite:Bs,trophee:Zt,E:re,sauve:Ot,enEdition:$1,accueil:oi,juge:md,rpc:Us,err:Td,compte:Id,fini:()=>{I=null,qt=null},musiqueDe:_o}),j1=()=>Dd.mes();de("#bautres").onclick=async()=>{Xt();let i=ye("div",{class:"jeux"});ks(V("autres"),[i]);try{let e=await(await fetch("../jeux/liste.json")).json();i.replaceChildren(...e.filter(t=>t.id!=="echo").map(t=>ye("a",{href:"../"+t.id+"/"},ye("img",{src:`../jeux/${t.id}.jpg`,alt:"",loading:"lazy"}),ye("div",{},t.nom,ye("small",{},t.mot)))))}catch{i.replaceChildren(ye("p",{class:"vide"},V("reseau")))}};var ag=!1;if("serviceWorker"in navigator&&location.protocol==="https:"){let i=navigator.serviceWorker,e=!!i.controller;i.addEventListener("controllerchange",()=>{if(!e){e=!0;return}ag=!0,ri==="accueil"&&location.reload()}),i.register("sw.js").then(t=>{document.addEventListener("visibilitychange",()=>{document.hidden||t.update().catch(()=>{})})}).catch(()=>{})}document.fonts.load("700 20px Jura").catch(()=>{}).finally(()=>{oi(),requestAnimationFrame(Ym),setTimeout(()=>{de("#charge").style.opacity=0,setTimeout(()=>de("#charge").remove(),800)},250),re.att&&re.cp&&lh(re.att);let i=new URLSearchParams(location.search).get("salle");i&&Dd.ouvreCode(i)});/photo|test/.test(location.hash)&&Object.assign(window,{ECHO:{Sc:oe,E:re,get J(){return I},lance:Wn,NIVEAUX:pn,SOL:so,carte:ai,accueil:oi,dirige:vo,ed:Dd,gagne:$m,finale:Jm,touche:eg,indices:Rd,demo:bd,montreTrace:Sd,unPas:Xm,MONDES:Ls,copie:Vn,avance:rs}});})();
