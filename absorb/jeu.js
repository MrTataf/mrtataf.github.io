(()=>{var Zd=Object.defineProperty;var Jd=(i,e)=>{for(var t in e)Zd(i,t,{get:e[t],enumerable:!0})};var Qs=[1,2,4,8,16],ru={"^":0,">":1,v:2,"<":3},ou={R:0,Q:1,H:2,F:3},Kd=(i,e)=>e?(i<<e|i>>4-e)&15:i,vo=(i,e,t)=>t===0?e>=i.w?e-i.w:-1:t===2?e<i.w*(i.h-1)?e+i.w:-1:t===1?e%i.w<i.w-1?e+1:-1:e%i.w?e-1:-1;function yo(i){let e={...i,n:i.p.length,cles:[],tp:{},jeton:{},vue:null,eau:!1,pont:!1,tourne:i.g.includes("t")};for(let t=0;t<i.g.length;t++){let n=i.g[t];n==="K"&&e.cles.push(t),(n==="T"||n==="U")&&(e.jeton[n]||=[]).push(t),n==="~"&&(e.eau=!0),n==="L"&&(e.pont=!0)}for(let t in e.jeton)e.jeton[t].length===2&&(e.tp[e.jeton[t][0]]=e.jeton[t][1],e.tp[e.jeton[t][1]]=e.jeton[t][0]);return e.vue=i.g.split("").map((t,n)=>{let s=new Set([n]);for(let r=0;r<4;r++)for(let o=vo(e,n,r);o>=0&&i.g[o]!=="#";o=vo(e,o,r))s.add(o);return s}),e}var er=i=>({p:i.s.slice(),o:i.p.map(()=>0),k:0}),el=(i,e)=>{let t=[];for(let n=0;n<i.p.length;n++)i.p[n]===64+e&&t.push(n);return t},cu=(i,e)=>i.p.indexOf(e);function Lt(i,e){for(;i.p[e]>=64;)e=i.p[e]-64;return e}function pi(i,e,t){let n=i.p[t].k;for(let s=0;s<i.n;s++)e.p[s]===64+t&&(n|=i.p[s].v?pi(i,e,s):i.p[s].k);return n}function lu(i,e,t){let n=i.p[t].k&4?3:1;for(let s=0;s<i.n;s++)e.p[s]===64+t&&(n+=lu(i,e,s));return n}function au(i,e,t,n){let s=i.p[t],r=i.p[n];if(!s.c)return"pleine";if(s.c<r.t)return"taille";if(r.f&&r.f!==s.f)return"forme";let o=0;for(let a=0;a<i.n;a++)e.p[a]===64+t&&o++;return o>=s.n?"occupee":""}var Qc=(i,e,t,n)=>Kd(i.p[t].o,e.o[t])>>n&1;function Mo(i,e,t){for(let n=0;n<i.n;n++){let s=e.p[n];if(s<64&&i.g[s]===t&&lu(i,e,n)>=i.m[t==="p"?0:1])return!0}return!1}function tl(i,e,t){for(let n=0;n<i.n;n++){let s=e.p[n];if(s<64&&i.vue[t].has(s)&&pi(i,e,n)&8)return!0}return!1}function hu(i,e,t){e.o[t]=e.o[t]+1&3;for(let n=0;n<i.n;n++)e.p[n]===64+t&&hu(i,e,n)}function In(i,e,t,n,s=0){let r=e.p[t],o=r>=64?r-64:-1;if(o>=0&&e.p[o]>=64)return{non:"profond"};let a=o<0?r:e.p[o];if(o>=0&&!Qc(i,e,o,n))return{non:"ferme",c:a};let c=vo(i,a,n),l=0;if(c<0||i.g[c]==="#")return{non:"mur",c};let u=pi(i,e,t);if(i.g[c]==="o"){if(!(u&16))return{non:"fosse",c};if(l=1,c=vo(i,c,n),c<0||i.g[c]==="#"||i.g[c]==="o")return{non:"mur",c}}let f={p:e.p.slice(),o:e.o.slice(),k:e.k},d=[],p=e.p.indexOf(c),g=n+2&3;f.p[t]=-9;let _=()=>{let x=i.g[c],y=i.p[t];return x>="1"&&x<="6"?y.t<=+x?"":"etroit":x in ou?y.f===ou[x]?"":"filtre":x in ru?ru[x]===n?"":"sens":x==="~"?u&2?"":"eau":x==="K"?f.k>>i.cles.indexOf(c)&1||u&1?"":"serrure":x==="h"||x==="j"?p>=0||Mo(i,f,x==="h"?"p":"q")?"":"herse":""},m=-1,h=-1;if(p>=0){let x=au(i,f,t,p);if(!x&&Qc(i,f,t,n)){let y=_();if(y)return{non:y,c};m=p,f.p[p]=64+t,f.p[t]=c}else{let y=au(i,f,p,t);if(!y&&Qc(i,f,p,g))h=p,f.p[t]=64+p;else return{non:!x||!y?"ferme":i.p[p].t===i.p[t].t?"pareil":i.p[t].t>i.p[p].t?x:y,c,q:p}}}else{let x=_();if(x)return{non:x,c};f.p[t]=c}if(d.push({x:t,de:a,c,d:n,par:o,absorbe:m,dans:h,saut:l,glisse:s}),h<0){if(i.g[c]==="K"&&u&1){let x=1<<i.cles.indexOf(c);f.k&x||(f.k|=x,d.push({cle:c}))}if(i.g[c]==="t"&&(hu(i,f,t),d.push({tourne:t,c})),c in i.tp&&f.p.indexOf(i.tp[c])<0&&(f.p[t]=i.tp[c],d.push({saute:t,de:c,c:i.tp[c]})),i.g[c]==="*"&&m<0&&s<40){let x=In(i,f,t,n,s+1);if(x.E)return{E:x.E,ev:d.concat(x.ev)};if(x.non==="coule"||x.non==="noir")return x}}if(i.eau||i.pont)for(let x=0;x<i.n;x++){let y=f.p[x];if(y<64){if(i.g[y]==="~"&&!(pi(i,f,x)&2))return{non:"coule",c:y};if(i.g[y]==="L"&&!tl(i,f,y))return{non:"noir",c:y}}}return{E:f,ev:d}}var So=(i,e)=>{let t=0;for(let n=0;n<i.n;n++)if(i.b[n]>=0){if(e.p[n]!==i.b[n])return!1;t=1}return t===1};function jd(i,e){let t=e.k;for(let n=0;n<i.n;n++)t=t*73+e.p[n];if(i.tourne)for(let n=0;n<i.n;n++)i.p[n].o!==15&&(t=t*4+e.o[n]);return t}var nl=(i,e)=>i.n*6.2+i.cles.length+(i.tourne?2*i.p.filter(n=>n.o!==15).length:0)<52?jd(i,e):e.p.join()+"|"+(i.tourne?e.o.join(""):"")+e.k;var bo=i=>{let e=i.split("!"),t=n=>n.split(".").map(Number);return{w:+e[0],h:+e[1],g:e[2],p:e[3].split(",").map(n=>{let[s,r,o,a,c,l,u]=n.split(".");return{t:+s,f:+r,c:+o,n:+a,o:parseInt(c,16),v:+l,k:+u}}),s:t(e[4]),b:t(e[5]),m:t(e[6]),min:+e[7],S:e[8]||""}},To=i=>{let e=[];for(let t=0;t+1<i.length;t+=2)e.push([+i[t],+i[t+1]]);return e};var Bu=0,Hl=1,zu=2;var Gl=1,Ra=2,On=3,bn=0,Ot=1,gn=2,oi=0,Oi=1,Wl=2,Xl=3,ql=4,ku=5,Si=100,Vu=101,Hu=102,Gu=103,Wu=104,Xu=200,qu=201,Yu=202,$u=203,Ko=204,jo=205,Zu=206,Ju=207,Ku=208,ju=209,Qu=210,ef=211,tf=212,nf=213,sf=214,Ia=0,Pa=1,La=2,Bi=3,Da=4,Ua=5,Na=6,Fa=7,Yl=0,rf=1,of=2,ai=0,af=1,cf=2,lf=3,Oa=4,hf=5,uf=6,ff=7;var $l=300,Xi=301,qi=302,Ba=303,za=304,Jr=306,Ts=1e3,Mi=1001,Qo=1002,Qt=1003,df=1004;var Kr=1005;var on=1006,ka=1007;var Bn=1008;var En=1009,Zl=1010,Jl=1011,Ns=1012,Va=1013,Ai=1014,wn=1015,Fs=1016,Ha=1017,Ga=1018,Os=1020,Kl=35902,jl=35899,Ql=1021,eh=1022,_n=1023,Es=1026,Bs=1027,Wa=1028,Xa=1029,th=1030,qa=1031;var Ya=1033,jr=33776,Qr=33777,eo=33778,to=33779,$a=35840,Za=35841,Ja=35842,Ka=35843,ja=36196,Qa=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,cc=37815,lc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,_c=36495,xc=36283,vc=36284,yc=36285,Mc=36286;var dr=2300,ea=2301,Jo=2302,Pl=2400,Ll=2401,Dl=2402;var pf=3200,mf=3201;var nh=0,gf=1,ci="",Nt="srgb",zi="srgb-linear",pr="linear",ct="srgb";var Fi=7680;var Ul=519,_f=512,xf=513,vf=514,ih=515,yf=516,Mf=517,Sf=518,bf=519,ta=35044;var sh="300 es",Sn=2e3,mr=2001;var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var il=Math.PI/180,na=180/Math.PI;function ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Qd(i,e){return(i%e+e)%e}function sl(i,e,t){return(1-t)*i+t*e}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(f!==_||c!==d||l!==p||u!==g){let m=1-a,h=c*d+l*p+u*g+f*_,x=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let w=Math.sqrt(y),A=Math.atan2(w,h*x);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}let v=a*x;if(c=c*m+d*v,l=l*m+p*v,u=u*m+g*v,f=f*m+_*v,m===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=w,l*=w,u*=w,f*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*p-l*d,e[t+1]=c*g+u*d+l*f-a*p,e[t+2]=l*g+u*p+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"YZX":this._x=d*u*f+l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f-d*p*g;break;case"XZY":this._x=d*u*f-l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new P,uu=new ii,qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],h=s[6],x=s[1],y=s[4],v=s[7],w=s[2],A=s[5],I=s[8];return r[0]=o*_+a*x+c*w,r[3]=o*m+a*y+c*A,r[6]=o*h+a*v+c*I,r[1]=l*_+u*x+f*w,r[4]=l*m+u*y+f*A,r[7]=l*h+u*v+f*I,r[2]=d*_+p*x+g*w,r[5]=d*m+p*y+g*A,r[8]=d*h+p*v+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,p=l*r-o*c,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new qe;function rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=gr("canvas");return i.style.display="block",i}var fu={};function ws(i){i in fu||(fu[i]=!0,console.warn(i))}function Ef(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var du=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var st=ep();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=gr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tp=0,As=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(al(s[o].image)):r.push(al(s[o]))}else r=al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,cl=new P,$t=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=on,o=Bn,a=_n,c=En,l=i.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ei(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=$l;$t.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(p+1)/2,w=(h+1)/2,A=(u+d)/4,I=(f+_)/4,L=(g+m)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=I/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=L/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=I/r,s=L/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-_)/x,this.z=(d-u)/x,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new $t(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),wo.subVectors(this.max,tr),as.subVectors(e.a,tr),cs.subVectors(e.b,tr),ls.subVectors(e.c,tr),mi.subVectors(cs,as),gi.subVectors(ls,cs),Li.subVectors(as,ls);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Li.z,Li.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Li.z,0,-Li.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Li.y,Li.x,0];return!ll(t,as,cs,ls,wo)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,as,cs,ls,wo))?!1:(Ao.crossVectors(mi,gi),t=[Ao.x,Ao.y,Ao.z],ll(t,as,cs,ls,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,Eo=new Nn,as=new P,cs=new P,ls=new P,mi=new P,gi=new P,Li=new P,tr=new P,wo=new P,Ao=new P,Di=new P;function ll(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Di.fromArray(i,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=e.dot(Di),l=t.dot(Di),u=n.dot(Di);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ip=new Nn,nr=new P,hl=new P,bi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ip.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(hl)),this.expandByPoint(nr.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zn=new P,ul=new P,Co=new P,_i=new P,fl=new P,Ro=new P,dl=new P,oa=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ul.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Co),a=_i.dot(this.direction),c=-_i.dot(Co),l=_i.lengthSq(),u=Math.abs(1-o*o),f,d,p,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let _=1/u;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ul).addScaledVector(Co,d),p}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){fl.subVectors(t,e),Ro.subVectors(n,e),dl.crossVectors(fl,Ro);let o=this.direction.dot(dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let c=a*this.direction.dot(Ro.crossVectors(_i,Ro));if(c<0)return null;let l=a*this.direction.dot(fl.cross(_i));if(l<0||c+l>o)return null;let u=-a*_i.dot(dl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,o,a,c,l,u,f,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,d,p,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,f,d,p,g,_,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),o=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*f,g=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*f,g=l*u,_=l*f;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*f,g=l*u,_=l*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*f,g=a*u,_=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+_,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,rp)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),xi.crossVectors(n,sn),xi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),xi.crossVectors(n,sn)),xi.normalize(),Io.crossVectors(sn,xi),s[0]=xi.x,s[4]=Io.x,s[8]=sn.x,s[1]=xi.y,s[5]=Io.y,s[9]=sn.y,s[2]=xi.z,s[6]=Io.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],h=n[14],x=n[3],y=n[7],v=n[11],w=n[15],A=s[0],I=s[4],L=s[8],b=s[12],S=s[1],R=s[5],F=s[9],k=s[13],W=s[2],Y=s[6],X=s[10],ne=s[14],G=s[3],me=s[7],Me=s[11],Te=s[15];return r[0]=o*A+a*S+c*W+l*G,r[4]=o*I+a*R+c*Y+l*me,r[8]=o*L+a*F+c*X+l*Me,r[12]=o*b+a*k+c*ne+l*Te,r[1]=u*A+f*S+d*W+p*G,r[5]=u*I+f*R+d*Y+p*me,r[9]=u*L+f*F+d*X+p*Me,r[13]=u*b+f*k+d*ne+p*Te,r[2]=g*A+_*S+m*W+h*G,r[6]=g*I+_*R+m*Y+h*me,r[10]=g*L+_*F+m*X+h*Me,r[14]=g*b+_*k+m*ne+h*Te,r[3]=x*A+y*S+v*W+w*G,r[7]=x*I+y*R+v*Y+w*me,r[11]=x*L+y*F+v*X+w*Me,r[15]=x*b+y*k+v*ne+w*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+h*(-s*a*u-t*c*f+t*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],x=f*m*l-_*d*l+_*c*p-a*m*p-f*c*h+a*d*h,y=g*d*l-u*m*l-g*c*p+o*m*p+u*c*h-o*d*h,v=u*_*l-g*f*l+g*a*p-o*_*p-u*a*h+o*f*h,w=g*f*c-u*_*c-g*a*d+o*_*d+u*a*m-o*f*m,A=t*x+n*y+s*v+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=x*I,e[1]=(_*d*r-f*m*r-_*s*p+n*m*p+f*s*h-n*d*h)*I,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*h+n*c*h)*I,e[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*p-n*c*p)*I,e[4]=y*I,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*h+t*d*h)*I,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*h-t*c*h)*I,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*p+t*c*p)*I,e[8]=v*I,e[9]=(g*f*r-u*_*r-g*n*p+t*_*p+u*n*h-t*f*h)*I,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*h+t*a*h)*I,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*I,e[12]=w*I,e[13]=(u*_*s-g*f*s+g*n*d-t*_*d-u*n*m+t*f*m)*I,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*I,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*d+t*a*d)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,p=r*u,g=r*f,_=o*u,m=o*f,h=a*f,x=c*l,y=c*u,v=c*f,w=n.x,A=n.y,I=n.z;return s[0]=(1-(_+h))*w,s[1]=(p+v)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(d+h))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(g+y)*I,s[9]=(m-x)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let l=1/r,u=1/o,f=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Sn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===mr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Sn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===mr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new P,yn=new ut,sp=new P(0,0,0),rp=new P(1,1,1),xi=new P,Io=new P,sn=new P,mu=new ut,gu=new ii,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,_u=new P,us=new ii,Jn=new ut,Po=new P,ir=new P,ap=new P,cp=new ii,xu=new P(1,0,0),vu=new P(0,1,0),yu=new P(0,0,1),Mu={type:"added"},lp={type:"removed"},fs={type:"childadded",child:null},pl={type:"childremoved",child:null},Ft=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Tn,n=new ii,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(ir,Po,this.up):Jn.lookAt(Po,ir,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Jn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new P(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new P,Kn=new P,ml=new P,jn=new P,ds=new P,ps=new P,Su=new P,gl=new P,_l=new P,xl=new P,vl=new Mt,yl=new Mt,Ml=new Mt,Qn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Kn.subVectors(n,t),ml.subVectors(e,t);let o=Mn.dot(Mn),a=Mn.dot(Kn),c=Mn.dot(ml),l=Kn.dot(Kn),u=Kn.dot(ml),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return vl.setScalar(0),yl.setScalar(0),Ml.setScalar(0),vl.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),Ml.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(yl,r.y),o.addScaledVector(Ml,r.z),o}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Kn.subVectors(e,t),Mn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Mn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ds.subVectors(s,n),ps.subVectors(r,n),gl.subVectors(e,n);let c=ds.dot(gl),l=ps.dot(gl);if(c<=0&&l<=0)return t.copy(n);_l.subVectors(e,s);let u=ds.dot(_l),f=ps.dot(_l);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ds,o);xl.subVectors(e,r);let p=ds.dot(xl),g=ps.dot(xl);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ps,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Su.subVectors(r,s),a=(f-u)/(f-u+(p-g)),t.copy(s).addScaledVector(Su,a);let h=1/(m+_+d);return o=_*h,a=d*h,t.copy(n).addScaledVector(ds,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Qd(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sl(o,r,e+1/3),this.g=Sl(o,r,e),this.b=Sl(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return st.workingToColorSpace(zt.copy(this),e),Math.round(Ke(zt.r*255,0,255))*65536+Math.round(Ke(zt.g*255,0,255))*256+Math.round(Ke(zt.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Nt){st.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Lo);let n=sl(vi.h,Lo.h,t),s=sl(vi.s,Lo.s,t),r=sl(vi.l,Lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new De;De.NAMES=wf;var hp=0,Fn=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Oi,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=jo,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new P,Do=new ae,up=0,Yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ta&&(e.usage=this.usage),e}};var vr=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fp=0,dn=new ut,bl=new Ft,ms=new P,rn=new Nn,sr=new Nn,Dt=new P,bt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?yr:vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(rn.min,sr.min),rn.expandByPoint(Dt),Dt.addVectors(rn.max,sr.max),rn.expandByPoint(Dt)):(rn.expandByPoint(sr.min),rn.expandByPoint(sr.max))}rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Dt.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(e,l),Dt.add(ms)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new P,c[L]=new P;let l=new P,u=new P,f=new P,d=new ae,p=new ae,g=new ae,_=new P,m=new P;function h(L,b,S){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),a[L].add(_),a[b].add(_),a[S].add(_),c[L].add(m),c[b].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,b=x.length;L<b;++L){let S=x[L],R=S.start,F=S.count;for(let k=R,W=R+F;k<W;k+=3)h(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new P,v=new P,w=new P,A=new P;function I(L){w.fromBufferAttribute(s,L),A.copy(w);let b=a[L];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),v.crossVectors(A,b);let R=v.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,R)}for(let L=0,b=x.length;L<b;++L){let S=x[L],R=S.start,F=S.count;for(let k=R,W=R+F;k<W;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,f=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let h=0;h<u;h++)d[g++]=l[p++]}return new Yt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bu=new ut,Ui=new oa,Uo=new bi,Tu=new P,No=new P,Fo=new P,Oo=new P,Tl=new P,Bo=new P,Eu=new P,zo=new P,Je=class extends Ft{constructor(e=new bt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Tl.fromBufferAttribute(f,e),o?Bo.addScaledVector(Tl,u):Bo.addScaledVector(Tl.sub(t),u))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(Uo.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Uo,Tu)===null||Ui.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(bu.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],h=o[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,w=y;v<w;v+=3){let A=a.getX(v),I=a.getX(v+1),L=a.getX(v+2);s=ko(this,h,e,n,l,u,f,A,I,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let x=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=ko(this,o,e,n,l,u,f,x,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],h=o[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,w=y;v<w;v+=3){let A=v,I=v+1,L=v+2;s=ko(this,h,e,n,l,u,f,A,I,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let x=m,y=m+1,v=m+2;s=ko(this,o,e,n,l,u,f,x,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dp(i,e,t,n,s,r,o,a){let c;if(e.side===Ot?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===bn,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(zo);return l<t.near||l>t.far?null:{distance:l,point:zo.clone(),object:i}}function ko(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Fo),i.getVertexPosition(l,Oo);let u=dp(i,e,t,n,No,Fo,Oo,Eu);if(u){let f=new P;Qn.getBarycoord(Eu,No,Fo,Oo,f),s&&(u.uv=Qn.getInterpolatedAttribute(s,a,c,l,f,new ae)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,a,c,l,f,new ae)),o&&(u.normal=Qn.getInterpolatedAttribute(o,a,c,l,f,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};Qn.getNormal(No,Fo,Oo,d.normal),u.face=d,u.barycoord=f}return u}var mn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function g(_,m,h,x,y,v,w,A,I,L,b){let S=v/I,R=w/L,F=v/2,k=w/2,W=A/2,Y=I+1,X=L+1,ne=0,G=0,me=new P;for(let Me=0;Me<X;Me++){let Te=Me*R-k;for(let Xe=0;Xe<Y;Xe++){let tt=Xe*S-F;me[_]=tt*x,me[m]=Te*y,me[h]=W,l.push(me.x,me.y,me.z),me[_]=0,me[m]=0,me[h]=A>0?1:-1,u.push(me.x,me.y,me.z),f.push(Xe/I),f.push(1-Me/L),ne+=1}}for(let Me=0;Me<L;Me++)for(let Te=0;Te<I;Te++){let Xe=d+Te+Y*Me,tt=d+Te+Y*(Me+1),at=d+(Te+1)+Y*(Me+1),it=d+(Te+1)+Y*Me;c.push(Xe,tt,it),c.push(tt,at,it),G+=6}a.addGroup(p,G,b),p+=G,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function pp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Af={clone:Yi,merge:Vt},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new P,wu=new ae,Au=new ae,kt=class extends Mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Au),t.subVectors(Au,wu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(il*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,_s=1,aa=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(gs,_s,e,t);s.layers=this.layers,this.add(s);let r=new kt(gs,_s,e,t);r.layers=this.layers,this.add(r);let o=new kt(gs,_s,e,t);o.layers=this.layers,this.add(o);let a=new kt(gs,_s,e,t);a.layers=this.layers,this.add(a);let c=new kt(gs,_s,e,t);c.layers=this.layers,this.add(c);let l=new kt(gs,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sr=class extends $t{constructor(e=[],t=Xi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:oi});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=on),new aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},pn=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ki=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},la=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new P,br=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rs=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xs,rr=new P,vs=new P,ys=new P,Ms=new ae,or=new ae,Cf=new ut,Vo=new P,ar=new P,Ho=new P,Cu=new ae,El=new ae,Ru=new ae,Tr=class extends Ft{constructor(e=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(t,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new br(n,3,0,!1)),xs.setAttribute("uv",new br(n,2,3,!1))}this.geometry=xs,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),Cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Go(Vo.set(-.5,-.5,0),ys,o,vs,s,r),Go(ar.set(.5,-.5,0),ys,o,vs,s,r),Go(Ho.set(.5,.5,0),ys,o,vs,s,r),Cu.set(0,0),El.set(1,0),Ru.set(1,1);let a=e.ray.intersectTriangle(Vo,ar,Ho,!1,rr);if(a===null&&(Go(ar.set(-.5,.5,0),ys,o,vs,s,r),El.set(0,1),a=e.ray.intersectTriangle(Vo,Ho,ar,!1,rr),a===null))return;let c=e.ray.origin.distanceTo(rr);c<e.near||c>e.far||t.push({distance:c,point:rr.clone(),uv:Qn.getInterpolation(rr,Vo,ar,Ho,Cu,El,Ru,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Go(i,e,t,n,s,r){Ms.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(or.x=r*Ms.x-s*Ms.y,or.y=s*Ms.x+r*Ms.y):or.copy(Ms),i.copy(e),i.x+=or.x,i.y+=or.y,i.applyMatrix4(Cf)}var Is=class extends $t{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Qt,u=Qt,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ss=new ut,Iu=new ut,Wo=[],Pu=new Nn,xp=new ut,cr=new Je,lr=new bi,wr=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),Pu.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),lr.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Iu.multiplyMatrices(n,Ss),cr.matrixWorld=Iu,cr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,Wa,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wl=new P,vp=new P,yp=new qe,Pn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wl.subVectors(n,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yp.getNormalMatrix(e),s=this.coplanarPoint(wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new bi,Mp=new ae(.5,.5),Xo=new P,Ps=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],h=r[11],x=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-o,p-u,h-g,w-x).normalize(),s[1].setComponents(l+o,p+u,h+g,w+x).normalize(),s[2].setComponents(l+a,p+f,h+_,w+y).normalize(),s[3].setComponents(l-a,p-f,h-_,w-y).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,p-d,h-m,w-v).normalize();else if(s[4].setComponents(l-c,p-d,h-m,w-v).normalize(),t===Sn)s[5].setComponents(l+c,p+d,h+m,w+v).normalize();else if(t===mr)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=Mp.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends $t{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cr=class extends $t{constructor(e,t,n=Ai,s,r,o,a=Qt,c=Qt,l,u=Es,f=1){if(u!==Es&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ir=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,d=t,p=2*f+d,g=n*2+r,_=s+1,m=new P,h=new P;for(let x=0;x<=g;x++){let y=0,v=0,w=0,A=0;if(x<=n){let b=x/n,S=b*Math.PI/2;v=-u-e*Math.cos(S),w=e*Math.sin(S),A=-e*Math.cos(S),y=b*f}else if(x<=n+r){let b=(x-n)/r;v=-u+b*t,w=e,A=0,y=f+b*d}else{let b=(x-n-r)/n,S=b*Math.PI/2;v=u+e*Math.sin(S),w=e*Math.cos(S),A=e*Math.sin(S),y=f+d+b*f}let I=Math.max(0,Math.min(1,y/p)),L=0;x===0?L=.5/s:x===g&&(L=-.5/s);for(let b=0;b<=s;b++){let S=b/s,R=S*Math.PI*2,F=Math.sin(R),k=Math.cos(R);h.x=-w*k,h.y=v,h.z=w*F,a.push(h.x,h.y,h.z),m.set(-w*k,A,w*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+L,I)}if(x>0){let b=(x-1)*_;for(let S=0;S<s;S++){let R=b+S,F=b+S+1,k=x*_+S,W=x*_+S+1;o.push(R,F,k),o.push(F,W,k)}}}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Pr=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,u=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ti=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],g=0,_=[],m=n/2,h=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(p,2));function x(){let v=new P,w=new P,A=0,I=(t-e)/n;for(let L=0;L<=r;L++){let b=[],S=L/r,R=S*(t-e)+e;for(let F=0;F<=s;F++){let k=F/s,W=k*c+a,Y=Math.sin(W),X=Math.cos(W);w.x=R*Y,w.y=-S*n+m,w.z=R*X,f.push(w.x,w.y,w.z),v.set(Y,I,X).normalize(),d.push(v.x,v.y,v.z),p.push(k,1-S),b.push(g++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let S=_[b][L],R=_[b+1][L],F=_[b+1][L+1],k=_[b][L+1];(e>0||b!==0)&&(u.push(S,R,k),A+=3),(t>0||b!==r-1)&&(u.push(R,F,k),A+=3)}l.addGroup(h,A,0),h+=A}function y(v){let w=g,A=new ae,I=new P,L=0,b=v===!0?e:t,S=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let R=g;for(let F=0;F<=s;F++){let W=F/s*c+a,Y=Math.cos(W),X=Math.sin(W);I.x=b*X,I.y=m*S,I.z=b*Y,f.push(I.x,I.y,I.z),d.push(0,S,0),A.x=Y*.5+.5,A.y=X*.5*S+.5,p.push(A.x,A.y),g++}for(let F=0;F<s;F++){let k=w+F,W=R+F;v===!0?u.push(W,W+1,k):u.push(W+1,W,k),L+=3}l.addGroup(h,L,v===!0?1:2),h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ha=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new P,v=new P,w=new P;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],v),p(t[A+2],w),c(y,v,w,x)}function c(x,y,v,w){let A=w+1,I=[];for(let L=0;L<=A;L++){I[L]=[];let b=x.clone().lerp(v,L/A),S=y.clone().lerp(v,L/A),R=A-L;for(let F=0;F<=R;F++)F===0&&L===A?I[L][F]=b:I[L][F]=b.clone().lerp(S,F/R)}for(let L=0;L<A;L++)for(let b=0;b<2*(A-L)-1;b++){let S=Math.floor(b/2);b%2===0?(d(I[L][S+1]),d(I[L+1][S]),d(I[L][S])):(d(I[L][S+1]),d(I[L+1][S+1]),d(I[L+1][S]))}}function l(x){let y=new P;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=m(x)/2/Math.PI+.5,w=h(x)/Math.PI+.5;o.push(v,1-w)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let y=o[x+0],v=o[x+2],w=o[x+4],A=Math.max(y,v,w),I=Math.min(y,v,w);A>.9&&I<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,y){let v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let x=new P,y=new P,v=new P,w=new P,A=new ae,I=new ae,L=new ae;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),A.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),w.copy(x).add(y).add(v).divideScalar(3);let R=m(w);_(A,S+0,x,R),_(I,S+2,y,R),_(L,S+4,v,R)}}function _(x,y,v,w){w<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ae:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new ut;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ke(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ls=class extends cn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*f+this.aX,l=d*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ua=class extends Ls{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var qo=new P,Al=new ah,Cl=new ah,Rl=new ah,fa=class extends cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),l=qo);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Al.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,_,m),Cl.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,_,m),Rl.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Cl.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Rl.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(Al.calc(c),Cl.calc(c),Rl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Sp(i,e){let t=1-i;return t*t*e}function bp(i,e){return 2*(1-i)*i*e}function Tp(i,e){return i*i*e}function ur(i,e,t,n){return Sp(i,e)+bp(i,t)+Tp(i,n)}function Ep(i,e){let t=1-i;return t*t*t*e}function wp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Cp(i,e){return i*i*i*e}function fr(i,e,t,n,s){return Ep(i,e)+wp(i,t)+Ap(i,n)+Cp(i,s)}var Lr=class extends cn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends cn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y),fr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends cn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends cn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends cn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends cn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y),ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Lu(a,c.x,l.x,u.x,f.x),Lu(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:fa,CubicBezierCurve:Lr,CubicBezierCurve3:da,EllipseCurve:Ls,LineCurve:Dr,LineCurve3:pa,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:ma,SplineCurve:Nr}),ga=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Nl[s.type]().fromJSON(s))}return this}},Fr=class extends ga{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ur(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Lr(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Ls(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},si=class extends Fr{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fr().fromJSON(s))}return this}};function Rp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Rf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Up(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Or(r,o,t,a,c,l,0),o}function Rf(i,e,t,n,s){let r;if(s===Xp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Du(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Du(o/n|0,i[o],i[o+1],r);return r&&Ds(r,r.next)&&(zr(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ds(t,t.next)||yt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Pp(i,n,s,r):Ip(i)){e.push(c.i,i.i,l.i),zr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Lp(Vi(i),e),Or(i,e,t,n,s,r,2)):o===2&&Dp(i,e,t,n,s,r):Or(Vi(i),e,t,n,s,r,1);break}}}function Ip(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=p&&hr(s,a,r,c,o,l,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(yt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(u,f,d),_=Math.max(a,c,l),m=Math.max(u,f,d),h=Fl(p,g,e,t,n),x=Fl(_,m,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=h&&v&&v.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&hr(a,u,c,f,l,d,y.x,y.y)&&yt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hr(a,u,c,f,l,d,v.x,v.y)&&yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=h;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&hr(a,u,c,f,l,d,y.x,y.y)&&yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hr(a,u,c,f,l,d,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ds(n,s)&&Pf(n,t,t.next,s)&&Br(n,s)&&Br(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function Dp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hp(o,a)){let c=Lf(o,a);o=Vi(o,o.next),c=Vi(c,c.next),Or(o,e,t,n,s,r,0),Or(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Up(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Rf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Vp(l))}s.sort(Np);for(let r=0;r<s.length;r++)t=Fp(s[r],t);return t}function Np(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fp(i,e){let t=Op(i,e);if(!t)return e;let n=Lf(t,i);return Vi(n,n.next),Vi(t,t.next)}function Op(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ds(i,t))return t;do{if(Ds(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&If(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Br(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Bp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Bp(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function If(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function hr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&If(i,e,t,n,s,r,o,a)}function Hp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gp(i,e)&&(Br(i,e)&&Br(e,i)&&Wp(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Ds(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ds(i,e){return i.x===e.x&&i.y===e.y}function Pf(i,e,t,n){let s=$o(yt(i,e,t)),r=$o(yt(i,e,n)),o=$o(yt(t,n,i)),a=$o(yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Yo(i,t,e)||r===0&&Yo(i,n,e)||o===0&&Yo(t,i,n)||a===0&&Yo(t,e,n))}function Yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $o(i){return i>0?1:i<0?-1:0}function Gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lf(i,e){let t=Ol(i.i,i.x,i.y),n=Ol(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Du(i,e,t,n){let s=Ol(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ol(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bl=class{static triangulate(e,t,n=2){return Rp(e,t,n)}},Dn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uu(e),Nu(n,e);let o=e.length;t.forEach(Uu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Nu(n,t[c]);let a=Bl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var kr=class i extends bt{constructor(e=new si([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:qp,y,v=!1,w,A,I,L;h&&(y=h.getSpacedPoints(u),v=!0,d=!1,w=h.computeFrenetFrames(u,!1),A=new P,I=new P,L=new P),d||(m=0,p=0,g=0,_=0);let b=a.extractPoints(l),S=b.shape,R=b.holes;if(!Dn.isClockWise(S)){S=S.reverse();for(let ee=0,K=R.length;ee<K;ee++){let J=R[ee];Dn.isClockWise(J)&&(R[ee]=J.reverse())}}function k(ee){let J=10000000000000001e-36,Z=ee[0];for(let de=1;de<=ee.length;de++){let ie=de%ee.length,pe=ee[ie],Ge=pe.x-Z.x,He=pe.y-Z.y,E=Ge*Ge+He*He,M=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(Z.x),Math.abs(Z.y)),O=J*M*M;if(E<=O){ee.splice(ie,1),de--;continue}Z=pe}}k(S),R.forEach(k);let W=R.length,Y=S;for(let ee=0;ee<W;ee++){let K=R[ee];S=S.concat(K)}function X(ee,K,J){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(K,J)}let ne=S.length;function G(ee,K,J){let Z,de,ie,pe=ee.x-K.x,Ge=ee.y-K.y,He=J.x-ee.x,E=J.y-ee.y,M=pe*pe+Ge*Ge,O=pe*E-Ge*He;if(Math.abs(O)>Number.EPSILON){let H=Math.sqrt(M),Q=Math.sqrt(He*He+E*E),q=K.x-Ge/H,Pe=K.y+pe/H,ue=J.x-E/Q,Ce=J.y+He/Q,Re=((ue-q)*E-(Ce-Pe)*He)/(pe*E-Ge*He);Z=q+pe*Re-ee.x,de=Pe+Ge*Re-ee.y;let se=Z*Z+de*de;if(se<=2)return new ae(Z,de);ie=Math.sqrt(se/2)}else{let H=!1;pe>Number.EPSILON?He>Number.EPSILON&&(H=!0):pe<-Number.EPSILON?He<-Number.EPSILON&&(H=!0):Math.sign(Ge)===Math.sign(E)&&(H=!0),H?(Z=-Ge,de=pe,ie=Math.sqrt(M)):(Z=pe,de=Ge,ie=Math.sqrt(M/2))}return new ae(Z/ie,de/ie)}let me=[];for(let ee=0,K=Y.length,J=K-1,Z=ee+1;ee<K;ee++,J++,Z++)J===K&&(J=0),Z===K&&(Z=0),me[ee]=G(Y[ee],Y[J],Y[Z]);let Me=[],Te,Xe=me.concat();for(let ee=0,K=W;ee<K;ee++){let J=R[ee];Te=[];for(let Z=0,de=J.length,ie=de-1,pe=Z+1;Z<de;Z++,ie++,pe++)ie===de&&(ie=0),pe===de&&(pe=0),Te[Z]=G(J[Z],J[ie],J[pe]);Me.push(Te),Xe=Xe.concat(Te)}let tt;if(m===0)tt=Dn.triangulateShape(Y,R);else{let ee=[],K=[];for(let J=0;J<m;J++){let Z=J/m,de=p*Math.cos(Z*Math.PI/2),ie=g*Math.sin(Z*Math.PI/2)+_;for(let pe=0,Ge=Y.length;pe<Ge;pe++){let He=X(Y[pe],me[pe],ie);Ue(He.x,He.y,-de),Z===0&&ee.push(He)}for(let pe=0,Ge=W;pe<Ge;pe++){let He=R[pe];Te=Me[pe];let E=[];for(let M=0,O=He.length;M<O;M++){let H=X(He[M],Te[M],ie);Ue(H.x,H.y,-de),Z===0&&E.push(H)}Z===0&&K.push(E)}}tt=Dn.triangulateShape(ee,K)}let at=tt.length,it=g+_;for(let ee=0;ee<ne;ee++){let K=d?X(S[ee],Xe[ee],it):S[ee];v?(I.copy(w.normals[0]).multiplyScalar(K.x),A.copy(w.binormals[0]).multiplyScalar(K.y),L.copy(y[0]).add(I).add(A),Ue(L.x,L.y,L.z)):Ue(K.x,K.y,0)}for(let ee=1;ee<=u;ee++)for(let K=0;K<ne;K++){let J=d?X(S[K],Xe[K],it):S[K];v?(I.copy(w.normals[ee]).multiplyScalar(J.x),A.copy(w.binormals[ee]).multiplyScalar(J.y),L.copy(y[ee]).add(I).add(A),Ue(L.x,L.y,L.z)):Ue(J.x,J.y,f/u*ee)}for(let ee=m-1;ee>=0;ee--){let K=ee/m,J=p*Math.cos(K*Math.PI/2),Z=g*Math.sin(K*Math.PI/2)+_;for(let de=0,ie=Y.length;de<ie;de++){let pe=X(Y[de],me[de],Z);Ue(pe.x,pe.y,f+J)}for(let de=0,ie=R.length;de<ie;de++){let pe=R[de];Te=Me[de];for(let Ge=0,He=pe.length;Ge<He;Ge++){let E=X(pe[Ge],Te[Ge],Z);v?Ue(E.x,E.y+y[u-1].y,y[u-1].x+J):Ue(E.x,E.y,f+J)}}}$(),te();function $(){let ee=s.length/3;if(d){let K=0,J=ne*K;for(let Z=0;Z<at;Z++){let de=tt[Z];Ae(de[2]+J,de[1]+J,de[0]+J)}K=u+m*2,J=ne*K;for(let Z=0;Z<at;Z++){let de=tt[Z];Ae(de[0]+J,de[1]+J,de[2]+J)}}else{for(let K=0;K<at;K++){let J=tt[K];Ae(J[2],J[1],J[0])}for(let K=0;K<at;K++){let J=tt[K];Ae(J[0]+ne*u,J[1]+ne*u,J[2]+ne*u)}}n.addGroup(ee,s.length/3-ee,0)}function te(){let ee=s.length/3,K=0;be(Y,K),K+=Y.length;for(let J=0,Z=R.length;J<Z;J++){let de=R[J];be(de,K),K+=de.length}n.addGroup(ee,s.length/3-ee,1)}function be(ee,K){let J=ee.length;for(;--J>=0;){let Z=J,de=J-1;de<0&&(de=ee.length-1);for(let ie=0,pe=u+m*2;ie<pe;ie++){let Ge=ne*ie,He=ne*(ie+1),E=K+Z+Ge,M=K+de+Ge,O=K+de+He,H=K+Z+He;Qe(E,M,O,H)}}}function Ue(ee,K,J){c.push(ee),c.push(K),c.push(J)}function Ae(ee,K,J){dt(ee),dt(K),dt(J);let Z=s.length/3,de=x.generateTopUV(n,s,Z-3,Z-2,Z-1);C(de[0]),C(de[1]),C(de[2])}function Qe(ee,K,J,Z){dt(ee),dt(K),dt(Z),dt(K),dt(J),dt(Z);let de=s.length/3,ie=x.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);C(ie[0]),C(ie[1]),C(ie[3]),C(ie[1]),C(ie[2]),C(ie[3])}function dt(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function C(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nl[s.type]().fromJSON(s)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ae(r,o),new ae(a,c),new ae(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-f),new ae(d,1-g),new ae(_,1-h)]:[new ae(a,1-c),new ae(u,1-f),new ae(p,1-g),new ae(m,1-h)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vr=class i extends ha{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},en=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,d=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){let x=h*d-o;for(let y=0;y<l;y++){let v=y*f-r;g.push(v,-x,0),_.push(0,0,1),m.push(y/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<a;x++){let y=x+l*h,v=x+l*(h+1),w=x+1+l*(h+1),A=x+1+l*h;p.push(y,v,A),p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Hi=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,d=(t-e)/s,p=new P,g=new ae;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let h=r+m/n*o;p.x=f*Math.cos(h),p.y=f*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}f+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let h=0;h<n;h++){let x=h+m,y=x,v=x+n+1,w=x+n+2,A=x+1;a.push(y,v,A),a.push(v,w,A)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hr=class i extends bt{constructor(e=new si([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2));function l(u){let f=s.length/3,d=u.extractPoints(t),p=d.shape,g=d.holes;Dn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,h=g.length;m<h;m++){let x=g[m];Dn.isClockWise(x)===!0&&(g[m]=x.reverse())}let _=Dn.triangulateShape(p,g);for(let m=0,h=g.length;m<h;m++){let x=g[m];p=p.concat(x)}for(let m=0,h=p.length;m<h;m++){let x=p[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,h=_.length;m<h;m++){let x=_[m],y=x[0]+f,v=x[1]+f,w=x[2]+f;n.push(y,v,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $p(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function $p(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Gi=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new P,d=new P,p=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){let x=[],y=h/n,v=0;h===0&&o===0?v=.5/t:h===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let A=w/t;f.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-y),x.push(l++)}u.push(x)}for(let h=0;h<n;h++)for(let x=0;x<t;x++){let y=u[h][x+1],v=u[h][x],w=u[h+1][x],A=u[h+1][x+1];(h!==0||o>0)&&p.push(y,v,A),(h!==n-1||c<Math.PI)&&p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gr=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new P,f=new P,d=new P;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,h=(s+1)*(p-1)+g,x=(s+1)*p+g;o.push(_,m,x),o.push(m,h,x)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wr=class extends Fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new De(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Us=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends Us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _a=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ll:r=e,a=2*t-n;break;case Dl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ll:o=e,c=2*n-t;break;case Dl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,h=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let w=0;w!==a;++w)r[w]=h*o[u+w]+x*o[l+w]+y*o[c+w]+v*o[f+w];return r}},ya=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},Ma=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Zp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ea;var Ei=class extends ln{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=dr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="color";var ba=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ba.prototype.ValueTypeName="number";var Ta=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xr=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends ln{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=dr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="vector";var wa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Df=new wa,Aa=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yr=class extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Il=new ut,Fu=new P,Ou=new P,zl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),Ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ou),t.updateMatrixWorld(),Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $r=class extends Mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kl=class extends zl{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ca=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ch="\\[\\]\\.:\\/",Jp=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",Kp="[^"+ch.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",lh),Qp=/(WCOD+)?/.source.replace("WCOD",Kp),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),n0=new RegExp("^"+jp+Qp+e0+t0+"$"),i0=["material","materials","bones","map"],Vl=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jp,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Vl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);function hh(i,e,t,n){let s=s0(n);switch(t){case Ql:return i*e;case Wa:return i*e/s.components*s.byteLength;case Xa:return i*e/s.components*s.byteLength;case th:return i*e*2/s.components*s.byteLength;case qa:return i*e*2/s.components*s.byteLength;case eh:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case $a:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(i){switch(i){case En:case Zl:return{byteLength:1,components:1};case Ns:case Jl:case Fs:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Ai:case Va:case wn:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function id(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function o0(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let _=f[p];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,om=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:a0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:_0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:w0,color_pars_fragment:A0,color_pars_vertex:C0,color_vertex:R0,common:I0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:U0,emissivemap_fragment:N0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:V0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:em,lights_toon_pars_fragment:tm,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:cm,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:fm,map_fragment:dm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:bm,normal_fragment_begin:Tm,normal_fragment_maps:Em,normal_pars_fragment:wm,normal_pars_vertex:Am,normal_vertex:Cm,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Um,packing:Nm,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:zm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:$m,skinnormal_vertex:Zm,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:e1,transmission_pars_fragment:t1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:o1,background_frag:a1,backgroundCube_vert:c1,backgroundCube_frag:l1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distanceRGBA_vert:p1,distanceRGBA_frag:m1,equirect_vert:g1,equirect_frag:_1,linedashed_vert:x1,linedashed_frag:v1,meshbasic_vert:y1,meshbasic_frag:M1,meshlambert_vert:S1,meshlambert_frag:b1,meshmatcap_vert:T1,meshmatcap_frag:E1,meshnormal_vert:w1,meshnormal_frag:A1,meshphong_vert:C1,meshphong_frag:R1,meshphysical_vert:I1,meshphysical_frag:P1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:U1,points_frag:N1,shadow_vert:F1,shadow_frag:O1,sprite_vert:B1,sprite_frag:z1},_e={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},zn={basic:{uniforms:Vt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Vt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new De(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Vt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Vt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Vt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new De(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Vt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Vt([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Vt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Vt([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Vt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Vt([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Vt([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Vt([_e.lights,_e.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};zn.physical={uniforms:Vt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Sc={r:0,b:0,g:0},$i=new Tn,k1=new ut;function V1(i,e,t,n,s,r,o){let a=new De(0),c=r===!0?0:1,l,u,f=null,d=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1,w=g(y);w===null?h(a,c):w&&w.isColor&&(h(w,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===Jr)?(u===void 0&&(u=new Je(new mn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Yi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$i.copy(v.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler($i)),u.material.toneMapped=st.getTransfer(w.colorSpace)!==ct,(f!==w||d!==w.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Je(new en(2,2),new an({name:"BackgroundMaterial",uniforms:Yi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(w.colorSpace)!==ct,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,v){y.getRGB(Sc,oh(i)),n.buffers.color.setClear(Sc.r,Sc.g,Sc.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(a,c)},render:_,addToRenderList:m,dispose:x}}function H1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,R,F,k,W){let Y=!1,X=f(k,F,R);r!==X&&(r=X,l(r.object)),Y=p(S,k,F,W),Y&&g(S,k,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(S,R,F,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,R,F){let k=F.wireframe===!0,W=n[S.id];W===void 0&&(W={},n[S.id]=W);let Y=W[R.id];Y===void 0&&(Y={},W[R.id]=Y);let X=Y[k];return X===void 0&&(X=d(c()),Y[k]=X),X}function d(S){let R=[],F=[],k=[];for(let W=0;W<t;W++)R[W]=0,F[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,R,F,k){let W=r.attributes,Y=R.attributes,X=0,ne=F.getAttributes();for(let G in ne)if(ne[G].location>=0){let Me=W[G],Te=Y[G];if(Te===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Te=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Te=S.instanceColor)),Me===void 0||Me.attribute!==Te||Te&&Me.data!==Te.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(S,R,F,k){let W={},Y=R.attributes,X=0,ne=F.getAttributes();for(let G in ne)if(ne[G].location>=0){let Me=Y[G];Me===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor));let Te={};Te.attribute=Me,Me&&Me.data&&(Te.data=Me.data),W[G]=Te,X++}r.attributes=W,r.attributesNum=X,r.index=k}function _(){let S=r.newAttributes;for(let R=0,F=S.length;R<F;R++)S[R]=0}function m(S){h(S,0)}function h(S,R){let F=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;F[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),W[S]!==R&&(i.vertexAttribDivisor(S,R),W[S]=R)}function x(){let S=r.newAttributes,R=r.enabledAttributes;for(let F=0,k=R.length;F<k;F++)R[F]!==S[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function y(S,R,F,k,W,Y,X){X===!0?i.vertexAttribIPointer(S,R,F,W,Y):i.vertexAttribPointer(S,R,F,k,W,Y)}function v(S,R,F,k){_();let W=k.attributes,Y=F.getAttributes(),X=R.defaultAttributeValues;for(let ne in Y){let G=Y[ne];if(G.location>=0){let me=W[ne];if(me===void 0&&(ne==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),ne==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),me!==void 0){let Me=me.normalized,Te=me.itemSize,Xe=e.get(me);if(Xe===void 0)continue;let tt=Xe.buffer,at=Xe.type,it=Xe.bytesPerElement,$=at===i.INT||at===i.UNSIGNED_INT||me.gpuType===Va;if(me.isInterleavedBufferAttribute){let te=me.data,be=te.stride,Ue=me.offset;if(te.isInstancedInterleavedBuffer){for(let Ae=0;Ae<G.locationSize;Ae++)h(G.location+Ae,te.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ae=0;Ae<G.locationSize;Ae++)m(G.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ae=0;Ae<G.locationSize;Ae++)y(G.location+Ae,Te/G.locationSize,at,Me,be*it,(Ue+Te/G.locationSize*Ae)*it,$)}else{if(me.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)h(G.location+te,me.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let te=0;te<G.locationSize;te++)y(G.location+te,Te/G.locationSize,at,Me,Te*it,Te/G.locationSize*te*it,$)}}else if(X!==void 0){let Me=X[ne];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(G.location,Me);break;case 3:i.vertexAttrib3fv(G.location,Me);break;case 4:i.vertexAttrib4fv(G.location,Me);break;default:i.vertexAttrib1fv(G.location,Me)}}}}x()}function w(){L();for(let S in n){let R=n[S];for(let F in R){let k=R[F];for(let W in k)u(k[W].object),delete k[W];delete R[F]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let F in R){let k=R[F];for(let W in k)u(k[W].object),delete k[W];delete R[F]}delete n[S.id]}function I(S){for(let R in n){let F=n[R];if(F[S.id]===void 0)continue;let k=F[S.id];for(let W in k)u(k[W].object),delete k[W];delete F[S.id]}}function L(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function G1(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function W1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==_n&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==En&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==wn&&!L)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function X1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,y=x*4,v=h.clippingState||null;c.value=v,v=u(g,d,y,p);for(let w=0;w!==y;++w)v[w]=t[w];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let h=p+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,v=p;y!==_;++y,v+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function q1(i){let e=new WeakMap;function t(o,a){return a===Ba?o.mapping=Xi:a===za&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ba||a===za)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ca(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ks=4,Uf=[.125,.215,.35,.446,.526,.582],Ki=20,uh=new $r,Nf=new De,fh=null,dh=0,ph=0,mh=!1,Ji=(1+Math.sqrt(5))/2,zs=1/Ji,Ff=[new P(-Ji,zs,0),new P(Ji,zs,0),new P(-zs,0,Ji),new P(zs,0,Ji),new P(0,Ji,-zs),new P(0,Ji,zs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Y1=new P,Hs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Y1}=r;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Fs,format:_n,colorSpace:zi,depthBuffer:!1},s=Of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$1(r)),this._blurMaterial=Z1(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,uh)}_sceneToCubeUV(e,t,n,s,r){let c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Nf),f.toneMapping=ai,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new At({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),m=new Je(new mn,_),h=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,h=!0):(_.color.copy(Nf),h=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;bc(s,v*w,y>2?w:0,w,w),f.setRenderTarget(s),h&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;bc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,uh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ff[(s-r-1)%Ff.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Je(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let h=[],x=0;for(let I=0;I<Ki;++I){let L=I/_,b=Math.exp(-L*L/2);h.push(b),I===0?x+=b:I<m&&(x+=2*b)}for(let I=0;I<h.length;I++)h[I]=h[I]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[s],w=3*v*(s>y-ks?s-y+ks:0),A=4*(this._cubeSize-v);bc(t,w,A,3*v,2*v),c.setRenderTarget(t),c.render(f,uh)}};function $1(i){let e=[],t=[],n=[],s=i,r=i-ks+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ks?c=Uf[o-i+ks-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,_=3,m=2,h=1,x=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(h*g*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,L=A>2?0:-1,b=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];x.set(b,_*g*A),y.set(d,m*g*A);let S=[A,A,A,A,A,A];v.set(S,h*g*A)}let w=new bt;w.setAttribute("position",new Yt(x,_)),w.setAttribute("uv",new Yt(y,m)),w.setAttribute("faceIndex",new Yt(v,h)),e.push(w),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Of(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Z1(i,e,t){let n=new Float32Array(Ki),s=new P(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Bf(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function zf(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function J1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ba||c===za,u=c===Xi||c===qi;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Hs(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Hs(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function K1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,g=f.attributes.position,_=0;if(p!==null){let x=p.array;_=p.version;for(let y=0,v=x.length;y<v;y+=3){let w=x[y+0],A=x[y+1],I=x[y+2];d.push(w,A,A,I,I,w)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let w=y+0,A=y+1,I=y+2;d.push(w,A,A,I,I,w)}}else return;let m=new(rh(d)?yr:vr)(d,1);m.version=_;let h=r.get(f);h&&e.remove(h),r.set(f,m)}function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Q1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function f(d,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/o,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let h=0;for(let x=0;x<g;x++)h+=p[x]*_[x];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function eg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tg(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*w*4*f),I=new _r(A,v,w,f);I.type=wn,I.needsUpdate=!0;let L=y*4;for(let S=0;S<f;S++){let R=m[S],F=h[S],k=x[S],W=v*w*4*S;for(let Y=0;Y<R.count;Y++){let X=Y*L;p===!0&&(s.fromBufferAttribute(R,Y),A[W+X+0]=s.x,A[W+X+1]=s.y,A[W+X+2]=s.z,A[W+X+3]=0),g===!0&&(s.fromBufferAttribute(F,Y),A[W+X+4]=s.x,A[W+X+5]=s.y,A[W+X+6]=s.z,A[W+X+7]=0),_===!0&&(s.fromBufferAttribute(k,Y),A[W+X+8]=s.x,A[W+X+9]=s.y,A[W+X+10]=s.z,A[W+X+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new ae(v,w)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ng(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var sd=new $t,kf=new Cr(1,1),rd=new _r,od=new ra,ad=new Sr,Vf=[],Hf=[],Gf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wc(i,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Xf.set(n),i.uniformMatrix2fv(this.addr,!1,Xf),It(t,n)}}function cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),It(t,n)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),It(t,n)}}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kf.compareFunction=ih,r=kf):r=sd,t.setTexture2D(e||r,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||od,s)}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ad,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return og;case 35674:return ag;case 35675:return cg;case 35676:return lg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}function bg(i,e){i.uniform1fv(this.addr,e)}function Tg(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Eg(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function wg(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ag(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cg(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rg(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ig(i,e){i.uniform1iv(this.addr,e)}function Pg(i,e){i.uniform2iv(this.addr,e)}function Lg(i,e){i.uniform3iv(this.addr,e)}function Dg(i,e){i.uniform4iv(this.addr,e)}function Ug(i,e){i.uniform1uiv(this.addr,e)}function Ng(i,e){i.uniform2uiv(this.addr,e)}function Fg(i,e){i.uniform3uiv(this.addr,e)}function Og(i,e){i.uniform4uiv(this.addr,e)}function Bg(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||sd,r[o])}function zg(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||od,r[o])}function kg(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ad,r[o])}function Vg(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rd,r[o])}function Hg(i){switch(i){case 5126:return bg;case 35664:return Tg;case 35665:return Eg;case 35666:return wg;case 35674:return Ag;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ug;case 36294:return Ng;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sg(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hg(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function qf(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qf(t,l===void 0?new _h(a,i,e):new xh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new vh(a),qf(t,f)),t=f}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Gg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wg=37297,Xg=0;function qg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $f=new qe;function Yg(i){st._getMatrix($f,st.workingColorSpace,i);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qg(i.getShaderSource(e),a)}else return r}function $g(i,e){let t=Yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zg(i,e){let t;switch(e){case af:t="Linear";break;case cf:t="Reinhard";break;case lf:t="Cineon";break;case Oa:t="ACESFilmic";break;case uf:t="AgX";break;case ff:t="Neutral";break;case hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new P;function Jg(){st.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function jg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function no(i){return i!==""}function Jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(e_,n_)}var t_=new Map;function n_(i,e){let t=Ze[e];if(t===void 0){let n=t_.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yh(t)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(i){return i.replace(i_,s_)}function s_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function r_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function o_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qi&&(e="ENVMAP_MODE_REFRACTION"),e}function c_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yl:e="ENVMAP_BLENDING_MULTIPLY";break;case rf:e="ENVMAP_BLENDING_MIX";break;case of:e="ENVMAP_BLENDING_ADD";break}return e}function l_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function h_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=r_(t),l=o_(t),u=a_(t),f=c_(t),d=l_(t),p=Kg(t),g=jg(r),_=s.createProgram(),m,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(no).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(no).join(`
`),h.length>0&&(h+=`
`)):(m=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),h=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ai?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,$g("linearToOutputTexel",t.outputColorSpace),Jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=yh(o),o=Jf(o,t),o=Kf(o,t),a=yh(a),a=Jf(a,t),a=Kf(a,t),o=jf(o),a=jf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=x+m+o,v=x+h+a,w=Yf(s,s.VERTEX_SHADER,y),A=Yf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",W=s.getShaderInfoLog(A)||"",Y=F.trim(),X=k.trim(),ne=W.trim(),G=!0,me=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{let Me=Zf(s,w,"vertex"),Te=Zf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+Me+`
`+Te)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||ne==="")&&(me=!1);me&&(R.diagnostics={runnable:G,programLog:Y,vertexShader:{log:X,prefix:m},fragmentShader:{log:ne,prefix:h}})}s.deleteShader(w),s.deleteShader(A),L=new Vs(s,_),b=Qg(s,_)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Wg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var u_=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}};function f_(i,e,t,n,s,r,o){let a=new xr,c=new Mh,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,F,k){let W=F.fog,Y=k.geometry,X=b.isMeshStandardMaterial?F.environment:null,ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),G=ne&&ne.mapping===Jr?ne.image.height:null,me=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=Me!==void 0?Me.length:0,Xe=0;Y.morphAttributes.position!==void 0&&(Xe=1),Y.morphAttributes.normal!==void 0&&(Xe=2),Y.morphAttributes.color!==void 0&&(Xe=3);let tt,at,it,$;if(me){let ot=zn[me];tt=ot.vertexShader,at=ot.fragmentShader}else tt=b.vertexShader,at=b.fragmentShader,c.update(b),it=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);let te=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,Ae=k.isBatchedMesh===!0,Qe=!!b.map,dt=!!b.matcap,C=!!ne,ee=!!b.aoMap,K=!!b.lightMap,J=!!b.bumpMap,Z=!!b.normalMap,de=!!b.displacementMap,ie=!!b.emissiveMap,pe=!!b.metalnessMap,Ge=!!b.roughnessMap,He=b.anisotropy>0,E=b.clearcoat>0,M=b.dispersion>0,O=b.iridescence>0,H=b.sheen>0,Q=b.transmission>0,q=He&&!!b.anisotropyMap,Pe=E&&!!b.clearcoatMap,ue=E&&!!b.clearcoatNormalMap,Ce=E&&!!b.clearcoatRoughnessMap,Re=O&&!!b.iridescenceMap,se=O&&!!b.iridescenceThicknessMap,ye=H&&!!b.sheenColorMap,ke=H&&!!b.sheenRoughnessMap,Le=!!b.specularMap,xe=!!b.specularColorMap,Ye=!!b.specularIntensityMap,D=Q&&!!b.transmissionMap,ce=Q&&!!b.thicknessMap,ge=!!b.gradientMap,Ee=!!b.alphaMap,re=b.alphaTest>0,j=!!b.alphaHash,Ie=!!b.extensions,We=ai;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(We=i.toneMapping);let pt={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:at,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:zi,alphaToCoverage:!!b.alphaToCoverage,map:Qe,matcap:dt,envMap:C,envMapMode:C&&ne.mapping,envMapCubeUVHeight:G,aoMap:ee,lightMap:K,bumpMap:J,normalMap:Z,displacementMap:d&&de,emissiveMap:ie,normalMapObjectSpace:Z&&b.normalMapType===gf,normalMapTangentSpace:Z&&b.normalMapType===nh,metalnessMap:pe,roughnessMap:Ge,anisotropy:He,anisotropyMap:q,clearcoat:E,clearcoatMap:Pe,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:M,iridescence:O,iridescenceMap:Re,iridescenceThicknessMap:se,sheen:H,sheenColorMap:ye,sheenRoughnessMap:ke,specularMap:Le,specularColorMap:xe,specularIntensityMap:Ye,transmission:Q,transmissionMap:D,thicknessMap:ce,gradientMap:ge,opaque:b.transparent===!1&&b.blending===Oi&&b.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:j,combine:b.combine,mapUv:Qe&&_(b.map.channel),aoMapUv:ee&&_(b.aoMap.channel),lightMapUv:K&&_(b.lightMap.channel),bumpMapUv:J&&_(b.bumpMap.channel),normalMapUv:Z&&_(b.normalMap.channel),displacementMapUv:de&&_(b.displacementMap.channel),emissiveMapUv:ie&&_(b.emissiveMap.channel),metalnessMapUv:pe&&_(b.metalnessMap.channel),roughnessMapUv:Ge&&_(b.roughnessMap.channel),anisotropyMapUv:q&&_(b.anisotropyMap.channel),clearcoatMapUv:Pe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(b.sheenRoughnessMap.channel),specularMapUv:Le&&_(b.specularMap.channel),specularColorMapUv:xe&&_(b.specularColorMap.channel),specularIntensityMapUv:Ye&&_(b.specularIntensityMap.channel),transmissionMapUv:D&&_(b.transmissionMap.channel),thicknessMapUv:ce&&_(b.thicknessMap.channel),alphaMapUv:Ee&&_(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Z||He),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(Qe||Ee),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Qe&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===ct,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gn,flipSided:b.side===Ot,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function h(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=g[b.type],R;if(S){let F=zn[S];R=Af.clone(F.uniforms)}else R=b.uniforms;return R}function w(b,S){let R;for(let F=0,k=u.length;F<k;F++){let W=u[F];if(W.cacheKey===S){R=W,++R.usedTimes;break}}return R===void 0&&(R=new h_(i,S,b,r),u.push(R)),R}function A(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function I(b){c.remove(b)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:I,programs:u,dispose:L}}function d_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function p_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function td(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,p,g,_,m){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=m),e++,h}function a(f,d,p,g,_,m){let h=o(f,d,p,g,_,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):t.push(h)}function c(f,d,p,g,_,m){let h=o(f,d,p,g,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function l(f,d){t.length>1&&t.sort(f||p_),n.length>1&&n.sort(d||ed),s.length>1&&s.sort(d||ed)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function m_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x_=0;function v_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y_(i){let e=new g_,t=__(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ut,o=new ut;function a(l){let u=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,x=0,y=0,v=0,w=0,A=0,I=0;l.sort(v_);for(let b=0,S=l.length;b<S;b++){let R=l[b],F=R.color,k=R.intensity,W=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=F.r*k,f+=F.g*k,d+=F.b*k;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],k);I++}else if(R.isDirectionalLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ne=R.shadow,G=t.get(R);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=R.shadow.matrix,x++}n.directional[p]=X,p++}else if(R.isSpotLight){let X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(F).multiplyScalar(k),X.distance=W,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[_]=X;let ne=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,ne.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=ne.matrix,R.castShadow){let G=t.get(R);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Y,v++}_++}else if(R.isRectAreaLight){let X=e.get(R);X.color.copy(F).multiplyScalar(k),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=X,m++}else if(R.isPointLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let ne=R.shadow,G=t.get(R);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,G.shadowCameraNear=ne.camera.near,G.shadowCameraFar=ne.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=X,g++}else if(R.isHemisphereLight){let X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(k),X.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[h]=X,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==h||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=h,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=I,n.version=x_++)}function c(l,u){let f=0,d=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let h=0,x=l.length;h<x;h++){let y=l[h];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function nd(i){let e=new y_(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function M_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nd(i),e.set(s,[a])):r>=o.length?(a=new nd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function T_(i,e,t){let n=new Ps,s=new ae,r=new ae,o=new Mt,a=new _a({depthPacking:mf}),c=new xa,l={},u=t.maxTextureSize,f={[bn]:Ot,[Ot]:bn,[gn]:gn},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:S_,fragmentShader:b_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let h=this.type;this.render=function(A,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(oi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=h!==On&&this.type===On,W=h===On&&this.type!==On;for(let Y=0,X=A.length;Y<X;Y++){let ne=A[Y],G=ne.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let me=G.getFrameExtents();if(s.multiply(me),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,G.mapSize.y=r.y)),G.map===null||k===!0||W===!0){let Te=this.type!==On?{minFilter:Qt,magFilter:Qt}:{};G.map!==null&&G.map.dispose(),G.map=new Un(s.x,s.y,Te),G.map.texture.name=ne.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let Me=G.getViewportCount();for(let Te=0;Te<Me;Te++){let Xe=G.getViewport(Te);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),F.viewport(o),G.updateMatrices(ne,Te),n=G.getFrustum(),v(I,L,G.camera,ne,this.type)}G.isPointLightShadow!==!0&&this.type===On&&x(G,L),G.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,R)};function x(A,I){let L=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Un(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,L,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,L,p,_,null)}function y(A,I,L,b){let S=null,R=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=L.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=S.uuid,k=I.uuid,W=l[F];W===void 0&&(W={},l[F]=W);let Y=W[k];Y===void 0&&(Y=S.clone(),W[k]=Y,I.addEventListener("dispose",w)),S=Y}if(S.visible=I.visible,S.wireframe=I.wireframe,b===On?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=L}return S}function v(A,I,L,b,S){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===On)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let k=e.update(A),W=A.material;if(Array.isArray(W)){let Y=k.groups;for(let X=0,ne=Y.length;X<ne;X++){let G=Y[X],me=W[G.materialIndex];if(me&&me.visible){let Me=y(A,me,b,S);A.onBeforeShadow(i,A,I,L,k,Me,G),i.renderBufferDirect(L,null,k,Me,A,G),A.onAfterShadow(i,A,I,L,k,Me,G)}}}else if(W.visible){let Y=y(A,W,b,S);A.onBeforeShadow(i,A,I,L,k,Y,null),i.renderBufferDirect(L,null,k,Y,A,null),A.onAfterShadow(i,A,I,L,k,Y,null)}}let F=A.children;for(let k=0,W=F.length;k<W;k++)v(F[k],I,L,b,S)}function w(A){A.target.removeEventListener("dispose",w);for(let L in l){let b=l[L],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var E_={[Ia]:Pa,[La]:Na,[Da]:Fa,[Bi]:Ua,[Pa]:Ia,[Na]:La,[Fa]:Da,[Ua]:Bi};function w_(i,e){function t(){let D=!1,ce=new Mt,ge=null,Ee=new Mt(0,0,0,0);return{setMask:function(re){ge!==re&&!D&&(i.colorMask(re,re,re,re),ge=re)},setLocked:function(re){D=re},setClear:function(re,j,Ie,We,pt){pt===!0&&(re*=We,j*=We,Ie*=We),ce.set(re,j,Ie,We),Ee.equals(ce)===!1&&(i.clearColor(re,j,Ie,We),Ee.copy(ce))},reset:function(){D=!1,ge=null,Ee.set(-1,0,0,0)}}}function n(){let D=!1,ce=!1,ge=null,Ee=null,re=null;return{setReversed:function(j){if(ce!==j){let Ie=e.get("EXT_clip_control");j?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ce=j;let We=re;re=null,this.setClear(We)}},getReversed:function(){return ce},setTest:function(j){j?te(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(j){ge!==j&&!D&&(i.depthMask(j),ge=j)},setFunc:function(j){if(ce&&(j=E_[j]),Ee!==j){switch(j){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=j}},setLocked:function(j){D=j},setClear:function(j){re!==j&&(ce&&(j=1-j),i.clearDepth(j),re=j)},reset:function(){D=!1,ge=null,Ee=null,re=null,ce=!1}}}function s(){let D=!1,ce=null,ge=null,Ee=null,re=null,j=null,Ie=null,We=null,pt=null;return{setTest:function(ot){D||(ot?te(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ot){ce!==ot&&!D&&(i.stencilMask(ot),ce=ot)},setFunc:function(ot,Yn,Rn){(ge!==ot||Ee!==Yn||re!==Rn)&&(i.stencilFunc(ot,Yn,Rn),ge=ot,Ee=Yn,re=Rn)},setOp:function(ot,Yn,Rn){(j!==ot||Ie!==Yn||We!==Rn)&&(i.stencilOp(ot,Yn,Rn),j=ot,Ie=Yn,We=Rn)},setLocked:function(ot){D=ot},setClear:function(ot){pt!==ot&&(i.clearStencil(ot),pt=ot)},reset:function(){D=!1,ce=null,ge=null,Ee=null,re=null,j=null,Ie=null,We=null,pt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,x=null,y=null,v=null,w=null,A=null,I=new De(0,0,0),L=0,b=!1,S=null,R=null,F=null,k=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=ne>=2);let me=null,Me={},Te=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),tt=new Mt().fromArray(Te),at=new Mt().fromArray(Xe);function it(D,ce,ge,Ee){let re=new Uint8Array(4),j=i.createTexture();i.bindTexture(D,j),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<ge;Ie++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ce+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return j}let $={};$[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(Bi),J(!1),Z(Hl),te(i.CULL_FACE),ee(oi);function te(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function be(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ue(D,ce){return f[D]!==ce?(i.bindFramebuffer(D,ce),f[D]=ce,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ce),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ae(D,ce){let ge=p,Ee=!1;if(D){ge=d.get(ce),ge===void 0&&(ge=[],d.set(ce,ge));let re=D.textures;if(ge.length!==re.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ie=re.length;j<Ie;j++)ge[j]=i.COLOR_ATTACHMENT0+j;ge.length=re.length,Ee=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ge)}function Qe(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let dt={[Si]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};dt[Gu]=i.MIN,dt[Wu]=i.MAX;let C={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(D,ce,ge,Ee,re,j,Ie,We,pt,ot){if(D===oi){_===!0&&(be(i.BLEND),_=!1);return}if(_===!1&&(te(i.BLEND),_=!0),D!==ku){if(D!==m||ot!==b){if((h!==Si||v!==Si)&&(i.blendEquation(i.FUNC_ADD),h=Si,v=Si),ot)switch(D){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,y=null,w=null,A=null,I.set(0,0,0),L=0,m=D,b=ot}return}re=re||ce,j=j||ge,Ie=Ie||Ee,(ce!==h||re!==v)&&(i.blendEquationSeparate(dt[ce],dt[re]),h=ce,v=re),(ge!==x||Ee!==y||j!==w||Ie!==A)&&(i.blendFuncSeparate(C[ge],C[Ee],C[j],C[Ie]),x=ge,y=Ee,w=j,A=Ie),(We.equals(I)===!1||pt!==L)&&(i.blendColor(We.r,We.g,We.b,pt),I.copy(We),L=pt),m=D,b=!1}function K(D,ce){D.side===gn?be(i.CULL_FACE):te(i.CULL_FACE);let ge=D.side===Ot;ce&&(ge=!ge),J(ge),D.blending===Oi&&D.transparent===!1?ee(oi):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ee=D.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function Z(D){D!==Bu?(te(i.CULL_FACE),D!==R&&(D===Hl?i.cullFace(i.BACK):D===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),R=D}function de(D){D!==F&&(X&&i.lineWidth(D),F=D)}function ie(D,ce,ge){D?(te(i.POLYGON_OFFSET_FILL),(k!==ce||W!==ge)&&(i.polygonOffset(ce,ge),k=ce,W=ge)):be(i.POLYGON_OFFSET_FILL)}function pe(D){D?te(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Ge(D){D===void 0&&(D=i.TEXTURE0+Y-1),me!==D&&(i.activeTexture(D),me=D)}function He(D,ce,ge){ge===void 0&&(me===null?ge=i.TEXTURE0+Y-1:ge=me);let Ee=Me[ge];Ee===void 0&&(Ee={type:void 0,texture:void 0},Me[ge]=Ee),(Ee.type!==D||Ee.texture!==ce)&&(me!==ge&&(i.activeTexture(ge),me=ge),i.bindTexture(D,ce||$[D]),Ee.type=D,Ee.texture=ce)}function E(){let D=Me[me];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(D){tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function ke(D){at.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function Le(D,ce){let ge=l.get(ce);ge===void 0&&(ge=new WeakMap,l.set(ce,ge));let Ee=ge.get(D);Ee===void 0&&(Ee=i.getUniformBlockIndex(ce,D.name),ge.set(D,Ee))}function xe(D,ce){let Ee=l.get(ce).get(D);c.get(ce)!==Ee&&(i.uniformBlockBinding(ce,Ee,D.__bindingPointIndex),c.set(ce,Ee))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},me=null,Me={},f={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,x=null,y=null,v=null,w=null,A=null,I=new De(0,0,0),L=0,b=!1,S=null,R=null,F=null,k=null,W=null,tt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:be,bindFramebuffer:Ue,drawBuffers:Ae,useProgram:Qe,setBlending:ee,setMaterial:K,setFlipSided:J,setCullFace:Z,setLineWidth:de,setPolygonOffset:ie,setScissorTest:pe,activeTexture:Ge,bindTexture:He,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Re,texImage3D:se,updateUBOMapping:Le,uniformBlockBinding:xe,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:H,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Pe,scissor:ye,viewport:ke,reset:Ye}}function A_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):gr("canvas")}function _(E,M,O){let H=1,Q=He(E);if((Q.width>O||Q.height>O)&&(H=O/Math.max(Q.width,Q.height)),H<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(H*Q.width),Pe=Math.floor(H*Q.height);f===void 0&&(f=g(q,Pe));let ue=M?g(q,Pe):f;return ue.width=q,ue.height=Pe,ue.getContext("2d").drawImage(E,0,0,q,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Pe+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function h(E){i.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,M,O,H,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=M;if(M===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),M===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let Pe=Q?pr:st.getTransfer(H);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Pe===ct?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(E,M){let O;return E?M===null||M===Ai||M===Os?O=i.DEPTH24_STENCIL8:M===wn?O=i.DEPTH32F_STENCIL8:M===Ns&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===Os?O=i.DEPTH_COMPONENT24:M===wn?O=i.DEPTH_COMPONENT32F:M===Ns&&(O=i.DEPTH_COMPONENT16),O}function w(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Qt&&E.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){let M=E.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&u.delete(M)}function I(E){let M=E.target;M.removeEventListener("dispose",I),S(M)}function L(E){let M=n.get(E);if(M.__webglInit===void 0)return;let O=E.source,H=d.get(O);if(H){let Q=H[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(E),Object.keys(H).length===0&&d.delete(O)}n.remove(E)}function b(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let O=E.source,H=d.get(O);delete H[M.__cacheKey],o.memory.textures--}function S(E){let M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(M.__webglFramebuffer[H]))for(let Q=0;Q<M.__webglFramebuffer[H].length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[H][Q]);else i.deleteFramebuffer(M.__webglFramebuffer[H]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[H])}else{if(Array.isArray(M.__webglFramebuffer))for(let H=0;H<M.__webglFramebuffer.length;H++)i.deleteFramebuffer(M.__webglFramebuffer[H]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let H=0;H<M.__webglColorRenderbuffer.length;H++)M.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[H]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=E.textures;for(let H=0,Q=O.length;H<Q;H++){let q=n.get(O[H]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[H])}n.remove(E)}let R=0;function F(){R=0}function k(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function W(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Y(E,M){let O=n.get(E);if(E.isVideoTexture&&pe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let H=E.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,E,M);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function X(E,M){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){$(O,E,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function ne(E,M){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){$(O,E,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function G(E,M){let O=n.get(E);if(E.version>0&&O.__version!==E.version){te(O,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let me={[Ts]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},Me={[Qt]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Te={[_f]:i.NEVER,[bf]:i.ALWAYS,[xf]:i.LESS,[ih]:i.LEQUAL,[vf]:i.EQUAL,[Sf]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function Xe(E,M){if(M.type===wn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===on||M.magFilter===ka||M.magFilter===Kr||M.magFilter===Bn||M.minFilter===on||M.minFilter===ka||M.minFilter===Kr||M.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,me[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,me[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,me[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Me[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==Kr&&M.minFilter!==Bn||M.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function tt(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));let H=M.source,Q=d.get(H);Q===void 0&&(Q={},d.set(H,Q));let q=W(M);if(q!==E.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[q].usedTimes++;let Pe=Q[E.__cacheKey];Pe!==void 0&&(Q[E.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(M)),E.__cacheKey=q,E.__webglTexture=Q[q].texture}return O}function at(E,M,O){return Math.floor(Math.floor(E/O)/M)}function it(E,M,O,H){let q=E.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,H,M.data);else{q.sort((se,ye)=>se.start-ye.start);let Pe=0;for(let se=1;se<q.length;se++){let ye=q[Pe],ke=q[se],Le=ye.start+ye.count,xe=at(ke.start,M.width,4),Ye=at(ye.start,M.width,4);ke.start<=Le+1&&xe===Ye&&at(ke.start+ke.count-1,M.width,4)===xe?ye.count=Math.max(ye.count,ke.start+ke.count-ye.start):(++Pe,q[Pe]=ke)}q.length=Pe+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let se=0,ye=q.length;se<ye;se++){let ke=q[se],Le=Math.floor(ke.start/4),xe=Math.ceil(ke.count/4),Ye=Le%M.width,D=Math.floor(Le/M.width),ce=xe,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Ye,D,ce,ge,O,H,M.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function $(E,M,O){let H=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(H=i.TEXTURE_3D);let Q=tt(E,M),q=M.source;t.bindTexture(H,E.__webglTexture,i.TEXTURE0+O);let Pe=n.get(q);if(q.version!==Pe.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let ue=st.getPrimaries(st.workingColorSpace),Ce=M.colorSpace===ci?null:st.getPrimaries(M.colorSpace),Re=M.colorSpace===ci||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let se=_(M.image,!1,s.maxTextureSize);se=Ge(M,se);let ye=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),Le=y(M.internalFormat,ye,ke,M.colorSpace,M.isVideoTexture);Xe(H,M);let xe,Ye=M.mipmaps,D=M.isVideoTexture!==!0,ce=Pe.__version===void 0||Q===!0,ge=q.dataReady,Ee=w(M,se);if(M.isDepthTexture)Le=v(M.format===Bs,M.type),ce&&(D?t.texStorage2D(i.TEXTURE_2D,1,Le,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Le,se.width,se.height,0,ye,ke,null));else if(M.isDataTexture)if(Ye.length>0){D&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,Le,Ye[0].width,Ye[0].height);for(let re=0,j=Ye.length;re<j;re++)xe=Ye[re],D?ge&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,xe.width,xe.height,ye,ke,xe.data):t.texImage2D(i.TEXTURE_2D,re,Le,xe.width,xe.height,0,ye,ke,xe.data);M.generateMipmaps=!1}else D?(ce&&t.texStorage2D(i.TEXTURE_2D,Ee,Le,se.width,se.height),ge&&it(M,se,ye,ke)):t.texImage2D(i.TEXTURE_2D,0,Le,se.width,se.height,0,ye,ke,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Le,Ye[0].width,Ye[0].height,se.depth);for(let re=0,j=Ye.length;re<j;re++)if(xe=Ye[re],M.format!==_n)if(ye!==null)if(D){if(ge)if(M.layerUpdates.size>0){let Ie=hh(xe.width,xe.height,M.format,M.type);for(let We of M.layerUpdates){let pt=xe.data.subarray(We*Ie/xe.data.BYTES_PER_ELEMENT,(We+1)*Ie/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,We,xe.width,xe.height,1,ye,pt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,se.depth,ye,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Le,xe.width,xe.height,se.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,se.depth,ye,ke,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Le,xe.width,xe.height,se.depth,0,ye,ke,xe.data)}else{D&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,Le,Ye[0].width,Ye[0].height);for(let re=0,j=Ye.length;re<j;re++)xe=Ye[re],M.format!==_n?ye!==null?D?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,xe.width,xe.height,ye,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ge&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,xe.width,xe.height,ye,ke,xe.data):t.texImage2D(i.TEXTURE_2D,re,Le,xe.width,xe.height,0,ye,ke,xe.data)}else if(M.isDataArrayTexture)if(D){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Le,se.width,se.height,se.depth),ge)if(M.layerUpdates.size>0){let re=hh(se.width,se.height,M.format,M.type);for(let j of M.layerUpdates){let Ie=se.data.subarray(j*re/se.data.BYTES_PER_ELEMENT,(j+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,se.width,se.height,1,ye,ke,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,se.width,se.height,se.depth,0,ye,ke,se.data);else if(M.isData3DTexture)D?(ce&&t.texStorage3D(i.TEXTURE_3D,Ee,Le,se.width,se.height,se.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)):t.texImage3D(i.TEXTURE_3D,0,Le,se.width,se.height,se.depth,0,ye,ke,se.data);else if(M.isFramebufferTexture){if(ce)if(D)t.texStorage2D(i.TEXTURE_2D,Ee,Le,se.width,se.height);else{let re=se.width,j=se.height;for(let Ie=0;Ie<Ee;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Le,re,j,0,ye,ke,null),re>>=1,j>>=1}}else if(Ye.length>0){if(D&&ce){let re=He(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Le,re.width,re.height)}for(let re=0,j=Ye.length;re<j;re++)xe=Ye[re],D?ge&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ye,ke,xe):t.texImage2D(i.TEXTURE_2D,re,Le,ye,ke,xe);M.generateMipmaps=!1}else if(D){if(ce){let re=He(se);t.texStorage2D(i.TEXTURE_2D,Ee,Le,re.width,re.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,ke,se)}else t.texImage2D(i.TEXTURE_2D,0,Le,ye,ke,se);m(M)&&h(H),Pe.__version=q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function te(E,M,O){if(M.image.length!==6)return;let H=tt(E,M),Q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let q=n.get(Q);if(Q.version!==q.__version||H===!0){t.activeTexture(i.TEXTURE0+O);let Pe=st.getPrimaries(st.workingColorSpace),ue=M.colorSpace===ci?null:st.getPrimaries(M.colorSpace),Ce=M.colorSpace===ci||Pe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let j=0;j<6;j++)!Re&&!se?ye[j]=_(M.image[j],!0,s.maxCubemapSize):ye[j]=se?M.image[j].image:M.image[j],ye[j]=Ge(M,ye[j]);let ke=ye[0],Le=r.convert(M.format,M.colorSpace),xe=r.convert(M.type),Ye=y(M.internalFormat,Le,xe,M.colorSpace),D=M.isVideoTexture!==!0,ce=q.__version===void 0||H===!0,ge=Q.dataReady,Ee=w(M,ke);Xe(i.TEXTURE_CUBE_MAP,M);let re;if(Re){D&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ye,ke.width,ke.height);for(let j=0;j<6;j++){re=ye[j].mipmaps;for(let Ie=0;Ie<re.length;Ie++){let We=re[Ie];M.format!==_n?Le!==null?D?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,0,0,We.width,We.height,Le,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,0,0,We.width,We.height,Le,xe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,Ye,We.width,We.height,0,Le,xe,We.data)}}}else{if(re=M.mipmaps,D&&ce){re.length>0&&Ee++;let j=He(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ye,j.width,j.height)}for(let j=0;j<6;j++)if(se){D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ye[j].width,ye[j].height,Le,xe,ye[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,ye[j].width,ye[j].height,0,Le,xe,ye[j].data);for(let Ie=0;Ie<re.length;Ie++){let pt=re[Ie].image[j].image;D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,0,0,pt.width,pt.height,Le,xe,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,Ye,pt.width,pt.height,0,Le,xe,pt.data)}}else{D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Le,xe,ye[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,Le,xe,ye[j]);for(let Ie=0;Ie<re.length;Ie++){let We=re[Ie];D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,0,0,Le,xe,We.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,Ye,Le,xe,We.image[j])}}}m(M)&&h(i.TEXTURE_CUBE_MAP),q.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function be(E,M,O,H,Q,q){let Pe=r.convert(O.format,O.colorSpace),ue=r.convert(O.type),Ce=y(O.internalFormat,Pe,ue,O.colorSpace),Re=n.get(M),se=n.get(O);if(se.__renderTarget=M,!Re.__hasExternalTextures){let ye=Math.max(1,M.width>>q),ke=Math.max(1,M.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,Ce,ye,ke,M.depth,0,Pe,ue,null):t.texImage2D(Q,q,Ce,ye,ke,0,Pe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ie(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Q,se.__webglTexture,0,de(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Q,se.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(E,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let H=M.depthTexture,Q=H&&H.isDepthTexture?H.type:null,q=v(M.stencilBuffer,Q),Pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=de(M);ie(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,q,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,E)}else{let H=M.textures;for(let Q=0;Q<H.length;Q++){let q=H[Q],Pe=r.convert(q.format,q.colorSpace),ue=r.convert(q.type),Ce=y(q.internalFormat,Pe,ue,q.colorSpace),Re=de(M);O&&ie(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ce,M.width,M.height):ie(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ce,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(M.depthTexture);H.__renderTarget=M,(!H.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);let Q=H.__webglTexture,q=de(M);if(M.depthTexture.format===Es)ie(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(M.depthTexture.format===Bs)ie(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Qe(E){let M=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let H=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),H){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,H.removeEventListener("dispose",Q)};H.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=H}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let H=E.texture.mipmaps;H&&H.length>0?Ae(M.__webglFramebuffer[0],E):Ae(M.__webglFramebuffer,E)}else if(O){M.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[H]),M.__webglDepthbuffer[H]===void 0)M.__webglDepthbuffer[H]=i.createRenderbuffer(),Ue(M.__webglDepthbuffer[H],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{let H=E.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ue(M.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(E,M,O){let H=n.get(E);M!==void 0&&be(H.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Qe(E)}function C(E){let M=E.texture,O=n.get(E),H=n.get(M);E.addEventListener("dispose",I);let Q=E.textures,q=E.isWebGLCubeRenderTarget===!0,Pe=Q.length>1;if(Pe||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=M.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<M.mipmaps.length;Ce++)O.__webglFramebuffer[ue][Ce]=i.createFramebuffer()}else O.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)O.__webglFramebuffer[ue]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ue=0,Ce=Q.length;ue<Ce;ue++){let Re=n.get(Q[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&ie(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){let Ce=Q[ue];O.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);let Re=r.convert(Ce.format,Ce.colorSpace),se=r.convert(Ce.type),ye=y(Ce.internalFormat,Re,se,Ce.colorSpace,E.isXRRenderTarget===!0),ke=de(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ce=0;Ce<M.mipmaps.length;Ce++)be(O.__webglFramebuffer[ue][Ce],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else be(O.__webglFramebuffer[ue],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(M)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ue=0,Ce=Q.length;ue<Ce;ue++){let Re=Q[ue],se=n.get(Re),ye=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ye=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,se.__webglTexture),Xe(ye,Re),be(O.__webglFramebuffer,E,Re,i.COLOR_ATTACHMENT0+ue,ye,0),m(Re)&&h(ye)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,H.__webglTexture),Xe(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let Ce=0;Ce<M.mipmaps.length;Ce++)be(O.__webglFramebuffer[Ce],E,M,i.COLOR_ATTACHMENT0,ue,Ce);else be(O.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ue,0);m(M)&&h(ue),t.unbindTexture()}E.depthBuffer&&Qe(E)}function ee(E){let M=E.textures;for(let O=0,H=M.length;O<H;O++){let Q=M[O];if(m(Q)){let q=x(E),Pe=n.get(Q).__webglTexture;t.bindTexture(q,Pe),h(q),t.unbindTexture()}}}let K=[],J=[];function Z(E){if(E.samples>0){if(ie(E)===!1){let M=E.textures,O=E.width,H=E.height,Q=i.COLOR_BUFFER_BIT,q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(E),ue=M.length>1;if(ue)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ce=E.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let se=n.get(M[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,O,H,0,0,O,H,Q,i.NEAREST),c===!0&&(K.length=0,J.length=0,K.push(i.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.resolveDepthBuffer===!1&&(K.push(q),J.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let se=n.get(M[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(E){return Math.min(s.maxSamples,E.samples)}function ie(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(E){let M=o.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function Ge(E,M){let O=E.colorSpace,H=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==zi&&O!==ci&&(st.getTransfer(O)===ct?(H!==_n||Q!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function He(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=dt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ie}function C_(i,e){function t(n,s=ci){let r,o=st.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===eh)return i.RGB;if(n===_n)return i.RGBA;if(n===Es)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===th)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===eo||n===to)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Za||n===Ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Qa||n===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Qa)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===_c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===yc||n===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:R_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new bh,h={},x=t.getContextAttributes(),y=null,v=null,w=[],A=[],I=new ae,L=null,b=new kt;b.viewport=new Mt;let S=new kt;S.viewport=new Mt;let R=[b,S],F=new Ca,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=w[$];return te===void 0&&(te=new Cs,w[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=w[$];return te===void 0&&(te=new Cs,w[$]=te),te.getGripSpace()},this.getHand=function($){let te=w[$];return te===void 0&&(te=new Cs,w[$]=te),te.getHandSpace()};function Y($){let te=A.indexOf($.inputSource);if(te===-1)return;let be=w[te];be!==void 0&&(be.update($.inputSource,$.frame,l||o),be.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let $=0;$<w.length;$++){let te=A[$];te!==null&&(A[$]=null,w[$].disconnect(te))}k=null,W=null,m.reset();for(let $ in h)delete h[$];e.setRenderTarget(y),p=null,d=null,f=null,s=null,v=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ue=null,Ae=null;x.depth&&(Ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=x.stencil?Bs:Es,Ue=x.stencil?Os:Ai);let Qe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Un(d.textureWidth,d.textureHeight,{format:_n,type:En,depthTexture:new Cr(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Un(p.framebufferWidth,p.framebufferHeight,{format:_n,type:En,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne($){for(let te=0;te<$.removed.length;te++){let be=$.removed[te],Ue=A.indexOf(be);Ue>=0&&(A[Ue]=null,w[Ue].disconnect(be))}for(let te=0;te<$.added.length;te++){let be=$.added[te],Ue=A.indexOf(be);if(Ue===-1){for(let Qe=0;Qe<w.length;Qe++)if(Qe>=A.length){A.push(be),Ue=Qe;break}else if(A[Qe]===null){A[Qe]=be,Ue=Qe;break}if(Ue===-1)break}let Ae=w[Ue];Ae&&Ae.connect(be)}}let G=new P,me=new P;function Me($,te,be){G.setFromMatrixPosition(te.matrixWorld),me.setFromMatrixPosition(be.matrixWorld);let Ue=G.distanceTo(me),Ae=te.projectionMatrix.elements,Qe=be.projectionMatrix.elements,dt=Ae[14]/(Ae[10]-1),C=Ae[14]/(Ae[10]+1),ee=(Ae[9]+1)/Ae[5],K=(Ae[9]-1)/Ae[5],J=(Ae[8]-1)/Ae[0],Z=(Qe[8]+1)/Qe[0],de=dt*J,ie=dt*Z,pe=Ue/(-J+Z),Ge=pe*-J;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ge),$.translateZ(pe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ae[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let He=dt+pe,E=C+pe,M=de-Ge,O=ie+(Ue-Ge),H=ee*C/E*He,Q=K*C/E*He;$.projectionMatrix.makePerspective(M,O,H,Q,He,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Te($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let te=$.near,be=$.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(be=m.depthFar)),F.near=S.near=b.near=te,F.far=S.far=b.far=be,(k!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,W=F.far),F.layers.mask=$.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let Ue=$.parent,Ae=F.cameras;Te(F,Ue);for(let Qe=0;Qe<Ae.length;Qe++)Te(Ae[Qe],Ue);Ae.length===2?Me(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),Xe($,F,Ue)};function Xe($,te,be){be===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=na*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function($){return h[$]};let tt=null;function at($,te){if(u=te.getViewerPose(l||o),g=te,u!==null){let be=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ue=!1;be.length!==F.cameras.length&&(F.cameras.length=0,Ue=!0);for(let C=0;C<be.length;C++){let ee=be[C],K=null;if(p!==null)K=p.getViewport(ee);else{let Z=f.getViewSubImage(d,ee);K=Z.viewport,C===0&&(e.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(v))}let J=R[C];J===void 0&&(J=new kt,J.layers.enable(C),J.viewport=new Mt,R[C]=J),J.matrix.fromArray(ee.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ee.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(K.x,K.y,K.width,K.height),C===0&&(F.matrix.copy(J.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ue===!0&&F.cameras.push(J)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let C=f.getDepthInformation(be[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let C=0;C<be.length;C++){let ee=be[C].camera;if(ee){let K=h[ee];K||(K=new Rr,h[ee]=K);let J=f.getCameraImage(ee);K.sourceTexture=J}}}}for(let be=0;be<w.length;be++){let Ue=A[be],Ae=w[be];Ue!==null&&Ae!==void 0&&Ae.update(Ue,te,l||o)}tt&&tt($,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let it=new id;it.setAnimationLoop(at),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},Zi=new Tn,P_=new ut;function L_(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,oh(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,x,y,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,v)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,x,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Ot&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Ot&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let x=e.get(h),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,Zi.copy(v),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(Zi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,x,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ot&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){let x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let v=y.program;n.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(g(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(x,w);let A=e.render.frame;r[x.id]!==A&&(d(x),r[x.id]=A)}function u(x){let y=f();x.__bindingPointIndex=y;let v=i.createBuffer(),w=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=s[x.id],v=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,I=v.length;A<I;A++){let L=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,S=L.length;b<S;b++){let R=L[b];if(p(R,A,b,w)===!0){let F=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],W=0;for(let Y=0;Y<k.length;Y++){let X=k[Y],ne=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+W,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,y,v,w){let A=x.value,I=y+"_"+v;if(w[I]===void 0)return typeof A=="number"||typeof A=="boolean"?w[I]=A:w[I]=A.clone(),!0;{let L=w[I];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return w[I]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(x){let y=x.uniforms,v=0,w=16;for(let I=0,L=y.length;I<L;I++){let b=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,R=b.length;S<R;S++){let F=b[S],k=Array.isArray(F.value)?F.value:[F.value];for(let W=0,Y=k.length;W<Y;W++){let X=k[W],ne=_(X),G=v%w,me=G%ne.boundary,Me=G+me;v+=me,Me!==0&&w-Me<ne.storage&&(v+=w-Me),F.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ne.storage}}}let A=v%w;return A>0&&(v+=w-A),x.__size=v,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Ec=class{constructor(e={}){let{canvas:t=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,h=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=Nt;let A=0,I=0,L=null,b=-1,S=null,R=new Mt,F=new Mt,k=null,W=new De(0),Y=0,X=t.width,ne=t.height,G=1,me=null,Me=null,Te=new Mt(0,0,X,ne),Xe=new Mt(0,0,X,ne),tt=!1,at=new Ps,it=!1,$=!1,te=new ut,be=new P,Ue=new Mt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function dt(){return L===null?G:1}let C=n;function ee(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),C===null){let U="webgl2";if(C=ee(U,T),C===null)throw ee(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let K,J,Z,de,ie,pe,Ge,He,E,M,O,H,Q,q,Pe,ue,Ce,Re,se,ye,ke,Le,xe,Ye;function D(){K=new K1(C),K.init(),Le=new C_(C,K),J=new W1(C,K,e,Le),Z=new w_(C,K),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),de=new eg(C),ie=new d_,pe=new A_(C,K,Z,ie,J,Le,de),Ge=new q1(v),He=new J1(v),E=new o0(C),xe=new H1(C,E),M=new j1(C,E,de,xe),O=new ng(C,M,E,de),se=new tg(C,J,pe),ue=new X1(ie),H=new f_(v,Ge,He,K,J,xe,ue),Q=new L_(v,ie),q=new m_,Pe=new M_(K),Re=new V1(v,Ge,He,Z,O,p,c),Ce=new T_(v,O,J),Ye=new D_(C,de,J,Z),ye=new G1(C,K,de),ke=new Q1(C,K,de),de.programs=H.programs,v.capabilities=J,v.extensions=K,v.properties=ie,v.renderLists=q,v.shadowMap=Ce,v.state=Z,v.info=de}D();let ce=new Th(v,C);this.xr=ce,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=K.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=K.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(X,ne,!1))},this.getSize=function(T){return T.set(X,ne)},this.setSize=function(T,U,z=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,ne=U,t.width=Math.floor(T*G),t.height=Math.floor(U*G),z===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(X*G,ne*G).floor()},this.setDrawingBufferSize=function(T,U,z){X=T,ne=U,G=z,t.width=Math.floor(T*z),t.height=Math.floor(U*z),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(Te)},this.setViewport=function(T,U,z,V){T.isVector4?Te.set(T.x,T.y,T.z,T.w):Te.set(T,U,z,V),Z.viewport(R.copy(Te).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,U,z,V){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,U,z,V),Z.scissor(F.copy(Xe).multiplyScalar(G).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(T){Z.setScissorTest(tt=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,z=!0){let V=0;if(T){let N=!1;if(L!==null){let oe=L.texture.format;N=oe===Ya||oe===qa||oe===Xa}if(N){let oe=L.texture.type,ve=oe===En||oe===Ai||oe===Ns||oe===Os||oe===Ha||oe===Ga,we=Re.getClearColor(),Se=Re.getClearAlpha(),ze=we.r,Ve=we.g,Oe=we.b;ve?(g[0]=ze,g[1]=Ve,g[2]=Oe,g[3]=Se,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=ze,_[1]=Ve,_[2]=Oe,_[3]=Se,C.clearBufferiv(C.COLOR,0,_))}else V|=C.COLOR_BUFFER_BIT}U&&(V|=C.DEPTH_BUFFER_BIT),z&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Re.dispose(),q.dispose(),Pe.dispose(),ie.dispose(),Ge.dispose(),He.dispose(),O.dispose(),xe.dispose(),Ye.dispose(),H.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Rn),ce.removeEventListener("sessionend",Qh),Ii.stop()};function ge(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=de.autoReset,U=Ce.enabled,z=Ce.autoUpdate,V=Ce.needsUpdate,N=Ce.type;D(),de.autoReset=T,Ce.enabled=U,Ce.autoUpdate=z,Ce.needsUpdate=V,Ce.type=N}function re(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){let U=T.target;U.removeEventListener("dispose",j),Ie(U)}function Ie(T){We(T),ie.remove(T)}function We(T){let U=ie.get(T).programs;U!==void 0&&(U.forEach(function(z){H.releaseProgram(z)}),T.isShaderMaterial&&H.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,z,V,N,oe){U===null&&(U=Ae);let ve=N.isMesh&&N.matrixWorld.determinant()<0,we=Gd(T,U,z,V,N);Z.setMaterial(V,ve);let Se=z.index,ze=1;if(V.wireframe===!0){if(Se=M.getWireframeAttribute(z),Se===void 0)return;ze=2}let Ve=z.drawRange,Oe=z.attributes.position,et=Ve.start*ze,lt=(Ve.start+Ve.count)*ze;oe!==null&&(et=Math.max(et,oe.start*ze),lt=Math.min(lt,(oe.start+oe.count)*ze)),Se!==null?(et=Math.max(et,0),lt=Math.min(lt,Se.count)):Oe!=null&&(et=Math.max(et,0),lt=Math.min(lt,Oe.count));let St=lt-et;if(St<0||St===1/0)return;xe.setup(N,V,we,z,Se);let mt,ft=ye;if(Se!==null&&(mt=E.get(Se),ft=ke,ft.setIndex(mt)),N.isMesh)V.wireframe===!0?(Z.setLineWidth(V.wireframeLinewidth*dt()),ft.setMode(C.LINES)):ft.setMode(C.TRIANGLES);else if(N.isLine){let Be=V.linewidth;Be===void 0&&(Be=1),Z.setLineWidth(Be*dt()),N.isLineSegments?ft.setMode(C.LINES):N.isLineLoop?ft.setMode(C.LINE_LOOP):ft.setMode(C.LINE_STRIP)}else N.isPoints?ft.setMode(C.POINTS):N.isSprite&&ft.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))ft.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Be=N._multiDrawStarts,xt=N._multiDrawCounts,rt=N._multiDrawCount,tn=Se?E.get(Se).bytesPerElement:1,rs=ie.get(V).currentProgram.getUniforms();for(let nn=0;nn<rt;nn++)rs.setValue(C,"_gl_DrawID",nn),ft.render(Be[nn]/tn,xt[nn])}else if(N.isInstancedMesh)ft.renderInstances(et,St,N.count);else if(z.isInstancedBufferGeometry){let Be=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,xt=Math.min(z.instanceCount,Be);ft.renderInstances(et,St,xt)}else ft.render(et,St)};function pt(T,U,z){T.transparent===!0&&T.side===gn&&T.forceSinglePass===!1?(T.side=Ot,T.needsUpdate=!0,xo(T,U,z),T.side=bn,T.needsUpdate=!0,xo(T,U,z),T.side=gn):xo(T,U,z)}this.compile=function(T,U,z=null){z===null&&(z=T),h=Pe.get(z),h.init(U),y.push(h),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),T!==z&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();let V=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let oe=N.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let we=oe[ve];pt(we,z,N),V.add(we)}else pt(oe,z,N),V.add(oe)}),h=y.pop(),V},this.compileAsync=function(T,U,z=null){let V=this.compile(T,U,z);return new Promise(N=>{function oe(){if(V.forEach(function(ve){ie.get(ve).currentProgram.isReady()&&V.delete(ve)}),V.size===0){N(T);return}setTimeout(oe,10)}K.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ot=null;function Yn(T){ot&&ot(T)}function Rn(){Ii.stop()}function Qh(){Ii.start()}let Ii=new id;Ii.setAnimationLoop(Yn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(T){ot=T,ce.setAnimationLoop(T),T===null?Ii.stop():Ii.start()},ce.addEventListener("sessionstart",Rn),ce.addEventListener("sessionend",Qh),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,U,L),h=Pe.get(T,y.length),h.init(U),y.push(h),te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),at.setFromProjectionMatrix(te,Sn,U.reversedDepth),$=this.localClippingEnabled,it=ue.init(this.clippingPlanes,$),m=q.get(T,x.length),m.init(),x.push(m),ce.enabled===!0&&ce.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&Kc(oe,U,-1/0,v.sortObjects)}Kc(T,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(me,Me),Qe=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Qe&&Re.addToRenderList(m,T),this.info.render.frame++,it===!0&&ue.beginShadows();let z=h.state.shadowsArray;Ce.render(z,T,U),it===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(h.setupLights(),U.isArrayCamera){let oe=U.cameras;if(N.length>0)for(let ve=0,we=oe.length;ve<we;ve++){let Se=oe[ve];tu(V,N,T,Se)}Qe&&Re.render(T);for(let ve=0,we=oe.length;ve<we;ve++){let Se=oe[ve];eu(m,T,Se,Se.viewport)}}else N.length>0&&tu(V,N,T,U),Qe&&Re.render(T),eu(m,T,U);L!==null&&I===0&&(pe.updateMultisampleRenderTarget(L),pe.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(v,T,U),xe.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(h=y[y.length-1],it===!0&&ue.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Kc(T,U,z,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||at.intersectsSprite(T)){V&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);let ve=O.update(T),we=T.material;we.visible&&m.push(T,ve,we,z,Ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||at.intersectsObject(T))){let ve=O.update(T),we=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ue.copy(ve.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(we)){let Se=ve.groups;for(let ze=0,Ve=Se.length;ze<Ve;ze++){let Oe=Se[ze],et=we[Oe.materialIndex];et&&et.visible&&m.push(T,ve,et,z,Ue.z,Oe)}}else we.visible&&m.push(T,ve,we,z,Ue.z,null)}}let oe=T.children;for(let ve=0,we=oe.length;ve<we;ve++)Kc(oe[ve],U,z,V)}function eu(T,U,z,V){let N=T.opaque,oe=T.transmissive,ve=T.transparent;h.setupLightsView(z),it===!0&&ue.setGlobalState(v.clippingPlanes,z),V&&Z.viewport(R.copy(V)),N.length>0&&_o(N,U,z),oe.length>0&&_o(oe,U,z),ve.length>0&&_o(ve,U,z),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function tu(T,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[V.id]===void 0&&(h.state.transmissionRenderTarget[V.id]=new Un(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Fs:En,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let oe=h.state.transmissionRenderTarget[V.id],ve=V.viewport||R;oe.setSize(ve.z*v.transmissionResolutionScale,ve.w*v.transmissionResolutionScale);let we=v.getRenderTarget(),Se=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(oe),v.getClearColor(W),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Qe&&Re.render(z);let Ve=v.toneMapping;v.toneMapping=ai;let Oe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),h.setupLightsView(V),it===!0&&ue.setGlobalState(v.clippingPlanes,V),_o(T,z,V),pe.updateMultisampleRenderTarget(oe),pe.updateRenderTargetMipmap(oe),K.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let lt=0,St=U.length;lt<St;lt++){let mt=U[lt],ft=mt.object,Be=mt.geometry,xt=mt.material,rt=mt.group;if(xt.side===gn&&ft.layers.test(V.layers)){let tn=xt.side;xt.side=Ot,xt.needsUpdate=!0,nu(ft,z,V,Be,xt,rt),xt.side=tn,xt.needsUpdate=!0,et=!0}}et===!0&&(pe.updateMultisampleRenderTarget(oe),pe.updateRenderTargetMipmap(oe))}v.setRenderTarget(we,Se,ze),v.setClearColor(W,Y),Oe!==void 0&&(V.viewport=Oe),v.toneMapping=Ve}function _o(T,U,z){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,oe=T.length;N<oe;N++){let ve=T[N],we=ve.object,Se=ve.geometry,ze=ve.group,Ve=ve.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),we.layers.test(z.layers)&&nu(we,U,z,Se,Ve,ze)}}function nu(T,U,z,V,N,oe){T.onBeforeRender(v,U,z,V,N,oe),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(v,U,z,V,T,oe),N.transparent===!0&&N.side===gn&&N.forceSinglePass===!1?(N.side=Ot,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,T,oe),N.side=bn,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,T,oe),N.side=gn):v.renderBufferDirect(z,U,V,N,T,oe),T.onAfterRender(v,U,z,V,N,oe)}function xo(T,U,z){U.isScene!==!0&&(U=Ae);let V=ie.get(T),N=h.state.lights,oe=h.state.shadowsArray,ve=N.state.version,we=H.getParameters(T,N.state,oe,U,z),Se=H.getProgramCacheKey(we),ze=V.programs;V.environment=T.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(T.isMeshStandardMaterial?He:Ge).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",j),ze=new Map,V.programs=ze);let Ve=ze.get(Se);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===ve)return su(T,we),Ve}else we.uniforms=H.getUniforms(T),T.onBeforeCompile(we,v),Ve=H.acquireProgram(we,Se),ze.set(Se,Ve),V.uniforms=we.uniforms;let Oe=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=ue.uniform),su(T,we),V.needsLights=Xd(T),V.lightsStateVersion=ve,V.needsLights&&(Oe.ambientLightColor.value=N.state.ambient,Oe.lightProbe.value=N.state.probe,Oe.directionalLights.value=N.state.directional,Oe.directionalLightShadows.value=N.state.directionalShadow,Oe.spotLights.value=N.state.spot,Oe.spotLightShadows.value=N.state.spotShadow,Oe.rectAreaLights.value=N.state.rectArea,Oe.ltc_1.value=N.state.rectAreaLTC1,Oe.ltc_2.value=N.state.rectAreaLTC2,Oe.pointLights.value=N.state.point,Oe.pointLightShadows.value=N.state.pointShadow,Oe.hemisphereLights.value=N.state.hemi,Oe.directionalShadowMap.value=N.state.directionalShadowMap,Oe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Oe.spotShadowMap.value=N.state.spotShadowMap,Oe.spotLightMatrix.value=N.state.spotLightMatrix,Oe.spotLightMap.value=N.state.spotLightMap,Oe.pointShadowMap.value=N.state.pointShadowMap,Oe.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function iu(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Vs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function su(T,U){let z=ie.get(T);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Gd(T,U,z,V,N){U.isScene!==!0&&(U=Ae),pe.resetTextureUnits();let oe=U.fog,ve=V.isMeshStandardMaterial?U.environment:null,we=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:zi,Se=(V.isMeshStandardMaterial?He:Ge).get(V.envMap||ve),ze=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ve=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Oe=!!z.morphAttributes.position,et=!!z.morphAttributes.normal,lt=!!z.morphAttributes.color,St=ai;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(St=v.toneMapping);let mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ft=mt!==void 0?mt.length:0,Be=ie.get(V),xt=h.state.lights;if(it===!0&&($===!0||T!==S)){let Xt=T===S&&V.id===b;ue.setState(V,T,Xt)}let rt=!1;V.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==xt.state.version||Be.outputColorSpace!==we||N.isBatchedMesh&&Be.batching===!1||!N.isBatchedMesh&&Be.batching===!0||N.isBatchedMesh&&Be.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Be.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Be.instancing===!1||!N.isInstancedMesh&&Be.instancing===!0||N.isSkinnedMesh&&Be.skinning===!1||!N.isSkinnedMesh&&Be.skinning===!0||N.isInstancedMesh&&Be.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Be.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Be.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Be.instancingMorph===!1&&N.morphTexture!==null||Be.envMap!==Se||V.fog===!0&&Be.fog!==oe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ue.numPlanes||Be.numIntersection!==ue.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Ve||Be.morphTargets!==Oe||Be.morphNormals!==et||Be.morphColors!==lt||Be.toneMapping!==St||Be.morphTargetsCount!==ft)&&(rt=!0):(rt=!0,Be.__version=V.version);let tn=Be.currentProgram;rt===!0&&(tn=xo(V,U,N));let rs=!1,nn=!1,js=!1,vt=tn.getUniforms(),un=Be.uniforms;if(Z.useProgram(tn.program)&&(rs=!0,nn=!0,js=!0),V.id!==b&&(b=V.id,nn=!0),rs||S!==T){Z.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(C,"projectionMatrix",T.projectionMatrix),vt.setValue(C,"viewMatrix",T.matrixWorldInverse);let jt=vt.map.cameraPosition;jt!==void 0&&jt.setValue(C,be.setFromMatrixPosition(T.matrixWorld)),J.logarithmicDepthBuffer&&vt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&vt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,nn=!0,js=!0)}if(N.isSkinnedMesh){vt.setOptional(C,N,"bindMatrix"),vt.setOptional(C,N,"bindMatrixInverse");let Xt=N.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),vt.setValue(C,"boneTexture",Xt.boneTexture,pe))}N.isBatchedMesh&&(vt.setOptional(C,N,"batchingTexture"),vt.setValue(C,"batchingTexture",N._matricesTexture,pe),vt.setOptional(C,N,"batchingIdTexture"),vt.setValue(C,"batchingIdTexture",N._indirectTexture,pe),vt.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&vt.setValue(C,"batchingColorTexture",N._colorsTexture,pe));let fn=z.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&se.update(N,z,tn),(nn||Be.receiveShadow!==N.receiveShadow)&&(Be.receiveShadow=N.receiveShadow,vt.setValue(C,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(un.envMap.value=Se,un.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(un.envMapIntensity.value=U.environmentIntensity),nn&&(vt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&Wd(un,js),oe&&V.fog===!0&&Q.refreshFogUniforms(un,oe),Q.refreshMaterialUniforms(un,V,G,ne,h.state.transmissionRenderTarget[T.id]),Vs.upload(C,iu(Be),un,pe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Vs.upload(C,iu(Be),un,pe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&vt.setValue(C,"center",N.center),vt.setValue(C,"modelViewMatrix",N.modelViewMatrix),vt.setValue(C,"normalMatrix",N.normalMatrix),vt.setValue(C,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Xt=V.uniformsGroups;for(let jt=0,jc=Xt.length;jt<jc;jt++){let Pi=Xt[jt];Ye.update(Pi,tn),Ye.bind(Pi,tn)}}return tn}function Wd(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,U,z){let V=ie.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ie.get(T.texture).__webglTexture=U,ie.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let z=ie.get(T);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};let qd=C.createFramebuffer();this.setRenderTarget=function(T,U=0,z=0){L=T,A=U,I=z;let V=!0,N=null,oe=!1,ve=!1;if(T){let Se=ie.get(T);if(Se.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)pe.setupRenderTarget(T);else if(Se.__hasExternalTextures)pe.rebindTextures(T,ie.get(T.texture).__webglTexture,ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Oe=T.depthTexture;if(Se.__boundDepthTexture!==Oe){if(Oe!==null&&ie.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ve=!0);let Ve=ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?N=Ve[U][z]:N=Ve[U],oe=!0):T.samples>0&&pe.useMultisampledRTT(T)===!1?N=ie.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[z]:N=Ve,R.copy(T.viewport),F.copy(T.scissor),k=T.scissorTest}else R.copy(Te).multiplyScalar(G).floor(),F.copy(Xe).multiplyScalar(G).floor(),k=tt;if(z!==0&&(N=qd),Z.bindFramebuffer(C.FRAMEBUFFER,N)&&V&&Z.drawBuffers(T,N),Z.viewport(R),Z.scissor(F),Z.setScissorTest(k),oe){let Se=ie.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,z)}else if(ve){let Se=U;for(let ze=0;ze<T.textures.length;ze++){let Ve=ie.get(T.textures[ze]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,z,Se)}}else if(T!==null&&z!==0){let Se=ie.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,z)}b=-1},this.readRenderTargetPixels=function(T,U,z,V,N,oe,ve,we=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){Z.bindFramebuffer(C.FRAMEBUFFER,Se);try{let ze=T.textures[we],Ve=ze.format,Oe=ze.type;if(!J.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&z>=0&&z<=T.height-N&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(U,z,V,N,Le.convert(Ve),Le.convert(Oe),oe))}finally{let ze=L!==null?ie.get(L).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,U,z,V,N,oe,ve,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(U>=0&&U<=T.width-V&&z>=0&&z<=T.height-N){Z.bindFramebuffer(C.FRAMEBUFFER,Se);let ze=T.textures[we],Ve=ze.format,Oe=ze.type;if(!J.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(U,z,V,N,Le.convert(Ve),Le.convert(Oe),0);let lt=L!==null?ie.get(L).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,lt);let St=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ef(C,St,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(et),C.deleteSync(St),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,z=0){let V=Math.pow(2,-z),N=Math.floor(T.image.width*V),oe=Math.floor(T.image.height*V),ve=U!==null?U.x:0,we=U!==null?U.y:0;pe.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,ve,we,N,oe),Z.unbindTexture()};let Yd=C.createFramebuffer(),$d=C.createFramebuffer();this.copyTextureToTexture=function(T,U,z=null,V=null,N=0,oe=null){oe===null&&(N!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=N,N=0):oe=0);let ve,we,Se,ze,Ve,Oe,et,lt,St,mt=T.isCompressedTexture?T.mipmaps[oe]:T.image;if(z!==null)ve=z.max.x-z.min.x,we=z.max.y-z.min.y,Se=z.isBox3?z.max.z-z.min.z:1,ze=z.min.x,Ve=z.min.y,Oe=z.isBox3?z.min.z:0;else{let fn=Math.pow(2,-N);ve=Math.floor(mt.width*fn),we=Math.floor(mt.height*fn),T.isDataArrayTexture?Se=mt.depth:T.isData3DTexture?Se=Math.floor(mt.depth*fn):Se=1,ze=0,Ve=0,Oe=0}V!==null?(et=V.x,lt=V.y,St=V.z):(et=0,lt=0,St=0);let ft=Le.convert(U.format),Be=Le.convert(U.type),xt;U.isData3DTexture?(pe.setTexture3D(U,0),xt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(pe.setTexture2DArray(U,0),xt=C.TEXTURE_2D_ARRAY):(pe.setTexture2D(U,0),xt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let rt=C.getParameter(C.UNPACK_ROW_LENGTH),tn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),rs=C.getParameter(C.UNPACK_SKIP_PIXELS),nn=C.getParameter(C.UNPACK_SKIP_ROWS),js=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ze),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Oe);let vt=T.isDataArrayTexture||T.isData3DTexture,un=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let fn=ie.get(T),Xt=ie.get(U),jt=ie.get(fn.__renderTarget),jc=ie.get(Xt.__renderTarget);Z.bindFramebuffer(C.READ_FRAMEBUFFER,jt.__webglFramebuffer),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,jc.__webglFramebuffer);for(let Pi=0;Pi<Se;Pi++)vt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ie.get(T).__webglTexture,N,Oe+Pi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ie.get(U).__webglTexture,oe,St+Pi)),C.blitFramebuffer(ze,Ve,ve,we,et,lt,ve,we,C.DEPTH_BUFFER_BIT,C.NEAREST);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||T.isRenderTargetTexture||ie.has(T)){let fn=ie.get(T),Xt=ie.get(U);Z.bindFramebuffer(C.READ_FRAMEBUFFER,Yd),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,$d);for(let jt=0;jt<Se;jt++)vt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fn.__webglTexture,N,Oe+jt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fn.__webglTexture,N),un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.__webglTexture,oe,St+jt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Xt.__webglTexture,oe),N!==0?C.blitFramebuffer(ze,Ve,ve,we,et,lt,ve,we,C.COLOR_BUFFER_BIT,C.NEAREST):un?C.copyTexSubImage3D(xt,oe,et,lt,St+jt,ze,Ve,ve,we):C.copyTexSubImage2D(xt,oe,et,lt,ze,Ve,ve,we);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else un?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(xt,oe,et,lt,St,ve,we,Se,ft,Be,mt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(xt,oe,et,lt,St,ve,we,Se,ft,mt.data):C.texSubImage3D(xt,oe,et,lt,St,ve,we,Se,ft,Be,mt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,et,lt,ve,we,ft,Be,mt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,et,lt,mt.width,mt.height,ft,mt.data):C.texSubImage2D(C.TEXTURE_2D,oe,et,lt,ve,we,ft,Be,mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,rt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,rs),C.pixelStorei(C.UNPACK_SKIP_ROWS,nn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,js),oe===0&&U.generateMipmaps&&C.generateMipmap(xt),Z.unbindTexture()},this.initRenderTarget=function(T){ie.get(T).__webglFramebuffer===void 0&&pe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pe.setTextureCube(T,0):T.isData3DTexture?pe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pe.setTexture2DArray(T,0):pe.setTexture2D(T,0),Z.unbindTexture()},this.resetState=function(){A=0,I=0,L=null,Z.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var io=new P;function xn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let l=.5*o/(o+a),u=1-io.angleTo(i)/c;return Math.sign(io[t])===1?u*l:a/(o+a)+l+l*(1-u)}var li=class i extends mn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,_=new P,m=.5/o;for(let h=0,x=0;h<f.length;h+=3,x+=2)switch(c.fromArray(f,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[h+0]=u.x*Math.sign(c.x)+l.x*r,f[h+1]=u.y*Math.sign(c.y)+l.y*r,f[h+2]=u.z*Math.sign(c.z)+l.z*r,d[h+0]=l.x,d[h+1]=l.y,d[h+2]=l.z,Math.floor(h/g)){case 0:_.set(1,0,0),p[x+0]=xn(_,l,"z","y",r,n),p[x+1]=1-xn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),p[x+0]=1-xn(_,l,"z","y",r,n),p[x+1]=1-xn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),p[x+0]=1-xn(_,l,"x","z",r,e),p[x+1]=xn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),p[x+0]=1-xn(_,l,"x","z",r,e),p[x+1]=1-xn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),p[x+0]=1-xn(_,l,"x","y",r,e),p[x+1]=1-xn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),p[x+0]=xn(_,l,"x","y",r,e),p[x+1]=1-xn(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ah={},U_=i=>()=>(i=i*48271%2147483647)/2147483647;function ui(i,e){let t=U_(e),n=Float32Array.from({length:i*i},t);return(s,r)=>{s=(s%i+i)%i,r=(r%i+i)%i;let o=s|0,a=r|0,c=s-o,l=r-a,u=c*c*(3-2*c),f=l*l*(3-2*l),d=(o+1)%i,p=(a+1)%i;return(n[a*i+o]*(1-u)+n[a*i+d]*u)*(1-f)+(n[p*i+o]*(1-u)+n[p*i+d]*u)*f}}function kn(i,e,t=1){let n=i+t;if(Ah[n])return Ah[n];let s=256,r=new Uint8Array(s*s*4);for(let a=0;a<s;a++)for(let c=0;c<s;c++){let l=e(c/s,a/s),u=(a*s+c)*4;r[u]=l[0],r[u+1]=l[1],r[u+2]=l[2],r[u+3]=255}let o=new Is(r,s,s);return o.wrapS=o.wrapT=Ts,o.magFilter=on,o.minFilter=Bn,o.generateMipmaps=!0,o.anisotropy=4,t&&(o.colorSpace=Nt),o.needsUpdate=!0,Ah[n]=o}var ji=i=>[i>>16,i>>8&255,i&255],Cc=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),Rh=i=>Math.max(0,Math.min(1,i)),N_=(i,e,t,n)=>{let s=ui(64,n),r=ui(16,n+3);return i=ji(i),e=ji(e),(o,a)=>{let c=r(o*3,a*2)*3,l=.5+.5*Math.sin((o*9+c)*6.28*t);return Cc(i,e,Rh(l*.55+s(o*128,a*6)*.5-.1-(s(o*64,a*2)>.82?-.3:0)))}},Ch=(i,e,t)=>{let n=ui(8,t),s=ui(32,t+1);return i=ji(i),e=ji(e),(r,o)=>{let a=Math.abs(Math.sin(6.28*(r+o)+n(r*8,o*8)*7+s(r*32,o*32)*1.6));return Cc(e,i,Rh(Math.pow(a,.32)+.02))}},cd=(i,e)=>{let t=ui(128,e),n=ui(64,e+1);return i=i.map(ji),(s,r)=>{let o=t(s*128,r*128),a=n(s*64,r*64);return Cc(i[0],a>.62?i[1]:i[2],o>.55?.85:.2)}},ld=(i,e,t)=>{let n=ui(16,t),s=ui(64,t+1);return i=ji(i),e=ji(e),(r,o)=>Cc(i,e,Rh(n(r*16,o*16)*.6+s(r*64,o*64)*.45-.1))},F_=i=>{let e=ui(128,i);return(t,n)=>{let s=150+e(t*128,n*3)*90;return[s,s,s]}},O_=()=>(e,t)=>{let n=e*8%1-.5,s=t*8%1-.5,r=Math.hypot(n,s),o=Math.atan2(s,n),a=150+70*Math.sin(r*60)*(r<.5)+24*Math.cos(o*2);return[a,a,a]},Zt=i=>new ri(i),B_={};function hi(i,e={}){let t=Zt({color:i,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1,...e.p}),n=new De(i),s=e.force??1.5;return t.onBeforeCompile=r=>{r.uniforms.uK={value:n},r.uniforms.uP={value:s},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLoc;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc=position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc;uniform vec3 uK;uniform float uP;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef ENVMAP_TYPE_CUBE_UV
{ vec3 vv=normalize(vViewPosition), nn=normalize(normal); float an=atan(vLoc.z,vLoc.x)*3.8197, ra=length(vLoc.xz)*17.+vLoc.y*9.; float ka=floor(an), kr=floor(ra+.5*mod(ka,2.)); vec3 fa=normalize(vec3(sin(ka*2.4+kr*1.7),.35*sin(kr*3.1+ka),cos(ka*1.9-kr*2.3))); nn=normalize(nn+(viewMatrix*vec4(fa,0.)).xyz*.34); vec3 r1=inverseTransformDirection(refract(-vv,nn,.62),viewMatrix), r2=inverseTransformDirection(reflect(refract(-vv,nn,.58),-nn),viewMatrix);
vec3 a=textureCubeUV(envMap,vec3(r1.x,abs(r1.y),r1.z),.12).rgb, b=textureCubeUV(envMap,vec3(r2.x,abs(r2.y),-r2.z),.05).rgb; float fr=pow(1.-max(dot(vv,nn),0.),2.);
vec3 q=uK*uK; float l1=dot(a,vec3(.33)), l2=dot(b,vec3(.33)); totalEmissiveRadiance+=(q*min(l1,2.)*.62+mix(uK,vec3(1.),.22)*min(l2,2.4)*.36*smoothstep(.35,1.5,l2)+uK*.07+mix(uK,vec3(1.),.15)*fr*.16)*uP; diffuseColor.rgb*=.4; }
#endif`)},t.customProgramCacheKey=()=>"gemme",t}var Ws=(i,e,t,n,s,r)=>Zt({map:kn(i,N_(e,t,n,s)),roughness:.42,clearcoat:.55,clearcoatRoughness:.22,...r}),Ci=(i,e=.24,t)=>Zt({color:i,metalness:1,roughness:e,roughnessMap:kn("brosse",F_(5),0),envMapIntensity:1.35,...t}),Ac=(i,e)=>Zt({color:i,roughness:.3,clearcoat:1,clearcoatRoughness:.05,...e}),z_={noyer:()=>Ws("noyer",3808269,8012576,1,3),noyerfonce:()=>Ws("noyerf",2363400,5581587,1,8),chene:()=>Ws("chene",12158800,14068596,1,12,{roughness:.6,clearcoat:.15}),erable:()=>Ws("erable",14267004,15783592,2,14),ebene:()=>Ws("ebene",1182988,3351839,2,15),flotte:()=>Ws("flotte",9274746,13616822,2,17,{roughness:.85,clearcoat:0}),liege:()=>Zt({map:kn("liege",cd([13212258,9067568,14727296],21)),roughness:.9}),marbre:()=>Zt({map:kn("marbre",Ch(16052458,10131620,31)),roughness:.22,clearcoat:.7,clearcoatRoughness:.1}),marbrenoir:()=>Zt({map:kn("marbren",Ch(1512987,12100218,33)),roughness:.2,clearcoat:.8,clearcoatRoughness:.08}),granit:()=>Zt({map:kn("granit",cd([9407112,4867912,13221816],35)),roughness:.72}),ardoise:()=>Zt({map:kn("ardoise",ld(2831421,5069157,37)),roughness:.78,clearcoat:.1}),givre:()=>Zt({color:12375022,roughness:.5,metalness:0,clearcoat:.5,map:kn("givre",ld(14674423,11124958,39))}),laiton:()=>Ci(14855246),or:()=>Ci(16763746,.16),cuivre:()=>Ci(14711370),acier:()=>Ci(13028564),bleui:()=>Ci(4022190,.22),argent:()=>Ci(15659252,.16),bronze:()=>Ci(9396534,.34),plomb:()=>Ci(5593958,.42),perlage:()=>Zt({color:7107196,metalness:1,roughness:.45,roughnessMap:kn("perle",O_(),0)}),rubis:()=>hi(14684730),jade:()=>hi(2072682,{force:1.05,p:{roughness:.3}}),saphir:()=>hi(1920992,{force:1.7}),emeraude:()=>hi(697178),amethyste:()=>hi(9060320,{force:1.6}),ambre:()=>hi(16751130,{force:1.5}),quartz:()=>hi(16748462,{force:1.15}),topaze:()=>hi(3524328,{force:1.2}),cristal:()=>hi(14674687,{force:.85}),corail:()=>Ac(15750460),ivoire:()=>Ac(16116434),porcelaine:()=>Zt({map:kn("porcelaine",Ch(16185339,3102904,41)),roughness:.2,clearcoat:1,clearcoatRoughness:.04}),nacre:()=>Zt({color:15985904,roughness:.22,clearcoat:1,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessRange:[180,520],metalness:.25}),turquoise:()=>Ac(1484708,{map:null}),laquenoire:()=>Ac(1381916),feutre:()=>Zt({color:3936792,roughness:1,sheen:1,sheenColor:new De(9056320),sheenRoughness:.5}),verre:()=>Zt({color:14676735,roughness:.03,metalness:0,clearcoat:1,transparent:!0,opacity:.32,side:bn,envMapIntensity:1.9,depthWrite:!1}),ombre:()=>new Us({color:328710,roughness:1})},Ht=i=>B_[i]||=Object.assign(z_[i](),{name:i}),Xs={rubis:"#ff3b5f",jade:"#3fd394",saphir:"#4f86ff",emeraude:"#25d07c",amethyste:"#b47bff",ambre:"#ffb03a",quartz:"#ffa3bd",topaze:"#58dcf6",cristal:"#e6f0ff",corail:"#ff7a5e",ivoire:"#fbeed0",porcelaine:"#9fbcff",nacre:"#ffe3f2",turquoise:"#2fd6d0",laiton:"#f2bd5c",or:"#ffd36b",cuivre:"#f08a58",acier:"#d5dbe4",bleui:"#6f93ea",argent:"#f2f4f8",plomb:"#8b93a3",noyer:"#b36a38",ebene:"#8d7566",erable:"#f0d6a8",flotte:"#ddd4c4",liege:"#dca768",verre:"#d6f1ff",bronze:"#c08a54"},Ri={rubis:"verre",saphir:"verre",emeraude:"verre",amethyste:"verre",ambre:"verre",quartz:"verre",topaze:"verre",cristal:"verre",verre:"verre",jade:"pierre",laiton:"metal",or:"metal",cuivre:"metal",acier:"metal",bleui:"metal",argent:"metal",plomb:"pierre",bronze:"metal",ivoire:"ceramique",porcelaine:"ceramique",nacre:"ceramique",corail:"ceramique",turquoise:"ceramique",marbre:"pierre"},hd={1:"or",2:"liege",4:"plomb",8:"ambre",16:"emeraude"},so={bois:{cadre:"noyer",sol:"chene",mur:"noyerfonce",filet:"laiton",fond:"feutre",table:1707272,nappe:"noyer",p:["rubis","laiton","saphir","ivoire","jade","cuivre"],cle:16769720,app:8014378,css:["#ffe9c4","#1b0c06","#f0b050"]},cristal:{cadre:"marbre",sol:"givre",mur:"cristal",filet:"argent",fond:"marbrenoir",table:1053738,nappe:"marbrenoir",p:["amethyste","saphir","quartz","emeraude","or","rubis"],cle:15921407,app:5531816,css:["#eef3ff","#0d1126","#a9b9ff"]},horlogerie:{cadre:"laquenoire",sol:"perlage",mur:"bronze",filet:"or",fond:"ombre",table:789776,nappe:"perlage",p:["cuivre","ivoire","rubis","bleui","laiton","jade"],cle:16773334,app:5857646,css:["#f6ecd8","#0e0f13","#e8b04a"]},bretagne:{cadre:"granit",sol:"ardoise",mur:"granit",filet:"argent",fond:"ombre",table:662052,nappe:"ardoise",p:["corail","porcelaine","turquoise","laiton","nacre","topaze"],cle:15398143,app:4157576,css:["#eaf6f8","#07161f","#5fd0d8"]}};function ud(i,e){let t=new ki,n=(o,a,c,l,u,f,d)=>{let p=new Je(new en(c,l),new At({color:new De(o).multiplyScalar(a),side:gn}));p.position.set(u,f,d),p.lookAt(0,0,0),t.add(p)};t.add(new Je(new Gi(20,24,12),new At({color:new De(e.app).lerp(new De(9076856),.55).multiplyScalar(1.1),side:Ot}))),n(e.cle,7,6,4,-5,9,-6),n(16777215,6,1.2,7,8,7,2),n(e.cle,5,9,2.5,0,6,9),n(e.app,5,2,6,-9,3,4),n(e.cle,2.6,16,4,0,2,13),n(16777215,5,1.2,5,-11,2,3),n(16777215,14,.8,.8,3,10,-3),n(16777215,10,.6,.6,-2,10,4),n(new De(e.cle).lerp(new De(e.app),.4),.26,30,30,0,-6,0);let s=new Hs(i),r=s.fromScene(t,.02).texture;return s.dispose(),r}var Ct=[0,.14,.2,.262,.326,.392,.46],qs=.045,fd=.3,fi=Math.PI*2,k_=[1.5*Math.PI,0,.5*Math.PI,Math.PI];function Rc(i,e){if(!i)return 1;if(i===3)return 1+.05*(1+Math.cos(6*e));let t=i===1?4:6,n=i===1?10:26,s=0;for(let r=0;r<t;r++){let o=Math.cos(e-r*fi/t);o>0&&(s+=o**n)}return s**(-1/n)}function Ic(i,e,t,n=null,s=0){let r=[],o=[],a=[],c=i.length;for(let f=0;f<=t;f++){let d=f/t*fi,p=Rc(e,d),g=n?n(d):1;for(let[_,m]of i){let h=m>.07?.07+(m-.07)*g:m,x=Math.cos(d)*_*p,y=Math.sin(d)*_*p;r.push(x,h,y),o.push(x+h*.7+.5,y+h*.7+.5)}}for(let f=0;f<t;f++)for(let d=0;d<c-1;d++){let p=f*c+d,g=p+c;a.push(p,p+1,g,g,p+1,g+1)}let l=new bt;if(l.setAttribute("position",new $e(r,3)),l.setAttribute("uv",new $e(o,2)),l.setIndex(a),s)return l=l.toNonIndexed(),l.computeVertexNormals(),l;l.computeVertexNormals();let u=l.attributes.normal;for(let f=0;f<c;f++){let d=f,p=t*c+f,g=new P(u.getX(d)+u.getX(p),u.getY(d)+u.getY(p),u.getZ(d)+u.getZ(p)).normalize();u.setXYZ(d,g.x,g.y,g.z),u.setXYZ(p,g.x,g.y,g.z)}return l}var dd=i=>i===15?null:e=>{let t=1;for(let n=0;n<4;n++)if(i>>n&1){let s=Math.abs(((e-k_[n])%fi+fi*1.5)%fi-Math.PI),r=Math.max(0,Math.min(1,(s-.44)/.1));t=Math.min(t,r*r*(3-2*r))}return t},V_={},Ys=(i,e)=>V_[i]||=e(),H_=(i,e,t,n=qs)=>{let s=(i+e)/2,r=[[i-.02,0],[i-.004,.004],[i,.02],[i,t-.034],[i-.003,t-.016],[i-.01,t-.005],[i-.02,t]];return i-e>.036&&r.push([s+.009,t],[s+.006,t-.008],[s-.006,t-.008],[s-.009,t]),r.push([e+.012,t],[e+.004,t-.005],[e,t-.016],[e,n+.02],[e-.006,n+.005],[e-.02,n],[.001,n]),r},pd=i=>i.n>1?.418*(i.t>5?1:.85):Ct[i.c]+.014,Pc=(i,e)=>i.n>1?(e?1:-1)*(Ct[i.c]+.006):0;function md(i){return Ys(["c",i.t,i.f,i.c,i.n,i.o].join(),()=>Ic(H_(Ct[i.t],pd(i),i.o===15?fd:.35),i.f,i.f?144:120,dd(i.o)))}function gd(i){return Ys(["f",i.t,i.f,i.c,i.n,i.o].join(),()=>{let e=i.o===15?fd:.35,t=(Ct[i.t]+pd(i))/2,n=i.o===15?.0055:.009,s=i.o===15?.003:.014;return Ic([[t+n,e-.008],[t+n,e+s-.003],[t+n*.5,e+s],[t-n*.5,e+s],[t-n,e+s-.003],[t-n,e-.008]],i.f,i.f?144:120,dd(i.o))})}function _d(i){return Ys("w"+i.c,()=>{let e=Ct[i.c]+.004;return Ic([[e+.014,qs-.01],[e+.014,.15],[e+.008,.158],[e+.002,.158],[e,.15],[e,qs+.004],[.001,qs+.004]],0,48)})}function xd(i){return Ys(["g",i.t,i.f].join(),()=>{let e=Ct[i.t];return Ic([[.001,0],[e*.8,0],[e,.1],[e,.145],[e*.9,.225],[e*.7,.29],[.001,.29]],i.f,[14,16,12,24][i.f],null,1)})}function Lc(i,e,t=.026){return Ys(["e",i,e,t].join(),()=>{let n=Ct[i],s=96,r=[],o=[];for(let c=0;c<=s;c++){let l=c/s*fi,u=Rc(e,l);for(let f of[n+.004,n-t])r.push(Math.cos(l)*f*u,0,Math.sin(l)*f*u)}for(let c=0;c<s;c++){let l=c*2;o.push(l,l+1,l+2,l+2,l+1,l+3)}let a=new bt;return a.setAttribute("position",new $e(r,3)),a.setIndex(o),a.computeVertexNormals(),a})}function vd(i,e){return Ys(["d",i,e].join(),()=>{let t=new si;for(let s=0;s<=72;s++){let r=s/72*fi,o=Rc(e,r)*(Ct[i]-.03);t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o)}let n=new Hr(t,1);return n.rotateX(-Math.PI/2),n})}var Ph=(i,e)=>{let t="";for(let n=0;n<72;n++){let s=n/72*fi,r=Rc(i,s)*e;t+=(n?"L":"M")+(Math.cos(s)*r).toFixed(2)+" "+(Math.sin(s)*r).toFixed(2)}return t+"Z"},Vn={1:"M8 12a4 4 0 1 1 0-.01M12 12h9M17 12v4M21 12v3",2:"M3 9c3-3 5-3 9 0s6 3 9 0M3 15c3-3 5-3 9 0s6 3 9 0",4:"M7 9h10l3 11H4zM9.5 9a3 3 0 1 1 5 0",8:"M12 8a4 4 0 1 1 0 8a4 4 0 0 1 0-8M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19",16:"M3 19c1-9 4-13 8-13s6 3 7.500 9M13.500 12.500l5 3L21 10",bas:"M5 9l7 7 7-7",tourne:"M19 12a7 7 0 1 1-2.500-5.400M17 2.500v4.500h-4.500",spirale:"M12 12a2 2 0 1 1 2 2a4 4 0 1 1 1.500-7.500a7 7 0 1 1-8 11",flocon:"M12 3v18M4 7.500l16 9M20 7.500l-16 9"},Ih={};function ro(i,e="#241305",t="",n=0){let s=[i,e,t,n].join();if(Ih[s])return Ih[s];let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d");if(t&&(o.beginPath(),o.arc(64,64,60,0,7),o.fillStyle=t,o.fill(),o.lineWidth=5,o.strokeStyle=e,o.stroke()),o.strokeStyle=o.fillStyle=e,o.lineCap=o.lineJoin="round",i){o.save();let c=t?3.4:4.7;o.translate(64-12*c,64-12*c),o.scale(c,c),o.lineWidth=t?2.6:2.2,o.stroke(new Path2D(Vn[i])),o.restore()}for(let c=0;c<n;c++){let l=n===1?0:26,u=c/n*fi-Math.PI/2;o.beginPath(),o.arc(64+Math.cos(u)*l,64+Math.sin(u)*l,13,0,7),o.fill()}let a=new Ar(r);return a.colorSpace=Nt,a.anisotropy=4,Ih[s]=a}var Gt=(i=0,e=0,t=0)=>new P(i,e,t),Lh=[0,1,0,-1],Dh=[-1,0,1,0],Dc=i=>i*i*(3-2*i),Uh=.3;function Fh(i,e){let t=so[e].p,n=i.p.map((o,a)=>a).sort((o,a)=>i.p[a].t-i.p[o].t||o-a),s=[],r=0;for(let o of n)s[o]=i.p[o].k?hd[i.p[o].k]:i.p[o].v?"verre":t[r++%t.length];return s}var Uc=class{constructor(e,t){this.reg=t,this.cv=e;let n=this.r=new Ec({canvas:e,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Oa,n.toneMappingExposure=1.08,n.shadowMap.enabled=!0,n.shadowMap.type=Ra,this.s=new ki,this.cam=new kt(26,1,.1,80),this.env={},this.g=new pn,this.s.add(this.g),this.t=0,this.file=[],this.vue={az:0,el:1,zoom:1},this.part=[],this.marge=[90,150],this.dpr=Math.min(devicePixelRatio||1,2),this.lent=0;let s=this.sol=new Zr(16777215,2.6);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.bias=-4e-4,s.shadow.normalBias=.012,s.shadow.radius=5,this.s.add(s,s.target),this.s.add(this.amb=new Yr(16777215,2234900,.35)),this.table=new Je(new en(60,60),new an({uniforms:{c:{value:new De},r:{value:5},m:{value:null}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 c;uniform float r;uniform sampler2D m;void main(){float d=length(p.xy*vec2(1.,.8)+vec2(.6,-1.))/r;vec3 t=texture2D(m,p.xy*.16).rgb;float l=dot(t,vec3(.33));vec3 k=c*(.22+3.4*exp(-d*d*1.1))*(.55+l*2.2);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})),this.table.rotation.x=-Math.PI/2,this.table.position.y=-.5,this.s.add(this.table),this.ombre=new Je(new en(60,60),new Wr({opacity:.5})),this.ombre.rotation.x=-Math.PI/2,this.ombre.position.y=-.495,this.ombre.receiveShadow=!0,this.s.add(this.ombre),this.taille(),this.der=performance.now();let r=o=>{if(requestAnimationFrame(r),document.hidden||this.pause){this.der=o;return}this.image(o)};requestAnimationFrame(r)}taille(e=innerWidth,t=innerHeight){this.w=e,this.h=t,this.r.setPixelRatio(this.dpr),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cadrer()}pos(e){return Gt(e%this.L.w-(this.L.w-1)/2,0,(e/this.L.w|0)-(this.L.h-1)/2)}univers(e){this.u=e;let t=this.U=so[e];this.s.environment=this.env[e]||=ud(this.r,t),this.table.material.uniforms.c.value.set(t.table);{let n=Ht(t.nappe);this.table.material.uniforms.m.value=n.map||n.roughnessMap}this.s.background=new De(t.table).multiplyScalar(.4),this.sol.color.set(t.cle)}vider(){this.g.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.isSprite||e.geometry?.dispose(),e.material&&(e.isSprite||e.material.type==="MeshBasicMaterial")&&e.material.dispose()}),this.g.clear(),this.file=[],this.part=[],this.fete=0}bloc(e,t,n,s=1){t=G_(t);let r=new wr(e,t,n.length),o=new ut;return n.forEach((a,c)=>{o.makeTranslation(a.x,a.y,a.z),r.setMatrixAt(c,o)}),r.receiveShadow=!0,r.castShadow=!!s,this.g.add(r),r}deca(e,t,n=.5,s,r="",o=0,a=1){let c=new Je(this.carre||=new en(1,1).rotateX(-Math.PI/2),new At({map:ro(e,s,r,o),transparent:!0,depthWrite:!1,opacity:a,polygonOffset:!0,polygonOffsetFactor:-2}));return c.scale.setScalar(n),c.position.copy(t),this.g.add(c),c}charger(e,t,n){this.vider(),this.N=e,this.L=e,n!==this.u&&this.univers(n);let s=this.U,r=this.g,o=e.w,a=e.h;this.table.material.uniforms.r.value=Math.max(o,a)*.95+1.5;let c=(h,x,y)=>{let v=new si,w=h/2,A=x/2;return v.moveTo(-w+y,-A),v.lineTo(w-y,-A),v.absarc(w-y,-A+y,y,-Math.PI/2,0),v.lineTo(w,A-y),v.absarc(w-y,A-y,y,0,Math.PI/2),v.lineTo(-w+y,A),v.absarc(-w+y,A-y,y,Math.PI/2,Math.PI),v.lineTo(-w,-A+y),v.absarc(-w+y,-A+y,y,Math.PI,1.5*Math.PI),v},l=(h,x,y)=>{let v=new kr(h,{depth:x,bevelEnabled:!0,bevelSize:y,bevelThickness:y,bevelSegments:4,curveSegments:10});return v.rotateX(-Math.PI/2),v},u=(h,x,y,v=1)=>{let w=new Je(h,x);return w.position.y=y,w.castShadow=!!v,w.receiveShadow=!0,r.add(w),w},f=c(o+.62,a+.62,.22);f.holes.push(c(o+.1,a+.1,.06)),u(l(f,.66,.04),Ht(s.cadre),-.46);let d=c(o+.36,a+.36,.13);d.holes.push(c(o+.3,a+.3,.1)),u(l(d,.012,.006),Ht(s.filet),.238,0),u(l(c(o+.5,a+.5,.2),.2,.01),Ht(s.fond),-.36,0);let p=[],g=[];this.cel={};for(let h=0;h<e.g.length;h++){let x=e.g[h],y=this.pos(h);x==="#"?g.push(y.setY(Uh/2-.03)):"o~L".includes(x)||p.push(y.setY(-.05))}let _=this.bloc(new li(.965,.1,.965,3,.03),Ht(s.sol),p,0),m=new De;p.forEach((h,x)=>{let y=.86+x*7919%13/13*.2;_.setColorAt(x,m.setRGB(y,y,y))}),g.length&&(this.bloc(new li(.97,Uh+.06,.97,4,.07),Ht(s.mur),g),this.bloc(new Ti(.1,.12,.03,4),Ht(s.filet),g.map(h=>h.clone().setY(Uh+.005)),0));for(let h=0;h<e.g.length;h++)this.mecanisme(h,e.g[h]);this.m=Fh(e,n),this.pc=e.p.map((h,x)=>this.piece(h,x)),this.poser(t),this.empreintes(),this.halo=new Je(new Hi(.94,1,72).rotateX(-Math.PI/2),new At({color:16777215,transparent:!0,opacity:0,depthWrite:!1})),this.halo.position.y=.012,r.add(this.halo),this.pts=[],this.cadrer(),this.choix=-1,this.ouvert=-1,this.fini=0}poser(e){this.E={p:e.p.slice(),o:e.o.slice(),k:e.k},this.file=[],this.occ=e.p.map(()=>0);let t={};e.p.forEach((n,s)=>{n>=64&&(this.occ[s]=t[n]||0,t[n]=(t[n]||0)+1)});for(let n of this.pc)n.off.set(0,0,0),n.t=1,n.rot=this.E.o[n.i]*-Math.PI/2,n.rv=n.rot;this.porteK()}porteK(){this.N.cles.forEach((e,t)=>{this.cel[e]&&(this.cel[e].but=this.E.k>>t&1)})}mecanisme(e,t){let n=this.pos(e),s=this.U,r=this.g,o=this.cel[e]={k:t,v:0,but:0},a=(f,d,p,g,_,m=1)=>{let h=new Je(f,typeof d=="string"?Ht(d):d);return h.position.set(n.x+p,g,n.z+_),h.castShadow=!!m,h.receiveShadow=!0,r.add(h),h},c=Gt(n.x,.004,n.z),l=["chene","givre"].includes(s.sol),u=l?"#2b1608":"#f3e6c8";if(t>="1"&&t<="6"||"RQHF".includes(t)){let f=t>"6"?.4:Ct[+t],d=.485-(t>"6"?.36:f+.012);for(let _ of[-1,1])for(let m of[-1,1])a(new li(d,.4,d,3,Math.min(.05,d/3)),s.mur,_*(.485-d/2),.16,m*(.485-d/2)),a(new Gi(Math.min(.05,d*.32),16,10),s.filet,_*(.485-d/2),.37,m*(.485-d/2));let p="RQHF".indexOf(t),g=new Je(Lc(t>"6"?5:+t,Math.max(0,p),.05),Ht(s.filet));g.position.copy(c),g.receiveShadow=!0,r.add(g)}if(t==="K"){let f=o.o=new pn;f.position.copy(n);let d=new Je(new li(.9,.34,.9,4,.07),Ht(s.cadre==="marbre"?"marbrenoir":"noyerfonce"));d.castShadow=d.receiveShadow=!0,d.position.y=.14;let p=new Je(new Ti(.33,.35,.05,48),Ht("or"));p.position.y=.32;let g=new Je(this.carre||=new en(1,1).rotateX(-Math.PI/2),new At({map:ro(1,"#2a1503"),transparent:!0}));g.scale.setScalar(.6),g.position.y=.348,f.add(d,p,g),r.add(f)}if((t==="~"||t==="o")&&a(new mn(1,.1,1),"ombre",0,-.36,0,0),t==="~"&&(this.eau||=new ri({color:749462,roughness:.06,metalness:.1,clearcoat:1,transparent:!0,opacity:.86,envMapIntensity:1.6}),this.eau.userData.t||(this.eau.userData.t={value:0},this.eau.onBeforeCompile=f=>{f.uniforms.tps=this.eau.userData.t,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 mon;`).replace("#include <begin_vertex>",`#include <begin_vertex>
mon=(modelMatrix*vec4(position,1.)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 mon;uniform float tps;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 q=mon.xz*5.;vec3 dn=vec3(cos(q.x*1.3+tps*1.1+sin(q.y+tps*.7))+.5*cos(q.x*2.7-q.y*1.9-tps*1.6),0.,cos(q.y*1.5-tps*.9+sin(q.x*1.2-tps))+.5*sin(q.y*3.1+q.x*1.4+tps*1.3))*.16;normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz);}`)}),a(new en(1.01,1.01).rotateX(-Math.PI/2),this.eau,0,-.06,0,0)),t==="o"&&this.bord(e,"o",s.filet),(t==="p"||t==="q")&&(o.o=a(new Ti(.4,.42,.06,48),t==="p"?"laiton":"acier",0,.02,0),o.d=this.deca(0,Gt(n.x,.053,n.z),.66,"#2a1503","",this.N.m[t==="p"?0:1])),t==="h"||t==="j"){let f=o.o=new pn;f.position.copy(n);for(let d of[-.32,0,.32])for(let p of[-.32,0,.32]){let g=new Je(this.pieu||=new Ir(.055,.26,6,14),Ht(t==="h"?"laiton":"acier"));g.position.set(d,.13,p),g.castShadow=!0,f.add(g)}r.add(f)}if(t==="L"&&(this.bord(e,"L",s.filet),a(new mn(1,.1,1),"ombre",0,-.36,0,0),o.m=new ri({color:16767370,emissive:16753958,emissiveIntensity:0,roughness:.15,clearcoat:1,transparent:!0,opacity:.16}),o.o=a(new li(.94,.07,.94,3,.03),o.m,0,-.04,0,0),o.d=this.deca(8,c,.6,"#ffffff","",0,.6)),t==="*"&&(this.glace||=new ri({color:13167871,roughness:.04,clearcoat:1,metalness:.1,envMapIntensity:1.5}),a(new li(.965,.1,.965,3,.03),this.glace,0,-.046,0,0),this.deca("flocon",c,.5,"#5a93b8","",0,.5)),"^>v<".includes(t)){let f="^>v<".indexOf(t);for(let d of[-.16,.1]){let p=this.deca("bas",Gt(n.x+Lh[f]*d,.004,n.z+Dh[f]*d),.6,u,"",0,d>0?.95:.5);p.rotation.y=[Math.PI,Math.PI/2,0,-Math.PI/2][f]}}t==="t"&&(o.o=a(new Ti(.46,.47,.05,64),"laiton",0,0,0,0),o.d=this.deca("tourne",Gt(n.x,.03,n.z),.74,"#2a1503")),(t==="T"||t==="U")&&(a(new Gr(.4,.035,14,60).rotateX(Math.PI/2),t==="T"?"amethyste":"emeraude",0,.01,0,0),o.d=this.deca("spirale",c,.7,t==="T"?"#7d3bd0":"#0a8a50"))}bord(e,t,n){let s=this.pos(e);for(let r=0;r<4;r++){let o=new Je(this.lis||=new mn(1,.05,.022),Ht(n));o.position.set(s.x+Lh[r]*.489,-.02,s.z+Dh[r]*.489),o.rotation.y=r%2?Math.PI/2:0,o.receiveShadow=!0,this.g.add(o)}}piece(e,t){let n=new pn,s=this.m[t],r=Ht(s),o={i:t,p:e,o:n,n:s,off:Gt(),t:1,d:.1,arc:0,rot:0,rv:0,lift:0,vr:0,pr:Gt(),y:0,tour:0},a=(c,l,u=0,f=0,d=1)=>{let p=new Je(c,l);return p.position.set(u,f,0),p.castShadow=!!d,p.receiveShadow=!0,n.add(p),p};if(e.c){if(a(md(e),r),a(gd(e),Ht(s==="or"||s==="laiton"?"argent":this.U.filet),0,0,0),e.n>1)for(let c of[0,1])a(_d(e),r,Pc(e,c))}else if(a(xd(e),r),e.k){let c=new Je(this.carre||=new en(1,1).rotateX(-Math.PI/2),new At({map:ro(e.k,e.k===4?"#f4f6fb":e.k===16?"#eafff2":"#2a1503"),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));c.scale.setScalar(Ct[e.t]*1.75),c.position.y=.293,n.add(c)}return o.ins=Qs.map(c=>{let l=new Tr(new Rs({map:ro(c,"#2a1503","#ffe1a0"),depthTest:!1,transparent:!0,opacity:0}));return l.renderOrder=9,l.scale.setScalar(.27),this.g.add(l),l}),this.g.add(n),o}empreintes(){this.but=[];let e=this.N,t={p:e.b},n={};e.b.forEach((s,r)=>{if(s<0)return;let o=Lt(t,r),a=this.pos(e.b[o]),c=a.x;if(s>=64){let _=s-64;n[_]=n[_]||0,c+=Pc(e.p[_],n[_]++)}let l=new De(Xs[this.m[r]]||"#fff"),u=["chene","givre"].includes(this.U.sol),f=new At({color:l.clone(),transparent:!0,opacity:1,depthWrite:!1,toneMapped:!1}),d=new Je(Lc(e.p[r].t,e.p[r].f,.034),f);d.position.set(c,.006+r*4e-4,a.z);let p=new Je(vd(e.p[r].t,e.p[r].f),new At({color:u?l.clone().multiplyScalar(.22):l.clone().multiplyScalar(.3),transparent:!0,opacity:.62,depthWrite:!1}));p.position.set(c,.003+r*4e-4,a.z);let g=new Je(Lc(e.p[r].t,e.p[r].f,.02),new At({color:l.clone().lerp(new De("#fff"),.25),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}));g.position.set(c,.3,a.z),g.renderOrder=5,this.g.add(d,p,g),this.but.push({i:r,e:d,f:p,x:g,c:e.b[o],v:0,ok:0})})}ancre(e,t){let n=this.E.p[e],s=this.pc[e];if(n<64){let r=this.pos(n);t.set(r.x,this.fini?s.y:this.N.g[n]==="t"?.026:this.N.g[n]==="p"||this.N.g[n]==="q"?.03:this.N.g[n]==="~"?-.07:0,r.z)}else{let r=n-64,o=this.pc[r],a=Pc(o.p,this.occ[e]);t.copy(o.pr),t.x+=Math.cos(o.rv)*a,t.z-=Math.sin(o.rv)*a,t.y+=qs+(o.p.n>1?.004:0)}return t}jouer(e,t=.1){for(let n of e)this.file.push({e:n,vit:t})}get occupe(){return this.file.length>0||this.pc.some(e=>e.t<1)}suivant(){let{e,vit:t}=this.file.shift(),n=this.son,s=this.file.length;if(e.cle!==void 0)return this.E.k|=1<<this.N.cles.indexOf(e.cle),this.porteK(),n?.serrure(),this.eclat(this.pos(e.cle).setY(.4),"#ffd36b",16),0;if(e.tourne!==void 0){let a=c=>{this.E.o[c]=this.E.o[c]+1&3,this.pc[c].rot-=Math.PI/2,this.E.p.forEach((l,u)=>{l===64+c&&a(u)})};return a(e.tourne),this.cel[e.c].tour=1,n?.crans(),.2}let r=this.pc[e.saute??e.x],o=r.pr.clone();if(e.saute!==void 0)return this.E.p[r.i]=e.c,this.eclat(o.setY(.2),"#c79bff",12),r.off.set(0,0,0),r.t=0,r.d=.3,r.arc=0,r.ech=0,n?.saute(),.3;if(e.absorbe>=0){let a=this.pc[e.absorbe],c=a.pr.clone();return this.E.p[r.i]=e.c,this.loger(e.absorbe,r.i),this.partir(r,o,t*1.7,e.saut?.5:0),this.partir(a,c,t*1.7+.17,r.p.o===15?.72:.26),a.tour=(this.reg().calme?0:1)*(Math.PI/2+.3),a.apres=()=>this.contact(e.absorbe,r.i),n?.glisse(.2),t*1.7+.12}if(e.dans>=0){let a=this.pc[e.dans];return this.loger(r.i,e.dans),this.partir(r,o,t*1.2+.17,a.p.o===15||r.p.t>4?.6:.24),r.tour=this.reg().calme?0:Math.PI/2+.3,r.apres=()=>this.contact(r.i,e.dans),e.par>=0&&n?.sort(Ri[r.n]),t*1.2+.14}return this.E.p[r.i]=e.c,e.par>=0?(this.partir(r,o,.24,this.pc[e.par].p.o===15?.5:.16),r.apres=()=>{n?.pose(Ri[r.n],r.p.t),this.pc[e.par].bond=.5},n?.sort(Ri[r.n]),s?.17:.24):(this.partir(r,o,e.saut?.34:s?t:t*1.5,e.saut?.75:0,s),e.saut?(n?.ressort(),r.apres=()=>n?.pose(Ri[r.n],r.p.t)):s?n?.glisse(.08):(n?.glisse(.13),r.apres=()=>n?.pose(Ri[r.n],r.p.t,.3)),e.saut?.3:t)}loger(e,t){let n=new Set;this.E.p.forEach((s,r)=>{s===64+t&&r!==e&&n.add(this.occ[r])}),this.occ[e]=n.has(0)?1:0,this.E.p[e]=64+t}partir(e,t,n,s,r){if(e.apres){let o=e.apres;e.apres=null,o()}e.t=0,e.d=Math.max(.03,n*(this.reg().vite||1)),e.arc=s,e.lin=r,e.neuf=t}contact(e,t){let n=this.pc[t],s=Lt(this.E,t),r=this.E.p.filter((o,a)=>Lt(this.E,a)===s).length;n.bond=1,this.pc[e].bond=.6,this.son?.emboite(Ri[this.pc[e].n],Ri[n.n],r),this.eclat(n.pr.clone().setY(.34),Xs[n.n],10+r*4,Ct[n.p.t]),this.onde(n.pr,Xs[n.n],Ct[n.p.t]),this.surContact?.(r,s)}eclat(e,t,n=14,s=.1){if(this.reg().calme)return;this.gp||=new Vr(.016);let r=new At({color:new De(t).lerp(new De("#fff"),.45),toneMapped:!1});for(let o=0;o<n;o++){let a=new Je(this.gp,r),c=Math.random()*6.28;a.position.set(e.x+Math.cos(c)*s,e.y,e.z+Math.sin(c)*s),this.g.add(a),this.part.push({o:a,v:Gt(Math.cos(c)*(.4+Math.random()*.7),.7+Math.random(),Math.sin(c)*(.4+Math.random()*.7)),t:0,d:.5+Math.random()*.4})}}onde(e,t,n){let s=new Je(this.go||=new Hi(.93,1,64).rotateX(-Math.PI/2),new At({color:t,transparent:!0,depthWrite:!1,toneMapped:!1}));s.position.set(e.x,.36,e.z),this.g.add(s),this.part.push({o:s,onde:n,t:0,d:.55})}finir(){for(;this.file.length;)this.suivant();for(let e of this.pc)e.t=1,e.apres=null,e.off.set(0,0,0)}cadrer(){if(!this.L)return;let e=this.cam,t=this.L.w+.75,n=this.L.h+.75,s=this.h/this.w,r=1.12*this.vue.el,o=this.vue.az,[a,c]=this.marge,l=Math.max(.2,1-(a+c)/this.h),u=2,f=60,d=Gt(),p=Gt(Math.sin(o)*Math.cos(r),Math.sin(r),Math.cos(o)*Math.cos(r)),g=0,_=0;for(let v=0;v<24;v++){let w=(u+f)/2;e.position.copy(p).multiplyScalar(w),e.lookAt(0,0,0),e.clearViewOffset(),e.updateMatrixWorld(),e.updateProjectionMatrix();let A=0;g=9,_=-9;for(let I of[-1,1])for(let L of[-1,1])for(let b of[-.3,.35])d.set(I*t/2,b,L*n/2).project(e),A=Math.max(A,Math.abs(d.x)),g=Math.min(g,d.y),_=Math.max(_,d.y);A>.985||(_-g)/2>l?u=w:f=w}this.dist=f/this.vue.zoom;let m=(1-2*a/this.h+(-1+2*c/this.h))/2,h=(g+_)/2;this.dec=(m-h)*this.h/2,this.dirc=p,e.position.copy(p).multiplyScalar(this.dist),e.lookAt(0,0,0),e.setViewOffset(this.w,this.h,0,this.dec,this.w,this.h),e.updateMatrixWorld();let x=this.sol,y=Math.max(t,n)*.72+.6;x.position.set(-3.4,9,-4.2),x.target.position.set(0,0,0),Object.assign(x.shadow.camera,{left:-y,right:y,top:y,bottom:-y,near:1,far:22}),x.shadow.camera.updateProjectionMatrix()}viser(e,t,n=.16){let s=Gt(e/this.w*2-1,1-t/this.h*2,.5).unproject(this.cam).sub(this.cam.position).normalize(),r=(n-this.cam.position.y)/s.y;return{x:this.cam.position.x+s.x*r+(this.L.w-1)/2,y:this.cam.position.z+s.z*r+(this.L.h-1)/2}}caseSous(e,t){let n=this.viser(e,t),s=Math.round(n.x),r=Math.round(n.y);return s<0||r<0||s>=this.L.w||r>=this.L.h?-1:r*this.L.w+s}ecran(e,t=.2){let n=this.pos(e).setY(t).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.h]}choisir(e,t=-1){this.choix=e,this.ouvert=t}points(e){for(let t of this.pts)t.visible=!1;e.forEach(({c:t,k:n},s)=>{let r=this.pts[s];r||(r=this.pts[s]=new Je(this.gd||=new Pr(1,40).rotateX(-Math.PI/2),new At({transparent:!0,depthWrite:!1,toneMapped:!1})),r.renderOrder=3,this.g.add(r));let o=this.pos(t);r.visible=!0,r.position.set(o.x,n?.42:.02,o.z),r.scale.setScalar(n?.1:.07),r.material.color.set(n?"#ffe08a":["chene","givre"].includes(this.U.sol)?"#3a1e0c":"#ffffff"),r.material.opacity=n?.95:.42})}indice(e,t){clearTimeout(this.ti),this.ind={i:e,c:t},this.fl||(this.fl=new Je(this.go||=new Hi(.93,1,64).rotateX(-Math.PI/2),new At({color:"#ffd86b",transparent:!0,depthTest:!1,toneMapped:!1})),this.fl.renderOrder=8),this.g.add(this.fl)}refuser(e,t){let n=this.pc[e];n.ref=1,n.rd=t}celebrer(){this.fini=1,this.fete=.001}image(e){let t=(e-this.der)/1e3;this.der=e;let n=Math.min(.05,t);if(this.t+=n,!this.N)return;t>.034&&t<.3?++this.lent>50&&this.dpr>1.05&&(this.dpr=Math.max(1,this.dpr-.3),this.lent=0,this.taille(this.w,this.h)):this.lent=Math.max(0,this.lent-.5),this.att=(this.att||0)-n;let s=0;for(;this.file.length&&this.att<=0&&s++<8;){let m=this.file.length;this.att=this.suivant()*(this.reg().vite||1)*(m>7?.4:m>4?.65:1)}let r=this,o=this.E,a=this.ordre||=[],c=this.tmp||=Gt(),l=new Set,u=m=>{let h=0;for(;o.p[m]>=64;)m=o.p[m]-64,h++;return h},f=this.pc.map(m=>[u(m.i),m]).sort((m,h)=>m[0]-h[0]),d=this.ouvert>=0?Lt(o,this.ouvert):-1;this.fete&&(this.fete+=n);let p=this.fete?Dc(Math.min(1,this.fete/.9)):0;for(let[m,h]of f){this.ancre(h.i,c),h.neuf&&(h.off.copy(h.neuf).sub(c),h.neuf=null),h.t=Math.min(1,h.t+n/h.d);let x=h.lin?h.t:1-(1-h.t)**2.4,y=h.arc?Math.sin(Math.PI*Math.min(1,h.t))*h.arc:0;if(h.pr.copy(c).addScaledVector(h.off,1-(h.arc?Dc(h.t):x)),h.pr.y+=y,h.t>=1&&h.apres){let b=h.apres;h.apres=null,b()}let v=d>=0&&Lt(o,h.i)===d?m*.5:0;h.lift+=(v-h.lift)*Math.min(1,n*12),h.i===this.choix&&this.lean?(h.lx=(h.lx||0)+(this.lean.x-(h.lx||0))*Math.min(1,n*16),h.lz=(h.lz||0)+(this.lean.y-(h.lz||0))*Math.min(1,n*16)):(h.lx=(h.lx||0)*Math.max(0,1-n*14),h.lz=(h.lz||0)*Math.max(0,1-n*14)),h.pr.x+=h.lx,h.pr.z+=h.lz,h.rv+=(h.rot-h.rv)*Math.min(1,n*11),h.bond=Math.max(0,(h.bond||0)-n*3.4),h.ref=Math.max(0,(h.ref||0)-n*3.2);let w=Math.sin(h.ref*28)*h.ref*.045;h.ref&&(h.pr.x+=(Lh[h.rd]||0)*Math.sin(h.ref*3.1)*.09+(h.rd===void 0?w:0),h.pr.z+=(Dh[h.rd]||0)*Math.sin(h.ref*3.1)*.09),h.ech=h.ech===void 0?1:Math.min(1,h.ech+n*4);let A=h.o.position;if(A.copy(h.pr),A.y+=h.lift+(h.i===this.choix&&h.lift<.1&&m===0&&this.tenu?.05:0),h.o.rotation.y=h.rv+h.tour*(1-h.t),h.o.scale.setScalar(h.ech*(1+Math.sin(h.bond*Math.PI)*.045)),p){let b=this.compo[h.i],S=p;A.lerp(b.p.clone().applyAxisAngle(Gt(0,1,0),this.fete*.35).add(Gt(0,.55+Math.sin(this.fete*1.4+h.i)*.04,0)),S),h.o.rotation.y+=this.fete*.5*S,h.o.rotation.x=Math.sin(this.fete*.9+h.i)*.1*S,h.o.scale.setScalar(1+b.e*S)}else h.o.rotation.x=0;let I=m===0&&h.p.c&&!p?pi(this.N,o,h.i):0,L=0;h.ins.forEach((b,S)=>{let R=I&Qs[S]?1:0;b.material.opacity+=(R-b.material.opacity)*Math.min(1,n*9),b.visible=b.material.opacity>.02,b.visible&&(b.position.set(A.x+.36,.62+(R?0:-.1),A.z-.3+L*.27),R&&L++)})}for(let m in this.cel){let h=this.cel[m];if(h.k==="K"&&h.o)h.v+=(h.but-h.v)*Math.min(1,n*6),h.o.position.y=-h.v*.345;else if(h.k==="h"||h.k==="j"){let x=Mo(this.N,o,h.k==="h"?"p":"q")||o.p.includes(+m)?1:0;x!==h.but&&(h.but=x,this.t>.5&&this.son?.herse(x)),h.v+=(x-h.v)*Math.min(1,n*9),h.o.position.y=-h.v*.36}else if(h.k==="p"||h.k==="q"){let x=Mo(this.N,o,h.k)&&o.p.includes(+m)?1:0;h.v+=(x-h.v)*Math.min(1,n*10),h.o.position.y=.02-h.v*.035,h.d.position.y=.053-h.v*.035}else if(h.k==="L"){let x=tl(this.N,o,+m)?1:0;h.v+=(x-h.v)*Math.min(1,n*7),h.m.opacity=.16+h.v*.8,h.m.emissiveIntensity=h.v*.75,h.d.material.color.setRGB(1-h.v*.72,.82-h.v*.7,.5-h.v*.49),h.d.material.opacity=.6+h.v*.4}else h.k==="t"?(h.a=(h.a||0)+((h.tour?1:0)*Math.PI/2-(h.a||0))*Math.min(1,n*9),h.d.rotation.y=-h.a,h.tour&&h.a>1.55&&(h.a-=Math.PI/2,h.tour=0)):(h.k==="T"||h.k==="U")&&(h.d.rotation.y=this.t*.7)}this.eau?.userData.t&&(this.eau.userData.t.value=this.t);for(let m of this.but){let h=o.p[m.i]===this.N.b[m.i]&&this.pc[m.i].t>=1&&X_(this.N,o,m.i)?1:0;m.ok+=(h-m.ok)*Math.min(1,n*8),m.e.material.opacity=p?1-p:.78+.22*Math.sin(this.t*1.8+m.i),m.e.scale.setScalar(1+m.ok*.06);let x=o.p.indexOf(m.c),y=!p&&x>=0&&x!==W_(this.N,m.i)&&d!==x?1:0;m.v+=(y-m.v)*Math.min(1,n*7),m.x.material.opacity=m.v*(.62+.2*Math.sin(this.t*2.2+m.i)),m.x.visible=m.v>.02}let g=this.halo,_=this.choix>=0?this.pc[this.choix]:null;if(g.material.opacity+=((_&&!p?.95:0)-g.material.opacity)*Math.min(1,n*14),_&&(g.position.set(_.o.position.x,_.lift>.05?_.o.position.y+.02:.016,_.o.position.z),g.scale.setScalar((Ct[_.p.t]+.05)*(_.p.f?1.12:1)*(1+Math.sin(this.t*5)*.012)),g.material.color.set(["chene","givre"].includes(this.U.sol)&&_.lift<.05?"#fff6d8":"#ffffff")),this.ind){let{i:m,c:h}=this.ind,x=this.pc[m].o.position,y=this.pos(h),v=this.t*.75%1,w=Dc(Math.min(1,v*1.5));this.fl.position.set(x.x+(y.x-x.x)*w,x.y+.4,x.z+(y.z-x.z)*w),this.fl.scale.setScalar(Ct[this.pc[m].p.t]+.04),this.fl.material.opacity=Math.min(1,v*8)*Math.min(1,(1-v)*4)}else this.fl&&(this.fl.material.opacity=0);this.part=this.part.filter(m=>{m.t+=n;let h=m.t/m.d;return h>=1?(this.g.remove(m.o),!1):(m.onde?(m.o.scale.setScalar(m.onde*(1+Dc(h)*.7)),m.o.material.opacity=(1-h)**1.5):(m.o.position.addScaledVector(m.v,n),m.v.y-=3.2*n,m.o.rotation.x+=n*9,m.o.scale.setScalar((1-h)*1.3)),!0)}),this.avant?.(n),this.r.render(this.s,this.cam)}composer(){let e=this.pc.map(n=>n.i).sort((n,s)=>this.N.p[s].t-this.N.p[n].t),t=e.length-1;this.compo=[],e.forEach((n,s)=>{let r=(s-1)/Math.max(1,t)*Math.PI*2;this.compo[n]=s?{p:Gt(Math.cos(r)*.95,0,Math.sin(r)*.95),e:.35}:{p:Gt(),e:.5}})}},Nh=new Map;function G_(i){if(!i.map||i.type!=="MeshPhysicalMaterial")return i;if(Nh.has(i))return Nh.get(i);let e=i.clone();return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
#if defined(USE_INSTANCING)&&defined(USE_MAP)
vMapUv=vMapUv*.9+instanceMatrix[3].xz*vec2(.37,.61);
#endif`)},e.customProgramCacheKey=()=>"varie",Nh.set(i,e),e}var W_=(i,e)=>{for(;i.b[e]>=64;)e=i.b[e]-64;return e},X_=(i,e,t)=>{for(;i.b[t]>=64;)if(t=i.b[t]-64,e.p[t]!==i.b[t]&&i.b[t]>=0)return!1;return!0};var le=(i,e)=>({t:i,...e}),je=(i,e)=>({t:i,c:0,...e}),Pt=(i,e)=>({t:i,c:0,k:e,but:0}),yd=[[5,1],[5,2],[4,2],[5,3],[3,3],[4,3],[3,4],[4,4]],Hn=[[4,3],[4,4],[3,5],[5,3],[4,5]],Oh=[[4,4],[4,5],[5,4],[5,5]],oo=[{id:"echange",u:"bois",tailles:yd,murs:[0,30],p:[[le(5),je(2)],[le(5),le(4)],[le(6),je(3)],[le(5),le(4),je(2)],[le(6),le(4),je(3)]],exige:{absorbe:1,libere:1},coups:[2,6]},{id:"poupees",u:"bois",tailles:[...yd.slice(2),...Hn],murs:[10,35],p:[[le(6),le(4),je(2)],[le(6),le(5),le(4),je(3)],[le(5),le(4),le(3),je(2)],[le(6),le(5),le(3),je(2)],[le(6),le(5),le(4),le(3),je(2)]],but:"poupee",groupes:2,melange:1,exige:{absorbe:2,prof:3},coups:[2,7]},{id:"etroit",u:"bois",tailles:Hn,murs:[15,40],cases:[["234",1,3]],p:[[le(6),le(4),je(2)],[le(5),le(4),je(3)],[le(6),le(5),le(3),je(2)]],exige:{etroit:1,absorbe:2},coups:[3,9]},{id:"ouvertures",u:"cristal",tailles:Hn,murs:[15,40],p:[[le(6,{o:1}),je(3)],[le(6,{o:2}),le(4),je(2)],[le(6,{o:1}),le(5,{o:2}),je(3)],[le(6,{o:2}),le(5,{o:1}),le(3),je(2)]],exige:{ouverture:1,absorbe:1},coups:[2,9]},{id:"formes",u:"cristal",tailles:Hn,murs:[10,35],cases:[["RQH",0,1]],p:[[le(5,{f:[1]}),je(3,{f:[1]}),je(2)],[le(6,{f:[1]}),le(5,{f:[2]}),je(3,{f:[2]}),je(2,{f:[1]})],[le(6,{f:[2]}),le(5,{f:[2]}),le(4,{f:[1]}),je(2)],[le(6,{f:[3]}),le(4,{f:[3]}),je(3)]],exige:{forme:1,absorbe:2},coups:[3,9]},{id:"double",u:"cristal",tailles:Hn,murs:[15,40],p:[[le(6,{n:2}),je(2),je(1)],[le(6,{n:2}),le(4),je(2),je(1)],[le(6,{n:2,o:2}),le(3),je(2),je(1)]],exige:{double:1,absorbe:2},coups:[3,10]},{id:"cle",u:"horlogerie",tailles:Hn,murs:[20,40],cases:[["K",1,2]],p:[[le(5),Pt(2,"cle")],[le(6),le(4),Pt(2,"cle")],[le(6),le(5),je(3),Pt(2,"cle")]],exige:{cle:1,absorbe:1},coups:[2,9]},{id:"poids",u:"horlogerie",tailles:Hn,murs:[15,38],m:[2,3],cases:[["p",1,1],["h",1,2]],p:[[le(5),je(3),je(2)],[le(6),le(5),Pt(3,"lourd")],[le(6),le(4),je(2),Pt(3,"lourd")],[le(6),le(5),le(3),je(2)]],exige:{herse:1,absorbe:1},coups:[3,10]},{id:"platine",u:"horlogerie",tailles:Hn,murs:[15,38],cases:[["t",1,2],["^>v<",0,1]],p:[[le(6,{o:1}),je(3)],[le(6,{o:1}),le(4),je(2)],[le(6,{o:1}),le(5,{o:1}),je(3)]],exige:{tourne:1,ouverture:1,absorbe:1},coups:[2,9]},{id:"maree",u:"bretagne",tailles:[...Hn,...Oh],murs:[10,32],cases:[["~",2,4]],p:[[le(5),Pt(2,"flotte")],[le(6),le(5),Pt(3,"flotte")],[le(6),le(5),je(3),Pt(2,"flotte")]],exige:{prete:1,absorbe:1},coups:[2,9]},{id:"phare",u:"bretagne",tailles:[...Hn,...Oh],murs:[12,35],cases:[["L",1,3]],p:[[le(6),Pt(2,"lumiere")],[le(6),le(4),Pt(2,"lumiere")],[le(6),le(5,{v:1}),Pt(3,"lumiere")],[le(6),le(4,{v:1}),je(3),Pt(2,"lumiere")]],exige:{noir:1,absorbe:1},coups:[2,10]},{id:"tempete",u:"bretagne",tailles:Oh,murs:[12,34],cases:[["o",1,2],["~*K",1,3]],p:[[le(6),Pt(2,"ressort")],[le(6),le(5),Pt(3,"ressort"),Pt(2,"cle")],[le(6),le(4,{v:1}),Pt(3,"flotte"),Pt(2,"ressort")],[le(6,{n:2}),le(5),Pt(2,"ressort"),Pt(1,"flotte")]],exige:{saut:1,absorbe:1},coups:[2,11]}];var Jt={pro:[["5!1!.....!6.0.5.1.f.0.0,3.0.0.1.f.0.0!0.4!4.0!1.1!2!0101010113131313",1],["3!4!#..##.#..#.#!6.0.5.1.f.0.0,5.0.4.1.5.0.0,4.0.3.1.8.0.0,2.0.0.1.f.0.0!7.8.2.5!5.1.8.2!1.1!11!01103233222223212020332222233132321013002130",9],["4!5!~....##p#Kh.#.#.##~.!6.0.5.1.f.0.0,2.0.0.1.f.0.1,3.0.0.1.f.0.2,4.0.0.1.f.0.4!1.2.3.11!4.-1.-1.-1!3.1!11!323222222201010202101013202020303030033232322222221112121313010200000003030302",9]],c:[[["4!1!....!5.0.4.1.f.0.0,2.0.0.1.f.0.0!0.3!3.0!1.1!2!010101131313",1],["5!1!#....!5.0.4.1.f.0.0,4.0.3.1.f.0.0!1.2!2.3!1.1!2!0111",.51],["4!2!##.#....!5.0.4.1.f.0.0,2.0.0.1.f.0.0!5.6!6.2!1.1!2!0110",.61],["5!2!#.##.#....!5.0.4.1.f.0.0,2.0.0.1.f.0.0!7.8!8.9!1.1!2!0111",1.42],["3!3!#........!5.0.4.1.f.0.0,2.0.0.1.f.0.0!6.7!7.4!1.1!2!0110",1.94],["3!3!.....#...!5.0.4.1.f.0.0,2.0.0.1.f.0.0!7.8!8.7!1.1!2!0113",2.02],["4!2!.##.....!5.0.4.1.f.0.0,2.0.0.1.f.0.0!6.5!5.6!1.1!2!0311",2.54],["4!4!#####..........#!5.0.4.1.f.0.0,2.0.0.1.f.0.0!5.6!6.7!1.1!2!0111",2.6],["3!3!.........!5.0.4.1.f.0.0,2.0.0.1.f.0.0!4.1!1.2!1.1!2!0011",2.95],["4!4!#...#..#....#...!5.0.4.1.f.0.0,2.0.0.1.f.0.0!5.1!1.2!1.1!2!0011",2.97],["4!3!....#.##....!5.0.4.1.f.0.0,4.0.3.1.f.0.0!2.1!1.2!1.1!2!0311",3.14],["5!1!...##!5.0.4.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!0.2.1!1.0.2!1.1!4!012313132121",5.94],["5!1!.....!5.0.4.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!1.3.2!2.1.3!1.1!4!012313132121",7.47],["5!1!.....!6.0.5.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!2.0.1!1.2.0!1.1!4!032111112323",7.73],["4!2!.#.....#!5.0.4.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!6.3.2!2.6.3!1.1!4!002213122021",7.79],["4!2!.##.....!5.0.4.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!0.5.4!4.0.5!1.1!4!022013102221",7.86],["4!2!....#.#.!5.0.4.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!2.7.3!3.2.7!1.1!4!012310132122",8.16],["5!2!.......##.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!4.2.3!3.4.2!1.1!4!032111112323",8.5],["5!3!#....#.#.#...##!6.0.5.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!6.2.1!1.6.2!1.1!4!002213122021",9.02],["5!3!......##....###!6.0.5.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!1.5.0!0.1.5!1.1!4!032110112322",9.1]],[["3!3!........#!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!3.4.7!4.64.65!1.1!2!011210",4.06],["3!3!#....#..#!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!7.6.3!6.64.65!1.1!2!031012",2.93],["3!3!##..#....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!2.8.5.6!5.2.65.66!1.1!3!02222323212120201010",6.61],["4!5!...#.#.#.#...#.###..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!4.2.1!0.4.64!1.1!3!0013131220",6.96],["5!3!..##.......##..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!1.8.7!6.1.64!1.1!3!0213131022",8.68],["4!2!#.....#.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!2.5.1.4!1.2.64.66!1.1!4!032223212021101123",8.93],["3!4!....#.#.....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!0.2.11.5!1.64.65.5!1.1!4!012020202323313132131311",9.74],["4!2!.#.#...#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!5.0.2.4!6.64.4.65!1.1!5!1211113333222323313101",9.86],["3!3!.#..#....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!5.7.0.6!8.64.65.6!1.1!4!022222212120323333111012",10.48],["3!3!..#.##..#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!6.0.1.65!3.64.65.1!1.1!5!0031232222303031121210",11.39],["4!2!###.....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!7.3.5.65!3.6.64.65!1.1!5!12133130212120323300",11.5],["4!3!#...#.#.#..#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!5.9.2.65!1.64.9.65!1.1!5!10103232232222303000",12.47],["4!3!###..#.....#!5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!7.10.9.65!10.64.7.65!1.1!5!0333212021333202",12.85],["3!4!..##...#....!5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!5.6.0.10!11.5.64.65!1.1!6!02121111101032322122212222303002",13.15],["3!3!###.#....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!7.3.5.6.8!7.64.3.65.66!1.1!6!12313133333022232320323131434340111113",13.82],["3!3!....#..##!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!3.0.5.6.2!6.64.65.1.66!1.1!6!0220232322404130303143421212",14],["4!3!##...#.#...#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!4.8.2.3.65!10.64.65.9.66!1.1!6!02010110404133323233414040101212",14.94],["3!3!.#....###!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!5.2.0.3.4!4.0.64.66.65!1.1!7!3133300002031310223131434340212123",15.06],["4!2!.#.....#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!0.2.4.66.67!2.64.65.6.66!1.1!7!020101202133323341404100111331",15.74],["3!4!..#.#..#....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!5.1.64.3!1.0.64.65!1.1!7!132222232320202021020203030000001233320110",16.18]],[["4!3!4...#.3..2..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!5.1.8!1.5.2!1.1!3!001221202021",6.64],["4!3!.###..#.#4..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!11.5.10!10.11.5!1.1!4!0321121111232320",7.88],["4!3!43...#.#.4.#!5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!6.8.10!10.6.8!1.1!4!0220111110222323",8.28],["4!3!##3.#...#2..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!5.3.7!7.5.3!1.1!4!0112131321202101",8.44],["4!3!4....2.#..##!5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!2.4.1!1.2.4!1.1!4!0321101111232322",8.45],["3!5!###....#.4.#4.#!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!5.10.4!4.5.3!1.1!4!032113101011112323",8.72],["3!5!4...##...#.##.#!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!7.2.6!6.7.3!1.1!4!032113131212112320",8.74],["4!4!##..#..#4.##.4.4!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!6.12.5!5.6.9!1.1!4!0321101110112322",8.92],["4!3!...3#4...4..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!10.1.6!1.6.10!1.1!4!00001211222203",8.93],["4!3!44.2#.#...##!5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.0.1.f.0.0!8.2.9!9.8.5!1.1!4!0123131212132120",9.3],["3!5!...##4#..#.##.#!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!10.2.7!7.10.8!1.1!4!0022121213122021",10],["4!3!###..##2....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!11.8.10.4!9.10.8.3!1.1!5!03032320222121111123233131313030",10.09],["4!4!###..##3....##.#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!9.11.10.3!10.9.11.8!1.1!5!012120202222232313132121333333",11.05],["4!3!.###.##....2!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!10.8.9.4!9.10.8.7!1.1!5!0323202221211111232331313130",11.63],["4!3!4###....24#.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!4.11.5.7!6.5.7.11!1.1!5!01012322101313313132202121",11.98],["5!3!###3.#...#3.#4.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!8.6.7.11!7.8.6.4!1.1!5!0323222021211111232331313031",12.04],["5!3!#.....2##....#3!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!2.4.3.9!3.2.4.11!1.1!5!012122202323131321213333333232",12.25],["4!3!###.4....2.#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!7.5.6.8!6.7.5.3!1.1!5!032323222021212111112323313130",12.3],["4!3!...3.#..#.3#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!2.0.1.4!1.2.0.7!1.1!5!0323222021211111232331313132",12.72],["3!5!#.....4#.#.44..!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!2.8.5.10!5.2.8.1!1.1!5!022222232120202010102222303033",13.28]],[["3!5!..#.##.#.....##!6.0.5.1.1.0.0,3.0.0.1.f.0.0!12.9!9.6!1.1!2!0010",1.33],["3!5!####.##..##....!6.0.5.1.8.0.0,3.0.0.1.f.0.0!8.4!14.13!1.1!3!1211020213",5.1],["4!3!#...#.#.##..!6.0.5.1.a.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!3.7.2!2.1.3!1.1!4!03211013132121",7.94],["4!4!#...##....#.#...!6.0.5.1.1.0.0,3.0.0.1.f.0.0!13.9!14.15!1.1!4!00020101100312",8.03],["3!5!.#.....##...#..!6.0.5.1.8.0.0,3.0.0.1.f.0.0!4.3!13.9!1.1!3!030202011302",8.1],["4!3!.#.#....##..!6.0.5.1.a.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!6.4.5!5.6.4!1.1!4!032111112323",8.81],["4!3!#.###.#.#...!6.0.5.1.a.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!11.5.9!5.10.1!1.1!5!0312111123232020030013",9.63],["5!3!##......#..#..#!6.0.5.1.a.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!2.64.65!5.6.10!1.1!5!011123232223232201030302030311",10.63],["4!3!.....###...#!6.0.5.1.2.0.0,5.0.4.1.a.0.0,3.0.0.1.f.0.0!4.9.1!8.0.9!1.1!6!0201030000112302021321",13.28],["5!3!..###.##......#!6.0.5.1.5.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!9.10.11!8.9.13!1.1!6!11111103021011230022",13.55],["4!5!#.....#..#...#.#.###!6.0.5.1.a.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!10.14.11!11.7.14!1.1!6!0110232203111001",14.07],["3!5!....#..#...####!6.0.5.1.4.0.0,5.0.4.1.5.0.0,3.0.0.1.f.0.0!3.8.2!2.0.5!1.1!7!10101200010102000303122001011022",15],["5!3!###.#......##.#!6.0.5.1.a.0.0,5.0.4.1.2.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!10.6.7.5!7.10.8.6!1.1!7!11111031313131000101121313132121212123123333",15.61],["5!3!.#....#.#....##!6.0.5.1.5.0.0,5.0.4.1.1.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!0.10.12.5!5.11.0.10!1.1!7!0220111110121313302020113232",15.88],["4!3!......##...#!6.0.5.1.5.0.0,5.0.4.1.4.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!10.64.65.66!1.10.9.2!1.1!7!0300102222231212112130303100",16.09],["4!3!..###.#.#...!6.0.5.1.a.0.0,5.0.4.1.4.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!9.5.10.11!10.11.7.1!1.1!8!012123231211111022333330301213131022212120121111",16.72],["4!3!.....##.###.!6.0.5.1.a.0.0,5.0.4.1.1.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!2.7.1.0!1.0.4.11!1.1!8!032321212110131313122031313132321011111112202323232210131313",16.8],["4!3!..#..##.....!6.0.5.1.a.0.0,5.0.4.1.8.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!8.10.0.1!9.8.4.11!1.1!8!01212322222121131310101123323231313113121211112323201313",17.4],["4!3!...#.#....##!6.0.5.1.5.0.0,5.0.4.1.1.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!8.7.4.1!1.4.0.2!1.1!9!0020212113101313121220203131222200011020",18.73],["5!3!....#.##...###.!6.0.5.1.a.0.0,5.0.4.1.4.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!0.1.14.3!5.3.2.8!1.1!9!0120232022111112101313132230111111202121030232",19]],[["5!3!#...#..#......#!5.1.4.1.f.0.0,3.1.0.1.f.0.0,2.0.0.1.f.0.0!11.6.1!6.11.5!1.1!3!00122223",7.15],["4!3!.H.#...##..#!5.1.4.1.f.0.0,3.1.0.1.f.0.0,2.0.0.1.f.0.0!4.6.5!6.5.4!1.1!4!01230113",8.35],["3!5!###...H.#.....#!5.1.4.1.f.0.0,3.1.0.1.f.0.0,2.0.0.1.f.0.0!7.10.13!13.7.10!1.1!4!02100220",8.95],["3!5!....#...#...H##!5.1.4.1.f.0.0,3.1.0.1.f.0.0,2.0.0.1.f.0.0!3.6.7!7.3.6!1.1!4!02100123",9.14],["5!3!##...##R##.....!5.1.4.1.f.0.0,3.1.0.1.f.0.0,2.0.0.1.f.0.0!12.10.11!11.12.10!1.1!5!2120030301111122232313",9.63],["5!3!.Q..##......#..!5.1.4.1.f.0.0,3.1.0.1.f.0.0,2.0.0.1.f.0.0!11.6.2!6.2.0!1.1!5!0000122323021011",11.01],["4!4!....Q....#...###!5.1.4.1.f.0.0,3.1.0.1.f.0.0,2.0.0.1.f.0.0!0.64.5!1.5.8!1.1!5!02102322000112",12.7],["5!3!#.####.#R......!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!9.13.14.6!6.12.11.1!1.1!6!131310232323230203030300121121333030",13.87],["4!4!##..##..#H#.....!6.1.5.1.f.0.0,5.2.4.1.f.0.0,3.2.0.1.f.0.0,2.1.0.1.f.0.0!6.11.3.7!11.7.6.15!1.1!6!010310100102122332",14.42],["4!3!.....##.....!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!3.11.10.7!10.7.3.11!1.1!6!0223232020212121323333020311103131",14.93],["3!5!...#Q##.#..#..#!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!10.7.1.13!7.13.10.1!1.1!7!22303030300002022222230000121221",15.25],["4!4!#...###.....###.!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!3.11.7.2!7.2.3.11!1.1!7!122223020202101010132120200000313232",15.96],["4!4!....#.###...###.!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!1.5.3.0!2.0.1.3!1.1!7!02232323000121221313203131",15.97],["4!3!H....#..#..#!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!4.64.6.66!2.6.1.4!1.1!7!00113033333201010120230312",15.99],["4!3!###.#.#.....!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!10.7.3.11!11.9.10.7!1.1!8!030012131310222223232302010113131032313130212112",16.73],["4!3!.....#.#.#.#!6.1.5.1.f.0.0,5.2.4.1.f.0.0,3.2.0.1.f.0.0,2.1.0.1.f.0.0!1.2.10.6!2.1.6.10!1.1!8!11010213130001202023333232212203",16.79],["4!3!.#.....###..!6.1.5.1.f.0.0,5.2.4.1.f.0.0,3.2.0.1.f.0.0,2.1.0.1.f.0.0!3.2.5.6!5.6.11.10!1.1!8!32121303020211100003222221313212",16.8],["3!5!....Q.#....#.##!6.1.5.1.f.0.0,5.2.4.1.f.0.0,3.2.0.1.f.0.0,2.1.0.1.f.0.0!9.12.10.7!10.7.8.9!1.1!8!302021010000101110110202132133",17.6],["4!3!#H....###..#!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!3.5.9.2!9.4.5.10!1.1!9!101120230303020201131010212212132003313231",17.82],["3!5!#....#.#...Q.##!6.2.5.1.f.0.0,5.2.4.1.f.0.0,4.1.3.1.f.0.0,2.0.0.1.f.0.0!6.3.4.9!10.6.9.8!1.1!9!310002020223222221210000302323220201131020",18.93]],[["4!3!#...#.###..#!6.0.2.2.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!2.5.1!5.1.9!1.1!3!03021022",5.97],["4!3!#..#..###..#!6.0.2.2.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!4.5.9!9.10.5!1.1!3!01021120",6],["5!3!..#.#.##......#!6.0.2.2.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!10.0.5!0.1.10!1.1!3!0000112222",6.3],["4!4!##..###..#.....#!6.0.2.2.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!11.7.3!3.2.7!1.1!3!00001322",6.56],["4!3!#...#.###..#!6.0.2.2.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!5.2.1!2.1.3!1.1!3!00011321",7.65],["4!4!....#.##.....#.#!6.0.2.2.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!0.1.2!2.3.1!1.1!3!01011123",8.51],["4!3!.....#.#.#.#!6.0.2.2.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!2.6.65.64!6.2.10.3!1.1!6!01101303021122223031",14.21],["4!3!......#.#.#.!6.0.2.2.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!5.2.3.11!1.3.11.7!1.1!6!002323303033332121222231313211",14.64],["4!3!....#.###..#!6.0.2.2.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!10.9.1.5!1.5.0.2!1.1!7!2110101303000001111203303123",15.24],["4!3!...###..###.!6.0.2.2.5.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!1.6.2.11!0.2.11.7!1.1!8!101201203033302221223231030310",15.46],["4!3!..##.###...#!6.0.2.2.5.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!9.8.65.64!10.4.9.8!1.1!8!100322303020010122213232",15.62],["4!3!#..##.#.#...!6.0.2.2.a.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!10.9.1.5!7.11.10.9!1.1!8!3231222221333023010011112332",16.28],["4!3!......#...#.!6.0.2.2.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!11.7.1.3!1.2.5.0!1.1!7!22101313130000030302111100333322",16.37],["4!3!.....#....#.!6.0.2.2.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!9.1.2.8!2.4.1.0!1.1!7!11110300000101021313131200202121333323",16.4],["4!3!....###.....!6.0.2.2.5.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!1.2.3.10!2.7.11.3!1.1!8!11120101203130302222320330",16.83],["4!3!.....###.###!6.0.2.2.a.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!4.1.0.2!8.0.2.1!1.1!9!13110023333321213102021331",17.16],["5!3!..####.####....!6.0.2.2.5.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!14.11.1.6!13.6.12.11!1.1!9!10030303322222303020010122213232",17.61],["3!5!....#..#..#.##.!6.0.2.2.a.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!6.3.8.1!9.1.3.0!1.1!9!10110000332020232331312102020223223333",18.73],["4!3!###.###.....!6.0.2.2.a.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!7.11.8.9!3.7.11.10!1.1!10!1313110231212121333323000011102231",18.76],["5!3!##...##.#.##.#.!6.0.2.2.a.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0,1.0.0.1.f.0.0!7.2.4.14!12.7.3.2!1.1!10!111113002330303333212131020213122330",19.23]],[["5!3!#....##...#.K..!5.0.4.1.f.0.0,2.0.0.1.f.0.1!7.11!11.-1!1.1!2!110203",4.26],["4!3!#..###K....#!5.0.4.1.f.0.0,2.0.0.1.f.0.1!7.2!2.-1!1.1!2!120300",1.31],["3!5!#.##...K.K.#...!5.0.4.1.f.0.0,2.0.0.1.f.0.1!6.8!4.-1!1.1!2!130100",1.47],["4!5!##..##K##.....#..#K.!5.0.4.1.f.0.0,2.0.0.1.f.0.1!2.10!10.-1!1.1!2!100202",3.45],["4!4!#.#.#K..#...#.#.!5.0.4.1.f.0.0,2.0.0.1.f.0.1!6.1!1.-1!1.1!2!120300",3.79],["5!3!..####..#.#..K.!5.0.4.1.f.0.0,2.0.0.1.f.0.1!12.14!14.-1!1.1!2!130101",3.89],["5!3!#K.....##..###K!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.1!2.4.6!3.6.-1!1.1!3!012021212122222020232313131312",5.35],["4!3!..#.#KK.#.#.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.1!9.64.65!1.9.-1!1.1!3!1000001212",5.76],["4!4!#..K.#.#.K.###.#!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.1!10.2.8!6.8.-1!1.1!3!00212120202123222212121313",5.97],["3!5!#####.##KK..#..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.1!14.11.10!5.14.-1!1.1!3!0013111012120000",7.35],["3!5!..#K....##...K.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.1!10.4.12!7.12.-1!1.1!3!00212020202321222212121213",7.57],["3!5!######.#..#...K!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!6.64.65.11!8.11.9.-1!1.1!6!020211232032330101000012",13.41],["4!3!#.K.###.##..!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!1.7.10.11!10.11.7.-1!1.1!7!121010131112120101023030131102031120",14.52],["4!3!K.##.#.....#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!1.9.7.10!7.6.10.-1!1.1!7!1113131010121211111003020201013233111300011322",15.38],["4!3!K..#.##.....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!2.1.9.4!7.11.1.-1!1.1!7!3031030302103131232020210002020101010012",15.61],["4!3!K..K.#.#.#.#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!1.2.6.10!2.4.8.-1!1.1!7!01121013303031212233333331313120232322221312",15.65],["4!3!#.K#.#.#...K!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!8.4.10.9!6.10.1.-1!1.1!7!12111310010100121111111313222131303032323333111113202023",15.82],["4!3!#...#K###.K.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!3.11.2.9!11.3.1.-1!1.1!8!0303212131333030310202010113131010113332112323",16.46],["5!3!K.#...###K.....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!14.1.13.5!1.14.12.-1!1.1!8!0303030321213032323100000113121211331111112323",16.75],["3!5!#.#.K#.#..#....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.1!8.1.11.3!1.8.14.-1!1.1!8!020203030000222231333232000100121312123012111110102222",17.36]],[["4!3!.h..h..p.#..!5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.0!2.8.3!3.0.2!2.3!4!010210100023",9.66],["3!5!#h#..#.h..#.p#.!5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.0!6.4.9!9.8.6!2.3!4!020212110020",7.85],["5!3!.h..#...p.#####!5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.0!6.2.7!7.0.2!2.3!4!010113130320",10.4],["4!3!..#.ph....#.!5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.0!0.1.6!6.0.7!2.3!5!0103022310010121",11.42],["5!3!...#.h.h.p###..!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.4!8.4.2!2.1.-1!2.3!5!01000222131303030013",11.8],["4!5!#..##...h##...ph..#.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.4!12.16.7!11.7.-1!2.3!5!02000101222211010010",11.96],["3!5!.h.#.h#p...##..!5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.0!9.10.0!0.8.2!2.3!6!0100211100002103",13.38],["3!5!#...#..#.h.p.#.!5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.0!14.64.8!6.3.14!2.3!6!1013000002132203030010",13.55],["4!3!..###hp.h.#.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,3.0.0.1.f.0.4!11.1.9.7!1.9.7.-1!2.3!7!0003123330031220212100",15.08],["4!3!#..#.h#..ph.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,3.0.0.1.f.0.4!11.8.4.1!1.2.11.-1!2.3!7!101211033221211003000011",15.23],["4!5!...#p###.h..#.#h##..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,3.0.0.1.f.0.4!1.2.0.13!13.10.8.-1!2.3!7!0302021313122001121111232302",16.29],["4!3!.#.#.#h#ph..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,3.0.0.1.f.0.4!0.11.10.4!11.10.0.-1!2.3!8!0202131321203131312223232020333301010113",16.67],["4!3!...#h###p...!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!11.1.10.0!10.11.0.9!2.3!8!0303031312213231312320201211111101013333",17.09],["4!3!.h.p.#.#..##!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!2.64.65.66!8.4.2.0!2.3!8!1103131313212133330302021030",17.21],["4!3!#..hp.#..#.h!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!5.10.8.7!1.5.7.2!2.3!8!03020011101001002133333221221313123031",17.32],["3!5!h.#.##.##p#..h.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,3.0.0.1.f.0.4!11.14.1.6!3.1.12.-1!2.3!9!02321323323131300303000000102222222211",18.36],["4!3!h..#.#.p..##!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!2.4.6.8!9.8.4.2!2.3!9!0201100300032322222030313120030202011320",18.74],["4!3!p..h.##.#.h.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!4.7.1.11!9.2.7.1!2.3!9!00010310010121222220202323230102020303111110102121212230333313",18.94],["5!3!#h..#h.#.#.#p.#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.2.1.f.0.0,2.0.0.1.f.0.0!10.8.13.6!3.10.6.2!2.3!10!121300010032331110101313122321202121222223131221202023232230010133",20.5],["3!5!..h.#..#h#.p#..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0,3.0.0.1.f.0.4!13.10.14.5!1.0.5.-1!2.3!10!0001321032332020000031000313212122",20.57]],[["4!3!##>#t.....t.!6.0.5.1.4.0.0,3.0.0.1.f.0.0!11.9!9.8!1.1!2!030313",3.8],["3!5!>.t#.##.#....##!6.0.5.1.2.0.0,3.0.0.1.f.0.0!4.1!1.4!1.1!3!1100010312",5.9],["5!3!#..t#...>.##t##!6.0.5.1.2.0.0,3.0.0.1.f.0.0!7.9!2.7!1.1!4!0113000312",7.55],["4!3!..##.vt.##.t!6.0.5.1.2.0.0,3.0.0.1.f.0.0!1.7!0.1!1.1!4!021313000311",7.75],["3!5!.##...tt##..###!6.0.5.1.1.0.0,3.0.0.1.f.0.0!11.10!10.11!1.1!3!1003000211",8.33],["4!3!....##^#.t..!6.0.5.1.1.0.0,3.0.0.1.f.0.0!11.2!10.11!1.1!4!03001202030111",8.44],["5!3!##...#..#t###..!6.0.5.1.4.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!2.4.7!4.3.14!1.1!5!12020001012222020013",12.23],["4!3!..^#t#..#..t!6.0.5.1.8.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!7.1.6!10.6.0!1.1!5!03002323110201020310",12.42],["3!5!.#.^#....t.#..t!6.0.5.1.1.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!6.7.0!0.6.8!1.1!6!00220202002121000013",13.37],["4!3!...#.#<.t.##!6.0.5.1.4.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!0.7.4!4.9.7!1.1!6!02000101132221100303021211",13.92],["4!3!t..#t#...##.!6.0.5.1.8.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!7.11.2!2.1.6!1.1!6!220300030301031013101321212201030103010113",14.04],["4!3!###..<..#.t.!6.0.5.1.8.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!7.4.6!6.11.4!1.1!7!03032311011323121111",15.44],["4!4!#t..###.##..#..#!6.0.5.1.4.0.0,5.0.4.1.1.0.0,3.0.0.1.f.0.0!3.10.11!11.2.10!1.1!7!20111010030301011321020223",15.88],["5!3!#..##.#<.....t#!6.0.5.1.1.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!8.1.2!11.5.12!1.1!7!0311120203031022010101030321",16.12],["5!3!.###t.#.#...t>.!6.0.5.1.1.0.0,5.0.4.1.4.0.0,3.0.0.1.f.0.0!11.14.9!7.10.11!1.1!7!010113030012101211222313101210121012131321",16.56],["4!3!#...t.#.#>..!6.0.5.1.1.0.0,5.0.4.1.4.0.0,3.0.0.1.f.0.0!3.10.2!1.11.10!1.1!8!02210003030211101013132000020301001111121223",16.96],["5!3!.##...t.vt.##.#!6.0.5.1.8.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!3.5.7!7.13.3!1.1!8!02111111010003021003122012",17.72],["3!5!..##<...tt##...!6.0.5.1.8.0.0,5.0.4.1.2.0.0,3.0.0.1.f.0.0!7.1.0!6.13.12!1.1!8!010003120102000200020013212203010200020002030312101210121012121123",18.16],["4!3!###tt##....>!6.0.5.1.1.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.0!10.7.8!9.8.10!1.1!9!20030300020002000200020101012012030303000211210103000200020113",18.27],["5!3!t<..##.#t...###!6.0.5.1.8.0.0,5.0.4.1.1.0.0,3.0.0.1.f.0.0!9.6.3!6.3.11!1.1!9!03000200020003032210010112101210121012200303021022",19.66]],[["4!4!.#.#..~.~~~#.#..!5.0.4.1.f.0.0,2.0.0.1.f.0.2!7.4!12.-1!1.1!2!1111110302030302",3.95],["4!3!~~~.~....###!5.0.4.1.f.0.0,2.0.0.1.f.0.2!8.5!3.-1!1.1!2!13120000010101",3.17],["3!5!#.~.#.~~~#..#.#!5.0.4.1.f.0.0,2.0.0.1.f.0.2!1.11!3.-1!1.1!2!10101013010202030300",3.83],["3!5!.#.~~..~#.~...#!5.0.4.1.f.0.0,2.0.0.1.f.0.2!13.11!0.-1!1.1!2!13120000000300",4.21],["5!3!.~..#.~###.~~..!5.0.4.1.f.0.0,2.0.0.1.f.0.2!0.2!13.-1!1.1!2!13130102020101",4.35],["4!4!.#.#~~~#..~..#..!5.0.4.1.f.0.0,2.0.0.1.f.0.2!11.9!0.-1!1.1!2!11110300030300",4.46],["4!4!.##.~..~#~##...#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.2!12.3.13!3.5.-1!1.1!5!010000012120121313210100",11.62],["4!4!..~..#..~#~.~.##!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.2!6.0.7!13.6.-1!1.1!5!010003032311111220230302020201",12.03],["4!3!.~~..##.~..#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.2!3.4.7!9.0.-1!1.1!6!0200030303220210220201",12.87],["4!5!#.~.~.#..#..~#~..##.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.2!7.5.3!16.1.-1!1.1!6!0003032202102203020202",13.98],["5!4!~..~#.##~....#..~#..!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.2!10.2.5!9.1.-1!1.1!6!00000121011321010201",14.04],["5!3!~.###~#..~.~.#.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!10.1.7.12!7.8.12.-1!1.1!7!333330303113121211113333101101010032332322",14.23],["5!3!.~..~~~#...###.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!0.3.2.10!8.10.3.-1!1.1!7!212230300101311313121312010220",15.39],["3!5!~~.~#..##.~.###!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!9.5.2.6!2.6.5.-1!1.1!8!001022303031311313121212300000010110",15.6],["3!5!....~#.#.~~.#..!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!0.11.3.1!11.3.6.-1!1.1!7!0202202032333232313113131010320201012222",15.88],["4!5!.#.#..~..#.~#.#..~..!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!19.15.4.16!4.8.5.-1!1.1!7!121320313131000000030303313131323211101010131313122221",16.11],["4!3!..~.#~#...#.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!8.3.7.1!11.9.3.-1!1.1!8!12223232010000010132101313121202022020",16.41],["4!4!.#.#.#...~#.#.~.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!4.11.8.13!15.0.4.-1!1.1!8!022020313112131310131032010201011022",16.91],["4!3!...~.##.##~.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!4.2.0.1!11.7.2.-1!1.1!9!131111121200010123303033010221300210",17.69],["4!4!~..~##~#.#.#..~#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.0,2.0.0.1.f.0.2!8.13.12.10!2.10.13.-1!1.1!9!323311101010130201233132323233010000002133111212",17.8]],[["4!4!##..#LL#.L...#.#!6.0.5.1.f.0.0,2.0.0.1.f.0.8!10.3!2.-1!1.1!2!130000",2.96],["4!4!#...#L.#..##...#!6.0.5.1.f.0.0,2.0.0.1.f.0.8!1.8!9.-1!1.1!2!110202",3.3],["5!4!###L#....#..#L..###.!6.0.5.1.f.0.0,2.0.0.1.f.0.8!8.19!14.-1!1.1!2!100201",3.43],["4!5!......#..##.#L.L#..L!6.0.5.1.f.0.0,2.0.0.1.f.0.8!11.18!14.-1!1.1!2!100203",3.62],["3!5!.##.##.##LL.L#.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!11.3.14!3.6.-1!1.1!4!0200030300200012",8.25],["4!3!L.L#.#.L..#.!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!4.11.6!11.6.-1!1.1!5!10131013131212200001010201022023201010111112",9.94],["3!5!.#L.L.##..L.#..!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!9.0.14!0.3.-1!1.1!5!20010100000303200012",11.71],["5!3!.L#...#L.#..L##!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!0.11.10!4.3.-1!1.1!6!13111110112302020101002101000113",11.8],["4!3!#.L..L#..#.L!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!10.1.7!8.4.-1!1.1!6!010000032303121302030210",13.01],["4!3!L..L.##..L.#!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!7.8.4!10.4.-1!1.1!6!1012111123232020000303030202012101131310",13.22],["5!4!...L.L###L.##...####!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!15.1.14!13.4.-1!1.1!7!00202023232313121212200000010101010202032120202323232310101011111111",15.07],["4!5!#.L...#L.#..L###..##!6.0.5.1.f.0.0,4.0.3.1.f.0.0,2.0.0.1.f.0.8!17.1.10!10.3.-1!1.1!7!21202011111212202023232223030000000100010102200203111010",15.33],["4!4!...L.#L...#L.##.!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!7.1.15.9!4.0.8.-1!1.1!8!131212111310100003030302101111112020131313202323323231232222",17.19],["4!4!#..#...#L##...L.!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!5.6.15.13!13.15.12.-1!1.1!8!33303031310103030202011133331123233023",17.29],["4!5!#.L.#.#.L##..##..L..!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!11.1.16.3!16.12.19.-1!1.1!8!02020311111212121213133131131003032221213021",17.68],["5!3!#..L...##.L#..L!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!5.6.2.1!12.13.9.-1!1.1!9!212122101111112223230100010101020213313030212120030311",18.62],["4!4!#.L...#..#.L.#.#!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!5.4.7.1!7.14.3.-1!1.1!9!1110111122230001010212303013122021203320",18.73],["4!4!.#....#L#.#.#L..!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!0.3.15.5!14.4.9.-1!1.1!9!02010202012031202023121212131310101331323231312122223333303022232320",18.77],["4!3!#..L.##..L.L!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!7.4.2.1!2.1.10.-1!1.1!10!0003212231312223323212111123231110101313313132322121",19.44],["4!4!..L#.#..#.#....L!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.0,2.0.0.1.f.0.8!12.0.13.9!6.7.0.-1!1.1!10!01230002010100000330111112112121212033303333202320233223",20.95]],[["4!4!~#....~....o..o.!6.0.5.1.f.0.0,2.0.0.1.f.0.16!15.13!7.-1!1.1!2!1100",2.28],["4!4!oK#.#.#*.o..K###!6.0.5.1.f.0.0,2.0.0.1.f.0.16!8.10!10.-1!1.1!2!1301",-.12],["4!4!.##.**o.#..o..#.!6.0.5.1.f.0.0,2.0.0.1.f.0.16!15.7!9.-1!1.1!4!120003100102",6.81],["4!5!.o.#.....o##~*.##.##!6.0.5.1.f.0.0,2.0.0.1.f.0.16!5.17!14.-1!1.1!4!1002100001",7.93],["5!4!.##*#..#*.#.o..#o...!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!11.0.13.6!5.13.-1.-1!1.1!5!121133232012110003",12.22],["4!4!o.K#.......o###.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!7.15.5.10!15.10.-1.-1!1.1!5!2121221013210212",13.94],["4!4!o#..~.#o..#.....!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!3.15.14.2!11.2.-1.-1!1.1!6!212020022210102213",14.29],["4!5!#..#.o#...#K.....#~o!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!9.64.65.2!2.9.-1.-1!1.1!6!122000102201",14.36],["4!4!##..#.K~oo..#..~!6.0.5.1.f.0.0,4.0.3.1.f.1.0,3.0.0.1.f.0.2,2.0.0.1.f.0.16!13.2.10.11!3.5.-1.-1!1.1!7!0100023321202020111212121313212120111012131000010000",14.96],["4!4!.#...K.###o~.*.#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!3.14.0.4!12.3.-1.-1!1.1!7!0302313130222121221013210203111011",15.38],["4!4!**o..#....##o..#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!13.3.7.9!6.7.-1.-1!1.1!7!0003000001333212101313210102032120231112",15.76],["4!4!.o...~.#o##...~.!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!6.4.3.12!13.2.-1.-1!1.1!8!00010303221011233102022001",15.87],["4!5!....###.~..o#.o.##.#!6.0.5.1.f.0.0,5.0.4.1.f.0.0,3.0.0.1.f.0.16,2.0.0.1.f.0.1!0.18.7.3!18.10.-1.-1!1.1!8!010101330202030001221013210211",17.04],["4!4!..o.#.K~.#...*o.!6.0.2.2.f.0.0,5.0.4.1.f.0.0,2.0.0.1.f.0.16,1.0.0.1.f.0.2!11.1.65.64!3.12.-1.-1!1.1!9!001122222202033130301212331213010000",18.36],["5!4!##.##...K.##.o...o.~!6.0.2.2.f.0.0,5.0.4.1.f.0.0,2.0.0.1.f.0.16,1.0.0.1.f.0.2!2.9.6.12!14.16.-1.-1!1.1!9!0203010201300312121331300102230013",18.59],["5!4!o......#K.~#~.#.o...!6.0.2.2.f.0.0,5.0.4.1.f.0.0,2.0.0.1.f.0.16,1.0.0.1.f.0.2!5.6.1.2!18.17.-1.-1!1.1!9!222333323302023030010113121230232311",18.95],["4!5!#.#...#~#o.o..#.#~..!6.0.2.2.f.0.0,5.0.4.1.f.0.0,2.0.0.1.f.0.16,1.0.0.1.f.0.2!18.19.15.13!3.5.-1.-1!1.1!10!222332310300033132311313103321102201020101000000",19.61],["4!5!..##.##.....K~~o.o.#!6.0.2.2.f.0.0,5.0.4.1.f.0.0,2.0.0.1.f.0.16,1.0.0.1.f.0.2!16.9.18.4!18.16.-1.-1!1.1!10!23323131323201000033121112303002221302",20.72],["4!4!...#..oo~#*.#.~#!6.0.2.2.f.0.0,5.0.4.1.f.0.0,2.0.0.1.f.0.16,1.0.0.1.f.0.2!11.1.5.2!2.13.-1.-1!1.1!11!333320212231310300022000011112213312130300",21.52],["5!4!##.#.~K..o..o#.#..~.!6.0.2.2.f.0.0,5.0.4.1.f.0.0,2.0.0.1.f.0.16,1.0.0.1.f.0.2!11.7.19.16!14.4.-1.-1!1.1!11!020101010303032120122331111110323333010101201000",21.97]]]};var Bh="absorb",Md={v:1,r:{l:null,mus:.4,eff:.85,vib:1,calme:0},faits:{},parties:{},dernier:null,st:{niv:0,coups:0,abs:0,prof:0},inf:{d:2,m:-1,n:0},zen:{n:0},intro:0,vu:{}},he;try{he=JSON.parse(localStorage.getItem(Bh))}catch{}he={...structuredClone(Md),...he||{}};for(let i of["r","st","inf","zen"])he[i]={...Md[i],...he[i]};he.r.l||=/^fr/i.test(navigator.language||"fr")?"fr":"en";he.vu.mv||(he.vu.mv=1,matchMedia("(prefers-reduced-motion:reduce)").matches&&(he.r.calme=1));function di(){let i=Object.keys(he.parties);if(i.length>30)for(let e of i.sort((t,n)=>he.parties[t].q-he.parties[n].q).slice(0,i.length-30))delete he.parties[e];try{localStorage.setItem(Bh,JSON.stringify(he))}catch{}}var Sd=()=>{try{localStorage.removeItem(Bh)}catch{}};var Y_={jouer:["Jouer","Play"],continuer:["Continuer","Continue"],aventure:["Aventure","Adventure"],infini:["Infini","Endless"],zen:["Zen","Zen"],jour:["D\xE9fis du jour","Daily"],contempler:["Contempler","Watch"],reglages:["R\xE9glages","Settings"],autres:["Autres jeux","More games"],slogan:["Parfois, la solution se trouve \xE0 l\u2019int\xE9rieur.","Sometimes, the answer is inside."],trois:["Les trois coffrets","The three caskets"],niveau:["Niveau","Level"],coup:["coup","move"],coups:["coups","moves"],mini:["minimum","best possible"],record:["record","best"],suivant:["Suivant","Next"],rejouer:["Rejouer","Replay"],indice:["Indice","Hint"],annuler:["Annuler","Undo"],retablir:["R\xE9tablir","Redo"],recommencer:["Recommencer","Restart"],retour:["Retour","Back"],creer:["Cr\xE9er","Create"],difficulte:["Difficult\xE9","Difficulty"],mecanisme:["M\xE9canisme","Mechanism"],surprise:["Surprise","Surprise"],musique:["Musique","Music"],effets:["Effets","Effects"],vib:["Vibrations","Vibration"],calme:["Moins d\u2019animations","Fewer animations"],langue:["Langue","Language"],effacer:["Effacer ma progression","Erase my progress"],sur:["Tout effacer ?","Erase everything?"],oui:["Effacer","Erase"],non:["Garder","Keep"],impasse:["Impasse","Dead end"],encore:["Encore un essai\u2026","One more try\u2026"],accessible:["Accessible","Easy"],strategique:["Strat\xE9gique","Strategic"],expert:["Expert","Expert"],aujourdhui:["Aujourd\u2019hui","Today"],medailles:[["Bronze","Argent","Or","Diamant"],["Bronze","Silver","Gold","Diamond"]],combos:[["","","","TRIPLE ABSORB","DEEP ABSORB","MASTER ABSORB","ABSORB INFINITY"],["","","","TRIPLE ABSORB","DEEP ABSORB","MASTER ABSORB","ABSORB INFINITY"]],chap:[["Changer de place","Poup\xE9es russes","Passages \xE9troits","Ouvertures","Formes","Double fond","La cl\xE9","Le poids","La platine","La mar\xE9e","Le phare","La temp\xEAte"],["Trading places","Nesting dolls","Tight squeeze","Openings","Shapes","Two chambers","The key","The weight","The turntable","The tide","The lighthouse","The storm"]],univ:[{bois:"Atelier de bois",cristal:"Palais de cristal",horlogerie:"Horlogerie",bretagne:"Terres de Bretagne"},{bois:"Wood workshop",cristal:"Crystal palace",horlogerie:"Clockmaker",bretagne:"Shores of Brittany"}],raison:[{fosse:"Il faut un ressort",taille:"Trop grande",pareil:"M\xEAme taille",pleine:"Pi\xE8ce pleine",forme:"Forme diff\xE9rente",occupee:"D\xE9j\xE0 occup\xE9e",ferme:"Ferm\xE9 de ce c\xF4t\xE9",profond:"Enferm\xE9e",etroit:"Trop \xE9troit",filtre:"Autre forme",sens:"Sens unique",eau:"Il faut flotter",serrure:"Il faut la cl\xE9",herse:"Plaque \xE0 enfoncer",coule:"Elle coulerait",noir:"Il faut de la lumi\xE8re"},{fosse:"Needs a spring",taille:"Too big",pareil:"Same size",pleine:"Solid piece",forme:"Different shape",occupee:"Already full",ferme:"Closed on this side",profond:"Locked in",etroit:"Too narrow",filtre:"Another shape",sens:"One way",eau:"Must float",serrure:"Needs the key",herse:"Press the plate",coule:"It would sink",noir:"Needs light"}]},Ne=i=>(Y_[i]||[i,i])[he.r.l==="fr"?0:1];var Xh={};Jd(Xh,{choix:()=>zc,clic:()=>Wh,crans:()=>ix,douceur:()=>uo,emboite:()=>Hh,eveiller:()=>lo,fete:()=>kc,glisse:()=>Q_,herse:()=>nx,pose:()=>j_,refus:()=>Gh,regler:()=>ho,ressort:()=>ex,saute:()=>sx,serrure:()=>tx,sort:()=>K_,univers:()=>Vh});var nt,Gn={},Oc={mus:.4,eff:.85},zh={},Ed=[0,2,4,7,9],wd=220,$_=0,Nc=0,Fc=0,bd=0,Bc={bois:{m:[[1,1,.16],[2.42,.45,.09],[4.1,.22,.05],[6.3,.1,.03]],b:.6,f:330},verre:{m:[[1,1,1.3],[2.76,.42,.7],[5.4,.2,.35],[8.9,.08,.18]],b:.05,f:660},metal:{m:[[1,1,.9],[1.51,.3,.5],[2.74,.42,.45],[4.07,.2,.3],[5.6,.12,.18]],b:.2,f:440},pierre:{m:[[1,1,.13],[1.83,.6,.1],[3.2,.4,.06],[5.1,.2,.03]],b:.8,f:262},ceramique:{m:[[1,1,.38],[1.58,.5,.26],[2.9,.32,.16],[4.4,.15,.08]],b:.3,f:494}},Td={bois:[[0,2,4,7,9],196],cristal:[[0,2,4,7,11],220],horlogerie:[[0,3,5,7,10],174.6],bretagne:[[0,2,3,7,9],196]},Wn=i=>wd*2**((Math.floor(i/5)*12+Ed[(i%5+5)%5])/12),kh=(i,e,t,n=1)=>{if(zh[i])return zh[i];let s=nt.sampleRate,r=e*s|0,o=nt.createBuffer(n,r,s);for(let a=0;a<n;a++)t(o.getChannelData(a),s,r);return zh[i]=o};function Tt(i,e){let t=Bc[i]||Bc.bois;return kh(i+Math.round(e),t.m[0][2]*1.8+.1,(n,s,r)=>{for(let[a,c,l]of t.m){if(e*a>s*.45)continue;let u=6.28318*e*a/s;for(let f=0;f<r;f++)n[f]+=Math.sin(u*f)*c*Math.exp(-f/s/l*4)}let o=0;for(let a=0;a<s*.02;a++)o+=(Math.random()*2-1-o)*.35,n[a]+=o*t.b*3*(1-a/(s*.02))**2;for(let a=0;a<r;a++)n[a]*=.3*Math.min(1,a/40)*Math.min(1,(r-a)/600)})}var Z_=()=>kh("bruit",1.5,(i,e,t)=>{let n=0;for(let s=0;s<t;s++)n+=(Math.random()*2-1-n)*.5,i[s]=n});function Et(i,e,t=0,n=Gn.eff,s=1){let r=nt.createBufferSource(),o=nt.createGain();r.buffer=i,r.playbackRate.value=s,o.gain.value=e,r.connect(o),o.connect(n),r.start(nt.currentTime+t)}function co(i,e,t,n,s=1.2,r=0){let o=nt.createBufferSource(),a=nt.createGain(),c=nt.createBiquadFilter(),l=nt.currentTime+r;o.buffer=Z_(),o.loop=!0,c.type="bandpass",c.Q.value=s,c.frequency.setValueAtTime(i,l),c.frequency.exponentialRampToValueAtTime(e,l+t),a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(n,l+t*.3),a.gain.linearRampToValueAtTime(0,l+t),o.connect(c),c.connect(a),a.connect(Gn.eff),o.start(l,Math.random()),o.stop(l+t+.02)}function lo(){if(nt){nt.state!=="running"&&!document.hidden&&nt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;nt=new i({latencyHint:.09});let e=nt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.connect(nt.destination);let t=nt.createConvolver(),n=nt.createGain();t.buffer=kh("rev",1.5,(s,r,o)=>{let a=0;for(let c=0;c<o;c++)a+=(Math.random()*2-1-a)*.4,s[c]=a*(1-c/o)**3.2},2),n.gain.value=.4,t.connect(n),n.connect(e);for(let s of["eff","mus"])Gn[s]=nt.createGain(),Gn[s].connect(e),Gn[s].connect(t);ho({}),document.addEventListener("visibilitychange",()=>document.hidden?nt.suspend():nt.resume()),$_=setInterval(J_,400)}function ho(i){if(Object.assign(Oc,i),nt)for(let e in Gn)Gn[e].gain.setTargetAtTime(Oc[e]*(e==="mus"?.5:1),nt.currentTime,.05)}function Vh(i){[Ed,wd]=Td[i]||Td.bois}var uo=i=>{Fc=i},ao=0;function J_(){if(!(!Oc.mus||nt.state!=="running"))for(ao<nt.currentTime&&(ao=nt.currentTime+.2);ao<nt.currentTime+.9;){let i=[0,2,4,7,5,9,7,4][Nc%8]+(Nc%16>7?1:0),e=ao-nt.currentTime;Nc%4===0&&Ad(Wn(i-5),e,6),Math.random()<(Fc?.75:.5)&&Et(Tt(Fc?"verre":"bois",Wn(i+(Math.random()<.3?5:0))),.2,e+Math.random()*.04,Gn.mus),Nc++,ao+=Fc?1.25:.95}}function Ad(i,e,t){let n=nt.currentTime+e,s=nt.createGain(),r=nt.createBiquadFilter();r.type="lowpass",r.frequency.value=620,s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(.05,n+t*.4),s.gain.linearRampToValueAtTime(0,n+t),r.connect(s),s.connect(Gn.mus);for(let o of[1,1.5,2.003]){let a=nt.createOscillator();a.type="triangle",a.frequency.value=i*o,a.connect(r),a.start(n),a.stop(n+t+.05)}}var hn=i=>(...e)=>{nt&&nt.state==="running"&&Oc.eff&&i(...e)},Hh=hn((i,e,t)=>{let n=Wn(t+3);Et(Tt("bois",150),.55),Et(Tt(i,n),.7,.012),Et(Tt(e,n/2),.45,.02),Et(Tt("metal",2300),.06,.055),t>2&&Et(Tt("verre",n*1.5),.22,.09),t>3&&Et(Tt("verre",n*2),.2,.16)}),K_=hn(i=>{co(500,1900,.16,.2),Et(Tt(i||"bois",Wn(4)),.32,.03)}),j_=hn((i,e=3,t=.5)=>Et(Tt(i||"bois",(Bc[i]||Bc.bois).f*(1.5-e*.12)),t)),Q_=hn((i=.1)=>{let e=nt.currentTime;e-bd<.07||(bd=e,co(700,950,i+.05,.13,.9))}),ex=hn(()=>{co(300,1600,.3,.18),Et(Tt("metal",260),.4,0,Gn.eff,1.3)}),tx=hn(()=>{for(let[i,e]of[[0,900],[.07,1250],[.16,420]])Et(Tt("metal",e),.35,i);Et(Tt("verre",Wn(9)),.25,.22)}),nx=hn(i=>{co(i?400:700,i?220:300,.22,.3,2),Et(Tt("metal",i?196:165),.4,.14)}),ix=hn(()=>{for(let i=0;i<5;i++)Et(Tt("metal",1500+i*90),.12,i*.035)}),sx=hn(()=>{co(300,2600,.3,.22),Et(Tt("verre",Wn(8)),.3,.1)}),Gh=hn(()=>{Et(Tt("bois",130),.5),Et(Tt("bois",118),.3,.06)}),Wh=hn(()=>Et(Tt("bois",620),.25)),zc=hn(i=>Et(Tt(i||"bois",Wn(5)),.16)),kc=hn(i=>{for(let e=0;e<5+i;e++)Et(Tt("verre",Wn(3+e*2)),.34-e*.02,e*.11);Et(Tt("metal",Wn(0)),.4,.1),Ad(Wn(0),.1,4)});var Ut=document.querySelector("#app"),Yh=document.querySelector("#couche"),Zs=document.querySelector("#scene"),fe=(i,e={},...t)=>{let n=document.createElement(i);for(let s in e){let r=e[s];r==null||r===!1||(s==="on"?n.addEventListener("click",o=>{lo(),Wh(),r(o)}):s==="cl"?n.className=r:s==="html"?n.innerHTML=r:n.setAttribute(s,r===!0?"":r))}return n.append(...t.flat().filter(s=>s!=null&&s!==!1)),n},ns=(i,e=24,t="")=>`<svg viewBox="0 0 ${e} ${e}" style="${t}" aria-hidden="true"><path d="${i}"/></svg>`,Js={retour:"M15 5l-7 7 7 7",annuler:"M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2",retablir:"M15 7l5 5-5 5M20 12H10a5 5 0 0 0 0 10h2",indice:"M9 18h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0c-.6.6-.8 1-.8 1.500H9.300c0-.5-.2-.9-.8-1.500z",recommencer:"M5 12a7 7 0 1 0 2.300-5.200M7 2.500v4.500h4.500",reglages:"M4 7h9M17 7h3M4 17h3M11 17h9M15 4.800v4.400M9 14.800v4.400",aventure:"M12 3a9 9 0 1 0 .01 0M12 7.500a4.500 4.500 0 1 0 .01 0M12 11a1 1 0 1 0 .01 0",infini:"M7.500 8.500a3.500 3.500 0 1 0 0 7c4 0 5-7 9-7a3.500 3.500 0 1 1 0 7c-4 0-5-7-9-7z",jour:"M5 5h14v15H5zM5 10h14M9 3v4M15 3v4",zen:"M12 20c-5 0-9-3-9-7 3 0 5 1 6 2-1-4 0-8 3-11 3 3 4 7 3 11 1-1 3-2 6-2 0 4-4 7-9 7z",medaille:"M12 2l3 5 6 1-4 4.500 1 6-6-2.500-6 2.500 1-6L3 8l6-1z"},Qi=(i,e,t,n={})=>fe("button",{cl:"jeton "+(n.cl||""),"aria-label":e,on:t,html:ns(Js[i]),...n.a}),Fe=new Uc(Zs,()=>({calme:he.r.calme,vite:B?.lent||1}));Fe.son=Xh;var B=null,Wt="",Pd=0;var Gc=i=>{if(he.r.vib&&navigator.vibrate)try{navigator.vibrate(i)}catch{}},Jh=i=>{let[e,t,n]=so[i].css,s=document.documentElement.style;s.setProperty("--os",e),s.setProperty("--nuit",t),s.setProperty("--vif",n),document.querySelector("meta[name=theme-color]").content=t,Vh(i)},Wc=(i,...e)=>{Wt=i,Yh.replaceChildren(),Ut.replaceChildren(...e.filter(Boolean)),document.documentElement.lang=he.r.l},rx=(i,e)=>fe("div",{cl:"tete"},Qi("retour",Ne("retour"),e),fe("h1",{},i)),fo,$s={},ox=0,Xc=i=>new Promise(e=>{fo||(fo=new Worker("ouvrier.js"),fo.onmessage=n=>{$s[n.data.id]?.(n.data.r),delete $s[n.data.id]},fo.onerror=()=>{for(let n in $s)$s[n](null);$s={}});let t=++ox;$s[t]=e,fo.postMessage({...i,id:t})}),$h=i=>{if(i[0]==="p")return{txt:Jt.pro[+i[1]][0],u:["bois","cristal","horlogerie"][+i[1]],nom:Ne("trois"),n:+i[1]+1};let e=/^a(\d+)-(\d+)$/.exec(i);if(e)return{txt:Jt.c[+e[1]][+e[2]][0],u:oo[+e[1]].u,nom:Ne("chap")[+e[1]],n:+e[2]+1}},Xn=i=>he.faits[i],mo=i=>Jt.c[i].filter((e,t)=>Xn(`a${i}-${t}`)).length,Zh=i=>i===0||mo(i-1)>=8||mo(i)>0,ax=(i,e)=>e<=mo(i)+2,cx=()=>{for(let i=0;i<Jt.c.length;i++)if(Zh(i)){for(let e=0;e<Jt.c[i].length;e++)if(!Xn(`a${i}-${e}`)){if(mo(i)>=8&&i+1<Jt.c.length&&Zh(i+1)&&he.dernierC>i)break;return`a${i}-${e}`}}return"a0-0"},lx=i=>{if(i[0]==="p")return+i[1]<Jt.pro.length-1?"p"+(+i[1]+1):null;let e=/^a(\d+)-(\d+)$/.exec(i);if(!e)return null;let t=+e[1],n=+e[2];return n+1<Jt.c[t].length?`a${t}-${n+1}`:t+1<Jt.c.length?`a${t+1}-0`:null};function An(i,e=$h(i),t=0){let n=bo(e.txt),s=yo(n);B={id:i,D:e,L:n,N:s,E:er(n),hist:[],redo:[],sel:-1,ouv:-1,mat:Fh(n,e.u)};let r=/^a(\d+)/.exec(i);r&&(he.dernierC=+r[1]);let o=he.parties[i];if(o&&!t&&o.txt===e.txt)try{for(let[a,c]of To(o.s)){let l=In(s,B.E,a,c);if(!l.E)throw 0;Kh(a,c,B.E),B.E=l.E}if(So(s,B.E))throw 0}catch{B.E=er(n),B.hist=[]}i!=="zen"&&(he.dernier=i),Jh(e.u),uo(i==="zen"),Fe.marge=[86,168],Fe.vue={az:0,el:1,zoom:1},Fe.charger(s,B.E,e.u),Fe.composer(),Fe.ind=null,dx(),i==="a0-0"&&!Xn(i)&&!B.hist.length&&setTimeout(()=>B?.id===i&&!B.hist.length&&jh(0,1),700),qc()}var Kh=(i,e,t)=>{let n=B.hist.at(-1);n&&n.x===i?n.s.push([i,e]):B.hist.push({x:i,E0:t,s:[[i,e]]})},hx=()=>B.hist.flatMap(i=>i.s);function is(){!B||B.fini||B.film||(B.hist.length?he.parties[B.id]={txt:B.D.txt,u:B.D.u,s:hx().map(i=>i.join("")).join(""),q:Date.now()}:delete he.parties[B.id],di())}function go(i){let e=B.N,t=B.E,n=[{E:t,s:[]}],s=new Set([nl(e,t)]),r=new Map,o=t.p[Lt(t,i)];for(let a=0;a<n.length&&a<400;a++)for(let c=0;c<4;c++){let l=In(e,n[a].E,i,c);if(!l.E)continue;let u=nl(e,l.E);if(s.has(u))continue;s.add(u);let f=[...n[a].s,c],d=l.E.p[i]>=64||l.E.p.some((g,_)=>_!==i&&g!==t.p[_]),p=l.E.p[Lt(l.E,i)];(p!==o||!d)&&!r.has(p)&&r.set(p,{s:f,nid:d}),d||n.push({E:l.E,s:f})}return r}function ss(i,e,t){if(B.fini)return;Fe.ind=null;for(let s of e){let r=In(B.N,B.E,i,s);if(!r.E)break;B.film||Kh(i,s,B.E),B.E=r.E;for(let o of r.ev)(o.absorbe>=0||o.dans>=0)&&he.st.abs++;Fe.jouer(r.ev,t||Math.max(.045,Math.min(.1,.5/e.length)))}B.redo=[];let n=B.E.p[i]>=64?Lt(B.E,i):i;if(B.ouv=-1,qn(B.film?-1:n),B.film||(is(),Yc()),So(B.N,B.E)){B.fini=1,qn(-1);let s=B,r=()=>{if(B===s){if(Fe.occupe)return setTimeout(r,60);setTimeout(()=>B===s&&(s.film?s.film():mx()),380)}};setTimeout(r,80)}else B.film||qc()}function qn(i,e=-1){B.sel=i,B.ouv=e,Fe.choisir(i,e),Fe.points(i<0||B.film?[]:[...go(i)].map(([t,n])=>({c:t,k:n.nid}))),Ud()}function Vc(){let i=B.hist.pop();i&&(B.redo.push(i),B.E=i.E0,ux())}function Ld(){let i=B.redo.pop();if(!i)return;let e=B.redo;for(let[t,n]of i.s){let s=In(B.N,B.E,t,n);Kh(t,n,B.E),B.E=s.E,Fe.jouer(s.ev,.07)}B.redo=e,qn(-1),is(),Yc(),qc()}function ux(){Fe.finir();let i=Fe.pc.map(e=>e.pr.clone());Fe.poser(B.E),Fe.pc.forEach((e,t)=>Fe.partir(e,i[t],.22,0)),Fe.ind=null,qn(-1),is(),Yc(),qc()}var ts="";function Dd(i,e){let t=In(B.N,B.E,i,e);if(t.E||t.non==="mur"){if(t.non==="mur"){let r=i+"m"+e;ts!==r&&(ts=r,Fe.refuser(Lt(B.E,i),e))}return}let n=i+t.non+e;if(ts===n)return;ts=n,Fe.refuser(Lt(B.E,i),e),Gh(),Gc(18);let s=Ne("raison")[t.non];if(s){Ut.querySelector(".mot")?.remove();let[,r]=Fe.ecran(B.E.p[Lt(B.E,i)],.5);Ut.append(fe("div",{cl:"mot",role:"status",style:`top:${Math.max(110,r-58)}px`},s))}}var Cd=0;function qc(){clearTimeout(Cd);let i=B;!i||i.film||(i.sol=null,Cd=setTimeout(async()=>{let e=i.E,t=await Xc({n:i.D.txt,E:e});B!==i||i.E!==e||!t||(i.sol=t,Ut.querySelector("[data-a]")?.classList.toggle("pulse",!t.ok&&t.complet))},260))}async function jh(i,e){let t=B;if(!t||t.fini)return;let n=t.E,s=t.sol||await Xc({n:t.D.txt,E:n});if(B!==t||t.E!==n||!s)return;if(!s.ok){s.complet&&(Ut.append(fe("div",{cl:"mot",style:"top:120px"},Ne("impasse"))),Vc());return}let r=s.pas[0][0],o=[];for(let[c,l]of s.pas){if(c!==r)break;o.push(l)}if(i&&Fe.ind)return t.aide=1,ss(r,o);let a=n;for(let c of o)a=In(t.N,a,r,c).E;qn(r,n.p[r]>=64?r:-1),Fe.indice(r,a.p[Lt(a,r)]),e||(t.aide=1)}var fx=(i,e=B.L,t=B.mat)=>{let n=e.p[i],s=Ct[n.t]/.46*21,r=Xs[t[i]]||"#fff",o=`<path d="${Ph(n.f,s)}" fill="${r}" stroke="#0006" stroke-width="1"/>`;if(n.c)if(n.n>1)for(let a of[-1,1])o+=`<circle cx="${a*Ct[n.c]*46}" r="${Ct[n.c]*44}" fill="#0009" stroke="none"/>`;else o+=`<path d="${Ph(n.f,Ct[n.c]/.46*21+.5)}" fill="#000a" stroke="none"/>`;return n.k&&(o+=`<path d="${Vn[n.k]}" transform="translate(${-s*.62} ${-s*.62}) scale(${s*1.24/24})" stroke="#241003" stroke-width="2.4"/>`),`<svg viewBox="-22 -22 44 44" aria-hidden="true">${o}</svg>`};function dx(){let i=B.D,e=!/^[ap]/.test(B.id);Wc("jeu",fe("section",{cl:"jeu"},fe("div",{cl:"haut"},Qi("retour",Ne("retour"),$c),fe("div",{cl:"compte"},B.id==="zen"?null:fe("b",{"data-c":!0},"0"),fe("span",{},i.nom+(e?"":" \xB7 "+i.n))),Qi("recommencer",Ne("recommencer"),()=>{B.hist.length&&(B.hist=[B.hist[0]],B.redo=[],Vc(),B.redo=[])})),fe("div",{cl:"bas2"},fe("div",{cl:"tranche vide"}),fe("div",{cl:"outils"},Qi("annuler",Ne("annuler"),Vc,{a:{"data-a":!0}}),Qi("indice",Ne("indice"),()=>jh(1)),Qi("retablir",Ne("retablir"),Ld,{a:{"data-r":!0}}))))),Yc(),Ud()}function Yc(){let i=Ut.querySelector("[data-c]");i&&(i.innerHTML=`${B.hist.length}<span> / ${B.L.min}</span>`);let e=Ut.querySelector("[data-a]"),t=Ut.querySelector("[data-r]");e&&(e.disabled=!B.hist.length),t&&(t.disabled=!B.redo.length)}function Ud(){let i=Ut.querySelector(".tranche");if(!i||!B)return;let e=B.sel;if(i.classList.toggle("vide",e<0),e<0)return;let t=Lt(B.E,e),n=[],s=(o,a)=>{n.push([o,a]);for(let c of el(B.E,o))s(c,a+1)};s(t,0);let r=Qs.filter(o=>pi(B.N,B.E,t)&o);i.replaceChildren(...n.map(([o,a])=>fe("button",{"aria-pressed":o===e?"true":"false",disabled:a>1,on:()=>qn(o,a?o:-1),html:fx(o),"aria-label":"taille "+B.L.p[o].t})),...r.length?[fe("div",{cl:"p"},r.map(o=>fe("span",{html:ns(Vn[o])})))]:[])}Fe.surContact=i=>{if(Gc(i>2?[12,30,22]:14),B&&!B.film&&(he.st.prof=Math.max(he.st.prof,i)),i<3||!B||Wt==="accueil")return;Ut.querySelector(".combo")?.remove();let e=Fe.ecran((Fe.L.h>>1)*Fe.L.w,0)[1];Ut.append(fe("div",{cl:"combo",style:`top:${e-90}px`},Ne("combos")[Math.min(i,6)]))};function $c(){is();let i=B.id;B=null;let e=/^a(\d+)/.exec(i);e?Bd(+e[1]):i[0]==="j"?Vd():i==="inf"?Hc():i[0]==="p"?Zc():Cn()}var px=(i,e)=>i<=e?4:i<=e+Math.max(1,Math.round(e*.2))?3:i<=Math.ceil(e*1.6)+1?2:1,Nd=["","#d08a50","#dfe6ee","#ffcf5c","#9cecff"];function mx(){let i=B,e=i.hist.length,t=i.id==="zen",n=px(e,i.L.min),s=he.faits[i.id];delete he.parties[i.id],he.st.niv++,he.st.coups+=e,i.id==="inf"||t?he[i.id].n++:he.faits[i.id]={m:Math.max(n,s?.m||0),n:Math.min(e,s?.n||999),q:Date.now()},he.dernier===i.id&&(he.dernier=null),di(),Fe.celebrer(),kc(n),Gc([20,40,20,40,50]);let r=()=>{let o=lx(i.id);o?An(o):t||i.id==="inf"?Jc(i.id):$c()};Ut.querySelector(".bas2")?.remove(),Ut.querySelector(".combo")?.remove(),Ut.append(fe("div",{cl:"victoire"},t?null:fe("div",{cl:"med",style:`color:${Nd[n]}`,html:ns(Js.medaille,24,"fill:currentColor;fill-opacity:.28")+`<span>${Ne("medailles")[n-1]}</span>`}),t?null:fe("p",{},`${e} ${Ne(e>1?"coups":"coup")} \xB7 ${Ne("mini")} ${i.L.min}`+(s?` \xB7 ${Ne("record")} ${Math.min(e,s.n)}`:"")),fe("div",{cl:"r"},Qi("recommencer",Ne("rejouer"),()=>An(i.id,i.D,1)),fe("button",{cl:"or",on:r},Ne("suivant")))))}var Kt=null;Zs.addEventListener("pointerdown",i=>{if(lo(),!B||B.fini||B.film!==void 0||!i.isPrimary)return;let e=Fe.caseSous(i.clientX,i.clientY),t=e<0?-1:cu(B.E,e);try{Zs.setPointerCapture(i.pointerId)}catch{}Kt={x:i.clientX,y:i.clientY,c:e,i:t,p:t<0?-1:B.ouv>=0&&Lt(B.E,B.ouv)===t?B.ouv:t,tire:0},ts="",t>=0&&(Fe.tenu=1)});Zs.addEventListener("pointermove",i=>{if(!Kt||Kt.p<0||!B||B.fini)return;if(!Kt.tire){if(Math.hypot(i.clientX-Kt.x,i.clientY-Kt.y)<11)return;Kt.tire=1,B.sel!==Kt.p&&(qn(Kt.p,B.E.p[Kt.p]>=64?Kt.p:-1),zc())}let e=Kt.p,t=Fe.viser(i.clientX,i.clientY),n=Lt(B.E,e),s=B.E.p[n],r=s%B.L.w,o=s/B.L.w|0,a=t.x-r,c=t.y-o,l=Fe.caseSous(i.clientX,i.clientY);if(Fe.lean={x:Math.max(-1,Math.min(1,a))*.13,y:Math.max(-1,Math.min(1,c))*.13},l>=0&&l!==s){let u=go(e).get(l);if(u&&(u.s.length<=3+Math.abs(l%B.L.w-r)+Math.abs((l/B.L.w|0)-o)||!u.nid)){if(ts="",ss(e,u.s),!B||B.fini){Kt=null,Fe.lean=null;return}return}}Math.max(Math.abs(a),Math.abs(c))>.55&&Dd(e,Math.abs(a)>Math.abs(c)?a>0?1:3:c>0?2:0)});var Fd=i=>{Fe.tenu=0,Fe.lean=null;let e=Kt;if(Kt=null,!(!e||!B||B.fini||e.tire||i.type==="pointercancel")){if(e.i>=0){let t=B.E,n=e.i,s=el(t,n),r=B.sel>=0&&Lt(t,B.sel)===n,o=n;if(r){let a=s.indexOf(B.sel);o=B.sel===n?s[0]??n:s[a+1]??n}qn(o,o===n?-1:o),zc()}else if(B.sel>=0){let t=e.c>=0&&go(B.sel).get(e.c);t?ss(B.sel,t.s):qn(-1)}}};Zs.addEventListener("pointerup",Fd);Zs.addEventListener("pointercancel",Fd);addEventListener("keydown",i=>{if(!B||B.fini||Wt!=="jeu"){i.key==="Escape"&&Wt!=="accueil"&&Cn();return}let e={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[i.key];if(e!==void 0&&B.sel>=0){i.preventDefault();let t=B.sel;ts="",In(B.N,B.E,t,e).E?ss(t,[e]):Dd(t,e)}else if(i.key==="Tab"){i.preventDefault();let t=B.L.p.map((s,r)=>r).filter(s=>B.E.p[s]<64||B.E.p[B.E.p[s]-64]<64),n=t[(t.indexOf(B.sel)+1)%t.length];qn(n,B.E.p[n]>=64?n:-1)}else i.key==="z"||i.key==="Backspace"?Vc():i.key==="y"?Ld():i.key==="h"?jh(1):i.key==="Escape"&&$c()});var gx="3!3!.........!6.0.5.1.f.0.0,5.0.4.1.f.0.0,4.0.3.1.f.0.0,3.0.2.1.f.0.0,2.0.1.1.f.0.0,1.0.0.1.f.0.0!4.8.0.6.2.1!-1.-1.-1.-1.-1.-1!1.1!0!",es=0;async function _x(i){let e=++es,t=bo(gx),n=c=>new Promise(l=>setTimeout(l,c));B={id:"med",D:{u:"bois"},L:t,N:yo(t),E:er(t),hist:[],redo:[],film:()=>{},sel:-1,ouv:-1,mat:[],lent:he.r.calme?1.6:1.25},Jh("bois"),Fe.marge=[innerHeight*.2,innerHeight*.36],Fe.vue={az:0,el:1,zoom:1},Fe.charger(B.N,B.E,"bois");let s=B,r=()=>e===es&&B===s,o=Fe.t;i&&!he.r.calme&&(Fe.avant=()=>{if(!r())return Fe.avant=null;let c=Math.min(1,(Fe.t-o)/5.2),l=1-(1-c)**3;Fe.vue={az:(1-l)*.9,el:.5+.5*l,zoom:1+(1-l)*1.5},Fe.cadrer(),c===1&&(Fe.avant=null)});let a=async(c,l)=>{for(;r()&&Fe.occupe;)await n(50);if(!r())return;let u=go(c).get(l);u&&ss(c,u.s,.12)};for(await n(i?700:900);r();){for(let l=5;l>0&&r();l--)await a(l,B.E.p[l-1]),await n(140);await n(i?1500:5200),i&&r()&&(i(),i=null,await n(4500));let c=[8,0,6,2,1];for(let l=1;l<6&&r();l++)await a(l,c[l-1]),await n(120);await n(1600)}}var xx=()=>fe("div",{cl:"logo",role:"img","aria-label":"ABSORB",html:'ABS<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18"/><circle cx="20" cy="20" r="11" stroke="var(--vif)"/><circle cx="20" cy="20" r="3.600" fill="currentColor"/></svg>RB'});function Cn(i){if(Pd)return location.reload();Fe.pause=0,uo(0);let e=he.dernier&&($h(he.dernier)||he.parties[he.dernier])?he.dernier:cx(),t=$h(e),n=t?`${t.nom} \xB7 ${t.n}`:e==="inf"?Ne("infini"):Ne("jour"),s=Object.keys(he.faits).length||Object.keys(he.parties).length,r=fe("section",{cl:"accueil"+(i?" cache":"")},fe("div",{cl:"haut"},xx(),fe("p",{},Ne("slogan"))),fe("div",{cl:"bas"},fe("button",{cl:"or",on:()=>t?An(e):An(e,{txt:he.parties[e].txt,u:he.parties[e].u,nom:n})},Ne(s?"continuer":"jouer"),s?fe("small",{},n):null),fe("div",{cl:"modes"},[["aventure",Zc],["jour",Vd],["infini",Hc],["zen",()=>Jc("zen")]].map(([a,c])=>fe("button",{on:c,html:ns(Js[a])},Ne(a)))),fe("div",{cl:"pied"},fe("span",{},"MrTataf \xB7 0.1"),fe("button",{on:Mx},Ne("autres")),fe("button",{on:Sx},Ne("contempler")),fe("button",{on:Hd},Ne("reglages")))));Wc("accueil",r,i?fe("button",{cl:"passer","aria-label":"Passer",on:()=>{o()}}):null);let o=()=>{he.intro=1,di(),r.classList.remove("cache"),Ut.querySelector(".passer")?.remove()};_x(i?o:null)}var Ks=(i,e,t,...n)=>Wc(i,fe("section",{cl:"page"},rx(e,t),fe("div",{cl:"defile"},...n))),Od=i=>{let e=["M12 3a9 9 0 1 0 .01 0M12 9a3 3 0 1 0 .01 0",Js.aventure,"M4 4l5 5v6l-5 5M20 4l-5 5v6l5 5","M19 8a8 8 0 1 0 0 8M12 9a3 3 0 1 0 .01 0","M4 4h16v16H4zM12 7.500a4.500 4.500 0 1 0 .01 0","M12 3a9 9 0 1 0 .01 0M8 9.500a2.500 2.500 0 1 0 .01 0M16 9.500a2.500 2.500 0 1 0 .01 0",Vn[1],Vn[4],Vn.tourne,Vn[2],Vn[8],Vn[16]];return fe("span",{cl:"ic",html:ns(e[i],24,"width:42px;height:42px;stroke-width:1.4")})};function Zc(){B&&is(),Ks("aventure",Ne("aventure"),()=>Cn(),fe("div",{cl:"un"},Ne("trois")),fe("div",{cl:"grille",style:"margin-bottom:8px"},Jt.pro.map((i,e)=>fe("button",{cl:"m"+(Xn("p"+e)?.m||0),on:()=>An("p"+e)},e+1))),oo.flatMap((i,e)=>[e%3?null:fe("div",{cl:"un"},Ne("univ")[i.u]),fe("button",{cl:"chap",disabled:!Zh(e),on:()=>Bd(e)},Od(e),Ne("chap")[e],fe("small",{},`${mo(e)} / ${Jt.c[e].length}`))]))}function Bd(i){Ks("chapitre",Ne("chap")[i],Zc,fe("div",{cl:"grille"},Jt.c[i].map((e,t)=>{let n=`a${i}-${t}`;return fe("button",{cl:"m"+(Xn(n)?.m||0),disabled:!ax(i,t)&&!Xn(n),on:()=>An(n)},t+1)})))}var zd=()=>Ut.append(fe("div",{cl:"attente",role:"status","aria-label":Ne("encore")})),qh=null,vx=(i,e=0)=>i==="zen"?`zen/${he.zen.n+e}/${he.graine||=Math.random().toString(36).slice(2)}`:`inf/${he.inf.d}/${he.inf.m}/${he.inf.n+e}/${he.graine||=Math.random().toString(36).slice(2)}`,Rd=(i,e=0)=>{let t=vx(i,e);return qh?.k!==t&&(qh={k:t,p:Xc({cle:t,ch:i==="zen"?[0,1,3,5,9][(he.zen.n+e)%5]:he.inf.m,dif:i==="zen"?.3:[.05,.3,.55,.78,1][he.inf.d-1]})}),qh.p};async function Jc(i){let e=he.parties[i];if(e&&!B?.fini)return An(i,{txt:e.txt,u:e.u,nom:Ne(i==="zen"?"zen":"infini")});let t=Wt;Ut.querySelector(".victoire")?.remove(),zd();let n=await Rd(i);if(Wt===t){if(Ut.querySelector(".attente")?.remove(),!n)return he[i].n++,Jc(i);An(i,{txt:n.n,u:n.u,nom:Ne(i==="zen"?"zen":"infini")},1),setTimeout(()=>B?.id===i&&Rd(i,1),2500)}}function Hc(){Ks("infini",Ne("infini"),()=>Cn(),fe("div",{cl:"un"},Ne("difficulte")),fe("div",{cl:"choix c5"},[1,2,3,4,5].map(i=>fe("button",{"aria-pressed":String(he.inf.d===i),style:"font-size:22px",on:()=>{he.inf.d=i,delete he.parties.inf,di(),Hc()}},i))),fe("div",{cl:"un"},Ne("mecanisme")),fe("div",{cl:"choix"},[-1,...oo.keys()].map(i=>fe("button",{"aria-pressed":String(he.inf.m===i),on:()=>{he.inf.m=i,delete he.parties.inf,di(),Hc()}},i<0?fe("span",{html:ns(Js.infini,24,"width:42px;height:42px;stroke-width:1.4")}):Od(i),i<0?Ne("surprise"):Ne("chap")[i]))),fe("button",{cl:"or large",on:()=>Jc("inf")},Ne(he.parties.inf?"continuer":"creer")))}var po=i=>{let e=new Date;return e.setDate(e.getDate()-i),`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},yx={},kd=(i,e)=>yx[i+e]||=Xc({cle:`jour/${i}/${e}`,ch:-1,dif:[.15,.55,1][e]});async function Id(i,e){let t=`j${i}-${e}`,n=he.parties[t],s=`${Ne(["accessible","strategique","expert"][e])}`;if(n)return An(t,{txt:n.txt,u:n.u,nom:s});zd();let r=await kd(i,e);Wt!=="jours"||!r||An(t,{txt:r.n,u:r.u,nom:s})}function Vd(){for(let i=0;i<3;i++)he.parties[`j${po(0)}-${i}`]||kd(po(0),i);Ks("jours",Ne("jour"),()=>Cn(),[0,1,2].map(i=>{let e=`j${po(0)}-${i}`;return fe("button",{cl:"chap",on:()=>Id(po(0),i)},fe("span",{cl:"ic",html:ns(Js.medaille,24,`width:42px;height:42px;stroke-width:1.3;color:${Xn(e)?Nd[Xn(e).m]:"inherit"};fill:${Xn(e)?"currentColor":"none"};fill-opacity:.3`)}),Ne(["accessible","strategique","expert"][i]))}),fe("div",{cl:"jours"},[1,2,3,4,5,6,7].flatMap(i=>{let e=po(i);return[fe("span",{},new Date(e+"T12:00").toLocaleDateString(he.r.l,{weekday:"long",day:"numeric"})),...[0,1,2].map(t=>fe("button",{cl:"jeton"+(Xn(`j${e}-${t}`)?" fait":""),"aria-label":e,on:()=>Id(e,t)},t+1))]})))}function Hd(){let i=(t,n)=>{let s=fe("input",{type:"range",min:0,max:1,step:.05,value:he.r[n],"aria-label":t});return s.addEventListener("input",()=>{he.r[n]=+s.value,lo(),ho({mus:he.r.mus,eff:he.r.eff}),di()}),s.addEventListener("change",()=>n==="eff"&&Hh("verre","metal",3)),fe("div",{cl:"ligne"},t,s)},e=(t,n)=>{let s=fe("button",{cl:"bascule",role:"switch","aria-checked":String(!!he.r[n]),"aria-label":t,on:()=>{he.r[n]=he.r[n]?0:1,s.setAttribute("aria-checked",String(!!he.r[n])),di(),n==="vib"&&Gc(20)}});return fe("div",{cl:"ligne"},t,s)};Ks("reglages",Ne("reglages"),()=>Cn(),i(Ne("musique"),"mus"),i(Ne("effets"),"eff"),e(Ne("vib"),"vib"),e(Ne("calme"),"calme"),fe("div",{cl:"ligne"},Ne("langue"),fe("button",{style:"padding:10px 4px;text-decoration:underline;text-underline-offset:4px",on:()=>{he.r.l=he.r.l==="fr"?"en":"fr",di(),Hd()}},he.r.l==="fr"?"Fran\xE7ais":"English")),fe("div",{cl:"ligne",style:"border:0"},fe("button",{style:"padding:10px 0;opacity:.75;text-decoration:underline;text-underline-offset:4px",on:()=>Yh.replaceChildren(fe("div",{cl:"dialogue",role:"dialog"},fe("div",{},Ne("sur"),fe("div",{cl:"r"},fe("button",{on:()=>Yh.replaceChildren()},Ne("non")),fe("button",{on:()=>{Sd(),location.reload()}},Ne("oui"))))))},Ne("effacer"))))}async function Mx(){let i=[];try{i=await(await fetch("../jeux/liste.json",{cache:"no-store"})).json()}catch{}Ks("autres",Ne("autres"),()=>Cn(),i.length?fe("div",{cl:"jeux"},i.filter(e=>e.id!=="absorb").reverse().map(e=>fe("a",{href:`../${encodeURIComponent(e.id)}/`},fe("img",{src:`../jeux/${encodeURIComponent(e.id)}.jpg`,alt:"",loading:"lazy"}),fe("b",{},e.nom),e.mot))):fe("p",{style:"text-align:center"},fe("a",{href:"https://mrtataf.github.io/jeux/"},"mrtataf.github.io/jeux")))}async function Sx(){let i=++es,e=s=>new Promise(r=>setTimeout(r,s)),t=null;try{t=await navigator.wakeLock?.request("screen")}catch{}uo(1),Wc("contempler",fe("button",{cl:"passer","aria-label":Ne("retour"),on:()=>{t?.release?.(),Cn()}}));let n=Jt.c.flatMap((s,r)=>s.filter(o=>o[1]>5).map(o=>[o[0],oo[r].u]));for(;i===es&&Wt==="contempler";){let[s,r]=n[Math.random()*n.length|0],o=bo(s),a,c=new Promise(u=>a=u);B={id:"film",D:{u:r,txt:s},L:o,N:yo(o),E:er(o),hist:[],redo:[],sel:-1,ouv:-1,film:a,mat:[],lent:1.7},Jh(r),Fe.marge=[40,40],Fe.charger(B.N,B.E,r),Fe.composer(),await e(1300);let l=To(o.S);for(let u=0;u<l.length&&Wt==="contempler"&&i===es;){let f=l[u][0],d=[];for(;u<l.length&&l[u][0]===f;)d.push(l[u++][1]);for(ss(f,d,.13);Fe.occupe&&i===es;)await e(60);await e(420)}if(i!==es||Wt!=="contempler")return;await c,Fe.celebrer(),kc(1),await e(4600)}}addEventListener("resize",()=>{Fe.taille()});document.addEventListener("visibilitychange",()=>{document.hidden&&Wt==="jeu"&&is()});addEventListener("pagehide",()=>Wt==="jeu"&&is());ho({mus:he.r.mus,eff:he.r.eff});addEventListener("popstate",()=>{Wt!=="accueil"&&(Wt==="jeu"?$c():Wt==="chapitre"?Zc():Cn(),history.pushState(0,""))});try{history.pushState(0,"")}catch{}if("serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!window.claude){let i=navigator.serviceWorker.controller;navigator.serviceWorker.register("sw.js").then(e=>document.addEventListener("visibilitychange",()=>{document.hidden||e.update().catch(()=>{})})).catch(()=>{}),navigator.serviceWorker.addEventListener("controllerchange",()=>{i&&(Pd=1,Wt==="accueil"&&!he.pasici&&location.reload())})}{let i=c=>document.querySelector(c),e=()=>parseFloat(getComputedStyle(i("#mesure")).height)||0,t=c=>{let l=document.documentElement;c.pointerType==="mouse"||document.fullscreenElement||!l.requestFullscreen||!matchMedia("(pointer:coarse)").matches||c.target.closest?.("a,input")||l.requestFullscreen({navigationUI:"hide"}).catch(()=>{})};addEventListener("click",t),addEventListener("pointerup",t);let n=i("meta[name=viewport]"),s=n.content,r=0,o=()=>matchMedia("(display-mode: fullscreen),(display-mode: standalone)").matches&&innerHeight>innerWidth&&screen.height-innerHeight>8&&e()<1,a=()=>{r||!o()||(n.content=s.replace("viewport-fit=cover","viewport-fit=auto"),r=setTimeout(()=>{n.content=s,r=setTimeout(()=>{r=0},120)},90))};for(let c of[150,700,1600,3e3])setTimeout(a,c);for(let c of["focus","pageshow","orientationchange","fullscreenchange"])addEventListener(c,()=>setTimeout(a,250))}window.ABSORB={scene:Fe,lancer:An,S:he,NIV:Jt,get J(){return B},portee:go,bouger:ss,accueil:Cn,pasDe:To};Cn(!he.intro);})();
