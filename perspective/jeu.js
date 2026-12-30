(()=>{var Mn={e:[1,0,0],s:[0,0,1],w:[-1,0,0],n:[0,0,-1]},li="eswn",Ri={e:"w",w:"e",n:"s",s:"n"},vs=[[1,1,1],[0,1,1],[-1,1,1],[-1,1,0],[-1,1,-1],[0,1,-1],[1,1,-1],[1,1,0]],ci=.5,u0=(i,e)=>li[(li.indexOf(i)+e+400)%4],h0=(i,e,t)=>(t=(t%4+4)%4,t===0?[i,e]:t===1?[-e,i]:t===2?[-i,-e]:[e,-i]);function d0(i){let e=[],t=[],n=new Map,s=0,r=0,o=0,l=[],a=u=>{let h=s+","+r+","+o;if(n.has(h))return n.get(h);let d={x:s,y:r,z:o,esc:u||null,or:{}};return n.set(h,d),e.push(d),d},c=a();for(let u of i.trim().split(/\s+/)){let h;if(h=/^([eswn])([+\-_]?)(\d+)$/.exec(u)){let[d,,f]=Mn[h[1]];for(let m=0;m<+h[3];m++)s+=d,o+=f,h[2]==="+"?(c=a(h[1]),r++):h[2]==="-"?(r--,c=a(Ri[h[1]])):h[2]===""&&(c=a())}else if(h=/^@(\w+):([eswn])$/.exec(u))c.or[h[2]]=h[1];else if(u==="S")c.depart=!0;else if(h=/^X:([eswn])$/.exec(u))c.sortie=h[1];else if(h=/^o:(\w+)=(\d+)$/.exec(u))c.plaque=[h[1],+h[2]];else if(u==="(")l.push([s,r,o,c]);else if(u===")")[s,r,o,c]=l.pop();else if(h=/^([|T])(\d+)$/.exec(u))t.push({t:h[1]==="|"?"colonne":"tour",x:s,y:r-ci,z:o,l:+h[2]});else if(h=/^H:([eswn])$/.exec(u))t.push({t:"poignee",x:s,y:r,z:o,c:h[1]});else throw Error("tracé illisible : "+u)}return{n:e,ap:t}}function f0(i){let{x:e,y:t,z:n}=i,s=i.l||1,r=(o,l,a)=>[e-o,l,n-o,e+o,a,n+o];switch(i.t){case"colonne":return[r(.24,t-s,t)];case"tour":return[r(.46,t-s,t)];case"socle":return[[e-(i.r||1),t-s,n-(i.r||1),e+(i.r||1),t,n+(i.r||1)]];case"bloc":return[r(.5,t,t+s)];case"tourelle":return[r(.46,t,t+s),r(.36,t+s,t+s+.7)];case"dome":{let o=i.r||.5;return[r(o*.8,t,t+o*.9)]}case"cypres":return[r(.2,t,t+s)];case"arbre":return[r(.1,t,t+s*.5),r(.42,t+s*.45,t+s)];case"statue":return[r(.22,t,t+(i.l||1.6))];case"obelisque":return[r(.2,t,t+s)];case"pyramide":return[r((i.r||1)*.6,t,t+(i.r||1)*.8)];case"pavillon":return[r(.4,t,t+1.15),r(.3,t+1.15,t+1.6)];case"roc":return[r((i.r||1)*.72,t-s*.6,t),r((i.r||1)*.4,t-s,t-s*.6)];case"palmier":return[r(.08,t,t+s),r(.4,t+s-.15,t+s+.2)];case"vasque":return[r(.3,t,t+.3)];default:return[]}}function xs(i){let e={def:i,noeuds:[],corps:[],groupes:{},seuils:[],depart:-1,sortie:-1,plaques:{}};for(let[n,s]of Object.entries(i.g||{}))e.groupes[n]={id:n,n:4,s0:0,libre:!0,...s};e.ids=Object.keys(e.groupes);let t={};for(let n of i.p){let{n:s,ap:r}=d0(n.t),o={id:n.id,g:n.g||null,r:n.r?[n.r[0],n.r[1]]:null,sens:n.sens||1,d:n.d||null,n:[],ap:r,T:[0,0,0]};for(let a of n.a||[]){let[c,u,h,d,f]=a;r.push({t:c,x:u,y:h,z:d,...typeof f=="object"?f:f===void 0?{}:{l:f}})}let l=e.corps.length;e.corps.push(o);for(let a of s){let c=e.noeuds.length;e.noeuds.push({...a,i:c,c:l}),o.n.push(c),a.depart&&(e.depart=c),a.sortie&&(e.sortie=c),a.plaque&&(e.plaques[c]=a.plaque);for(let u in a.or){let h={nom:n.id+"."+a.or[u],i:c,co:u};if(t[h.nom])throw Error("seuil en double "+h.nom);t[h.nom]=h,e.seuils.push(h)}}if(n.col){let[a,c,u,h,d,f]=n.col,m=t[a],x=t[n.id+"."+h];if(!m||!x)throw Error("collage inconnu "+a+" / "+h);let p=Ci(e),g=Ci(e);f!==void 0&&(p.g[e.corps[e.noeuds[m.i].c].g]=f),d!==void 0&&(g.g[o.g]=d);let y=qn(e,p,m.i,m.co),E=qn(e,g,x.i,x.co),S=vs[c];if(E.c!==Ri[y.c])throw Error(`${a} et ${n.id}.${h} ne se font pas face (${y.c}/${E.c})`);o.T=[0,1,2].map(A=>y.p[A]+u*S[A]-E.p[A])}else o.T=n.at||[0,0,0]}if(i.a){let n={id:"_",g:null,n:[],ap:[],T:[0,0,0],r:null,d:null};for(let[s,r,o,l,a]of i.a)n.ap.push({t:s,x:r,y:o,z:l,...typeof a=="object"?a:a===void 0?{}:{l:a}});e.corps.push(n)}if(!i.partiel&&(e.depart<0||e.sortie<0))throw Error("départ ou sortie absent");for(let n of e.corps){n.b=[];for(let s of n.n){let r=e.noeuds[s];if(!r.esc)n.b.push([r.x-.5,r.y-ci,r.z-.5,r.x+.5,r.y,r.z+.5]);else{let[o,,l]=Mn[r.esc];for(let a=0;a<4;a++){let c=-.5+a/4,u=c+.125,h=r.x+o*u,d=r.z+l*u,f=o?.125:.5,m=l?.125:.5;n.b.push([h-f,r.y-ci+a/4,d-m,h+f,r.y+(a+1)/4-.02,d+m])}}}for(let s of n.n){let r=e.noeuds[s];if(r.sortie){let[o,,l]=Mn[r.sortie],a=r.x-o*.4,c=r.z-l*.4,u=o?.1:.46,h=l?.1:.46;n.b.push([a-u,r.y,c-h,a+u,r.y+1.5,c+h])}}for(let s of n.ap)n.b.push(...f0(s))}return e.vue0=i.v||0,e}var Ci=i=>({v:i.vue0||0,n:i.depart,g:Object.fromEntries(i.ids.map(e=>[e,i.groupes[e].s0]))}),Kr=(i,e)=>e.v+"|"+e.n+"|"+i.ids.map(t=>e.g[t]).join("");function Qi(i,e,t,n,s){if(i.r){let[r,o]=h0(t-i.r[0],s-i.r[1],e*i.sens);t=r+i.r[0],s=o+i.r[1]}return i.d&&(t+=i.d[0]*e,n+=i.d[1]*e,s+=i.d[2]*e),[t+i.T[0],n+i.T[1],s+i.T[2]]}var p0=(i,e)=>i.r?e*i.sens:0;function er(i,e,t){let n=i.noeuds[t],s=i.corps[n.c];return Qi(s,s.g?e.g[s.g]:0,n.x,n.y,n.z)}function Qr(i,e,t,n){let s=i.corps[i.noeuds[t].c];return u0(n,p0(s,s.g?e.g[s.g]:0))}function qn(i,e,t,n){let s=i.noeuds[t],r=er(i,e,t),o=Qr(i,e,t,n),l=Mn[o];return{p:[r[0]+l[0]/2,r[1]+(s.esc===n?1:0),r[2]+l[2]/2],c:o}}var Iu=i=>i.esc?[i.esc,Ri[i.esc]]:li.split("");function eo(i,e){let t=[];for(let n of i.corps){let s=n.g?e.g[n.g]:0;for(let r of n.b){let o=Qi(n,s,r[0],r[1],r[2]),l=Qi(n,s,r[3],r[4],r[5]);t.push([Math.min(o[0],l[0]),o[1],Math.min(o[2],l[2]),Math.max(o[0],l[0]),l[1],Math.max(o[2],l[2])])}}return t}function Al(i,e,t){for(let n of i){let s=.012,r=1e9;for(let o=0;o<3&&s<r;o++){let l=e[o],a=n[o]+1e-4,c=n[o+3]-1e-4;if(!t[o])(l<=a||l>=c)&&(r=-1);else{let u=(a-l)/t[o],h=(c-l)/t[o];u>h&&([u,h]=[h,u]),u>s&&(s=u),h<r&&(r=h)}}if(s<r)return n}return null}function Du(i,e,t,n,s,r){let o=i.noeuds[n],l=qn(i,e,n,s),a=Mn[l.c],c=[a[2],0,a[0]],u=o.esc===s,h=o.esc?u?-1:1:0;for(let d of[.06,.3])for(let f of[-.4,-.2,0,.2,.4])if(Al(t,[l.p[0]-a[0]*d+c[0]*f,l.p[1]+(h?Math.max(0,h*d)+.02:0)+.002,l.p[2]-a[2]*d+c[2]*f],vs[r]))return!1;return!0}var Lu=(i,e)=>Math.round(i[0]*2)+","+Math.round(i[1]*2)+","+Math.round(i[2]*2)+e;function El(i,e){let t=new Map,n=i.noeuds.map(()=>[]);for(let s of i.noeuds)for(let r of Iu(s)){let o=qn(i,e,s.i,r);t.set(Lu(o.p,o.c),[s.i,r])}for(let s of i.noeuds)for(let r of Iu(s)){let o=qn(i,e,s.i,r),l=t.get(Lu(o.p,Ri[o.c]));l&&l[0]!==s.i&&n[s.i].push({a:l[0],co:r,co2:l[1],k:0})}return n}function m0(i,e,t){let s=(e[1]-i[1])/t[1];if(Math.abs(s-Math.round(s))>1e-6)return null;for(let r=0;r<3;r++)if(Math.abs(e[r]-i[r]-s*t[r])>1e-6)return null;return Math.round(s)}function to(i,e,t,n=eo(i,e)){let s=[],r=[],o=i.seuils.map(l=>qn(i,e,l.i,l.co));for(let l=0;l<o.length;l++)for(let a=l+1;a<o.length;a++){if(o[l].c!==Ri[o[a].c])continue;let c=m0(o[l].p,o[a].p,vs[t]);c&&(Du(i,e,n,i.seuils[l].i,i.seuils[l].co,t)&&Du(i,e,n,i.seuils[a].i,i.seuils[a].co,t)?s.push({a:l,b:a,k:c}):r.push({a:l,b:a,k:c}))}return{L:s,refus:r}}function Tl(i,e,t){let n=i.ids.map(c=>e.g[c]).join(""),s=n+"/"+e.v;if(t&&t.has(s))return t.get(s);let r=t&&t.get("p"+n),o=t&&t.get("s"+n);r||(r=El(i,e),o=eo(i,e),t&&(t.set("p"+n,r),t.set("s"+n,o)));let l=r.map(c=>c.slice()),{L:a}=to(i,e,e.v,o);for(let{a:c,b:u,k:h}of a){let d=i.seuils[c],f=i.seuils[u];d.i===f.i||l[d.i].some(m=>m.a===f.i)||(l[d.i].push({a:f.i,co:d.co,co2:f.co,k:h,s:[c,u]}),l[f.i].push({a:d.i,co:f.co,co2:d.co,k:-h,s:[c,u]}))}return t&&t.set(s,l),l}function no(i,e,t,n){let s=Tl(i,e,n),r=i.noeuds.length,o=Array(r).fill(1e9),l=Array(r).fill(null),a=Array(r).fill(!1);for(o[e.n]=0;;){let u=-1;for(let h=0;h<r;h++)!a[h]&&o[h]<1e9&&(u<0||o[h]<o[u])&&(u=h);if(u<0||u===t)break;a[u]=!0;for(let h of s[u]){let d=o[u]+1+(h.k?.2:0)+(i.plaques[h.a]&&h.a!==t?1e3:0);d<o[h.a]&&(o[h.a]=d,l[h.a]=[u,h])}}if(o[t]>=1e9)return null;let c=[];for(let u=t;u!==e.n;u=l[u][0])c.unshift({de:l[u][0],...l[u][1]});return c}function io(i,e,t){e={...e,n:t,g:{...e.g}};let n=i.plaques[t];return n&&(e.g[n[0]]=n[1]),e}function Nu(i,e){let t=i.groupes[e];return t.libre?[...Array(t.n).keys()]:[]}var tr=(i,e,t)=>({...i,g:{...i.g,[e]:t}}),nr=(i,e)=>({...i,v:(e%8+8)%8}),so=(i,e)=>e.n===i.sortie;var ah=0,sc=1,lh=2;var Er=1,ch=2,Vs=3,Qn=0,nn=1,Wt=2,ls=0,Gs=1,rc=2,oc=3,ac=4,fa=5;var cs=100,uh=101,hh=102,dh=103,fh=104,ph=200,mh=201,gh=202,vh=203,Tr=204,Cr=205,xh=206,_h=207,bh=208,yh=209,Mh=210,Sh=211,wh=212,Ah=213,Eh=214,Fo=0,Oo=1,Bo=2,Ls=3,zo=4,ko=5,Ns=6,Vo=7,lc=0,Th=1,Ch=2,ei=0,cc=1,uc=2,hc=3,dc=4,fc=5,pc=6,mc=7;var gc=300,vi=301,Vi=302,Rr=303,Pr=304,Go=1e3,Zn=1001,Ho=1002,mt=1003,pa=1004;var vc=1005;var Ht=1006,Rh=1007;var us=1008;var gn=1009,xc=1010,_c=1011,Hs=1012,ma=1013,vn=1014,En=1015,zn=1016,ga=1017,va=1018,hs=1020,bc=35902,yc=35899,Mc=1021,Sc=1022,kn=1023,An=1026,ti=1027,wc=1028,xa=1029,Gi=1030,_a=1031;var ba=1033,Ir=33776,Dr=33777,Lr=33778,Nr=33779,ya=35840,Ma=35841,Sa=35842,wa=35843,Aa=36196,Ea=37492,Ta=37496,Ca=37488,Ra=37489,Ur=37490,Pa=37491,Ia=37808,Da=37809,La=37810,Na=37811,Ua=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Va=37818,Ga=37819,Ha=37820,Wa=37821,qa=36492,Xa=36494,Ya=36495,Za=36283,ja=36284,Fr=36285,$a=36286;var ar=2300,Wo=2301,No=2302,Jl=2303,Kl=2400,Ql=2401,ec=2402;var Ph=3200;var Ac=0,Ih=1,xi="",fn="srgb",rs="srgb-linear",lr="linear",at="srgb";var Uo=7680;var Dh=519,Lh=512,Nh=513,Uh=514,Or=515,Fh=516,Oh=517,Ec=518,Tc=519,Bh=35044;var Cc="300 es",wn=2e3,cr=2001;function g0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var v0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(v0.Float16Array=Float16Array);function x0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zh(){let i=ur("canvas");return i.style.display="block",i}var Uu={},Us=null;function Rc(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function kh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=kh(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=kh(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function jn(...i){let e=i.join(" ");e in Uu||(Uu[e]=!0,Ve(...i))}function Vh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gh={[Fo]:Fo,[Bo]:Ns,[zo]:zo,[Ls]:ko,[Oo]:Oo,[Ns]:Bo,[Vo]:Vo,[ko]:Ls},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,qo=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function _0(i,e){return(i%e+e)%e}function Rl(i,e,t){return(1-t)*i+t*e}function Ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function y0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var it=Uc,Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(h!==x||a!==d||c!==f||u!==m){let p=a*d+c*f+u*m+h*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-l;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);g=Math.sin(g*y)/E,l=Math.sin(l*y)/E,a=a*g+d*l,c=c*g+f*l,u=u*g+m*l,h=h*g+x*l}else{a=a*g+d*l,c=c*g+f*l,u=u*g+m*l,h=h*g+x*l;let y=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=y,c*=y,u*=y,h*=y}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=l*m+u*h+a*f-c*d,e[t+1]=a*m+u*d+c*h-l*f,e[t+2]=c*m+u*f+l*d-a*h,e[t+3]=u*m-l*h-a*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),d=a(n/2),f=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],h=t[10],d=n+l+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,t=Math.sin(t*c)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fc=class Fc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),h=2*(r*n-o*t);return this.x=t+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=s+a*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;var O=Fc,Pl=new O,Fu=new Jn,Oc=class Oc{constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],E=s[4],S=s[7],A=s[2],w=s[5],v=s[8];return r[0]=o*x+l*y+a*A,r[3]=o*p+l*E+a*w,r[6]=o*g+l*S+a*v,r[1]=c*x+u*y+h*A,r[4]=c*p+u*E+h*w,r[7]=c*g+u*S+h*v,r[2]=d*x+f*y+m*A,r[5]=d*p+f*E+m*w,r[8]=d*g+f*S+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=u*o-l*c,d=l*a-u*r,f=c*r-o*a,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(l*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*a)*x,e[5]=(s*r-l*t)*x,e[6]=f*x,e[7]=(n*a-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(e,t)),this}rotate(e){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var Xe=Oc,Il=new Xe,Ou=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var Qe=M0();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=ur("canvas")),_s.width=e.width,_s.height=e.height;let s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var w0=0,Ll=new O,an=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Ht,o=us,l=kn,a=gn,c=i.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Br(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Go:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Go:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=gc;an.DEFAULT_ANISOTROPY=1;var Bc=class Bc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],u=a[4],h=a[8],d=a[1],f=a[5],m=a[9],x=a[2],p=a[6],g=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(f+1)/2,A=(g+1)/2,w=(u+d)/4,v=(h+x)/4,_=(m+p)/4;return E>S&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=v/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=_/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bc.prototype.isVector4=!0;var _t=Bc,Yo=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var da=class da{constructor(e,t,n,s,r,o,l,a,c,u,h,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,u,h,d,f,m,x,p)}set(e,t,n,s,r,o,l,a,c,u,h,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new da().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=l*u,x=l*h;t[0]=a*u,t[4]=-a*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-l*a,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*a}else if(e.order==="YXZ"){let d=a*u,f=a*h,m=c*u,x=c*h;t[0]=d+x*l,t[4]=m*l-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=f*l-m,t[6]=x+d*l,t[10]=o*a}else if(e.order==="ZXY"){let d=a*u,f=a*h,m=c*u,x=c*h;t[0]=d-x*l,t[4]=-o*h,t[8]=m+f*l,t[1]=f+m*l,t[5]=o*u,t[9]=x-d*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=l*u,x=l*h;t[0]=a*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=a*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,f=o*c,m=l*a,x=l*c;t[0]=a*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*a,f=o*c,m=l*a,x=l*c;t[0]=a*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=l*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,E0)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Pi.crossVectors(n,hn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Pi.crossVectors(n,hn)),Pi.normalize(),oo.crossVectors(hn,Pi),s[0]=Pi.x,s[4]=oo.x,s[8]=hn.x,s[1]=Pi.y,s[5]=oo.y,s[9]=hn.y,s[2]=Pi.z,s[6]=oo.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],E=n[7],S=n[11],A=n[15],w=s[0],v=s[4],_=s[8],R=s[12],C=s[1],L=s[5],z=s[9],I=s[13],B=s[2],W=s[6],Y=s[10],N=s[14],k=s[3],F=s[7],Z=s[11],ie=s[15];return r[0]=o*w+l*C+a*B+c*k,r[4]=o*v+l*L+a*W+c*F,r[8]=o*_+l*z+a*Y+c*Z,r[12]=o*R+l*I+a*N+c*ie,r[1]=u*w+h*C+d*B+f*k,r[5]=u*v+h*L+d*W+f*F,r[9]=u*_+h*z+d*Y+f*Z,r[13]=u*R+h*I+d*N+f*ie,r[2]=m*w+x*C+p*B+g*k,r[6]=m*v+x*L+p*W+g*F,r[10]=m*_+x*z+p*Y+g*Z,r[14]=m*R+x*I+p*N+g*ie,r[3]=y*w+E*C+S*B+A*k,r[7]=y*v+E*L+S*W+A*F,r[11]=y*_+E*z+S*Y+A*Z,r[15]=y*R+E*I+S*N+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=a*f-c*d,E=l*f-c*h,S=l*d-a*h,A=o*f-c*u,w=o*d-a*u,v=o*h-l*u;return t*(x*y-p*E+g*S)-n*(m*y-p*A+g*w)+s*(m*E-x*A+g*v)-r*(m*S-x*w+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*l-n*o,E=t*a-s*o,S=t*c-r*o,A=n*a-s*l,w=n*c-r*l,v=s*c-r*a,_=u*x-h*m,R=u*p-d*m,C=u*g-f*m,L=h*p-d*x,z=h*g-f*x,I=d*g-f*p,B=y*I-E*z+S*L+A*C-w*R+v*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return e[0]=(l*I-a*z+c*L)*W,e[1]=(s*z-n*I-r*L)*W,e[2]=(x*v-p*w+g*A)*W,e[3]=(d*w-h*v-f*A)*W,e[4]=(a*C-o*I-c*R)*W,e[5]=(t*I-s*C+r*R)*W,e[6]=(p*S-m*v-g*E)*W,e[7]=(u*v-d*S+f*E)*W,e[8]=(o*z-l*C+c*_)*W,e[9]=(n*C-t*z-r*_)*W,e[10]=(m*w-x*S+g*y)*W,e[11]=(h*S-u*w-f*y)*W,e[12]=(l*R-o*L-a*_)*W,e[13]=(t*L-n*R+s*_)*W,e[14]=(x*E-m*A-p*y)*W,e[15]=(u*A-h*E+d*y)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,u=o+o,h=l+l,d=r*c,f=r*u,m=r*h,x=o*u,p=o*h,g=l*h,y=a*c,E=a*u,S=a*h,A=n.x,w=n.y,v=n.z;return s[0]=(1-(x+g))*A,s[1]=(f+S)*A,s[2]=(m-E)*A,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(d+g))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(m+E)*v,s[9]=(p-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=bs.set(s[0],s[1],s[2]).length(),l=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Dn.copy(this);let c=1/o,u=1/l,h=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=wn,a=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(a)m=r/(o-r),x=o*r/(o-r);else if(l===wn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===cr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=wn,a=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(a)m=1/(o-r),x=o/(o-r);else if(l===wn)m=-2/(o-r),x=-(o+r)/(o-r);else if(l===cr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};da.prototype.isMatrix4=!0;var xt=da,bs=new O,Dn=new xt,A0=new O(0,0,0),E0=new O(1,1,1),Pi=new O,oo=new O,hn=new O,zu=new xt,ku=new Jn,Ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,Vu=new O,ys=new Jn,ui=new xt,ao=new O,ir=new O,C0=new O,R0=new Jn,Gu=new O(1,0,0),Hu=new O(0,1,0),Wu=new O(0,0,1),qu={type:"added"},P0={type:"removed"},Ms={type:"childadded",child:null},Nl={type:"childremoved",child:null},Ul=!0,Fl=!0,On=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Ni,n=new Jn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Xe}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Ul,this.matrixWorldAutoUpdate=Fl,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(ir,ao,this.up):ui.lookAt(ao,ir,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ui),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl=e}};On.DEFAULT_UP=new O(0,1,0);var Jt=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},es={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=_0(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=Hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Qe.workingToColorSpace($t.copy(this),e),Math.round(nt($t.r*255,0,255))*65536+Math.round(nt($t.g*255,0,255))*256+Math.round(nt($t.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=fn){Qe.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(es),Ln.s===0&&(Ln.h=es.h),es.s===0&&(es.h=Ln.h);let n=Rl(Ln.h,es.h,t),s=Rl(Ln.s,es.s,t),r=Rl(Ln.l,es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Ge;Ge.NAMES=Hh;var Ui=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new O,hi=new O,Bl=new O,di=new O,Ss=new O,ws=new O,Xu=new O,zl=new O,kl=new O,Vl=new O,Gl=new _t,Hl=new _t,Wl=new _t,fr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),hi.subVectors(n,t),Bl.subVectors(e,t);let o=Nn.dot(Nn),l=Nn.dot(hi),a=Nn.dot(Bl),c=hi.dot(hi),u=hi.dot(Bl),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*a-l*u)*d,m=(o*u-l*a)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,di)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,di.x),a.addScaledVector(o,di.y),a.addScaledVector(l,di.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gl.setScalar(0),Hl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),hi.subVectors(e,t),Nn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Nn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Ss.subVectors(s,n),ws.subVectors(r,n),zl.subVectors(e,n);let a=Ss.dot(zl),c=ws.dot(zl);if(a<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let u=Ss.dot(kl),h=ws.dot(kl);if(u>=0&&h<=u)return t.copy(s);let d=a*h-u*c;if(d<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(Ss,o);Vl.subVectors(e,r);let f=Ss.dot(Vl),m=ws.dot(Vl);if(m>=0&&f<=m)return t.copy(r);let x=f*c-a*m;if(x<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(ws,l);let p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return Xu.subVectors(r,s),l=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Xu,l);let g=1/(p+x+d);return o=x*g,l=d*g,t.copy(n).addScaledVector(Ss,o).addScaledVector(ws,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sr),co.subVectors(this.max,sr),As.subVectors(e.a,sr),Es.subVectors(e.b,sr),Ts.subVectors(e.c,sr),!ql(D0,As,Es,Ts,co)))return!1;Ii.subVectors(Es,As),Di.subVectors(Ts,Es),ts.subVectors(As,Ts);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-ts.y,ts.x,0];return ql(t,As,Es,Ts,co)?(uo.crossVectors(Ii,Di),t=[uo.x,uo.y,uo.z],ql(t,As,Es,Ts,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,lo=new Fi,As=new O,Es=new O,Ts=new O,Ii=new O,Di=new O,ts=new O,sr=new O,co=new O,uo=new O,ns=new O,D0=[1,0,0,0,1,0,0,0,1];function ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let l=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),a=e.dot(ns),c=t.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var It=new O,ho=new it,L0=0,lt=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):b0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):y0(e,this.array)}};var pr=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mr=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var en=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},N0=new Fi,rr=new O,Xl=new O,os=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Xl)),this.expandByPoint(rr.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},U0=0,Sn=new xt,Yl=new On,Cs=new O,dn=new Fi,or=new Fi,Xn=new O,fo=new O,po=new O,Bt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g0(e)?mr:pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,dn.min),po.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];or.setFromBufferAttribute(l),this.morphTargetsRelative?(fo.addVectors(dn.min,or.min),po.addVectors(dn.max,or.max),dn.expandByPoint(fo),dn.expandByPoint(po)):(dn.expandByPoint(or.min),dn.expandByPoint(or.max))}dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Xn.fromBufferAttribute(l,c),a&&(Cs.fromBufferAttribute(e,c),Xn.add(Cs)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new O,a[R]=new O;let u=new O,h=new O,d=new O,f=new it,m=new it,x=new it,p=new O,g=new O;function y(R,C,L){c[R]=c[C]=c[L]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),h.sub(u),d.sub(u),m.sub(f),x.sub(f);let z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(z),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(z),l[R].add(p),l[C].add(p),l[L].add(p),a[R].add(g),a[C].add(g),a[L].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,C=E.length;R<C;++R){let L=E[R],z=L.start,I=L.count;for(let B=z,W=Math.min(e.count,z+I);B<W;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new O,A=new O,w=new O,v=new O;function _(R){w.fromBufferAttribute(s,R),v.copy(w);let C=l[R];S.copy(C),S.sub(w.multiplyScalar(w.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),A.crossVectors(v,C);let z=A.dot(a[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,z)}for(let R=0,C=n.count;R<C;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,l=new O,a=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),l.add(u),a.add(u),c.add(u),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(l,a){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(a.length*u),f=0,m=0;for(let x=0,p=a.length;x<p;x++){l.isInterleavedBufferAttribute?f=a[x]*l.data.stride+l.offset:f=a[x]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new lt(d,u,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=new O,F0=new O,O0=new Xe,Fn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zl.subVectors(n,t).cross(F0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O0.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},B0=0,Oi=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Gs,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=Cr,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new O,jl=new O,mo=new O,go=new O,gr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mo),l=go.dot(this.direction),a=-go.dot(mo),c=go.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*a-l,d=o*l-a,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*l)+d*(o*h+d+2*a)+c}else d=r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d=-r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d<=-m?(h=Math.max(0,-(-o*r+l)),d=h>0?-r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(h=Math.max(0,-(o*r+l)),d=h>0?r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jl).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,y=n.y-o.y,E=n.z-o.z,S=Math.abs(a),A=Math.abs(c),w=Math.abs(u),v,_,R,C,L,z,I,B,W,Y,N,k;if(S>=A&&S>=w?(R=a,z=h,W=m,k=g,a>=0?(v=c,_=u,C=d,L=f,I=x,B=p,Y=y,N=E):(v=u,_=c,C=f,L=d,I=p,B=x,Y=E,N=y)):A>=w?(R=c,z=d,W=x,k=y,c>=0?(v=u,_=a,C=f,L=h,I=p,B=m,Y=E,N=g):(v=a,_=u,C=h,L=f,I=m,B=p,Y=g,N=E)):(R=u,z=f,W=p,k=E,u>=0?(v=a,_=c,C=h,L=d,I=m,B=x,Y=g,N=y):(v=c,_=a,C=d,L=h,I=x,B=m,Y=y,N=g)),R===0)return null;let F=v/R,Z=_/R,ie=1/R,oe=C-F*z,Pe=L-Z*z,X=I-F*W,se=B-Z*W,pe=Y-F*k,ye=N-Z*k,ae=pe*se-ye*X,we=oe*ye-Pe*pe,Ze=X*Pe-se*oe;if(s){if(ae<0||we<0||Ze<0)return null}else if((ae<0||we<0||Ze<0)&&(ae>0||we>0||Ze>0))return null;let Fe=ae+we+Ze;if(Fe===0)return null;let ht=ie*(ae*z+we*W+Ze*k);return(Fe>0?ht<0:ht>0)?null:this.at(ht/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bs=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yu=new xt,is=new gr,vo=new os,Zu=new O,xo=new O,_o=new O,bo=new O,ju=new O,$u=new O,Ju=new O,yo=new it,Mo=new it,So=new it,$l=new _t,wo=new _t,Ku=new O,Ao=new O,wt=class extends On{constructor(e=new Bt,t=new Bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){wo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&($l.fromBufferAttribute(o[c],t),l?wo.addScaledVector($l,h):wo.addScaledVector($l.sub(n),h))}n.add(wo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(vo.containsPoint(is.origin)===!1&&(is.intersectSphere(vo,Zu)===null||is.origin.distanceToSquared(Zu)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),is.copy(e.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,A=E;S<A;S+=3){let w=l.getX(S),v=l.getX(S+1),_=l.getX(S+2);s=Eo(this,g,e,n,c,u,h,w,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=l.getX(p),E=l.getX(p+1),S=l.getX(p+2);s=Eo(this,o,e,n,c,u,h,y,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,A=E;S<A;S+=3){let w=S,v=S+1,_=S+2;s=Eo(this,g,e,n,c,u,h,w,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,E=p+1,S=p+2;s=Eo(this,o,e,n,c,u,h,y,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function z0(i,e,t,n,s,r,o,l){let a;if(e.side===nn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Qn,l),a===null)return null;Ao.copy(l),Ao.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:i}}function Eo(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,xo),i.getVertexAttribute("position",a,_o),i.getVertexAttribute("position",c,bo);let u=z0(i,e,t,n,xo,_o,bo,Ku);if(u){let h=new O;fr.getBarycoord(Ku,xo,_o,bo,h),s&&(i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",a,Mo),i.getVertexAttribute("uv",c,So),u.uv=new it().addScaledVector(yo,h.x).addScaledVector(Mo,h.y).addScaledVector(So,h.z)),r&&(i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",a,Mo),i.getVertexAttribute("uv1",c,So),u.uv1=new it().addScaledVector(yo,h.x).addScaledVector(Mo,h.y).addScaledVector(So,h.z)),o&&(i.getVertexAttribute("normal",l,ju),i.getVertexAttribute("normal",a,$u),i.getVertexAttribute("normal",c,Ju),u.normal=new O().addScaledVector(ju,h.x).addScaledVector($u,h.y).addScaledVector(Ju,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new O,materialIndex:0};fr.getNormal(xo,_o,bo,d.normal),u.face=d,u.barycoord=h}return u}var jo=class extends an{constructor(e=null,t=1,n=1,s,r,o,l,a,c=mt,u=mt,h,d){super(null,o,l,a,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ss=new os,k0=new it(.5,.5),To=new O,as=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],E=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,g-m,A-y).normalize(),s[1].setComponents(c+o,f+u,g+m,A+y).normalize(),s[2].setComponents(c+l,f+h,g+x,A+E).normalize(),s[3].setComponents(c-l,f-h,g-x,A-E).normalize(),n)s[4].setComponents(a,d,p,S).normalize(),s[5].setComponents(c-a,f-d,g-p,A-S).normalize();else if(s[4].setComponents(c-a,f-d,g-p,A-S).normalize(),t===wn)s[5].setComponents(c+a,f+d,g+p,A+S).normalize();else if(t===cr)s[5].setComponents(a,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=k0.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new xt,$o=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jo=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eh=new xt,tc=new gr,Co=new os,Ro=new O,xr=class extends On{constructor(e=new Bt,t=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;eh.copy(s).invert(),tc.copy(e.ray).applyMatrix4(eh);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);Ro.fromBufferAttribute(h,p),th(Ro,p,a,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ro.fromBufferAttribute(h,m),th(Ro,m,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function th(i,e,t,n,s,r,o){let l=tc.distanceSqToPoint(i);if(l<t){let a=new O;tc.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _r=class extends an{constructor(e=[],t=vi,n,s,r,o,l,a,c,u){super(e,t,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bn=class extends an{constructor(e,t,n=vn,s,r,o,l=mt,a=mt,c,u=An,h=1){if(u!==An&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},br=class extends Bn{constructor(e,t=vn,n=vi,s,r,o=mt,l=mt,a,c=An){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zs=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2));function m(x,p,g,y,E,S,A,w,v,_,R){let C=S/v,L=A/_,z=S/2,I=A/2,B=w/2,W=v+1,Y=_+1,N=0,k=0,F=new O;for(let Z=0;Z<Y;Z++){let ie=Z*L-I;for(let oe=0;oe<W;oe++){let Pe=oe*C-z;F[x]=Pe*y,F[p]=ie*E,F[g]=B,c.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[g]=w>0?1:-1,u.push(F.x,F.y,F.z),h.push(oe/v),h.push(1-Z/_),N+=1}}for(let Z=0;Z<_;Z++)for(let ie=0;ie<v;ie++){let oe=d+ie+W*Z,Pe=d+ie+W*(Z+1),X=d+(ie+1)+W*(Z+1),se=d+(ie+1)+W*Z;a.push(oe,Pe,se),a.push(Pe,X,se),k+=6}l.addGroup(f,k,R),f+=k,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mr=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new O,u=new it;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,a.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new en(o,3)),this.setAttribute("normal",new en(l,3)),this.setAttribute("uv",new en(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var gi=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,h=e/l,d=t/a,f=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let y=g*d-o;for(let E=0;E<c;E++){let S=E*h-r;m.push(S,-y,0),x.push(0,0,1),p.push(E/l),p.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let E=y+c*g,S=y+c*(g+1),A=y+1+c*(g+1),w=y+1+c*g;f.push(E,S,w),f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new en(m,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nh(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function V0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ic(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Wh={clone:ds,merge:Kt},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=V0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ko=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qo=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,l=2*t-n;break;case ec:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,a=2*n-t;break;case ec:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-f)*p+(1.5+f)*x+.5*m,S=f*p-f*x;for(let A=0;A!==l;++A)r[A]=g*o[u+A]+y*o[c+A]+E*o[a+A]+S*o[h+A];return r}},na=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==l;++d)r[d]=o[c+d]*h+o[a+d]*u;return r}},ia=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sa=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==l;++p)r[p]=o[c+p]*x+o[a+p]*m;return r}let d=l*2,f=e-1;for(let m=0;m!==l;++m){let x=o[c+m],p=o[a+m],g=f*d+m*2,y=h[g],E=h[g+1],S=e*d+m*2,A=u[S],w=u[S+1],v=q0(n,t,y,A,s);r[m]=qh(v,x,E,w,p)}return r}};function qh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function W0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function q0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=qh(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=W0(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Po(e.settings)&&(n.settings={inTangents:Rs(e.settings.inTangents,Array),outTangents:Rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Po(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Po(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){ze("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){ze("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&x0(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)a=!0;else{let h=l*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let h=l*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Wo;var zi=class extends mn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=ar;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="color";var oa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="number";var aa=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Jn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Sr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends mn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ar;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xh=new ca,ua=class{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=new O,Do=new Jn,Yn=new O,wr=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Do,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Do,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Io,Do,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Do,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new O,rh=new it,oh=new it,pn=class extends wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,rh,oh),t.subVectors(oh,rh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kn=class extends wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ar=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ps=-90,Is=1,ks=class extends On{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Ps,Is,e,t);s.layers=this.layers,this.add(s);let r=new pn(Ps,Is,e,t);r.layers=this.layers,this.add(r);let o=new pn(Ps,Is,e,t);o.layers=this.layers,this.add(o);let l=new pn(Ps,Is,e,t);l.layers=this.layers,this.add(l);let a=new pn(Ps,Is,e,t);a.layers=this.layers,this.add(a);let c=new pn(Ps,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ha=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",X0=new RegExp("["+Dc+"]","g"),Lc="[^"+Dc+"]",Y0="[^"+Dc.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",Lc),j0=/(WCOD+)?/.source.replace("WCOD",Y0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),K0=new RegExp("^"+Z0+j0+$0+J0+"$"),Q0=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],nc=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(e){let t=K0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(t.objectIndex)||Lo.includes(s)||Lo.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=nc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var zc=class zc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zc.prototype.isMatrix2=!0;var ic=zc;function Nc(i,e,t,n){let s=ef(n);switch(t){case Mc:return i*e;case wc:return i*e/s.components*s.byteLength;case xa:return i*e/s.components*s.byteLength;case Gi:return i*e*2/s.components*s.byteLength;case _a:return i*e*2/s.components*s.byteLength;case Sc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case ba:return i*e*4/s.components*s.byteLength;case Ir:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:case wa:return Math.max(i,16)*Math.max(e,8)/4;case ya:case Sa:return Math.max(i,8)*Math.max(e,8)/2;case Aa:case Ea:case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ur:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qa:case Xa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Za:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fr:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ef(i){switch(i){case gn:case xc:return{byteLength:1,components:1};case Hs:case _c:case zn:return{byteLength:2,components:1};case ga:case va:return{byteLength:2,components:4};case vn:case ma:case En:return{byteLength:4,components:1};case bc:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nf(i){let e=new WeakMap;function t(a,c){let u=a.array,h=a.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),a.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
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
#endif`,of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,xf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jf=`#ifdef USE_ANISOTROPY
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,tp=`uniform sampler2D dfgLUT;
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:sf,alphahash_pars_fragment:rf,alphamap_fragment:of,alphamap_pars_fragment:af,alphatest_fragment:lf,alphatest_pars_fragment:cf,aomap_fragment:uf,aomap_pars_fragment:hf,batching_pars_vertex:df,batching_vertex:ff,begin_vertex:pf,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:vf,bumpmap_pars_fragment:xf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:wf,color_pars_vertex:Af,color_vertex:Ef,common:Tf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Rf,displacementmap_vertex:Pf,emissivemap_fragment:If,emissivemap_pars_fragment:Df,colorspace_fragment:Lf,colorspace_pars_fragment:Nf,envmap_fragment:Uf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:jf,envmap_vertex:zf,fog_vertex:kf,fog_pars_vertex:Vf,fog_fragment:Gf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:qf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:Yf,lights_pars_begin:Zf,lights_toon_fragment:$f,lights_toon_pars_fragment:Jf,lights_phong_fragment:Kf,lights_phong_pars_fragment:Qf,lights_physical_fragment:ep,lights_physical_pars_fragment:tp,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,lightprobes_pars_fragment:rp,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:up,map_pars_fragment:hp,map_particle_fragment:dp,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:vp,morphnormal_vertex:xp,morphtarget_pars_vertex:_p,morphtarget_vertex:bp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:wp,normal_vertex:Ap,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Pp,opaque_fragment:Ip,packing:Dp,premultiplied_alpha_fragment:Lp,project_vertex:Np,dithering_fragment:Up,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:kp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Gp,skinbase_vertex:Hp,skinning_pars_vertex:Wp,skinning_vertex:qp,skinnormal_vertex:Xp,specularmap_fragment:Yp,specularmap_pars_fragment:Zp,tonemapping_fragment:jp,tonemapping_pars_fragment:$p,transmission_fragment:Jp,transmission_pars_fragment:Kp,uv_pars_fragment:Qp,uv_pars_vertex:em,uv_vertex:tm,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:om,cube_vert:am,cube_frag:lm,depth_vert:cm,depth_frag:um,distance_vert:hm,distance_frag:dm,equirect_vert:fm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:vm,meshbasic_frag:xm,meshlambert_vert:_m,meshlambert_frag:bm,meshmatcap_vert:ym,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:Am,meshphong_frag:Em,meshphysical_vert:Tm,meshphysical_frag:Cm,meshtoon_vert:Rm,meshtoon_frag:Pm,points_vert:Im,points_frag:Dm,shadow_vert:Lm,shadow_frag:Nm,sprite_vert:Um,sprite_frag:Fm},Vr=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ls});r.uniforms.tEquirect.value=t;let o=new wt(s,r),l=t.minFilter;return t.minFilter===us&&(t.minFilter=Ht),new ks(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},el=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ks(1,10,null),this._boxMesh=new wt(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vi||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,e,t){return new Vr(i,{minFilter:us,generateMipmaps:e,type:zn,colorSpace:rs,depthBuffer:t})}function qs(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:nn,blending:ls,depthTest:!1,depthWrite:!1})}function Yh(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zh(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Om=256,jh=256,Bm=512,Gc=class{constructor(e){this._cubeMapGenerator=new el(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ja(6/r),16),Om),l=Math.min(2*o,jh),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=tl(o,!1,!1),n.texture.minFilter=Ht);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zm());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vi||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ja(s),jh),Bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function zm(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ii={basic:{uniforms:Kt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Kt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Kt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Kt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Kt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Kt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Kt([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Kt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Kt([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Kt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Kt([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Kt([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Kt([_e.lights,_e.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ii.physical={uniforms:Kt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ka={r:0,b:0,g:0},km=new xt,md=new Xe;md.set(-1,0,0,0,1,0,0,0,1);function Vm(i,e,t,n,s,r){let o=new Ge(0),l=s===!0?0:1,a,c,u=null,h=0,d=null,f=new WeakMap,m=null;function x(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let v=w.mapping;(v===vi||v===Vi||v===Rr||v===Pr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(A):w=e.get(w)}return w}function p(A){let w=A.background,v=f.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(A,v));let _=A.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==_){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Gc(i)),v.renderTarget=m.fromTexture(w,_,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function g(A){let w=!1,v=x(A);v===null?E(o,l):v&&v.isColor&&(E(v,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,w){let v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new wt(new zs(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:ds(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=Qe.getTransfer(v.colorSpace)!==at,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new wt(new gi(2,2),new Ct({name:"BackgroundMaterial",uniforms:ds(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=Qe.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function E(A,w){A.getRGB(Ka,Ic(i)),t.buffers.color.setClear(Ka.r,Ka.g,Ka.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),l=w,E(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,E(o,l)},render:g,addToRenderList:y,dispose:S}}function Gm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(L,z,I,B,W){let Y=!1,N=h(L,B,I,z);r!==N&&(r=N,c(r.object)),Y=f(L,B,I,W),Y&&m(L,B,I,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(L,z,I,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function a(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,z,I,B){let W=B.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let N=L.isInstancedMesh===!0?L.id:0,k=Y[N];k===void 0&&(k={},Y[N]=k);let F=k[I.id];F===void 0&&(F={},k[I.id]=F);let Z=F[W];return Z===void 0&&(Z=d(a()),F[W]=Z),Z}function d(L){let z=[],I=[],B=[];for(let W=0;W<t;W++)z[W]=0,I[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:I,attributeDivisors:B,object:L,attributes:{},index:null}}function f(L,z,I,B){let W=r.attributes,Y=z.attributes,N=0,k=I.getAttributes();for(let F in k)if(k[F].location>=0){let ie=W[F],oe=Y[F];if(oe===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor)),ie===void 0||ie.attribute!==oe||oe&&ie.data!==oe.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function m(L,z,I,B){let W={},Y=z.attributes,N=0,k=I.getAttributes();for(let F in k)if(k[F].location>=0){let ie=Y[F];ie===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let oe={};oe.attribute=ie,ie&&ie.data&&(oe.data=ie.data),W[F]=oe,N++}r.attributes=W,r.attributesNum=N,r.index=B}function x(){let L=r.newAttributes;for(let z=0,I=L.length;z<I;z++)L[z]=0}function p(L){g(L,0)}function g(L,z){let I=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;I[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),W[L]!==z&&(i.vertexAttribDivisor(L,z),W[L]=z)}function y(){let L=r.newAttributes,z=r.enabledAttributes;for(let I=0,B=z.length;I<B;I++)z[I]!==L[I]&&(i.disableVertexAttribArray(I),z[I]=0)}function E(L,z,I,B,W,Y,N){N===!0?i.vertexAttribIPointer(L,z,I,W,Y):i.vertexAttribPointer(L,z,I,B,W,Y)}function S(L,z,I,B){x();let W=B.attributes,Y=I.getAttributes(),N=z.defaultAttributeValues;for(let k in Y){let F=Y[k];if(F.location>=0){let Z=W[k];if(Z===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let ie=Z.normalized,oe=Z.itemSize,Pe=e.get(Z);if(Pe===void 0)continue;let X=Pe.buffer,se=Pe.type,pe=Pe.bytesPerElement,ye=se===i.INT||se===i.UNSIGNED_INT||Z.gpuType===ma;if(Z.isInterleavedBufferAttribute){let ae=Z.data,we=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ze=Z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Fe=0;Fe<F.locationSize;Fe++)g(F.location+Fe,ae.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<F.locationSize;Fe++)p(F.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Fe=0;Fe<F.locationSize;Fe++)E(F.location+Fe,oe/F.locationSize,se,ie,we*pe,(Ze+oe/F.locationSize*Fe)*pe,ye)}else{if(Z.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)g(F.location+ae,Z.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ae=0;ae<F.locationSize;ae++)p(F.location+ae);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ae=0;ae<F.locationSize;ae++)E(F.location+ae,oe/F.locationSize,se,ie,oe*pe,oe/F.locationSize*ae*pe,ye)}}else if(N!==void 0){let ie=N[k];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(F.location,ie);break;case 3:i.vertexAttrib3fv(F.location,ie);break;case 4:i.vertexAttrib4fv(F.location,ie);break;default:i.vertexAttrib1fv(F.location,ie)}}}}y()}function A(){R();for(let L in n){let z=n[L];for(let I in z){let B=z[I];for(let W in B){let Y=B[W];for(let N in Y)u(Y[N].object),delete Y[N];delete B[W]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let I in z){let B=z[I];for(let W in B){let Y=B[W];for(let N in Y)u(Y[N].object),delete Y[N];delete B[W]}}delete n[L.id]}function v(L){for(let z in n){let I=n[z];for(let B in I){let W=I[B];if(W[L.id]===void 0)continue;let Y=W[L.id];for(let N in Y)u(Y[N].object),delete Y[N];delete W[L.id]}}}function _(L){for(let z in n){let I=n[z],B=L.isInstancedMesh===!0?L.id:0,W=I[B];if(W!==void 0){for(let Y in W){let N=W[Y];for(let k in N)u(N[k].object),delete N[k];delete W[Y]}delete I[B],Object.keys(I).length===0&&delete n[z]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Hm(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),t.update(c,n,u))}function l(a,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Wm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let _=v===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==gn&&v!==En&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=a(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:w}}function qm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Fn,l=new Xe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,E=y*4,S=g.clippingState||null;a.value=S,S=u(m,d,E,f);for(let A=0;A!==E;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=a.value,m!==!0||p===null){let g=f+x*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,S=f;E!==x;++E,S+=4)o.copy(h[E]).applyMatrix4(y,l),o.normal.toArray(p,S),p[S+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var $h=256,Xm=3,Ym=20,gd=256,vd=16,Zm=3,jm=new O,$m=new Ge,nl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new el(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=jm}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,m=a.autoClearStencil,x=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(e.background=a.getClearColor($m));let p=new ks(n,s,u);return p.position.copy(l),p.update(a,e),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($h,Ja(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===Vi?this._setSize(e.image.length===0?$h:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tl(e,!1,!1),n=Math.log2(e)-Xm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jm(),this._integrationMaterial=Km());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Zm)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(gd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Jm(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function Km(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function Qm(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ym}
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
	`)}function e1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Rr||f===Pr)if(e.has(d)){let m=e.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Vr(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),l(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Rr||f===Pr,x=f===vi||f===Vi;if(m||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new nl(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&a(y)?(n===null&&(n=new nl(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function l(d,f){return f===Rr?d.mapping=vi:f===Pr&&(d.mapping=Vi),d}function a(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function t1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function n1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){a(m.target)}function a(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,E=p.count>=65535?mr:pr,S=new E(Math.ceil(y/3)*6,1),A=S.array;if(x!==null){let v=x.array;g=x.version;for(let _=0,R=0;_<y;_+=3){let C=v[_+0],L=v[_+1],z=v[_+2];A[R++]=C,A[R++]=L,A[R++]=L,A[R++]=z,A[R++]=z,A[R++]=C}}else{g=p.version;for(let v=0,_=0;v<y;v+=3){let R=v+0,C=v+1,L=v+2;A[_++]=R,A[_++]=C,A[_++]=C,A[_++]=L,A[_++]=L,A[_++]=R}}S.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,S)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&a(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function i1(i,e,t){let n;function s(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function s1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function r1(i,e,t){let n=new WeakMap,s=new _t;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==h){let R=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let S=l.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*A*4*h),v=new hr(w,S,A,h);v.type=En,v.needsUpdate=!0;let _=E*4;for(let C=0;C<h;C++){let L=p[C],z=g[C],I=y[C],B=S*A*4*C;for(let W=0;W<L.count;W++){let Y=W*_;f===!0&&(s.fromBufferAttribute(L,W),w[B+Y+0]=s.x,w[B+Y+1]=s.y,w[B+Y+2]=s.z,w[B+Y+3]=0),m===!0&&(s.fromBufferAttribute(z,W),w[B+Y+4]=s.x,w[B+Y+5]=s.y,w[B+Y+6]=s.z,w[B+Y+7]=0),x===!0&&(s.fromBufferAttribute(I,W),w[B+Y+8]=s.x,w[B+Y+9]=s.y,w[B+Y+10]=s.z,w[B+Y+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new it(S,A)},n.set(l,d),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function o1(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var a1={[cc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[dc]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function l1(i,e,t,n,s,r){let o=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new Bt;u.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new en([0,2,0,0,2,0],2));let h=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new wt(u,h),f=new Kn(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,E=[],S=!1,A=performance.now();this.setSize=function(w,v){o.setSize(w,v),l!==null&&l.setSize(w,v),a!==null&&a.setSize(w,v);for(let _=0;_<E.length;_++){let R=E[_];R.setSize&&R.setSize(w,v)}},this.setEffects=function(w){E=w,S=E.length>0&&E[0].isRenderPass===!0;let v=o.width,_=o.height;E.length>0&&l===null&&(l=new tn(v,_,{type:zn,depthBuffer:!1,stencilBuffer:!1}),a=new tn(v,_,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(C=>C.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Bn(v,_),r===!0&&(c.format=ti,c.type=hs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let C=0;C<E.length;C++){let L=E[C];L.setSize&&L.setSize(v,_),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,v){if(p||w.toneMapping===ei&&E.length===0)return!1;if(y=v,v!==null){let _=v.width,R=v.height;(o.width!==_||o.height!==R)&&this.setSize(_,R)}return S===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ei,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,p=!0;let v=performance.now(),_=(v-A)/1e3;A=v;let R=o,C=l;for(let L=0;L<E.length;L++){let z=E[L];z.enabled!==!1&&(z.render(w,C,R,_),z.needsSwap!==!1&&(R=C,C=C===l?a:l))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,h.defines={},Qe.getTransfer(m)===at&&(h.defines.SRGB_TRANSFER="");let L=a1[x];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(y),w.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var xd=new an,_d=new Bn(1,1),bd=new br(1),yd=new hr,Md=new Zo,Sd=new _r,Jh=[],Kh=[],Qh=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=Kh[e];t===void 0&&(t=new Int32Array(e),Kh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function c1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),Ut(t,n)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),Ut(t,n)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Qh.set(n),i.uniformMatrix4fv(this.addr,!1,Qh),Ut(t,n)}}function g1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function b1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function rl(i){return i.version===0&&(i.compareFunction=Tc,i.needsUpdate=!0),i}function w1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(_d):r=xd,t.setTexture2D(e||r,s)}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Md,s)}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(bd):r=Sd,t.setTextureCube(e||r,s)}function T1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yd,s)}function C1(i){switch(i){case 5126:return c1;case 35664:return u1;case 35665:return h1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return v1;case 35668:case 35672:return x1;case 35669:case 35673:return _1;case 5125:return b1;case 36294:return y1;case 36295:return M1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}function R1(i,e){i.uniform1fv(this.addr,e)}function P1(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function I1(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function D1(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function L1(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function N1(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function U1(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function F1(i,e){i.uniform1iv(this.addr,e)}function O1(i,e){i.uniform2iv(this.addr,e)}function B1(i,e){i.uniform3iv(this.addr,e)}function z1(i,e){i.uniform4iv(this.addr,e)}function k1(i,e){i.uniform1uiv(this.addr,e)}function V1(i,e){i.uniform2uiv(this.addr,e)}function G1(i,e){i.uniform3uiv(this.addr,e)}function H1(i,e){i.uniform4uiv(this.addr,e)}function W1(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rl(_d):o=xd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function q1(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Md,r[o])}function X1(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rl(bd):o=Sd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function Y1(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yd,r[o])}function Z1(i){switch(i){case 5126:return R1;case 35664:return P1;case 35665:return I1;case 35666:return D1;case 35674:return L1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return V1;case 36295:return G1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return Y1}}var Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function j1(i,e,t){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){nd(t,c===void 0?new Hc(l,i,e):new Wc(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new qc(l),nd(t,h)),t=h}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);j1(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $1=37297,J1=0;function K1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var sd=new Xe;function Q1(i){Qe._getMatrix(sd,Qe.workingColorSpace,i);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+K1(i.getShaderSource(e),l)}else return r}function eg(i,e){let t=Q1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tg={[cc]:"Linear",[uc]:"Reinhard",[hc]:"Cineon",[dc]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[fc]:"Custom"};function ng(i,e){let t=tg[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new O;function ig(){Qe.getLuminanceCoefficients(Qa);let i=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function rg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function og(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function kr(i){return i!==""}function od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(ag,lg)}function lg(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(cg,ug)}function ug(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hg={[Er]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function dg(i){return hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fg={[Vi]:"ENVMAP_MODE_REFRACTION"};function pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mg={[lc]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ch]:"ENVMAP_BLENDING_ADD"};function gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mg[i.combine]||"ENVMAP_BLENDING_NONE"}function vg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=dg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=pg(t),h=gg(t),d=sg(t),f=rg(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(x=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Je.tonemapping_pars_fragment:"",t.toneMapping!==ei?ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,eg("linearToOutputTexel",t.outputColorSpace),ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=Xc(o),o=od(o,t),o=ad(o,t),l=Xc(l),l=od(l,t),l=ad(l,t),o=ld(o),l=ld(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,E=g+p+l,S=id(s,s.VERTEX_SHADER,y),A=id(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(A)||"",B=L.trim(),W=z.trim(),Y=I.trim(),N=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,A);else{let F=rd(s,S,"vertex"),Z=rd(s,A,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+F+`
`+Z)}else B!==""?Ve("WebGLProgram: Program Info Log:",B):(W===""||Y==="")&&(k=!1);k&&(C.diagnostics={runnable:N,programLog:B,vertexShader:{log:W,prefix:x},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(S),s.deleteShader(A),v=new Ws(s,m),_=og(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,$1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var xg=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zc(e),t.set(e,n)),n}},Zc=class{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}};function _g(i){return i===Gi||i===Ur||i===Fr}function bg(i,e,t,n,s,r){let o=new dr,l=new Yc,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return a.add(v),v===0?"uv":`uv${v}`}function m(v,_,R,C,L,z){let I=C.fog,B=L.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||W,Y),k=d[v.type],F=n.precision;v.precision!==null&&(F=n.getMaxPrecision(v.precision),F!==v.precision&&Ve("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=Z!==void 0?Z.length:0,oe=0;B.morphAttributes.position!==void 0&&(oe=1),B.morphAttributes.normal!==void 0&&(oe=2),B.morphAttributes.color!==void 0&&(oe=3);let Pe,X,se,pe;if(k){let ve=ii[k];Pe=ve.vertexShader,X=ve.fragmentShader}else{Pe=v.vertexShader,X=v.fragmentShader;let ve=l.getVertexShaderStage(v),$e=l.getFragmentShaderStage(v);l.update(v,ve,$e),se=ve.id,pe=$e.id}let ye=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),we=L.isInstancedMesh===!0,Ze=L.isBatchedMesh===!0,Fe=!!v.map,ht=!!v.matcap,bt=!!N,et=bt&&N.isPMREMTexture===!0,Vt=!!v.aoMap,Et=!!v.lightMap,xn=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,Rn=!!v.displacementMap,Gt=!!v.emissiveMap,un=!!v.metalnessMap,_n=!!v.roughnessMap,bn=v.anisotropy>0,U=v.clearcoat>0,yn=v.diffuseRoughness>0,Mt=v.dispersion>0,St=v.retroreflectivity>0,ue=v.iridescence>0,Dt=v.sheen>0,Oe=v.transmission>0,Ye=bn&&!!v.anisotropyMap,T=U&&!!v.clearcoatMap,b=U&&!!v.clearcoatNormalMap,V=U&&!!v.clearcoatRoughnessMap,ee=yn&&!!v.diffuseRoughnessMap,K=ue&&!!v.iridescenceMap,le=ue&&!!v.iridescenceThicknessMap,he=Dt&&!!v.sheenColorMap,$=Dt&&!!v.sheenRoughnessMap,J=!!v.specularMap,ce=!!v.specularColorMap,Se=!!v.specularIntensityMap,P=Oe&&!!v.transmissionMap,j=Oe&&!!v.thicknessMap,te=!!v.gradientMap,re=!!v.alphaMap,me=v.alphaTest>0,ge=!!v.alphaHash,Be=!!v.extensions,ne=ei;v.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ne=i.toneMapping);let je=et?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ce={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Pe,fragmentShader:X,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:Ze,batchingColor:Ze&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:ht,envMap:bt,envMapMode:bt&&N.mapping,envMapPMREM:et,envMapMaxLod:et?je.length-1:null,envMapSize:et?je[0].width:null,aoMap:Vt,lightMap:Et,bumpMap:xn,normalMap:yt,displacementMap:Rn,emissiveMap:Gt,normalMapObjectSpace:yt&&v.normalMapType===Ih,normalMapTangentSpace:yt&&v.normalMapType===Ac,packedNormalMap:yt&&v.normalMapType===Ac&&_g(v.normalMap.format),metalnessMap:un,roughnessMap:_n,anisotropy:bn,anisotropyMap:Ye,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:yn,diffuseRoughnessMap:ee,dispersion:Mt,retroreflection:St,iridescence:ue,iridescenceMap:K,iridescenceThicknessMap:le,sheen:Dt,sheenColorMap:he,sheenRoughnessMap:$,specularMap:J,specularColorMap:ce,specularIntensityMap:Se,transmission:Oe,transmissionMap:P,thicknessMap:j,gradientMap:te,opaque:v.transparent===!1&&v.blending===Gs&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:me,alphaHash:ge,combine:v.combine,mapUv:Fe&&f(v.map.channel),aoMapUv:Vt&&f(v.aoMap.channel),lightMapUv:Et&&f(v.lightMap.channel),bumpMapUv:xn&&f(v.bumpMap.channel),normalMapUv:yt&&f(v.normalMap.channel),displacementMapUv:Rn&&f(v.displacementMap.channel),emissiveMapUv:Gt&&f(v.emissiveMap.channel),metalnessMapUv:un&&f(v.metalnessMap.channel),roughnessMapUv:_n&&f(v.roughnessMap.channel),anisotropyMapUv:Ye&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:ce&&f(v.specularColorMap.channel),specularIntensityMapUv:Se&&f(v.specularIntensityMap.channel),transmissionMapUv:P&&f(v.transmissionMap.channel),thicknessMapUv:j&&f(v.thicknessMap.channel),alphaMapUv:re&&f(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(yt||bn),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Fe||re),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:oe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===at,decodeVideoTextureEmissive:Gt&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===at,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wt,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Be&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&v.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ce.vertexUv1s=a.has(1),Ce.vertexUv2s=a.has(2),Ce.vertexUv3s=a.has(3),a.clear(),Ce}function x(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(_,v),g(_,v)),_.push(v.customProgramCacheKey),_.join()}function p(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function g(v,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let _=d[v.type],R;if(_){let C=ii[_];R=Wh.clone(C.uniforms)}else R=v.uniforms;return R}function E(v,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new vg(i,_,v,s),c.push(R),u.set(_,R)),R}function S(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){l.remove(v)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:w}}function yg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,m,x,p,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=g),e++,y}function a(d,f,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let E=l(d,f,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(d,f,m,x,p,g){let y=l(d,f,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||Mg),n.length>1&&n.sort(f||ud),s.length>1&&s.sort(f||ud)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function Sg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hd,i.set(n,[o])):s>=r.length?(o=new hd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function wg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Eg=0;function Tg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cg(i){let e=new wg,t=Ag(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new xt,o=new xt;function l(c){let u=0,h=0,d=0,f=0,m=0,x=0,p=0,g=0,y=0,E=0,S=0,A=0,w=0,v=0,_=0,R=0;c.sort(Tg);for(let L=0,z=c.length;L<z;L++){let I=c[L],B=I.color,W=I.intensity,Y=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gi?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=B.r*W,h+=B.g*W,d+=B.b*W;else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,Z=t.get(I);Z.shadowIntensity=F.intensity,Z.shadowBias=F.bias,Z.shadowNormalBias=F.normalBias,Z.shadowRadius=F.radius,Z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=N;let ie=F.getViewportCount();for(let oe=0;oe<ie;oe++)n.sunShadowMatrix[x+oe]=F.getMatrix(oe),n.sunShadowCascade[x+oe]=F._cascadeData[oe];x+=ie,m++}n.sun[f]=k,f++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,Z=t.get(I);Z.shadowIntensity=F.intensity,Z.shadowBias=F.bias,Z.shadowNormalBias=F.normalBias,Z.shadowRadius=F.radius,Z.shadowMapSize=F.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=k,p++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(B).multiplyScalar(W),k.distance=Y,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[y]=k;let F=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,F.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[y]=F.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=F.intensity,Z.shadowBias=F.bias,Z.shadowNormalBias=F.normalBias,Z.shadowRadius=F.radius,Z.shadowMapSize=F.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=N,v++}y++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(B).multiplyScalar(W),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=k,E++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let F=I.shadow,Z=t.get(I);Z.shadowIntensity=F.intensity,Z.shadowBias=F.bias,Z.shadowNormalBias=F.normalBias,Z.shadowRadius=F.radius,Z.shadowMapSize=F.mapSize,Z.shadowCameraNear=F.camera.near,Z.shadowCameraFar=F.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=k,g++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(W),k.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[S]=k,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==E||C.hemiLength!==S||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=E,C.hemiLength=S,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=_,n.version=Eg++)}function a(c,u){let h=0,d=0,f=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let S=c[y];if(S.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(S.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:l,setupView:a,state:n}}function dd(i){let e=new Cg(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function a(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Rg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new dd(i),e.set(s,[l])):r>=o.length?(l=new dd(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`,Dg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Lg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],fd=new xt,zr=new O,Vc=new O;function Ng(i,e,t){let n=new as,s=new it,r=new it,o=new _t,l=new Qo,a=new ea,c={},u=t.maxTextureSize,h={[Qn]:nn,[nn]:Qn,[Wt]:Wt},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Pg,fragmentShader:Ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let g=this.type;this.render=function(w,v,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===ch&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ls),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=w.length;B<W;B++){let Y=w[B],N=Y.shadow;if(N===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();s.multiply(k),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,N.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=F,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Vs){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new tn(s.x,s.y,{format:Gi,type:zn,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),N.map.texture.name=Y.name+".shadowMap",N.map.depthTexture=new Bn(s.x,s.y,En),N.map.depthTexture.name=Y.name+".shadowMapDepth",N.map.depthTexture.format=An,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=mt,N.map.depthTexture.magFilter=mt}else Y.isPointLight?(N.map=new Vr(s.x),N.map.depthTexture=new br(s.x,vn)):(N.map=new tn(s.x,s.y),N.map.depthTexture=new Bn(s.x,s.y,vn)),N.map.depthTexture.name=Y.name+".shadowMap",N.map.depthTexture.format=An,this.type===Er?(N.map.depthTexture.compareFunction=F?Ec:Or,N.map.depthTexture.minFilter=Ht,N.map.depthTexture.magFilter=Ht):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=mt,N.map.depthTexture.magFilter=mt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Y.isPointLight!==!0&&N.updateMatrices(Y,_);let ie=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let oe=0;oe<Z;oe++){let Pe=N.getCamera(oe);if(Y.isPointLight){let X=N.camera,se=N.matrix,pe=Y.distance||X.far;pe!==X.far&&(X.far=pe,X.updateProjectionMatrix()),zr.setFromMatrixPosition(Y.matrixWorld),X.position.copy(zr),Vc.copy(X.position),Vc.add(Dg[oe]),X.up.copy(Lg[oe]),X.lookAt(Vc),X.updateMatrixWorld(),se.makeTranslation(-zr.x,-zr.y,-zr.z),fd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(fd,X.coordinateSystem,X.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(N.map),i.clear());let X=N.getViewport(oe);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),z.viewport(o)}n=N.getFrustum(oe),S(v,_,Pe,Y,ie,this.type)}N.isPointLightShadow!==!0&&this.type===Vs&&y(N,_),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,L)};function y(w,v){let _=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new tn(s.x,s.y,{format:Gi,type:zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,_,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,_,f,x,null)}function E(w,v,_,R){let C=null,L=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)C=L;else if(C=_.isPointLight===!0?a:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=C.uuid,I=v.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let W=B[I];W===void 0&&(W=C.clone(),B[I]=W,v.addEventListener("dispose",A)),C=W}if(C.visible=v.visible,C.wireframe=v.wireframe,R===Vs?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:h[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=_}return C}function S(w,v,_,R,C,L){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Vs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let B=e.update(w),W=w.material;if(Array.isArray(W)){let Y=B.groups;for(let N=0,k=Y.length;N<k;N++){let F=Y[N],Z=W[F.materialIndex];if(Z&&Z.visible){let ie=E(w,Z,R,L);w.onBeforeShadow(i,w,v,_,B,ie,F),i.renderBufferDirect(_,null,B,ie,w,F),w.onAfterShadow(i,w,v,_,B,ie,F)}}}else if(W.visible){let Y=E(w,W,R,L);w.onBeforeShadow(i,w,v,_,B,Y,null),i.renderBufferDirect(_,null,B,Y,w,null),w.onAfterShadow(i,w,v,_,B,Y,null)}}let I=w.children;for(let B=0,W=I.length;B<W;B++)S(I[B],v,_,R,C,L)}function A(w){w.target.removeEventListener("dispose",A);for(let _ in c){let R=c[_],C=w.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Ug(i,e){function t(){let P=!1,j=new _t,te=null,re=new _t(0,0,0,0);return{setMask:function(me){te!==me&&!P&&(i.colorMask(me,me,me,me),te=me)},setLocked:function(me){P=me},setClear:function(me,ge,Be,ne,je){je===!0&&(me*=ne,ge*=ne,Be*=ne),j.set(me,ge,Be,ne),re.equals(j)===!1&&(i.clearColor(me,ge,Be,ne),re.copy(j))},reset:function(){P=!1,te=null,re.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,te=null,re=null,me=null;return{setReversed:function(ge){if(j!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),j=ge;let ne=me;me=null,this.setClear(ne)}},getReversed:function(){return j},setTest:function(ge){ge?ae(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ge){te!==ge&&!P&&(i.depthMask(ge),te=ge)},setFunc:function(ge){if(j&&(ge=Gh[ge]),re!==ge){switch(ge){case Fo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Ns:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=ge}},setLocked:function(ge){P=ge},setClear:function(ge){me!==ge&&(me=ge,j&&(ge=1-ge),i.clearDepth(ge))},reset:function(){P=!1,te=null,re=null,me=null,j=!1}}}function s(){let P=!1,j=null,te=null,re=null,me=null,ge=null,Be=null,ne=null,je=null;return{setTest:function(Ce){P||(Ce?ae(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ce){j!==Ce&&!P&&(i.stencilMask(Ce),j=Ce)},setFunc:function(Ce,ve,$e){(te!==Ce||re!==ve||me!==$e)&&(i.stencilFunc(Ce,ve,$e),te=Ce,re=ve,me=$e)},setOp:function(Ce,ve,$e){(ge!==Ce||Be!==ve||ne!==$e)&&(i.stencilOp(Ce,ve,$e),ge=Ce,Be=ve,ne=$e)},setLocked:function(Ce){P=Ce},setClear:function(Ce){je!==Ce&&(i.clearStencil(Ce),je=Ce)},reset:function(){P=!1,j=null,te=null,re=null,me=null,ge=null,Be=null,ne=null,je=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,E=null,S=null,A=null,w=null,v=null,_=new Ge(0,0,0),R=0,C=!1,L=null,z=null,I=null,B=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=k>=2);let Z=null,ie={},oe=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),X=new _t().fromArray(oe),se=new _t().fromArray(Pe);function pe(P,j,te,re){let me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(P,ge),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<te;Be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(j+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}let ye={};ye[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Ls),yt(!1),Rn(sc),ae(i.CULL_FACE),Et(ls);function ae(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function we(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Ze(P,j){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[P]===j?!1:(i.bindFramebuffer(P,j),d[P]=j,!0)}function Fe(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function ht(P,j){let te=m,re=!1;if(P){te=f.get(j),te===void 0&&(te=[],f.set(j,te));let me=P.textures;if(te.length!==me.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Be=me.length;ge<Be;ge++)te[ge]=i.COLOR_ATTACHMENT0+ge;te.length=me.length,re=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,re=!0);re&&i.drawBuffers(te)}function bt(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let et={[cs]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[hh]:i.FUNC_REVERSE_SUBTRACT};et[dh]=i.MIN,et[fh]=i.MAX;let Vt={[ph]:i.ZERO,[mh]:i.ONE,[gh]:i.SRC_COLOR,[Tr]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[xh]:i.DST_ALPHA,[vh]:i.ONE_MINUS_SRC_COLOR,[Cr]:i.ONE_MINUS_SRC_ALPHA,[yh]:i.ONE_MINUS_DST_COLOR,[_h]:i.ONE_MINUS_DST_ALPHA,[Sh]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(P,j,te,re,me,ge,Be,ne,je,Ce){if(P===ls){p===!0&&(we(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),P!==fa){if(P!==g||Ce!==C){if((y!==cs||A!==cs)&&(i.blendEquation(i.FUNC_ADD),y=cs,A=cs),Ce)switch(P){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}E=null,S=null,w=null,v=null,_.set(0,0,0),R=0,g=P,C=Ce}return}me=me||j,ge=ge||te,Be=Be||re,(j!==y||me!==A)&&(i.blendEquationSeparate(et[j],et[me]),y=j,A=me),(te!==E||re!==S||ge!==w||Be!==v)&&(i.blendFuncSeparate(Vt[te],Vt[re],Vt[ge],Vt[Be]),E=te,S=re,w=ge,v=Be),(ne.equals(_)===!1||je!==R)&&(i.blendColor(ne.r,ne.g,ne.b,je),_.copy(ne),R=je),g=P,C=!1}function xn(P,j){P.side===Wt?we(i.CULL_FACE):ae(i.CULL_FACE);let te=P.side===nn;j&&(te=!te),yt(te),P.blending===Gs&&P.transparent===!1?Et(ls):Et(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let re=P.stencilWrite;l.setTest(re),re&&(l.setMask(P.stencilWriteMask),l.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),l.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),un(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Rn(P){P!==ah?(ae(i.CULL_FACE),P!==z&&(P===sc?i.cullFace(i.BACK):P===lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),z=P}function Gt(P){P!==I&&(N&&i.lineWidth(P),I=P)}function un(P,j,te){P?(ae(i.POLYGON_OFFSET_FILL),(B!==j||W!==te)&&(B=j,W=te,o.getReversed()&&(j=-j,te=-te),i.polygonOffset(j,te))):we(i.POLYGON_OFFSET_FILL)}function _n(P){P?ae(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function bn(P){P===void 0&&(P=i.TEXTURE0+Y-1),Z!==P&&(i.activeTexture(P),Z=P)}function U(P,j,te){te===void 0&&(Z===null?te=i.TEXTURE0+Y-1:te=Z);let re=ie[te];re===void 0&&(re={type:void 0,texture:void 0},ie[te]=re),(re.type!==P||re.texture!==j)&&(Z!==te&&(i.activeTexture(te),Z=te),i.bindTexture(P,j||ye[P]),re.type=P,re.texture=j)}function yn(){let P=ie[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ue(){try{i.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function V(){try{i.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function ee(){try{i.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function K(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function le(P,j){h[P]!==j&&(i.pixelStorei(P,j),h[P]=j)}function he(P){X.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function $(P){se.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),se.copy(P))}function J(P,j){let te=c.get(j);te===void 0&&(te=new WeakMap,c.set(j,te));let re=te.get(P);re===void 0&&(re=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,re,re),te.set(P,re))}function ce(P,j,te){let me=c.get(j).get(P);a[me]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,te),a[me]=te)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,ie={},d={},a={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,E=null,S=null,A=null,w=null,v=null,_=new Ge(0,0,0),R=0,C=!1,L=null,z=null,I=null,B=null,W=null,X.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ae,disable:we,bindFramebuffer:Ze,getBoundFramebuffer:Fe,drawBuffers:ht,useProgram:bt,setBlending:Et,setMaterial:xn,setFlipSided:yt,setCullFace:Rn,setLineWidth:Gt,setPolygonOffset:un,setScissorTest:_n,activeTexture:bn,bindTexture:U,unbindTexture:yn,compressedTexImage2D:Mt,compressedTexImage3D:St,texImage2D:V,texImage3D:ee,pixelStorei:le,getParameter:K,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:T,texStorage3D:b,texSubImage2D:ue,texSubImage3D:Dt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ye,scissor:he,viewport:$,reset:Se}}function Fg(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return p?new OffscreenCanvas(T,b):ur("canvas")}function y(T,b,V){let ee=1,K=Ye(T);if((K.width>V||K.height>V)&&(ee=V/Math.max(K.width,K.height)),ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let le=Math.floor(ee*K.width),he=Math.floor(ee*K.height);d===void 0&&(d=g(le,he));let $=b?g(le,he):d;return $.width=le,$.height=he,$.getContext("2d").drawImage(T,0,0,le,he),Ve("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+he+")."),$}else return"data"in T&&Ve("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function E(T){return T.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,b,V,ee,K,le=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8),V===i.UNSIGNED_SHORT&&he&&($=he.R16_EXT),V===i.SHORT&&he&&($=he.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),b===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8),V===i.UNSIGNED_SHORT&&he&&($=he.RG16_EXT),V===i.SHORT&&he&&($=he.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&he&&($=he.RGB16_EXT),V===i.SHORT&&he&&($=he.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let J=le?lr:Qe.getTransfer(K);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=J===at?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&he&&($=he.RGBA16_EXT),V===i.SHORT&&he&&($=he.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(T,b){let V;return T?b===null||b===vn||b===hs?V=i.DEPTH24_STENCIL8:b===En?V=i.DEPTH32F_STENCIL8:b===Hs&&(V=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vn||b===hs?V=i.DEPTH_COMPONENT24:b===En?V=i.DEPTH_COMPONENT32F:b===Hs&&(V=i.DEPTH_COMPONENT16),V}function _(T,b){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==mt&&T.minFilter!==Ht?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function R(T){let b=new WeakRef(T);n.get(T).__ref=b,m.add(b),x.register(T,b,b)}function C(T){let b=n.get(T).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function L(T){I(T.target)}function z(T){B(T.target)}function I(T){T.removeEventListener("dispose",L),C(T),Y(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function B(T){T.removeEventListener("dispose",z),C(T),k(T)}function W(){for(let T of m){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):I(b))}m.clear(),h.clear()}function Y(T){let b=n.get(T);if(b.__webglInit===void 0)return;let V=T.source,ee=f.get(V);if(ee){let K=ee[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&N(T),Object.keys(ee).length===0&&f.delete(V)}n.remove(T)}function N(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let V=T.source,ee=f.get(V);delete ee[b.__cacheKey],o.memory.textures--}function k(T){let b=n.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&I(V),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let le=0;le<b.__webglFramebuffer[K].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[K][le]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=T.textures;for(let K=0,le=ee.length;K<le;K++){let he=n.get(ee[K]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(ee[K])}n.remove(T)}let F=0;function Z(){F=0}function ie(){return F}function oe(T){F=T}function Pe(){let T=F;return T>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function X(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function se(T,b){let V=n.get(T);if(T.isVideoTexture&&Dt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ee=T.image;if(ee===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(V,T,b);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function pe(T,b){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Et(V,T,b);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function ye(T,b){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Et(V,T,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function ae(T,b){let V=n.get(T);if(T.version>0&&V.__version!==T.version){xn(V,T,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let we={[Go]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},Ze={[mt]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Rh]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},Fe={[Lh]:i.NEVER,[Tc]:i.ALWAYS,[Nh]:i.LESS,[Or]:i.LEQUAL,[Uh]:i.EQUAL,[Ec]:i.GEQUAL,[Fh]:i.GREATER,[Oh]:i.NOTEQUAL};function ht(T,b){let V=b.magFilter,ee=b.minFilter;if(b.type===En&&b.format!==An&&b.format!==ti&&e.has("OES_texture_float_linear")===!1&&((V!==mt||ee!==mt&&ee!==pa)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=mt,ee=ee!==mt&&ee!==Ht&&b.mipmaps.length>0?pa:mt),i.texParameteri(T,i.TEXTURE_WRAP_S,we[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,we[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,we[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ze[V]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ze[ee]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mt||b.minFilter!==vc&&b.minFilter!==us||b.type===En&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function bt(T,b){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",L),R(b));let ee=b.source,K=f.get(ee);K===void 0&&(K={},f.set(ee,K));let le=X(b);if(le!==T.__cacheKey){K[le]===void 0&&(K[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),K[le].usedTimes++;let he=K[T.__cacheKey];he!==void 0&&(K[T.__cacheKey].usedTimes--,he.usedTimes===0&&N(b)),T.__cacheKey=le,T.__webglTexture=K[le].texture}return V}function et(T,b,V){return Math.floor(Math.floor(T/V)/b)}function Vt(T,b,V,ee){let le=T.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,ee,b.data);else{le.sort((Se,P)=>Se.start-P.start);let he=0;for(let Se=1;Se<le.length;Se++){let P=le[he],j=le[Se],te=P.start+P.count,re=et(j.start,b.width,4),me=et(P.start,b.width,4);j.start<=te+1&&re===me&&et(j.start+j.count-1,b.width,4)===re?P.count=Math.max(P.count,j.start+j.count-P.start):(++he,le[he]=j)}le.length=he+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Se=0,P=le.length;Se<P;Se++){let j=le[Se],te=Math.floor(j.start/4),re=Math.ceil(j.count/4),me=te%b.width,ge=Math.floor(te/b.width),Be=re,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,Be,ne,V,ee,b.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Et(T,b,V){let ee=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=i.TEXTURE_3D);let K=bt(T,b),le=b.source;t.bindTexture(ee,T.__webglTexture,i.TEXTURE0+V);let he=n.get(le);if(le.version!==he.__version||K===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ne=Qe.getPrimaries(Qe.workingColorSpace),je=b.colorSpace===xi?null:Qe.getPrimaries(b.colorSpace),Ce=b.colorSpace===xi||ne===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,s.maxTextureSize);J=Oe(b,J);let ce=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),P=w(b.internalFormat,ce,Se,b.normalized,b.colorSpace,b.isVideoTexture);ht(ee,b);let j,te=b.mipmaps,re=b.isVideoTexture!==!0,me=he.__version===void 0||K===!0,ge=le.dataReady,Be=_(b,J);if(b.isDepthTexture)P=v(b.format===ti,b.type),me&&(re?t.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,Se,null));else if(b.isDataTexture)if(te.length>0){re&&me&&t.texStorage2D(i.TEXTURE_2D,Be,P,te[0].width,te[0].height);for(let ne=0,je=te.length;ne<je;ne++)j=te[ne],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,j.width,j.height,ce,Se,j.data):t.texImage2D(i.TEXTURE_2D,ne,P,j.width,j.height,0,ce,Se,j.data);b.generateMipmaps=!1}else re?(me&&t.texStorage2D(i.TEXTURE_2D,Be,P,J.width,J.height),ge&&Vt(b,J,ce,Se)):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,Se,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,te[0].width,te[0].height,J.depth);for(let ne=0,je=te.length;ne<je;ne++)if(j=te[ne],b.format!==kn)if(ce!==null)if(re){if(ge)if(b.layerUpdates.size>0){let Ce=Nc(j.width,j.height,b.format,b.type);for(let ve of b.layerUpdates){let $e=j.data.subarray(ve*Ce/j.data.BYTES_PER_ELEMENT,(ve+1)*Ce/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ve,j.width,j.height,1,ce,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,ce,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,P,j.width,j.height,J.depth,0,j.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,ce,Se,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,P,j.width,j.height,J.depth,0,ce,Se,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&me&&t.texStorage2D(i.TEXTURE_2D,Be,P,te[0].width,te[0].height);for(let ne=0,je=te.length;ne<je;ne++)j=te[ne],b.format!==kn?ce!==null?re?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,j.width,j.height,ce,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,P,j.width,j.height,0,j.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,j.width,j.height,ce,Se,j.data):t.texImage2D(i.TEXTURE_2D,ne,P,j.width,j.height,0,ce,Se,j.data)}else if(b.isDataArrayTexture)if(re){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,J.width,J.height,J.depth),ge)if(b.layerUpdates.size>0){let ne=Nc(J.width,J.height,b.format,b.type);for(let je of b.layerUpdates){let Ce=J.data.subarray(je*ne/J.data.BYTES_PER_ELEMENT,(je+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,J.width,J.height,1,ce,Se,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,Se,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ce,Se,J.data);else if(b.isData3DTexture)re?(me&&t.texStorage3D(i.TEXTURE_3D,Be,P,J.width,J.height,J.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,Se,J.data)):t.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ce,Se,J.data);else if(b.isFramebufferTexture){if(me)if(re)t.texStorage2D(i.TEXTURE_2D,Be,P,J.width,J.height);else{let ne=J.width,je=J.height;for(let Ce=0;Ce<Be;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,P,ne,je,0,ce,Se,null),ne>>=1,je>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),h.add(b),ne.onpaint=$e=>{let Pt=$e.changedElements;for(let Pn of h)Pt.includes(Pn.image)&&(Pn.needsUpdate=!0)},ne.requestPaint();return}let je;try{je=ne.getElementImageDefaultSize(J)}catch($e){if($e.name!=="InvalidStateError")throw $e;ne.requestPaint();return}let Ce=Math.ceil(je.width),ve=Math.ceil(je.height);if(Ce===0||ve===0)return;(me||T.__width!==Ce||T.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Ce,T.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ce,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&me){let ne=Ye(te[0]);t.texStorage2D(i.TEXTURE_2D,Be,P,ne.width,ne.height)}for(let ne=0,je=te.length;ne<je;ne++)j=te[ne],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ce,Se,j):t.texImage2D(i.TEXTURE_2D,ne,P,ce,Se,j);b.generateMipmaps=!1}else if(re){if(me){let ne=Ye(J);t.texStorage2D(i.TEXTURE_2D,Be,P,ne.width,ne.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Se,J)}else t.texImage2D(i.TEXTURE_2D,0,P,ce,Se,J);E(b)&&b.mipmapsAutoUpdate===!0&&S(ee),he.__version=le.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function xn(T,b,V){if(b.image.length!==6)return;let ee=bt(T,b),K=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let le=n.get(K);if(K.version!==le.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let he=Qe.getPrimaries(Qe.workingColorSpace),$=b.colorSpace===xi?null:Qe.getPrimaries(b.colorSpace),J=b.colorSpace===xi||he===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,Se=b.image[0]&&b.image[0].isDataTexture,P=[];for(let ve=0;ve<6;ve++)!ce&&!Se?P[ve]=y(b.image[ve],!0,s.maxCubemapSize):P[ve]=Se?b.image[ve].image:b.image[ve],P[ve]=Oe(b,P[ve]);let j=P[0],te=r.convert(b.format,b.colorSpace),re=r.convert(b.type),me=w(b.internalFormat,te,re,b.normalized,b.colorSpace),ge=b.isVideoTexture!==!0,Be=le.__version===void 0||ee===!0,ne=K.dataReady,je=_(b,j);ht(i.TEXTURE_CUBE_MAP,b);let Ce;if(b.isDepthTexture){if(me=v(b.format===ti,b.type),Be)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,j.width,j.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,j.width,j.height,0,te,re,null)}else if(ce){ge&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,me,j.width,j.height);for(let ve=0;ve<6;ve++){Ce=P[ve].mipmaps;for(let $e=0;$e<Ce.length;$e++){let Pt=Ce[$e];b.format!==kn?te!==null?ge?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,0,0,Pt.width,Pt.height,te,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,me,Pt.width,Pt.height,0,Pt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,0,0,Pt.width,Pt.height,te,re,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,me,Pt.width,Pt.height,0,te,re,Pt.data)}}}else{if(Ce=b.mipmaps,ge&&Be){Ce.length>0&&je++;let ve=Ye(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Se){ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,P[ve].width,P[ve].height,te,re,P[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,P[ve].width,P[ve].height,0,te,re,P[ve].data);for(let $e=0;$e<Ce.length;$e++){let Pn=Ce[$e].image[ve].image;ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,0,0,Pn.width,Pn.height,te,re,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,me,Pn.width,Pn.height,0,te,re,Pn.data)}}else{ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te,re,P[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,te,re,P[ve]);for(let $e=0;$e<Ce.length;$e++){let Pt=Ce[$e];ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,0,0,te,re,Pt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,me,te,re,Pt.image[ve])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),le.__version=K.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function yt(T,b,V,ee,K,le){let he=r.convert(V.format,V.colorSpace),$=r.convert(V.type),J=w(V.internalFormat,he,$,V.normalized,V.colorSpace),ce=n.get(b),Se=n.get(V);if(Se.__renderTarget=b,!ce.__hasExternalTextures){let P=Math.max(1,b.width>>le),j=Math.max(1,b.height>>le);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,le,J,P,j,b.depth,0,he,$,null):t.texImage2D(K,le,J,P,j,0,he,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,K,Se.__webglTexture,0,St(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,K,Se.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(T,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let ee=b.depthTexture,K=ee&&ee.isDepthTexture?ee.type:null,le=v(b.stencilBuffer,K),he=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(b),le,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(b),le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,T)}else{let ee=b.textures;for(let K=0;K<ee.length;K++){let le=ee[K],he=r.convert(le.format,le.colorSpace),$=r.convert(le.type),J=w(le.internalFormat,he,$,le.normalized,le.colorSpace);ue(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(b),J,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(T,b,V){let ee=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(b.depthTexture);K.__renderTarget=b;let le=ee?b.depthTexture.image[0]:b.depthTexture.image;(!K.__webglTexture||le.width!==b.width||le.height!==b.height)&&(le.width=b.width,le.height=b.height,b.depthTexture.needsUpdate=!0),ee?ae(b.depthTexture,0):se(b.depthTexture,0);let he=K.__webglTexture,$=St(b),J=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ce=b.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===An)ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else if(b.depthTexture.format===ti)ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(T){let b=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let ee=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",K)};ee.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=ee}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ee=0;ee<6;ee++)Gt(b.__webglFramebuffer[ee],T,ee);else T.texture.mipmaps.length>0?Gt(b.__webglFramebuffer[0],T,0):Gt(b.__webglFramebuffer,T,0);else if(V){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=i.createRenderbuffer(),Rn(b.__webglDepthbuffer[ee],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,le)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Rn(b.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(T,b,V){let ee=n.get(T);b!==void 0&&yt(ee.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&un(T)}function bn(T){let b=T.texture,V=n.get(T),ee=n.get(b);T.addEventListener("dispose",z),R(T);let K=T.textures,le=T.isWebGLCubeRenderTarget===!0,he=K.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=b.version,o.memory.textures++),le){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let J=0;J<b.mipmaps.length;J++)V.__webglFramebuffer[$][J]=i.createFramebuffer()}else V.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[$]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(he)for(let $=0,J=K.length;$<J;$++){let ce=n.get(K[$]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ue(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let J=K[$];V.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let ce=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),P=w(J.internalFormat,ce,Se,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),j=St(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,V.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ht(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)yt(V.__webglFramebuffer[$][J],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else yt(V.__webglFramebuffer[$],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(he){for(let $=0,J=K.length;$<J;$++){let ce=K[$],Se=n.get(ce),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Se.__webglTexture),ht(P,ce),yt(V.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+$,P,0),E(ce)&&S(P)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ee.__webglTexture),ht($,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)yt(V.__webglFramebuffer[J],T,b,i.COLOR_ATTACHMENT0,$,J);else yt(V.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,$,0);E(b)?S($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&un(T)}function U(T){let b=T.textures;for(let V=0,ee=b.length;V<ee;V++){let K=b[V];if(E(K)&&K.mipmapsAutoUpdate===!0){let le=A(T),he=n.get(K).__webglTexture;t.bindTexture(le,he),S(le),t.unbindTexture()}}}let yn=[];function Mt(T){if(T.samples>0){if(ue(T)===!1){let b=T.textures,V=T.width,ee=T.height,K=i.COLOR_BUFFER_BIT,le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(T),$=b.length>1;if($)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Se=n.get(b[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,V,ee,0,0,V,ee,K,i.NEAREST),a===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&yn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Se=n.get(b[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&a){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function St(T){return Math.min(s.maxSamples,T.samples)}function ue(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Dt(T){let b=o.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function Oe(T,b){let V=T.colorSpace,ee=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==rs&&V!==xi&&(Qe.getTransfer(V)===at?(ee!==kn||K!==gn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",V)),b}function Ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=Z,this.getTextureUnits=ie,this.setTextureUnits=oe,this.setTexture2D=se,this.setTexture2DArray=pe,this.setTexture3D=ye,this.setTextureCube=ae,this.rebindTextures=_n,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ue,this.dispose=W}function Og(i,e){function t(n,s=xi){let r,o=Qe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===_c)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===ma)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===Sc)return i.RGB;if(n===kn)return i.RGBA;if(n===An)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===Ir||n===Dr||n===Lr||n===Nr)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===Ma||n===Sa||n===wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ea||n===Ta||n===Ca||n===Ra||n===Ur||n===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ea)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ca)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===Da||n===La||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Xa||n===Ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===ja||n===Fr||n===$a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Bg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new jc,g={},y=t.getContextAttributes(),E=null,S=null,A=[],w=[],v=new it,_=null,R=null,C=new pn;C.viewport=new _t;let L=new pn;L.viewport=new _t;let z=[C,L],I=new ha,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=A[X];return se===void 0&&(se=new Os,A[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=A[X];return se===void 0&&(se=new Os,A[X]=se),se.getGripSpace()},this.getHand=function(X){let se=A[X];return se===void 0&&(se=new Os,A[X]=se),se.getHandSpace()};function Y(X){let se=w.indexOf(X.inputSource);if(se===-1)return;let pe=A[se];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||o),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let X=0;X<A.length;X++){let se=w[X];se!==null&&(w[X]=null,A[X].disconnect(se))}B=null,W=null,p.reset();for(let X in g)delete g[X];if(e.setRenderTarget(E),f=null,d=null,h=null,s=null,S=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ye=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?ti:An,ye=y.stencil?hs:vn);let we={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new tn(d.textureWidth,d.textureHeight,{format:kn,type:gn,depthTexture:new Bn(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new tn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(X){for(let se=0;se<X.removed.length;se++){let pe=X.removed[se],ye=w.indexOf(pe);ye>=0&&(w[ye]=null,A[ye].disconnect(pe))}for(let se=0;se<X.added.length;se++){let pe=X.added[se],ye=w.indexOf(pe);if(ye===-1){for(let we=0;we<A.length;we++)if(we>=w.length){w.push(pe),ye=we;break}else if(w[we]===null){w[we]=pe,ye=we;break}if(ye===-1)break}let ae=A[ye];ae&&ae.connect(pe)}}function F(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let se=X.near,pe=X.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),I.near=L.near=C.near=se,I.far=L.far=C.far=pe,(B!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,W=I.far),I.layers.mask=X.layers.mask|6,C.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let ye=X.parent,ae=I.cameras;F(I,ye);for(let we=0;we<ae.length;we++)F(ae[we],ye);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),Z(X,I,ye)};function Z(X,se,pe){pe===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(X){a=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(X){return g[X]};let ie=null;function oe(X,se){if(u=se.getViewerPose(c||o),m=se,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ye=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,ye=!0);for(let Fe=0;Fe<pe.length;Fe++){let ht=pe[Fe],bt=null;if(f!==null)bt=f.getViewport(ht);else{let Vt=h.getViewSubImage(d,ht);bt=Vt.viewport,Fe===0&&(e.setRenderTargetTextures(S,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(S))}let et=z[Fe];et===void 0&&(et=new pn,et.layers.enable(Fe),et.viewport=new _t,z[Fe]=et),et.matrix.fromArray(ht.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ht.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(bt.x,bt.y,bt.width,bt.height),Fe===0&&(I.matrix.copy(et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ye===!0&&I.cameras.push(et)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Fe=h.getDepthInformation(pe[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<pe.length;Fe++){let ht=pe[Fe].camera;if(ht){let bt=g[ht];bt||(bt=new yr,g[ht]=bt);let et=h.getCameraImage(ht);bt.sourceTexture=et}}}}for(let pe=0;pe<A.length;pe++){let ye=w[pe],ae=A[pe];ye!==null&&ae!==void 0&&ae.update(ye,se,c||o)}ie&&ie(X,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}let Pe=new pd;Pe.setAnimationLoop(oe),this.setAnimationLoop=function(X){ie=X},this.dispose=function(){}}},kg=new xt,wd=new Xe;wd.set(-1,0,0,0,1,0,0,0,1);function Vg(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ic(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?a(p,g,y,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===nn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===nn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),E=y.envMap,S=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,y,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,e,t,n){let s={},r={};function o(y,E){let S=E.program;n.uniformBlockBinding(y,S,s[y.id])}function l(y,E){let S=s[y.id];S===void 0&&(m(y),S=a(y),s[y.id]=S,y.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function a(y){let E=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,v=S.length;w<v;w++){let _=S[w];if(Array.isArray(_))for(let R=0,C=_.length;R<C;R++)u(_[R],w,R,A);else u(_,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,S,A){if(d(y,E,S,A)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let R=0;R<v.length;R++){let C=v[R],L=x(C,!0);h(C,y.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,E,S){typeof y=="number"||typeof y=="boolean"?E[S]=y:y.isMatrix3?(E[S]=y.elements[0],E[S+1]=y.elements[1],E[S+2]=y.elements[2],E[S+3]=0,E[S+4]=y.elements[3],E[S+5]=y.elements[4],E[S+6]=y.elements[5],E[S+7]=0,E[S+8]=y.elements[6],E[S+9]=y.elements[7],E[S+10]=y.elements[8],E[S+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-S),S):y.toArray(E,S)}function d(y,E,S,A){let w=y.value,v=E+"_"+S;if(Array.isArray(w)){A[v]===void 0&&(A[v]=[]);let _=A[v],R=!1;for(let C=0;C<w.length;C++)f(w[C],_,C)===!0&&(R=!0);return R}return f(w,A,v)}function f(y,E,S){if(E[S]===void 0)return typeof y=="number"||typeof y=="boolean"?E[S]=y:ArrayBuffer.isView(y)?E[S]=y.slice():E[S]=y.clone(),!0;{let A=E[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return E[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let E=y.uniforms,S=0,A=16;for(let v=0,_=E.length;v<_;v++){let R=Array.isArray(E[v])?E[v]:[E[v]];for(let C=0,L=R.length;C<L;C++){let z=R[C],I=Array.isArray(z.value)?z.value:[z.value],B=Array.isArray(E[v])||Array.isArray(z.value),W=S;for(let N=0,k=I.length;N<k;N++){let F=I[N],Z=x(F,B),ie=S%A,oe=ie%Z.boundary,Pe=ie+oe;S+=oe,Pe!==0&&A-Pe<Z.storage&&(S+=A-Pe),N===0&&(W=S),S+=Z.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((S-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}let w=S%A;return w>0&&(S+=A-w),y.__size=S,y.__cache={},this}function x(y,E){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var Hg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Wg(){return ni===null&&(ni=new jo(Hg,16,16,Gi,zn),ni.name="DFG_LUT",ni.minFilter=Ht,ni.magFilter=Ht,ni.wrapS=Zn,ni.wrapT=Zn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var il=class{constructor(e={}){let{canvas:t=zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,p=new Set([ba,_a,xa]),g=new Set([gn,vn,Hs,hs,ga,va]),y=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,v=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,z=null,I=null,B=null,W=null;this._outputColorSpace=fn;let Y=0,N=0,k=null,F=-1,Z=null,ie=new _t,oe=new _t,Pe=null,X=new Ge(0),se=0,pe=t.width,ye=t.height,ae=1,we=null,Ze=null,Fe=new _t(0,0,pe,ye),ht=new _t(0,0,pe,ye),bt=!1,et=new as,Vt=new $o,Et=!1,xn=!1,yt=new xt,Rn=new O,Gt=new _t,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function bn(){return k===null?ae:1}let U=n;function yn(M,D){return t.getContext(M,D)}let Mt,St,ue,Dt,Oe,Ye,T,b,V,ee,K,le,he,$,J,ce,Se,P,j,te,re,me,ge;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ve,!1),U===null){let D="webgl2";if(U=yn(D,M),U===null)throw yn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(M){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ze("WebGLRenderer: "+M.message),M}function Be(){Mt=new t1(U),Mt.init(),re=new Og(U,Mt),St=new Wm(U,Mt,e,re),ue=new Ug(U,Mt),St.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),I=U.createFramebuffer(),B=U.createFramebuffer(),W=U.createFramebuffer(),Dt=new s1(U),Oe=new yg,Ye=new Fg(U,Mt,ue,Oe,St,re,Dt),T=new e1(C),b=new nf(U),me=new Gm(U,b),V=new n1(U,b,Dt,me),ee=new o1(U,V,b,me,Dt),P=new r1(U,St,Ye),J=new qm(Oe),K=new bg(C,T,Mt,St,me,J),le=new Vg(C,Oe),he=new Sg,$=new Rg(Mt),Se=new Vm(C,T,ue,ee,m,a),ce=new Ng(C,ee,St),ge=new Gg(U,Dt,St,ue),j=new Hm(U,Mt,Dt),te=new i1(U,Mt,Dt),Dt.programs=K.programs,C.capabilities=St,C.extensions=Mt,C.properties=Oe,C.renderLists=he,C.shadowMap=ce,C.state=ue,C.info=Dt}x!==gn&&(R=new l1(x,t.width,t.height,l,s,r));let ne=new $c(C,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=Mt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Mt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(M){M===void 0||M===ae||(ae=M,this.setSize(pe,ye,!1))},this.getSize=function(M){return M.set(pe,ye)},this.setSize=function(M,D,q=!0){if(ne.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=M,ye=D,t.width=Math.floor(M*ae),t.height=Math.floor(D*ae),q===!0&&(t.style.width=M+"px",t.style.height=D+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(pe*ae,ye*ae).floor()},this.setDrawingBufferSize=function(M,D,q){pe=M,ye=D,ae=q,t.width=Math.floor(M*q),t.height=Math.floor(D*q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===gn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(Fe)},this.setViewport=function(M,D,q,G){M.isVector4?Fe.set(M.x,M.y,M.z,M.w):Fe.set(M,D,q,G),ue.viewport(ie.copy(Fe).multiplyScalar(bn()).round())},this.getScissor=function(M){return M.copy(ht)},this.setScissor=function(M,D,q,G){M.isVector4?ht.set(M.x,M.y,M.z,M.w):ht.set(M,D,q,G),ue.scissor(oe.copy(ht).multiplyScalar(bn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(M){ue.setScissorTest(bt=M)},this.setOpaqueSort=function(M){we=M},this.setTransparentSort=function(M){Ze=M},this.getClearColor=function(M){return M.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,q=!0){let G=0;if(M){let H=!1;if(k!==null){let de=k.texture.format;H=p.has(de)}if(H){let de=k.texture.type,Ae=g.has(de),fe=Se.getClearColor(),be=Se.getClearAlpha(),Re=fe.r,ke=fe.g,tt=fe.b;Ae?(y[0]=Re,y[1]=ke,y[2]=tt,y[3]=be,U.clearBufferuiv(U.COLOR,0,y)):(E[0]=Re,E[1]=ke,E[2]=tt,E[3]=be,U.clearBufferiv(U.COLOR,0,E))}else G|=U.COLOR_BUFFER_BIT}D&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),R!==null&&R.dispose(),Se.dispose(),he.dispose(),$.dispose(),Ye.dispose(),Oe.dispose(),T.dispose(),ee.dispose(),V.dispose(),me.dispose(),ge.dispose(),K.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",yu),ne.removeEventListener("sessionend",Mu),$i.stop()};function je(M){M.preventDefault(),Rc("WebGLRenderer: Context Lost."),L=!0}function Ce(){Rc("WebGLRenderer: Context Restored."),L=!1;let M=Dt.autoReset,D=ce.enabled,q=ce.autoUpdate,G=ce.needsUpdate,H=ce.type;Be(),Dt.autoReset=M,ce.enabled=D,ce.autoUpdate=q,ce.needsUpdate=G,ce.type=H}function ve(M){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $e(M){let D=M.target;D.removeEventListener("dispose",$e),Pt(D)}function Pt(M){Pn(M),Oe.remove(M)}function Pn(M){let D=Oe.get(M).programs;D!==void 0&&(D.forEach(function(q){K.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,q,G,H,de){D===null&&(D=un);let Ae=H.isMesh&&H.matrixWorld.determinantAffine()<0,fe=a0(M,D,q,G,H);ue.setMaterial(G,Ae);let be=q.index,Re=1;if(G.wireframe===!0){if(be=V.getWireframeAttribute(q),be===void 0)return;Re=2}let ke=q.drawRange,tt=q.attributes.position,Te=ke.start*Re,Ke=(ke.start+ke.count)*Re;de!==null&&(Te=Math.max(Te,de.start*Re),Ke=Math.min(Ke,(de.start+de.count)*Re)),be!==null?(Te=Math.max(Te,0),Ke=Math.min(Ke,be.count)):tt!=null&&(Te=Math.max(Te,0),Ke=Math.min(Ke,tt.count));let Tt=Ke-Te;if(Tt<0||Tt===1/0)return;me.setup(H,G,fe,q,be);let pt,dt=j;if(be!==null&&(pt=b.get(be),dt=te,dt.setIndex(pt)),H.isMesh)G.wireframe===!0?(ue.setLineWidth(G.wireframeLinewidth*bn()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(H.isLine){let Yt=G.linewidth;Yt===void 0&&(Yt=1),ue.setLineWidth(Yt*bn()),H.isLineSegments?dt.setMode(U.LINES):H.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else H.isPoints?dt.setMode(U.POINTS):H.isSprite&&dt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Yt=H._multiDrawStarts,Ee=H._multiDrawCounts,Qt=H._multiDrawCount,ot=be?b.get(be).bytesPerElement:1,Ji=Oe.get(G).currentProgram.getUniforms();for(let Zt=0;Zt<Qt;Zt++)Ji.setValue(U,"_gl_DrawID",Zt),dt.render(Yt[Zt]/ot,Ee[Zt])}else if(H.isInstancedMesh)dt.renderInstances(Te,Tt,H.count);else if(q.isInstancedBufferGeometry){let Yt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Yt);dt.renderInstances(Te,Tt,Ee)}else dt.render(Te,Tt)};function bu(M,D,q,G){z!==null&&M.isNodeMaterial&&z.setObject(G,M),Et===!0&&J.setState(M,q,!1),M.transparent===!0&&M.side===Wt&&M.forceSinglePass===!1?(M.side=nn,M.needsUpdate=!0,Qs(M,D,G),M.side=Qn,M.needsUpdate=!0,Qs(M,D,G),M.side=Wt):Qs(M,D,G)}this.compile=function(M,D,q=null){q===null&&(q=M),z!==null&&z.renderStart(M,D,q),w=$.get(q),w.init(D),_.push(w),q.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),M!==q&&M.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),xn=this.localClippingEnabled,Et=J.init(this.clippingPlanes,xn),Et===!0&&J.setGlobalState(this.clippingPlanes,D),z!==null&&ce.render(w.state.shadowsArray,q,D);let G=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){let fe=de[Ae];bu(fe,q,D,H),G.add(fe)}else bu(de,q,D,H),G.add(de)}),w=_.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(M,D,q=null){let G=this.compile(M,D,q);return new Promise(H=>{function de(){if(G.forEach(function(Ae){let be=Oe.get(Ae).currentProgram;(be===void 0||be.isReady())&&G.delete(Ae)}),G.size===0){H(M);return}setTimeout(de,10)}Mt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Sl=null;function r0(M){Sl&&Sl(M)}function yu(){$i.stop()}function Mu(){$i.start()}let $i=new pd;$i.setAnimationLoop(r0),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(M){Sl=M,ne.setAnimationLoop(M),M===null?$i.stop():$i.start()},ne.addEventListener("sessionstart",yu),ne.addEventListener("sessionend",Mu),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(M,D);let q=ne.enabled===!0&&ne.isPresenting===!0,G=R!==null&&(k===null||q)&&R.begin(C,k);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(D),D=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,D,k),w=$.get(M,_.length),w.init(D),w.state.textureUnits=Ye.getTextureUnits(),_.push(w),yt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Vt.setFromArrayCamera(D):et.setFromProjectionMatrix(yt,wn,D.reversedDepth),xn=this.localClippingEnabled,Et=J.init(this.clippingPlanes,xn),A=he.get(M,v.length),A.init(),v.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ae=C.xr.getDepthSensingMesh();Ae!==null&&wl(Ae,D,-1/0,C.sortObjects)}wl(M,D,0,C.sortObjects),A.finish(),z!==null&&z.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(we,Ze),_n=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,_n&&Se.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Et===!0&&J.beginShadows();let H=w.state.shadowsArray;if(ce.render(H,M,D),Et===!0&&J.endShadows(),(G&&R.hasRenderPass())===!1){let Ae=A.opaque,fe=A.transmissive;if(w.setupLights(),D.isArrayCamera){let be=D.cameras;if(fe.length>0)for(let Re=0,ke=be.length;Re<ke;Re++){let tt=be[Re];wu(Ae,fe,M,tt)}_n&&Se.render(M);for(let Re=0,ke=be.length;Re<ke;Re++){let tt=be[Re];Su(A,M,tt,tt.viewport)}}else fe.length>0&&wu(Ae,fe,M,D),_n&&Se.render(M),Su(A,M,D)}k!==null&&N===0&&(Ye.updateMultisampleRenderTarget(k),Ye.updateRenderTargetMipmap(k)),G&&R.end(C),M.isScene===!0&&M.onAfterRender(C,M,D),me.resetDefaultState(),F=-1,Z=null,_.pop(),_.length>0?(w=_[_.length-1],Ye.setTextureUnits(w.state.textureUnits),Et===!0&&J.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,z!==null&&z.renderEnd()};function wl(M,D,q,G){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ae=D.isArrayCamera?Vt:et;if(!M.frustumCulled||M.intersectsFrustum(Ae)){G&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(yt);let fe=ee.update(M),be=M.material;be.visible&&A.push(M,fe,be,q,Gt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Ae=D.isArrayCamera?Vt:et;if(!M.frustumCulled||M.intersectsFrustum(Ae)){let fe=ee.update(M),be=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Gt.copy(fe.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(yt)),Array.isArray(be)){let Re=fe.groups;for(let ke=0,tt=Re.length;ke<tt;ke++){let Te=Re[ke],Ke=be[Te.materialIndex];Ke&&Ke.visible&&A.push(M,fe,Ke,q,Gt.z,Te,D)}}else be.visible&&A.push(M,fe,be,q,Gt.z,null,D)}}}let de=M.children;for(let Ae=0,fe=de.length;Ae<fe;Ae++)wl(de[Ae],D,q,G)}function Su(M,D,q,G){let{opaque:H,transmissive:de,transparent:Ae}=M;w.setupLightsView(q),Et===!0&&J.setGlobalState(C.clippingPlanes,q),G&&ue.viewport(ie.copy(G)),H.length>0&&$r(H,D,q),de.length>0&&$r(de,D,q),Ae.length>0&&$r(Ae,D,q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function wu(M,D,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Te=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new tn(1,1,{generateMipmaps:!0,type:Te?zn:gn,minFilter:us,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let de=w.state.transmissionRenderTarget[G.id],Ae=G.viewport||ie;de.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);let fe=C.getRenderTarget(),be=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(X),se=C.getClearAlpha(),se<1&&C.setClearColor(16777215,.5),C.clear(),_n&&Se.render(q);let ke=C.toneMapping;C.toneMapping=ei;let tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Et===!0&&J.setGlobalState(C.clippingPlanes,G),$r(M,q,G),Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ke=0,Tt=D.length;Ke<Tt;Ke++){let pt=D[Ke],{object:dt,geometry:Yt,material:Ee,group:Qt}=pt;if(Ee.side===Wt&&dt.layers.test(G.layers)){let ot=Ee.side;Ee.side=nn,Ee.needsUpdate=!0,Au(dt,q,G,Yt,Ee,Qt),Ee.side=ot,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de))}C.setRenderTarget(fe,be,Re),C.setClearColor(X,se),tt!==void 0&&(G.viewport=tt),C.toneMapping=ke}function $r(M,D,q){let G=D.isScene===!0?D.overrideMaterial:null;for(let H=0,de=M.length;H<de;H++){let Ae=M[H],{object:fe,geometry:be,group:Re}=Ae,ke=Ae.material;ke.allowOverride===!0&&G!==null&&(ke=G),fe.layers.test(q.layers)&&Au(fe,D,q,be,ke,Re)}}function Au(M,D,q,G,H,de){z!==null&&H.isNodeMaterial&&z.setObject(M,H),M.onBeforeRender(C,D,q,G,H,de),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(C,D,q,G,M,de),H.transparent===!0&&H.side===Wt&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,C.renderBufferDirect(q,D,G,H,M,de),H.side=Qn,H.needsUpdate=!0,C.renderBufferDirect(q,D,G,H,M,de),H.side=Wt):C.renderBufferDirect(q,D,G,H,M,de),M.onAfterRender(C,D,q,G,H,de)}function Eu(M){let D=0;for(let q of M)q.texture!==null&&D++;return D}function Qs(M,D,q){D.isScene!==!0&&(D=un);let G=Oe.get(M),H=w.state.lights,de=w.state.shadowsArray,Ae=H.state.version,fe=K.getParameters(M,H.state,de,D,q,w.state.lightProbeGridArray),be=K.getProgramCacheKey(fe),Re=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=T.get(M.envMap||G.environment,ke),G.envMapRotation=G.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",$e),Re=new Map,G.programs=Re,G.programVariants=new Map);let tt=Re.get(be);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Ae)return Cu(M,fe),tt}else fe.uniforms=K.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,q,fe),M.onBeforeCompile(fe,C),tt=K.acquireProgram(fe,be),Re.set(be,tt),G.uniforms=fe.uniforms;let Te=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=J.uniform),Cu(M,fe),G.needsLights=c0(M),G.lightsStateVersion=Ae,G.needsLights&&(Te.ambientLightColor.value=H.state.ambient,Te.sunLights.value=H.state.sun,Te.sunLightShadows.value=H.state.sunShadow,Te.directionalLights.value=H.state.directional,Te.directionalLightShadows.value=H.state.directionalShadow,Te.spotLights.value=H.state.spot,Te.spotLightShadows.value=H.state.spotShadow,Te.rectAreaLights.value=H.state.rectArea,Te.ltc_1.value=H.state.rectAreaLTC1,Te.ltc_2.value=H.state.rectAreaLTC2,Te.pointLights.value=H.state.point,Te.pointLightShadows.value=H.state.pointShadow,Te.hemisphereLights.value=H.state.hemi,Te.sunShadowMatrix.value=H.state.sunShadowMatrix,Te.sunShadowCascade.value=H.state.sunShadowCascade,Te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Te.spotLightMatrix.value=H.state.spotLightMatrix,Te.spotLightMap.value=H.state.spotLightMap,Te.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Eu(w.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function o0(M,D,q,G,H){let de=Oe.get(M),Ae=de.currentProgram.id+","+G+","+H,fe=de.programVariants.get(Ae);return fe===void 0?(fe=Qs(M,D,q),de.programVariants.set(Ae,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=G,de.toneMapping=H),fe}function Tu(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ws.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Cu(M,D){let q=Oe.get(M);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function a0(M,D,q,G,H){D.isScene!==!0&&(D=un),Ye.resetTextureUnits();let de=D.fog,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,fe=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qe.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Re=T.get(G.envMap||Ae,be),ke=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,tt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!q.morphAttributes.position,Ke=!!q.morphAttributes.normal,Tt=!!q.morphAttributes.color,pt=ei;G.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(pt=C.toneMapping);let dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Yt=dt!==void 0?dt.length:0,Ee=Oe.get(G),Qt=w.state.lights;if(Et===!0&&(xn===!0||M!==Z)){let gt=M===Z&&G.id===F;J.setState(G,M,gt)}let ot=!1,Ji=!1;G.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Qt.state.version||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==Re||G.fog===!0&&Ee.fog!==de||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==J.numPlanes||Ee.numIntersection!==J.numIntersection)||Ee.vertexAlphas!==ke||Ee.vertexTangents!==tt||Ee.morphTargets!==Te||Ee.morphNormals!==Ke||Ee.morphColors!==Tt||Ee.morphTargetsCount!==Yt||Ee.numLightProbeGrids!==Eu(w.state.lightProbeGridArray)?ot=!0:(Ee.outputColorSpace!==fe||Ee.toneMapping!==pt)&&(Ji=!0):(ot=!0,Ee.__version=G.version);let Zt=Ee.currentProgram;(ot===!0||Ji===!0)&&(Zt=Ji===!0?o0(G,D,H,fe,pt):Qs(G,D,H),z&&G.isNodeMaterial&&z.onUpdateProgram(G,Zt,Ee));let Jr=!1,Ti=!1,Ki=!1,rt=Zt.getUniforms(),Ot=Ee.uniforms;if(ue.useProgram(Zt.program)&&(Jr=!0,Ti=!0,Ki=!0),G.id!==F&&(F=G.id,Ti=!0),Jr||Z!==M){ue.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),rt.setValue(U,"projectionMatrix",M.projectionMatrix),rt.setValue(U,"viewMatrix",M.matrixWorldInverse);let Lt=rt.map.cameraPosition;Lt!==void 0&&Lt.setValue(U,Rn.setFromMatrixPosition(M.matrixWorld)),St.logarithmicDepthBuffer&&rt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,Ti=!0,Ki=!0)}if(Ee.needsLights&&(Qt.state.sunShadowMap.length>0&&rt.setValue(U,"sunShadowMap",Qt.state.sunShadowMap,Ye),Qt.state.directionalShadowMap.length>0&&rt.setValue(U,"directionalShadowMap",Qt.state.directionalShadowMap,Ye),Qt.state.spotShadowMap.length>0&&rt.setValue(U,"spotShadowMap",Qt.state.spotShadowMap,Ye),Qt.state.pointShadowMap.length>0&&rt.setValue(U,"pointShadowMap",Qt.state.pointShadowMap,Ye)),H.isSkinnedMesh){rt.setOptional(U,H,"bindMatrix"),rt.setOptional(U,H,"bindMatrixInverse");let gt=H.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),rt.setValue(U,"boneTexture",gt.boneTexture,Ye))}H.isBatchedMesh&&(rt.setOptional(U,H,"batchingTexture"),rt.setValue(U,"batchingTexture",H._matricesTexture,Ye),rt.setOptional(U,H,"batchingIdTexture"),rt.setValue(U,"batchingIdTexture",H._indirectTexture,Ye),rt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&rt.setValue(U,"batchingColorTexture",H._colorsTexture,Ye));let In=q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&P.update(H,q,Zt),(Ti||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,rt.setValue(U,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(Ot.envMapIntensity.value=D.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Wg()),Ti){if(rt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&l0(Ot,Ki),de&&G.fog===!0&&le.refreshFogUniforms(Ot,de),le.refreshMaterialUniforms(Ot,G,ae,ye,w.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let gt=S,Lt=0;for(let Wn of w.state.lightProbeGridArray)Wn.texture!==null&&(gt.textures[Lt]=Wn.texture,gt.min[Lt]=Wn.boundingBox.min,gt.max[Lt]=Wn.boundingBox.max,gt.resolution[Lt]=Wn.resolution,gt.intensity[Lt]=Wn.intensity,Lt++);for(let Wn in gt)gt[Wn].length=Lt;Ot.probesSH.value=gt.textures,Ot.probesMin.value=gt.min,Ot.probesMax.value=gt.max,Ot.probesResolution.value=gt.resolution,Ot.probesIntensity.value=gt.intensity}Ws.upload(U,Tu(Ee),Ot,Ye)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ws.upload(U,Tu(Ee),Ot,Ye),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(U,"center",H.center),rt.setValue(U,"modelViewMatrix",H.modelViewMatrix),rt.setValue(U,"normalMatrix",H.normalMatrix),rt.setValue(U,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let gt=G.uniformsGroups;for(let Lt=0,Wn=gt.length;Lt<Wn;Lt++){let Pu=gt[Lt];ge.update(Pu,Zt),ge.bind(Pu,Zt)}}return Zt}function l0(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function c0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(M,D,q){let G=Oe.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Oe.get(M.texture).__webglTexture=D,Oe.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let q=Oe.get(M);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,q=0){k=M,Y=D,N=q;let G=null,H=!1,de=!1;if(M){let fe=Oe.get(M);if(fe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),ie.copy(M.viewport),oe.copy(M.scissor),Pe=M.scissorTest,ue.viewport(ie),ue.scissor(oe),ue.setScissorTest(Pe),F=-1;return}else if(fe.__webglFramebuffer===void 0)Ye.setupRenderTarget(M);else if(fe.__hasExternalTextures)Ye.rebindTextures(M,Oe.get(M.texture).__webglTexture,Oe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ke=M.depthTexture;if(fe.__boundDepthTexture!==ke){if(ke!==null&&Oe.has(ke)&&(M.width!==ke.image.width||M.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(de=!0);let Re=Oe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Re[D])?G=Re[D][q]:G=Re[D],H=!0):M.samples>0&&Ye.useMultisampledRTT(M)===!1?G=Oe.get(M).__webglMultisampledFramebuffer:Array.isArray(Re)?G=Re[q]:G=Re,ie.copy(M.viewport),oe.copy(M.scissor),Pe=M.scissorTest}else ie.copy(Fe).multiplyScalar(ae).round(),oe.copy(ht).multiplyScalar(ae).round(),Pe=bt;if(q!==0&&(G=I),ue.bindFramebuffer(U.FRAMEBUFFER,G)&&ue.drawBuffers(M,G),ue.viewport(ie),ue.scissor(oe),ue.setScissorTest(Pe),H){let fe=Oe.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,q)}else if(de){let fe=D;for(let be=0;be<M.textures.length;be++){let Re=Oe.get(M.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Re.__webglTexture,q,fe)}}else if(M!==null&&q!==0){let fe=Oe.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,q)}F=-1};function Ru(M){let D=Oe.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=St.textureFormatReadable(M.format),D.__typeReadable=St.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,q,G,H,de,Ae,fe=0){if(!(M&&M.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be){let Re=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);try{let ke=M.textures[fe],tt=ke.format,Te=ke.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Ke=Ru(ke);if(Ke.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-G&&q>=0&&q<=M.height-H&&U.readPixels(D,q,G,H,re.convert(tt),re.convert(Te),de)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,D,q,G,H,de,Ae,fe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=M.width-G&&q>=0&&q<=M.height-H){let Re=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);let ke=M.textures[fe],tt=ke.format,Te=ke.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Ke=Ru(ke);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(D,q,G,H,re.convert(tt),re.convert(Te),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,Re);let pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Vh(U,pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Tt),U.deleteSync(pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,q=0){let G=Math.pow(2,-q),H=Math.floor(M.image.width*G),de=Math.floor(M.image.height*G),Ae=D!==null?D.x:0,fe=D!==null?D.y:0;Ye.setTexture2D(M,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ae,fe,H,de),ue.unbindTexture()},this.copyTextureToTexture=function(M,D,q=null,G=null,H=0,de=0){let Ae,fe,be,Re,ke,tt,Te,Ke,Tt,pt=M.isCompressedTexture?M.mipmaps[de]:M.image;if(q!==null)Ae=q.max.x-q.min.x,fe=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Re=q.min.x,ke=q.min.y,tt=q.isBox3?q.min.z:0;else{let rt=Math.pow(2,-H);Ae=Math.floor(M.width*rt),fe=Math.floor(M.height*rt),M.isDataArrayTexture?be=pt.depth:M.isData3DTexture?be=Math.floor(pt.depth*rt):be=1,Re=0,ke=0,tt=0}G!==null?(Te=G.x,Ke=G.y,Tt=G.z):(Te=0,Ke=0,Tt=0);let dt=re.convert(D.format),Yt=re.convert(D.type),Ee;D.isData3DTexture?(Ye.setTexture3D(D,0),Ee=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ye.setTexture2DArray(D,0),Ee=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(D,0),Ee=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Qt=ue.getParameter(U.UNPACK_ROW_LENGTH),ot=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),Ji=ue.getParameter(U.UNPACK_SKIP_PIXELS),Zt=ue.getParameter(U.UNPACK_SKIP_ROWS),Jr=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,pt.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),ue.pixelStorei(U.UNPACK_SKIP_ROWS,ke),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,tt);let Ti=M.isDataArrayTexture||M.isData3DTexture,Ki=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let rt=Oe.get(M),Ot=Oe.get(D),In=Oe.get(rt.__renderTarget),gt=Oe.get(Ot.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,In.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Lt=0;Lt<be;Lt++)Ti&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(M).__webglTexture,H,tt+Lt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(D).__webglTexture,de,Tt+Lt)),U.blitFramebuffer(Re,ke,Re+Ae,ke+fe,Te,Ke,Te+Ae,Ke+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Oe.has(M)){let rt=Oe.get(M),Ot=Oe.get(D);ue.bindFramebuffer(U.READ_FRAMEBUFFER,B),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let In=0;In<be;In++)Ti?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.__webglTexture,H,tt+In):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,rt.__webglTexture,H),Ki?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,de,Tt+In):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ot.__webglTexture,de),H!==0?U.blitFramebuffer(Re,ke,Re+Ae,ke+fe,Te,Ke,Te+Ae,Ke+fe,U.COLOR_BUFFER_BIT,U.NEAREST):Ki?U.copyTexSubImage3D(Ee,de,Te,Ke,Tt+In,Re,ke,Ae,fe):U.copyTexSubImage2D(Ee,de,Te,Ke,Re,ke,Ae,fe);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ki?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ee,de,Te,Ke,Tt,Ae,fe,be,dt,Yt,pt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,de,Te,Ke,Tt,pt.width,pt.height,be,dt,pt.data):U.texSubImage3D(Ee,de,Te,Ke,Tt,Ae,fe,be,dt,Yt,pt):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Te,Ke,Ae,fe,dt,Yt,pt.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Te,Ke,pt.width,pt.height,dt,pt.data):U.texSubImage2D(U.TEXTURE_2D,de,Te,Ke,Ae,fe,dt,Yt,pt);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Ji),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Jr),de===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ee),ue.unbindTexture()},this.initRenderTarget=function(M){Oe.get(M).__webglFramebuffer===void 0&&Ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ye.setTextureCube(M,0):M.isData3DTexture?Ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ye.setTexture2DArray(M,0):Ye.setTexture2D(M,0),ue.unbindTexture()},this.resetState=function(){Y=0,N=0,k=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var qt=i=>typeof i=="number"?[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]:i,ct=(i,e,t)=>(i=qt(i),e=qt(e),[0,1,2].map(n=>i[n]+(e[n]-i[n])*t)),Hi=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Rt=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.o=[0,0,0],this.q=0,this.s=1}a(e,t,n,s,r,o=1){let l=this.o,a=this.q,c=this.s,u=this.tr(e,t,n);this.o=u,this.q=a+s,this.s=c*o,r(),this.o=l,this.q=a,this.s=c}tn(e,t){let n=(this.q%4+4)%4;if(n!==Math.floor(n)){let s=n*Math.PI/2,r=Math.cos(s),o=Math.sin(s);return[e*r-t*o,e*o+t*r]}return n===0?[e,t]:n===1?[-t,e]:n===2?[-e,-t]:[t,-e]}tr(e,t,n){let[s,r]=this.tn(e*this.s,n*this.s);return[s+this.o[0],t*this.s+this.o[1],r+this.o[2]]}v(e,t,n,s,r,o,l,a){let c=this.tr(e,t,n),u=this.tn(s,o);this.p.push(c[0],c[1],c[2]),this.n.push(u[0],r,u[1]),this.c.push(l[0],l[1],l[2]),this.m.push(a)}tri(e,t,n,s,r=0,o,l,a){if(!o){let c=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],u=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],d=Math.hypot(...h)||1;o=l=a=h.map(f=>f/d)}s=qt(s),this.v(...e,...o,s,r),this.v(...t,...l,s,r),this.v(...n,...a,s,r)}quad(e,t,n,s,r,o=0){this.tri(e,t,n,r,o),this.tri(e,n,s,r,o)}boite(e,t,n,s,r,o,l,{b:a=.02,m:c=0,haut:u,bas:h=!0,sub:d=1}={}){l=qt(l),u=u?qt(u):l;let f=[e,s],m=[t,r],x=[n,o];a=Math.min(a,(s-e)/2.01,(r-t)/2.01,(o-n)/2.01);let p=[e+a,s-a],g=[t+a,r-a],y=[n+a,o-a];for(let E=0;E<d;E++)for(let S=0;S<d;S++){let A=p[0]+(p[1]-p[0])*E/d,w=p[0]+(p[1]-p[0])*(E+1)/d,v=y[0]+(y[1]-y[0])*S/d,_=y[0]+(y[1]-y[0])*(S+1)/d;this.quad([A,r,v],[A,r,_],[w,r,_],[w,r,v],u,c)}if(h&&this.quad([p[0],t,y[0]],[p[1],t,y[0]],[p[1],t,y[1]],[p[0],t,y[1]],l,c),this.quad([s,g[0],y[0]],[s,g[1],y[0]],[s,g[1],y[1]],[s,g[0],y[1]],l,c),this.quad([e,g[0],y[0]],[e,g[0],y[1]],[e,g[1],y[1]],[e,g[1],y[0]],l,c),this.quad([p[0],g[0],o],[p[1],g[0],o],[p[1],g[1],o],[p[0],g[1],o],l,c),this.quad([p[0],g[0],n],[p[0],g[1],n],[p[1],g[1],n],[p[1],g[0],n],l,c),a>.004){let E=(S,A,w,v,_)=>{let R=Math.hypot(..._),C=_.map(B=>B/R),L=[A[0]-S[0],A[1]-S[1],A[2]-S[2]],z=[w[0]-S[0],w[1]-S[1],w[2]-S[2]];(L[1]*z[2]-L[2]*z[1])*_[0]+(L[2]*z[0]-L[0]*z[2])*_[1]+(L[0]*z[1]-L[1]*z[0])*_[2]<0?(this.tri(S,w,A,l,c,C,C,C),this.tri(S,v,w,l,c,C,C,C)):(this.tri(S,A,w,l,c,C,C,C),this.tri(S,w,v,l,c,C,C,C))};for(let S of[0,1])for(let A of[0,1]){let w=S*2-1,v=A*2-1;(h||A)&&(E([f[S],g[A],y[0]],[p[S],m[A],y[0]],[p[S],m[A],y[1]],[f[S],g[A],y[1]],[w,v,0]),E([p[0],g[A],x[S]],[p[0],m[A],y[S]],[p[1],m[A],y[S]],[p[1],g[A],x[S]],[0,v,w])),E([f[S],g[0],y[A]],[p[S],g[0],x[A]],[p[S],g[1],x[A]],[f[S],g[1],y[A]],[w,0,v])}}}tourne(e,t,n,s,r,o,{m:l=0,lisse:a=!0,dent:c=0,col2:u}={}){o=qt(o);let h=s.length,d=(m,x)=>{let p=x/r*Math.PI*2,g=s[m][0]*(1+c*(x%2?-1:1));return[e+Math.cos(p)*g,t+s[m][1],n+Math.sin(p)*g]},f=(m,x)=>{let p=s[Math.max(0,m-1)],g=s[Math.min(h-1,m+1)],y=g[0]-p[0],E=g[1]-p[1],S=Math.hypot(y,E)||1;return[Math.cos(x)*E/S,-y/S,Math.sin(x)*E/S]};for(let m=0;m<h-1;m++)for(let x=0;x<r;x++){let p=d(m,x),g=d(m,x+1),y=d(m+1,x+1),E=d(m+1,x),S=u&&x%2?qt(u):o;if(a){let A=x/r*Math.PI*2,w=(x+1)/r*Math.PI*2,v=f(m,A),_=f(m,w),R=f(m+1,w),C=f(m+1,A);s[m][0]>1e-4&&this.tri(p,y,g,S,l,v,R,_),s[m+1][0]>1e-4&&this.tri(p,E,y,S,l,v,C,R)}else s[m][0]>1e-4&&this.tri(p,y,g,S,l),s[m+1][0]>1e-4&&this.tri(p,E,y,S,l)}}boule(e,t,n,s,r,o=0,l=10,a=1){let c=[],u=Math.max(4,l*.6|0);for(let h=0;h<=u;h++){let d=-Math.PI/2+Math.PI*h/u;c.push([Math.cos(d)*s,Math.sin(d)*s*a])}this.tourne(e,t,n,c,l,r,{m:o})}masse(e,t,n,s,r,o,l,a=1,c){let d=[];for(let p=0;p<=6;p++){let g=-Math.PI/2+Math.PI*p/6;d.push([...Array(9)].map((y,E)=>{let S=E/9*Math.PI*2,A=s*(.86+l()*.28);return[e+Math.cos(g)*Math.cos(S)*A,t+Math.sin(g)*A*a,n+Math.cos(g)*Math.sin(S)*A]}))}let f=qt(r),m=qt(c||r),x=p=>{let g=[p[0]-e,(p[1]-t)/a,p[2]-n],y=Math.hypot(...g)||1;return g.map(E=>E/y)};for(let p=0;p<6;p++)for(let g=0;g<9;g++){let y=p===0?d[0][0]:d[p][g],E=p===0?d[0][0]:d[p][(g+1)%9],S=p===5?d[6][0]:d[p+1][(g+1)%9],A=p===5?d[6][0]:d[p+1][g],w=ct(f,m,(p+l()*.45)/6);p>0&&this.tri(y,S,E,w,o,x(y),x(S),x(E)),p<5&&this.tri(y,A,S,w,o,x(y),x(A),x(S))}}arche(e,t,n,s,r,o,l,a,{m:c=0,seg:u=10,pied:h=t,bas:d}={}){let f=l/2,m=e-s/2,x=e+s/2,p=t+r,g=d!==void 0?d:Math.min(p-.05-f,p-f*1.12),y=n-o/2,E=n+o/2;a=qt(a),this.boite(m,t,y,e-f,p,E,a,{b:.012,m:c}),this.boite(e+f,t,y,x,p,E,a,{b:.012,m:c});for(let S=0;S<u;S++){let A=Math.PI-Math.PI*S/u,w=Math.PI-Math.PI*(S+1)/u,v=e+Math.cos(A)*f,_=e+Math.cos(w)*f,R=g+Math.sin(A)*f,C=g+Math.sin(w)*f;this.quad([v,R,E],[_,C,E],[_,p,E],[v,p,E],a,c),this.quad([_,C,y],[v,R,y],[v,p,y],[_,p,y],a,c);let L=[-Math.cos(A),-Math.sin(A),0],z=[-Math.cos(w),-Math.sin(w),0];this.tri([v,R,y],[_,C,y],[_,C,E],a,c,L,z,z),this.tri([v,R,y],[_,C,E],[v,R,E],a,c,L,z,L)}this.quad([e-f,p,y],[e-f,p,E],[e+f,p,E],[e+f,p,y],a,c)}vantail(e,t,n,s,r,o,l,a=8){let c=s/2,u=t+r-c;this.quad([e-c,t,n],[e+c,t,n],[e+c,u,n],[e-c,u,n],o,l);for(let h=0;h<a;h++){let d=Math.PI*h/a,f=Math.PI*(h+1)/a;this.tri([e,u,n],[e+Math.cos(d)*c,u+Math.sin(d)*c,n],[e+Math.cos(f)*c,u+Math.sin(f)*c,n],o,l)}}fini(e,t=1.5){let n=this.p.length/3,s=new Float32Array(n).fill(1),r=new Map,o=[];for(let d=0;d<16;d++){let f=.12+.86*(d+.5)/16,m=Math.sqrt(1-f*f),x=d*2.39996;o.push([m*Math.cos(x),f,m*Math.sin(x)])}let l=new Map,a=(d,f,m)=>d+","+f+","+m;(e||[]).forEach(d=>{for(let f=Math.floor((d[0]-t)/2);f<=Math.floor((d[3]+t)/2);f++)for(let m=Math.floor((d[1]-t)/2);m<=Math.floor((d[4]+t)/2);m++)for(let x=Math.floor((d[2]-t)/2);x<=Math.floor((d[5]+t)/2);x++){let p=a(f,m,x);l.has(p)?l.get(p).push(d):l.set(p,[d])}});let c=this.p,u=this.n;if(e&&e.length)for(let d=0;d<n;d++){let f=c[d*3],m=c[d*3+1],x=c[d*3+2],p=u[d*3],g=u[d*3+1],y=u[d*3+2],E=(((f*25+4096|0)&8191)*8192+((x*25+4096|0)&8191))*262144+((m*25+1024|0)&2047)*128+(Math.round(p)+1)*9+(Math.round(g)+1)*3+Math.round(y)+1,S=r.get(E);if(S===void 0){let A=l.get(a(Math.floor(f/2),Math.floor(m/2),Math.floor(x/2)));if(S=1,A){let w=Math.abs(g)<.9?[0,1,0]:[1,0,0],v=w[1]*y-w[2]*g,_=w[2]*p-w[0]*y,R=w[0]*g-w[1]*p,C=Math.hypot(v,_,R)||1;v/=C,_/=C,R/=C;let L=g*R-y*_,z=y*v-p*R,I=p*_-g*v,B=0,W=0,Y=f+p*.03,N=m+g*.03,k=x+y*.03;for(let F of o){let Z=v*F[0]+p*F[1]+L*F[2],ie=_*F[0]+g*F[1]+z*F[2],oe=R*F[0]+y*F[1]+I*F[2],Pe=t;W+=F[1];for(let X of A){let se=0,pe=Pe,ye,ae;ye=Y,ae=Z||1e-9;let we=(X[0]-ye)/ae,Ze=(X[3]-ye)/ae;we>Ze&&([we,Ze]=[Ze,we]),we>se&&(se=we),Ze<pe&&(pe=Ze),!(se>pe)&&(ye=N,ae=ie||1e-9,we=(X[1]-ye)/ae,Ze=(X[4]-ye)/ae,we>Ze&&([we,Ze]=[Ze,we]),we>se&&(se=we),Ze<pe&&(pe=Ze),!(se>pe)&&(ye=k,ae=oe||1e-9,we=(X[2]-ye)/ae,Ze=(X[5]-ye)/ae,we>Ze&&([we,Ze]=[Ze,we]),we>se&&(se=we),Ze<pe&&(pe=Ze),!(se>pe)&&se>0&&(Pe=Math.min(Pe,se))))}B+=F[1]*Pe/t}S=B/W}r.set(E,S)}s[d]=S}let h=new Bt;return h.setAttribute("position",new lt(new Float32Array(c),3)),h.setAttribute("normal",new lt(new Float32Array(u),3)),h.setAttribute("teinte",new lt(new Float32Array(this.c),3)),h.setAttribute("mat",new lt(new Float32Array(this.m),1)),h.setAttribute("ao",new lt(s,1)),h}};var zt={temps:{value:0},ombre:{value:null},matOmbre:{value:new xt},soleil:{value:new O(.5,.8,.3).normalize()},coulSoleil:{value:new Ge},amb:{value:[...Array(6)].map(()=>new Ge)},brume:{value:new Ge},brumeY:{value:new O(-4,-9,1)},oeil:{value:new O},vent:{value:1},ombreOui:{value:1},pas:{value:1/1024},joint:{value:.5},reflet:{value:new Ge(1,.95,.85)}},qg=`
attribute vec3 teinte; attribute float mat; attribute float ao;
uniform float temps, vent; uniform mat4 matOmbre;
varying vec3 vC, vN, vP, vL; varying float vM, vA; varying vec4 vO;
void main(){ vec3 p=position; vM=mat; vA=ao; vC=teinte; vL=position;
 vec4 w=modelMatrix*vec4(p,1.);
 if(mat>1.5&&mat<2.5){ float s=sin(temps*1.3+w.x*1.7+w.z*1.3)*.018+sin(temps*2.9+w.y*4.+w.x*3.)*.007; w.x+=s*vent; w.z+=s*.7*vent; }
 if(mat>5.5&&mat<6.5){ float k=(1.-ao)*.0+clamp(-fract(position.y*.0),0.,1.); w.x+=sin(temps*2.+w.y*3.)*.02*vent; }
 vN=normalize(mat3(modelMatrix)*normal); vP=w.xyz; vO=matOmbre*vec4(w.xyz+vN*.035,1.); gl_Position=projectionMatrix*viewMatrix*w; }`,Xg=`
precision highp float; precision highp sampler2DShadow;
uniform sampler2DShadow ombre; uniform vec3 soleil, coulSoleil, amb[6], brume, brumeY, oeil, reflet, lueurC; uniform float temps, ombreOui, pas, lueur, joint, voile, alpha;
varying vec3 vC, vN, vP, vL; varying float vM, vA; varying vec4 vO;
float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float bruit(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float omb(){ if(ombreOui<.5) return 1.; vec3 q=vO.xyz/vO.w; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.) return 1.; q.z-=.0012; float s=0.; float r=pas*1.6; s+=texture(ombre,q)*2.; s+=texture(ombre,q+vec3(r,r*.4,0)); s+=texture(ombre,q+vec3(-r*.4,r,0)); s+=texture(ombre,q+vec3(-r,-r*.4,0)); s+=texture(ombre,q+vec3(r*.4,-r,0)); return s/6.; }
void main(){
 vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 a=abs(n);
 vec2 uv=a.y>a.x&&a.y>a.z?vL.xz:(a.x>a.z?vL.zy:vL.xy);
 vec3 al=vC; float ao=mix(1.,vA,.95); int M=int(vM+.5);
 float gr=bruit(uv*7.)*.6+bruit(uv*23.)*.4;
 if(M==0){ al*=.955+.09*gr;
   if(a.y<.5&&joint>0.){ float rg=floor(uv.y*4.); vec2 b=vec2(uv.x*2.+mod(rg,2.)*.5,uv.y*4.); vec2 f=abs(fract(b)-.5); vec2 w=fwidth(b)*1.1; float l=max(smoothstep(.5-w.x-.012,.5-.006,f.x),smoothstep(.5-w.y-.02,.5-.01,f.y)); al*=1.-l*.13*joint*clamp(1.6-w.y*3.,0.,1.); al*=1.+(h2(floor(b))-.5)*.05*joint; } }
 if(M==7){ vec2 b=uv*9.; vec2 f=abs(fract(b)-.5); float l=smoothstep(.36,.47,max(f.x,f.y)); al=mix(al*(.82+.36*h2(floor(b))),al*1.25,l*.5); }
 if(M==2) al*=.86+.28*bruit(uv*11.);
 vec3 n2=n*n; vec3 amb_=n2.x*(n.x>0.?amb[0]:amb[1])+n2.y*(n.y>0.?amb[2]:amb[3])+n2.z*(n.z>0.?amb[4]:amb[5]);
 float nl=dot(n,soleil); if(M==2) nl=nl*.6+.35; float s=max(nl,0.); s*=omb();
 vec3 aoT=mix(vec3(.42,.36,.52),vec3(1.),ao); 
 vec3 c=al*(amb_*aoT+coulSoleil*s*mix(.75,1.,ao));
 vec3 v=oeil;
 if(M==1){ vec3 r=reflect(-v,n); float e=.5+.5*r.y; float b=smoothstep(.25,.95,e+.12*sin(r.x*5.+r.z*4.)); vec3 g=mix(al*vec3(.66,.52,.42),al*1.18,b); g+=vec3(1.,.9,.65)*pow(max(dot(r,soleil),0.),18.)*.8; c=g*(.55+.45*ao)*mix(.78,1.08,s); }
 if(M==3){ float w=bruit(vP.xz*3.+temps*.35)+bruit(vP.xz*5.-temps*.5); float k=smoothstep(.95,1.02,w)*(1.-smoothstep(1.04,1.2,w)); c=al*(.75+.3*s)+reflet*k*.5+reflet*.12; }
 if(M==4){ c=al*(1.+.12*sin(temps*1.7+vP.y*3.+vP.x)); }
 if(M==5){ c=al*(.75+.25*ao); }
 if(M==6){ c=al*(amb_*.9*aoT+coulSoleil*s*.8+.08); }
 if(M==0||M==7){ vec3 r=reflect(-v,n); c+=reflet*pow(max(dot(r,soleil),0.),24.)*.10*s; float fr=pow(1.-max(dot(n,v),0.),3.); c+=reflet*fr*.05; }
 c=mix(c,lueurC,lueur*.75);
 float f=smoothstep(brumeY.x,brumeY.y,vP.y)*brumeY.z; c=mix(c,brume,max(f,voile));
 gl_FragColor=vec4(c,alpha); }`;function si(i={}){let e={...zt,lueur:{value:0},lueurC:{value:new Ge(1,.86,.5)},voile:{value:i.voile||0},alpha:{value:i.alpha||1}};return new Ct({vertexShader:qg,fragmentShader:Xg,uniforms:e,side:i.double?Wt:Qn,transparent:!!i.alpha})}var ri={e:0,s:1,w:2,n:3},Xt={colonne(i,e,t){let n=e.l||1,s=.155,r=t.pierre;i.boite(e.x-.27,e.y-.1,e.z-.27,e.x+.27,e.y,e.z+.27,r,{b:.02}),i.tourne(e.x,e.y-.1,e.z,[[s,-.2],[s*1.12,-.12],[s*1.5,-.02],[s*1.5,0]].slice(0),14,r),i.tourne(e.x,e.y-.3,e.z,[[s*1.1,-(n-.62)],[s,-(n-.62)*.4],[s*.96,0]],14,r,{dent:.035,lisse:!0}),i.tourne(e.x,e.y-.3,e.z,[[s*1.18,-.035],[s*1.18,.035]],14,t.or,{m:1}),i.tourne(e.x,e.y-n+.32,e.z,[[.02,-.52],[.075,-.36],[.11,-.24],[.2,-.1],[s*1.55,0],[s*1.2,.06]],14,ct(r,t.cote,.5)),i.boule(e.x,e.y-n-.24,e.z,.06,t.or,1,10)},tour(i,e,t,n){let s=e.l||1,r=.42,o=ct(t.pierre,t.cote,.25),l=e.y-s;i.boite(e.x-.5,e.y-.12,e.z-.5,e.x+.5,e.y,e.z+.5,t.pierre,{b:.025}),i.boite(e.x-r,l,e.z-r,e.x+r,e.y-.12,e.z+r,o,{b:.02});for(let a=1.3;a<s-.3;a+=1.3)i.boite(e.x-r-.05,e.y-a-.05,e.z-r-.05,e.x+r+.05,e.y-a+.05,e.z+r+.05,t.pierre,{b:.02});for(let a=.25;a<s-.8;a+=1.3)for(let c=0;c<4;c++)i.a(e.x,e.y-a,e.z,c,()=>{let u=n()<.22;n()<.82&&(i.vantail(0,-.72,r+.004,.24,.5,u?t.lum:t.creux,u?4:5),i.arche(0,-.76,r+.012,.36,.62,.04,.24,t.pierre,{seg:6}))});i.boite(e.x-.32,l-.14,e.z-.32,e.x+.32,l,e.z+.32,o,{b:.02}),i.boite(e.x-.2,l-.3,e.z-.2,e.x+.2,l-.14,e.z+.2,o,{b:.02}),i.tourne(e.x,l-.3,e.z,[[.01,-.3],[.05,-.16],[.12,0]],10,t.or,{m:1})},socle(i,e,t){let n=e.r||1,s=e.l||.6;i.boite(e.x-n,e.y-.12,e.z-n,e.x+n,e.y,e.z+n,t.pierre,{b:.03,sub:4}),i.boite(e.x-n+.08,e.y-s,e.z-n+.08,e.x+n-.08,e.y-.12,e.z+n-.08,t.cote,{b:.03})},bloc(i,e,t){i.boite(e.x-.5,e.y,e.z-.5,e.x+.5,e.y+(e.l||1),e.z+.5,t.pierre)},tourelle(i,e,t,n){let s=e.l||1,r=.4,o=ct(t.pierre,t.cote,.12);i.boite(e.x-.46,e.y,e.z-.46,e.x+.46,e.y+.1,e.z+.46,t.pierre),i.boite(e.x-r,e.y+.1,e.z-r,e.x+r,e.y+s-.1,e.z+r,o),i.boite(e.x-.47,e.y+s-.1,e.z-.47,e.x+.47,e.y+s,e.z+.47,t.pierre);for(let l=0;l<4;l++)i.a(e.x,e.y,e.z,l,()=>{let a=Math.min(.62,s-.35),c=n()<.4;s>.7&&(i.vantail(0,s*.5-a*.5,r+.004,.24,a,c?t.lum:t.creux,c?4:5),i.arche(0,s*.5-a*.5-.03,r+.012,.35,a+.13,.045,.24,t.pierre,{seg:6}))});for(let l of[-1,1])for(let a of[-1,1])i.boite(e.x+l*.41-.05,e.y+s,e.z+a*.41-.05,e.x+l*.41+.05,e.y+s+.14,e.z+a*.41+.05,t.pierre,{b:.012});Xt.coupole(i,{x:e.x,y:e.y+s,z:e.z,r:.36},t)},coupole(i,e,t){let n=e.r,s=e.y,r=t.coupole;i.tourne(e.x,s,e.z,[[n*1.05,0],[n*1.05,n*.22],[n*.98,n*.25]],16,t.pierre);let o=r==="pointe"?[[n,n*.25],[n*.98,n*.5],[n*.8,n*.95],[n*.45,n*1.4],[n*.16,n*1.75],[.02,n*2.05]]:r==="bulbe"?[[n*.86,n*.25],[n*1.06,n*.55],[n*1.02,n*.85],[n*.7,n*1.25],[n*.28,n*1.6],[.03,n*1.95]]:[[n,n*.25],[n*.96,n*.55],[n*.8,n*.85],[n*.52,n*1.1],[n*.2,n*1.23],[.03,n*1.26]];i.tourne(e.x,s,e.z,o,20,t.toit,{col2:t.toit2});let l=o[o.length-1][1];i.tourne(e.x,s+l-.03,e.z,[[.04,0],[.015,.06],[.045,.1],[.015,.15],[.008,.3],[.001,.34]],8,t.or,{m:1})},dome(i,e,t){Xt.coupole(i,{...e,r:e.r||.45},t)},pavillon(i,e,t){i.boite(e.x-.48,e.y,e.z-.48,e.x+.48,e.y+.07,e.z+.48,t.pierre);for(let s of[-1,1])for(let r of[-1,1])i.tourne(e.x+s*.34,e.y+.07,e.z+r*.34,[[.075,0],[.075,.04],[.048,.07],[.045,.78],[.07,.84],[.075,.88]],10,t.pierre);for(let s=0;s<4;s++)i.a(e.x,e.y,e.z,s,()=>i.arche(0,.72,.34,.72,.36,.08,.5,t.pierre,{seg:10,bas:.74}));i.boite(e.x-.47,e.y+1.07,e.z-.47,e.x+.47,e.y+1.15,e.z+.47,t.pierre),Xt.coupole(i,{x:e.x,y:e.y+1.15,z:e.z,r:.36},t),i.tourne(e.x,e.y+.07,e.z,[[.1,0],[.06,.05],[.05,.2],[.12,.28]],10,t.pierre),i.boule(e.x,e.y+.42,e.z,.1,t.or,1,12)},cypres(i,e,t,n){let s=e.l||1.4;i.tourne(e.x,e.y,e.z,[[.04,0],[.035,.2]],6,t.bois,{});let r=[];for(let o=0;o<=9;o++){let l=o/9;r.push([.19*Math.sin(Math.PI*Math.pow(l,.62))*(1-l*.25)+.004,.12+l*(s-.12)])}i.tourne(e.x,e.y,e.z,r,9,t.feuille[0],{m:2,dent:.1,col2:ct(t.feuille[0],t.feuille[1],.4)})},arbre(i,e,t,n){let s=e.l||1.5,r=e.f?qt(t.fleur[(e.f-1)%t.fleur.length]):t.feuille[1],o=e.f?ct(r,16777215,.35):t.feuille[2];i.tourne(e.x,e.y,e.z,[[.09,0],[.055,.12],[.045,s*.5],[.06,s*.62]],7,t.bois);for(let l=0;l<6;l++){let a=l/6*6.28+n(),c=l?.2:0;i.masse(e.x+Math.cos(a)*c,e.y+s*.68+n()*s*.2,e.z+Math.sin(a)*c,.22+n()*.09,ct(r,t.feuille[0],e.f?.1:.35),2,n,.85,o)}},palmier(i,e,t,n){let s=e.l||1.6,r=e.x,o=e.z,l=n()*6.28;for(let a=0;a<6;a++){let c=e.x+Math.cos(l)*.012*a*a*.5,u=e.z+Math.sin(l)*.012*a*a*.5;i.tourne(c,e.y+s*a/6,u,[[.065-a*.004,0],[.05-a*.004,s/6]],7,t.bois),r=c,o=u}for(let a=0;a<9;a++){let c=a/9*6.28+n()*.3,u=.46+n()*.12,h=[r,e.y+s,o];for(let d=1;d<=4;d++){let f=d/4,m=[r+Math.cos(c)*u*f,e.y+s+.2*Math.sin(f*2.2)-.26*f*f,o+Math.sin(c)*u*f],x=.075*Math.sin(Math.PI*(f*.8+.1)),p=.075*Math.sin(Math.PI*((f-.25)*.8+.1)),g=-Math.sin(c),y=Math.cos(c),E=ct(t.feuille[0],t.feuille[1],f);for(let S of[-1,1]){let A=h,w=m,v=[m[0]+g*x*S,m[1]-.04,m[2]+y*x*S],_=[h[0]+g*p*S,h[1]-.04,h[2]+y*p*S];S<0?i.quad(A,w,v,_,E,2):i.quad(A,_,v,w,E,2),S<0?i.quad(A,_,v,w,E,2):i.quad(A,w,v,_,E,2)}h=m}}i.boule(r,e.y+s-.03,o,.06,t.fleur[0],0,8)},statue(i,e,t){let n=e.l||1.6,s=n/1.6;i.a(e.x,e.y,e.z,0,()=>{i.boite(-.24,0,-.24,.24,.16,.24,t.pierre),i.boite(-.18,.16,-.18,.18,.42,.18,t.cote),i.tourne(0,.42,0,[[.17,0],[.13,.18],[.1,.42],[.13,.6],[.11,.68],[.045,.74]],14,t.pierre),i.boule(0,1.26,0,.1,t.pierre,0,12,1.15),i.tourne(0,1.2,0,[[.17,0],[.19,.03],[.17,.06]],18,t.or,{m:1}),i.boule(0,.98,.13,.055,t.or,1,10)},s)},obelisque(i,e,t){let n=e.l||2;i.boite(e.x-.2,e.y,e.z-.2,e.x+.2,e.y+.14,e.z+.2,t.pierre);let s=.13,r=.085,o=ct(t.pierre,t.cote,.2),l=(a,c,u,h,d,f)=>{for(let m=0;m<4;m++)i.a(e.x,e.y,e.z,m,()=>i.quad([-c,a,c],[c,a,c],[h,u,h],[-h,u,h],d,f))};l(.14,s,n-.16,r,o,0),l(n-.16,r,n,.001,t.or,1);for(let a=0;a<4;a++)for(let c=0;c<4;c++)i.a(e.x,e.y,e.z,c,()=>{let u=.4+a*(n-.9)/3,h=s+(r-s)*(u/n)+.006;i.quad([-.04,u,h],[.04,u,h],[.04,u+.07,h-.002],[-.04,u+.07,h-.002],t.accent,0)})},pyramide(i,e,t){let n=e.r||1,s=5;for(let r=0;r<s;r++){let o=n*(1-r/s);i.boite(e.x-o,e.y+r*n/s,e.z-o,e.x+o,e.y+(r+1)*n/s,e.z+o,r%2?t.cote:t.pierre)}i.tourne(e.x,e.y+n,e.z,[[.14,0],[.001,.2]],4,t.or,{m:1,lisse:!1})},vasque(i,e,t){i.tourne(e.x,e.y,e.z,[[.2,0],[.13,.05],[.07,.1],[.07,.16],[.3,.26],[.33,.31],[.29,.31],[.26,.28]],18,t.pierre),i.tourne(e.x,e.y,e.z,[[.28,.29],[.001,.291]],18,t.eau,{m:3}),i.tourne(e.x,e.y+.28,e.z,[[.05,0],[.03,.12],[.12,.2],[.1,.2]],12,t.pierre),i.boule(e.x,e.y+.52,e.z,.05,t.or,1,8)},fleurs(i,e,t,n){for(let s=0;s<(e.l||9);s++){let r=e.x+(n()-.5)*.8,o=e.z+(n()-.5)*.8,l=.035+n()*.04;i.masse(r,e.y+.04,o,l*1.5,t.feuille[s%3],2,n,.7),n()<.7&&i.boule(r,e.y+.09+l,o,l*.75,t.fleur[s%t.fleur.length],2,6)}},buisson(i,e,t,n){i.masse(e.x,e.y+.14,e.z,.24,t.feuille[0],2,n,.8,t.feuille[1]),i.masse(e.x+.16,e.y+.1,e.z+.14,.16,t.feuille[1],2,n,.8,t.feuille[2]);for(let s=0;s<7;s++){let r=n()*6.28;i.boule(e.x+Math.cos(r)*.2,e.y+.16+n()*.14,e.z+Math.sin(r)*.2,.035,t.fleur[s%t.fleur.length],2,5)}},vigne(i,e,t,n){i.a(e.x,e.y,e.z,ri[e.c||"e"],()=>{for(let s=0;s<6;s++){let r=-.42+s*.17,o=.3+n()*(e.l||1)*.8;for(let l=0;l<o*11;l++){let a=-l/11,c=.05+n()*.035;i.masse(.5+.02+n()*.03,a,r+Math.sin(l*.8+s)*.035,c,ct(t.feuille[0],t.feuille[1],n()),2,n,1,t.feuille[2]),n()<.1&&i.boule(.56,a,r,.032,t.fleur[s%t.fleur.length],2,5)}}})},roc(i,e,t,n){let s=e.r||1,r=e.l||2,o=13,l=6,a=[];for(let c=0;c<=l;c++){let u=c/l,h=s*(Math.pow(1-u,.7)+.02);a.push([...Array(o)].map((d,f)=>{let m=f/o*6.283,x=h*(.82+n()*.3);return[e.x+Math.cos(m)*x,e.y-.06-u*r-n()*.15*(c?1:0),e.z+Math.sin(m)*x]}))}for(let c=0;c<l;c++)for(let u=0;u<o;u++){let h=a[c][u],d=a[c][(u+1)%o],f=a[c+1][(u+1)%o],m=a[c+1][u],x=ct(t.roc[0],t.roc[1],c/l+n()*.15);i.tri(h,d,f,x),i.tri(h,f,m,x)}for(let c=0;c<o;c++)i.tri([e.x,e.y,e.z],a[0][(c+1)%o],a[0][c],t.herbe,2,[0,1,0],[0,1,0],[0,1,0]);for(let c=0;c<o;c++)if(n()<.75){let u=a[0][c];i.masse(u[0]*.93+e.x*.07,u[1]+.02,u[2]*.93+e.z*.07,.12+n()*.08,t.herbe,2,n,.6,t.feuille[1])}},lanterne(i,e,t){i.tourne(e.x,e.y,e.z,[[.1,0],[.05,.04],[.025,.08],[.022,.62],[.05,.66]],8,t.or,{m:1}),i.boule(e.x,e.y+.74,e.z,.085,t.lum,4,10),i.tourne(e.x,e.y+.8,e.z,[[.11,0],[.06,.05],[.005,.12]],8,t.or,{m:1})},jarre(i,e,t){i.tourne(e.x,e.y,e.z,[[.08,0],[.17,.14],[.19,.26],[.11,.4],[.08,.46],[.12,.5]],14,t.accent),i.tourne(e.x,e.y+.24,e.z,[[.195,0],[.197,.05]],14,t.or,{m:1})},banniere(i,e,t){i.a(e.x,e.y,e.z,ri[e.c||"e"],()=>{let s=e.l||1.1,r=.22;for(let o=0;o<6;o++){let l=-.08-s*o/6,a=-.08-s*(o+1)/6,c=h=>.53+.012*Math.sin(h*1.3),u=o===5;i.quad([c(o),l,r],[c(o+1),a,r],[c(o+1),a,-r],[c(o),l,-r],o===1||o===2?ct(t.tissu,t.or,0):t.tissu,6),u&&i.tri([c(6),a,r],[c(6),a-.16,0],[c(6),a,-r],t.tissu,6)}i.boite(.49,-.1,-r-.05,.55,-.05,r+.05,t.or,{m:1,b:.01}),i.tourne(.545,-.08-s*.45,0,[[.001,0],[.001,0]],3,t.or),i.a(.545,-.08-s*.42,0,0,()=>{i.tri([0,.11,0],[0,0,.09],[0,0,-.09],t.or,1,[1,0,0],[1,0,0],[1,0,0]),i.tri([0,-.11,0],[0,0,-.09],[0,0,.09],t.or,1,[1,0,0],[1,0,0],[1,0,0])})})},anneau(i,e,t){let n=e.r||1,s=e.e||.05,r=48,o=8,l=(a,c)=>{let u=a/r*6.2832,h=c/o*6.2832,d=n+Math.cos(h)*s;return[[e.x+Math.cos(u)*d,e.y+Math.sin(u)*d,e.z+Math.sin(h)*s],[Math.cos(u)*Math.cos(h),Math.sin(u)*Math.cos(h),Math.sin(h)]]};for(let a=0;a<r;a++)for(let c=0;c<o;c++){let[u,h]=l(a,c),[d,f]=l(a+1,c),[m,x]=l(a+1,c+1),[p,g]=l(a,c+1);i.tri(u,d,m,t.or,1,h,f,x),i.tri(u,m,p,t.or,1,h,x,g)}},poignee(){}};function Yg(i,e,t,n,s,r,o){let{x:l,y:a,z:c}=e,u=s?t.mob:t.dalle,h=d=>n[d]?.05:0;i.boite(l-.5,a-.1,c-.5,l+.5,a,c+.5,s?t.mobCote:t.pierre,{b:.012,haut:u,sub:4}),i.boite(l-.5+h("w"),a-ci,c-.5+h("n"),l+.5-h("e"),a-.1,c+.5-h("s"),s?t.mobCote:t.cote,{b:.008}),i.boite(l-.5+h("w")*3.5,a-ci-.1,c-.5+h("n")*3.5,l+.5-h("e")*3.5,a-ci,c+.5-h("s")*3.5,ct(s?t.mobCote:t.cote,t.creux,.25),{b:.008});for(let d of li)i.a(l,a,c,ri[d],()=>{if(!n[d])return;let f=!n[li[(ri[d]+3)%4]],m=!n[li[(ri[d]+1)%4]],x=f?-.5:-.43,p=m?.5:.43;i.boite(.43,0,x,.5,.06,p,t.pierre,{b:.012,bas:!1});let g=f?-.5:-.37,y=m?.5:.37;i.quad([.345,.004,y],[.37,.004,y],[.37,.004,g],[.345,.004,g],s?t.or:t.filet,s?1:0);for(let E of[-.23,.23])i.a(.4525,-.45,E,3,()=>i.vantail(0,0,0,.25,.28,ct(s?t.mobCote:t.cote,t.creux,.55),5,6));m||(i.boite(.425,0,.425,.505,.15,.505,t.pierre,{b:.014,bas:!1}),i.boule(.465,.185,.465,.042,t.or,1,8))});!s&&r>.8&&!e.sortie&&!e.plaque&&i.quad([l-.19,a+.004,c],[l,a+.004,c+.19],[l+.19,a+.004,c],[l,a+.004,c-.19],t.mosaique,7)}function Zg(i,e,t,n){i.a(e.x,e.y,e.z,ri[e.esc],()=>{let r=n?t.mobCote:t.cote;for(let o=0;o<5;o++){let l=-.5+o/5,a=l+1/5,c=(o+1)/5;i.boite(l,c-.5-1/5,-.45,a,c-.05,.45,r,{b:.004}),i.boite(l-.015,c-.07,-.44,a,c,.44,t.pierre,{b:.012,haut:n?t.mob:t.dalle});for(let u of[-1,1])i.boite(l,c-.56-1/5,u*.47-.03,a,c+.045,u*.47+.03,t.pierre,{b:.006})}})}function Ad(i,e,t=1){let n=Hi(t*77+5),s={corps:[],seuils:[],porte:null,plaques:[],rouages:[]},r=o=>o.b;i.corps.forEach((o,l)=>{let a=new Rt,c=!!o.g,u=(x,p)=>Math.round(x[0]*2)+","+Math.round(x[1]*2)+","+Math.round(x[2]*2)+p,h=new Set,d=(x,p)=>[x.x+Mn[p][0]/2,x.y+(x.esc===p?1:0),x.z+Mn[p][2]/2],f=x=>x.esc?[x.esc,Ri[x.esc]]:[...li];for(let x of o.n){let p=i.noeuds[x];for(let g of f(p))h.add(u(d(p,g),g))}for(let x of o.n){let p=i.noeuds[x];if(p.esc){Zg(a,p,e,c);continue}let g={};for(let y of li)g[y]=!p.or[y]&&!h.has(u(d(p,y),Ri[y]));Yg(a,p,e,g,c,n(),n)}for(let x of o.ap){if(!Xt[x.t])throw Error("décor inconnu "+x.t);Xt[x.t](a,x,e,n)}if(o.r){let x=Math.min(...o.n.map(p=>i.noeuds[p]).filter(p=>p.x===o.r[0]&&p.z===o.r[1]).map(p=>p.y),99);if(x<99){let p=new Rt,g=12;p.tourne(0,-.2,0,[[.3,0],[.36,.02],[.36,.18],[.3,.2],[.001,.2]],24,e.or,{m:1});for(let y=0;y<g;y++)p.a(0,-.1,0,y*4/g,()=>p.boite(.33,-.07,-.05,.44,.07,.05,e.or,{m:1,b:.015}));p.tourne(0,-.62,0,[[.01,-.2],[.07,-.08],[.05,0],[.1,.1],[.1,.42]],12,e.or,{m:1}),s.rouages.push({k:l,t:"r",x:o.r[0],y:x-ci-.1,z:o.r[1],g:p.fini([])})}}if(o.d){let x=i.groupes[o.g].n-1,p=i.noeuds[o.n[0]],g=new Rt,y=p.y-ci-.16;if(o.d[1]){let E=Math.min(0,o.d[1]*x),S=Math.max(0,o.d[1]*x);g.tourne(p.x,y+E-.5,p.z,[[.001,-.12],[.06,0],[.045,.08],[.045,S-E+.52]],10,e.or,{m:1})}else{let E=Math.hypot(o.d[0],o.d[2])*x,S=o.d.map(A=>Math.sign(A));g.a(p.x,y,p.z,S[0]>0?0:S[2]>0?1:S[0]<0?2:3,()=>{for(let A of[-.14,.14])g.boite(-.42,-.035,A-.025,E+.42,.035,A+.025,e.or,{m:1,b:.01});for(let A of[-.42,E+.42])g.boite(A-.04,-.09,-.22,A+.04,.09,.22,e.or,{m:1,b:.015})})}s.rouages.push({k:l,t:"d",T:o.T,g:g.fini([])})}let m=a.p.length?a.fini(r(o)):null;s.corps.push({geo:m,tri:a.p.length/9})});for(let o of i.seuils){let l=i.noeuds[o.i],a=new Rt,c=l.esc===o.co?1:0;a.a(0,0,0,ri[o.co],()=>{a.boite(.36,0,-.42,.5,.016,.42,e.or,{m:1,b:.006,bas:!1});for(let u of[-1,1])a.boite(.415,0,u*.455-.045,.505,.11,u*.455+.045,e.pierre,{b:.012,bas:!1}),a.boule(.46,.14,u*.455,.04,e.or,1,8)}),s.seuils.push({c:l.c,x:l.x,y:l.y+c,z:l.z,geo:a.fini([])})}{let o=i.noeuds[i.sortie],l=new Rt,a=new Rt;if(o){l.a(0,0,0,ri[o.sortie],()=>{l.a(-.4,0,0,3,()=>{l.arche(0,0,0,.9,1.42,.16,.54,e.pierre,{seg:16,bas:.82}),l.boite(-.5,0,-.13,-.26,.1,.13,e.pierre),l.boite(.26,0,-.13,.5,.1,.13,e.pierre),l.boite(-.52,1.38,-.14,.52,1.47,.14,e.pierre),l.arche(0,.1,0,.66,1.12,.2,.54,e.or,{m:1,seg:16,bas:.82}),l.tourne(0,1.47,0,[[.13,0],[.1,.05],[.03,.08]],12,e.pierre),l.boule(0,1.66,0,.105,e.or,1,14,1),a.vantail(0,0,0,.54,1.09,16777215,4,16)})}),l.a(0,0,0,ri[o.sortie],()=>{}),a.p=a.p;let c=new Rt;c.a(0,0,0,ri[o.sortie],()=>c.a(-.4,0,0,3,()=>{c.vantail(0,0,0,.54,1.09,16777215,4,16),c.a(0,0,0,2,()=>c.vantail(0,0,0,.54,1.09,16777215,4,16))})),s.porte={c:o.c,x:o.x,y:o.y,z:o.z,geo:l.fini([[-.5,-.5,-.5,.5,0,.5]]),voile:c.fini([])}}}for(let[o,l]of Object.entries(i.plaques)){let a=i.noeuds[o],c=new Rt;c.tourne(0,0,0,[[.36,0],[.36,.025],[.33,.04]],28,e.or,{m:1}),c.tourne(0,0,0,[[.33,.04],[.3,.055],[.001,.055]],28,e.mobCote),c.a(0,.062,0,0,()=>{for(let u=0;u<6;u++)c.a(0,0,0,u*4/6,()=>c.quad([.07,0,0],[.16,0,.05],[.25,0,0],[.16,0,-.05],e.or,1))}),s.plaques.push({i:+o,id:l[0],s:l[1],c:a.c,x:a.x,y:a.y,z:a.z,geo:c.fini([])})}return s}var Jc=[[3096435,15316556,14832957,0],[11680314,15980960,3096435,9],[3112813,15777888,15765626,18],[16051420,14263361,6260397,30],[3811922,10477788,11897568,45],[14260782,16773839,8007484,60],[1842214,16767370,16767370,80]],Vn=22,_i=9,Ys=9,ol=class{constructor(){this.g=new Jt,this.corps=new Jt,this.g.add(this.corps),this.mat=si({double:!0}),this.dir=0,this.cap=0,this.t=0,this.marche=0,this.phase=0,this.pose="attente",this.tp=0,this.v=new O,this.pp=new O,this.fil=[...Array(Ys)].map(()=>new O),this.mesh=[],this.fant=new Ct({vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;void main(){gl_FragColor=vec4(c,.34);}",uniforms:{c:{value:new O(1,.95,.8)}},blending:fa,blendSrc:Tr,blendDst:Cr,depthFunc:Ns,depthWrite:!1,side:Wt}),this.sol=new wt(new Mr(.27,24).rotateX(-Math.PI/2),new Ct({vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float a;void main(){float r=length(u);gl_FragColor=vec4(.12,.08,.2,a*(1.-smoothstep(.25,1.,r)));}",uniforms:{a:{value:.42}},transparent:!0,depthWrite:!1})),this.sol.position.y=.012,this.sol.renderOrder=3,this.g.add(this.sol),this.cape(0)}cape(e){let[t,n,s]=Jc[e].map(qt);this.coul=t;for(let _ of this.mesh)_.parent.remove(_),_.geometry.dispose();this.mesh=[];let r=(_,R=this.corps)=>{let C=new wt(_,this.mat);C.renderOrder=5,R.add(C);let L=new wt(_,this.fant);return L.renderOrder=4,C.add(L),this.mesh.push(C),C},o=new Rt,l=ct(t,[0,0,0],.15);o.tourne(0,0,0,[[.1,-.08],[.145,-.03],[.158,.05],[.15,.12],[.118,.19],[.075,.245],[.035,.29],[.004,.33]],18,t,{m:6}),o.tourne(0,0,0,[[.13,-.085],[.152,-.06],[.13,-.035]],18,n,{m:1});let a=o.p;for(let _=0;_<a.length;_+=3){let R=a[_+1];R>.1&&(a[_]-=(R-.1)*(R-.1)*2.6)}let c=new Rt;c.a(.128,.035,0,3,()=>{c.a(0,0,0,0,()=>{((C,L,z,I)=>{for(let B=0;B<20;B++){let W=B/20*6.2832,Y=(B+1)/20*6.2832;c.tri([0,0,L],[Math.cos(W)*C,Math.sin(W)*C*1.05,L-.02],[Math.cos(Y)*C,Math.sin(Y)*C*1.05,L-.02],z,I,[0,0,1],[0,0,1],[0,0,1])}})(.108,.034,[.09,.07,.13],5)})}),this.tete=new Jt,this.corps.add(this.tete),r(o.fini([]),this.tete),r(c.fini([]),this.tete);let u=new Rt;u.a(0,0,0,3,()=>{for(let R=0;R<20;R++){let C=R/20*6.2832,L=(R+1)/20*6.2832;u.tri([0,0,.012],[Math.cos(C)*.05,Math.sin(C)*.05,0],[Math.cos(L)*.05,Math.sin(L)*.05,0],[1,.84,.45],4,[0,0,1],[0,0,1],[0,0,1])}}),this.oeil=r(u.fini([]),this.tete),this.oeil.position.set(.168,.035,0);let h=()=>{let _=new Rt;return _.tourne(0,-.17,0,[[.03,.02],[.028,.17]],8,[.16,.13,.2],{m:6}),_.masse(.018,-.15,0,.04,[.16,.13,.2],6,()=>.5,.6),r(_.fini([]))};this.j1=h(),this.j2=h(),this.j1.position.set(0,.18,.055),this.j2.position.set(0,.18,-.055);let d=Vn*_i,f=new Bt,m=new Float32Array(d*3),x=new Float32Array(d*3),p=new Float32Array(d),g=new Float32Array(d).fill(6),y=[];for(let _=0;_<_i;_++)for(let R=0;R<Vn;R++){let C=_*Vn+R,L=_>=_i-1?n:_===_i-2?ct(t,n,.15):ct(ct(t,[1,1,1],.08),l,_/_i);if(x.set(L,C*3),p[C]=1-.35*_/_i,_<_i-1){let z=C,I=_*Vn+(R+1)%Vn;y.push(z,I,I+Vn,z,I+Vn,z+Vn)}}f.setIndex(y),f.setAttribute("position",new lt(m,3)),f.setAttribute("normal",new lt(new Float32Array(d*3),3)),f.setAttribute("teinte",new lt(x,3)),f.setAttribute("ao",new lt(p,1)),f.setAttribute("mat",new lt(g,1)),this.tissu=r(f),this.tissu.frustumCulled=!1,this.tissu.children[0].frustumCulled=!1;let E=new Bt,S=Ys*2,A=new Float32Array(S*3),w=[];for(let _=0;_<S;_++)A.set(ct(s,[1,1,1],_/S*.15),_*3);for(let _=0;_<Ys-1;_++)w.push(_*2,_*2+1,_*2+3,_*2,_*2+3,_*2+2);E.setIndex(w),E.setAttribute("position",new lt(new Float32Array(S*3),3)),E.setAttribute("normal",new lt(new Float32Array(S*3),3)),E.setAttribute("teinte",new lt(A,3)),E.setAttribute("ao",new lt(new Float32Array(S).fill(1),1)),E.setAttribute("mat",new lt(new Float32Array(S).fill(6),1)),this.ruban=r(E,this.g),this.ruban.frustumCulled=!1,this.ruban.children[0].frustumCulled=!1;let v=new Rt;v.tourne(0,.46,0,[[.1,0],[.125,.025],[.12,.06],[.09,.08]],16,s,{m:6}),r(v.fini([]))}anime(e,t,n=0,s=1){this.t+=e,this.tp+=e;let r=this.t;this.marche+=((t>.1?1:0)-this.marche)*Math.min(1,e*10);let o=this.marche;this.phase+=e*(t>.1?11*Math.max(.8,t/3):0);let l=this.cap-this.dir;for(;l>Math.PI;)l-=6.28318;for(;l<-Math.PI;)l+=6.28318;this.dir+=l*Math.min(1,e*11),this.corps.rotation.y=-this.dir;let a=Math.sin(this.phase),c=this.pose,u=this.tp,h=Math.abs(Math.cos(this.phase))*.032*o+Math.sin(r*1.8)*.006*(1-o),d=.1*o+n*.1*o,f=0,m=Math.sin(r*.5)*.16*(1-o),x=0,p=0,g=0;if(c==="contemple"){let N=Math.min(1,u/.9);h-=.1*N,f=.28*N,m*=.4}if(c==="decouvre"){let N=Math.sin(Math.min(1,u/.9)*Math.PI);h+=.07*N,f=.38*N,x=.5*N,u>.9&&(this.pose="attente")}if(c==="agit"){let N=Math.sin(Math.min(1,u/.6)*Math.PI);d+=.32*N,u>.6&&(this.pose="attente")}if(c==="non"){let N=Math.min(1,u/.7);m=Math.sin(N*15)*.4*(1-N),u>.7&&(this.pose="attente")}if(c==="victoire"){let N=Math.min(1,u/1.3),k=N*N*(3-2*N);g=k*.16,x=.55*k,f=.32*k,this.corps.rotation.y=-this.dir-k*6.2832}this.corps.position.y=h+g,this.corps.rotation.z=-d,this.tete.position.set(.012+d*.02,.57,0),this.tete.rotation.set(0,m,f+d*.5),this.j1.rotation.z=a*.75*o,this.j2.rotation.z=-a*.75*o,this.j1.position.y=.18+Math.max(0,-Math.cos(this.phase))*.05*o,this.j2.position.y=.18+Math.max(0,Math.cos(this.phase))*.05*o;let y=r%4.3<.13?.12:1;this.oeil.scale.set(1,y,1);let E=this.tissu.geometry.attributes.position,S=this.tissu.geometry.attributes.normal;for(let N=0;N<_i;N++){let k=N/(_i-1);for(let F=0;F<Vn;F++){let Z=F/Vn*6.28318,ie=Math.cos(Z),oe=Math.sin(Z),Pe=Math.sin(Z*7)*.012*k+Math.sin(Z*3+r*2.1)*.012*k*s,X=.072+.135*Math.pow(k,.8)+Pe+x*k*k*.12,se=ie<0?-ie:0,pe=ie*X-se*k*k*(.05+.1*o),ye=oe*X+Math.sin(r*1.6+k*2.4)*.012*k*s,ae=.53-.42*k+se*k*k*(.03*o+.02*Math.sin(r*3+Z))+Math.sin(Z*7+1)*.006*k,we=a*.02*o*k;pe+=we*oe;let Ze=N*Vn+F;E.setXYZ(Ze,pe,ae,ye),S.setXYZ(Ze,ie,.32,oe)}}E.needsUpdate=S.needsUpdate=!0,this.g.updateMatrixWorld();let A=this.g.position,w=this.fil,v=this.dir,_=-Math.cos(v),R=-Math.sin(v),C=new O(_*.1,.5+h+g,R*.1),L=A.x-this.pp.x,z=A.y-this.pp.y,I=A.z-this.pp.z;this.pp.copy(A);let B=Math.hypot(L,z,I)>.6;w[0].copy(C);for(let N=1;N<Ys;N++){let k=w[N];if(!B){let ye=Math.min(1,N/3);k.x-=L*ye*.9,k.y-=z*ye*.9,k.z-=I*ye*.9}k.x+=(_*.5+Math.sin(r*2.3+N*.7)*.35*s)*e,k.z+=(R*.5+Math.cos(r*1.9+N*.8)*.35*s)*e,k.y-=(.62-.5*o)*e;let F=w[N-1],Z=k.x-F.x,ie=k.y-F.y,oe=k.z-F.z,Pe=Math.hypot(Z,ie,oe)||1,X=.062;k.set(F.x+Z/Pe*X,F.y+ie/Pe*X,F.z+oe/Pe*X),k.y<.06&&(k.y=.06);let se=Math.hypot(k.x,k.z),pe=.14+(.5-k.y)*.2;if(se<pe&&k.y<.5){let ye=pe/(se||1);k.x*=ye,k.z*=ye}}let W=this.ruban.geometry.attributes.position,Y=this.ruban.geometry.attributes.normal;for(let N=0;N<Ys;N++){let k=w[N],F=.034*(1-N/Ys*.35);W.setXYZ(N*2,k.x+R*F,k.y+F*.5,k.z-_*F),W.setXYZ(N*2+1,k.x-R*F,k.y-F*.5,k.z+_*F),Y.setXYZ(N*2,0,1,0),Y.setXYZ(N*2+1,_,.3,R)}W.needsUpdate=Y.needsUpdate=!0}prend(e){this.pose!==e&&(this.pose=e,this.tp=0)}};Qe.enabled=!1;var Zs=Math.PI,Gn=i=>new Ge(i[0],i[1],i[2]),bi=i=>Zs/4+i*Zs/4;function jg(i){let e=Math.cos(4*i)*.5+.5,t=Math.SQRT2+(1-Math.SQRT2)*e;return new O(Math.cos(i)*t,1,Math.sin(i)*t)}var $g="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",Jg=`precision highp float;varying vec2 u;uniform vec3 c0,c1,c2,sol;uniform float t,az,asp,nu,sx,nuit,rs,sy;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){float y=u.y;vec3 c=mix(c2,c1,smoothstep(.0,.52,y));c=mix(c,c0,smoothstep(.42,1.08,y));
 vec2 p=vec2((u.x-.5)*asp,y-.5);vec2 s=vec2(sx*asp+sin(az-.785)*.10,sy);float d=length(p-s);
 c+=sol*exp(-d*3.2)*.20;float r=rs;float k=smoothstep(r+.004,r-.004,d);c=mix(c,mix(sol,vec3(1),.35),k*.72);
 float an=abs(d-r*1.75);c=mix(c,sol,smoothstep(.0028,.0008,an)*.5);an=abs(d-r*2.35);c=mix(c,sol,smoothstep(.002,.0004,an)*.28);
 float q=f(vec2(p.x*1.6+az*.35+t*.006,y*5.));float b=smoothstep(.5,.78,q)*nu*(1.-smoothstep(.55,1.,y));c=mix(c,mix(c2,vec3(1),.55),b*.5);
 q=f(vec2(p.x*2.6+az*.6-t*.009+9.,y*8.));b=smoothstep(.5,.75,q)*nu*(1.-smoothstep(.2,.55,y));c=mix(c,mix(c2,vec3(1),.4),b*.45);
 c+=(h(u*917.+fract(t))-.5)*.012;gl_FragColor=vec4(c,1.);}`,al=class{constructor(e){this.r=new il({canvas:e,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"}),this.r.outputColorSpace=rs,this.r.autoClear=!1,this.s=new Ui,this.sf=new Ui,this.sc=new Ui,this.sl=new Ui,this.cam=new Kn(-1,1,1,-1,-80,120),this.camF=new Kn(-1,1,1,-1,-200,300),this.camO=new Kn(-1,1,1,-1,1,60),this.camE=new Kn(-1,1,1,-1,-10,10),this.az=bi(0),this.zoom=1,this.centre=new O,this.taille=[9,11],this.marge=[110,120],this.decalY=0,this.qualite=2,this.t=0,this.corps=[],this.dynO=!0,this.intro=1,this.fond=new wt(new gi(2,2),new Ct({vertexShader:$g,fragmentShader:Jg,uniforms:{c0:{value:new Ge},c1:{value:new Ge},c2:{value:new Ge},sol:{value:new Ge},t:zt.temps,az:{value:0},asp:{value:1},nu:{value:1},sx:{value:0},nuit:{value:0},rs:{value:.115},sy:{value:.2}},depthTest:!1,depthWrite:!1})),this.fond.frustumCulled=!1,this.sc.add(this.fond),this.nuages=this.brumes(),this.poudre=this.poussieres(),this.matO=new Bs({colorWrite:!1,side:Wt}),this.perso=new ol,this.s.add(this.perso.g),this.racine=new Jt,this.s.add(this.racine),this.loin=new Jt,this.sf.add(this.loin),this.etoile=new Jt,this.s.add(this.etoile),this.ondes=[],this.reglages(2)}reglages(e){this.qualite=e;let t=[512,1024,2048,3072][e];this.rt&&(this.rt.depthTexture.dispose(),this.rt.dispose());let n=new Bn(t,t,vn);n.format=An,n.compareFunction=Or,n.minFilter=n.magFilter=Ht,this.rt=new tn(t,t,{depthTexture:n,depthBuffer:!0,minFilter:mt,magFilter:mt}),zt.ombre.value=n,zt.pas.value=1/t,this.dynO=!0,this.dim()}dim(e,t,n){this.w=e||this.w||innerWidth,this.h=t||this.h||innerHeight;let s=[1,1.5,2,3][this.qualite];this.r.setPixelRatio(n||Math.min(window.devicePixelRatio||1,s)*(this.adapt||1)),this.r.setSize(this.w,this.h,!1)}brumes(){let t=new Ar,n=new gi(1,1);t.index=n.index,t.attributes.position=n.attributes.position,t.attributes.uv=n.attributes.uv;let s=new Float32Array(64),r=Hi(9);for(let l=0;l<16;l++){let a=l/16*6.283+r(),c=1+r()*7;s.set([Math.cos(a)*c,-r()*2.6,Math.sin(a)*c,5+r()*7],l*4)}t.setAttribute("q",new vr(s,4)),t.instanceCount=16;let o=new wt(t,new Ct({uniforms:{t:zt.temps,c:{value:new Ge},y:{value:-3},k:{value:1},o:{value:new O}},vertexShader:"attribute vec4 q;uniform float t,y;uniform vec3 o;varying vec2 u;varying float s;void main(){u=uv*2.-1.;s=q.w;vec3 p=vec3(q.x+o.x+sin(t*.05+q.w)*1.2,q.y+y,q.z+o.z);vec4 v=viewMatrix*vec4(p,1.);v.xy+=position.xy*vec2(q.w,q.w*.38);gl_Position=projectionMatrix*v;}",fragmentShader:"precision highp float;varying vec2 u;varying float s;uniform vec3 c;uniform float k,t;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float r=length(u);float q=n(u*2.3+s+t*.04)*.6+n(u*5.+s*2.-t*.05)*.4;float a=(1.-smoothstep(.15,1.,r))*smoothstep(.15,.75,q+.25*(1.-r));gl_FragColor=vec4(mix(c,vec3(1),.25+.2*u.y),a*.62*k);}",transparent:!0,depthWrite:!1}));return o.frustumCulled=!1,o.renderOrder=8,this.s.add(o),o}poussieres(){let t=new Bt,n=new Float32Array(270),s=Hi(4);for(let o=0;o<270;o++)n[o]=s();t.setAttribute("position",new lt(n,3));let r=new xr(t,new Ct({uniforms:{t:zt.temps,c:{value:new Ge},o:{value:new O},px:{value:1}},vertexShader:"uniform float t,px;uniform vec3 o;varying float a;void main(){vec3 p=position;p.y=fract(p.y+t*(.006+.01*p.x));p.x=fract(p.x+t*.004+.02*sin(t*.3+p.z*20.));vec3 w=o+(p-.5)*vec3(16.,16.,16.);a=smoothstep(0.,.15,p.y)*smoothstep(1.,.8,p.y)*(.5+.5*sin(t*1.7+position.x*60.));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);gl_PointSize=px*(1.5+3.5*position.z);}",fragmentShader:"varying float a;uniform vec3 c;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(c,a*(1.-smoothstep(.1,1.,r))*.85);}",transparent:!0,depthWrite:!1}));return r.frustumCulled=!1,r.renderOrder=9,this.s.add(r),r}charge(e,t,n=1){this.vide(),this.N=e,this.T=t;let s=this.V=Ad(e,t,n);this.corps=e.corps.map((f,m)=>{let x=new Jt;this.racine.add(x);let p=si();if(s.corps[m].geo){let g=new wt(s.corps[m].geo,p);x.add(g)}return{c:f,g:x,m:p,s:f.g?e.groupes[f.g].s0:0,y:0}});let r=(f,m,x,p,g,y)=>{let E=new wt(m,y||this.corps[f].m);return E.position.set(x,p,g),this.corps[f].g.add(E),E};this.seuils=s.seuils.map(f=>{let m=si();return{o:r(f.c,f.geo,f.x,f.y,f.z,m),m,l:0,v:0}});{let f=s.porte;r(f.c,f.geo,f.x,f.y,f.z);let m=new Ct({uniforms:{t:zt.temps,c:{value:Gn(t.lum)},k:{value:.35}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float t,k;uniform vec3 c;void main(){float y=p.y;float o=sin(y*9.-t*1.6)*.5+.5;gl_FragColor=vec4(mix(c,vec3(1),.35+.3*o*(1.-y)),clamp(k+.25*o*k+(1.-y)*.35,0.,1.));}",transparent:!0,side:Wt,depthWrite:!1});this.voilePorte=r(f.c,f.voile,f.x,f.y,f.z,m),this.voilePorte.renderOrder=2}this.plaques=s.plaques.map(f=>{let m=si(),x=r(f.c,f.geo,f.x,f.y,f.z,m);return{...f,o:x,m}}),this.rouages=s.rouages.map(f=>{if(f.t==="r")return{...f,o:r(f.k,f.g,f.x,f.y,f.z)};let m=new wt(f.g,si());return m.position.set(...f.T),this.racine.add(m),{...f,o:m}});let o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9],a=Ci(e),c=[];for(let f of e.noeuds){let m=er(e,a,f.i);c.push(m,[m[0],m[1]+1,m[2]]),f.sortie&&c.push([m[0],m[1]+1.8,m[2]]);let x=e.corps[f.c];if(x.g)for(let p=0;p<e.groupes[x.g].n;p++)c.push(Qi(x,p,f.x,f.y,f.z))}for(let f of e.corps)if(!f.g)for(let m of f.ap){if(["colonne","vigne","banniere","roc"].includes(m.t))continue;let x={tourelle:(m.l||1)+.9,pavillon:1.8,dome:.8}[m.t]||(typeof m.l=="number"&&m.t!=="tour"&&m.t!=="fleurs"?m.l:.3);for(let p of[-.45,.45])for(let g of[-.45,.45])c.push(Qi(f,0,m.x+p,m.y,m.z+g));c.push(Qi(f,0,m.x,m.y+x,m.z))}for(let f of c)for(let m=0;m<3;m++)o[m]=Math.min(o[m],f[m]),l[m]=Math.max(l[m],f[m]);this.centre.set((o[0]+l[0])/2,(o[1]+l[1])/2,(o[2]+l[2])/2);let u=0,h=0,d=0;for(let f=0;f<16;f++){let[m,x]=this.axes(Zs/4+f*Zs/8);for(let p of c){let g=new O(...p).sub(this.centre),y=g.dot(m),E=g.dot(x);u=Math.max(u,Math.abs(y)),d=Math.max(d,E),h=Math.min(h,E)}}this.taille=[u*2+.7,d-h+1.1],this.decalY=(d+h)/2,this.basY=o[1],this.rayon=Math.max(8,u+3),this.style(t),this.lointain(t,n),this.dynO=!0,this.pose(a.g)}vide(){for(let e of[this.racine,this.loin,this.etoile])e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose&&t.material.dispose()}),e.clear();this.corps=[],this.seuils=[],this.plaques=[],this.rouages=[],this.const=null}style(e){let t=this.fond.material.uniforms;t.c0.value=Gn(e.ciel[0]),t.c1.value=Gn(e.ciel[1]),t.c2.value=Gn(e.ciel[2]),t.sol.value=Gn(e.soleil),t.nu.value=e.nuages,t.sx.value=e.sx,e.amb.forEach((n,s)=>zt.amb.value[s]=Gn(n)),zt.coulSoleil.value=Gn(e.cs),zt.brume.value=Gn(ct(e.ciel[2],e.brume,.5)),zt.joint.value=e.joint,zt.brumeY.value.set(this.basY-1.6,this.basY-6.5,1),zt.soleil.value.set(.46,.78,.3).normalize(),this.nuages.material.uniforms.c.value=Gn(ct(e.ciel[2],e.brume,.4)),this.nuages.material.uniforms.y.value=this.basY-3.4,this.nuages.material.uniforms.k.value=e.nuages,this.nuages.material.uniforms.o.value.copy(this.centre),this.poudre.material.uniforms.c.value=Gn(e.poussiere),this.poudre.material.uniforms.o.value.copy(this.centre)}lointain(e,t){let n=Hi(t*31+7);for(let[s,r,o,l]of[[7,27,.9,1.5],[6,18,.82,1]]){let a=new Rt;for(let h=0;h<s;h++){let d=(h+n()*.5)/s*6.283,f=Math.cos(d)*r,m=Math.sin(d)*r,x=-7+n()*9,p=l*(1.1+n()*.9);a.a(f,x,m,Math.floor(n()*4),()=>{Xt.roc(a,{x:0,y:0,z:0,r:1.5,l:3+n()*2},e,n);let g=1.4+n()*2.2;Xt.tourelle(a,{x:0,y:0,z:0,l:g},e,n),Xt.tourelle(a,{x:.8,y:0,z:.1,l:g*.55},e,n),e.jardin?(Xt.cypres(a,{x:-.7,y:0,z:.4,l:1.6},e,n),Xt.arbre(a,{x:-.5,y:0,z:-.6,l:1.5,f:1},e,n)):e.sable?(Xt.pyramide(a,{x:-1.1,y:0,z:0,r:.8},e),Xt.obelisque(a,{x:.2,y:0,z:1,l:2.2},e)):(Xt.pavillon(a,{x:-.8,y:0,z:0},e),Xt.colonne(a,{x:0,y:.2,z:1,l:.8},e))},p)}if(r>20){let h={x:-r*.55,y:4,z:-r*.7,r:6.5,e:.14};a.a(0,0,0,.35,()=>Xt.anneau(a,h,e)),a.a(0,0,0,2.3,()=>Xt.anneau(a,{...h,r:5,y:1},e))}let c=si({voile:o});c.uniforms.ombreOui={value:0};let u=new wt(a.fini([]),c);u.position.copy(this.centre),this.loin.add(u)}}poseCorps(e,t){let n=this.corps[e],s=n.c,r=n.g;n.s=t;let o=s.T[0],l=s.T[1],a=s.T[2],c=0;if(s.r){c=t*s.sens*Zs/2;let[u,h]=s.r,d=Math.cos(c),f=Math.sin(c);o+=u-(u*d-h*f),a+=h-(u*f+h*d)}s.d&&(o+=s.d[0]*t,l+=s.d[1]*t,a+=s.d[2]*t),r.rotation.y=-c,r.position.set(o,l+n.y,a),this.dynO=!0}pose(e){this.corps.forEach((t,n)=>this.poseCorps(n,t.c.g?e[t.c.g]:0))}poseGroupe(e,t){this.corps.forEach((n,s)=>{n.c.g===e&&this.poseCorps(s,t)})}monde(e,t,n,s,r=new O){let o=this.corps[e].g;return o.updateMatrixWorld(),r.set(t,n,s).applyMatrix4(o.matrixWorld)}axes(e=this.az){let t=jg(e).normalize(),n=new O(t.z,0,-t.x).normalize(),s=new O().crossVectors(t,n);return[n,s,t]}constellation(e,t,{x:n=0,y:s=0,k:r=1,prof:o=4,ep:l=.035,s:a=3,or:c}={}){let[u,h,d]=this.axes(t),f=Hi(a),m=new Rt,x=c||this.T.or,p=[],g=(S,A,w)=>{let v=Y=>this.centre.clone().addScaledVector(u,n+Y[0]*r).addScaledVector(h,s+Y[1]*r).addScaledVector(d,w),_=v(S),R=v(A),C=R.clone().sub(_),L=C.length();C.normalize();let z=new O().crossVectors(C,d).normalize(),I=new O().crossVectors(C,z),B=6,W=l;_.addScaledVector(C,-W*.6),R.addScaledVector(C,W*.6);for(let Y=0;Y<B;Y++){let N=Y/B*6.2832,k=(Y+1)/B*6.2832,F=z.clone().multiplyScalar(Math.cos(N)).addScaledVector(I,Math.sin(N)),Z=z.clone().multiplyScalar(Math.cos(k)).addScaledVector(I,Math.sin(k)),ie=(oe,Pe)=>oe.clone().addScaledVector(Pe,W).toArray();m.tri(ie(_,F),ie(R,Z),ie(_,Z),x,1,F.toArray(),Z.toArray(),Z.toArray()),m.tri(ie(_,F),ie(R,F),ie(R,Z),x,1,F.toArray(),F.toArray(),Z.toArray()),m.tri(_.toArray(),ie(_,Z),ie(_,F),x,1),m.tri(R.toArray(),ie(R,F),ie(R,Z),x,1)}p.push(_,R)};e.forEach(([S,A],w)=>g(S,A,(f()-.5)*2*o));let y=si();y.uniforms.ombreOui={value:0},y.uniforms.brumeY={value:new O(-99,-100,0)};let E=new wt(m.fini([]),y);return this.etoile.add(E),{o:E,m:y,az:t,x:n,y:s,k:r}}logo(e,t,n){this.sl.clear();let s=Hi(12),r=new Rt;e.forEach(([l,a],c)=>{let u=(s()-.5)*16,h=Math.hypot(a[0]-l[0],a[1]-l[1]),d=(a[0]-l[0])/h,f=(a[1]-l[1])/h,m=.052,x=7,p=[l[0]-d*m*.5,l[1]-f*m*.5],g=[a[0]+d*m*.5,a[1]+f*m*.5],y=n;for(let E=0;E<x;E++){let S=E/x*6.2832,A=(E+1)/x*6.2832,w=C=>[-f*Math.cos(C),d*Math.cos(C),Math.sin(C)],v=(C,L)=>[C[0]+L[0]*m,C[1]+L[1]*m,u+L[2]*m],_=w(S),R=w(A);r.tri(v(p,_),v(g,R),v(g,_),y,5,_,R,_),r.tri(v(p,_),v(p,R),v(g,R),y,5,_,R,R)}});let o=si({double:!0});o.uniforms.ombreOui={value:0},o.uniforms.brumeY={value:new O(-99,-100,0)},this.sl.add(new wt(r.fini([]),o)),this.lg={l:t,t:0,on:!0,y:.2,k:.86}}rendLogo(e){let t=this.lg;if(!t||!t.on)return;t.t+=e;let n=Math.min(1,t.t/3.4),s=1-Math.pow(1-n,4),r=(1-s)*1.35+Math.sin(t.t*.55)*.011*s+(t.az||0),o=t.l/t.k/2*Math.max(1,this.w/620,this.w/this.h*.85),l=o*this.h/this.w,a=this.camL||=new Kn(-1,1,1,-1,-40,40);a.left=-o,a.right=o;let c=-(1-2*t.y)*l;a.top=l+c,a.bottom=-l+c,a.position.set(Math.sin(r)*10,Math.sin(t.t*.4)*.12*s,Math.cos(r)*10),a.lookAt(0,0,0),a.updateProjectionMatrix(),this.r.clearDepth(),this.r.render(this.sl,a)}onde(e,t,n=.5){let[,,s]=this.axes(),r=new wt(new gi(1,1).rotateX(-Zs/2),new Ct({uniforms:{k:{value:0},c:{value:Gn(t)}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float k;uniform vec3 c;void main(){float r=length(u);float a=smoothstep(.12,0.,abs(r-k*.85))*(1.-k);gl_FragColor=vec4(c,a*.9);}",transparent:!0,depthWrite:!1}));r.scale.setScalar(n*2),r.position.copy(e),r.position.y+=.02,r.position.addScaledVector(s,.02),r.renderOrder=7,this.s.add(r),this.ondes.push({m:r,t:0})}cadre(){let e=Math.max(120,this.h-this.marge[0]-this.marge[1]);this.u=Math.max(this.taille[0]/this.w,this.taille[1]/e)/this.zoom;let t=this.w*this.u/2,n=this.h*this.u/2,[s,r,o]=this.axes(),l=this.centre.clone().addScaledVector(s,(this.decX||0)*t).addScaledVector(r,this.decalY+(this.marge[0]-this.marge[1])/2*this.u);this.suivi&&l.add(this.suivi),this.but=l,this.cam.left=-t,this.cam.right=t,this.cam.top=n,this.cam.bottom=-n,this.cam.position.copy(l).addScaledVector(o,20),this.cam.up.set(0,1,0),this.cam.lookAt(l),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let a=Math.max(1,11/(this.w*this.u))*1,c=Math.max(t,6)*1.5,u=c*this.h/this.w,h=this.az*.42+.5,d=new O(Math.cos(h),.22,Math.sin(h)).normalize();this.camF.left=-c,this.camF.right=c,this.camF.top=u,this.camF.bottom=-u,this.camF.position.copy(this.centre).addScaledVector(d,60),this.camF.lookAt(this.centre),this.camF.updateProjectionMatrix(),this.camF.updateMatrixWorld()}ecran(e){let t=e.clone().project(this.cam);return[(t.x*.5+.5)*this.w,(.5-t.y*.5)*this.h]}ombre(){let e=this.rayon,t=this.centre,n=zt.soleil.value;this.camO.left=-e,this.camO.right=e,this.camO.top=e,this.camO.bottom=-e,this.camO.position.copy(t).addScaledVector(n,30),this.camO.lookAt(t),this.camO.updateProjectionMatrix(),this.camO.updateMatrixWorld(),zt.matOmbre.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(this.camO.projectionMatrix).multiply(this.camO.matrixWorldInverse);let r=[this.perso.g,this.nuages,this.poudre,this.etoile,...this.ondes.map(l=>l.m)],o=r.map(l=>l.visible);this.voilePorte&&(r.push(this.voilePorte),o.push(!0)),r.forEach(l=>l.visible=!1),this.s.overrideMaterial=this.matO,this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.s,this.camO),this.r.setRenderTarget(null),this.s.overrideMaterial=null,r.forEach((l,a)=>l.visible=o[a])}rend(e){this.t+=e,zt.temps.value=this.t%1e3;for(let r=this.ondes.length;r--;){let o=this.ondes[r];o.t+=e*1.5,o.m.material.uniforms.k.value=Math.min(1,o.t),o.t>=1&&(this.s.remove(o.m),o.m.geometry.dispose(),o.m.material.dispose(),this.ondes.splice(r,1))}for(let r of this.seuils)r.l+=(r.v-r.l)*Math.min(1,e*7),r.m.uniforms.lueur.value=r.l*(.8+.2*Math.sin(this.t*4)),r.o.position.y+=0;this.cadre();let[,,t]=this.axes();zt.oeil.value.copy(t);let n=this.fond.material.uniforms;n.az.value=this.az,n.asp.value=this.w/this.h,this.poudre.material.uniforms.px.value=this.r.getPixelRatio()*Math.max(1,.022/this.u),this.dynO&&(this.ombre(),this.dynO=!1);let s=this.r;s.setRenderTarget(null),s.clear(),s.render(this.sc,this.camE),this.qualite>0,s.render(this.sf,this.camF),s.clearDepth(),s.render(this.s,this.cam),this.rendLogo(e)}};function Kg(i,e,t){let n=[];for(let s of Tl(i,e,t)[e.n])n.push({c:0,t:"m",a:s.a,l:s,e:io(i,e,s.a)});for(let s=0;s<8;s++)s!==e.v&&n.push({c:1,t:"v",a:s,e:nr(e,s)});for(let s of i.ids)for(let r of Nu(i,s))r!==e.g[s]&&n.push({c:1,t:"g",id:s,a:r,e:tr(e,s,r)});return n}function Ed(i,e=Ci(i),t=4e5){let n=new Map,s=new Map,r=new Map,o=Kr(i,e);s.set(o,0);let l=[e],a=0,c=0;for(;l.length;){let u=l,h=[];for(l=h;u.length;){let d=u.shift(),f=Kr(i,d);if(!(s.get(f)<c)){if(++a>t)return null;if(so(i,d)){let m=[],x=f;for(;x!==o;){let[p,g]=r.get(x);m.unshift(g),x=p}return{cout:c,s:m,n:a}}for(let m of Kg(i,d,n)){let x=Kr(i,m.e),p=c+m.c;(!s.has(x)||s.get(x)>p)&&(s.set(x,p),r.set(x,[f,m]),(m.c?h:u).push(m.e))}}}c++}return null}var Ue=(...i)=>i.slice(1).map((e,t)=>[i[t],e]),oi=(i,e,t,n,s,r,o=t)=>{let l=[];for(let a=0;a<=r;a++){let c=(n+(s-n)*a/r)*Math.PI/180;l.push([i+Math.cos(c)*t,e+Math.sin(c)*o])}return Ue(...l)},Td=(i,e,t=1)=>{let n=[];for(let s=0;s<=i*2;s++){let r=Math.PI/2+s*Math.PI/i,o=s%2?e:t;n.push([Math.cos(r)*o,Math.sin(r)*o])}return Ue(...n)},Kc={etoile:Td(5,.42),lune:[...oi(0,0,1,50,310,8),...oi(.42,0,.8,73,287,6).slice(0)],oiseau:Ue([-1,.5],[-.45,.75],[0,.1],[.45,.75],[1,.5]).concat(Ue([0,.1],[-.2,-.35],[.25,-.6],[.35,-.1],[0,.1])),cle:[...oi(0,.55,.4,0,360,8),...Ue([0,.15],[0,-1],[.4,-1]),...Ue([0,-.6],[.3,-.6])],coeur:Ue([0,-.9],[-.85,.05],[-.85,.55],[-.45,.85],[0,.5],[.45,.85],[.85,.55],[.85,.05],[0,-.9]),bateau:Ue([-1,-.35],[-.6,-.85],[.6,-.85],[1,-.35],[-1,-.35]).concat(Ue([0,-.35],[0,.95],[.75,-.1],[0,-.1])),oeil:[...oi(0,-.75,1.25,37,143,6),...oi(0,.75,1.25,217,323,6),...oi(0,0,.3,0,360,6)],maison:Ue([-.75,-.9],[-.75,.15],[0,.9],[.75,.15],[.75,-.9],[-.75,-.9]).concat(Ue([-.2,-.9],[-.2,-.3],[.2,-.3],[.2,-.9])),feuille:[...Ue([0,-1],[0,.5]),...Ue([0,1],[-.6,.3],[-.55,-.3],[0,-.7],[.55,-.3],[.6,.3],[0,1])],poisson:Ue([1,0],[.4,.5],[-.35,.35],[-.95,-.45],[-.95,.45],[-.35,-.35],[.4,-.5],[1,0]),soleil:[...oi(0,0,.48,0,360,8),...[0,1,2,3,4,5,6,7].map(i=>{let e=i*Math.PI/4;return[[Math.cos(e)*.68,Math.sin(e)*.68],[Math.cos(e),Math.sin(e)]]})],fleur:[0,1,2,3,4].flatMap(i=>{let e=Math.PI/2+i*1.2566,t=Math.cos(e),n=Math.sin(e),s=(r,o)=>[Math.cos(e+o)*r,Math.sin(e+o)*r];return Ue([0,0],s(.65,.42),[t,n],s(.65,-.42),[0,0])}),papillon:Ue([0,-.5],[0,.5]).concat(Ue([0,.3],[.85,.9],[.95,.15],[0,0],[.65,-.25],[.55,-.8],[0,-.3]),Ue([0,.3],[-.85,.9],[-.95,.15],[0,0],[-.65,-.25],[-.55,-.8],[0,-.3])),arbre:Ue([0,-1],[0,-.45]).concat(Ue([-.65,-.45],[0,.3],[.65,-.45],[-.65,-.45]),Ue([-.5,.1],[0,.95],[.5,.1])),couronne:Ue([-.9,-.6],[-1,.55],[-.45,0],[0,.8],[.45,0],[1,.55],[.9,-.6],[-.9,-.6]),sablier:Ue([-.65,.95],[.65,.95],[-.65,-.95],[.65,-.95],[-.65,.95]),chat:Ue([-.75,-.5],[-.75,.85],[-.3,.4],[.3,.4],[.75,.85],[.75,-.5],[0,-.95],[-.75,-.5]).concat([[[-.4,-.05],[-.2,-.05]],[[.2,-.05],[.4,-.05]]]),plume:Ue([-.7,-1],[.5,.3],[.9,1],[.1,.75],[-.45,-.05],[-.4,-.65],[.35,-.2],[.9,1]),serpent:Ue([-1,-.6],[-.55,.1],[-.1,-.5],[.35,.2],[.7,-.25],[1,.5],[.7,.8]),chameau:Ue([-1,-.2],[-.6,.5],[-.3,.05],[.05,.5],[.35,0],[.6,.1],[.75,.8],[1,.75]).concat(Ue([-.8,.15],[-.8,-.9]),Ue([-.4,.2],[-.4,-.9]),Ue([.1,.4],[.1,-.9]),Ue([.35,0],[.35,-.9])),pyramide:Ue([-1,-.7],[0,.85],[1,-.7],[-1,-.7]).concat(Ue([0,.85],[.3,-.7])),lanterne:Ue([-.45,-.75],[-.6,.3],[0,.65],[.6,.3],[.45,-.75],[-.45,-.75]).concat(Ue([0,.65],[0,1]),Ue([0,-.4],[-.18,-.1],[0,.25],[.18,-.1],[0,-.4])),montagne:Ue([-1,-.6],[-.35,.65],[.05,-.05],[.35,.35],[1,-.6],[-1,-.6]),vague:Ue([-1,-.3],[-.7,.1],[-.35,.1],[-.1,-.35],[.15,-.3],[.35,.25],[.75,.3],[.85,-.05],[.6,-.1]).concat(Ue([-1,-.7],[1,-.7])),main:Ue([-.5,-.95],[-.65,0],[-.6,.6],[-.35,.1],[-.2,.9],[0,.15],[.2,.9],[.3,.1],[.6,.55],[.55,-.3],[.35,-.95],[-.5,-.95]),noeud:Td(3,.3),cube:Ue([0,-1],[-.87,-.5],[-.87,.5],[0,1],[.87,.5],[.87,-.5],[0,-1]).concat([[[0,0],[0,-1]],[[0,0],[-.87,.5]],[[0,0],[.87,.5]]]),escalier:Ue([-1,-.8],[-1,-.35],[-.5,-.35],[-.5,.1],[0,.1],[0,.55],[.5,.55],[.5,1],[1,1]).concat(Ue([-1,-.8],[1,-.8],[1,1])),porte:[...Ue([-.6,-.95],[-.6,.3]),...oi(0,.3,.6,180,0,6),...Ue([.6,.3],[.6,-.95],[-.6,-.95]),[[.3,-.3],[.3,-.15]]],iris:[...oi(0,.3,.62,-35,215,7),...Ue([-.5,-.05],[-.75,-.95],[.75,-.95],[.5,-.05]),...oi(.08,.28,.2,0,360,5)]},Qc=["etoile","lune","oiseau","cle","maison","oeil","escalier","cube","soleil","porte","feuille","fleur","papillon","arbre","poisson","plume","coeur","vague","chat","bateau","pyramide","serpent","chameau","lanterne","sablier","montagne","couronne","main","noeud","iris"],Qg={P:Ue([0,0],[0,1.4],[.62,1.4],[.8,1.2],[.8,.85],[.62,.65],[0,.65]),E:[[[.02,0],[.78,0]],[[.02,.7],[.66,.7]],[[.02,1.4],[.78,1.4]]],R:Ue([0,0],[0,1.4],[.62,1.4],[.8,1.2],[.8,.85],[.62,.65],[0,.65]).concat([[[.4,.65],[.84,0]]]),S:Ue([.78,1.18],[.58,1.4],[.2,1.4],[0,1.2],[0,.92],[.8,.5],[.8,.2],[.6,0],[.2,0],[0,.2]),C:Ue([.84,1.15],[.6,1.4],[.25,1.4],[0,1.1],[0,.3],[.25,0],[.6,0],[.84,.25]),T:[[[0,1.4],[.84,1.4]],[[.42,1.4],[.42,0]]],I:[[[.05,0],[.05,1.4]]],V:[[[0,1.4],[.44,0]],[[.44,0],[.88,1.4]]]};function ll(i){let e=[],t=0;for(let n of i){for(let[s,r]of Qg[n])e.push([[s[0]+t,s[1]],[r[0]+t,r[1]]]);t+=(n==="I"?.1:.84)+.36}return t-=.36,{t:e.map(([n,s])=>[[n[0]-t/2,n[1]-.7],[s[0]-t/2,s[1]-.7]]),l:t}}var Cd=(i,e=40)=>`<svg viewBox="-1.2 -1.2 2.4 2.4" width="${e}" height="${e}"><path d="${Kc[i].map(([t,n])=>`M${t[0].toFixed(2)} ${(-t[1]).toFixed(2)}L${n[0].toFixed(2)} ${(-n[1]).toFixed(2)}`).join("")}"/></svg>`;var xe,st={},Gr,cl={musique:.7,effets:.8,ambiance:.6},yi=0,eu,ai,kt=0,fs=0,ps,Id=!1,Hr=new Map,tu,Mi=[{b:146.83,acc:[[0,7,14,16],[-4,3,8,15],[-7,5,9,12],[-2,5,10,14]],g:[0,2,4,7,9,12,14,16],t:.52,piano:.5,harpe:.75},{b:174.61,acc:[[0,4,11,14],[-3,4,7,12],[-5,2,7,11],[5,9,12,16]],g:[0,2,4,6,7,11,12,14],t:.44,piano:.25,harpe:1,eau:1},{b:130.81,acc:[[0,7,12,15],[1,5,8,13],[-2,5,10,14],[0,7,13,16]],g:[0,1,4,5,7,8,12,13],t:.5,piano:.2,harpe:.8,tambour:1}],At=i=>Mi[yi].b*Math.pow(2,i/12);function js(){if(!xe){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;xe=new i({latencyHint:.12});let e=xe.createDynamicsCompressor();e.threshold.value=-10,e.connect(xe.destination),tu=e;for(let l of["musique","effets","ambiance"])st[l]=xe.createGain(),st[l].gain.value=cl[l],st[l].connect(e);let t=xe.sampleRate*3.2|0,n=xe.createBuffer(2,t,xe.sampleRate);for(let l=0;l<2;l++){let a=n.getChannelData(l),c=0;for(let u=0;u<t;u++){let h=u/t;c+=(Math.random()*2-1-c)*(.75-.6*h),a[u]=c*Math.pow(1-h,2.6)}}Gr=xe.createConvolver(),Gr.buffer=n;let s=xe.createGain();s.gain.value=.5,Gr.connect(s),s.connect(e),ai=xe.createBiquadFilter(),ai.type="lowpass",ai.frequency.value=1400,ai.connect(st.musique);let r=xe.createGain();r.gain.value=.55,st.musique.connect(r),r.connect(Gr);let o=xe.createGain();o.gain.value=.6,st.effets.connect(o),o.connect(Gr),nv(),eu&&(kt=xe.currentTime+.2)}xe.state==="suspended"&&!Id&&xe.resume()}function nu(i){if(Object.assign(cl,i),xe)for(let e in st)st[e].gain.setTargetAtTime(cl[e],xe.currentTime,.08)}function Dd(i){Id=i,xe&&(i?xe.suspend():xe.resume())}var Ld=()=>{if(!xe)return null;let i=xe.createMediaStreamDestination();return tu.connect(i),{s:i.stream,fin:()=>tu.disconnect(i)}};function ev(i){let e=Math.round(i*10);if(Hr.has(e))return Hr.get(e);let t=xe.sampleRate,n=t*2.4|0,s=xe.createBuffer(1,n,t),r=s.getChannelData(0),o=Math.max(2,Math.round(t/i)),l=0,a=new Float32Array(o);for(let h=0;h<o;h++)l+=(Math.random()*2-1-l)*.55,a[h]=l;let c=0,u=Math.pow(.001,1/(i*2.6));for(let h=0,d=0;h<n;h++){let f=a[d],m=a[(d+1)%o];r[h]=f,a[d]=(f*.52+m*.48)*u,d=(d+1)%o,c=Math.max(c,Math.abs(f))}for(let h=0;h<n;h++)r[h]*=.8/c*Math.min(1,(n-h)/4e3);return Hr.size>60&&Hr.clear(),Hr.set(e,s),s}function Wi(i,e,t,n){let s=xe.createBufferSource(),r=xe.createGain();s.buffer=ev(i),r.gain.value=t,s.connect(r),r.connect(n||ai),s.start(e)}function Xi(i,e,t,n,s=2.6){let r=xe.createGain(),o=xe.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(i*5,e),o.frequency.exponentialRampToValueAtTime(i*1.6,e+s*.6),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(t,e+.012),r.gain.exponentialRampToValueAtTime(t*.3,e+.5),r.gain.exponentialRampToValueAtTime(1e-4,e+s);for(let[l,a,c]of[[1,.7,0],[1,.35,3],[2,.28,-2],[3,.1,2],[4,.05,0]]){let u=xe.createOscillator(),h=xe.createGain();u.frequency.value=i*l,u.detune.value=c,h.gain.value=a,u.connect(h),h.connect(o),u.start(e),u.stop(e+s+.1)}o.connect(r),r.connect(n||ai)}function ms(i,e,t,n,s=2.2){for(let[r,o,l]of[[1,1,1],[2.76,.42,.55],[5.4,.2,.3],[8.9,.08,.16]]){let a=xe.createOscillator(),c=xe.createGain();a.frequency.value=i*r,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(t*o,e+.004),c.gain.exponentialRampToValueAtTime(1e-4,e+s*l),a.connect(c),c.connect(n),a.start(e),a.stop(e+s*l+.05)}}function tv(i,e,t,n){for(let s of i)for(let r of[-6,5]){let o=xe.createOscillator(),l=xe.createGain();o.type="triangle",o.frequency.value=At(s-12),o.detune.value=r,l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(n,e+t*.35),l.gain.linearRampToValueAtTime(n*.8,e+t*.75),l.gain.linearRampToValueAtTime(0,e+t*1.3),o.connect(l),l.connect(ai),o.start(e),o.stop(e+t*1.35)}}function qi(i,e,t,n,s,r,o="bandpass",l){let a=xe.sampleRate*i|0,c=xe.createBuffer(1,a,xe.sampleRate),u=c.getChannelData(0);for(let m=0;m<a;m++)u[m]=Math.random()*2-1;let h=xe.createBufferSource(),d=xe.createGain(),f=xe.createBiquadFilter();h.buffer=c,f.type=o,f.frequency.setValueAtTime(n,e),l&&f.frequency.exponentialRampToValueAtTime(l,e+i),f.Q.value=s,d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(t,e+i*.15),d.gain.linearRampToValueAtTime(0,e+i),h.connect(f),f.connect(d),d.connect(r),h.start(e)}function nv(){let i=xe.sampleRate*6,e=xe.createBuffer(1,i,xe.sampleRate),t=e.getChannelData(0),n=0;for(let o=0;o<i;o++)n+=(Math.random()*2-1-n)*.06,t[o]=n*2.2*Math.min(1,o/9e3,(i-o)/9e3);let s=xe.createBufferSource();s.buffer=e,s.loop=!0,ps=xe.createBiquadFilter(),ps.type="bandpass",ps.frequency.value=420,ps.Q.value=.5;let r=xe.createGain();r.gain.value=.22,s.connect(ps),ps.connect(r),r.connect(st.ambiance),s.start()}function ul(i){yi=Math.min(i,Mi.length-1),eu||(eu=setInterval(iv,220),kt=xe?xe.currentTime+.2:0)}var Rd=7,sn=()=>(Rd=Rd*16807%2147483647)/2147483647;function iv(){if(!xe||xe.state!=="running"||cl.musique<.01){kt=xe?Math.max(kt,xe.currentTime+.1):0;return}let i=Mi[yi];for(kt<xe.currentTime&&(kt=xe.currentTime+.05);kt<xe.currentTime+.6;){let e=fs%32,t=Math.floor(fs/16)%4,n=i.acc[t],s=Math.floor(fs/64)%3;fs%16===0&&tv(n,kt,i.t*16,.016);let r=fs%8,o=[0,1,2,3,2,1,3,2][r];if((s!==1||r%2===0)&&sn()<.82&&Wi(At(n[o]+(sn()<.15?12:0)),kt+sn()*.02,(.09+sn()*.05)*i.harpe),e%4===0&&sn()<.55){let l=i.g[Math.floor(sn()*i.g.length)]+12;Xi(At(l),kt+.01,(.05+sn()*.04)*(i.piano+.3)),sn()<.3&&Xi(At(l+(sn()<.5?7:4)),kt+i.t,.035)}fs%16===0&&Xi(At(n[0]-12),kt,.09,0,4),sn()<.05&&ms(At(i.g[Math.floor(sn()*5)]+24),kt,.012,ai),i.tambour&&(r===0&&Pd(kt,.16,92),(r===3||r===6&&sn()<.6)&&Pd(kt,.07,180),r%2&&sn()<.3&&qi(.05,kt,.012,5200,2,ai)),i.eau&&sn()<.16&&sv(kt+sn()*i.t),kt+=i.t,fs++}}function Pd(i,e,t){let n=xe.createOscillator(),s=xe.createGain();n.frequency.setValueAtTime(t*1.7,i),n.frequency.exponentialRampToValueAtTime(t,i+.07),s.gain.setValueAtTime(e,i),s.gain.exponentialRampToValueAtTime(1e-4,i+.32),n.connect(s),s.connect(st.musique),n.start(i),n.stop(i+.35)}function sv(i){let e=xe.createOscillator(),t=xe.createGain(),n=700+Math.random()*900;e.frequency.setValueAtTime(n,i),e.frequency.exponentialRampToValueAtTime(n*1.9,i+.06),t.gain.setValueAtTime(0,i),t.gain.linearRampToValueAtTime(.035,i+.006),t.gain.exponentialRampToValueAtTime(1e-4,i+.14),e.connect(t),t.connect(st.ambiance),e.start(i),e.stop(i+.16)}var Nd=!1,iu=i=>{Nd=i},Tn=()=>!Nd&&xe&&xe.state==="running",rv=0,ov=0,rn={tourne(i,e){Tn()&&(ai.frequency.setTargetAtTime(1100+900*(.5+.5*Math.sin(e*2))+Math.min(1,i)*900,xe.currentTime,.15),ps.frequency.setTargetAtTime(360+Math.min(1,i)*700,xe.currentTime,.12))},cran(){Tn()&&qi(.03,xe.currentTime,.05,2600,4,st.effets)},lien(){if(!Tn())return;let i=Mi[yi],e=xe.currentTime,t=i.g[[0,2,4,5,7,3][rv++%6]%i.g.length]+12;ms(At(t),e,.13,st.effets,2.6),Wi(At(t-12),e,.3,st.effets),Wi(At(t-5),e+.07,.22,st.effets)},pas(i){if(!Tn())return;let e=xe.currentTime;qi(.045,e,.05,i?1500:1100,1.4,st.effets),ov++},passage(){if(!Tn())return;let i=xe.currentTime,e=Mi[yi];[0,2,4,7].forEach((t,n)=>Wi(At(e.g[t%e.g.length]+12),i+n*.055,.2,st.effets)),qi(.6,i,.05,900,.8,st.effets,"bandpass",3200)},meca(i){if(!Tn())return;let e=xe.currentTime,t=Mi[yi];qi(.75,e,.16,210,1.2,st.effets,"lowpass",120);for(let s=0;s<6;s++)qi(.03,e+s*.11,.06,1900-s*60,5,st.effets);let n=t.g[i%t.g.length];Wi(At(n),e+.62,.34,st.effets),Xi(At(n-12),e+.62,.16,st.effets,1.8)},dent(i){Tn()&&(qi(.03,xe.currentTime,.09,1500,5,st.effets),Wi(At(Mi[yi].g[(i%8+8)%8]),xe.currentTime,.16,st.effets))},plaque(){if(!Tn())return;let i=xe.currentTime;qi(.1,i,.16,300,1,st.effets,"lowpass"),ms(At(12),i+.03,.1,st.effets),ms(At(19),i+.12,.08,st.effets)},non(){if(!Tn())return;let i=xe.currentTime;Xi(At(-5),i,.1,st.effets,.5),Xi(At(-6),i+.09,.08,st.effets,.5)},secret(){if(!Tn())return;let i=xe.currentTime,e=Mi[yi];[0,2,4,5,7].forEach((t,n)=>ms(At(e.g[t]+24),i+n*.09,.07,st.effets,3)),e.acc[0].forEach(t=>Xi(At(t),i+.5,.1,st.effets,4))},victoire(){if(!Tn())return;let i=xe.currentTime,e=Mi[yi];[0,1,2,3].forEach(t=>{e.acc[[2,3,0,0][t]].forEach((n,s)=>{Wi(At(n+12),i+t*.62+s*.09,.26,st.effets),t!==3&&Xi(At(n),i+t*.62+s*.02,.08,st.effets,3.4)})}),ms(At(24),i+1.9,.1,st.effets,4),ms(At(31),i+2.1,.06,st.effets,4)},clic(){Tn()&&Wi(At(12),xe.currentTime,.16,st.effets)}};var su=Math.PI*2,Si=i=>{let e=Math.round((i-Math.PI/4)/(Math.PI/4));return{v:(e%8+8)%8,d:i-(Math.PI/4+e*Math.PI/4),az:Math.PI/4+e*Math.PI/4}},hl=i=>i*i*(3-2*i),dl=class{constructor(e,t={}){this.vue=e,this.r={aide:!1,pas:!1,calme:!1,...t},this.on={},this.anims=[],this.memo=new Map,this.libre=!0}charge(e,t,{graine:n=1,etat:s,signe:r,trouve:o,azSecret:l,intro:a=!0,vit:c=1}={}){this.N=e,this.vue.charge(e,t,n),this.e=s||Ci(e),this.memo=new Map,this.hist=[],this.gestes=0,this.vCompte=this.e.v,this.dernier=null,this.fini=!1,this.file=[],this.pas=null,this.anims=[],this.cle="",this.liens=[],this.indice=0,this.inactif=0,this.vit=c,this.secret=null,this.fige=0,this.fantome=null,this.az=this.azC=bi(this.e.v),this.vel=0,this.saisie=null,this.vue.az=this.az,this.vue.zoom=1,this.vue.pose(this.e.g);let u=this.vue.perso;u.pose="attente",u.g.visible=!0,u.corps.visible=!0,u.ruban.visible=!0,u.g.scale.setScalar(1),this.placePerso(),u.pp.copy(u.g.position);for(let h of u.fil)h.set(0,.4,0);{let h=this.N.noeuds[this.e.n],d=El(e,this.e)[this.e.n];if(d[0]){let f=Mn[Qr(e,this.e,this.e.n,d[0].co)];u.cap=u.dir=Math.atan2(f[2],f[0])}}if(r&&!o){let[,h]=this.vue.axes(l),d=Math.max(...e.noeuds.map(f=>new O(...er(e,this.e,f.i)).sub(this.vue.centre).dot(h)));this.secret={...this.vue.constellation(Kc[r],l,{y:d+1.5,k:1.05,prof:2.5,s:n*13+5,ep:.04}),signe:r,t:0}}this.introT=a&&!this.r.calme?0:99,this.introT===0&&this.intro(0)}intro(e){let t=this.vue.corps.length;this.vue.corps.forEach((n,s)=>{let r=Math.max(0,Math.min(1,(e-s*.12)/1.1)),o=1-Math.pow(1-r,3);n.y=(1-o)*-(3.2+s*.5),n.m.uniforms.voile.value=Math.max(0,1-o*1.25),this.vue.poseCorps(s,n.s)}),this.vue.seuils.forEach((n,s)=>n.m.uniforms.voile.value=this.vue.corps[this.N.noeuds[this.N.seuils[s].i].c].m.uniforms.voile.value),this.pas||this.placePerso()}centreN(e,t=new O){let n=this.N.noeuds[e];return this.vue.monde(n.c,n.x,n.y+(n.esc?.5:0),n.z,t)}placePerso(){this.centreN(this.e.n,this.vue.perso.g.position)}occupe(){return!!(this.pas||this.file.length||this.anims.length||this.fini||this.fige>0||this.introT<1.2)}photo(){this.hist.push({e:this.e,g:this.gestes,v:this.vCompte,d:this.dernier}),this.hist.length>200&&this.hist.shift()}regarde(){let e=this.vue,t=Si(this.az),n=this.N.ids.map(l=>this.e.g[l]).join(""),s=this.r.aide?.14:.085,r=Math.abs(t.d)<s&&!this.anims.length?t.v:-1,o=n+"/"+r;if(o!==this.cle){let l=new Set(this.liens.map(a=>a.a+"-"+a.b));this.cle=o,this.liens=r<0?[]:to(this.N,{...this.e,v:r},r).L,e.seuils.forEach(a=>a.v=0);for(let a of this.liens)e.seuils[a.a].v=e.seuils[a.b].v=1;if(this.liens.some(a=>!l.has(a.a+"-"+a.b))&&this.introT>1){rn.lien(),this.on.lien&&this.on.lien();for(let a of this.liens){let c=this.N.seuils[a.a],u=qn(this.N,this.e,c.i,c.co).p,h=vs[r],d=Math.max(0,a.k)+.3;e.onde(new O(u[0]+h[0]*d,u[1]+h[1]*d,u[2]+h[2]*d),e.T.or,.75)}}}}liensVue(e){let t=this.N.ids.map(n=>this.e.g[n]).join("")+"q"+e;return this.memo.has(t)||this.memo.set(t,to(this.N,this.e,e).L.length),this.memo.get(t)}saisit(){this.saisie={az:this.az,brut:this.az,v:0},this.camAnim=null,this.inactif=0}glisse(e,t){let n=this.saisie;if(!n||this.fige>0)return;if(this.pas||this.file.length||this.anims.length){this.stop=!0;return}if(this.r.pas){n.cum=(n.cum||0)+e,Math.abs(n.cum)>.35&&(this.tourneVers((this.e.v+Math.sign(n.cum)+8)%8,Math.sign(n.cum)),n.cum=0);return}n.brut+=e,n.tm=performance.now(),n.v=n.v*.6+e/Math.max(.008,t)*.4;let s=Si(n.brut),r=this.r.aide?.2:.11,o=n.brut;Math.abs(s.d)<r&&this.liensVue(s.v)&&(o=s.az+s.d*Math.pow(Math.abs(s.d)/r,1.6)),this.but=o}lache(){let e=this.saisie;if(this.saisie=null,!e||this.r.pas)return;let t=performance.now()-(e.tm||0)>90?0:e.v,n=e.brut+Math.max(-1.1,Math.min(1.1,t*.16)),s=Si(n),r=e.brut-e.az,o=Si(e.az);s.v===o.v&&Math.abs(r)>.24&&(s=Si(o.az+Math.sign(r)*Math.PI/4)),this.vise(s)}vise(e,t=0){this.but=null,this.camAnim={a:this.az,b:e.az,t:0,d:t||Math.max(.28,Math.min(.9,.25+Math.abs(e.az-this.az)*.5)),v:e.v},this.r.calme&&(this.camAnim.d*=.7)}tourneVers(e,t=0,n=0){let s=Si(this.az),r=e-s.v;if(t>0)for(;r<0;)r+=8;else if(t<0)for(;r>0;)r-=8;else r>4&&(r-=8),r<-4&&(r+=8);this.vise({v:e,az:s.az+r*Math.PI/4},n)}touche(e){if(this.fini||this.anims.length||this.fige>0)return!1;if(this.camAnim&&(this.az=this.camAnim.b,this.e=nr(this.e,this.camAnim.v),this.camAnim=null,this.regarde()),this.pas)return this.apres=e,this.file=[],!0;if(e===this.e.n)return!0;let t=no(this.N,this.e,e,this.memo);if(!t){let n=this.vue.perso;n.prend("non"),rn.non();let s=this.centreN(e),r=n.g.position;return n.cap=Math.atan2(s.z-r.z,s.x-r.x),!1}return this.photo(),this.file=t,this.stop=!1,this.indice=0,this.inactif=0,!0}marche(e){let t=this.N,n=this.vue.perso;if(!this.pas){if(this.stop&&(this.file=[],this.stop=!1),this.apres!==void 0&&this.apres!==null){let d=this.apres;this.apres=null,this.touche(d)}let a=this.file.shift();if(!a)return 0;a.k&&this.vCompte!==this.e.v&&(this.gestes++,this.vCompte=this.e.v,this.on.gestes&&this.on.gestes()),a.k&&(this.dernier=null,this.az=Si(this.az).az,rn.passage(),this.on.passage&&this.on.passage());let c=qn(t,this.e,a.de,a.co),u=qn(t,this.e,a.a,a.co2),h=Mn[c.c];n.cap=Math.atan2(h[2],h[0]),this.pas={l:a,t:0,a:this.centreN(a.de),b:this.centreN(a.a),pa:new O(...c.p),pb:new O(...u.p),d:vs[this.e.v],son:!1,ea:t.noeuds[a.de].esc,eb:t.noeuds[a.a].esc}}let s=this.pas,r=(s.l.k?2.6:3.3)*this.vit*(s.ea||s.eb?.82:1);s.t+=e*r;let o=Math.min(1,s.t),l=n.g.position;if(o<.5?l.lerpVectors(s.a,s.pa,o*2):l.lerpVectors(s.pb,s.b,o*2-1),s.l.k){let a=s.l.k,c=o<.5?Math.max(0,a):Math.max(0,-a),u=Math.min(1,o/.12,(1-o)/.12)*.7,h=(o>.06||a<0?c:0)+u;l.x+=s.d[0]*h,l.y+=s.d[1]*h,l.z+=s.d[2]*h}if(!s.son&&o>.5&&(s.son=!0,rn.pas(!!s.eb)),s.t>=1){this.pas=null;let a=this.e;this.e=io(t,this.e,s.l.a),this.placePerso(),this.on.pas&&this.on.pas(s.l),this.indice=0;let c=t.ids.find(u=>a.g[u]!==this.e.g[u]);if(t.plaques[s.l.a]){rn.plaque();let u=this.vue.plaques.find(h=>h.i===s.l.a);u&&(u.t=0)}if(c){this.file=[];let u=this.e.g[c];this.e=tr(this.e,c,a.g[c]),this.bouge(c,u,1.25)}so(t,this.e)&&(this.file=[],this.victoire())}return r}compteMeca(e,t){let n=this.dernier;n&&n.id===e?(this.gestes=n.g+(t===n.s?0:1),t===n.s&&(this.dernier=null)):(this.dernier={id:e,s:this.e.g[e],g:this.gestes},this.gestes++),this.on.gestes&&this.on.gestes()}bouge(e,t,n=.8,s=!1){s&&(this.photo(),this.compteMeca(e,t));let r=this.N.groupes[e].n,o=this.aff?.id===e?this.aff.s:this.e.g[e],l=t;if(this.N.corps.some(u=>u.g===e&&u.r)&&r===4){for(;l-o>2;)l-=4;for(;l-o<-2;)l+=4}this.aff=null;let c=Math.abs(l-o);this.anims.push({id:e,a:o,b:l,s:t,t:0,d:Math.max(.25,n*Math.min(1.25,.55+c*.4))}),c>.3&&(rn.meca(t),this.vue.perso.prend("agit")),this.indice=0,this.inactif=0,this.cle="",this.on.meca&&this.on.meca()}annule(){if(this.occupe()||!this.hist.length)return;let e=this.hist.pop(),t=this.e.g;for(let s of this.N.ids)t[s]!==e.e.g[s]&&this.bouge(s,e.e.g[s],.5);this.gestes=e.g,this.vCompte=e.v,this.dernier=e.d;let n=e.e.v;this.e={...e.e,g:{...t},v:this.e.v},this.saute=!0,this.placePerso(),n!==Si(this.az).v&&this.tourneVers(n),this.on.gestes&&this.on.gestes()}tient(e){return this.occupe()?!1:(this.aff={id:e,s:this.e.g[e],s0:this.e.g[e],cr:this.e.g[e]},this.inactif=0,!0)}tire(e){let t=this.aff;if(!t)return;let n=this.N.groupes[t.id].n,s=this.N.corps.some(r=>r.g===t.id&&r.r)&&n===4;t.s+=e,s||(t.s=Math.max(-.12,Math.min(n-.88,t.s))),this.vue.poseGroupe(t.id,t.s),Math.round(t.s)!==t.cr&&(t.cr=Math.round(t.s),rn.dent(t.cr)),this.placePerso(),this.cle="",this.vue.seuils.forEach(r=>r.v=0)}pose(){let e=this.aff;if(!e)return;let t=this.N.groupes[e.id].n,n=this.N.corps.some(o=>o.g===e.id&&o.r)&&t===4,s=Math.round(e.s),r=n?(s%4+4)%4:Math.max(0,Math.min(t-1,s));r!==this.e.g[e.id]&&(this.photo(),this.compteMeca(e.id,r)),this.bouge(e.id,r,.3)}suivant(e){if(this.occupe())return;let t=this.N.groupes[e].n,n=this.e.g[e],s=t===4&&this.N.corps.some(o=>o.g===e&&o.r),r;if(s)r=(n+1)%4;else{this.sens||={};let o=this.sens[e]||1;(n+o>=t||n+o<0)&&(o=-o),this.sens[e]=o,r=n+o}this.bouge(e,r,.8,!0)}prochain(){let e=Ed(this.N,this.e,6e4);if(!e)return null;let t=e.s.findIndex(o=>o.t!=="m"),n=e.s.findIndex(o=>o.t==="m"&&o.l.k),s=e.s[0],r=null;if(s.t==="m"){let o=0;for(;o+1<e.s.length&&e.s[o+1].t==="m"&&(o++,!this.N.plaques[e.s[o].a]););r=e.s[o].a,this.N.plaques[s.a]&&(r=s.a)}return{r:e,a:s,marche:r,illusion:n>=0?e.s[n].l.s:null,meca:t>=0&&e.s[t].t==="g"?e.s[t]:null}}aide(){if(this.occupe())return 0;let e=this.prochain();if(!e)return 0;this.indice++;let t=this.vue,n=t.T.or,s=l=>{let a=this.N.seuils[l];t.seuils[l].v=1,t.onde(t.monde(this.N.noeuds[a.i].c,this.N.noeuds[a.i].x,this.N.noeuds[a.i].y+.05,this.N.noeuds[a.i].z),n,1.4),setTimeout(()=>{this.cle=""},2600)},r=l=>this.vue.corps.forEach((a,c)=>{if(a.c.g===l){a.lu=2.2;let u=this.N.noeuds[a.c.n[0]];t.onde(t.monde(c,u.x,u.y+.05,u.z),n,1.6)}}),o=e.illusion;return this.indice===1?e.a.t==="g"?r(e.a.id):e.a.t==="m"&&e.marche!==null?t.onde(this.centreN(e.marche),n,1.5):o&&s(o[0]):this.indice===2?(e.a.t==="g"&&r(e.a.id),o?(s(o[0]),s(o[1])):e.marche!==null&&t.onde(this.centreN(e.marche),n,1.5)):(this.indice=2,this.joue(e)),this.indice}joue(e=this.prochain()){if(!e)return;let t=e.a;t.t==="v"?this.tourneVers(t.a,0,1.6/this.vit):t.t==="g"?this.bouge(t.id,t.a,1.1,!0):this.touche(e.marche);let n=this.indice;this.indice=n}victoire(){this.fini=!0,this.finT=0,this.az0=this.az,this.vue.perso.prend("victoire"),rn.victoire(),this.on.victoire&&this.on.victoire()}choisit(e,t,n=46){let s=this.vue,r=eo(this.N,this.e),o=s.axes()[2].toArray(),l=[],a=.7/s.u;for(let c of this.N.noeuds){let u=this.centreN(c.i),h=x=>{let[p,g]=s.ecran(x);return Math.hypot(p-e,(g-t)*1.15)},d=h(u),f=!1,m=u.y+(c.esc?.5:.03);for(let[x,p]of[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3]])if(!Al(r,[u.x+x,m,u.z+p],o)){f=!0;break}if(c.sortie){for(let x of[.35,.75,1.1])d=Math.min(d,h(new O(u.x,u.y+x,u.z))-4);f=!0}d<n&&l.push([d+(f?0:a),c.i])}return l.sort((c,u)=>c[0]-u[0]),l.length?l[0][1]:null}choisitMeca(e,t,n=40){let s=this.vue,r=null,o=n;for(let l of s.rouages){let a=this.N.corps[l.k].g;if(!this.N.groupes[a].libre)continue;let c=new O;if(l.t==="r")l.o.getWorldPosition(c);else{let f=this.N.noeuds[this.N.corps[l.k].n[0]];s.monde(l.k,f.x,f.y-.7,f.z,c)}let[u,h]=s.ecran(c),d=Math.hypot(u-e,h-t);d<o&&(o=d,r=a)}return r}mecaDe(e){let t=this.N.corps[this.N.noeuds[e].c];return t.g&&this.N.groupes[t.g].libre?t.g:null}temps(e){let t=this.vue,n=t.perso,s=0;this.introT<3&&(this.introT+=e,this.intro(this.introT));let r=this.az;if(this.fige>0)this.fige-=e,this.az+=(this.azF-this.az)*Math.min(1,e*12),this.fige<=0&&(this.finSecret(),this.vise(Si(this.az)));else if(this.saisie&&this.but!==null&&this.but!==void 0)this.az+=(this.but-this.az)*Math.min(1,e*26);else if(this.camAnim){let a=this.camAnim;a.t+=e/a.d;let c=Math.min(1,a.t);this.az=a.a+(a.b-a.a)*(this.auto?hl(c):1-Math.pow(1-c,3)),c>=1&&(this.camAnim=null,this.e.v!==a.v&&(this.e=nr(this.e,a.v),rn.cran()),this.on.vue&&this.on.vue(a.v))}let o=Math.abs(this.az-r)/Math.max(e,.001);rn.tourne(o*.4,this.az);for(let a=this.anims.length;a--;){let c=this.anims[a];c.t+=e/c.d;let u=Math.min(1,c.t),h=hl(u)+Math.sin(u*Math.PI)*.03*(1-u);t.poseGroupe(c.id,c.a+(c.b-c.a)*h),this.placePerso(),u>=1&&(this.anims.splice(a,1),this.e=tr(this.e,c.id,c.s),t.poseGroupe(c.id,c.s),this.placePerso(),this.cle="")}if(this.fini?this.fin(e):!this.anims.length&&!this.camAnim&&this.introT>.9&&(s=this.marche(e)||0),this.secret&&!this.fini&&this.introT>1.5){let a=this.secret,c=this.az-a.az;c-=Math.round(c/su)*su;let u=Math.max(0,1-Math.abs(c)/.3);a.m.uniforms.lueur.value=u*u*.5,!this.fige&&!this.auto&&(Math.abs(c)<(this.r.aide?.06:.038)&&o<2.2||this.r.pas&&Math.abs(c)<.06)&&(this.fige=1.7,this.azF=this.az-c,this.camAnim=null,rn.secret(),a.prise=!0,this.on.secret&&this.on.secret(a.signe)),a.prise&&(a.m.uniforms.lueur.value=1)}t.az=this.az,this.regarde();for(let a of t.corps)a.lu&&(a.lu=Math.max(0,a.lu-e),a.m.uniforms.lueur.value=.35*Math.sin(Math.min(1,a.lu)*Math.PI/2)*(.6+.4*Math.sin(t.t*6)));for(let a of t.plaques)a.t!==void 0&&a.t<1&&(a.t+=e*2,a.m.uniforms.lueur.value=Math.max(0,1-a.t),a.o.position.y=a.y-.03*Math.min(1,a.t*3));this.inactif+=e,s&&(this.inactif=0),!this.fini&&n.pose==="attente"&&this.inactif>14&&n.prend("contemple"),n.pose==="contemple"&&this.inactif<1&&n.prend("attente");let l=0;if(this.pas){let a=this.pas;l=Math.sign(a.b.y-a.a.y+(a.l.k?-a.l.k:0))*(a.ea||a.eb?1:0)}n.anime(e,s,l)}finSecret(){let e=this.secret;e&&e.prise&&(this.vue.etoile.remove(e.o),this.secret=null)}fin(e){this.finT+=e;let t=this.finT,n=this.vue,s=n.perso,r=this.r.calme?0:1;this.secret&&(this.secret.m.uniforms.voile.value=Math.min(1,t),t>1&&(n.etoile.remove(this.secret.o),this.secret=null));let o=Math.min(1,t/6.5);if((!this.auto||this.finTour)&&(this.az=this.az0+hl(o)*su*r),n.zoom=1-.12*hl(Math.min(1,t/3)),n.voilePorte&&n.voilePorte.material.uniforms.k&&(n.voilePorte.material.uniforms.k.value=.35+.65*Math.min(1,t)),t>1.5&&!this.expo){let l=Math.min(1,(t-1.5)/.9),a=this.N.noeuds[this.N.sortie],c=Mn[Qr(this.N,this.e,this.N.sortie,a.sortie)];this.centreN(this.N.sortie,s.g.position),s.g.position.x-=c[0]*.42*l,s.g.position.z-=c[2]*.42*l,s.cap=Math.atan2(-c[2],-c[0]),s.g.scale.setScalar(1-.97*l*l),l>=1&&(s.g.visible=!1)}t>7&&(this.az0+=e*.12*r)}};var Ud=[{encre:"#4a3d52",clair:"#fffaf0",coupole:"dome",joint:.35,nuages:1,poussiere:16771504,monument:"soleil",pierre:16512232,dalle:16775404,cote:15391172,filet:14266986,or:15316556,toit:6260397,toit2:7313341,creux:8222353,lum:16767370,mosaique:9417936,mob:11126492,mobCote:8299458,accent:14256746,bois:9071188,tissu:12999242,eau:9425116,feuille:[9086342,11124114,13226918],fleur:[15909808,16179104,16777215],roc:[14272438,11049904],herbe:12371866,a:{ciel:[8363204,15321536,16508620],brume:15981771,soleil:16773583,cs:4995624,amb:[14271412,11119816,13222594,9404308,12562621,11774402],sx:.3},b:{ciel:[6267862,12574958,16643036],brume:15265774,soleil:16776168,cs:4470824,amb:[14470584,10729171,13027788,10130596,12369354,11449548],sx:-.25}},{encre:"#1f4a45",clair:"#fdfbef",coupole:"pointe",joint:.45,nuages:.8,poussiere:16765916,monument:"arche",jardin:1,pierre:15986396,dalle:16249567,cote:13620154,filet:7319186,or:14855498,toit:4166788,toit2:5679252,creux:5204584,lum:16769434,mosaique:6272413,mob:15771794,mobCote:14057326,accent:14712692,bois:8018504,tissu:14712692,eau:6538180,feuille:[4165475,7320938,11063420],fleur:[16229300,16777215,16764779,15232892],roc:[11115140,7174784],herbe:8239976,a:{ciel:[5220264,11459782,16642255],brume:14216406,soleil:16774866,cs:4472100,amb:[14012334,9681334,12765618,8231568,11583406,10468536],sx:-.3},b:{ciel:[5078960,15776180,16769208],brume:16043968,soleil:16769968,cs:5125667,amb:[14729124,10134208,13024692,9076888,12757931,11117759],sx:.28}},{encre:"#5a2a34",clair:"#fff3dc",coupole:"bulbe",joint:1,nuages:.55,poussiere:16768922,monument:"pyramide",sable:1,pierre:15781270,dalle:16243366,cote:14394732,filet:3120280,or:15774014,toit:2857624,toit2:4699051,creux:6961738,lum:16765562,mosaique:3517092,mob:8376260,mobCote:4169628,accent:3120280,bois:9068355,tissu:12075582,eau:5226685,feuille:[6263376,9417820,12176503],fleur:[14247999,16238171,16773328],roc:[13209438,9394776],herbe:13215848,a:{ciel:[3118008,11132112,16507828],brume:15981746,soleil:16776162,cs:4733730,amb:[14860952,10850214,12891808,10121064,12623768,11113119],sx:.32},b:{ciel:[3811942,14245994,16364650],brume:14844010,soleil:16765066,cs:6042656,amb:[15247756,8023976,11704744,8212340,11567258,9402534],sx:-.3}}],zb=Ud.length;function ru(i,e=0){let t=Ud[i],n={...t,m:i,t:e};for(let s in t)typeof t[s]=="number"&&t[s]>255&&(n[s]=qt(t[s]));for(let s of["feuille","fleur","roc"])n[s]=t[s].map(qt);return n.ciel=t.a.ciel.map((s,r)=>ct(s,t.b.ciel[r],e)),n.brume=ct(t.a.brume,t.b.brume,e),n.soleil=ct(t.a.soleil,t.b.soleil,e),n.cs=ct(t.a.cs,t.b.cs,e),n.amb=t.a.amb.map((s,r)=>ct(s,t.b.amb[r],e)),n.haut=n.ciel[0][0]*.3+n.ciel[0][1]*.59+n.ciel[0][2]*.11<.44?t.clair:t.encre,n.sx=t.a.sx+(t.b.sx-t.a.sx)*e,n}var fl=[{niveaux:[{v:2,p:[{id:"A",at:[0,0,0],t:"S e3 @a:e",a:[["tour",0,-.5,0,2.1],["colonne",1,-.5,0,1.4],["tour",0,0,1,3.1],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",0,0,-1,3],["pavillon",0,0,-1]]},{id:"B",t:"@b:w e2 X:w",col:["A.a",0,4,"b"],a:[["tour",0,-.5,0,4.1],["tour",1,-.5,0,1.8],["tour",1,0,-1,5.3],["tourelle",1,0,-1,1.1],["tour",3,0,0,4.8],["cypres",3,0,0,1.4],["tour",0,0,1,2],["lanterne",0,0,1],["banniere",0,-.02,0,{c:"n",l:.7}],["vigne",2,-.03,0,{c:"n",l:.6}]]}]},{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["tour",1,-.5,0,3.3],["colonne",0,-.5,0,3.1],["tour",0,0,-1,2.1],["cypres",0,0,-1,1.6],["fleurs",0,0,-1,10],["tour",1,0,-1,4.8],["dome",1,0,-1,{r:.45}],["banniere",3,-1.02,0,{c:"s",l:1}]]},{id:"B",t:"@a:w e1 n1 @b:n",col:["A.b",0,2,"a"],a:[["tour",1,-.5,0,3],["colonne",1,-.5,-1,2],["tour",2,0,0,2.8],["vasque",2,0,0],["fleurs",2,0,0,10],["tour",2,0,-1,4.2],["tourelle",2,0,-1,1.2]]},{id:"C",t:"@a:s n1 X:s",col:["B.b",4,2,"a"],a:[["colonne",0,-.5,0,4.4],["colonne",0,-.5,-1,1.3],["tour",0,0,-2,3.1],["statue",0,0,-2,1.8],["fleurs",0,0,-2,10],["tour",1,0,-1,3.5],["cypres",1,0,-1,1.9],["fleurs",1,0,-1,10],["tour",1,0,0,2],["tourelle",1,0,0,1.3],["vigne",0,-.03,0,{c:"w",l:.7}],["banniere",0,-.02,-1,{c:"w",l:.8}]]}]},{v:4,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["tour",3,-1.5,0,2.7],["colonne",0,-.5,0,4.2],["tour",3,-1,-1,3.3],["cypres",3,-1,-1,1.2],["fleurs",3,-1,-1,10],["tour",3,-1,1,4.3],["cypres",3,-1,1,1.3],["fleurs",3,-1,1,10],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 n-1 n1 @b:n",col:["A.b",0,2,"a"],a:[["tour",1,-1.5,-2,2.8],["colonne",1,-.5,0,2.4],["tour",2,0,0,2.8],["jarre",2,0,0],["fleurs",2,0,0,10],["tour",0,0,1,1.6],["lanterne",0,0,1],["banniere",0,-.02,0,{c:"n",l:.6}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:s n1 w-1 w1 @b:w",col:["B.b",6,2,"a"],a:[["colonne",0,-.5,-1,5.1],["colonne",0,-.5,0,4.8],["tour",-2,-1,0,4.5],["cypres",-2,-1,0,1.5],["fleurs",-2,-1,0,10],["tour",-1,0,0,3.9],["vasque",-1,0,0],["fleurs",-1,0,0,10]]},{id:"D",t:"@a:e w1 X:e",col:["C.b",2,4,"a"],a:[["tour",-1,-.5,0,2.5],["tour",0,-.5,0,1.8],["tour",0,0,-1,3.1],["cypres",0,0,-1,1.7],["tour",-1,0,-1,3.3],["statue",-1,0,-1,1.3],["tour",-2,0,0,2.9],["lanterne",-2,0,0]]}]},{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,2.5],["tour",0,-.5,0,1.6],["tour",2,0,1,2.2],["vasque",2,0,1],["tour",1,0,1,4.7],["vasque",1,0,1],["fleurs",1,0,1,10],["vigne",0,-.03,0,{c:"w",l:.8}]]},{id:"B",t:"@a:w e1 n+2 n1 @b:n",col:["A.b",4,-2,"a"],a:[["colonne",0,-.5,0,4.8],["tour",1,-.5,0,4.3],["tour",2,2,-3,2],["tourelle",2,2,-3,1],["tour",1,0,1,4.9],["cypres",1,0,1,1.7]]},{id:"C",t:"@a:s n1 w+2 w1 @b:w",col:["B.b",2,-2,"a"],a:[["colonne",0,-.5,0,3.9],["tour",0,-.5,-1,5.1],["tour",1,0,-1,3.5],["cypres",1,0,-1,1.8],["tour",0,0,-2,5],["tourelle",0,0,-2,1.2]]},{id:"D",t:"@a:e w1 X:e",col:["C.b",6,-3,"a"],a:[["tour",-1,-.5,0,3.5],["tour",0,-.5,0,3.3],["tour",0,0,1,3.8],["cypres",0,0,1,1.5],["tour",0,0,-1,4.7],["cypres",0,0,-1,1.5],["tour",-1,0,-1,4.4],["tourelle",-1,0,-1,2.6]]}]},{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 e+1 e1 @b:e",a:[["colonne",0,-.5,0,1.8],["tour",1,-.5,0,3.6],["tour",1,0,1,2],["cypres",1,0,1,1.3],["fleurs",1,0,1,10],["tour",0,0,-1,4.8],["statue",0,0,-1,1.5],["fleurs",0,0,-1,10]]},{id:"B",t:"@a:w e2 s+1 s1 @b:s",col:["A.b",1,-3,"a"],a:[["colonne",2,.5,2,1.7],["tour",1,-.5,0,1.5],["tour",2,0,-1,2.8],["cypres",2,0,-1,1.5],["fleurs",2,0,-1,10],["tour",3,1,2,.9],["lanterne",3,1,2],["vigne",0,-.03,0,{c:"s",l:1}],["banniere",1,-.02,0,{c:"s",l:.8}],["banniere",1,-.02,0,{c:"n",l:.9}],["banniere",2,-.02,0,{c:"e",l:.9}]]},{id:"C",t:"@a:n s1 ( e2 @b:e ) w1 @c:w",col:["B.b",6,-3,"a"],a:[["colonne",2,-.5,1,4.7],["colonne",1,-.5,1,4],["tour",1,0,0,1.1],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",-1,0,2,5],["dome",-1,0,2,{r:.45}],["banniere",2,-.02,1,{c:"s",l:.8}]]},{id:"D",t:"@a:w e2 n1 @b:n",col:["C.b",5,2,"a"],a:[["colonne",1,-.5,0,1.7],["tour",2,-.5,0,3.2],["tour",1,0,1,3.1],["cypres",1,0,1,1.8],["fleurs",1,0,1,10],["tour",1,0,-1,1.9],["jarre",1,0,-1],["banniere",2,-.02,-1,{c:"e",l:1}]]},{id:"E",t:"@a:s n1 X:s",col:["D.b",0,-2,"a"],a:[["colonne",0,-.5,0,4.3],["tour",0,-.5,-1,1.6],["tour",1,0,0,4.5],["statue",1,0,0,1.7],["fleurs",1,0,0,10],["tour",-1,0,-1,1.9],["jarre",-1,0,-1],["fleurs",-1,0,-1,10],["tour",1,0,-1,3.1],["tourelle",1,0,-1,2.1]]}]},{v:6,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["tour",3,-.5,0,1.4],["tour",2,-.5,0,2.8],["tour",2,0,1,1.3],["pavillon",2,0,1],["tour",0,0,-1,2.1],["jarre",0,0,-1],["fleurs",0,0,-1,10],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 s+2 s1 @b:s",col:["A.b",5,-3,"a"],a:[["tour",1,1.5,3,3.2],["colonne",1,-.5,0,4.4],["tour",0,0,-1,4],["jarre",0,0,-1],["fleurs",0,0,-1,10],["tour",2,0,0,4.5],["cypres",2,0,0,1.6],["banniere",0,-.02,0,{c:"s",l:.7}],["banniere",1,1.98,3,{c:"e",l:.9}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s1 ( e1 @b:e ) w1 @c:w",col:["B.b",3,3,"a"],a:[["colonne",0,-.5,1,2.2],["tour",0,-.5,0,3.8],["tour",-1,0,0,4.9],["cypres",-1,0,0,1.3],["fleurs",-1,0,0,10],["tour",1,0,0,3.7],["lanterne",1,0,0]]},{id:"D",t:"@a:e w1 n-1 n1 @b:n",col:["C.c",0,-2,"a"],a:[["colonne",-1,-.5,0,1.8],["tour",0,-.5,0,2.3],["tour",-2,-1,-2,4.3],["lanterne",-2,-1,-2],["tour",0,-1,-2,.8],["vasque",0,-1,-2],["roc",-1,-.58,0,{r:1.7,l:2.8}]]},{id:"E",t:"@a:s n1 e2 X:e",col:["D.b",7,5,"a"],a:[["tour",0,-.5,-1,1.4],["tour",0,-.5,0,3.8],["tour",0,0,-2,2.1],["dome",0,0,-2,{r:.45}],["tour",-1,0,0,4.8],["pavillon",-1,0,0],["tour",2,0,0,2],["cypres",2,0,0,1.6],["fleurs",2,0,0,10],["banniere",1,-.02,-1,{c:"s",l:.6}]]}]},{v:7,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",3,-.5,0,4.9],["tour",2,-.5,0,3.4],["tour",3,0,-1,2.9],["cypres",3,0,-1,1.7],["fleurs",3,0,-1,10],["tour",0,0,1,2.1],["tourelle",0,0,1,2.3],["banniere",0,-.02,0,{c:"n",l:.8}],["vigne",2,-.03,0,{c:"n",l:.5}]]},{id:"B",t:"@a:w e2 n+2 n1 @b:n",col:["A.b",1,2,"a"],a:[["tour",0,-.5,0,3.1],["tour",2,-.5,0,2],["tour",1,0,-1,2.2],["tourelle",1,0,-1,2],["tour",2,0,1,2],["dome",2,0,1,{r:.45}],["banniere",2,1.98,-3,{c:"e",l:.9}]]},{id:"C",t:"@a:s n1 w+2 w1 @b:w",col:["B.b",3,2,"a"],a:[["colonne",-3,1.5,-1,1.6],["colonne",0,-.5,-1,1.4],["tour",0,0,-2,3.5],["pavillon",0,0,-2],["tour",1,0,0,2.3],["tourelle",1,0,0,2.3],["banniere",0,-.02,-1,{c:"e",l:.7}]]},{id:"D",t:"@a:e w1 ( s+1 s1 @b:s ) n2 @c:n",col:["C.b",5,-4,"a"],a:[["tour",-1,-.5,-2,5.2],["tour",-1,.5,2,5],["tour",0,0,-1,2.3],["jarre",0,0,-1],["tour",-2,1,2,2.8],["lanterne",-2,1,2],["banniere",-1,-.02,-2,{c:"e",l:.8}]]},{id:"E",t:"@a:n s1 ( e+1 e1 @b:e ) w2 @c:w",col:["D.b",3,-3,"a"],a:[["colonne",0,-.5,0,2.8],["colonne",-2,-.5,1,4.7],["tour",-1,0,0,1.8],["jarre",-1,0,0],["tour",2,1,2,1.6],["pavillon",2,1,2]]},{id:"F",t:"@a:e w1 X:e",col:["E.c",5,4,"a"],a:[["colonne",-1,-.5,0,2.1],["tour",-1,0,-1,1.5],["tourelle",-1,0,-1,2],["tour",-2,0,0,3.4],["cypres",-2,0,0,1.8],["tour",-1,0,1,5.2],["lanterne",-1,0,1]]}]},{v:5,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",1,-.5,0,2.7],["tour",2,-.5,0,1.7],["tour",2,0,1,1.1],["lanterne",2,0,1],["tour",-1,0,0,1.4],["cypres",-1,0,0,1.4],["banniere",0,-.02,0,{c:"n",l:.9}]]},{id:"B",t:"@a:w e1 ( n1 @b:n ) s1 @c:s",col:["A.b",1,-3,"a"],a:[["tour",1,-.5,-1,3.7],["tour",1,-.5,1,3.9],["tour",0,0,-1,4.1],["jarre",0,0,-1],["fleurs",0,0,-1,10],["tour",2,0,-1,3.8],["vasque",2,0,-1],["fleurs",2,0,-1,10],["roc",1,-.58,-1,{r:1.4,l:2.2}]]},{id:"C",t:"@a:s n1 w+2 w1 @b:w",col:["B.b",0,-2,"a"],a:[["colonne",-3,1.5,-1,1.4],["colonne",0,-.5,-1,4.1],["tour",-3,2,0,2.4],["jarre",-3,2,0],["tour",0,0,-2,2],["pavillon",0,0,-2],["banniere",0,-.02,0,{c:"w",l:.6}]]},{id:"D",t:"@a:e w1 ( s1 @b:s ) n1 @c:n",col:["C.b",1,3,"a"],a:[["tour",-1,-.5,0,2.5],["tour",0,-.5,0,4.4],["tour",0,0,1,3.2],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",0,0,-1,3],["jarre",0,0,-1],["fleurs",0,0,-1,10]]},{id:"E",t:"@a:s n1 w2 X:w",col:["D.c",7,5,"a"],a:[["colonne",0,-.5,0,3.4],["tour",0,-.5,-1,2.6],["tour",-2,0,-2,2],["jarre",-2,0,-2],["fleurs",-2,0,-2,10],["tour",-1,0,0,3.9],["cypres",-1,0,0,1.3],["fleurs",-1,0,0,10],["tour",0,0,-2,3.5],["vasque",0,0,-2],["fleurs",0,0,-2,10],["banniere",-1,-.02,-1,{c:"n",l:.9}]]}]},{v:4,p:[{id:"A",at:[0,0,0],t:"S e1 n3 @b:n",a:[["tour",1,-.5,-1,5],["colonne",1,-.5,-2,3.4],["tour",2,0,-3,3.1],["tourelle",2,0,-3,2.1],["tour",2,0,-1,2.3],["cypres",2,0,-1,1.5],["fleurs",2,0,-1,10]]},{id:"B",t:"@a:s n1 ( w1 @c:w ) n2 @b:n",col:["A.b",2,-2,"a"],a:[["colonne",0,-.5,-2,4.2],["colonne",0,-.5,-1,4],["tour",-1,0,-2,1.6],["jarre",-1,0,-2],["fleurs",-1,0,-2,10],["tour",1,0,-2,5.4],["statue",1,0,-2,1.5],["fleurs",1,0,-2,10],["roc",-1,-.58,-1,{r:1.4,l:2.2}]]},{id:"C",t:"@a:e w1 ( s1 @b:s ) n1 @c:n",col:["B.c",6,-2,"a"],a:[["tour",-1,-.5,0,5.1],["tour",-1,-.5,1,2.5],["tour",-2,0,0,4.6],["tourelle",-2,0,0,1.8],["tour",0,0,-1,4.5],["jarre",0,0,-1],["banniere",0,-.02,0,{c:"s",l:.8}],["vigne",-1,-.03,-1,{c:"w",l:.6}]]},{id:"D",t:"@a:s n2 w+2 w1 @b:w",col:["C.c",7,5,"a"],a:[["colonne",-3,1.5,-2,1],["colonne",0,-.5,0,1.5],["tour",1,0,0,3.8],["vasque",1,0,0],["tour",-1,0,0,1.5],["tourelle",-1,0,0,1.3]]},{id:"E",t:"@a:e w2 s+1 s1 @b:s",col:["D.b",6,-2,"a"],a:[["colonne",-2,.5,2,2.1],["tour",-2,-.5,0,2.7],["tour",0,0,1,2.9],["dome",0,0,1,{r:.45}],["tour",-1,1,2,3.5],["cypres",-1,1,2,1.8],["banniere",-1,-.02,0,{c:"s",l:.8}]]},{id:"F",t:"@a:n s1 s+1 s1 X:n",col:["E.b",3,-3,"a"],a:[["tour",0,-.5,1,1.9],["tour",0,-.5,0,1.4],["tour",-1,1,3,1.7],["pavillon",-1,1,3],["tour",1,0,0,3.3],["cypres",1,0,0,1.2],["fleurs",1,0,0,10],["tour",-1,0,0,1.4],["vasque",-1,0,0],["fleurs",-1,0,0,10],["banniere",0,-.02,1,{c:"w",l:.8}]]}]},{v:6,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,4],["colonne",1,-.5,0,1.7],["tour",2,0,-1,4.6],["lanterne",2,0,-1],["tour",-1,0,0,1.5],["cypres",-1,0,0,1.7],["fleurs",-1,0,0,10],["banniere",2,-.02,0,{c:"s",l:.8}]]},{id:"B",t:"@a:w e2 n-1 n1 @b:n",col:["A.b",2,-2,"a"],a:[["tour",2,-1.5,-2,4.1],["colonne",0,-.5,0,3.5],["tour",1,-1,-2,1.7],["pavillon",1,-1,-2],["tour",2,0,1,5],["cypres",2,0,1,1.7],["banniere",0,-.02,0,{c:"n",l:1}]]},{id:"C",t:"@a:s n1 w-1 w1 @b:w",col:["B.b",4,3,"a"],a:[["colonne",-2,-1.5,-1,3.9],["colonne",0,-.5,-1,2.4],["tour",1,0,-1,3.3],["pavillon",1,0,-1],["tour",0,0,-2,1.8],["dome",0,0,-2,{r:.45}],["banniere",-2,-1.02,-1,{c:"s",l:.9}]]},{id:"D",t:"@a:e w1 ( s+1 s1 @b:s ) n1 @c:n",col:["C.b",1,2,"a"],a:[["colonne",0,-.5,0,3.9],["colonne",-1,-.5,0,3.8],["tour",0,1,2,.6],["vasque",0,1,2],["fleurs",0,1,2,10],["tour",0,0,-1,2.9],["jarre",0,0,-1],["fleurs",0,0,-1,10],["roc",-1,.42000000000000004,2,{r:1.4,l:2.2}]]},{id:"E",t:"@a:n s1 ( e1 @b:e ) w1 @c:w",col:["D.b",0,3,"a"],a:[["colonne",0,-.5,1,2.3],["tour",-1,-.5,1,1.8],["tour",-1,0,0,.5],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",1,0,2,1.9],["cypres",1,0,2,1.3],["fleurs",1,0,2,10]]},{id:"F",t:"@a:w e1 ( n1 @b:n ) ( s1 @c:s ) e1 @d:e",col:["E.b",1,-3,"a"],a:[["colonne",1,-.5,-1,2.2],["tour",1,-.5,0,.9],["tour",2,0,1,2.4],["dome",2,0,1,{r:.45}],["tour",0,0,1,1.3],["vasque",0,0,1],["banniere",1,-.02,-1,{c:"e",l:1}]]},{id:"G",t:"@a:s n1 X:s",col:["F.b",4,3,"a"],a:[["colonne",0,-.5,0,2.6],["colonne",0,-.5,-1,1.1],["tour",-1,0,-1,1.2],["vasque",-1,0,-1],["tour",1,0,0,2.2],["statue",1,0,0,1.5],["fleurs",1,0,0,10],["tour",1,0,-1,.6],["vasque",1,0,-1],["fleurs",1,0,-1,10]]}]}]},{niveaux:[{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",0,-.5,0,1.6],["colonne",1,-.5,0,5.2],["tour",1,0,1,2.4],["vasque",1,0,1],["fleurs",1,0,1,10],["tour",2,0,-1,4],["cypres",2,0,-1,1.7],["fleurs",2,0,-1,10],["tour",0,0,-1,2.3],["pavillon",0,0,-1],["vigne",0,-.03,0,{c:"s",l:.9}],["vigne",1,-.03,0,{c:"n",l:.9}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["A.b",0,0,"a",0],a:[]},{id:"C",t:"@a:w e1 n1 X:s",col:["B.b",7,3,"a",null,0],a:[["colonne",0,-.5,0,1.5],["tour",1,-.5,0,2],["tour",0,0,1,1.8],["arbre",0,0,1,{l:1.6,f:0}],["tour",0,0,-1,2.5],["vasque",0,0,-1],["tour",1,0,1,1.3],["vasque",1,0,1],["vigne",1,-.03,0,{c:"e",l:1.2}],["roc",1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:1}}},{v:3,p:[{id:"A",at:[0,0,0],t:"S e2 s3 @b:s",a:[["tour",2,-.5,3,2.7],["tour",1,-.5,0,2.7],["tour",2,-.5,0,3.6],["tour",3,0,3,1.4],["buisson",3,0,3],["tour",2,0,-1,3.2],["cypres",2,0,-1,1.6],["tour",-1,0,0,2.1],["vasque",-1,0,0],["fleurs",-1,0,0,10],["vigne",2,-.03,0,{c:"e",l:.7}],["vigne",2,-.03,1,{c:"e",l:.5}],["vigne",2,-.03,1,{c:"w",l:.9}],["roc",2,-.58,1,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["A.b",7,3,"a",1],a:[]},{id:"C",t:"@a:e w3 @b:w",col:["B.b",5,3,"a",null,2],a:[["colonne",-2,-.5,0,1.4],["tour",0,-.5,0,4],["tour",-1,0,1,3.4],["arbre",-1,0,1,{l:1.5,f:1}],["fleurs",-1,0,1,10],["tour",-2,0,-1,3],["vasque",-2,0,-1],["fleurs",-2,0,-1,10],["tour",-2,0,1,3.2],["pavillon",-2,0,1],["roc",-2,-.58,0,{r:1.7,l:2.8}]]},{id:"D",t:"@a:e w1 n1 X:n",col:["C.b",5,-3,"a"],a:[["colonne",0,-.5,0,2.8],["colonne",-1,-.5,0,5],["tour",-1,0,1,1.3],["statue",-1,0,1,1.7],["tour",-2,0,0,2.2],["arbre",-2,0,0,{l:1.5,f:0}],["tour",-2,0,-1,3.4],["vasque",-2,0,-1],["fleurs",-2,0,-1,10],["vigne",-1,-.03,-1,{c:"n",l:.7}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:3}}},{v:6,p:[{id:"A",at:[0,0,0],t:"S e1 e-2 e1 @b:e",a:[["tour",1,-.5,0,3.3],["tour",4,-2.5,0,4.3],["tour",0,0,-1,3.6],["arbre",0,0,-1,{l:1.9,f:3}],["fleurs",0,0,-1,10],["tour",4,-2,-1,.8],["vasque",4,-2,-1],["fleurs",4,-2,-1,10],["tour",-1,0,0,4.5],["vasque",-1,0,0],["fleurs",-1,0,0,10],["vigne",0,-.03,0,{c:"s",l:.7}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 @b:e",col:["A.b",5,5,"a"],a:[["colonne",0,-.5,0,5],["colonne",2,-.5,0,3.4],["tour",1,0,-1,1.3],["vasque",1,0,-1],["fleurs",1,0,-1,10],["tour",0,0,-1,5.2],["vasque",0,0,-1],["tour",0,0,1,3],["vasque",0,0,1],["fleurs",0,0,1,10],["roc",1,-.58,0,{r:1.4,l:2.2}]]},{id:"C",g:"a",d:[2,0,0],t:"@a:w e1 s1 @b:s",col:["B.b",5,-3,"a",1],a:[]},{id:"D",t:"@a:n s1 w2 @b:w",col:["C.b",2,3,"a",null,2],a:[["colonne",-2,-.5,1,2.6],["colonne",0,-.5,1,2.3],["tour",-2,0,0,4.8],["vasque",-2,0,0],["fleurs",-2,0,0,10],["tour",1,0,0,4.6],["pavillon",1,0,0],["tour",-1,0,0,1.5],["vasque",-1,0,0]]},{id:"E",t:"@a:e w1 X:e",col:["D.b",4,2,"a"],a:[["colonne",0,-.5,0,4.3],["colonne",-1,-.5,0,1.9],["tour",-1,0,-1,1.3],["vasque",-1,0,-1],["fleurs",-1,0,-1,10],["tour",-2,0,0,2.3],["vasque",-2,0,0],["fleurs",-2,0,0,10],["tour",0,0,1,4.2],["pavillon",0,0,1],["vigne",0,-.03,0,{c:"n",l:.7}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:3,s0:0}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",2,-.5,0,1.8],["tour",3,-.5,0,2.9],["tour",1,0,-1,1.3],["cypres",1,0,-1,1.4],["fleurs",1,0,-1,10],["tour",0,0,1,3.6],["pavillon",0,0,1],["vigne",1,-.03,0,{c:"s",l:1.1}],["vigne",2,-.03,0,{c:"n",l:1.2}],["vigne",3,-.03,0,{c:"n",l:1.2}]]},{id:"B",t:"@a:w e1 n3 @b:n",col:["A.b",4,-2,"a"],a:[["tour",1,-.5,-1,3.1],["tour",1,-.5,-3,2],["tour",1,0,1,2.2],["cypres",1,0,1,1.6],["fleurs",1,0,1,10],["tour",2,0,-1,.8],["vasque",2,0,-1],["vigne",1,-.03,-3,{c:"e",l:.6}],["vigne",1,-.03,-3,{c:"w",l:1.2}],["roc",1,-.58,-1,{r:1.7,l:2.8}]]},{id:"C",g:"a",r:[0,1],t:"@a:n s1 w1 @b:w",col:["B.b",4,2,"a",2],a:[]},{id:"D",t:"@a:e w2 ( s2 @b:s ) n1 @c:n",col:["C.b",1,5,"a",null,0],a:[["tour",0,-.5,0,2.7],["tour",-1,-.5,0,1],["colonne",-2,-.5,-1,1.8],["tour",-3,0,1,2.9],["pavillon",-3,0,1],["tour",-1,0,2,.9],["buisson",-1,0,2],["vigne",0,-.03,0,{c:"s",l:.7}],["vigne",-1,-.03,0,{c:"n",l:.7}],["vigne",-2,-.03,1,{c:"e",l:.9}],["roc",-2,-.58,1,{r:1.4,l:2.2}]]},{id:"E",t:"@a:s n3 w1 @b:w",col:["D.c",3,-2,"a"],a:[["colonne",0,-.5,-2,2.7],["colonne",-1,-.5,-3,4.5],["tour",-1,0,-2,1.8],["vasque",-1,0,-2],["tour",1,0,-3,.5],["arbre",1,0,-3,{l:1.1,f:1}],["fleurs",1,0,-3,10],["vigne",0,-.03,-2,{c:"e",l:.5}]]},{id:"F",t:"@a:e w1 s1 X:s",col:["E.b",5,-2,"a"],a:[["colonne",0,-.5,0,3.6],["tour",-1,-.5,0,1.9],["tour",0,0,1,2.3],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",-2,0,0,4.7],["pavillon",-2,0,0],["tour",-2,0,1,2.2],["arbre",-2,0,1,{l:1.4,f:1}],["fleurs",-2,0,1,10],["vigne",0,-.03,0,{c:"n",l:1}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:2}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,2.1],["tour",1,-.5,0,1.7],["tour",2,0,-1,3.2],["arbre",2,0,-1,{l:1.9,f:0}],["fleurs",2,0,-1,10],["tour",0,0,1,2.7],["pavillon",0,0,1],["tour",-1,0,0,2.9],["arbre",-1,0,0,{l:1.8,f:0}],["vigne",1,-.03,0,{c:"s",l:.5}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 ( n2 @c:n ) e1 @b:e",col:["A.b",1,-4,"a"],a:[["colonne",2,-.5,0,4.7],["colonne",1,-.5,-2,3.7],["tour",1,0,1,2.5],["vasque",1,0,1],["fleurs",1,0,1,10],["tour",2,0,1,4.8],["buisson",2,0,1],["tour",2,0,-1,3],["vasque",2,0,-1],["fleurs",2,0,-1,10],["vigne",1,-.03,-2,{c:"e",l:1}],["roc",1,-.58,-1,{r:1.7,l:2.8}]]},{id:"C",t:"@a:s n1 w1 o:p=1",col:["B.c",3,4,"a"],a:[["colonne",0,-.5,0,4],["colonne",0,-.5,-1,1.5],["tour",-1,0,-2,4.5],["arbre",-1,0,-2,{l:1.8,f:1}],["tour",1,0,0,5.3],["arbre",1,0,0,{l:1.7,f:0}],["tour",0,0,-2,5.3],["pavillon",0,0,-2],["vigne",-1,-.03,-1,{c:"s",l:1.2}],["roc",0,-.58,-1,{r:1.7,l:2.8}]]},{id:"D",g:"p",d:[1,0,0],t:"@a:w e1 n1 @b:n",col:["B.b",2,0,"a",0],a:[]},{id:"E",t:"@a:s n1 X:s",col:["D.b",3,4,"a",null,1],a:[["tour",0,-.5,0,1.2],["tour",0,-.5,-1,2.5],["tour",-1,0,-1,1.5],["cypres",-1,0,-1,1.3],["tour",-1,0,0,.7],["buisson",-1,0,0],["tour",0,0,-2,3.4],["vasque",0,0,-2],["fleurs",0,0,-2,10],["roc",0,-.58,-1,{r:1.4,l:2.2}]]}],g:{p:{n:2,s0:0,libre:!1}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",0,-.5,0,1.9],["colonne",2,-.5,0,4.3],["tour",-1,0,0,1.6],["arbre",-1,0,0,{l:1.4,f:0}],["fleurs",-1,0,0,10],["tour",0,0,-1,2.4],["arbre",0,0,-1,{l:1.7,f:1}],["fleurs",0,0,-1,10],["vigne",1,-.03,0,{c:"n",l:.5}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 ( n2 @b:n ) s1 @c:s",col:["A.b",5,-5,"a"],a:[["colonne",1,-.5,1,5.1],["tour",1,-.5,-2,3.4],["tour",0,0,-1,1],["vasque",0,0,-1],["fleurs",0,0,-1,10],["tour",2,0,1,1.7],["pavillon",2,0,1],["vigne",1,-.03,1,{c:"w",l:1.1}],["roc",1,-.58,-1,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s2 w-1 w1 @b:w",col:["B.c",3,4,"a"],a:[["tour",0,-.5,0,4.6],["colonne",0,-.5,1,1.2],["tour",-2,-1,1,1.9],["tourelle",-2,-1,1,1.4],["tour",1,0,0,1.4],["arbre",1,0,0,{l:1.8,f:0}],["fleurs",1,0,0,10],["vigne",0,-.03,1,{c:"e",l:1}],["vigne",0,-.03,2,{c:"e",l:1.1}]]},{id:"D",g:"a",d:[0,0,2],t:"@a:e w1 n1 @b:n",col:["C.b",1,-5,"a",0],a:[]},{id:"E",t:"@a:s n2 w-2 w1 @b:w",col:["D.b",7,5,"a",null,1],a:[["tour",-3,-2.5,-2,4.7],["colonne",0,-.5,-1,3.6],["tour",1,0,-1,3.2],["vasque",1,0,-1],["tour",-3,-2,-3,4.7],["arbre",-3,-2,-3,{l:1.5,f:0}],["fleurs",-3,-2,-3,10],["vigne",0,-.03,-2,{c:"e",l:1.1}]]},{id:"F",t:"@a:e w2 X:e",col:["E.b",1,4,"a"],a:[["tour",0,-.5,0,2.5],["colonne",-1,-.5,0,1.1],["tour",0,0,1,1.3],["buisson",0,0,1],["tour",0,0,-1,1.7],["buisson",0,0,-1],["tour",-2,0,1,5.4],["arbre",-2,0,1,{l:1.6,f:0}],["fleurs",-2,0,1,10]]}],g:{a:{n:3,s0:1}}},{v:1,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["colonne",0,-.5,0,4.7],["tour",1,-.5,0,5.1],["tour",-1,0,0,4.6],["pavillon",-1,0,0],["tour",0,0,-1,1.6],["arbre",0,0,-1,{l:1.8,f:0}],["fleurs",0,0,-1,10],["tour",1,0,-1,3],["arbre",1,0,-1,{l:1.9,f:0}],["fleurs",1,0,-1,10],["vigne",0,-.03,0,{c:"s",l:1.1}],["roc",1,-.58,0,{r:1.4,l:2.2}]]},{id:"B",t:"@a:w e2 s-1 s1 @b:s",col:["A.b",5,2,"a"],a:[["tour",2,-1.5,2,1.4],["colonne",2,-.5,0,2.8],["tour",1,-1,2,2.9],["buisson",1,-1,2],["tour",0,0,1,4.7],["cypres",0,0,1,1.6],["fleurs",0,0,1,10],["tour",0,0,-1,4.4],["buisson",0,0,-1],["vigne",1,-.03,0,{c:"s",l:.7}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s2 w+1 w1 @b:w",col:["B.b",0,2,"a"],a:[["tour",0,-.5,0,2.9],["colonne",0,-.5,1,4.4],["tour",-2,1,3,1.6],["vasque",-2,1,3],["fleurs",-2,1,3,10],["tour",1,0,0,2.1],["buisson",1,0,0],["tour",-1,0,0,4.1],["vasque",-1,0,0],["fleurs",-1,0,0,10],["vigne",0,-.03,2,{c:"s",l:1}],["roc",0,-.58,2,{r:1.7,l:2.8}]]},{id:"D",g:"a",r:[0,-1],t:"@a:s n2 @b:n",col:["C.b",7,-3,"a",3],a:[]},{id:"E",t:"@a:s n1 n+1 n1 X:s",col:["D.b",3,-3,"a",null,0],a:[["colonne",0,.5,-3,3.5],["colonne",0,-.5,0,1.7],["tour",-1,0,0,2.1],["vasque",-1,0,0],["tour",-1,1,-3,2.4],["vasque",-1,1,-3],["tour",-1,0,-1,1.6],["buisson",-1,0,-1],["vigne",0,-.03,-1,{c:"e",l:.8}],["vigne",0,.97,-3,{c:"e",l:1.1}],["roc",0,-.58,-1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:0}}},{v:3,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,4.4],["tour",1,-.5,0,4.8],["tour",-1,0,0,2.9],["buisson",-1,0,0],["tour",0,0,-1,2.9],["buisson",0,0,-1],["vigne",2,-.03,0,{c:"n",l:.7}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 ( n+1 n1 @b:n ) s1 @c:s",col:["A.b",1,2,"a"],a:[["colonne",1,.5,-2,4.1],["colonne",0,-.5,0,4.4],["tour",2,1,-2,1.6],["buisson",2,1,-2],["tour",2,0,0,3.3],["arbre",2,0,0,{l:1.9,f:2}],["fleurs",2,0,0,10],["vigne",0,-.03,0,{c:"s",l:.6}],["vigne",1,-.03,1,{c:"w",l:.6}],["roc",1,.42000000000000004,-2,{r:1.4,l:2.2}]]},{id:"C",t:"@a:s n2 ( w2 @b:w ) e1 @c:e",col:["B.b",2,-2,"a"],a:[["colonne",0,-.5,0,3.8],["tour",-1,-.5,-2,2.1],["tour",1,-.5,-2,2.3],["tour",1,0,-1,.9],["vasque",1,0,-1],["fleurs",1,0,-1,10],["tour",-1,0,-3,1.6],["pavillon",-1,0,-3],["vigne",0,-.03,-2,{c:"n",l:.9}],["vigne",-2,-.03,-2,{c:"n",l:.6}],["roc",-1,-.58,-2,{r:1.7,l:2.8}]]},{id:"D",t:"@a:w e1 n1 o:p=0",col:["C.c",1,3,"a"],a:[["colonne",0,-.5,0,1.5],["tour",1,-.5,0,3.9],["tour",0,0,1,2],["buisson",0,0,1],["tour",2,0,-1,1.2],["arbre",2,0,-1,{l:1.9,f:0}],["fleurs",2,0,-1,10],["vigne",0,-.03,0,{c:"n",l:1.3}],["vigne",1,-.03,0,{c:"e",l:.8}],["vigne",1,-.03,0,{c:"s",l:.5}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"E",g:"p",d:[0,0,-1],t:"@a:e w1 s1 @b:s",col:["C.b",3,0,"a",1],a:[]},{id:"F",t:"@a:n s1 X:n",col:["E.b",3,-5,"a",null,0],a:[["colonne",0,-.5,1,3.5],["tour",0,-.5,0,2.3],["tour",-1,0,1,1.7],["vasque",-1,0,1],["fleurs",-1,0,1,10],["tour",0,0,2,3.3],["statue",0,0,2,1.5],["tour",1,0,1,4.3],["pavillon",1,0,1],["vigne",0,-.03,0,{c:"w",l:.6}],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{p:{n:2,s0:1,libre:!1}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 s1 @b:s",a:[["colonne",1,-.5,0,3.3],["colonne",1,-.5,1,4.3],["tour",2,0,1,2.6],["vasque",2,0,1],["fleurs",2,0,1,10],["tour",0,0,1,2.7],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",-1,0,0,5.3],["arbre",-1,0,0,{l:2,f:1}],["vigne",0,-.03,0,{c:"n",l:.5}],["vigne",1,-.03,0,{c:"n",l:1.1}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:n s1 e3 @b:e",col:["A.b",2,4,"a"],a:[["tour",0,-.5,1,3.3],["tour",1,-.5,1,2.6],["tour",2,0,2,2.1],["vasque",2,0,2],["fleurs",2,0,2,10],["tour",-1,0,1,1.5],["vasque",-1,0,1],["fleurs",-1,0,1,10],["tour",2,0,0,4.2],["buisson",2,0,0],["vigne",0,-.03,1,{c:"s",l:1}],["vigne",3,-.03,1,{c:"n",l:1.3}]]},{id:"C",g:"a",r:[0,-1],t:"@a:s n2 @b:n",col:["B.b",3,-2,"a",1],a:[]},{id:"D",g:"b",d:[0,0,2],t:"@a:s n1 @b:n",col:["C.b",4,4,"a",0,0],a:[]},{id:"E",t:"@a:s n1 X:s",col:["D.b",3,-2,"a",null,1],a:[["tour",0,-.5,-1,4],["tour",0,-.5,0,1.3],["tour",-1,0,-1,2.3],["arbre",-1,0,-1,{l:1.6,f:2}],["fleurs",-1,0,-1,10],["tour",1,0,0,5.4],["pavillon",1,0,0],["tour",0,0,-2,4.4],["pavillon",0,0,-2]]}],g:{a:{n:4,s0:0},b:{n:2,s0:1}}},{v:1,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",3,-.5,0,2.2],["colonne",1,-.5,0,1.9],["tour",1,0,1,.9],["buisson",1,0,1],["tour",0,0,1,1],["vasque",0,0,1],["vigne",2,-.03,0,{c:"s",l:1.3}],["vigne",3,-.03,0,{c:"n",l:.8}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 ( n+1 n1 @b:n ) s1 @c:s",col:["A.b",2,-2,"a"],a:[["colonne",0,-.5,0,3.4],["tour",1,-.5,0,5],["tour",0,0,1,.6],["vasque",0,0,1],["tour",0,0,-1,.7],["vasque",0,0,-1],["fleurs",0,0,-1,10],["vigne",1,.97,-2,{c:"w",l:1.3}],["roc",1,.42000000000000004,-2,{r:1.7,l:2.8}]]},{id:"C",t:"@a:s n1 w1 o:p=1",col:["B.b",3,3,"a"],a:[["colonne",0,-.5,0,3.1],["tour",1,0,0,4.8],["pavillon",1,0,0],["vigne",0,-.03,0,{c:"w",l:1}],["vigne",0,-.03,-1,{c:"n",l:1.1}],["vigne",-1,-.03,-1,{c:"s",l:1}]]},{id:"D",g:"p",d:[0,0,1],t:"@a:n s1 w1 @b:w",col:["B.c",7,0,"a",0],a:[]},{id:"E",g:"b",r:[1,0],t:"@a:w e1 s1 @b:s",col:["D.b",0,-3,"a",2,1],a:[]},{id:"F",t:"@a:w e1 e+2 e1 X:w",col:["E.b",5,5,"a",null,3],a:[["tour",0,-.5,0,2.9],["tour",1,-.5,0,4.7],["tour",0,0,-1,2],["buisson",0,0,-1],["tour",5,2,0,3.2],["buisson",5,2,0],["tour",0,0,1,2.3],["buisson",0,0,1],["vigne",1,-.03,0,{c:"s",l:.6}],["vigne",1,-.03,0,{c:"n",l:1}],["vigne",4,1.97,0,{c:"s",l:.9}]]}],g:{p:{n:2,s0:0,libre:!1},b:{n:4,s0:0}}}]},{niveaux:[{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 n1 @b:n",a:[["colonne",1,-.5,-1,1.2],["tour",1,-.5,0,1.8],["tour",2,0,0,1.5],["jarre",2,0,0],["fleurs",2,0,0,10],["tour",0,0,-1,5.4],["tourelle",0,0,-1,2.7],["banniere",0,-.02,0,{c:"s",l:.8}],["vigne",0,-.03,0,{c:"w",l:.9}],["vigne",1,-.03,-1,{c:"e",l:1.3}]]},{id:"B",g:"a",d:[0,1,0],t:"@a:s n1 @b:n",col:["A.b",7,-4,"a",1],a:[]},{id:"C",t:"@a:s n1 w3 @b:w",col:["B.b",6,4,"a",null,0],a:[["colonne",-3,-.5,-1,2.5],["tour",-2,-.5,-1,4.4],["tour",-2,0,0,1.3],["obelisque",-2,0,0,2.1],["tour",-1,0,0,4.4],["pyramide",-1,0,0,{r:.5}],["banniere",0,-.02,-1,{c:"e",l:.9}],["roc",-1,-.58,-1,{r:1.7,l:2.8}]]},{id:"D",t:"@a:e w2 @b:w",col:["C.b",1,2,"a"],a:[["tour",-1,-.5,0,1.7],["colonne",0,-.5,0,1.3],["tour",-2,0,1,1.4],["jarre",-2,0,1],["tour",-1,0,-1,2.1],["obelisque",-1,0,-1,2.3],["vigne",0,-.03,0,{c:"s",l:.9}],["banniere",-2,-.02,0,{c:"n",l:.8}]]},{id:"E",t:"@a:e w1 X:e",col:["D.b",1,2,"a"],a:[["tour",0,-.5,0,2.1],["tour",-1,-.5,0,2.1],["tour",-2,0,0,5.5],["tourelle",-2,0,0,1.9],["tour",-1,0,1,5.4],["palmier",-1,0,1,1.8],["fleurs",-1,0,1,10],["tour",0,0,-1,4.3],["obelisque",0,0,-1,1.9],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:2,s0:0}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",2,-.5,0,2.4],["tour",1,-.5,0,1.4],["tour",0,0,-1,5.2],["jarre",0,0,-1],["fleurs",0,0,-1,10],["tour",-1,0,0,1.7],["tourelle",-1,0,0,2.3],["banniere",1,-.02,0,{c:"s",l:.9}],["banniere",1,-.02,0,{c:"n",l:.9}]]},{id:"B",t:"@a:w e2 @b:e",col:["A.b",5,4,"a"],a:[["tour",2,-.5,0,1.8],["tour",1,-.5,0,5],["tour",0,0,1,2.4],["jarre",0,0,1],["fleurs",0,0,1,10],["tour",0,0,-1,3.8],["jarre",0,0,-1],["fleurs",0,0,-1,10],["vigne",1,-.03,0,{c:"s",l:.7}]]},{id:"C",t:"@a:w e1 s1 @b:s",col:["B.b",4,-2,"a"],a:[["tour",1,-.5,0,3.2],["colonne",0,-.5,0,1.2],["tour",1,0,-1,1.8],["obelisque",1,0,-1,2.6],["tour",0,0,-1,1.7],["jarre",0,0,-1],["fleurs",0,0,-1,10]]},{id:"D",g:"a",r:[-1,0],t:"@a:e w1 w+1 w1 @b:w",col:["C.b",6,-2,"a",3],a:[]},{id:"E",t:"@a:e w1 s2 X:s",col:["D.b",5,5,"a",null,0],a:[["tour",0,-.5,0,4.2],["tour",-1,-.5,2,3.4],["tour",-2,0,0,2.1],["palmier",-2,0,0,1.6],["tour",0,0,2,4.9],["pavillon",0,0,2],["tour",0,0,1,4.6],["jarre",0,0,1],["fleurs",0,0,1,10],["banniere",0,-.02,0,{c:"n",l:.9}],["vigne",-1,-.03,2,{c:"s",l:.7}],["banniere",-1,-.02,2,{c:"w",l:.7}]]}],g:{a:{n:4,s0:3}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 n1 @b:n",a:[["tour",1,-.5,-1,2],["colonne",0,-.5,0,1.9],["tour",2,0,0,3.7],["jarre",2,0,0],["tour",0,0,-1,1.7],["pyramide",0,0,-1,{r:.5}]]},{id:"B",t:"@a:s n2 w1 @b:w",col:["A.b",7,-5,"a"],a:[["colonne",-1,-.5,-2,2.9],["colonne",0,-.5,-1,1.6],["tour",0,0,-3,2.5],["obelisque",0,0,-3,2],["tour",-1,0,-3,3.4],["statue",-1,0,-3,1.9],["vigne",0,-.03,0,{c:"e",l:.6}],["banniere",0,-.02,0,{c:"w",l:.9}]]},{id:"C",t:"@a:e w1 ( s2 @b:s ) n1 @c:n",col:["B.b",1,4,"a"],a:[["tour",-1,-.5,-1,2.1],["tour",-1,-.5,1,2.8],["tour",-2,0,-1,2.6],["tourelle",-2,0,-1,2.2],["tour",0,0,-1,3.3],["pyramide",0,0,-1,{r:.5}],["roc",-1,-.58,1,{r:1.7,l:2.8}]]},{id:"D",t:"@a:n s2 e1 @b:e",col:["C.b",3,-2,"a"],a:[["tour",1,-.5,2,1.5],["tour",0,-.5,0,4.4],["tour",-1,0,0,1.8],["jarre",-1,0,0],["fleurs",-1,0,0,10],["tour",1,0,1,3],["pyramide",1,0,1,{r:.5}],["banniere",0,-.02,0,{c:"e",l:.9}],["vigne",1,-.03,2,{c:"s",l:.8}]]},{id:"E",g:"a",d:[0,1,0],t:"@a:w e1 @b:e",col:["D.b",1,-4,"a",0],a:[]},{id:"F",t:"@a:w e1 X:w",col:["E.b",6,2,"a",null,1],a:[["tour",0,-.5,0,2.2],["tour",1,-.5,0,1.6],["tour",2,0,0,1.3],["statue",2,0,0,1.8],["fleurs",2,0,0,10],["tour",1,0,-1,1.6],["pyramide",1,0,-1,{r:.5}],["tour",0,0,1,3.1],["tourelle",0,0,1,2.5]]}],g:{a:{n:2,s0:1}}},{v:4,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["tour",3,-.5,0,4.3],["colonne",0,-.5,0,3.7],["tour",1,0,1,5.3],["pyramide",1,0,1,{r:.5}],["tour",-1,0,0,4.6],["obelisque",-1,0,0,2.3],["vigne",1,-.03,0,{c:"n",l:1}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 s+1 s1 @b:s",col:["A.b",7,3,"a"],a:[["tour",0,-.5,0,2.7],["colonne",1,-.5,0,1.2],["tour",1,0,-1,1.3],["tourelle",1,0,-1,1.7],["tour",0,0,1,2.8],["obelisque",0,0,1,1.4],["banniere",0,-.02,0,{c:"n",l:.9}]]},{id:"C",t:"@a:n s2 ( e1 @b:e ) w2 @c:w",col:["B.b",7,-3,"a"],a:[["colonne",0,-.5,2,4.6],["colonne",0,-.5,1,4.1],["tour",0,-.5,0,2.6],["tour",-1,0,1,2.2],["jarre",-1,0,1],["fleurs",-1,0,1,10],["tour",-2,0,1,.9],["pyramide",-2,0,1,{r:.5}]]},{id:"D",g:"p",d:[0,-2,0],t:"@a:w e1 n1 @b:n",col:["C.b",3,0,"a",2],a:[]},{id:"E",t:"@a:s n2 w+2 w1 @b:w",col:["D.b",1,-3,"a",null,1],a:[["tour",0,-.5,-2,2.6],["tour",0,-.5,0,1.9],["tour",1,0,-2,4],["pavillon",1,0,-2],["tour",0,0,-3,4.8],["palmier",0,0,-3,2],["fleurs",0,0,-3,10]]},{id:"F",t:"@a:e w2 o:p=1",col:["C.c",1,-3,"a"],a:[["colonne",-2,-.5,0,3.7],["colonne",0,-.5,0,2.6],["tour",0,0,1,3.9],["jarre",0,0,1],["tour",-1,0,1,4.2],["jarre",-1,0,1],["fleurs",-1,0,1,10],["banniere",-2,-.02,0,{c:"s",l:.9}]]},{id:"G",t:"@a:e w1 n1 X:n",col:["E.b",1,3,"a"],a:[["tour",0,-.5,0,1.6],["tour",-1,-.5,-1,3.2],["tour",0,0,-1,1.3],["palmier",0,0,-1,1.8]]}],g:{p:{n:3,s0:0,libre:!1}}},{v:7,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",0,-.5,0,2],["tour",1,-.5,0,4.6],["tour",3,0,1,4.8],["pavillon",3,0,1],["tour",2,0,-1,4],["palmier",2,0,-1,2],["fleurs",2,0,-1,10],["banniere",1,-.02,0,{c:"n",l:.9}]]},{id:"B",g:"g",r:[0,1],t:"@a:n s1 w+1 w1 @b:w",col:["A.b",5,4,"a",3],a:[]},{id:"C",g:"g",r:[1,0],sens:-1,t:"@a:w e2 @b:e",col:["B.b",7,-2,"a",1,1],a:[]},{id:"D",t:"@a:e w1 s-2 s1 @b:s",col:["C.b",3,2,"a",null,2],a:[["tour",-1,-.5,0,3.2],["colonne",0,-.5,0,4.3],["tour",-1,0,-1,3.4],["tourelle",-1,0,-1,1.3],["tour",0,0,1,4.5],["obelisque",0,0,1,1.7],["banniere",-1,-.02,0,{c:"w",l:1}]]},{id:"E",t:"@a:n s2 X:n",col:["D.b",0,2,"a"],a:[["tour",0,-.5,1,5],["colonne",0,-.5,0,2.5],["tour",-1,0,1,4.9],["statue",-1,0,1,1.7],["fleurs",-1,0,1,10],["tour",1,0,0,2.8],["jarre",1,0,0],["fleurs",1,0,0,10],["tour",1,0,1,4.5],["jarre",1,0,1],["fleurs",1,0,1,10],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{g:{n:4,s0:0}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",1,-.5,0,4.4],["tour",0,-.5,0,2.6],["tour",1,0,-1,4],["pyramide",1,0,-1,{r:.5}],["tour",-1,0,0,4.3],["palmier",-1,0,0,1.6],["vigne",1,-.03,0,{c:"s",l:1.2}]]},{id:"B",t:"@a:w e2 s+1 s1 @b:s",col:["A.b",5,-2,"a"],a:[["tour",2,.5,2,1.3],["tour",1,0,-1,1.3],["pyramide",1,0,-1,{r:.5}],["tour",2,0,-1,4.1],["jarre",2,0,-1],["vigne",0,-.03,0,{c:"n",l:.6}],["banniere",2,.98,2,{c:"w",l:1}]]},{id:"C",g:"a",r:[1,0],t:"@a:w e1 e+1 e1 @b:e",col:["B.b",6,-2,"a",1],a:[]},{id:"D",t:"@a:s n1 ( w1 @b:w ) e2 @c:e",col:["C.b",2,-2,"a",null,3],a:[["colonne",0,-.5,0,4.7],["tour",0,-.5,-1,3.5],["tour",1,0,0,3.7],["obelisque",1,0,0,2.6],["tour",-1,0,-2,2],["jarre",-1,0,-2],["fleurs",-1,0,-2,10],["banniere",1,-.02,-1,{c:"n",l:.9}],["banniere",2,-.02,-1,{c:"n",l:1}]]},{id:"E",t:"@a:e w1 s2 X:s",col:["D.b",3,2,"a"],a:[["tour",-1,-.5,1,2.7],["tour",-1,-.5,0,4.9],["tour",0,0,1,1.3],["pyramide",0,0,1,{r:.5}],["tour",0,0,-1,3.8],["palmier",0,0,-1,1.6],["fleurs",0,0,-1,10],["tour",-2,0,2,4.7],["tourelle",-2,0,2,1.4]]}],g:{a:{n:4,s0:0}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["colonne",1,-.5,0,1.7],["tour",3,-1.5,0,3.8],["tour",3,-1,-1,3.1],["jarre",3,-1,-1],["tour",-1,0,0,1.5],["obelisque",-1,0,0,1.6],["vigne",0,-.03,0,{c:"n",l:.8}],["roc",1,-.58,0,{r:1.1,l:1.8}]]},{id:"B",g:"g",d:[0,2,0],t:"@a:w e1 s1 @b:s",col:["A.b",5,-3,"a",2],a:[]},{id:"C",t:"@a:n s2 w3 @b:w",col:["B.b",3,3,"a",null,0],a:[["colonne",-3,-.5,2,3.5],["tour",0,-.5,2,3.1],["colonne",-1,-.5,2,1.8],["tour",-2,0,1,2.1],["tourelle",-2,0,1,.9],["tour",1,0,2,2.9],["tourelle",1,0,2,1.7],["banniere",-1,-.02,2,{c:"s",l:.7}],["banniere",-2,-.02,2,{c:"s",l:.8}],["vigne",-3,-.03,2,{c:"n",l:1.2}]]},{id:"D",g:"g",r:[0,1],t:"@a:n s1 w1 @b:w",col:["C.b",5,3,"a",1],a:[]},{id:"E",t:"@a:w e1 ( n2 @b:n ) s1 @c:s",col:["D.b",7,2,"a",null,2],a:[["tour",0,-.5,0,2.4],["tour",1,-.5,0,1.9],["tour",0,0,-1,3.3],["obelisque",0,0,-1,2.4],["tour",2,0,-1,4.9],["jarre",2,0,-1],["fleurs",2,0,-1,10],["banniere",0,-.02,0,{c:"s",l:.7}],["vigne",1,-.03,-2,{c:"e",l:.9}],["vigne",1,-.03,1,{c:"e",l:.8}]]},{id:"F",t:"@a:s n2 X:s",col:["E.b",7,-2,"a"],a:[["colonne",0,-.5,-2,2.9],["colonne",0,-.5,-1,3.5],["tour",-1,0,0,2.6],["palmier",-1,0,0,1.8],["tour",0,0,-3,1.8],["pyramide",0,0,-3,{r:.5}],["tour",-1,0,-1,3.2],["jarre",-1,0,-1],["fleurs",-1,0,-1,10]]}],g:{g:{n:3,s0:0}}},{v:6,p:[{id:"A",at:[0,0,0],t:"S e1 e-2 e1 @b:e",a:[["colonne",4,-2.5,0,3.1],["colonne",1,-.5,0,2],["tour",0,0,1,1.6],["palmier",0,0,1,2.2],["tour",-1,0,0,4.4],["palmier",-1,0,0,2.2]]},{id:"B",t:"@a:w e1 s3 @b:s",col:["A.b",7,2,"a"],a:[["colonne",0,-.5,0,5],["tour",1,-.5,0,5.1],["tour",0,0,2,5.2],["jarre",0,0,2],["tour",2,0,0,.9],["pyramide",2,0,0,{r:.5}],["banniere",1,-.02,1,{c:"e",l:.6}],["banniere",1,-.02,3,{c:"w",l:.6}]]},{id:"C",g:"a",r:[0,-1],t:"@a:s n1 n+1 n1 @b:n",col:["B.b",3,5,"a",2],a:[]},{id:"D",g:"b",d:[0,-1,0],t:"@a:s n1 @b:n",col:["C.b",3,0,"a",0,0],a:[]},{id:"E",t:"@a:s n2 ( w2 @b:w ) e1 @c:e",col:["D.b",6,0,"a",null,1],a:[["colonne",-1,-.5,-2,1],["tour",0,-.5,-1,1],["tour",0,-.5,-2,1.2],["tour",-2,0,-1,2.8],["tourelle",-2,0,-1,1.1],["tour",-2,0,-3,4.9],["palmier",-2,0,-3,2.3],["roc",-1,-.58,-2,{r:.9,l:1.4}]]},{id:"F",t:"@a:w e1 n1 X:n",col:["E.c",0,2,"a"],a:[["colonne",0,-.5,0,3.1],["colonne",1,-.5,0,3.5],["tour",0,0,-1,4.4],["palmier",0,0,-1,2.2],["tour",0,0,1,1.5],["jarre",0,0,1],["fleurs",0,0,1,10],["tour",1,0,1,1.9],["pyramide",1,0,1,{r:.5}]]}],g:{a:{n:4,s0:3},b:{n:2,s0:1}}},{v:4,p:[{id:"A",at:[0,0,0],t:"S e1 e+2 e1 @b:e",a:[["colonne",1,-.5,0,2.7],["tour",0,-.5,0,5],["tour",1,0,-1,1.4],["jarre",1,0,-1],["tour",1,0,1,4.6],["obelisque",1,0,1,2.3],["vigne",0,-.03,0,{c:"s",l:.7}],["banniere",0,-.02,0,{c:"n",l:.6}],["vigne",4,1.97,0,{c:"n",l:1.1}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"g",r:[-1,0],t:"@a:e w1 w+2 w1 @b:w",col:["A.b",5,3,"a",2],a:[]},{id:"C",g:"g",r:[1,0],sens:-1,t:"@a:w e2 @b:e",col:["B.b",7,-2,"a",2,0],a:[]},{id:"D",t:"@a:n s2 @b:s",col:["C.b",3,-5,"a",null,3],a:[["tour",0,-.5,0,3.2],["tour",0,-.5,1,1.4],["tour",-1,0,2,4],["pyramide",-1,0,2,{r:.5}],["tour",1,0,0,5.1],["tourelle",1,0,0,2.6],["banniere",0,-.02,0,{c:"w",l:.9}],["banniere",0,-.02,1,{c:"w",l:.8}]]},{id:"E",t:"@a:n s1 X:n",col:["D.b",7,-2,"a"],a:[["colonne",0,-.5,1,4.6],["tour",0,-.5,0,1.7],["tour",-1,0,1,2.5],["tourelle",-1,0,1,2.1],["tour",0,0,2,2.4],["statue",0,0,2,1.8],["fleurs",0,0,2,10],["tour",1,0,1,1.4],["pavillon",1,0,1]]}],g:{g:{n:4,s0:3}}},{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 e-2 e1 @b:e",a:[["colonne",1,-.5,0,4.2],["tour",4,-2.5,0,3.9],["tour",1,0,-1,3.1],["pyramide",1,0,-1,{r:.5}],["tour",4,-2,1,3.4],["jarre",4,-2,1],["fleurs",4,-2,1,10],["vigne",0,-.03,0,{c:"s",l:.6}]]},{id:"B",t:"@a:w e1 ( n+1 n1 @b:n ) s1 @c:s",col:["A.b",5,3,"a"],a:[["tour",0,-.5,0,1.4],["colonne",1,-.5,1,5],["tour",2,1,-2,3.2],["jarre",2,1,-2],["fleurs",2,1,-2,10],["tour",2,0,0,2],["jarre",2,0,0],["banniere",0,-.02,0,{c:"n",l:.8}],["vigne",1,-.03,1,{c:"w",l:.6}]]},{id:"C",g:"a",d:[0,-1,0],t:"@a:s n1 e1 @b:e",col:["B.b",7,-4,"a",1],a:[]},{id:"D",t:"@a:w e1 n+2 n1 @b:n",col:["C.b",5,-5,"a",null,0],a:[["colonne",1,1.5,-3,1.7],["tour",0,-.5,0,1.6],["tour",1,0,1,.9],["pyramide",1,0,1,{r:.5}],["tour",0,0,1,2.1],["tourelle",0,0,1,1.1],["vigne",1,1.97,-3,{c:"e",l:1.2}],["vigne",1,1.97,-3,{c:"w",l:.9}]]},{id:"E",g:"b",r:[1,0],t:"@a:w e1 s+1 s1 @b:s",col:["D.b",3,5,"a",3],a:[]},{id:"F",t:"@a:n s1 X:n",col:["E.b",5,-4,"a",null,0],a:[["tour",0,-.5,1,2.2],["tour",0,-.5,0,5.1],["tour",-1,0,0,2.1],["pyramide",-1,0,0,{r:.5}],["tour",-1,0,1,5.3],["pavillon",-1,0,1],["tour",0,0,2,2.7],["tourelle",0,0,2,1.7]]}],g:{a:{n:2,s0:1},b:{n:4,s0:0}}}]}];var Wr=[{m:1,b:3,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",0,-.5,0,4.1],["tour",3,-.5,0,4.2],["tour",3,0,1,2.1],["cypres",3,0,1,1.7],["fleurs",3,0,1,10],["tour",0,0,1,2.6],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",-1,0,0,5],["cypres",-1,0,0,1.4],["fleurs",-1,0,0,10],["vigne",1,-.03,0,{c:"s",l:.9}],["vigne",2,-.03,0,{c:"n",l:1}]]},{id:"B",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["A.b",5,5,"a",0],a:[]},{id:"C",t:"@a:n s3 w1 @b:w",col:["B.b",1,2,"a",null,1],a:[["colonne",0,-.5,3,2.5],["tour",0,-.5,0,1.7],["tour",-1,0,2,2.6],["vasque",-1,0,2],["fleurs",-1,0,2,10],["tour",1,0,3,3.4],["vasque",1,0,3],["fleurs",1,0,3,10],["tour",-1,0,4,3],["vasque",-1,0,4],["fleurs",-1,0,4,10],["vigne",0,-.03,1,{c:"e",l:1.2}],["vigne",0,-.03,2,{c:"e",l:1}],["roc",0,-.58,2,{r:1.7,l:2.8}]]},{id:"D",t:"@a:e w1 n1 X:n",col:["C.b",1,-2,"a"],a:[["colonne",0,-.5,0,3],["colonne",-1,-.5,0,3.5],["tour",-1,0,1,2],["vasque",-1,0,1],["fleurs",-1,0,1,10],["tour",0,0,-1,2.2],["arbre",0,0,-1,{l:1.3,f:0}],["fleurs",0,0,-1,10],["tour",-2,0,-1,4.6],["arbre",-2,0,-1,{l:1.6,f:0}],["fleurs",-2,0,-1,10],["vigne",-1,-.03,-1,{c:"n",l:1.2}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:0}}}},{m:1,b:5,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",0,-.5,0,4.2],["tour",1,-.5,0,4.2],["tour",2,0,-1,4.5],["vasque",2,0,-1],["fleurs",2,0,-1,10],["tour",0,0,1,3.4],["buisson",0,0,1],["tour",1,0,-1,3.7],["arbre",1,0,-1,{l:1.8,f:0}],["fleurs",1,0,-1,10],["vigne",0,-.03,0,{c:"w",l:.8}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 s1 @b:s",col:["A.b",7,2,"a"],a:[["tour",0,-.5,0,1.2],["colonne",1,-.5,0,3],["tour",0,0,1,4.4],["pavillon",0,0,1],["tour",3,0,1,1.1],["vasque",3,0,1],["tour",0,0,-1,2.5],["arbre",0,0,-1,{l:1.7,f:0}],["fleurs",0,0,-1,10],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s3 @b:s",col:["B.b",6,-2,"a"],a:[["colonne",0,-.5,3,5.1],["tour",0,-.5,0,1.9],["tour",-1,0,2,5],["vasque",-1,0,2],["fleurs",-1,0,2,10],["tour",1,0,1,2.2],["buisson",1,0,1],["tour",-1,0,0,2.5],["tourelle",-1,0,0,1.4],["vigne",0,-.03,2,{c:"e",l:.6}],["roc",0,-.58,2,{r:1.7,l:2.8}]]},{id:"D",g:"a",d:[1,0,0],t:"@a:n s1 w1 @b:w",col:["C.b",0,0,"a",1],a:[]},{id:"E",t:"@a:e w1 w+1 w1 X:e",col:["D.b",5,3,"a",null,2],a:[["colonne",-1,-.5,0,1.6],["tour",0,-.5,0,1.9],["tour",-1,0,-1,1],["vasque",-1,0,-1],["fleurs",-1,0,-1,10],["tour",-4,1,0,3.8],["arbre",-4,1,0,{l:1.5,f:0}],["tour",-1,0,1,3.2],["arbre",-1,0,1,{l:1.6,f:1}],["fleurs",-1,0,1,10],["vigne",-3,.97,0,{c:"n",l:.6}]]}],g:{a:{n:3,s0:0}}}},{m:1,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["tour",0,-.5,0,3.2],["tour",1,-.5,0,2.2],["tour",1,0,-1,4.4],["arbre",1,0,-1,{l:1.8,f:3}],["fleurs",1,0,-1,10],["tour",1,0,1,2.7],["buisson",1,0,1],["tour",3,0,-1,2.3],["buisson",3,0,-1],["vigne",2,-.03,0,{c:"s",l:1.1}],["roc",2,-.58,0,{r:1.4,l:2.2}]]},{id:"B",t:"@a:w e1 s3 @b:s",col:["A.b",5,2,"a"],a:[["colonne",1,-.5,3,2.3],["colonne",1,-.5,2,4.8],["tour",0,0,2,2],["buisson",0,0,2],["tour",0,0,1,3.3],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",2,0,3,1.8],["vasque",2,0,3],["fleurs",2,0,3,10],["vigne",1,-.03,1,{c:"e",l:1.3}],["vigne",1,-.03,3,{c:"w",l:.5}],["roc",1,-.58,1,{r:1.7,l:2.8}]]},{id:"C",g:"a",r:[0,2],t:"@a:n s2 w1 @b:w",col:["B.b",6,-3,"a",0],a:[]},{id:"D",t:"@a:s n2 e1 @b:e",col:["C.b",1,-4,"a",null,1],a:[["colonne",0,-.5,0,2.4],["tour",0,-.5,-2,2.3],["tour",1,0,-1,3.9],["vasque",1,0,-1],["tour",1,0,0,3.1],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",0,0,-3,1.8],["cypres",0,0,-3,1.6],["vigne",0,-.03,-1,{c:"w",l:1.3}],["vigne",0,-.03,-2,{c:"w",l:.8}],["vigne",1,-.03,-2,{c:"n",l:.6}],["roc",0,-.58,-2,{r:1.7,l:2.8}]]},{id:"E",t:"@a:w e1 e+1 e1 X:w",col:["D.b",1,3,"a"],a:[["tour",1,-.5,0,2.5],["tour",3,.5,0,4.9],["tour",1,0,-1,4.3],["buisson",1,0,-1],["tour",0,0,-1,4.1],["pavillon",0,0,-1],["tour",3,1,-1,3.5],["arbre",3,1,-1,{l:1.8,f:3}],["vigne",1,-.03,0,{c:"s",l:1}],["vigne",3,.97,0,{c:"s",l:.9}],["roc",1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:1}}}},{m:1,b:6,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 e+2 e1 @b:e",a:[["tour",0,-.5,0,5.2],["tour",1,-.5,0,3.5],["tour",1,0,-1,3.4],["arbre",1,0,-1,{l:1.9,f:0}],["fleurs",1,0,-1,10],["tour",-1,0,0,2.6],["vasque",-1,0,0],["tour",4,2,-1,3.4],["arbre",4,2,-1,{l:1.7,f:2}],["fleurs",4,2,-1,10],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[0,-1],t:"@a:s n2 @b:n",col:["A.b",1,4,"a",1],a:[]},{id:"C",t:"@a:n s3 w1 @b:w",col:["B.b",7,-3,"a",null,2],a:[["tour",0,-.5,3,3.7],["tour",0,-.5,2,4],["tour",-1,0,2,4.2],["statue",-1,0,2,1.7],["fleurs",-1,0,2,10],["tour",-1,0,0,2.2],["arbre",-1,0,0,{l:1.6,f:3}],["fleurs",-1,0,0,10],["tour",1,0,3,1.4],["vasque",1,0,3],["fleurs",1,0,3,10],["vigne",0,-.03,1,{c:"e",l:1.2}],["vigne",0,-.03,1,{c:"w",l:1.3}],["vigne",-1,-.03,3,{c:"s",l:1.2}],["roc",0,-.58,2,{r:1.7,l:2.8}]]},{id:"D",t:"@a:e w2 n+2 n1 @b:n",col:["C.b",1,-2,"a"],a:[["tour",-2,1.5,-3,2.9],["tour",0,-.5,0,1.9],["tour",0,0,-1,4.7],["buisson",0,0,-1],["tour",-1,0,1,2],["vasque",-1,0,1],["fleurs",-1,0,1,10],["tour",-1,0,-1,3.9],["arbre",-1,0,-1,{l:1.5,f:0}],["fleurs",-1,0,-1,10],["roc",-2,-.58,0,{r:1.7,l:2.8}]]},{id:"E",t:"@a:s n1 w2 X:w",col:["D.b",6,2,"a"],a:[["colonne",-1,-.5,-1,2.2],["colonne",0,-.5,0,.9],["tour",-1,0,0,2.8],["vasque",-1,0,0],["tour",-2,0,0,2.4],["vasque",-2,0,0],["fleurs",-2,0,0,10],["tour",0,0,-2,.9],["vasque",0,0,-2],["fleurs",0,0,-2,10],["vigne",0,-.03,-1,{c:"e",l:.6}],["vigne",-1,-.03,-1,{c:"n",l:.6}],["roc",-1,-.58,-1,{r:1.4,l:2.2}]]}],g:{a:{n:4,s0:2}}}},{m:1,b:3,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",0,-.5,0,2.2],["colonne",1,-.5,0,2],["tour",1,0,1,2.4],["vasque",1,0,1],["fleurs",1,0,1,10],["tour",-1,0,0,2.2],["tourelle",-1,0,0,1.9],["tour",0,0,1,5.3],["arbre",0,0,1,{l:1.9,f:0}],["vigne",2,-.03,0,{c:"n",l:.9}]]},{id:"B",g:"a",r:[-1,0],t:"@a:e w2 @b:w",col:["A.b",5,4,"a",2],a:[]},{id:"C",t:"@a:n s2 e3 @b:e",col:["B.b",5,-2,"a",null,3],a:[["tour",0,-.5,1,2],["tour",0,-.5,2,3],["tour",2,-.5,2,5],["tour",-1,0,0,1.7],["arbre",-1,0,0,{l:1.7,f:1}],["fleurs",-1,0,0,10],["tour",1,0,1,1],["buisson",1,0,1],["tour",2,0,3,4.7],["vasque",2,0,3],["vigne",0,-.03,2,{c:"s",l:1.2}],["vigne",0,-.03,2,{c:"w",l:.6}],["vigne",1,-.03,2,{c:"s",l:1.3}]]},{id:"D",t:"@a:w e1 n2 X:n",col:["C.b",1,-2,"a"],a:[["colonne",0,-.5,0,4.4],["colonne",1,-.5,0,2.3],["tour",2,0,0,1.7],["arbre",2,0,0,{l:1.6,f:0}],["fleurs",2,0,0,10],["tour",0,0,-1,2.2],["arbre",0,0,-1,{l:1.8,f:2}],["fleurs",0,0,-1,10],["tour",0,0,-2,2.8],["pavillon",0,0,-2],["vigne",1,-.03,0,{c:"s",l:.8}],["vigne",1,-.03,-1,{c:"e",l:1.2}],["vigne",1,-.03,-2,{c:"e",l:1}],["roc",1,-.58,-1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:0}}}},{m:2,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",2,-.5,0,2.2],["colonne",1,-.5,0,1.8],["tour",1,0,1,2.6],["pyramide",1,0,1,{r:.5}],["tour",0,0,1,2.5],["pyramide",0,0,1,{r:.5}],["vigne",0,-.03,0,{c:"w",l:1.1}],["vigne",1,-.03,0,{c:"n",l:.8}]]},{id:"B",t:"@a:w e2 s1 @b:s",col:["A.b",6,4,"a"],a:[["colonne",0,-.5,0,2.1],["colonne",1,-.5,0,3.8],["tour",2,0,-1,4.4],["pyramide",2,0,-1,{r:.5}],["tour",3,0,1,5.3],["tourelle",3,0,1,1.6],["vigne",0,-.03,0,{c:"s",l:.7}],["banniere",1,-.02,0,{c:"s",l:.6}]]},{id:"C",g:"a",d:[0,2,0],t:"@a:n s1 w1 @b:w",col:["B.b",1,4,"a",2],a:[]},{id:"D",t:"@a:e w2 @b:w",col:["C.b",6,0,"a",null,0],a:[["colonne",0,-.5,0,1.8],["colonne",-1,-.5,0,1.5],["tour",-1,0,1,5.3],["pyramide",-1,0,1,{r:.5}],["tour",-2,0,-1,2.7],["jarre",-2,0,-1],["fleurs",-2,0,-1,10],["roc",-1,-.58,0,{r:1.7,l:2.8}]]},{id:"E",t:"@a:e w1 X:e",col:["D.b",4,2,"a"],a:[["tour",0,-.5,0,4.7],["tour",-1,-.5,0,3.3],["tour",-2,0,0,3.3],["palmier",-2,0,0,2.3],["fleurs",-2,0,0,10],["tour",-1,0,-1,2.2],["jarre",-1,0,-1],["fleurs",-1,0,-1,10],["tour",-1,0,1,2.9],["statue",-1,0,1,1.9],["vigne",0,-.03,0,{c:"n",l:1.2}]]}],g:{a:{n:3,s0:0}}}},{m:1,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,2],["colonne",1,-.5,0,2.1],["tour",1,0,-1,3],["buisson",1,0,-1],["tour",0,0,1,1.5],["vasque",0,0,1],["tour",-1,0,0,3.7],["buisson",-1,0,0],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 n3 @b:n",col:["A.b",6,2,"a"],a:[["tour",0,-.5,0,4.6],["colonne",1,-.5,0,1.4],["tour",2,-.5,-1,1.8],["tour",0,0,1,4.3],["cypres",0,0,1,1.7],["fleurs",0,0,1,10],["tour",3,0,-3,2.3],["buisson",3,0,-3],["tour",1,0,-3,2.5],["tourelle",1,0,-3,1.7],["vigne",2,-.03,0,{c:"s",l:.9}],["vigne",2,-.03,-1,{c:"w",l:1.2}],["vigne",2,-.03,-2,{c:"e",l:.8}],["roc",2,-.58,-1,{r:1.7,l:2.8}]]},{id:"C",t:"@a:s n1 w3 @b:w",col:["B.b",7,-3,"a"],a:[["tour",-1,-.5,-1,2.6],["tour",-2,-.5,-1,4.3],["tour",1,0,0,2.2],["buisson",1,0,0],["tour",-2,0,0,3.1],["buisson",-2,0,0],["tour",-3,0,-2,2.5],["arbre",-3,0,-2,{l:1.5,f:3}],["vigne",0,-.03,-1,{c:"e",l:1.1}],["roc",-1,-.58,-1,{r:1.7,l:2.8}]]},{id:"D",g:"a",d:[0,0,1],t:"@a:e w1 s1 @b:s",col:["C.b",5,0,"a",0],a:[]},{id:"E",t:"@a:n s1 X:n",col:["D.b",0,3,"a",null,2],a:[["tour",0,-.5,1,.9],["tour",1,0,0,.5],["buisson",1,0,0],["tour",0,0,2,3.9],["vasque",0,0,2],["tour",1,0,1,4.3],["vasque",1,0,1],["fleurs",1,0,1,10]]}],g:{a:{n:3,s0:2}}}},{m:1,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["tour",1,-.5,0,2.6],["tour",3,-.5,0,3.5],["tour",2,0,1,1.2],["vasque",2,0,1],["fleurs",2,0,1,10],["tour",0,0,-1,3.7],["vasque",0,0,-1],["fleurs",0,0,-1,10],["tour",-1,0,0,4.2],["arbre",-1,0,0,{l:1.6,f:2}],["fleurs",-1,0,0,10],["vigne",0,-.03,0,{c:"s",l:.5}],["vigne",3,-.03,0,{c:"n",l:1}]]},{id:"B",t:"@a:w e1 ( n1 @b:n ) s2 @c:s",col:["A.b",2,-3,"a"],a:[["tour",1,-.5,1,1.5],["colonne",0,-.5,0,3],["tour",0,0,-1,3.1],["statue",0,0,-1,1.6],["fleurs",0,0,-1,10],["tour",0,0,2,1],["buisson",0,0,2],["tour",2,0,2,3.1],["vasque",2,0,2],["fleurs",2,0,2,10],["roc",1,-.58,-1,{r:1.1,l:1.8}]]},{id:"C",g:"a",r:[-2,0],t:"@a:e w2 n1 @b:n",col:["B.c",6,-3,"a",3],a:[]},{id:"D",t:"@a:s n2 e-1 e1 @b:e",col:["C.b",0,-3,"a",null,0],a:[["colonne",0,-.5,-2,2.9],["tour",0,-.5,0,2.4],["tour",0,0,-3,3.2],["pavillon",0,0,-3],["tour",-1,0,-1,1.4],["pavillon",-1,0,-1],["tour",-1,0,0,4.9],["buisson",-1,0,0],["vigne",2,-1.03,-2,{c:"n",l:.9}],["roc",0,-.58,-2,{r:1.7,l:2.8}]]},{id:"E",t:"@a:w e1 e+1 e1 X:w",col:["D.b",1,2,"a"],a:[["colonne",0,-.5,0,1.9],["tour",1,-.5,0,1.5],["tour",1,0,1,1.3],["vasque",1,0,1],["fleurs",1,0,1,10],["tour",1,0,-1,4.7],["buisson",1,0,-1],["tour",3,1,-1,2.8],["arbre",3,1,-1,{l:1.6,f:1}],["roc",1,-.58,0,{r:1.4,l:2.2}]]}],g:{a:{n:4,s0:0}}}},{m:1,b:6,d:{v:4,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,2],["colonne",1,-.5,0,4.6],["tour",2,0,-1,3],["cypres",2,0,-1,1.5],["fleurs",2,0,-1,10],["tour",0,0,-1,4.1],["buisson",0,0,-1],["tour",1,0,1,1.7],["arbre",1,0,1,{l:1.9,f:1}],["fleurs",1,0,1,10],["vigne",1,-.03,0,{c:"n",l:.8}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[-1,0],t:"@a:e w2 @b:w",col:["A.b",1,3,"a",2],a:[]},{id:"C",t:"@a:n s1 e1 @b:e",col:["B.b",3,4,"a",null,3],a:[["colonne",0,-.5,0,1.7],["colonne",0,-.5,1,3.3],["tour",1,0,0,1.2],["arbre",1,0,0,{l:1.5,f:3}],["fleurs",1,0,0,10],["tour",-1,0,0,4.8],["buisson",-1,0,0],["tour",-1,0,1,2.1],["vasque",-1,0,1],["fleurs",-1,0,1,10],["roc",0,-.58,1,{r:1.7,l:2.8}]]},{id:"D",t:"@a:w e2 ( n1 @b:n ) s1 @c:s",col:["C.b",2,-4,"a"],a:[["tour",2,-.5,1,1.5],["tour",2,-.5,-1,3.9],["tour",0,0,-1,1.4],["pavillon",0,0,-1],["tour",0,0,1,1.7],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",3,0,-1,1.8],["arbre",3,0,-1,{l:1.5,f:3}],["fleurs",3,0,-1,10],["vigne",1,-.03,0,{c:"s",l:.7}],["vigne",2,-.03,0,{c:"e",l:.5}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"E",t:"@a:n s2 X:n",col:["D.c",7,-5,"a"],a:[["tour",0,-.5,2,2.5],["tour",0,-.5,1,3.3],["tour",1,0,1,3.7],["vasque",1,0,1],["tour",1,0,0,2.1],["vasque",1,0,0],["tour",-1,0,0,1.8],["vasque",-1,0,0],["fleurs",-1,0,0,10],["vigne",0,-.03,2,{c:"s",l:1.1}],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:3}}}},{m:1,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e2 n3 @b:n",a:[["tour",2,-.5,-2,3.3],["tour",2,-.5,-1,1.5],["tour",2,-.5,0,4.4],["tour",2,0,1,5.2],["vasque",2,0,1],["tour",0,0,-1,1.5],["cypres",0,0,-1,1.8],["tour",1,0,-1,2.7],["vasque",1,0,-1],["vigne",0,-.03,0,{c:"s",l:.6}],["vigne",2,-.03,-2,{c:"w",l:1.2}],["vigne",2,-.03,-3,{c:"e",l:1.1}]]},{id:"B",g:"a",d:[0,0,1],t:"@a:s n1 @b:n",col:["A.b",2,-2,"a",1],a:[]},{id:"C",t:"@a:s n2 w2 @b:w",col:["B.b",7,-2,"a",null,2],a:[["tour",0,-.5,-2,4.6],["tour",0,-.5,0,4.3],["tour",-1,0,-3,4.5],["arbre",-1,0,-3,{l:1.5,f:0}],["fleurs",-1,0,-3,10],["tour",1,0,-2,3.6],["vasque",1,0,-2],["tour",-1,0,-1,1.6],["statue",-1,0,-1,1.6],["fleurs",-1,0,-1,10],["roc",0,-.58,-2,{r:1.7,l:2.8}]]},{id:"D",t:"@a:e w1 s1 @b:s",col:["C.b",2,3,"a"],a:[["colonne",0,-.5,0,2.7],["colonne",-1,-.5,0,4.9],["tour",0,0,1,1.9],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",0,0,-1,1.9],["vasque",0,0,-1],["fleurs",0,0,-1,10],["tour",-1,0,-1,2.7],["tourelle",-1,0,-1,1.2],["vigne",-1,-.03,1,{c:"w",l:.8}]]},{id:"E",t:"@a:n s1 X:n",col:["D.b",7,3,"a"],a:[["tour",0,-.5,1,2],["colonne",0,-.5,0,1.5],["tour",1,0,0,4.6],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",-1,0,0,4.6],["vasque",-1,0,0],["tour",-1,0,1,1.9],["arbre",-1,0,1,{l:1.7,f:3}],["fleurs",-1,0,1,10],["vigne",0,-.03,1,{c:"s",l:.8}]]}],g:{a:{n:3,s0:2}}}},{m:0,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 s2 @b:s",a:[["colonne",1,-.5,1,3.9],["tour",0,-.5,0,4.3],["tour",2,0,2,1.3],["tourelle",2,0,2,1.3],["tour",-1,0,0,1.3],["cypres",-1,0,0,1.8],["fleurs",-1,0,0,10],["vigne",0,-.03,0,{c:"s",l:.6}]]},{id:"B",t:"@a:n s1 ( e+1 e1 @b:e ) w2 @c:w",col:["A.b",3,-2,"a"],a:[["tour",0,-.5,0,2.6],["tour",0,-.5,1,1.4],["tour",-1,0,2,2.1],["lanterne",-1,0,2],["tour",2,1,2,4.8],["dome",2,1,2,{r:.45}]]},{id:"C",t:"@a:e w1 s+2 s1 @b:s",col:["B.c",4,3,"a"],a:[["tour",0,-.5,0,4.8],["colonne",-1,-.5,0,3.2],["tour",-1,0,-1,2.2],["vasque",-1,0,-1],["tour",-2,2,3,2.4],["lanterne",-2,2,3],["vigne",-1,-.03,0,{c:"w",l:.7}],["vigne",-1,1.97,3,{c:"e",l:.8}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]},{id:"D",t:"@a:n s2 ( e1 @b:e ) w1 @c:w",col:["C.b",3,-2,"a"],a:[["colonne",-1,-.5,2,2.5],["tour",0,-.5,0,4.6],["tour",1,0,0,1.2],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",-1,0,3,2.1],["dome",-1,0,3,{r:.45}],["banniere",0,-.02,2,{c:"s",l:.8}]]},{id:"E",t:"@a:w e1 e+2 e1 s+1 s1 @b:s",col:["D.b",5,3,"a"],a:[["colonne",1,-.5,0,1.7],["tour",4,1.5,0,2.6],["tour",0,0,1,2.8],["pavillon",0,0,1],["tour",3,3,2,2.5],["cypres",3,3,2,1.8],["fleurs",3,3,2,10],["vigne",0,-.03,0,{c:"n",l:1.2}]]},{id:"F",t:"@a:n s1 X:n",col:["E.b",7,-4,"a"],a:[["tour",0,-.5,0,.9],["colonne",0,-.5,1,2.4],["tour",1,0,0,1.3],["lanterne",1,0,0],["tour",0,0,2,3.3],["lanterne",0,0,2],["banniere",0,-.02,0,{c:"w",l:.6}],["vigne",0,-.03,1,{c:"e",l:.6}],["banniere",0,-.02,1,{c:"w",l:1}]]}]}},{m:1,b:7,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 s2 @b:s",a:[["colonne",0,-.5,0,1.8],["tour",1,-.5,0,3.7],["tour",1,0,-1,5.5],["vasque",1,0,-1],["fleurs",1,0,-1,10],["tour",0,0,1,1.3],["arbre",0,0,1,{l:1,f:2}],["fleurs",0,0,1,10],["vigne",0,-.03,0,{c:"w",l:.9}],["vigne",1,-.03,0,{c:"e",l:.8}],["vigne",1,-.03,2,{c:"e",l:.9}],["roc",1,-.58,1,{r:1.7,l:2.8}]]},{id:"B",t:"@a:n s2 e+2 e1 @b:e",col:["A.b",3,3,"a"],a:[["colonne",0,-.5,1,4.1],["tour",0,-.5,2,4.9],["tour",3,2,3,1.7],["tourelle",3,2,3,1.7],["tour",-1,0,1,3.1],["vasque",-1,0,1],["fleurs",-1,0,1,10],["vigne",0,-.03,0,{c:"w",l:.9}],["vigne",0,-.03,1,{c:"e",l:1}],["vigne",0,-.03,2,{c:"w",l:1}],["vigne",3,1.97,2,{c:"n",l:1}],["roc",0,-.58,2,{r:1.4,l:2.2}]]},{id:"C",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["B.b",7,2,"a",0],a:[]},{id:"D",t:"@a:s n1 w-2 w1 @b:w",col:["C.b",1,0,"a",null,3],a:[["colonne",0,-.5,-1,2.8],["tour",0,-.5,0,2.4],["tour",-1,0,0,1.6],["tourelle",-1,0,0,1.7],["tour",-3,-2,-2,1.5],["arbre",-3,-2,-2,{l:1.7,f:2}],["fleurs",-3,-2,-2,10],["roc",0,-.58,-1,{r:1.7,l:2.8}]]},{id:"E",g:"b",d:[0,0,-1],t:"@a:e w1 s1 @b:s",col:["D.b",1,-2,"a",0],a:[]},{id:"F",t:"@a:n s1 e1 X:e",col:["E.b",4,-3,"a",null,1],a:[["tour",0,-.5,0,1.3],["tour",0,-.5,1,2.1],["tour",0,0,2,5.4],["buisson",0,0,2],["tour",-1,0,1,2.1],["vasque",-1,0,1],["tour",1,0,0,4],["arbre",1,0,0,{l:1.9,f:0}],["fleurs",1,0,0,10],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:2},b:{n:2,s0:1}}}},{m:1,b:3,d:{v:5,p:[{id:"A",at:[0,0,0],t:"S e1 e+1 e1 @b:e",a:[["colonne",0,-.5,0,4.4],["tour",3,.5,0,2.4],["tour",-1,0,0,1.7],["arbre",-1,0,0,{l:1.4,f:0}],["fleurs",-1,0,0,10],["tour",1,0,-1,2.6],["buisson",1,0,-1],["tour",1,0,1,2.4],["buisson",1,0,1],["vigne",3,.97,0,{c:"s",l:1}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["A.b",5,-3,"a",0],a:[]},{id:"C",t:"@a:n s2 @b:s",col:["B.b",3,4,"a",null,1],a:[["colonne",0,-.5,2,4.3],["tour",0,-.5,1,2.5],["tour",1,0,1,4],["tourelle",1,0,1,1.8],["tour",1,0,2,3.6],["pavillon",1,0,2],["tour",-1,0,0,2.6],["buisson",-1,0,0],["vigne",0,-.03,2,{c:"w",l:.9}],["roc",0,-.58,1,{r:1.7,l:2.8}]]},{id:"D",t:"@a:n s1 e1 X:e",col:["C.b",3,-2,"a"],a:[["tour",0,-.5,1,2.2],["tour",1,-.5,1,5.1],["tour",1,0,0,2.5],["arbre",1,0,0,{l:1.5,f:0}],["fleurs",1,0,0,10],["tour",-1,0,0,1.8],["vasque",-1,0,0],["tour",0,0,2,1.2],["cypres",0,0,2,1.4],["fleurs",0,0,2,10],["vigne",0,-.03,1,{c:"w",l:.6}],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:1}}}},{m:2,b:5,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",3,-.5,0,4.3],["colonne",2,-.5,0,2.4],["tour",2,0,-1,1.5],["jarre",2,0,-1],["fleurs",2,0,-1,10],["tour",-1,0,0,.6],["pyramide",-1,0,0,{r:.5}]]},{id:"B",t:"@a:w e3 n1 @b:n",col:["A.b",5,-4,"a"],a:[["tour",0,-.5,0,4],["tour",3,-.5,0,2.6],["tour",0,0,1,1.3],["palmier",0,0,1,1.5],["fleurs",0,0,1,10],["tour",1,0,-1,2.4],["pyramide",1,0,-1,{r:.5}],["banniere",0,-.02,0,{c:"n",l:.9}],["banniere",3,-.02,0,{c:"e",l:.8}]]},{id:"C",t:"@a:s n2 w3 @b:w",col:["B.b",1,-2,"a"],a:[["tour",-1,-.5,-2,3.3],["tour",0,-.5,0,3.3],["tour",-3,-.5,-2,2.4],["tour",-1,0,-3,3.4],["statue",-1,0,-3,1.8],["fleurs",-1,0,-3,10],["tour",-3,0,-3,4.9],["palmier",-3,0,-3,1.9],["fleurs",-3,0,-3,10],["vigne",0,-.03,0,{c:"e",l:1}],["banniere",0,-.02,-1,{c:"w",l:.8}],["banniere",-2,-.02,-2,{c:"n",l:.9}],["vigne",-3,-.03,-2,{c:"s",l:.8}]]},{id:"D",g:"a",d:[0,-1,0],t:"@a:e w1 @b:w",col:["C.b",2,2,"a",2],a:[]},{id:"E",t:"@a:e w1 s2 X:s",col:["D.b",6,0,"a",null,0],a:[["tour",0,-.5,0,3.1],["colonne",-1,-.5,0,3.3],["tour",-2,0,0,3.2],["pyramide",-2,0,0,{r:.5}],["tour",0,0,-1,2.7],["obelisque",0,0,-1,2.4],["tour",-1,0,-1,2.9],["jarre",-1,0,-1],["fleurs",-1,0,-1,10],["roc",-1,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:3,s0:1}}}},{m:0,b:4,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["tour",0,-.5,0,3.2],["colonne",1,-.5,0,2.3],["tour",1,0,-1,4.7],["lanterne",1,0,-1],["tour",1,0,1,2.4],["dome",1,0,1,{r:.45}],["banniere",3,-.02,0,{c:"s",l:.7}]]},{id:"B",t:"@a:w e1 s+2 s1 @b:s",col:["A.b",2,-4,"a"],a:[["colonne",0,-.5,0,4.3],["tour",1,-.5,0,3.5],["tour",2,2,3,1.5],["jarre",2,2,3],["fleurs",2,2,3,10],["tour",0,0,-1,2.7],["tourelle",0,0,-1,1.7],["vigne",0,-.03,0,{c:"s",l:.6}],["banniere",1,-.02,0,{c:"n",l:.8}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s1 e-2 e1 @b:e",col:["B.b",3,5,"a"],a:[["tour",0,-.5,1,2],["colonne",3,-2.5,1,2],["tour",-1,0,1,.6],["cypres",-1,0,1,1.2],["fleurs",-1,0,1,10],["tour",0,0,2,1.9],["tourelle",0,0,2,2],["vigne",3,-2.03,1,{c:"s",l:1.1}],["roc",0,-.58,1,{r:.9,l:1.4}]]},{id:"D",t:"@a:w e1 n+1 n1 @b:n",col:["C.b",5,2,"a"],a:[["colonne",1,.5,-2,2.2],["tour",1,-.5,0,3.5],["tour",2,0,0,2.4],["statue",2,0,0,1.8],["tour",0,0,-1,1.8],["vasque",0,0,-1],["fleurs",0,0,-1,10]]},{id:"E",t:"@a:s n1 e2 X:e",col:["D.b",7,-4,"a"],a:[["colonne",0,-.5,0,2.1],["colonne",0,-.5,-1,2.7],["tour",1,0,0,1.8],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",0,0,-2,2.9],["jarre",0,0,-2],["tour",2,0,0,2.4],["lanterne",2,0,0],["banniere",2,-.02,-1,{c:"e",l:.7}]]}]}},{m:1,b:5,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e3 n1 @b:n",a:[["tour",3,-.5,-1,2.2],["tour",3,-.5,0,3.7],["tour",0,0,1,1.6],["pavillon",0,0,1],["tour",-1,0,0,2.1],["vasque",-1,0,0],["tour",2,0,-1,.7],["buisson",2,0,-1],["vigne",1,-.03,0,{c:"s",l:.6}],["vigne",1,-.03,0,{c:"n",l:1}],["vigne",3,-.03,0,{c:"e",l:.8}],["vigne",3,-.03,-1,{c:"e",l:1.1}]]},{id:"B",g:"a",d:[-2,0,0],t:"@a:s n1 @b:n",col:["A.b",5,2,"a",0],a:[]},{id:"C",t:"@a:s n1 w2 @b:w",col:["B.b",3,-4,"a",null,2],a:[["tour",-2,-.5,-1,2.4],["colonne",-1,-.5,-1,3.5],["tour",1,0,-1,3.2],["arbre",1,0,-1,{l:2,f:3}],["fleurs",1,0,-1,10],["tour",-1,0,0,2.4],["buisson",-1,0,0],["tour",1,0,0,1.3],["arbre",1,0,0,{l:1.5,f:2}],["fleurs",1,0,0,10],["roc",-1,-.58,-1,{r:1.7,l:2.8}]]},{id:"D",t:"@a:e w1 s3 @b:s",col:["C.b",1,2,"a"],a:[["tour",-1,-.5,0,1.5],["tour",-1,-.5,2,2.8],["tour",-2,0,0,2.8],["arbre",-2,0,0,{l:1.4,f:1}],["fleurs",-2,0,0,10],["tour",0,0,1,3],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",0,0,-1,1.1],["buisson",0,0,-1],["vigne",-1,-.03,1,{c:"w",l:.8}],["vigne",-1,-.03,3,{c:"w",l:1.2}]]},{id:"E",t:"@a:n s2 X:n",col:["D.b",3,-5,"a"],a:[["tour",0,-.5,0,1.3],["colonne",0,-.5,2,2.9],["tour",-1,0,1,2],["buisson",-1,0,1],["tour",0,0,3,1.4],["vasque",0,0,3],["fleurs",0,0,3,10],["tour",-1,0,0,1.3],["buisson",-1,0,0],["vigne",0,-.03,2,{c:"w",l:1.2}],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:3,s0:0}}}},{m:1,b:6,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 e-2 e1 @b:e",a:[["tour",1,-.5,0,5],["colonne",4,-2.5,0,3.3],["tour",0,0,1,5],["tourelle",0,0,1,1.5],["tour",1,0,-1,1.7],["arbre",1,0,-1,{l:2,f:0}],["tour",1,0,1,4.6],["vasque",1,0,1],["vigne",4,-2.03,0,{c:"s",l:.9}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e3 n1 @b:n",col:["A.b",1,-3,"a"],a:[["tour",3,-.5,0,4.9],["tour",1,-.5,0,2.4],["tour",2,0,-1,1.8],["vasque",2,0,-1],["fleurs",2,0,-1,10],["tour",1,0,-1,2.2],["cypres",1,0,-1,1],["fleurs",1,0,-1,10],["tour",4,0,0,1.2],["pavillon",4,0,0],["vigne",0,-.03,0,{c:"n",l:1.1}],["vigne",1,-.03,0,{c:"s",l:1.2}],["vigne",3,-.03,-1,{c:"e",l:.8}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"C",g:"a",r:[2,0],t:"@a:w e2 s1 @b:s",col:["B.b",3,5,"a",3],a:[]},{id:"D",t:"@a:n s3 e1 @b:e",col:["C.b",1,3,"a",null,0],a:[["tour",1,-.5,3,1.1],["colonne",0,-.5,2,1],["tour",-1,0,2,1.6],["arbre",-1,0,2,{l:1.7,f:1}],["fleurs",-1,0,2,10],["tour",1,0,2,2.3],["vasque",1,0,2],["tour",-1,0,1,3.1],["arbre",-1,0,1,{l:1.9,f:0}],["vigne",0,-.03,0,{c:"w",l:.6}],["vigne",0,-.03,1,{c:"e",l:1.1}],["roc",0,-.58,2,{r:1.1,l:1.8}]]},{id:"E",t:"@a:w e2 X:w",col:["D.b",5,2,"a"],a:[["colonne",2,-.5,0,4.6],["colonne",1,-.5,0,2.3],["tour",1,0,1,2.9],["buisson",1,0,1],["tour",2,0,1,2.2],["buisson",2,0,1],["vigne",0,-.03,0,{c:"s",l:1.1}],["vigne",1,-.03,0,{c:"n",l:.9}],["roc",1,-.58,0,{r:1.1,l:1.8}]]}],g:{a:{n:4,s0:0}}}},{m:2,b:6,d:{v:3,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",2,-.5,0,2],["tour",1,-.5,0,2.5],["tour",1,0,-1,1.9],["obelisque",1,0,-1,2.5],["tour",1,0,1,4.3],["statue",1,0,1,1.9],["banniere",0,-.02,0,{c:"s",l:.7}],["vigne",0,-.03,0,{c:"n",l:1.1}]]},{id:"B",t:"@a:w e2 n+2 n1 @b:n",col:["A.b",1,2,"a"],a:[["colonne",0,-.5,0,3.3],["colonne",1,-.5,0,4.7],["tour",0,0,-1,4.4],["statue",0,0,-1,1.8],["fleurs",0,0,-1,10],["tour",3,0,0,1.5],["pavillon",3,0,0],["banniere",1,-.02,0,{c:"s",l:.8}],["vigne",2,1.97,-3,{c:"e",l:.6}]]},{id:"C",t:"@a:s n2 w-2 w1 @b:w",col:["B.b",6,2,"a"],a:[["tour",-3,-2.5,-2,3.4],["tour",0,-.5,-1,3.3],["tour",1,0,-2,1.7],["jarre",1,0,-2],["fleurs",1,0,-2,10],["tour",-3,-2,-1,4.7],["jarre",-3,-2,-1],["fleurs",-3,-2,-1,10],["vigne",0,-.03,-1,{c:"e",l:1.1}],["vigne",0,-.03,-1,{c:"w",l:.9}]]},{id:"D",t:"@a:e w1 ( s2 @b:s ) n1 @c:n",col:["C.b",2,3,"a"],a:[["colonne",-1,-.5,1,2.9],["colonne",-1,-.5,2,3.4],["tour",0,0,-1,1.7],["pavillon",0,0,-1],["tour",-2,0,-1,3.2],["palmier",-2,0,-1,2],["fleurs",-2,0,-1,10],["banniere",-1,-.02,0,{c:"w",l:.8}]]},{id:"E",g:"a",d:[0,1,0],t:"@a:n s1 e1 @b:e",col:["D.b",7,3,"a",0],a:[]},{id:"F",t:"@a:w e1 s2 X:s",col:["E.b",1,-5,"a",null,1],a:[["colonne",0,-.5,0,4.4],["tour",1,-.5,0,3.5],["tour",0,0,-1,1.5],["pavillon",0,0,-1],["tour",0,0,1,1.5],["jarre",0,0,1],["tour",1,0,-1,3],["pyramide",1,0,-1,{r:.5}],["banniere",1,-.02,2,{c:"w",l:.7}]]}],g:{a:{n:2,s0:0}}}},{m:1,b:6,d:{v:5,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",3,-.5,0,2.3],["tour",2,-.5,0,2.3],["tour",-1,0,0,1.8],["cypres",-1,0,0,1.7],["fleurs",-1,0,0,10],["tour",1,0,1,3.1],["pavillon",1,0,1],["tour",0,0,1,1.2],["buisson",0,0,1],["vigne",3,-.03,0,{c:"s",l:.9}],["roc",2,-.58,0,{r:1.4,l:2.2}]]},{id:"B",t:"@a:w e1 s+1 s1 @b:s",col:["A.b",2,-3,"a"],a:[["tour",1,.5,2,3.1],["tour",0,-.5,0,1.7],["tour",1,0,-1,4.3],["arbre",1,0,-1,{l:1.8,f:2}],["fleurs",1,0,-1,10],["tour",2,1,2,4.6],["buisson",2,1,2],["tour",0,1,2,2],["vasque",0,1,2],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s3 w1 @b:w",col:["B.b",7,-5,"a"],a:[["colonne",0,-.5,0,3.8],["colonne",-1,-.5,3,1.5],["tour",-1,0,1,1.8],["cypres",-1,0,1,1.7],["tour",-1,0,2,5.5],["vasque",-1,0,2],["fleurs",-1,0,2,10],["tour",1,0,3,2.1],["buisson",1,0,3],["roc",0,-.58,2,{r:1.7,l:2.8}]]},{id:"D",g:"a",r:[-1,0],t:"@a:e w2 @b:w",col:["C.b",5,3,"a",0],a:[]},{id:"E",t:"@a:s n1 w2 X:w",col:["D.b",2,-3,"a",null,1],a:[["colonne",-1,-.5,-1,3.9],["tour",0,-.5,-1,3.4],["tour",-2,0,0,2.6],["buisson",-2,0,0],["tour",-2,0,-2,2.8],["vasque",-2,0,-2],["fleurs",-2,0,-2,10],["tour",1,0,0,4.2],["vasque",1,0,0],["fleurs",1,0,0,10],["vigne",0,-.03,-1,{c:"n",l:.6}],["vigne",-2,-.03,-1,{c:"w",l:.9}]]}],g:{a:{n:4,s0:3}}}},{m:1,b:6,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e2 n1 @b:n",a:[["tour",1,-.5,0,3.8],["tour",0,-.5,0,1.4],["tour",0,0,1,1.8],["vasque",0,0,1],["fleurs",0,0,1,10],["tour",1,0,-1,2.4],["cypres",1,0,-1,1.7],["fleurs",1,0,-1,10],["tour",3,0,-1,2.7],["vasque",3,0,-1],["fleurs",3,0,-1,10],["vigne",0,-.03,0,{c:"w",l:1}],["vigne",0,-.03,0,{c:"n",l:.8}],["vigne",1,-.03,0,{c:"s",l:1}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",d:[-1,0,0],t:"@a:s n1 @b:n",col:["A.b",0,-3,"a",2],a:[]},{id:"C",t:"@a:s n2 e+2 e1 @b:e",col:["B.b",3,3,"a",null,0],a:[["colonne",3,1.5,-2,2.7],["tour",0,-.5,-1,2.6],["tour",1,0,-1,4.1],["buisson",1,0,-1],["tour",3,2,-1,5.3],["pavillon",3,2,-1],["tour",-1,0,-1,1.7],["vasque",-1,0,-1],["fleurs",-1,0,-1,10],["vigne",0,-.03,0,{c:"e",l:.8}],["roc",0,-.58,-2,{r:1.7,l:2.8}]]},{id:"D",t:"@a:w e1 s2 @b:s",col:["C.b",0,2,"a"],a:[["tour",0,-.5,0,1.8],["tour",1,-.5,0,4.4],["tour",1,0,-1,2.4],["arbre",1,0,-1,{l:1.6,f:2}],["fleurs",1,0,-1,10],["tour",0,0,1,4.2],["buisson",0,0,1],["tour",0,0,-1,1.7],["pavillon",0,0,-1],["roc",1,-.58,1,{r:1.7,l:2.8}]]},{id:"E",t:"@a:n s1 s+1 s1 X:n",col:["D.b",7,-3,"a"],a:[["colonne",0,-.5,1,4.1],["colonne",0,-.5,0,1.6],["tour",-1,0,0,2.7],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",1,0,1,1.1],["buisson",1,0,1],["vigne",0,.97,3,{c:"e",l:1}],["vigne",0,.97,3,{c:"w",l:.8}]]}],g:{a:{n:3,s0:1}}}},{m:0,b:5,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 e+1 e1 @b:e",a:[["colonne",0,-.5,0,1.4],["colonne",1,-.5,0,5.1],["tour",3,1,1,1.2],["lanterne",3,1,1],["tour",0,0,-1,4.2],["pavillon",0,0,-1],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 s+1 s1 @b:s",col:["A.b",5,5,"a"],a:[["colonne",1,-.5,0,1.4],["colonne",0,-.5,0,1.4],["tour",1,0,-1,2.2],["vasque",1,0,-1],["fleurs",1,0,-1,10],["tour",3,0,0,4.6],["tourelle",3,0,0,1.4],["banniere",0,-.02,0,{c:"s",l:.6}],["vigne",2,-.03,0,{c:"n",l:.9}],["banniere",2,.98,2,{c:"e",l:.9}],["banniere",2,.98,2,{c:"w",l:.7}]]},{id:"C",t:"@a:n s1 s+2 s1 w+1 w1 @b:w",col:["B.b",7,-4,"a"],a:[["colonne",0,1.5,4,1.2],["tour",0,-.5,1,2.5],["tour",1,2,4,.9],["vasque",1,2,4],["tour",-1,0,1,3.3],["tourelle",-1,0,1,1.9],["banniere",0,-.02,0,{c:"e",l:.9}],["vigne",0,-.03,0,{c:"w",l:.7}]]},{id:"D",t:"@a:e w1 ( s1 @b:s ) n1 @c:n",col:["C.b",1,-3,"a"],a:[["tour",-1,-.5,1,4.6],["tour",-1,-.5,-1,3.3],["tour",0,0,1,1],["jarre",0,0,1],["fleurs",0,0,1,10],["tour",0,0,-1,3.5],["cypres",0,0,-1,1.8],["fleurs",0,0,-1,10]]},{id:"E",t:"@a:s n1 n+2 n1 e+1 e1 @b:e",col:["D.c",3,-3,"a"],a:[["tour",2,2.5,-4,4.6],["colonne",0,-.5,-1,2.1],["tour",-1,2,-4,3],["vasque",-1,2,-4],["fleurs",-1,2,-4,10],["tour",-1,0,-1,2.3],["vasque",-1,0,-1],["fleurs",-1,0,-1,10],["banniere",0,1.98,-4,{c:"n",l:.8}],["roc",0,1.42,-4,{r:1.7,l:2.8}]]},{id:"F",t:"@a:w e1 n2 X:n",col:["E.b",5,-3,"a"],a:[["tour",1,-.5,-2,5.2],["tour",0,-.5,0,1.6],["tour",0,0,-1,3],["jarre",0,0,-1],["fleurs",0,0,-1,10],["tour",2,0,-2,3.6],["tourelle",2,0,-2,2.4],["tour",0,0,1,5],["tourelle",0,0,1,1.8]]}]}},{m:1,b:7,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",1,-.5,0,2],["colonne",2,-.5,0,1.3],["tour",2,0,-1,4.1],["arbre",2,0,-1,{l:1.5,f:3}],["fleurs",2,0,-1,10],["tour",2,0,1,5.1],["buisson",2,0,1],["tour",0,0,1,2.7],["tourelle",0,0,1,1.1],["vigne",1,-.03,0,{c:"s",l:.8}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",d:[0,0,1],t:"@a:w e1 n1 @b:n",col:["A.b",7,2,"a",0],a:[]},{id:"C",t:"@a:s n2 w-1 w1 @b:w",col:["B.b",4,4,"a",null,1],a:[["colonne",0,-.5,-1,1.6],["tour",0,-.5,0,3.1],["tour",1,0,0,4],["buisson",1,0,0],["tour",1,0,-1,2.8],["vasque",1,0,-1],["fleurs",1,0,-1,10],["tour",1,0,-2,1.2],["buisson",1,0,-2]]},{id:"D",g:"b",r:[1,0],t:"@a:w e2 @b:e",col:["C.b",5,-5,"a",2],a:[]},{id:"E",t:"@a:s n1 e2 X:e",col:["D.b",2,-2,"a",null,3],a:[["colonne",0,-.5,0,3.1],["colonne",0,-.5,-1,1.8],["tour",1,0,0,2],["vasque",1,0,0],["tour",2,0,-2,2.8],["buisson",2,0,-2],["tour",-1,0,-1,4.8],["arbre",-1,0,-1,{l:1.9,f:0}],["vigne",0,-.03,-1,{c:"n",l:1.2}],["roc",1,-.58,-1,{r:1.7,l:2.8}]]}],g:{a:{n:2,s0:0},b:{n:4,s0:1}}}},{m:1,b:3,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 e+2 e1 @b:e",a:[["colonne",0,-.5,0,2.3],["colonne",1,-.5,0,2.6],["tour",4,2,1,2.6],["arbre",4,2,1,{l:1.5,f:0}],["tour",-1,0,0,1.2],["buisson",-1,0,0],["tour",0,0,1,1.5],["vasque",0,0,1],["fleurs",0,0,1,10],["vigne",0,-.03,0,{c:"n",l:.7}],["vigne",1,-.03,0,{c:"s",l:.7}],["vigne",1,-.03,0,{c:"n",l:1.1}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[0,-1],t:"@a:s n2 @b:n",col:["A.b",5,-4,"a",1],a:[]},{id:"C",t:"@a:s n3 @b:n",col:["B.b",7,-4,"a",null,0],a:[["tour",0,-.5,-2,2.9],["tour",0,-.5,0,5],["tour",1,0,0,1.1],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",-1,0,0,3.8],["pavillon",-1,0,0],["tour",-1,0,-3,2.9],["tourelle",-1,0,-3,1.8],["vigne",0,-.03,-2,{c:"e",l:.5}],["roc",0,-.58,-2,{r:1.7,l:2.8}]]},{id:"D",t:"@a:s n2 X:s",col:["C.b",7,3,"a"],a:[["colonne",0,-.5,-1,4.8],["colonne",0,-.5,0,5],["tour",1,0,0,3.1],["vasque",1,0,0],["tour",-1,0,0,4.4],["tourelle",-1,0,0,1.9],["tour",0,0,-3,5.4],["statue",0,0,-3,1.5],["fleurs",0,0,-3,10],["vigne",0,-.03,-1,{c:"w",l:1}],["roc",0,-.58,-1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:1}}}},{m:2,b:5,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",1,-.5,0,4.2],["colonne",2,-.5,0,2.2],["tour",1,0,-1,1.9],["jarre",1,0,-1],["tour",0,0,-1,2.9],["pavillon",0,0,-1],["banniere",0,-.02,0,{c:"s",l:.9}],["vigne",0,-.03,0,{c:"w",l:.7}]]},{id:"B",t:"@a:w e2 @b:e",col:["A.b",2,-2,"a"],a:[["tour",0,-.5,0,3.3],["tour",1,-.5,0,4.4],["tour",2,0,1,1.5],["jarre",2,0,1],["tour",1,0,1,2.6],["jarre",1,0,1],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:w e1 s3 @b:s",col:["B.b",1,-2,"a"],a:[["colonne",0,-.5,0,4.5],["colonne",1,-.5,0,4.6],["tour",0,0,1,2.8],["jarre",0,0,1],["tour",2,0,1,4.2],["pyramide",2,0,1,{r:.5}],["banniere",1,-.02,0,{c:"n",l:.9}],["banniere",1,-.02,2,{c:"e",l:.6}]]},{id:"D",g:"a",d:[0,2,0],t:"@a:n s1 @b:s",col:["C.b",2,2,"a",2],a:[]},{id:"E",t:"@a:n s1 X:n",col:["D.b",3,2,"a",null,0],a:[["tour",0,-.5,0,2.7],["tour",0,-.5,1,4.1],["tour",1,0,1,1.5],["statue",1,0,1,1.8],["tour",-1,0,0,4.2],["palmier",-1,0,0,2.1],["fleurs",-1,0,0,10],["tour",-1,0,1,4],["tourelle",-1,0,1,1.9],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:3,s0:1}}}},{m:0,b:4,d:{v:4,p:[{id:"A",at:[0,0,0],t:"S e2 s3 @b:s",a:[["tour",1,-.5,0,2.6],["colonne",2,-.5,0,2.2],["colonne",2,-.5,1,4.2],["tour",1,0,2,1.4],["jarre",1,0,2],["tour",3,0,0,1.7],["pavillon",3,0,0],["banniere",2,-.02,2,{c:"e",l:.9}],["banniere",2,-.02,3,{c:"e",l:.9}]]},{id:"B",t:"@a:n s2 w1 @b:w",col:["A.b",3,4,"a"],a:[["colonne",0,-.5,0,2.9],["tour",0,-.5,1,1.4],["tour",-1,0,1,1.1],["dome",-1,0,1,{r:.45}],["tour",1,0,1,3.7],["vasque",1,0,1],["fleurs",1,0,1,10],["vigne",-1,-.03,2,{c:"s",l:1.2}]]},{id:"C",t:"@a:e w2 ( s1 @b:s ) n1 @c:n",col:["B.b",1,-4,"a"],a:[["colonne",0,-.5,0,4.7],["colonne",-1,-.5,0,4.8],["tour",-1,0,-1,1.9],["tourelle",-1,0,-1,2],["tour",-3,0,-1,3.8],["vasque",-3,0,-1],["vigne",0,-.03,0,{c:"n",l:.7}],["banniere",-2,-.02,0,{c:"w",l:.9}]]},{id:"D",t:"@a:n s1 e-1 e1 @b:e",col:["C.b",0,2,"a"],a:[["tour",2,-1.5,1,2.4],["tour",0,-.5,1,5.2],["tour",-1,0,1,4.3],["statue",-1,0,1,1.6],["fleurs",-1,0,1,10],["tour",2,-1,0,5],["tourelle",2,-1,0,1.6],["vigne",0,-.03,0,{c:"w",l:.8}],["roc",0,-.58,1,{r:1.7,l:2.8}]]},{id:"E",t:"@a:w e1 e+2 e1 X:w",col:["D.b",1,-5,"a"],a:[["colonne",0,-.5,0,1.6],["colonne",4,1.5,0,3.4],["tour",0,0,1,4.2],["lanterne",0,0,1],["tour",5,2,0,2.1],["tourelle",5,2,0,1.9],["tour",4,2,-1,1.5],["pavillon",4,2,-1],["vigne",0,-.03,0,{c:"n",l:.8}],["vigne",1,-.03,0,{c:"n",l:1.1}]]}]}},{m:1,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",0,-.5,0,1.3],["tour",1,-.5,0,2.7],["tour",1,0,1,3.5],["buisson",1,0,1],["tour",2,0,1,3.1],["tourelle",2,0,1,1.7],["tour",-1,0,0,1.5],["cypres",-1,0,0,1.4],["vigne",1,-.03,0,{c:"n",l:.6}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e3 @b:e",col:["A.b",5,4,"a"],a:[["colonne",2,-.5,0,4.4],["colonne",1,-.5,0,1.6],["tour",0,0,1,2.4],["buisson",0,0,1],["tour",2,0,1,2.5],["buisson",2,0,1],["tour",3,0,-1,1.1],["vasque",3,0,-1],["vigne",2,-.03,0,{c:"n",l:.5}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:w e1 n3 @b:n",col:["B.b",5,-3,"a"],a:[["tour",1,-.5,-1,3.1],["colonne",0,-.5,0,3.5],["tour",2,0,-2,2.4],["arbre",2,0,-2,{l:1.9,f:1}],["fleurs",2,0,-2,10],["tour",0,0,-1,.6],["vasque",0,0,-1],["fleurs",0,0,-1,10],["tour",0,0,-3,1.7],["arbre",0,0,-3,{l:1.5,f:3}],["vigne",1,-.03,0,{c:"s",l:.7}],["vigne",1,-.03,-3,{c:"e",l:.9}]]},{id:"D",g:"a",d:[1,0,0],t:"@a:s n1 w1 @b:w",col:["C.b",7,-3,"a",0],a:[]},{id:"E",t:"@a:e w1 s2 X:s",col:["D.b",3,2,"a",null,1],a:[["tour",0,-.5,0,3.6],["colonne",-1,-.5,0,1.8],["tour",0,0,2,2.8],["cypres",0,0,2,1.7],["fleurs",0,0,2,10],["tour",0,0,-1,2.9],["arbre",0,0,-1,{l:1.4,f:3}],["fleurs",0,0,-1,10],["tour",-2,0,1,4.9],["vasque",-2,0,1],["fleurs",-2,0,1,10],["vigne",-1,-.03,1,{c:"e",l:.6}],["roc",-1,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:2,s0:1}}}},{m:1,b:6,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 e-2 e1 @b:e",a:[["tour",4,-2.5,0,4.5],["tour",1,-.5,0,4.8],["tour",0,0,-1,1.9],["vasque",0,0,-1],["fleurs",0,0,-1,10],["tour",0,0,1,2.8],["vasque",0,0,1],["tour",1,0,1,1.5],["vasque",1,0,1],["fleurs",1,0,1,10],["vigne",4,-2.03,0,{c:"s",l:.5}],["vigne",4,-2.03,0,{c:"n",l:.6}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 s2 @b:s",col:["A.b",5,-2,"a"],a:[["colonne",1,-.5,2,1.2],["colonne",1,-.5,1,1.2],["tour",0,0,-1,2.8],["buisson",0,0,-1],["tour",0,0,1,1.2],["buisson",0,0,1],["tour",2,0,0,3.3],["cypres",2,0,0,1.8],["fleurs",2,0,0,10],["vigne",1,-.03,0,{c:"n",l:.6}],["vigne",1,-.03,1,{c:"e",l:.9}],["vigne",1,-.03,2,{c:"w",l:1.1}],["roc",1,-.58,1,{r:1.4,l:2.2}]]},{id:"C",g:"a",r:[2,0],t:"@a:w e2 s1 @b:s",col:["B.b",7,-3,"a",1],a:[]},{id:"D",t:"@a:s n1 w+2 w1 @b:w",col:["C.b",2,-2,"a",null,2],a:[["tour",-3,1.5,-1,4.6],["colonne",0,-.5,-1,2.2],["tour",-3,2,0,3.1],["vasque",-3,2,0],["fleurs",-3,2,0,10],["tour",1,0,-1,3.5],["pavillon",1,0,-1],["tour",-3,2,-2,3.8],["pavillon",-3,2,-2],["vigne",0,-.03,0,{c:"w",l:.5}],["roc",0,-.58,-1,{r:1.7,l:2.8}]]},{id:"E",t:"@a:e w1 X:e",col:["D.b",1,5,"a"],a:[["colonne",0,-.5,0,.8],["tour",0,0,-1,1.5],["arbre",0,0,-1,{l:1.9,f:2}],["fleurs",0,0,-1,10],["tour",-1,0,-1,.9],["arbre",-1,0,-1,{l:1.6,f:3}],["fleurs",-1,0,-1,10],["vigne",0,-.03,0,{c:"s",l:.5}]]}],g:{a:{n:4,s0:0}}}},{m:2,b:6,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 e+1 e1 @b:e",a:[["colonne",3,.5,0,3.9],["colonne",0,-.5,0,4.8],["tour",1,0,-1,4.7],["jarre",1,0,-1],["tour",0,0,-1,3.7],["statue",0,0,-1,1.8],["fleurs",0,0,-1,10],["banniere",1,-.02,0,{c:"s",l:.8}]]},{id:"B",g:"a",d:[0,1,0],t:"@a:w e1 @b:e",col:["A.b",4,0,"a",1],a:[]},{id:"C",t:"@a:w e1 s-2 s1 @b:s",col:["B.b",2,-2,"a",null,2],a:[["colonne",1,-.5,0,2.1],["tour",0,-.5,0,2.6],["tour",0,0,-1,4.3],["tourelle",0,0,-1,1.1],["tour",1,0,-1,5.1],["tourelle",1,0,-1,1.7]]},{id:"D",t:"@a:n s1 e1 @b:e",col:["C.b",7,-5,"a"],a:[["colonne",0,-.5,0,5],["colonne",0,-.5,1,4.2],["tour",0,0,2,3.9],["palmier",0,0,2,1.7],["fleurs",0,0,2,10],["tour",1,0,2,4.8],["palmier",1,0,2,2.2],["banniere",0,-.02,1,{c:"w",l:.8}]]},{id:"E",t:"@a:w e1 ( n2 @b:n ) s1 @c:s",col:["D.b",6,2,"a"],a:[["tour",0,-.5,0,3.7],["tour",1,-.5,-2,3.2],["tour",2,0,0,2.6],["jarre",2,0,0],["fleurs",2,0,0,10],["tour",0,0,-1,3.3],["jarre",0,0,-1],["fleurs",0,0,-1,10],["banniere",1,-.02,1,{c:"w",l:.8}]]},{id:"F",t:"@a:n s1 X:n",col:["E.c",2,3,"a"],a:[["colonne",0,-.5,1,4.1],["colonne",0,-.5,0,1.3],["tour",1,0,0,4.7],["tourelle",1,0,0,2.1],["tour",-1,0,0,.7],["jarre",-1,0,0],["fleurs",-1,0,0,10],["tour",0,0,2,4.4],["jarre",0,0,2],["fleurs",0,0,2,10]]}],g:{a:{n:3,s0:2}}}},{m:1,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e1 e+2 e1 @b:e",a:[["colonne",4,1.5,0,1.9],["tour",1,-.5,0,1.7],["tour",1,0,1,1.2],["arbre",1,0,1,{l:1.7,f:3}],["tour",4,2,-1,.9],["vasque",4,2,-1],["tour",0,0,1,4.6],["pavillon",0,0,1],["vigne",0,-.03,0,{c:"n",l:1.2}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 s1 @b:s",col:["A.b",7,2,"a"],a:[["colonne",0,-.5,0,3.5],["colonne",1,-.5,0,3],["tour",1,0,1,2.1],["arbre",1,0,1,{l:1.8,f:0}],["fleurs",1,0,1,10],["tour",0,0,-1,3],["arbre",0,0,-1,{l:1.7,f:1}],["fleurs",0,0,-1,10],["tour",3,0,0,1.3],["vasque",3,0,0],["fleurs",3,0,0,10]]},{id:"C",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["B.b",6,-4,"a",1],a:[]},{id:"D",t:"@a:e w1 s+1 s1 @b:s",col:["C.b",5,5,"a",null,2],a:[["tour",-1,-.5,0,4],["colonne",0,-.5,0,2.2],["tour",-1,0,-1,3.8],["buisson",-1,0,-1],["tour",-2,0,0,1.9],["tourelle",-2,0,0,2],["tour",0,1,2,2],["arbre",0,1,2,{l:1.8,f:2}],["fleurs",0,1,2,10],["roc",-1,-.58,0,{r:1.4,l:2.2}]]},{id:"E",t:"@a:n s2 X:n",col:["D.b",3,-3,"a"],a:[["tour",0,-.5,1,1.2],["colonne",0,-.5,2,1.3],["tour",1,0,2,1.8],["cypres",1,0,2,1.2],["fleurs",1,0,2,10],["tour",0,0,3,1.5],["arbre",0,0,3,{l:1.8,f:0}],["tour",-1,0,2,1.3],["arbre",-1,0,2,{l:1.2,f:0}],["fleurs",-1,0,2,10],["vigne",0,-.03,0,{c:"e",l:1.2}],["vigne",0,-.03,1,{c:"e",l:1.2}],["vigne",0,-.03,1,{c:"w",l:1.2}]]}],g:{a:{n:4,s0:2}}}},{m:2,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e2 n1 @b:n",a:[["colonne",2,-.5,0,3.9],["tour",0,-.5,0,2],["tour",-1,0,0,5.4],["pavillon",-1,0,0],["tour",0,0,1,3.4],["palmier",0,0,1,2],["fleurs",0,0,1,10],["banniere",2,-.02,0,{c:"e",l:1}]]},{id:"B",g:"a",r:[0,-1],t:"@a:s n1 n+1 n1 @b:n",col:["A.b",5,2,"a",0],a:[]},{id:"C",t:"@a:w e1 n+1 n1 @b:n",col:["B.b",1,5,"a",null,1],a:[["colonne",1,.5,-2,3.3],["tour",0,-.5,0,2.2],["tour",2,0,0,5.1],["obelisque",2,0,0,2.4],["tour",0,1,-2,1.9],["obelisque",0,1,-2,2.1]]},{id:"D",t:"@a:s n2 w+2 w1 @b:w",col:["C.b",7,-2,"a"],a:[["colonne",-3,1.5,-2,2.8],["tour",0,-.5,-1,1.4],["tour",1,0,-1,1.6],["jarre",1,0,-1],["tour",-1,0,-1,3.5],["obelisque",-1,0,-1,2.2]]},{id:"E",t:"@a:e w2 X:e",col:["D.b",5,-4,"a"],a:[["colonne",0,-.5,0,4.8],["tour",-2,-.5,0,4.3],["tour",-2,0,1,4.6],["pyramide",-2,0,1,{r:.5}],["tour",0,0,1,2.8],["pavillon",0,0,1],["tour",-1,0,1,2.2],["jarre",-1,0,1],["fleurs",-1,0,1,10],["banniere",-2,-.02,0,{c:"n",l:.8}],["roc",-1,-.58,0,{r:1.4,l:2.2}]]}],g:{a:{n:4,s0:1}}}},{m:1,b:6,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,2.4],["tour",1,-.5,0,3.1],["tour",1,0,1,1.7],["vasque",1,0,1],["fleurs",1,0,1,10],["tour",0,0,-1,1.2],["vasque",0,0,-1],["fleurs",0,0,-1,10],["tour",-1,0,0,2.5],["buisson",-1,0,0],["vigne",0,-.03,0,{c:"s",l:.9}]]},{id:"B",t:"@a:w e1 ( n1 @b:n ) s2 @c:s",col:["A.b",5,2,"a"],a:[["tour",1,-.5,2,3.5],["colonne",1,-.5,1,1.5],["tour",0,0,1,1.6],["arbre",0,0,1,{l:1.9,f:1}],["fleurs",0,0,1,10],["tour",0,0,2,2.7],["buisson",0,0,2],["tour",2,0,-1,3.7],["vasque",2,0,-1],["fleurs",2,0,-1,10],["vigne",1,-.03,1,{c:"e",l:1}],["vigne",1,-.03,2,{c:"e",l:1.2}],["roc",1,-.58,-1,{r:1.1,l:1.8}]]},{id:"C",t:"@a:s n1 e+1 e1 @b:e",col:["B.b",3,4,"a"],a:[["tour",0,-.5,0,2.6],["tour",0,-.5,-1,1.2],["tour",1,0,0,.6],["arbre",1,0,0,{l:1.1,f:0}],["fleurs",1,0,0,10],["tour",2,1,0,.5],["buisson",2,1,0],["tour",0,0,-2,2.8],["pavillon",0,0,-2],["vigne",2,.97,-1,{c:"n",l:.7}]]},{id:"D",g:"a",d:[0,0,-1],t:"@a:w e1 n1 @b:n",col:["C.b",4,-4,"a",0],a:[]},{id:"E",t:"@a:s n1 n+2 n1 X:s",col:["D.b",7,-4,"a",null,1],a:[["colonne",0,-.5,-1,3.9],["tour",0,1.5,-4,3.3],["tour",-1,0,0,2],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",1,0,0,.6],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",0,2,-5,2.2],["arbre",0,2,-5,{l:1.8,f:0}],["fleurs",0,2,-5,10],["roc",0,-.58,-1,{r:1.7,l:2.8}]]}],g:{a:{n:3,s0:2}}}},{m:2,b:7,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",0,-.5,0,2.3],["tour",1,-.5,0,3.7],["tour",0,0,-1,5.2],["jarre",0,0,-1],["tour",1,0,-1,2.7],["jarre",1,0,-1],["fleurs",1,0,-1,10]]},{id:"B",t:"@a:w e1 s-1 s1 @b:s",col:["A.b",3,-2,"a"],a:[["colonne",1,-.5,0,3.7],["colonne",0,-.5,0,1.9],["tour",1,0,-1,4.8],["pyramide",1,0,-1,{r:.5}],["tour",0,0,-1,2.1],["pyramide",0,0,-1,{r:.5}]]},{id:"C",g:"g",r:[0,1],t:"@a:n s1 s+1 s1 @b:s",col:["B.b",7,-5,"a",0],a:[]},{id:"D",t:"@a:w e2 n-1 n1 @b:n",col:["C.b",3,0,"a",null,3],a:[["tour",0,-.5,0,1.4],["colonne",1,-.5,0,1.4],["tour",0,0,1,5],["pyramide",0,0,1,{r:.5}],["tour",3,0,0,.9],["jarre",3,0,0],["fleurs",3,0,0,10],["vigne",1,-.03,0,{c:"n",l:.8}],["banniere",2,-.02,0,{c:"s",l:1}],["banniere",2,-1.02,-2,{c:"e",l:.9}]]},{id:"E",g:"g",r:[0,1],sens:-1,t:"@a:n s2 @b:s",col:["D.b",5,0,"a",2],a:[]},{id:"F",t:"@a:e w1 X:e",col:["E.b",4,2,"a",null,3],a:[["colonne",0,-.5,0,3.6],["tour",-1,-.5,0,1.8],["tour",-2,0,0,4.1],["tourelle",-2,0,0,1.6],["tour",0,0,1,1.6],["obelisque",0,0,1,2.5],["tour",0,0,-1,1.2],["jarre",0,0,-1],["fleurs",0,0,-1,10],["vigne",-1,-.03,0,{c:"n",l:1.2}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{g:{n:4,s0:1}}}},{m:0,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",2,-.5,0,4.3],["colonne",3,-.5,0,3.2],["tour",0,0,1,2],["vasque",0,0,1],["tour",-1,0,0,4.1],["dome",-1,0,0,{r:.45}],["banniere",1,-.02,0,{c:"n",l:.7}],["banniere",2,-.02,0,{c:"s",l:1}],["banniere",3,-.02,0,{c:"s",l:.7}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 ( n2 @c:n ) e2 @b:e",col:["A.b",1,5,"a"],a:[["tour",1,-.5,-2,1.8],["tour",1,-.5,-1,5],["tour",3,-.5,0,3.9],["tour",1,0,1,2.4],["dome",1,0,1,{r:.45}],["tour",2,0,1,2.8],["dome",2,0,1,{r:.45}],["banniere",1,-.02,-2,{c:"e",l:.8}],["banniere",1,-.02,-2,{c:"w",l:.9}],["banniere",3,-.02,0,{c:"s",l:.9}]]},{id:"C",t:"@a:s n1 ( w+1 w1 @b:w ) e1 @c:e",col:["B.c",0,-2,"a"],a:[["tour",0,-.5,-1,1.6],["colonne",1,-.5,-1,3.9],["tour",1,0,0,1.3],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",-2,1,0,1.5],["statue",-2,1,0,1.6],["fleurs",-2,1,0,10],["roc",-2,.42000000000000004,-1,{r:1.7,l:2.8}]]},{id:"D",t:"@a:w e1 ( n+1 n1 @b:n ) s1 @c:s",col:["C.c",3,-2,"a"],a:[["colonne",0,-.5,0,2.1],["tour",1,-.5,0,5],["tour",0,0,1,2.9],["jarre",0,0,1],["fleurs",0,0,1,10],["tour",0,0,-1,4.3],["dome",0,0,-1,{r:.45}],["roc",1,.42000000000000004,-2,{r:1.7,l:2.8}]]},{id:"E",t:"@a:n s2 ( e1 @b:e ) w1 @c:w",col:["D.c",7,-5,"a"],a:[["tour",0,-.5,0,3.8],["tour",0,-.5,1,1.6],["tour",0,0,3,3.7],["tourelle",0,0,3,2.1],["tour",1,0,3,2.5],["vasque",1,0,3],["fleurs",1,0,3,10],["banniere",0,-.02,0,{c:"e",l:.6}],["vigne",-1,-.03,2,{c:"n",l:.8}],["roc",0,-.58,2,{r:1.7,l:2.8}]]},{id:"F",t:"@a:w e2 X:w",col:["E.b",1,2,"a"],a:[["tour",1,-.5,0,2.7],["colonne",0,-.5,0,4.4],["tour",0,0,1,2.2],["lanterne",0,0,1],["tour",0,0,-1,3.1],["lanterne",0,0,-1],["tour",2,0,-1,4.4],["cypres",2,0,-1,1.7],["fleurs",2,0,-1,10],["vigne",1,-.03,0,{c:"s",l:1}]]}]}},{m:1,b:7,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",0,-.5,0,1.9],["tour",1,-.5,0,5.1],["tour",2,0,-1,3.4],["statue",2,0,-1,1.5],["fleurs",2,0,-1,10],["tour",0,0,-1,4.5],["arbre",0,0,-1,{l:1.7,f:3}],["tour",1,0,-1,5.1],["cypres",1,0,-1,1.6],["vigne",0,-.03,0,{c:"w",l:1.3}],["vigne",1,-.03,0,{c:"s",l:1.2}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",d:[0,0,1],t:"@a:w e1 n1 @b:n",col:["A.b",7,3,"a",1],a:[]},{id:"C",t:"@a:s n1 e+1 e1 @b:e",col:["B.b",0,-2,"a",null,0],a:[["colonne",0,-.5,-1,5],["tour",2,.5,-1,2.1],["tour",0,0,-2,3.2],["pavillon",0,0,-2],["tour",2,1,-2,2.9],["vasque",2,1,-2],["fleurs",2,1,-2,10],["tour",-1,0,-1,1.4],["cypres",-1,0,-1,1.7],["fleurs",-1,0,-1,10],["vigne",2,.97,-1,{c:"s",l:1}],["roc",0,-.58,-1,{r:1.4,l:2.2}]]},{id:"D",g:"b",r:[0,-1],t:"@a:s n2 @b:n",col:["C.b",5,-5,"a",1],a:[]},{id:"E",t:"@a:e w1 s1 X:s",col:["D.b",4,4,"a",null,3],a:[["tour",0,-.5,0,4],["tour",-1,-.5,0,5.1],["tour",-2,0,1,4.2],["arbre",-2,0,1,{l:1.7,f:0}],["fleurs",-2,0,1,10],["tour",-1,0,-1,.6],["buisson",-1,0,-1],["tour",-2,0,0,1.5],["vasque",-2,0,0],["fleurs",-2,0,0,10],["vigne",-1,-.03,1,{c:"s",l:1}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:2,s0:0},b:{n:4,s0:2}}}},{m:0,b:3,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["tour",2,-.5,0,1.3],["tour",3,-.5,0,5.2],["tour",3,0,-1,1.6],["vasque",3,0,-1],["fleurs",3,0,-1,10],["tour",0,0,-1,5.1],["pavillon",0,0,-1],["banniere",2,-.02,0,{c:"s",l:.8}],["banniere",3,-.02,0,{c:"s",l:.7}]]},{id:"B",t:"@a:w e1 n+1 n1 @b:n",col:["A.b",4,-2,"a"],a:[["colonne",0,-.5,0,4.6],["colonne",1,-.5,0,2.5],["tour",0,0,1,1.5],["lanterne",0,0,1],["tour",0,0,-1,3],["vasque",0,0,-1],["fleurs",0,0,-1,10],["vigne",1,-.03,0,{c:"e",l:.8}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:s n1 w-1 w1 @b:w",col:["B.b",0,-2,"a"],a:[["colonne",0,-.5,0,3.3],["tour",0,-.5,-1,3.1],["tour",-2,-1,-2,2.3],["lanterne",-2,-1,-2],["tour",1,0,0,3.4],["lanterne",1,0,0],["banniere",-2,-1.02,-1,{c:"s",l:.9}]]},{id:"D",t:"@a:e w1 X:e",col:["C.b",6,-2,"a"],a:[["colonne",0,-.5,0,3.8],["colonne",-1,-.5,0,4.1],["tour",-2,0,0,5.1],["tourelle",-2,0,0,1.4],["tour",-1,0,1,4.5],["dome",-1,0,1,{r:.45}],["tour",-1,0,-1,2.2],["dome",-1,0,-1,{r:.45}],["vigne",0,-.03,0,{c:"n",l:.9}]]}]}},{m:1,b:3,d:{v:4,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",0,-.5,0,3],["colonne",1,-.5,0,1.6],["tour",1,0,1,5.1],["arbre",1,0,1,{l:1.7,f:3}],["fleurs",1,0,1,10],["tour",-1,0,0,1.5],["arbre",-1,0,0,{l:1.6,f:2}],["fleurs",-1,0,0,10],["tour",0,0,1,1.5],["tourelle",0,0,1,1.3],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 @b:e",col:["A.b",1,3,"a"],a:[["tour",0,-.5,0,1.9],["colonne",1,-.5,0,1.3],["tour",0,0,-1,5.4],["vasque",0,0,-1],["tour",0,0,1,1.4],["vasque",0,0,1],["tour",2,0,-1,1.9],["arbre",2,0,-1,{l:1.5,f:0}],["fleurs",2,0,-1,10],["vigne",2,-.03,0,{c:"s",l:.6}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",g:"a",r:[0,1],t:"@a:n s2 @b:s",col:["B.b",1,-3,"a",3],a:[]},{id:"D",t:"@a:n s1 s+1 s1 X:n",col:["C.b",7,-5,"a",null,0],a:[["colonne",0,-.5,1,3.6],["colonne",0,.5,3,5],["tour",-1,1,3,1.7],["arbre",-1,1,3,{l:1.4,f:2}],["fleurs",-1,1,3,10],["tour",1,1,3,1.8],["vasque",1,1,3],["fleurs",1,1,3,10],["tour",0,1,4,4.9],["pavillon",0,1,4],["vigne",0,-.03,1,{c:"w",l:1.2}],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:3}}}},{m:2,b:5,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",3,-.5,0,1.1],["tour",0,0,-1,1.9],["obelisque",0,0,-1,2.1],["tour",-1,0,0,4.9],["palmier",-1,0,0,2.1],["fleurs",-1,0,0,10]]},{id:"B",g:"a",d:[0,-2,0],t:"@a:w e1 n1 @b:n",col:["A.b",4,-3,"a",0],a:[]},{id:"C",t:"@a:s n3 @b:n",col:["B.b",7,0,"a",null,1],a:[["colonne",0,-.5,-3,1.4],["colonne",0,-.5,-1,3.9],["tour",1,0,-1,5.3],["tourelle",1,0,-1,2.4],["tour",-1,0,-2,3.8],["jarre",-1,0,-2],["fleurs",-1,0,-2,10],["banniere",0,-.02,0,{c:"w",l:.7}]]},{id:"D",t:"@a:s n1 w2 @b:w",col:["C.b",7,-2,"a"],a:[["tour",-1,-.5,-1,2.9],["colonne",0,-.5,-1,4.2],["tour",-1,0,0,3.8],["palmier",-1,0,0,1.7],["fleurs",-1,0,0,10],["tour",-2,0,-2,1.6],["obelisque",-2,0,-2,2.1],["banniere",0,-.02,-1,{c:"n",l:.8}],["banniere",-2,-.02,-1,{c:"s",l:1}]]},{id:"E",t:"@a:e w1 w+1 w1 X:e",col:["D.b",1,4,"a"],a:[["tour",-1,-.5,0,5],["colonne",-3,.5,0,5.1],["tour",-3,1,1,4.6],["palmier",-3,1,1,2],["tour",-1,0,-1,4.5],["pyramide",-1,0,-1,{r:.5}],["tour",0,0,1,4.1],["jarre",0,0,1],["fleurs",0,0,1,10],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:3,s0:1}}}},{m:0,b:4,d:{v:3,p:[{id:"A",at:[0,0,0],t:"S e2 n2 @b:n",a:[["tour",2,-.5,-2,4.5],["tour",2,-.5,-1,4.3],["tour",3,0,-1,4.3],["dome",3,0,-1,{r:.45}],["tour",0,0,1,1.7],["tourelle",0,0,1,1.8],["vigne",0,-.03,0,{c:"w",l:1.2}],["vigne",2,-.03,-2,{c:"w",l:.9}]]},{id:"B",t:"@a:s n2 w-1 w1 @b:w",col:["A.b",0,-2,"a"],a:[["colonne",0,-.5,-1,3.8],["colonne",0,-.5,0,3.3],["tour",1,0,-1,.9],["lanterne",1,0,-1],["tour",-2,-1,-3,4.2],["pavillon",-2,-1,-3],["banniere",0,-.02,0,{c:"e",l:.8}],["vigne",0,-.03,-2,{c:"e",l:1.2}]]},{id:"C",t:"@a:e w1 n-1 n1 @b:n",col:["B.b",1,4,"a"],a:[["tour",-1,-1.5,-2,2.9],["colonne",-1,-.5,0,4.3],["tour",0,-1,-2,3],["vasque",0,-1,-2],["fleurs",0,-1,-2,10],["tour",-2,-1,-2,1.5],["tourelle",-2,-1,-2,1.2],["roc",-1,-.58,0,{r:1.7,l:2.8}]]},{id:"D",t:"@a:s n2 e1 @b:e",col:["C.b",7,2,"a"],a:[["tour",0,-.5,-1,.9],["colonne",0,-.5,-2,2.9],["tour",0,0,-3,2],["vasque",0,0,-3],["fleurs",0,0,-3,10],["tour",1,0,-1,.9],["dome",1,0,-1,{r:.45}],["banniere",0,-.02,-2,{c:"w",l:.9}]]},{id:"E",t:"@a:w e1 X:w",col:["D.b",4,-2,"a"],a:[["colonne",0,-.5,0,5.1],["tour",1,-.5,0,2.5],["tour",1,0,1,1.4],["cypres",1,0,1,1.5],["tour",2,0,0,2.3],["cypres",2,0,0,1.5],["tour",1,0,-1,2.4],["jarre",1,0,-1],["fleurs",1,0,-1,10],["banniere",0,-.02,0,{c:"s",l:.7}]]}]}},{m:1,b:5,d:{v:5,p:[{id:"A",at:[0,0,0],t:"S e1 e-2 e1 @b:e",a:[["colonne",0,-.5,0,1.4],["tour",1,-.5,0,2.3],["tour",0,0,1,5.4],["cypres",0,0,1,1.6],["fleurs",0,0,1,10],["tour",-1,0,0,1.3],["arbre",-1,0,0,{l:1.7,f:0}],["tour",0,0,-1,1.1],["buisson",0,0,-1],["vigne",4,-2.03,0,{c:"n",l:1.2}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 s2 @b:s",col:["A.b",6,2,"a"],a:[["colonne",2,-.5,0,1.8],["tour",2,-.5,1,1.8],["tour",2,0,-1,2.3],["vasque",2,0,-1],["fleurs",2,0,-1,10],["tour",1,0,1,4.7],["pavillon",1,0,1],["tour",1,0,2,1.6],["pavillon",1,0,2],["vigne",2,-.03,1,{c:"e",l:.6}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s1 w3 @b:w",col:["B.b",2,2,"a"],a:[["colonne",0,-.5,0,1.6],["tour",0,-.5,1,1.6],["tour",1,0,1,4],["statue",1,0,1,1.6],["tour",-3,0,0,1.6],["cypres",-3,0,0,1.5],["tour",-1,0,2,1.6],["buisson",-1,0,2],["vigne",0,-.03,0,{c:"e",l:.6}],["vigne",0,-.03,1,{c:"s",l:.8}],["vigne",-3,-.03,1,{c:"s",l:.7}],["roc",-1,-.58,1,{r:1.1,l:1.8}]]},{id:"D",g:"a",d:[0,0,2],t:"@a:e w1 s1 @b:s",col:["C.b",5,0,"a",2],a:[]},{id:"E",t:"@a:n s1 s+1 s1 X:n",col:["D.b",3,-3,"a",null,1],a:[["tour",0,.5,3,3.5],["tour",0,-.5,0,2.4],["tour",1,1,3,2.1],["arbre",1,1,3,{l:2,f:1}],["fleurs",1,1,3,10],["tour",1,0,0,1.8],["vasque",1,0,0],["tour",-1,0,0,4.5],["vasque",-1,0,0],["vigne",0,.97,3,{c:"s",l:.8}],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:3,s0:0}}}},{m:1,b:6,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",0,-.5,0,2.8],["colonne",1,-.5,0,4.4],["tour",2,0,-1,2],["buisson",2,0,-1],["tour",2,0,1,2.5],["buisson",2,0,1],["tour",1,0,1,2.9],["buisson",1,0,1],["vigne",0,-.03,0,{c:"w",l:.7}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e3 n1 @b:n",col:["A.b",5,-5,"a"],a:[["tour",0,-.5,0,1.3],["colonne",1,-.5,0,1.3],["tour",1,0,-1,2.3],["buisson",1,0,-1],["tour",3,0,1,2.5],["arbre",3,0,1,{l:1.5,f:2}],["fleurs",3,0,1,10],["tour",0,0,-1,2.7],["vasque",0,0,-1],["fleurs",0,0,-1,10],["vigne",2,-.03,0,{c:"n",l:1}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"C",g:"a",r:[2,0],t:"@a:w e2 s1 @b:s",col:["B.b",0,-2,"a",3],a:[]},{id:"D",t:"@a:e w1 s-2 s1 @b:s",col:["C.b",5,2,"a",null,1],a:[["tour",-1,-.5,0,2.1],["tour",-1,-2.5,3,3],["tour",-2,-2,3,2.8],["buisson",-2,-2,3],["tour",0,-2,3,2.8],["vasque",0,-2,3],["fleurs",0,-2,3,10],["tour",-2,0,0,4.1],["vasque",-2,0,0],["vigne",0,-.03,0,{c:"n",l:.6}]]},{id:"E",t:"@a:n s1 X:n",col:["D.b",3,2,"a"],a:[["tour",0,-.5,1,3.6],["tour",0,-.5,0,2.6],["tour",1,0,0,1.8],["buisson",1,0,0],["tour",-1,0,0,2.4],["buisson",-1,0,0],["tour",1,0,1,1.8],["vasque",1,0,1],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:0}}}},{m:2,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",1,-.5,0,4],["tour",0,-.5,0,1.8],["tour",0,0,1,4.3],["palmier",0,0,1,2.1],["fleurs",0,0,1,10],["tour",2,0,-1,3.1],["pyramide",2,0,-1,{r:.5}]]},{id:"B",t:"@a:w e1 ( n2 @b:n ) s2 @c:s",col:["A.b",7,2,"a"],a:[["tour",1,-.5,2,5.1],["tour",0,-.5,0,2.3],["tour",1,-.5,0,2.7],["tour",0,0,2,3.4],["statue",0,0,2,2],["fleurs",0,0,2,10],["tour",0,0,1,2.4],["obelisque",0,0,1,2.3],["banniere",1,-.02,0,{c:"e",l:.9}],["vigne",1,-.03,-2,{c:"e",l:.7}]]},{id:"C",t:"@a:s n2 w1 @b:w",col:["B.b",3,3,"a"],a:[["tour",0,-.5,-1,2.3],["tour",-1,-.5,-2,4.4],["tour",-1,0,0,2.2],["jarre",-1,0,0],["tour",0,0,-3,2],["palmier",0,0,-3,1.6],["fleurs",0,0,-3,10]]},{id:"D",g:"a",d:[0,2,0],t:"@a:e w1 @b:w",col:["C.b",1,0,"a",1],a:[]},{id:"E",t:"@a:e w2 s3 @b:s",col:["D.b",1,3,"a",null,0],a:[["colonne",-2,-.5,2,3.7],["colonne",-2,-.5,1,1.7],["tour",-2,-.5,3,3.9],["tour",-2,0,-1,1.7],["palmier",-2,0,-1,2.2],["tour",-3,0,1,3.6],["tourelle",-3,0,1,1.9],["banniere",-2,-.02,0,{c:"w",l:1}]]},{id:"F",t:"@a:n s1 e1 X:e",col:["E.b",3,-3,"a"],a:[["tour",1,-.5,1,1.9],["colonne",0,-.5,1,1.8],["tour",1,0,2,3.4],["pyramide",1,0,2,{r:.5}],["tour",1,0,0,2.8],["pyramide",1,0,0,{r:.5}],["tour",-1,0,0,1.7],["jarre",-1,0,0],["fleurs",-1,0,0,10]]}],g:{a:{n:3,s0:2}}}},{m:1,b:6,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",2,-.5,0,2.7],["vigne",0,-.03,0,{c:"w",l:1.2}]]},{id:"B",g:"a",r:[-1,0],t:"@a:e w2 @b:w",col:["A.b",1,-5,"a",2],a:[]},{id:"C",t:"@a:n s2 ( e2 @b:e ) w2 @c:w",col:["B.b",2,3,"a",null,3],a:[["tour",2,-.5,2,4.3],["colonne",1,-.5,2,4],["tour",-1,-.5,2,3.2],["tour",-2,0,3,4.2],["vasque",-2,0,3],["fleurs",-2,0,3,10],["tour",0,0,3,2.3],["buisson",0,0,3],["tour",2,0,1,2],["statue",2,0,1,1.2],["fleurs",2,0,1,10],["vigne",0,-.03,0,{c:"w",l:1.2}],["vigne",2,-.03,2,{c:"s",l:.7}]]},{id:"D",t:"@a:w e1 n-2 n1 @b:n",col:["C.b",3,-2,"a"],a:[["colonne",0,-.5,0,5],["colonne",1,-.5,0,3.7],["tour",0,-2,-3,1.3],["buisson",0,-2,-3],["tour",0,0,1,2.3],["pavillon",0,0,1],["tour",0,0,-1,3.9],["buisson",0,0,-1],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"E",t:"@a:s n1 X:s",col:["D.b",4,4,"a"],a:[["colonne",0,-.5,-1,1.5],["tour",0,-.5,0,4.7],["tour",1,0,-1,5],["arbre",1,0,-1,{l:1.7,f:2}],["tour",0,0,-2,4.1],["arbre",0,0,-2,{l:1.6,f:2}],["tour",1,0,0,1.6],["cypres",1,0,0,1.7],["fleurs",1,0,0,10],["vigne",0,-.03,0,{c:"w",l:.9}],["roc",0,-.58,-1,{r:1.4,l:2.2}]]}],g:{a:{n:4,s0:1}}}},{m:2,b:6,d:{v:4,p:[{id:"A",at:[0,0,0],t:"S e2 n1 @b:n",a:[["tour",1,-.5,0,4],["tour",0,-.5,0,2.2],["tour",0,0,1,2.4],["obelisque",0,0,1,2.2],["tour",1,0,-1,1.7],["pyramide",1,0,-1,{r:.5}],["banniere",0,-.02,0,{c:"n",l:.8}],["banniere",2,-.02,0,{c:"s",l:.9}]]},{id:"B",t:"@a:s n2 ( w2 @b:w ) e2 @c:e",col:["A.b",1,-2,"a"],a:[["tour",0,-.5,-1,4.3],["tour",-1,-.5,-2,5.1],["tour",0,-.5,-2,4.8],["tour",-1,0,-3,3.8],["tourelle",-1,0,-3,1.7],["tour",-1,0,-1,2.9],["pyramide",-1,0,-1,{r:.5}],["vigne",1,-.03,-2,{c:"n",l:1.2}]]},{id:"C",t:"@a:e w2 ( s1 @b:s ) n1 @c:n",col:["B.b",2,2,"a"],a:[["colonne",-2,-.5,0,3.1],["colonne",-1,-.5,0,1.6],["tour",-3,0,-1,1.6],["pyramide",-3,0,-1,{r:.5}],["tour",-1,0,1,2.6],["jarre",-1,0,1],["fleurs",-1,0,1,10],["banniere",-1,-.02,0,{c:"n",l:.9}]]},{id:"D",g:"a",r:[-1,0],t:"@a:e w1 w+1 w1 @b:w",col:["C.c",7,5,"a",1],a:[]},{id:"E",t:"@a:n s1 X:n",col:["D.b",6,-3,"a",null,3],a:[["colonne",0,-.5,1,2.1],["colonne",0,-.5,0,3.2],["tour",1,0,0,2.5],["obelisque",1,0,0,2.6],["tour",-1,0,1,4.3],["jarre",-1,0,1],["fleurs",-1,0,1,10],["tour",1,0,1,5.4],["obelisque",1,0,1,2.6],["banniere",0,-.02,0,{c:"w",l:.7}]]}],g:{a:{n:4,s0:2}}}},{m:1,b:6,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["colonne",3,-1.5,0,2.6],["colonne",1,-.5,0,4.2],["tour",0,0,1,2.1],["buisson",0,0,1],["tour",1,0,-1,4.4],["buisson",1,0,-1],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 ( n1 @b:n ) s1 @c:s",col:["A.b",5,-4,"a"],a:[["tour",1,-.5,0,3.2],["tour",0,-.5,0,2.5],["tour",0,0,-1,3.1],["vasque",0,0,-1],["tour",2,0,-1,5.3],["cypres",2,0,-1,1.5],["fleurs",2,0,-1,10],["vigne",0,-.03,0,{c:"s",l:.6}],["vigne",1,-.03,1,{c:"w",l:1.2}],["roc",1,-.58,-1,{r:1.4,l:2.2}]]},{id:"C",t:"@a:s n2 w-2 w1 @b:w",col:["B.b",1,-3,"a"],a:[["tour",0,-.5,0,4.2],["colonne",0,-.5,-1,1.5],["tour",1,0,0,1.7],["statue",1,0,0,1.7],["fleurs",1,0,0,10],["tour",0,0,-3,1.6],["arbre",0,0,-3,{l:1.8,f:0}],["fleurs",0,0,-3,10],["vigne",0,-.03,-1,{c:"w",l:.9}],["vigne",-3,-2.03,-2,{c:"s",l:1}],["roc",0,-.58,-2,{r:1.7,l:2.8}]]},{id:"D",g:"a",d:[-1,0,0],t:"@a:e w1 s1 @b:s",col:["C.b",2,3,"a",2],a:[]},{id:"E",t:"@a:n s1 ( e1 @b:e ) w1 @c:w",col:["D.b",5,0,"a",null,0],a:[["colonne",1,-.5,1,3.5],["colonne",0,-.5,0,3.4],["tour",-1,0,2,3.2],["vasque",-1,0,2],["tour",-1,0,0,5.5],["vasque",-1,0,0],["fleurs",-1,0,0,10],["roc",1,-.58,1,{r:1.7,l:2.8}]]},{id:"F",t:"@a:w e1 s2 X:s",col:["E.b",7,4,"a"],a:[["tour",1,-.5,1,2.1],["tour",1,-.5,2,4.2],["tour",1,0,-1,1.7],["vasque",1,0,-1],["tour",2,0,2,5],["pavillon",2,0,2],["tour",2,0,1,1.6],["vasque",2,0,1],["fleurs",2,0,1,10],["vigne",0,-.03,0,{c:"n",l:.8}]]}],g:{a:{n:3,s0:1}}}},{m:2,b:6,d:{v:7,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["tour",3,-1.5,0,1.8],["colonne",1,-.5,0,2.4],["tour",3,-1,1,5.3],["palmier",3,-1,1,1.6],["tour",1,0,1,1.4],["pavillon",1,0,1]]},{id:"B",t:"@a:w e2 n2 @b:n",col:["A.b",0,3,"a"],a:[["tour",2,-.5,-1,3.7],["tour",0,-.5,0,1.9],["tour",3,0,-1,1.7],["pyramide",3,0,-1,{r:.5}],["tour",3,0,0,3.4],["jarre",3,0,0],["fleurs",3,0,0,10],["banniere",0,-.02,0,{c:"n",l:.6}],["banniere",2,-.02,0,{c:"s",l:.8}]]},{id:"C",t:"@a:s n2 w3 @b:w",col:["B.b",4,2,"a"],a:[["colonne",0,-.5,0,2.8],["colonne",0,-.5,-2,2.9],["tour",0,-.5,-1,3.7],["tour",1,0,0,5],["palmier",1,0,0,2.1],["fleurs",1,0,0,10],["tour",0,0,-3,4.7],["pavillon",0,0,-3],["banniere",0,-.02,-2,{c:"e",l:1}],["vigne",-1,-.03,-2,{c:"n",l:.5}],["vigne",-2,-.03,-2,{c:"s",l:.5}],["roc",-1,-.58,-2,{r:1.7,l:2.8}]]},{id:"D",g:"g",r:[0,-1],t:"@a:s n1 e+1 e1 @b:e",col:["C.b",1,5,"a",3],a:[]},{id:"E",g:"g",r:[1,0],sens:-1,t:"@a:w e2 @b:e",col:["D.b",1,-2,"a",0,0],a:[]},{id:"F",t:"@a:s n1 X:s",col:["E.b",6,0,"a",null,1],a:[["colonne",0,-.5,0,.8],["tour",1,0,0,1.6],["jarre",1,0,0],["fleurs",1,0,0,10],["tour",0,0,-2,1.9],["pavillon",0,0,-2],["vigne",0,-.03,-1,{c:"e",l:.7}]]}],g:{g:{n:4,s0:1}}}},{m:0,b:5,d:{v:5,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["tour",3,-1.5,0,2.8],["colonne",0,-.5,0,5],["tour",0,0,1,1.5],["cypres",0,0,1,1.4],["fleurs",0,0,1,10],["tour",-1,0,0,1.8],["cypres",-1,0,0,1.8],["fleurs",-1,0,0,10],["vigne",1,-.03,0,{c:"s",l:1}]]},{id:"B",t:"@a:w e1 ( s2 @c:s ) e2 @b:e",col:["A.b",6,2,"a"],a:[["tour",0,-.5,0,4.6],["colonne",1,-.5,0,2.5],["colonne",2,-.5,0,4.2],["tour",2,0,2,3.3],["pavillon",2,0,2],["tour",2,0,-1,2.1],["vasque",2,0,-1],["fleurs",2,0,-1,10],["banniere",0,-.02,0,{c:"s",l:.8}],["vigne",3,-.03,0,{c:"s",l:.6}]]},{id:"C",t:"@a:n s1 ( e+1 e1 @b:e ) w1 @c:w",col:["B.c",3,4,"a"],a:[["colonne",0,-.5,1,4.9],["colonne",0,-.5,0,2.4],["tour",-1,0,0,2.5],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",0,0,2,2.6],["cypres",0,0,2,1.4]]},{id:"D",t:"@a:w e1 ( n1 @b:n ) s2 @c:s",col:["C.b",1,-3,"a"],a:[["colonne",0,-.5,0,1.5],["tour",1,-.5,2,4.2],["tour",0,0,-1,.5],["dome",0,0,-1,{r:.45}],["tour",0,0,2,2.1],["dome",0,0,2,{r:.45}]]},{id:"E",t:"@a:n s1 ( e+1 e1 @b:e ) w2 @c:w",col:["D.c",6,-2,"a"],a:[["colonne",0,-.5,0,2.2],["colonne",-2,-.5,1,2.7],["tour",-1,0,0,2.7],["lanterne",-1,0,0],["tour",0,0,2,2.7],["cypres",0,0,2,1.9]]},{id:"F",t:"@a:e w2 X:e",col:["E.c",1,-4,"a"],a:[["colonne",-2,-.5,0,1.8],["tour",-1,-.5,0,3.1],["tour",-1,0,-1,1.7],["jarre",-1,0,-1],["fleurs",-1,0,-1,10],["tour",0,0,1,5.5],["lanterne",0,0,1],["tour",-3,0,0,2.9],["pavillon",-3,0,0]]}]}},{m:1,b:7,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",0,-.5,0,4.6],["tour",1,-.5,0,1.2],["tour",0,0,-1,2.3],["arbre",0,0,-1,{l:1.8,f:2}],["fleurs",0,0,-1,10],["tour",-1,0,0,4.1],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",1,0,-1,1.7],["cypres",1,0,-1,1.6],["vigne",2,-.03,0,{c:"n",l:1}],["roc",1,-.58,0,{r:.9,l:1.4}]]},{id:"B",t:"@a:w e1 ( n1 @b:n ) s1 @c:s",col:["A.b",0,3,"a"],a:[["tour",1,-.5,-1,4],["tour",1,-.5,0,2.3],["tour",0,0,1,2.7],["vasque",0,0,1],["tour",0,0,-1,2.1],["arbre",0,0,-1,{l:1.9,f:3}],["fleurs",0,0,-1,10],["tour",2,0,0,1.7],["vasque",2,0,0],["fleurs",2,0,0,10],["roc",1,-.58,-1,{r:1.1,l:1.8}]]},{id:"C",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["B.b",1,-3,"a",3],a:[]},{id:"D",g:"b",d:[0,0,2],t:"@a:e w1 n1 @b:n",col:["C.b",6,-3,"a",0,2],a:[]},{id:"E",t:"@a:s n1 X:s",col:["D.b",7,2,"a",null,1],a:[["colonne",0,-.5,0,.8],["tour",1,0,0,2.5],["buisson",1,0,0],["vigne",0,-.03,0,{c:"w",l:.7}],["vigne",0,-.03,-1,{c:"e",l:.9}],["vigne",0,-.03,-1,{c:"n",l:1.1}]]}],g:{a:{n:4,s0:2},b:{n:2,s0:0}}}},{m:2,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",0,-.5,0,4.9],["colonne",3,-.5,0,1.5],["tour",1,0,1,2],["palmier",1,0,1,2.1],["fleurs",1,0,1,10],["tour",0,0,1,5],["tourelle",0,0,1,1.4],["banniere",1,-.02,0,{c:"n",l:.8}]]},{id:"B",g:"a",d:[0,2,0],t:"@a:w e1 @b:e",col:["A.b",2,0,"a",0],a:[]},{id:"C",g:"b",r:[0,1],t:"@a:n s1 s+2 s1 @b:s",col:["B.b",5,4,"a",3,1],a:[]},{id:"D",t:"@a:e w1 ( s+1 s1 @b:s ) n2 @c:n",col:["C.b",1,0,"a",null,1],a:[["colonne",-1,.5,2,4.6],["tour",-1,-.5,-1,2.6],["tour",-2,0,0,5],["pyramide",-2,0,0,{r:.5}],["tour",0,0,-1,1.7],["tourelle",0,0,-1,2.7],["banniere",-1,.98,2,{c:"e",l:.8}]]},{id:"E",t:"@a:n s1 ( e+1 e1 @b:e ) w1 @c:w",col:["D.b",3,-4,"a"],a:[["tour",0,-.5,0,.9],["tour",0,-.5,1,3.4],["tour",1,0,0,1.2],["pyramide",1,0,0,{r:.5}],["tour",2,1,2,2.3],["pavillon",2,1,2],["banniere",-1,-.02,1,{c:"s",l:.7}]]},{id:"F",t:"@a:e w2 X:e",col:["E.c",1,-4,"a"],a:[["tour",0,-.5,0,2.3],["tour",-1,-.5,0,3.8],["tour",-2,0,-1,5.1],["jarre",-2,0,-1],["fleurs",-2,0,-1,10],["tour",-1,0,-1,2.1],["pyramide",-1,0,-1,{r:.5}],["tour",0,0,-1,1],["pyramide",0,0,-1,{r:.5}]]}],g:{a:{n:2,s0:1},b:{n:4,s0:1}}}},{m:0,b:3,d:{v:1,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["colonne",0,-.5,0,1.7],["tour",1,-.5,0,4.7],["tour",0,0,-1,2.1],["jarre",0,0,-1],["tour",-1,0,0,3.1],["vasque",-1,0,0],["fleurs",-1,0,0,10]]},{id:"B",t:"@a:w e2 n+1 n1 @b:n",col:["A.b",0,3,"a"],a:[["tour",2,.5,-2,2.6],["tour",2,-.5,0,4],["tour",0,0,1,.7],["vasque",0,0,1],["tour",0,0,-1,3.3],["tourelle",0,0,-1,2.4],["banniere",2,-.02,0,{c:"e",l:.6}]]},{id:"C",t:"@a:s n1 w-1 w1 @b:w",col:["B.b",4,2,"a"],a:[["tour",-2,-1.5,-1,1.8],["tour",0,-.5,-1,4.4],["tour",1,0,0,2.4],["dome",1,0,0,{r:.45}],["tour",0,0,-2,4.8],["cypres",0,0,-2,1.7],["fleurs",0,0,-2,10]]},{id:"D",t:"@a:e w1 s1 X:s",col:["C.b",6,-3,"a"],a:[["tour",-1,-.5,1,4.7],["tour",0,0,-1,.5],["dome",0,0,-1,{r:.45}],["tour",-2,0,1,3.6],["jarre",-2,0,1],["fleurs",-2,0,1,10],["tour",-1,0,-1,3.6],["dome",-1,0,-1,{r:.45}],["banniere",-1,-.02,1,{c:"s",l:.8}]]}]}},{m:1,b:3,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 e+1 e1 @b:e",a:[["colonne",3,.5,0,1.4],["tour",1,-.5,0,2.6],["tour",0,0,-1,4.9],["vasque",0,0,-1],["fleurs",0,0,-1,10],["tour",-1,0,0,5.1],["pavillon",-1,0,0],["tour",3,1,1,5.3],["buisson",3,1,1],["vigne",0,-.03,0,{c:"s",l:.9}],["vigne",1,-.03,0,{c:"n",l:.6}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e1 s3 @b:s",col:["A.b",7,2,"a"],a:[["colonne",0,-.5,0,4.3],["tour",1,-.5,3,2],["tour",0,0,-1,2.9],["arbre",0,0,-1,{l:1.7,f:0}],["tour",2,0,3,2.2],["buisson",2,0,3],["tour",0,0,1,2.5],["cypres",0,0,1,1.4],["fleurs",0,0,1,10],["vigne",1,-.03,0,{c:"e",l:.7}],["vigne",1,-.03,3,{c:"w",l:.5}],["roc",1,-.58,1,{r:1.7,l:2.8}]]},{id:"C",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["B.b",7,-3,"a",1],a:[]},{id:"D",t:"@a:e w1 X:e",col:["C.b",4,3,"a",null,2],a:[["tour",0,-.5,0,2.9],["tour",-1,-.5,0,1.4],["tour",0,0,1,2.2],["arbre",0,0,1,{l:2,f:1}],["fleurs",0,0,1,10],["tour",0,0,-1,3.6],["vasque",0,0,-1],["tour",-1,0,1,5.2],["arbre",-1,0,1,{l:1.7,f:1}],["vigne",-1,-.03,0,{c:"n",l:.7}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:3}}}},{m:2,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 s1 @b:s",a:[["colonne",1,-.5,0,2.8],["tour",1,-.5,1,2.7],["tour",2,0,0,1.9],["pyramide",2,0,0,{r:.5}],["tour",0,0,-1,3.9],["pavillon",0,0,-1],["banniere",0,-.02,0,{c:"s",l:1}],["roc",1,-.58,0,{r:1.4,l:2.2}]]},{id:"B",g:"a",d:[0,-2,0],t:"@a:n s1 e1 @b:e",col:["A.b",6,-4,"a",1],a:[]},{id:"C",t:"@a:w e2 n1 @b:n",col:["B.b",6,0,"a",null,0],a:[["colonne",2,-.5,-1,2.8],["tour",0,-.5,0,4.5],["tour",1,0,-1,1.6],["jarre",1,0,-1],["fleurs",1,0,-1,10],["tour",2,0,1,4.8],["obelisque",2,0,1,2.6],["banniere",1,-.02,0,{c:"s",l:.8}]]},{id:"D",t:"@a:s n1 n+2 n1 @b:n",col:["C.b",3,-3,"a"],a:[["tour",0,1.5,-4,3.8],["colonne",0,-.5,-1,3.3],["tour",1,0,-1,5.4],["obelisque",1,0,-1,2.4],["tour",1,0,0,5.4],["jarre",1,0,0],["banniere",0,1.98,-4,{c:"e",l:.7}]]},{id:"E",t:"@a:s n1 X:s",col:["D.b",7,-2,"a"],a:[["colonne",0,-.5,0,3.5],["colonne",0,-.5,-1,2.4],["tour",1,0,-1,4.2],["palmier",1,0,-1,2],["fleurs",1,0,-1,10],["tour",0,0,-2,4.5],["obelisque",0,0,-2,1.9],["tour",-1,0,-1,2.1],["palmier",-1,0,-1,1.7],["fleurs",-1,0,-1,10],["banniere",0,-.02,0,{c:"e",l:.9}]]}],g:{a:{n:3,s0:0}}}},{m:1,b:5,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",0,-.5,0,4.9],["tour",1,-.5,0,2.8],["tour",0,0,1,5.4],["arbre",0,0,1,{l:1.9,f:2}],["fleurs",0,0,1,10],["tour",3,0,1,1.5],["buisson",3,0,1],["tour",-1,0,0,2],["cypres",-1,0,0,1.6],["vigne",0,-.03,0,{c:"n",l:1.3}],["vigne",2,-.03,0,{c:"n",l:.7}],["vigne",3,-.03,0,{c:"n",l:.7}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 @b:e",col:["A.b",1,2,"a"],a:[["colonne",2,-.5,0,1.4],["tour",1,-.5,0,1.7],["tour",0,0,1,2.2],["buisson",0,0,1],["tour",0,0,-1,4.5],["tourelle",0,0,-1,1.6],["tour",1,0,1,1.7],["buisson",1,0,1],["vigne",2,-.03,0,{c:"n",l:1.2}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:w e1 n3 @b:n",col:["B.b",1,2,"a"],a:[["colonne",0,-.5,0,1.8],["tour",1,-.5,-3,3.6],["tour",2,0,-1,2.4],["buisson",2,0,-1],["tour",1,0,1,3.8],["vasque",1,0,1],["tour",2,0,0,4.5],["vasque",2,0,0],["vigne",0,-.03,0,{c:"s",l:1.2}],["vigne",0,-.03,0,{c:"n",l:1.2}],["vigne",1,-.03,-2,{c:"e",l:.8}],["vigne",1,-.03,-2,{c:"w",l:.8}],["roc",1,-.58,-1,{r:1.7,l:2.8}]]},{id:"D",g:"a",d:[-2,0,0],t:"@a:s n1 w1 @b:w",col:["C.b",3,2,"a",1],a:[]},{id:"E",t:"@a:e w1 n2 X:n",col:["D.b",5,-5,"a",null,2],a:[["colonne",-1,-.5,-1,3.2],["tour",0,-.5,0,2.9],["tour",-1,0,1,2],["arbre",-1,0,1,{l:1.9,f:0}],["tour",0,0,-1,2.8],["buisson",0,0,-1],["tour",-2,0,-2,4.8],["tourelle",-2,0,-2,2],["vigne",0,-.03,0,{c:"s",l:1}]]}],g:{a:{n:3,s0:2}}}},{m:2,b:5,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e1 n1 @b:n",a:[["colonne",0,-.5,0,4.4],["colonne",1,-.5,0,3.7],["tour",2,0,0,2.3],["jarre",2,0,0],["fleurs",2,0,0,10],["tour",1,0,1,4.8],["pyramide",1,0,1,{r:.5}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[-1,0],t:"@a:e w1 w+1 w1 @b:w",col:["A.b",1,-5,"a",1],a:[]},{id:"C",t:"@a:w e3 s1 @b:s",col:["B.b",1,3,"a",null,2],a:[["colonne",1,-.5,0,4.3],["colonne",3,-.5,0,2.4],["tour",2,0,1,.8],["pyramide",2,0,1,{r:.5}],["tour",1,0,-1,3],["jarre",1,0,-1],["banniere",0,-.02,0,{c:"n",l:.8}],["banniere",2,-.02,0,{c:"n",l:.8}]]},{id:"D",t:"@a:n s1 w1 @b:w",col:["C.b",7,-3,"a"],a:[["tour",-1,-.5,1,3.4],["tour",0,-.5,1,3.6],["tour",-1,0,2,4.3],["pyramide",-1,0,2,{r:.5}],["tour",0,0,2,4.3],["palmier",0,0,2,2.2],["fleurs",0,0,2,10],["banniere",-1,-.02,1,{c:"n",l:.9}],["roc",0,-.58,1,{r:1.7,l:2.8}]]},{id:"E",t:"@a:e w1 w+2 w1 X:e",col:["D.b",5,3,"a"],a:[["tour",0,-.5,0,4.4],["tour",-4,1.5,0,4.4],["tour",-4,2,1,5.5],["palmier",-4,2,1,1.6],["fleurs",-4,2,1,10],["tour",0,0,1,1.4],["pyramide",0,0,1,{r:.5}],["tour",-5,2,0,2.6],["tourelle",-5,2,0,2.2],["vigne",-1,-.03,0,{c:"s",l:.9}]]}],g:{a:{n:4,s0:2}}}},{m:1,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e2 n1 @b:n",a:[["tour",2,-.5,0,4.4],["tour",1,-.5,0,2.3],["tour",3,0,0,4.1],["arbre",3,0,0,{l:1.5,f:1}],["tour",0,0,-1,1.8],["arbre",0,0,-1,{l:1.6,f:3}],["tour",3,0,-1,4.9],["vasque",3,0,-1],["fleurs",3,0,-1,10],["vigne",1,-.03,0,{c:"s",l:1.2}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"B",g:"a",r:[0,2],t:"@a:n s2 w1 @b:w",col:["A.b",5,2,"a",2],a:[]},{id:"C",t:"@a:n s1 ( e2 @b:e ) w1 @c:w",col:["B.b",2,3,"a",null,3],a:[["colonne",0,-.5,0,3.7],["tour",0,-.5,1,2.1],["tour",1,0,0,3.3],["vasque",1,0,0],["fleurs",1,0,0,10],["tour",-1,0,0,2.2],["buisson",-1,0,0],["tour",2,0,0,1.6],["vasque",2,0,0],["fleurs",2,0,0,10],["vigne",0,-.03,1,{c:"s",l:.7}],["vigne",-1,-.03,1,{c:"s",l:.6}],["roc",1,-.58,1,{r:1.7,l:2.8}]]},{id:"D",t:"@a:e w2 s+1 s1 @b:s",col:["C.c",1,-4,"a"],a:[["tour",0,-.5,0,1.2],["tour",-2,-.5,0,2.7],["tour",0,0,1,2.8],["buisson",0,0,1],["tour",-2,0,-1,4.9],["arbre",-2,0,-1,{l:1.9,f:3}],["fleurs",-2,0,-1,10],["tour",-3,0,0,3.3],["tourelle",-3,0,0,1.4],["vigne",-1,-.03,0,{c:"s",l:.5}],["vigne",-1,-.03,0,{c:"n",l:.6}],["vigne",-2,.97,2,{c:"w",l:1.2}],["roc",-2,-.58,0,{r:1.7,l:2.8}]]},{id:"E",t:"@a:n s2 X:n",col:["D.b",3,-5,"a"],a:[["tour",0,-.5,1,3.4],["tour",0,-.5,2,4.2],["tour",0,0,3,3.5],["arbre",0,0,3,{l:2,f:1}],["fleurs",0,0,3,10],["tour",-1,0,0,3.2],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",-1,0,1,2.6],["buisson",-1,0,1],["vigne",0,-.03,2,{c:"w",l:.6}],["roc",0,-.58,1,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:3}}}},{m:2,b:6,d:{v:4,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",2,-.5,0,1.9],["colonne",1,-.5,0,2.3],["tour",1,0,-1,4.2],["pyramide",1,0,-1,{r:.5}],["tour",1,0,1,5.1],["palmier",1,0,1,1.5],["banniere",2,-.02,0,{c:"s",l:.6}]]},{id:"B",t:"@a:w e1 s1 @b:s",col:["A.b",6,2,"a"],a:[["tour",1,-.5,1,1.3],["colonne",1,-.5,0,1.6],["tour",1,0,-1,2.6],["jarre",1,0,-1],["tour",0,0,1,4.7],["palmier",0,0,1,1.7],["fleurs",0,0,1,10],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:n s1 ( e1 @b:e ) w2 @c:w",col:["B.b",6,-4,"a"],a:[["colonne",0,-.5,1,4],["tour",0,-.5,0,4.6],["tour",-1,0,2,2.2],["tourelle",-1,0,2,1.6],["tour",-2,0,2,5],["pavillon",-2,0,2],["banniere",0,-.02,1,{c:"s",l:.8}]]},{id:"D",g:"a",d:[0,2,0],t:"@a:e w1 s1 @b:s",col:["C.c",5,5,"a",0],a:[]},{id:"E",t:"@a:n s2 ( e1 @b:e ) w1 @c:w",col:["D.b",7,2,"a",null,1],a:[["tour",-1,-.5,2,2.8],["tour",1,-.5,2,4.1],["tour",0,0,3,3.3],["palmier",0,0,3,1.8],["fleurs",0,0,3,10],["tour",1,0,3,4.6],["statue",1,0,3,1.8],["fleurs",1,0,3,10],["banniere",0,-.02,0,{c:"e",l:.6}],["banniere",1,-.02,2,{c:"n",l:.8}]]},{id:"F",t:"@a:w e1 e+1 e1 X:w",col:["E.b",3,-2,"a"],a:[["colonne",1,-.5,0,4.2],["tour",0,-.5,0,1.2],["tour",0,0,1,3.8],["statue",0,0,1,1.8],["fleurs",0,0,1,10],["tour",3,1,1,3.8],["pyramide",3,1,1,{r:.5}],["tour",1,0,-1,3.1],["tourelle",1,0,-1,2.2]]}],g:{a:{n:3,s0:1}}}},{m:1,b:6,d:{v:4,p:[{id:"A",at:[0,0,0],t:"S e1 s1 @b:s",a:[["tour",0,-.5,0,3.5],["colonne",1,-.5,0,2.4],["tour",0,0,-1,3.9],["vasque",0,0,-1],["tour",-1,0,0,3.1],["arbre",-1,0,0,{l:1.5,f:2}],["fleurs",-1,0,0,10],["tour",0,0,1,1.9],["arbre",0,0,1,{l:1.4,f:1}],["fleurs",0,0,1,10]]},{id:"B",t:"@a:n s2 ( e2 @b:e ) w1 @c:w",col:["A.b",1,2,"a"],a:[["colonne",0,-.5,1,3],["tour",2,-.5,2,1.9],["colonne",0,-.5,0,2.6],["tour",1,0,1,4.9],["tourelle",1,0,1,1.7],["tour",1,0,0,2.8],["cypres",1,0,0,1.4],["fleurs",1,0,0,10],["tour",1,0,3,1.9],["arbre",1,0,3,{l:1.7,f:0}],["fleurs",1,0,3,10],["roc",1,-.58,2,{r:1.7,l:2.8}]]},{id:"C",t:"@a:e w2 n-1 n1 @b:n",col:["B.c",5,-2,"a"],a:[["colonne",0,-.5,0,4.4],["colonne",-2,-1.5,-2,1.6],["tour",-2,0,1,5.2],["vasque",-2,0,1],["tour",-1,0,-1,2.2],["buisson",-1,0,-1],["tour",-1,-1,-2,3.2],["cypres",-1,-1,-2,1.6],["vigne",-2,-.03,0,{c:"w",l:1.1}],["roc",-2,-.58,0,{r:1.7,l:2.8}]]},{id:"D",g:"a",r:[1,0],t:"@a:w e2 @b:e",col:["C.b",6,3,"a",3],a:[]},{id:"E",t:"@a:e w1 n1 X:n",col:["D.b",1,5,"a",null,2],a:[["colonne",0,-.5,0,1.8],["tour",-1,-.5,0,2],["tour",-1,0,1,2.6],["vasque",-1,0,1],["fleurs",-1,0,1,10],["tour",0,0,1,.8],["vasque",0,0,1],["tour",0,0,-1,.8],["arbre",0,0,-1,{l:1.4,f:2}],["fleurs",0,0,-1,10],["vigne",-1,-.03,-1,{c:"w",l:.6}],["roc",-1,-.58,0,{r:1.7,l:2.8}]]}],g:{a:{n:4,s0:0}}}},{m:2,b:6,d:{v:0,p:[{id:"A",at:[0,0,0],t:"S e3 @b:e",a:[["colonne",0,-.5,0,1.8],["colonne",1,-.5,0,3.2],["tour",0,0,-1,1.7],["pyramide",0,0,-1,{r:.5}],["tour",-1,0,0,1.9],["tourelle",-1,0,0,1.8],["banniere",1,-.02,0,{c:"s",l:1}],["roc",2,-.58,0,{r:.9,l:1.4}]]},{id:"B",t:"@a:w e1 s-2 s1 @b:s",col:["A.b",1,3,"a"],a:[["tour",0,-.5,0,4.9],["tour",1,-2.5,3,3.2],["tour",2,-2,3,2.3],["jarre",2,-2,3],["banniere",1,-.02,0,{c:"e",l:.6}]]},{id:"C",g:"a",r:[-1,0],t:"@a:e w1 w+2 w1 @b:w",col:["B.b",7,-4,"a",3],a:[]},{id:"D",t:"@a:s n2 w1 @b:w",col:["C.b",2,-2,"a",null,1],a:[["colonne",-1,-.5,-2,3.2],["tour",0,-.5,0,2.7],["tour",-1,0,-1,1.9],["jarre",-1,0,-1],["fleurs",-1,0,-1,10],["tour",1,0,-2,1.5],["pyramide",1,0,-2,{r:.5}],["banniere",0,-.02,0,{c:"w",l:.7}],["banniere",0,-.02,-2,{c:"n",l:.7}]]},{id:"E",t:"@a:e w2 X:e",col:["D.b",1,4,"a"],a:[["colonne",-1,-.5,0,3.3],["colonne",-2,-.5,0,2.9],["tour",-1,0,-1,2.5],["pavillon",-1,0,-1],["tour",0,0,-1,2.7],["jarre",0,0,-1],["fleurs",0,0,-1,10],["banniere",-2,-.02,0,{c:"n",l:.9}]]}],g:{a:{n:4,s0:1}}}},{m:1,b:6,d:{v:6,p:[{id:"A",at:[0,0,0],t:"S e1 n1 @b:n",a:[["tour",1,-.5,-1,2.1],["colonne",1,-.5,0,2.6],["tour",0,0,-1,1.4],["pavillon",0,0,-1],["tour",-1,0,0,1.4],["vasque",-1,0,0],["fleurs",-1,0,0,10],["roc",1,-.58,0,{r:1.4,l:2.2}]]},{id:"B",g:"a",d:[-1,0,0],t:"@a:s n1 e1 @b:e",col:["A.b",0,-3,"a",0],a:[]},{id:"C",t:"@a:w e2 s-2 s1 @b:s",col:["B.b",5,-3,"a",null,1],a:[["tour",2,-2.5,3,2.6],["colonne",2,-.5,0,3.1],["tour",0,0,1,4.9],["pavillon",0,0,1],["tour",1,0,1,3.9],["buisson",1,0,1],["vigne",1,-.03,0,{c:"n",l:1.2}],["vigne",2,-.03,0,{c:"e",l:1.3}],["vigne",2,-2.03,3,{c:"w",l:.6}],["roc",2,-.58,0,{r:1.7,l:2.8}]]},{id:"D",t:"@a:n s1 ( e2 @b:e ) w2 @c:w",col:["C.b",3,2,"a"],a:[["tour",2,-.5,1,4.5],["colonne",0,-.5,0,1.4],["tour",0,-.5,1,2.9],["tour",-1,0,0,1.7],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",-2,0,0,1.8],["vasque",-2,0,0],["roc",2,-.58,1,{r:1.7,l:2.8}]]},{id:"E",t:"@a:e w1 n3 @b:n",col:["D.c",4,2,"a"],a:[["tour",-1,-.5,-1,4.6],["tour",-1,-.5,-3,3.4],["tour",0,0,-3,1.4],["vasque",0,0,-3],["fleurs",0,0,-3,10],["tour",-2,0,-2,4.3],["vasque",-2,0,-2],["vigne",-1,-.03,0,{c:"w",l:1.2}],["vigne",-1,-.03,-1,{c:"w",l:.7}],["roc",-1,-.58,-1,{r:1.7,l:2.8}]]},{id:"F",t:"@a:s n1 w1 X:w",col:["E.b",3,-3,"a"],a:[["tour",0,-.5,0,4.4],["colonne",0,-.5,-1,2.7],["tour",-1,0,0,1.6],["vasque",-1,0,0],["fleurs",-1,0,0,10],["tour",1,0,0,2.3],["vasque",1,0,0],["tour",1,0,-1,4.9],["vasque",1,0,-1],["roc",0,-.58,-1,{r:1.7,l:2.8}]]}],g:{a:{n:2,s0:0}}}},{m:2,b:6,d:{v:3,p:[{id:"A",at:[0,0,0],t:"S e2 @b:e",a:[["tour",0,-.5,0,4],["colonne",1,-.5,0,3.6],["tour",2,0,-1,2.1],["jarre",2,0,-1],["fleurs",2,0,-1,10],["tour",0,0,1,3.6],["palmier",0,0,1,1.8],["fleurs",0,0,1,10],["vigne",0,-.03,0,{c:"w",l:.6}],["roc",1,-.58,0,{r:1.7,l:2.8}]]},{id:"B",t:"@a:w e2 s1 @b:s",col:["A.b",1,-3,"a"],a:[["tour",2,-.5,0,1.6],["colonne",2,-.5,1,4.6],["tour",1,0,-1,4.3],["jarre",1,0,-1],["fleurs",1,0,-1,10],["tour",1,0,1,3.1],["pyramide",1,0,1,{r:.5}],["banniere",0,-.02,0,{c:"n",l:.9}]]},{id:"C",g:"g",r:[-1,0],t:"@a:e w1 w+2 w1 @b:w",col:["B.b",0,3,"a",3],a:[]},{id:"D",g:"g",r:[-1,0],sens:-1,t:"@a:e w2 @b:w",col:["C.b",5,3,"a",0,0],a:[]},{id:"E",t:"@a:w e1 X:w",col:["D.b",4,-2,"a",null,2],a:[["tour",0,0,-1,1.8],["obelisque",0,0,-1,2.7],["tour",0,0,1,.9],["tourelle",0,0,1,1.1],["tour",1,0,1,.9],["tourelle",1,0,1,2.3],["banniere",1,-.02,0,{c:"n",l:.7}]]}],g:{g:{n:4,s0:1}}}},{m:0,b:5,d:{v:2,p:[{id:"A",at:[0,0,0],t:"S e1 e-1 e1 @b:e",a:[["colonne",3,-1.5,0,1.3],["tour",1,-.5,0,5],["tour",0,0,-1,1.9],["statue",0,0,-1,1.7],["fleurs",0,0,-1,10],["tour",0,0,1,1.2],["vasque",0,0,1],["banniere",1,-.02,0,{c:"n",l:.9}]]},{id:"B",t:"@a:w e1 e+2 e1 n+1 n1 @b:n",col:["A.b",5,-5,"a"],a:[["tour",4,1.5,0,2.4],["tour",1,-.5,0,1.4],["tour",4,2,1,4.9],["cypres",4,2,1,1.5],["tour",5,2,0,2.7],["cypres",5,2,0,1.4],["fleurs",5,2,0,10],["vigne",0,-.03,0,{c:"n",l:.7}],["banniere",1,-.02,0,{c:"s",l:.9}],["banniere",4,2.98,-2,{c:"e",l:.8}],["roc",4,1.42,0,{r:1.7,l:2.8}]]},{id:"C",t:"@a:s n1 n+2 n1 e+1 e1 @b:e",col:["B.b",7,-4,"a"],a:[["tour",2,2.5,-4,2.2],["colonne",0,-.5,-1,2.6],["tour",0,2,-5,2],["cypres",0,2,-5,1.4],["fleurs",0,2,-5,10],["tour",-1,2,-4,5.3],["lanterne",-1,2,-4],["roc",0,1.42,-4,{r:1.7,l:2.8}]]},{id:"D",t:"@a:w e1 s+1 s1 @b:s",col:["C.b",1,2,"a"],a:[["tour",1,-.5,0,4.9],["tour",0,-.5,0,4.1],["tour",2,0,0,4.6],["cypres",2,0,0,1.6],["fleurs",2,0,0,10],["vigne",1,-.03,0,{c:"n",l:1}]]},{id:"E",t:"@a:n s1 s+2 s1 w+1 w1 @b:w",col:["D.b",7,-2,"a"],a:[["tour",0,-.5,0,3.9],["tour",0,-.5,1,4],["tour",1,2,4,2.6],["lanterne",1,2,4],["tour",0,2,5,3.2],["dome",0,2,5,{r:.45}],["banniere",0,-.02,0,{c:"e",l:.6}],["vigne",0,-.03,0,{c:"w",l:.5}]]},{id:"F",t:"@a:e w1 w+1 w1 X:e",col:["E.b",1,-2,"a"],a:[["colonne",-1,-.5,0,1.9],["colonne",0,-.5,0,3],["tour",-3,1,1,1.4],["dome",-3,1,1,{r:.45}],["tour",-1,0,-1,2.1],["statue",-1,0,-1,1.6],["fleurs",-1,0,-1,10],["tour",0,0,-1,4.5],["statue",0,0,-1,1.6],["fleurs",0,0,-1,10],["banniere",0,-.02,0,{c:"s",l:.7}],["banniere",-1,-.02,0,{c:"s",l:.7}]]}]}}];var Fd={"1-1":{gestes:1,s:"m1 m2 m3 v0 m4 m5 m6"},"1-2":{gestes:2,s:"m1 m2 m3 v0 m4 m5 m6 v4 m7 m8"},"1-3":{gestes:3,s:"m1 m2 m3 v0 m4 m5 m6 m7 v6 m8 m9 m10 m11 v2 m12 m13"},"1-4":{gestes:3,s:"m1 m2 v4 m3 m4 m5 m6 m7 v2 m8 m9 m10 m11 m12 v6 m13 m14"},"1-5":{gestes:4,s:"m1 m2 m3 v1 m4 m5 m6 m7 m8 v6 m9 m10 m11 m12 v5 m14 m15 m16 m17 v0 m18 m19"},"1-6":{gestes:4,s:"m1 m2 m3 v5 m4 v1 m11 m10 m12 v0 m13 m14 m15 m16 v7 m17 m18 m19 m20"},"1-7":{gestes:5,s:"m1 m2 m3 v1 m4 m5 m6 m7 m8 m9 v3 m10 m11 m12 m13 m14 v5 m15 m16 m17 m18 v3 m21 m22 m25 m26 v5 m27 m28"},"1-8":{gestes:4,s:"m1 m2 v1 m3 m4 m5 v0 m7 v3 m15 v7 m16 m17 m18 m19"},"1-9":{gestes:5,s:"m1 m2 m3 m4 v2 m5 m6 m7 v6 m10 m11 m13 v7 m14 m15 m16 m17 m18 m19 v6 m20 m21 m22 m23 m24 v3 m25 m26 m27 m28"},"1-10":{gestes:6,s:"m1 m2 v2 m3 m4 m5 m6 m7 v4 m8 m9 m10 m11 v1 m12 m13 m14 m15 v0 m17 v3 m24 m22 m23 v4 m26 m27"},"2-1":{gestes:2,s:"m1 m2 a0 m3 m4 m5 v7 m6 m7 m8"},"2-2":{gestes:3,s:"m1 m2 m3 m4 m5 v7 m8 v5 a2 m9 m10 m11 m12 m13 m14 m15"},"2-3":{gestes:5,s:"m1 m2 m3 m4 v5 m5 m6 m7 a1 m8 m9 m10 v2 a2 m11 m12 m13 m14 v4 m15 m16"},"2-4":{gestes:5,s:"m1 m2 m3 v4 m4 m5 m6 m7 m8 m9 v1 a3 m12 m13 m14 m17 v3 m18 m19 m20 m21 m22 v5 m23 m24 m25"},"2-5":{gestes:5,s:"m1 m2 v1 m3 m4 m5 m6 v3 m8 m9 m10 m9 m8 m6 m5 m4 m3 v1 m2 v2 m11 m12 m13 v3 m14 m15"},"2-6":{gestes:7,s:"m1 m2 v5 m3 m4 m7 v3 m8 m9 m10 m11 m12 v1 a0 m13 m14 m15 v7 a1 m16 m17 m18 m19 m20 m21 v1 m22 m23 m24"},"2-7":{gestes:6,s:"m1 m2 m3 v5 m4 m5 m6 m7 m8 v0 m9 m10 m11 m12 m13 v7 a1 m16 v3 a0 m17 m18 m19 m20"},"2-8":{gestes:6,s:"m1 m2 v1 m3 m4 m5 m6 v2 m8 m9 m10 m13 v1 m14 m15 m16 m15 m14 m13 m10 m9 m8 v2 m6 v0 m19 v3 m20 m21"},"2-9":{gestes:8,s:"m1 m2 v2 m3 m4 m5 m6 m7 v3 a1 m8 v4 a2 b0 m11 m12 v3 b1 m13 m14"},"2-10":{gestes:7,s:"m1 m2 m3 v2 m4 m5 m6 m7 v3 m9 m10 m11 m10 m9 m7 m6 m5 m4 v2 m3 v4 m14 v0 b2 m15 v5 m18 m19 m20 m21 m22"},"3-1":{gestes:5,s:"m1 m2 v7 a1 m3 m4 v6 a0 m5 m6 m7 m8 m9 v1 m10 m11 m12 m13 m14"},"3-2":{gestes:5,s:"m1 m2 v5 m3 m4 m5 v4 m6 m7 m8 v6 m9 m10 m11 m12 v5 a0 m13 m14 m15 m16"},"3-3":{gestes:7,s:"m1 m2 v7 m3 m4 m5 m6 v1 m7 m8 m9 m10 v3 m12 m13 m14 m15 v1 a0 m16 m17 v6 a1 m18 m19"},"3-4":{gestes:5,s:"m1 m2 m3 v7 m4 m5 m6 m7 m8 m9 m10 m12 m13 v1 m23 m24 m25 m24 m23 m13 m12 m10 m9 m8 v7 m7 v5 m16 v1 m17 m18 m19 m20 m21 m22 m26 m27 m28"},"3-5":{gestes:7,s:"m1 m2 m3 v5 g3 m4 m5 m6 m7 v7 g1 m8 v3 g0 m11 m12 m13 m14 m15 v0 m16 m17 m18"},"3-6":{gestes:6,s:"m1 m2 v5 m3 m4 m5 m6 m7 v6 a1 m8 m9 m10 m11 v2 a3 m12 m13 m14 v3 m17 m18 m19 m20"},"3-7":{gestes:7,s:"m1 m2 m3 v5 g2 m4 m5 m6 v3 g0 m7 m8 m9 m10 m11 m12 v5 g1 m13 v7 m16 m17 m18 m19 m21 m22 m23"},"3-8":{gestes:7,s:"m1 m2 m3 m4 v7 m5 m6 m7 m8 m9 v3 a2 m10 v5 b0 m14 m15 b1 m16 m17 m18 m21 v0 m22 m23 m24"},"3-9":{gestes:7,s:"m1 m2 m3 m4 v5 g2 m5 m6 m7 m8 m9 v7 g0 m12 v3 g3 m13 m14 m15 v7 m16 m17"},"3-10":{gestes:8,s:"m1 m2 m3 m4 v5 m5 m6 m7 m8 v7 m10 m11 m12 v5 a0 m13 m14 m15 m16 m17 v3 b3 m18 m19 m20 m21 v5 b0 m22 m23"}};var Od={fr:{slogan:"La réalité dépend de ton point de vue",continuer:"Continuer",commencer:"Commencer",campagne:"Voyage",jour:"Perspective du jour",studio:"Studio",collection:"Collection",reglages:"Réglages",autres:"Autres jeux",jouer:"Entrer",suivant:"Suivant",rejouer:"Rejouer",carte:"Carte",gestes:"gestes",geste:"geste",monde:"Monde",musique:"Musique",effets:"Effets",ambiance:"Ambiance",vibre:"Vibrations",qualite:"Image",q:["Économie","Standard","Haute","Ultra"],langue:"Langue",aide:"Aimant renforcé",pas:"Tourner par étapes",calme:"Moins de mouvements",contraste:"Seuils contrastés",capes:"Capes",illusions:"Illusions secrètes",reseau:"Pas de connexion",photo:"Photo",video:"Vidéo",format:"Format",duree:"Durée",scene:"Mise en scène",logo:"Logo",enregistrer:"Enregistrer",partager:"Partager",filme:"Tournage…",stop:"Arrêter",pasvideo:"Ce navigateur ne sait pas filmer. Utilise l’enregistrement d’écran du téléphone : « Aperçu » joue la scène sans interface.",apercu:"Aperçu",sc:["Trouveras-tu le passage ?","Quelle perspective ?","Architecture impossible"],qpassage:`Comment peut-il
atteindre la sortie ?`,qvue:`Quelle perspective
est la bonne ?`,effacer:"Effacer ma progression",sur:"Tout effacer ?",oui:"Effacer",non:"Garder",demain:"Une nouvelle architecture chaque jour",finAdapt:"La suite du voyage se construit.",reussi:"Réussi",demo:"Étape montrée",stat:["illusions franchies","mécanismes tournés","niveaux terminés"],fermer:"Fermer"},en:{slogan:"Reality depends on your point of view",continuer:"Continue",commencer:"Begin",campagne:"Journey",jour:"Daily perspective",studio:"Studio",collection:"Collection",reglages:"Settings",autres:"More games",jouer:"Enter",suivant:"Next",rejouer:"Replay",carte:"Map",gestes:"moves",geste:"move",monde:"World",musique:"Music",effets:"Effects",ambiance:"Ambience",vibre:"Vibration",qualite:"Graphics",q:["Saver","Standard","High","Ultra"],langue:"Language",aide:"Stronger magnet",pas:"Turn in steps",calme:"Less motion",contraste:"High-contrast thresholds",capes:"Capes",illusions:"Secret illusions",reseau:"No connection",photo:"Photo",video:"Video",format:"Format",duree:"Length",scene:"Scene",logo:"Logo",enregistrer:"Save",partager:"Share",filme:"Filming…",stop:"Stop",pasvideo:"This browser cannot film. Use your phone’s screen recorder: “Preview” plays the scene without any interface.",apercu:"Preview",sc:["Can you find the way?","Which perspective?","Impossible architecture"],qpassage:`How can they
reach the exit?`,qvue:`Which perspective
is the right one?`,effacer:"Erase my progress",sur:"Erase everything?",oui:"Erase",non:"Keep",demain:"A new architecture every day",finAdapt:"The rest of the journey is being built.",reussi:"Solved",demo:"Step shown",stat:["illusions crossed","mechanisms turned","levels solved"],fermer:"Close"}},ou={fr:[["L’Éveil","Ce que tu vois n’est pas toujours ce qui existe."],["Les Jardins suspendus","Certains chemins apparaissent quand on cesse de les chercher au même endroit."],["La Cité des sables","Une ville entière peut tenir dans un pas de côté."]],en:[["The Awakening","What you see is not always what exists."],["The Hanging Gardens","Some paths appear once you stop looking for them in the same place."],["The City of Sands","A whole city can fit in a step to the side."]]},Bd={fr:[["Premier regard","Deux rives","Plus haut que le ciel","Le détour","Trois soupirs","La fausse promesse","Le carrefour","De profil","L’archipel","L’Éveil"],["Le pont qui tourne","Emporté","La barque de pierre","L’angle mort","La graine","Dérive","Deux saisons","Ce qui pousse","Le jardinier","La canopée"],["L’ascension","La tour qui pivote","Entre deux étages","La salle cachée","Les jumelles","L’escalier voyageur","Le contrepoids","La ville basse","La ville haute","Le palais replié"]],en:[["First glance","Two shores","Higher than the sky","The detour","Three sighs","The false promise","Crossroads","In profile","The archipelago","The Awakening"],["The turning bridge","Carried away","The stone boat","Blind angle","The seed","Adrift","Two seasons","What grows","The gardener","The canopy"],["The ascent","The pivoting tower","Between floors","The hidden room","The twins","The wandering stair","Counterweight","The lower city","The upper city","The folded palace"]]};var zd=[[1080,1920],[1080,1080],[1080,1350],[1920,1080]];var kd=ll("PERSPECTIVE"),av=["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"],Vd=()=>typeof MediaRecorder>"u"?null:av.find(i=>MediaRecorder.isTypeSupported(i))||null,pl=class{constructor(e,t){this.vue=e,this.P=t,this.f=0,this.logo=!0,this.occupe=!1}peut(){return!!(Vd()&&HTMLCanvasElement.prototype.captureStream)}cadrage(e){this.f=e;let[t,n]=zd[e],s=this.vue.r.domElement,r=innerHeight>innerWidth?innerHeight-74-300:innerHeight*.94,o=innerWidth*(innerHeight>innerWidth?.92:.6),l=Math.min(o/t,r/n),a=t*l,c=n*l;s.classList.add("cadre"),s.style.setProperty("--vw",a+"px"),s.style.setProperty("--vh",c+"px"),s.style.setProperty("--vy",innerHeight>innerWidth?74+c/2+"px":"50%"),innerHeight<=innerWidth?s.style.left="34%":s.style.left="",this.vue.dim(a,c),this.vue.marge=[c*.13,c*.1]}fin(){let e=this.vue.r.domElement;e.classList.remove("cadre"),e.style.left="",this.vue.dim(innerWidth,innerHeight)}grand(){let[e,t]=zd[this.f],n=3;return this.vue.r.domElement.classList.remove("cadre"),this.vue.dim(e/n,t/n,n),this.vue.marge=[t/n*.14,t/n*.12],[e,t]}titre(e,t,n,s=1,r=.93,o=.5){let l=this.vue.T,a=t*o/kd.l;e.save(),e.globalAlpha=s,e.strokeStyle=r<.4?l.haut:l.encre,e.lineWidth=a*.11,e.lineCap="round",e.beginPath();for(let[c,u]of kd.t)e.moveTo(t/2+c[0]*a,n*r-c[1]*a),e.lineTo(t/2+u[0]*a,n*r-u[1]*a);e.stroke(),e.restore()}texte(e,t,n,s,r,o,l=.062){if(o<=0)return;let a=this.vue.T;e.save(),e.globalAlpha=o,e.fillStyle=r<.4?a.haut:a.encre,e.textAlign="center";let c=Math.min(t,n)*l;e.font=`${c}px Marcellus`,s.split(`
`).forEach((u,h)=>e.fillText(u,t/2,n*r+h*c*1.22)),e.restore()}blob(e){return new Promise((t,n)=>e.toBlob(s=>s?t(s):n(Error("image")),"image/png"))}async photo(e){let[t,n]=this.grand(),s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d");return this.vue.rend(0),r.drawImage(this.vue.r.domElement,0,0,t,n),this.logo&&this.titre(r,t,n),this.cadrage(this.f),{b:await this.blob(s),n:e+".png"}}async carteJour(e,t,n,s){let r=this.vue,o=r.zoom,l=r.marge,a=1080,c=1350,u=this.f;this.f=2;let h=document.createElement("canvas");h.width=a,h.height=c;let d=h.getContext("2d");r.dim(a/3,c/3,3),r.marge=[c/3*.2,c/3*.16],r.zoom=1;let f=r.az;return r.az=bi(this.P.N.vue0),r.rend(0),d.drawImage(r.r.domElement,0,0,a,c),r.az=f,r.zoom=o,r.marge=l,this.f=u,r.dim(innerWidth,innerHeight),this.titre(d,a,c,1,.085,.62),this.texte(d,a,c,e.split("-").reverse().join("."),.165,1,.045),this.texte(d,a,c,`${t} ${s(t>1?"gestes":"geste")}`,.94,1,.06),{b:await this.blob(h),n:`perspective-${e}.png`}}joueSolution(e,t){let n=this.P;if(!n.fini){if(n.occupe()||n.camAnim){t.t=0;return}t.t+=e*n.vit,t.t>.55&&(t.t=0,n.joue())}}mesure(e,t){let n=this.P;iu(!0),n.charge(xs(e.def),e.T,{graine:e.g,intro:!1,vit:t}),n.auto=!0;let s=0,r={t:0};for(;!n.fini&&s<240;)this.joueSolution(1/30,r),n.temps(1/30),s+=1/30;iu(!1);for(let o of this.vue.ondes)this.vue.s.remove(o.m);return this.vue.ondes=[],s}arrete(){this.stop=!0}async tourne(e){let t=this.P,n=this.vue,s=e.duree,r=t.libreCam;t.libreCam=!1,t.on={};let o=t.r;t.r={...t.r,calme:!1},this.occupe=!0,this.stop=!1,ul(e.T.m);let l=1,a=0;if(e.scene<2){let I=s*(e.scene?.5:.62)-2.6;a=this.mesure(e,1);for(let B=0;B<4&&a>I&&l<5;B++)l*=Math.min(2,a/I*1.04),a=this.mesure(e,l)}let[c,u]=this.grand(),h=document.createElement("canvas");h.width=c,h.height=u,h.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:4",document.body.append(h);let d=h.getContext("2d",{alpha:!1});t.charge(xs(e.def),e.T,{graine:e.g,intro:e.scene===2,vit:l}),t.auto=!0,t.finTour=!1;let f=e.scene<2?Math.max(s*.3,s-a-3.2):0,m=[],x=0;if(e.scene===1){let I=t.prochain(),B=I.r.s.find(N=>N.t==="v"),W=B?B.a:t.e.v,Y=[0,1,2,3,4,5,6,7].filter(N=>N!==W&&!t.liensVue(N)).sort((N,k)=>(N*5+e.g)%7-(k*5+e.g)%7).slice(0,3);m.push(...Y),x=e.g%(Y.length+1),m.splice(x,0,W)}let p=null,g=[],y=null,E=Vd();if(e.enr){let I=h.captureStream(30);if(y=Ld(),y)for(let B of y.s.getAudioTracks())I.addTrack(B);p=new MediaRecorder(I,{mimeType:E,videoBitsPerSecond:12e6,audioBitsPerSecond:16e4}),p.ondataavailable=B=>{B.data.size&&g.push(B.data)}}let S=e.scene===2?t.N.ids.filter(I=>t.N.groupes[I].libre||!0):[],A=0,w=s*.3,v={t:0},_=bi(t.e.v),R=0,C=performance.now(),L=!1;p&&p.start(1e3),await new Promise(I=>{let B=W=>{let Y=Math.min(1,Math.max(.001,(W-C)/1e3));C=W,R+=Y;let N=Math.max(1,Math.ceil(Y/.05));for(let F=0;F<N;F++){let Z=Y/N;if(e.scene<2)if(R<f){if(e.scene===0){let oe=R/f;t.az=_+Math.sin(oe*Math.PI*2)*.16*Math.min(1,R)*Math.min(1,(f-R)*1.2),n.zoom=1+.1*Math.sin(oe*Math.PI)}else{let oe=Math.min(m.length-1,Math.floor(R/f*m.length)),X=bi(m[oe])-t.az;X-=Math.round(X/6.28318)*6.28318,t.az+=X*Math.min(1,Z*7)}let ie=t.e.v;t.temps(Z),e.scene===1&&t.liens.length&&n.seuils.forEach(oe=>oe.v=0)}else L||(L=!0,t.az=e.scene===0?_:t.az,e.scene===1&&t.tourneVers(t.e.v,0,.8),t.cle=""),n.zoom+=(1-n.zoom)*Math.min(1,Z*2),this.joueSolution(Z,v),t.temps(Z);else{t.introT=Math.min(t.introT,99);let ie=R<s*.28?.32*(15/s+.5):1;if(t.temps(Z*(t.introT<3?ie:1)),t.az=_-.8+R/s*Math.PI*2*(s>40?2:1),n.az=t.az,n.zoom=1.12-.16*Math.cos(R/s*Math.PI*2),R>w&&S.length&&!t.anims.length&&R<s-2){let oe=S[A++%S.length],Pe=t.N.groupes[oe];t.bouge(oe,(t.e.g[oe]+1)%Pe.n,2.2),w=R+Math.max(2.4,s*.09)}}}if(n.rend(Y),d.drawImage(n.r.domElement,0,0,c,u),e.scene===0&&this.texte(d,c,u,e.textes[0],.15,Math.min(1,R*1.5)*Math.min(1,(f+.4-R)*2)),e.scene===1){this.texte(d,c,u,e.textes[1],.13,Math.min(1,R*1.5)*Math.min(1,(f+.4-R)*2));let F=Math.min(m.length-1,Math.floor(R/f*m.length));R<f?this.texte(d,c,u,"ABCD"[F],.86,1,.13):this.texte(d,c,u,"ABCD"[x],.86,Math.min(1,(R-f)*2)*Math.min(1,(f+2.6-R)*2),.13)}this.logo&&this.titre(d,c,u,Math.min(1,Math.max(0,R-(s-2.6))),.93,.56);let k=Math.min(1,R*2.4,(s-R)*2.4);if(k<1&&(d.globalAlpha=1-Math.max(0,k),d.fillStyle="#"+n.T.ciel[2].map(F=>Math.round(F*255).toString(16).padStart(2,"0")).join(""),d.fillRect(0,0,c,u),d.globalAlpha=1),R>=s||this.stop)return I();requestAnimationFrame(B)};requestAnimationFrame(W=>{C=W,B(W)})});let z=null;return p&&(await new Promise(I=>{p.onstop=I,p.stop()}),y&&y.fin(),this.stop||(z={b:new Blob(g,{type:E.split(";")[0]}),n:e.nom+(E.includes("mp4")?".mp4":".webm")})),h.remove(),this.occupe=!1,t.libreCam=r,t.r=o,this.cadrage(this.f),z}};var lv="1.1",Me=i=>document.querySelector(i),Ne=(i,e={},...t)=>{let n=document.createElement(i);for(let s in e)s==="class"?n.className=e[s]:s.startsWith("on")?n[s]=e[s]:s==="html"?n.innerHTML=e[s]:e[s]!==!1&&e[s]!=null&&n.setAttribute(s,e[s]);return n.append(...t.filter(s=>s!=null)),n},cv={retour:"M15 5 8 12l7 7",gauche:"M15 5 8 12l7 7",droite:"m9 5 7 7-7 7",indice:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.200 .9 2.200h5.400c0-1 .3-1.700.9-2.200A6 6 0 0 0 12 3Z",annule:"M9 7 4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2",zero:"M4 12a8 8 0 1 0 2.600-5.900M4 4v5h5",oeil:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",partage:"M12 15V4m0 0L8 8m4-4 4 4M5 13v7h14v-7"},qr=i=>`<svg viewBox="0 0 24 24"><path d="${cv[i]}"/></svg>`;document.querySelectorAll("[data-i]").forEach(i=>{i.innerHTML=qr(i.dataset.i),i.setAttribute("aria-label",i.dataset.i)});var uv="M12 2.500l2.900 6.100 6.600.900-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.900Z",lu=i=>`<svg class="et${i?" on":""}" viewBox="0 0 24 24"><path d="${uv}"/></svg>`,Xd="perspective1",qe={v:1,n:{},cur:null,etat:null,reg:{musique:.7,effets:.8,ambiance:.6,vibre:!0,q:2,lang:(navigator.language||"fr").startsWith("fr")?"fr":"en",aide:!1,pas:!1,calme:matchMedia("(prefers-reduced-motion: reduce)").matches,contraste:!1},cape:0,st:[0,0],jours:{},vu:0};try{let i=JSON.parse(localStorage.getItem(Xd));i&&i.v===1&&(qe={...qe,...i,reg:{...qe.reg,...i.reg}})}catch{}var Ai=()=>{try{localStorage.setItem(Xd,JSON.stringify(qe))}catch{}},He=i=>Od[qe.reg.lang][i],Yd=fl.length,Ei=fl.reduce((i,e)=>i+e.niveaux.length,0),Ks=i=>`${Math.floor(i/10)+1}-${i%10+1}`,fu=i=>fl[Math.floor(i/10)].niveaux[i%10],pu=i=>Bd[qe.reg.lang][Math.floor(i/10)][i%10],yl=["I","II","III","IV","V","VI","VII","VIII","IX","X"],cn=i=>qe.n[Ks(i)]||{e:0},Zd=i=>{let e=cn(i).e;return(e&1)+(e>>1&1)+(e>>2&1)},hv=()=>{let i=0;for(let e=0;e<Ei;e++)i+=Zd(e);return i},gl=i=>{let e=-1;for(let t=0;t<Ei;t++)cn(t).e&1&&(e=t);return i<=e+2||i===0},jd=()=>{for(let i=0;i<Ei;i++)if(!(cn(i).e&1))return i;return 0},dv=i=>{let e=(i*5+3)%8;return bi(e)+Math.PI/8+(i*7%5-2)*.035},$d=i=>Fd[Ks(i)].gestes,gs=Me("#vue"),Ie;try{Ie=new al(gs)}catch(i){let e=Me("#fondu");throw e.classList.add("on"),e.style.cssText="padding:30px;text-align:center;font-size:19px",e.textContent=qe.reg.lang==="fr"?"La 3D est désactivée dans ce navigateur":"3D is disabled in this browser",i}var Q=new dl(Ie,qe.reg),ln=new pl(Ie,Q);Ie.perso.cape(qe.cape);Ie.reglages(qe.reg.q);var ut="",We={i:0,jour:null},wi=0,Cn=0,Ft=null,Jd=!1,Hn=0,fv=i=>{let e=document.documentElement.style;e.setProperty("--e",i.encre),e.setProperty("--c",i.clair),e.setProperty("--h",i.haut)},mu=()=>{let i=innerHeight,e=i>innerWidth,t=!e&&i<560;if(Ie.decX=t&&["accueil","carte","fin"].includes(ut)?.42:0,t&&Ie.decX){Ie.marge=ut==="accueil"?[i*.3,12]:[64,12];return}Ie.marge=ut==="accueil"?[i*(e?.27:.3),e?215:150]:ut==="carte"?[90,e?300:190]:ut==="fin"?[50,e?250:150]:ut==="studio"?[0,0]:[92,84]};function Yr(i){let e=ut;ut=i;for(let n of document.querySelectorAll(".ecran"))n.id!==i&&(n.hidden=!0);let t=Me("#"+i);t.hidden=!1,Ie.lg&&(Ie.lg.on=i==="accueil"),Kd=Ie.marge.slice(),mu(),Yi=e&&e!=="studio"&&i!=="studio"?0:1}var Kd=[0,0],Yi=1,on=i=>new Promise(e=>{let t=Me("#fondu");t.classList.add("on"),setTimeout(async()=>{await i(),requestAnimationFrame(()=>requestAnimationFrame(()=>{t.classList.remove("on"),e()}))},560)}),xl=i=>{let e=Me("#msg");e.textContent=i,e.classList.add("on"),clearTimeout(xl.t),xl.t=setTimeout(()=>e.classList.remove("on"),2200)},vl=i=>{if(qe.reg.vibre&&navigator.vibrate)try{navigator.vibrate(i)}catch{}},ft=()=>{js(),rn.clic()};function Zr(i,e={}){let t=e.def||fu(i),n=e.m??Math.floor(i/10),s=ru(n,e.t??i%10/9);return fv(s),ul(n),Q.r=qe.reg,Q.auto=!1,Q.expo=!1,Q.finTour=!1,Q.on={},Q.charge(xs(t),s,{graine:(e.g??i)+1,...e}),qe.reg.contraste&&Q.vue.seuils.forEach(r=>{r.m.uniforms.lueurC.value.setRGB(.05,.35,1),r.min=.55}),s}function pv(i){if(Ft){if(Q.fini){if(Ft.f=(Ft.f||0)+i,Ft.f>5.5&&Ft.suite){let e=Ft.suite;Ft=null,e()}return}if(Q.occupe()||Q.camAnim){Ft.t=0;return}if(Ft.t=(Ft.t||0)+i,Ft.t>(Ft.p||.7)){Ft.t=0;let e=Q.prochain();e&&Q.joue(e),Q.auto=!0}}}var cu=[22,6,15,27,9,19,12,3],mv=Math.floor(Date.now()/6e4)%cu.length;function Qd(){let i=cu[mv++%cu.length]%Ei,e=Zr(i,{vit:.85});Q.auto=!0,Q.finTour=!0,Ft={p:.5,suite:()=>{ut==="accueil"&&on(Qd)}};let t=ll("PERSPECTIVE"),n=Ie.lg?Ie.lg.t:0;Ie.logo(t.t,t.l,[1,3,5].map(s=>parseInt(e.haut.slice(s,s+2),16)/255*.92)),n&&(Ie.lg.t=Math.max(n,4)),Ie.lg.y=.2,Ie.lg.on=ut==="accueil"}function jr(){if(Jd)return location.reload();gu(),Yr("accueil"),Qd(),du&&du.update().catch(()=>{})}function gu(){document.documentElement.lang=qe.reg.lang,Me("#slogan").textContent=He("slogan"),Me("#bjoue").textContent=qe.cur===null&&!cn(0).e?He("commencer"):He("continuer"),Me("#menu").replaceChildren(...[["campagne",()=>Xr()],["jour",_v],["studio",()=>Mv()],["collection",yv],["reglages",n0]].map(([i,e])=>Ne("button",{onclick:()=>{ft(),e()}},He(i)))),Me("#ver").textContent=lv,Me("#bautres").textContent=He("autres"),Me("#cjoue").textContent=He("jouer")}Me("#bjoue").onclick=()=>{ft();let i=qe.cur??jd();on(()=>Js(i,!0))};Me("#bautres").onclick=async()=>{ft();let i=Ne("div",{class:"jeux"});xu(He("autres"),[i]);try{let e=await(await fetch("../jeux/liste.json")).json();i.replaceChildren(...e.filter(t=>t.id!=="perspective").map(t=>Ne("a",{href:"../"+t.id+"/"},Ne("img",{src:`../jeux/${t.id}.jpg`,alt:"",loading:"lazy"}),Ne("div",{},t.nom,Ne("small",{},t.mot)))))}catch{i.replaceChildren(Ne("p",{},He("reseau")))}};function Xr(i=qe.cur??jd()){on(()=>{Ft=null,Yr("carte"),Cn=i,wi=Math.floor(i/10),vu()})}function vu(){Zr(Cn,{intro:!0}),Q.auto=!0,Q.fini=!0,Q.finT=99,Q.az0=Q.az,Q.expo=!0,Ie.perso.g.visible=gl(Cn);let i=gl(Cn);i||Ie.corps.forEach(t=>t.voileC=.72),Me("#cnum").textContent=He("monde").toUpperCase()+" "+yl[wi],Me("#cnom").textContent=ou[qe.reg.lang][wi][0];let e=0;for(let t=0;t<10;t++)e+=Zd(wi*10+t);Me("#cet").innerHTML=`<small>${e}/30&nbsp;★</small>`,Me("#cniv").textContent=i?pu(Cn):"…",Me("#cr").innerHTML=i?[1,2,4].map(t=>lu(cn(Cn).e&t)).join(""):"",Me("#cg").disabled=wi===0,Me("#cd").disabled=wi===Yd-1,Me("#cjoue").disabled=!i,Me("#noeuds").replaceChildren(...[...Array(10)].map((t,n)=>{let s=wi*10+n;return Ne("button",{class:(s===Cn?"vu ":"")+(cn(s).e&1?"fait":""),"aria-label":n+1,disabled:!gl(s),onclick:()=>{s!==Cn&&(ft(),Cn=s,vu())}},Ne("span",{},String(n+1)))}))}var e0=i=>{let e=wi+i;e<0||e>=Yd||(ft(),on(()=>{wi=e,Cn=e*10;for(let t=9;t>=0;t--)if(gl(e*10+t)){Cn=e*10+t;break}vu()}))};Me("#cg").onclick=()=>e0(-1);Me("#cd").onclick=()=>e0(1);Me("#cjoue").onclick=()=>{ft(),on(()=>Js(Cn))};document.querySelectorAll("[data-r]").forEach(i=>i.onclick=()=>{ft(),on(jr)});function Js(i,e){Ft=null,Q.expo=!1,We={i,jour:null},qe.cur=i;let t=cn(i),n=e&&qe.etat&&qe.etat.i===i?qe.etat:null,s;if(n){let r=xs(fu(i)),o=n.e;o&&o.n<r.noeuds.length&&o.n!==r.sortie&&r.ids.every(l=>o.g[l]<r.groupes[l].n)&&(s=o)}Ai(),Zr(i,{signe:Qc[i],trouve:t.e&2,azSecret:dv(i),etat:s}),s&&(Q.gestes=n.g,Q.vCompte=n.v),Me("#jnum").textContent=yl[Math.floor(i/10)]+" · "+(i%10+1),Me("#jnom").textContent=pu(i),t0()}function t0(){Yr("jeu");let i=Q.on;i.gestes=Zi,i.lien=()=>vl(12),i.passage=()=>{qe.st[0]++,vl(8)},i.meca=()=>{qe.st[1]++,Hn===2&&uu()},i.vue=()=>{Hn===1&&Q.liens.length&&(Hn=1.5,$s=0),_l()},i.pas=e=>{e.k&&Hn&&uu(),_l()},i.victoire=vv,i.secret=e=>{if(vl([20,40,60]),!We.jour){let t=Ks(We.i);qe.n[t]={...cn(We.i),e:cn(We.i).e|2},Ai()}},Zi(),Hn=0,$s=0,!We.jour&&!(cn(We.i).e&1)&&(We.i===0&&(Hn=1),We.i===10&&(Hn=2)),Me("#doigt").hidden=!0}var _l=()=>{We.jour||(qe.etat={i:We.i,e:Q.e,g:Q.gestes,v:Q.vCompte},Ai())};function Zi(){let i=We.jour?We.but:$d(We.i);Me("#jg").textContent=`${Q.gestes} / ${i}`,Me("#jg").setAttribute("aria-label",`${Q.gestes} ${He("gestes")}, ${i}`),Me("#bannule").disabled=!Q.hist.length}var $s=0,uu=()=>{Hn=0,Me("#doigt").hidden=!0};function gv(i){if(!Hn||ut!=="jeu")return;$s+=i;let e=Me("#doigt");if(Q.occupe()||Q.saisie||Q.camAnim||Q.aff||$s<2.2){e.hidden=!0,(Q.saisie||Q.aff)&&($s=0);return}e.hidden=!1;let t=($s-2.2)%2.6,n,s,r=1;if(Hn===1){let o=Math.min(1,t/1.5),l=o*o*(3-2*o);n=innerWidth*(.68-.36*l),s=innerHeight*.72,r=t<1.5?1:0}else{let o;if(Hn===1.5)o=Q.centreN(Q.N.sortie);else{let a=Ie.rouages[0];o=Ie.perso.g.position.clone(),a.o.getWorldPosition(o)}[n,s]=Ie.ecran(o);let l=1-.16*Math.max(0,Math.sin(t*4.8));e.style.transform=`scale(${l})`}e.style.left=n+"px",e.style.top=s+"px",e.style.opacity=r}function vv(){uu(),vl([15,60,30]);let i=Q.gestes<=(We.jour?We.but:$d(We.i)),e=1|(i?4:0);if(We.jour){let t=qe.jours[We.jour];qe.jours[We.jour]=t?Math.min(t,Q.gestes):Q.gestes;let n=Object.keys(qe.jours).sort();for(;n.length>60;)delete qe.jours[n.shift()]}else{let t=Ks(We.i),n=cn(We.i);e|=n.e,qe.n[t]={e,g:Math.min(n.g||99,Q.gestes)},qe.etat=null,We.i+1<Ei&&(qe.cur=We.i+1)}Ai(),setTimeout(()=>{if(!Q.fini||ut!=="jeu")return;Yr("fin");let t=!We.jour&&We.i%10===9,n=!We.jour&&We.i===Ei-1;Me("#fphrase").textContent=t?ou[qe.reg.lang][Math.floor(We.i/10)][1]+(n?`
`+He("finAdapt"):""):We.jour?He("demain"):"",Me("#fphrase").style.whiteSpace="pre-line",Me("#fet").innerHTML=We.jour?lu(i):[1,2,4].map(r=>lu(e&r)).join(""),Me("#fg").textContent=`${Q.gestes} ${He(Q.gestes>1?"gestes":"geste")}`;let s=[Ne("button",{class:"rd","aria-label":He("rejouer"),html:qr("zero"),onclick:()=>{ft(),on(()=>We.jour?Ml(We.jour):Js(We.i))}})];We.jour?s.push(Ne("button",{class:"grand",onclick:()=>{ft(),on(jr)}},"OK"),Ne("button",{class:"rd","aria-label":He("partager"),html:qr("partage"),onclick:()=>{ft(),ln.carteJour(We.jour,Q.gestes,We.but,He).then(r=>hu(r))}})):s.push(Ne("button",{class:"grand",onclick:()=>{ft(),n?Xr(We.i):on(()=>Js(We.i+1))}},He(n?"carte":"suivant")),Ne("button",{class:"rd","aria-label":He("carte"),html:qr("oeil"),onclick:()=>{ft(),Xr(We.i)}})),Me("#fb").replaceChildren(...s)},3300)}Me("#bquitte").onclick=()=>{ft(),_l(),We.jour?on(jr):Xr(We.i)};Me("#bannule").onclick=()=>{ft(),Q.annule(),Zi()};Me("#bzero").onclick=()=>{ft(),on(()=>{qe.etat=null,We.jour?Ml(We.jour):Js(We.i)})};Me("#bind").onclick=()=>{js(),Q.aide()&&rn.clic()};var xv=()=>{let i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`};function Ml(i){Ft=null,Q.expo=!1;let e=Math.round((Date.parse(i+"T12:00Z")-Date.parse("2026-12-29T12:00Z"))/864e5),t=(e*7%Wr.length+Wr.length)%Wr.length,n=Wr[t];We={jour:i,but:n.b},Zr(0,{def:n.d,m:n.m,t:t%7/6,g:t+50}),Me("#jnum").textContent=i.split("-").reverse().slice(0,2).join("."),Me("#jnom").textContent=He("jour"),t0()}var _v=()=>on(()=>Ml(xv())),Gd="accueil";function xu(i,e){Gd=ut==="feuille"?Gd:ut,Me("#ftitre").textContent=i,Me("#fcorps").replaceChildren(...e),Me("#fcorps").scrollTop=0,Me("#feuille").hidden=!1}Me("#fretour").onclick=()=>{ft(),Me("#feuille").hidden=!0,gu()};function n0(){let i=qe.reg,e=()=>{Ai(),nu(i)},t=r=>Ne("label",{class:"lg"},He(r),Ne("input",{type:"range",min:0,max:1,step:.05,value:i[r],oninput:o=>{i[r]=+o.target.value,e()}})),n=(r,o)=>{let l=Ne("button",{class:"sw"+(i[r]?" on":""),role:"switch","aria-checked":!!i[r],"aria-label":He(r),onclick:()=>{i[r]=!i[r],l.classList.toggle("on",i[r]),l.setAttribute("aria-checked",i[r]),ft(),e(),o&&o()}});return Ne("div",{class:"lg"},He(r),l)},s=(r,o,l)=>{let a=Ne("div",{class:"sg"}),c=()=>a.replaceChildren(...r.map(([u,h])=>Ne("button",{class:u===o?"on":"",onclick:()=>{o=u,ft(),l(u),c()}},h)));return c(),a};xu(He("reglages"),[t("musique"),t("effets"),t("ambiance"),n("vibre"),n("aide"),n("pas"),n("calme"),n("contraste"),Ne("h3",{},He("qualite")),s(He("q").map((r,o)=>[o,r]),i.q,r=>{i.q=r,Ie.adapt=1,Ie.reglages(r),Ai()}),Ne("h3",{},He("langue")),s([["fr","Français"],["en","English"]],i.lang,r=>{i.lang=r,Ai(),n0(),gu()}),Ne("div",{style:"text-align:center;margin-top:34px"},Ne("button",{style:"text-decoration:underline;padding:12px;font-size:15px",onclick:()=>bv(He("sur"),He("oui"),()=>{let r=qe.reg;qe={v:1,n:{},cur:null,etat:null,reg:r,cape:0,st:[0,0],jours:{},vu:0},Ai(),location.reload()})},He("effacer")))])}function bv(i,e,t){let n=Me("#boite");n.hidden=!1,n.firstChild.replaceChildren(i,Ne("div",{class:"sg"},Ne("button",{onclick:()=>{n.hidden=!0,ft()}},He("non")),Ne("button",{onclick:()=>{n.hidden=!0,t()}},e)))}var ml=i=>"#"+i.toString(16).padStart(6,"0");function yv(){let i=hv(),e=Ne("div",{class:"capes"}),t=()=>e.replaceChildren(...Jc.map((s,r)=>Ne("button",{class:qe.cape===r?"on":"",disabled:i<s[3],"aria-label":`${He("capes")} ${r+1}`,onclick:()=>{qe.cape=r,Ie.perso.cape(r),Ai(),ft(),t()},html:`<svg viewBox="0 0 52 72"><path d="M26 2c-9 8-13 15-13 22 0 6 5 10 13 10s13-4 13-10C39 17 33 8 26 2Z" fill="${ml(s[0])}"/><path d="M18 30h16l10 38H8Z" fill="${ml(s[0])}"/><path d="M8 65h36l1 5H7Z" fill="${ml(s[1])}"/><path d="M15 30h22v5H15ZM15 33 4 44l5 2 10-10Z" fill="${ml(s[2])}"/><circle cx="26" cy="22" r="8" fill="#171222"/><circle cx="26" cy="22" r="4" fill="#ffd673"/></svg>${i<s[3]?s[3]+" ★":""}`})));t();let n=0;for(let s=0;s<Ei;s++)n+=cn(s).e&1;xu(He("collection"),[Ne("div",{class:"stats"},...[[n,2],[qe.st[0],0],[qe.st[1],1]].map(([s,r])=>Ne("div",{},Ne("b",{},String(s)),He("stat")[r]))),Ne("h3",{},He("capes")),e,Ne("h3",{},He("illusions")),Ne("div",{class:"grille"},...[...Array(Ei)].map((s,r)=>Ne("figure",{class:cn(r).e&2?"":"non",html:Cd(Qc[r],58)+`<div>${yl[Math.floor(r/10)]} · ${r%10+1}</div>`})))])}var hu=async i=>{try{let t=new File([i.b],i.n,{type:i.b.type});if(navigator.canShare&&navigator.canShare({files:[t]})){await navigator.share({files:[t]});return}}catch(t){if(t.name==="AbortError")return}let e=Ne("a",{href:URL.createObjectURL(i.b),download:i.n});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)},Le={i:0,mode:"photo",f:0,d:30,s:0,logo:!0,res:null};function Mv(){let i=[];for(let e=0;e<Ei;e++)cn(e).e&1&&i.push(e);i.length||i.push(0),Le.L=i,i.includes(Le.i)||(Le.i=i[i.length-1]),on(()=>{Ft=null,Yr("studio"),_u()})}function _u(){Q.expo=!1,Le.res=null,Zr(Le.i,{intro:!1}),Q.libreCam=!0,Me("#snum").textContent=yl[Math.floor(Le.i/10)]+" · "+(Le.i%10+1),Me("#snom").textContent=pu(Le.i),ln.cadrage(Le.f),ln.logo=Le.logo,bl()}function bl(i){let e=(l,a,c)=>Ne("div",{class:"sg"},...l.map(([u,h])=>Ne("button",{class:u===a?"on":"",onclick:()=>{ft(),c(u)}},h))),t=l=>a=>{Le[l]=a,l==="f"&&ln.cadrage(a),ln.logo=Le.logo,Le.res=null,bl()},n=Me("#spanneau"),s=Le.L.indexOf(Le.i);if(i){n.replaceChildren(Ne("button",{class:"grand",onclick:()=>ln.arrete()},He("stop")));return}let r=l=>{Le.i=Le.L[(s+l+Le.L.length)%Le.L.length],on(_u)},o=(l,a)=>Ne("button",{class:"rd","aria-label":l,disabled:Le.L.length<2,html:qr(l),onclick:()=>{ft(),r(a)}});n.replaceChildren(Ne("div",{class:"sgc"},Ne("div",{class:"rg"},o("gauche",-1),e([["photo",He("photo")],["video",He("video")]],Le.mode,t("mode")),o("droite",1)),e([[0,"9:16"],[1,"1:1"],[2,"4:5"],[3,"16:9"]],Le.f,t("f")),Le.mode==="video"?Ne("div",{class:"sg"},Ne("button",{class:"on",onclick:()=>{ft(),t("s")((Le.s+1)%3)}},He("sc")[Le.s]+"  ›")):null,Le.mode==="video"?e([15,30,60,65,90].map(l=>[l,l+" s"]),Le.d,t("d")):null),Ne("div",{class:"lg",style:"min-height:34px;gap:12px"},He("logo"),Ne("button",{class:"sw"+(Le.logo?" on":""),role:"switch","aria-checked":Le.logo,"aria-label":He("logo"),onclick:()=>{ft(),t("logo")(!Le.logo)}})),Le.res?Ne("button",{class:"grand",onclick:()=>{ft(),hu(Le.res)}},He("partager")):Ne("div",{class:"sg"},Ne("button",{class:"grand",onclick:async()=>{if(js(),Le.mode==="photo"){Le.res=await ln.photo(`perspective-${Ks(Le.i)}`),hu(Le.res),Le.res=null;return}if(!ln.peut()){xl(He("pasvideo"));return}Hd(!0)}},He("enregistrer")),Le.mode==="video"?Ne("button",{style:"padding:14px",onclick:()=>{js(),Hd(!1)}},He("apercu")):null))}async function Hd(i){let e=Me("#studio header");e.style.visibility="hidden",i?bl(!0):Me("#spanneau").style.visibility="hidden";let t=ru(Math.floor(Le.i/10),Le.i%10/9),n=null;try{n=await ln.tourne({def:fu(Le.i),T:t,g:Le.i+1,scene:Le.s,duree:Le.d,enr:i,textes:[He("qpassage"),He("qvue")],nom:`perspective-${Ks(Le.i)}-${Le.d}s`})}catch(s){console.error(s),xl(String(s.message||s))}e.style.visibility="",Me("#spanneau").style.visibility="",_u(),n&&(Le.res=n,bl())}Me("#sretour").onclick=()=>{ft(),on(()=>{ln.fin(),Q.libreCam=!1,jr()})};Me("#svoir").onclick=()=>{ft();let i=Me("#spanneau");i.style.visibility="hidden",Me("#studio header").style.visibility="hidden",Le.cache=!0};var ji=new Map,De=null;gs.addEventListener("pointerdown",i=>{if(js(),Le.cache){Le.cache=!1,Me("#spanneau").style.visibility="",Me("#studio header").style.visibility="";return}try{gs.setPointerCapture(i.pointerId)}catch{}if(ji.set(i.pointerId,{x:i.clientX,y:i.clientY}),ji.size===2){let[e,t]=[...ji.values()];De?.t==="cam"&&Q.lache(),De?.t==="mec"&&Q.pose(),De={t:"pince",d:Math.hypot(e.x-t.x,e.y-t.y),z:Ie.zoom};return}De={t:"attend",x:i.clientX,y:i.clientY,lx:i.clientX,ly:i.clientY,tm:performance.now(),dep:0}});gs.addEventListener("pointermove",i=>{let e=ji.get(i.pointerId);if(!e||!De)return;if(e.x=i.clientX,e.y=i.clientY,De.t==="pince"){let[o,l]=[...ji.values()];l&&(Ie.zoom=Math.max(.8,Math.min(3,De.z*Math.hypot(o.x-l.x,o.y-l.y)/De.d)));return}let t=performance.now(),n=i.clientX-De.lx,s=i.clientY-De.ly,r=Math.max(4,t-De.tm)/1e3;if(De.dep=Math.max(De.dep,Math.hypot(i.clientX-De.x,i.clientY-De.y)),De.t==="attend"&&De.dep>9){let o=null;if(ut==="jeu"&&!Q.fini&&(o=Q.choisitMeca(De.x,De.y,50),!o)){let l=Q.choisit(De.x,De.y,34);l!==null&&(o=Q.mecaDe(l))}if(o&&Q.tient(o)){let l=Q.N.corps.findIndex(c=>c.g===o&&(c.r||c.d)),a=Q.N.corps[l];if(De.t="mec",De.k=l,a.r){let c=Q.N.noeuds[a.n[0]],u=Ie.monde(l,a.r[0],c.y,a.r[1]);De.c=Ie.ecran(u),De.a=Math.atan2((De.y-De.c[1])*1.6,De.x-De.c[0])}else{let c=Ie.monde(l,0,0,0),u=c.clone();u.x+=a.d[0],u.y+=a.d[1],u.z+=a.d[2];let h=Ie.ecran(c),d=Ie.ecran(u);De.v=[d[0]-h[0],d[1]-h[1]]}}else(ut==="jeu"||ut==="studio"||ut==="fin"||ut==="carte"||ut==="accueil")&&(De.t="cam",ut==="jeu"&&!Q.fini&&Q.saisit());De.lx=i.clientX,De.ly=i.clientY,De.tm=t;return}if(De.t==="cam"){let o=-n/Math.min(innerWidth,620)*2.7;ut==="jeu"&&!Q.fini?Q.glisse(o,r):ut==="accueil"?Ie.lg&&(Ie.lg.az=Math.max(-.7,Math.min(.7,(Ie.lg.az||0)+o*.5))):Q.libreCam?(Q.az+=o,Q.camAnim=null):Q.az0+=o}else if(De.t==="mec"){let o=Q.N.corps[De.k];if(o.r){let l=Math.atan2((i.clientY-De.c[1])*1.6,i.clientX-De.c[0]),a=l-De.a;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;De.a=l,Q.tire(a/(Math.PI/2)*o.sens)}else{let l=De.v[0]**2+De.v[1]**2||1;Q.tire((n*De.v[0]+s*De.v[1])/l)}}De.lx=i.clientX,De.ly=i.clientY,De.tm=t});var i0=i=>{if(!ji.has(i.pointerId)||(ji.delete(i.pointerId),!De))return;let e=De;if(e.t==="pince"){ji.size||(De=null);return}if(De=null,e.t==="cam"){ut==="jeu"&&Q.lache();return}if(e.t==="mec"){Q.pose(),Zi();return}if(e.t==="attend"&&i.type==="pointerup"&&ut==="jeu"&&!Q.fini){let t=i.clientX,n=i.clientY,s=Q.choisit(t,n),r=Q.choisitMeca(t,n);if(r&&(s===null||Q.choisitMeca(t,n,26))){Q.suivant(r),Zi();return}if(s!==null){let o=Q.mecaDe(s);if(!(!o||no(Q.N,Q.e,s,Q.memo))){Q.suivant(o),Zi();return}Ie.onde(Q.centreN(s),Ie.T.clair?[1,1,1]:[1,1,1],.42),Q.touche(s),Zi()}}};gs.addEventListener("pointerup",i0);gs.addEventListener("pointercancel",i0);gs.addEventListener("wheel",i=>{i.preventDefault(),Ie.zoom=Math.max(.8,Math.min(3,Ie.zoom*Math.exp(-i.deltaY*.001)))},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{if(ut!=="jeu"||Q.fini)return;let e=i.key;if(e==="ArrowLeft"||e==="ArrowRight")Q.occupe()||Q.tourneVers((Q.e.v+(e==="ArrowRight"?1:7))%8,e==="ArrowRight"?1:-1);else if(e==="z"||e==="Backspace")Me("#bannule").click();else if(e==="r")Me("#bzero").click();else if(e==="h"||e==="i")Me("#bind").click();else if(/^[1-4]$/.test(e)){let t=Q.N.ids.filter(n=>Q.N.groupes[n].libre)[+e-1];t&&(Q.suivant(t),Zi())}else e==="Escape"&&Me("#bquitte").click()});var Wd=0,au=0,qd=0;function s0(i){if(requestAnimationFrame(s0),document.hidden||ln.occupe)return;let e=(i-Wd)/1e3;if(qe.reg.q===0&&e<.03)return;Wd=i;let t=e;e=Math.min(.05,Math.max(.001,e)),pv(e),Q.temps((Q.libreCam&&!Ft,e)),Q.expo&&(Ie.zoom+=(1-Ie.zoom)*.2);for(let n of Ie.seuils)n.min&&(n.v=Math.max(n.v,n.min));for(let n of Ie.corps)n.voileC&&(n.m.uniforms.voile.value=Math.max(n.m.uniforms.voile.value,n.voileC));if(Yi<1){Yi=Math.min(1,Yi+e*1.3);let n=Yi*Yi*(3-2*Yi),s=Kd;mu(),Ie.marge=Ie.marge.map((r,o)=>s[o]+(r-s[o])*n)}gv(e),Ie.rend(e),t<.2&&(au=au*.97+t*.03,++qd>120&&au>.03&&(Ie.adapt||1)>.55&&qe.reg.q>0&&(Ie.adapt=(Ie.adapt||1)*.85,Ie.dim(),qd=0))}var Sv=()=>{if(!ln.occupe){if(ut==="studio"){ln.cadrage(Le.f);return}Ie.dim(innerWidth,innerHeight),Yi=1,mu()}};addEventListener("resize",Sv);document.addEventListener("visibilitychange",()=>{Dd(document.hidden),document.hidden&&ut==="jeu"&&_l()});var du=null;if("serviceWorker"in navigator&&isSecureContext){let i=!!navigator.serviceWorker.controller;navigator.serviceWorker.register("sw.js").then(e=>du=e).catch(()=>{}),navigator.serviceWorker.addEventListener("controllerchange",()=>{i&&(Jd=!0,ut==="accueil"&&performance.now()<8e3&&location.reload())})}nu(qe.reg);Me("#fondu").classList.add("on");(document.fonts?Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1500))]):Promise.resolve()).then(()=>{jr(),requestAnimationFrame(s0),setTimeout(()=>Me("#fondu").classList.remove("on"),500)});window.PERSPECTIVE={P:Q,vue:Ie,sv:qe,st:ln,joue:i=>{Js(i)},carte:Xr,lanceJour:Ml,etat:()=>({ecran:ut,cur:We,fini:Q.fini,gestes:Q.gestes})};})();
