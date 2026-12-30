const Ui=[0,1,0,-1],Ni=[-1,0,1,0],ui=i=>i+2&3,C={VOID:0,FLOOR:1,WALL:2,SECRET:3,PIT:4,ICE:5,FRAGILE:6,ONEWAY:7,CONV:8,EXIT:9,PLATE:10,LEVER:11,TIMER:12,DOOR:13,BRIDGE:14,RISER:15,INVERTER:16,KEY:17,LOCK:18,TELE:19,ECHO:20,LASER:21,RECV:22,PIVOT:23,RUNE:24},On={CRATE:1,MAGNET:2,MIRROR_A:3,MIRROR_B:4},it={P:0,KEYS:1,INV:2,E:3,MODE:4,IDX:5,WON:6,RUNE:7,PAD:8,REC:9},Lo=12,Gt=it.REC+Lo,fi=255,je={REC:1,PLAY:2,DONE:3},Ms="rbyg",Bi="^>v<",Da={_:C.VOID,".":C.FLOOR,"#":C.WALL,"%":C.SECRET,"~":C.PIT,"*":C.ICE,f:C.FRAGILE,E:C.EXIT,I:C.INVERTER,K:C.KEY,X:C.LOCK,g:C.RUNE},La={P:C.PLATE,L:C.LEVER,T:C.TIMER,D:C.DOOR,B:C.BRIDGE,W:C.RISER,R:C.RECV},Ia={b:On.CRATE,m:On.MAGNET,"/":On.MIRROR_A,"\\":On.MIRROR_B};function li(i){const t={t:C.FLOOR,a:0,b:0,o:0,p:!1},e=i.indexOf("+"),n=e<0?i:i.slice(0,e),s=e<0?"":i.slice(e+1);if(n==="@")t.p=!0;else if(n in Da)t.t=Da[n];else if(n.length===1&&Bi.includes(n))t.t=C.ONEWAY,t.a=Bi.indexOf(n);else if(n[0]==="c")t.t=C.CONV,t.a=Bi.indexOf(n[1]),t.b=n[2]?Ms.indexOf(n[2])+1:0;else if(n[0]==="l")t.t=C.LASER,t.a=Bi.indexOf(n[1]);else if(n[0]==="t")t.t=C.TELE,t.a=+n.slice(1)||1;else if(n[0]==="e")t.t=C.ECHO,t.a=Math.min(Lo,+n.slice(1)||6);else if(n[0]==="M")t.t=C.PIVOT,t.a=n[1]==="\\"?1:0;else if(n[0]in La)t.t=La[n[0]],t.a=Ms.indexOf(n[1]),t.t===C.TIMER?t.b=+n.slice(2)||5:t.t===C.LEVER?t.b=n[2]==="1"?1:0:t.b=n[2]==="!"?1:0;else throw new Error("Case inconnue : "+i);if(t.a<0||t.b<0)throw new Error("Case mal écrite : "+i);if(s==="@")t.p=!0;else if(s){if(!(s in Ia))throw new Error("Objet inconnu : "+i);t.o=Ia[s]}return t}const Ho=(i,t)=>Object.keys(i).find(e=>i[e]===t);function ao(i){let t=Ho(Da,i.t);if(!t)switch(i.t){case C.ONEWAY:t=Bi[i.a];break;case C.CONV:t="c"+Bi[i.a]+(i.b?Ms[i.b-1]:"");break;case C.LASER:t="l"+Bi[i.a];break;case C.TELE:t="t"+i.a;break;case C.ECHO:t="e"+i.a;break;case C.PIVOT:t="M"+"/\\"[i.a];break;case C.TIMER:t="T"+Ms[i.a]+i.b;break;case C.LEVER:t="L"+Ms[i.a]+(i.b?"1":"");break;default:t=Ho(La,i.t)+Ms[i.a]+(i.b?"!":"")}return i.p?t==="."?"@":t+"+@":i.o?t+"+"+Ho(Ia,i.o):t}const Xi=i=>i.trim().split(/\s+/);function yn(i,t=!1){const e=i.rows.map(Xi),n=e.length,s=Math.max(...e.map(c=>c.length)),r=s*n;if(r>250||s>16||n>16)throw new Error("big");const o={w:s,h:n,n:r,t:new Uint8Array(r),a:new Uint8Array(r),b:new Uint8Array(r),init:new Uint8Array(Gt+2*r),exit:-1,pair:new Int16Array(r).fill(-1),inputs:[],doors:[],convs:[],lasers:[],timers:[],dynCells:[]};let a=-1;const l={};for(let c=0;c<n;c++)for(let u=0;u<s;u++){const h=c*s+u,f=li(e[c][u]??"_");if(o.t[h]=f.t,o.a[h]=f.a,o.b[h]=f.b,o.init[Gt+h]=f.o,f.p){if(a>=0)throw new Error("start2");a=h}if(f.t===C.EXIT){if(o.exit>=0)throw new Error("exit2");o.exit=h}(f.t===C.PLATE||f.t===C.LEVER||f.t===C.TIMER||f.t===C.RECV)&&o.inputs.push(h),(f.t===C.DOOR||f.t===C.BRIDGE||f.t===C.RISER)&&o.doors.push(h),f.t===C.CONV&&o.convs.push(h),f.t===C.LASER&&o.lasers.push(h),f.t===C.TIMER&&o.timers.push(h),f.t===C.TELE&&(l[f.a]??=[]).push(h),f.t===C.LEVER&&f.b&&(o.init[Gt+r+h]=1),f.t===C.PIVOT&&(o.init[Gt+r+h]=f.a),[C.PIT,C.FRAGILE,C.LEVER,C.TIMER,C.KEY,C.LOCK,C.PIVOT].includes(f.t)&&o.dynCells.push(h)}if(!t&&a<0)throw new Error("noStart");if(!t&&o.exit<0)throw new Error("noExit");for(const c in l){const u=l[c];if(u.length!==2){if(t)continue;throw new Error("pair")}o.pair[u[0]]=u[1],o.pair[u[1]]=u[0]}return o.init[it.P]=a<0?fi:a,o.init[it.E]=fi,o}const Gi=(i,t,e)=>{const n=t%i.w+Ui[e],s=(t/i.w|0)+Ni[e];return n<0||s<0||n>=i.w||s>=i.h?-1:s*i.w+n},Ns=(i,t,e)=>t[it.P]===e||t[it.E]===e||t[Gt+e]!==0,bf=i=>i===C.DOOR||i===C.BRIDGE||i===C.RISER,Ul=(i,t,e,n)=>(n[i.a[e]]^i.b[e])===1||Ns(i,t,e),Nl=(i,t,e)=>i.b[t]&&e[i.b[t]-1]?ui(i.a[t]):i.a[t];function au(i,t,e,n,s){for(const r of i.lasers){let o=i.a[r],a=r;const l=s?[{c:r,din:o,dout:o}]:[];for(let c=0;c<200;c++){const u=Gi(i,a,o);if(u<0){l.push({c:-1,din:o,dout:o});break}a=u;const h=i.t[u],f=t[Gt+u],d=o;let m=-1;if(f===On.MIRROR_A?m=0:f===On.MIRROR_B?m=1:h===C.PIVOT&&(m=t[Gt+i.n+u]),m===0?o=[1,0,3,2][o]:m===1&&(o=[3,2,1,0][o]),s&&l.push({c:u,din:d,dout:o}),!(m>=0)){if(h===C.RECV){n(u);break}if(f||t[it.P]===u||t[it.E]===u||h===C.WALL||h===C.SECRET||h===C.LEVER||h===C.TIMER||h===C.INVERTER||h===C.LASER||h===C.LOCK&&!t[Gt+i.n+u]||(h===C.DOOR||h===C.RISER)&&!Ul(i,t,u,e))break}}s?.push(l)}}function lr(i,t,e=new Uint8Array(4)){const n=new Set,s=i.lasers.length?4:1;for(let r=0;r<s;r++){r&&(n.clear(),au(i,t,e,l=>n.add(l)));let o=0,a=0;for(const l of i.inputs){const c=i.t[l],u=1<<i.a[l];o|=u,(c===C.PLATE?Ns(i,t,l):c===C.RECV?n.has(l):t[Gt+i.n+l]>0)||(a|=u)}for(let l=0;l<4;l++)e[l]=(o>>l&1&&!(a>>l&1)?1:0)^t[it.INV]}return e}function cr(i,t,e,n,s,r){const o=i.t[e],a=t[Gt+i.n+e];switch(o){case C.FLOOR:case C.ICE:case C.PLATE:case C.TELE:return!0;case C.SECRET:case C.EXIT:case C.ECHO:case C.RUNE:return!r;case C.KEY:return!r||a===1;case C.LOCK:return a===1;case C.PIT:return r||a===1;case C.FRAGILE:return r||a!==1;case C.ONEWAY:return i.a[e]!==ui(n);case C.CONV:return Nl(i,e,s)!==ui(n);case C.DOOR:case C.BRIDGE:case C.RISER:return Ul(i,t,e,s);default:return!1}}function go(i,t,e,n){i.t[e]===C.FRAGILE&&t[Gt+i.n+e]===0&&!Ns(i,t,e)&&(t[Gt+i.n+e]=1,n?.push({k:"break",c:e}))}const vo=(i,t,e,n,s)=>e>=0&&!Ns(i,t,e)&&cr(i,t,e,n,s,!0);function Ua(i,t,e,n,s,r,o){let a=e,l=r;const c=t[Gt+a];for(;;){const u=Gi(i,a,n);if(!vo(i,t,u,n,s)||i.t[a]===C.ONEWAY&&i.a[a]===ui(n))break;t[Gt+a]=0,t[Gt+u]=c;const h=i.t[u]===C.PIT&&!t[Gt+i.n+u]||i.t[u]===C.FRAGILE&&t[Gt+i.n+u]===1;if(o?.push({k:"obj",from:a,to:u,how:l,fall:h}),go(i,t,a,o),h){t[Gt+u]=0,t[Gt+i.n+u]=i.t[u]===C.PIT?1:2;return}if(a=u,l="slide",i.t[a]===C.TELE){const f=i.pair[a];f>=0&&!Ns(i,t,f)&&(t[Gt+a]=0,t[Gt+f]=c,o?.push({k:"tele",who:2,from:a,to:f}));return}if(i.t[a]!==C.ICE)return}}function lu(i,t,e,n,s,r){const o=e===0?0:1;for(;;){const a=t[e],l=i.t[a],c=Gt+i.n+a;if(o===0){if(l===C.EXIT){t[it.WON]=1,r?.push({k:"win",c:a});return}if(l===C.KEY&&!t[c]&&(t[c]=1,t[it.KEYS]++,r?.push({k:"key",c:a})),l===C.RUNE&&!t[it.RUNE]&&(t[it.RUNE]=1,r?.push({k:"rune",c:a})),l===C.ECHO&&t[it.MODE]!==je.REC){const h=t[it.E];t[it.E]=fi,t[it.MODE]=je.REC,t[it.IDX]=0,t[it.PAD]=a,t.fill(0,it.REC,it.REC+Lo),h!==fi&&(r?.push({k:"ghostEnd",c:h}),go(i,t,h,r)),r?.push({k:"rec",c:a})}}if(l===C.TELE){const h=i.pair[a];h>=0&&!t[Gt+h]&&(t[e]=h,r?.push({k:"tele",who:o,from:a,to:h}));return}if(l!==C.ICE)return;const u=Gi(i,a,n);if(u<0||t[Gt+u]||!cr(i,t,u,n,s,!1))return;t[e]=u,r?.push({k:"move",who:o,from:a,to:u,d:n,how:"slide"}),go(i,t,a,r)}}function xc(i,t,e,n,s){const r=e===0?0:1,o=t[e],a=lr(i,t),l=Gi(i,o,n);if(l<0||i.t[o]===C.ONEWAY&&i.a[o]===ui(n))return!1;const c=i.t[l],u=Gt+i.n+l;if(c===C.LEVER||c===C.TIMER||c===C.INVERTER||c===C.PIVOT)return c===C.LEVER||c===C.PIVOT?t[u]^=1:c===C.TIMER?t[u]=i.b[l]+1:t[it.INV]^=1,s?.push({k:"use",who:r,c:l,d:n}),!0;if(c===C.LOCK&&!t[u]){if(r||!t[it.KEYS])return!1;t[it.KEYS]--,t[u]=1,s?.push({k:"unlock",c:l})}if(t[Gt+l]){if(i.t[l]===C.ONEWAY&&i.a[l]===ui(n)||!vo(i,t,Gi(i,l,n),n,a))return!1;if(Ua(i,t,l,n,a,"push",s),!cr(i,t,l,n,a,!1)&&!bf(c))return!0}else if(!cr(i,t,l,n,a,!1))return!1;t[e]=l,s?.push({k:"move",who:r,from:o,to:l,d:n,how:"walk"});const h=Gi(i,o,ui(n));return h>=0&&t[Gt+h]===On.MAGNET&&!(i.t[h]===C.ONEWAY&&i.a[h]===ui(n))&&vo(i,t,o,n,a)&&Ua(i,t,h,n,a,"pull",s),go(i,t,o,s),lu(i,t,e,n,a,s),!0}function wf(i,t,e){if(i.convs.length)for(let n=0;n<40&&!t[it.WON];n++){const s=lr(i,t);let r=!1;for(const o of i.convs){if(!Ns(i,t,o))continue;const a=Nl(i,o,s),l=Gi(i,o,a);if(!(l<0)){if(t[Gt+o]){vo(i,t,l,a,s)&&(Ua(i,t,o,a,s,"belt",e),r=!0);continue}for(const c of[0,3])t[c]===o&&!t[Gt+l]&&cr(i,t,l,a,s,!1)&&(t[c]=l,e?.push({k:"move",who:c?1:0,from:o,to:l,d:a,how:"belt"}),lu(i,t,c,a,s,e),r=!0)}}if(!r)break}}function zi(i,t,e,n){if(t[it.WON])return null;const s=t.slice(),r=s[it.MODE],o=s[it.IDX];if(!xc(i,s,it.P,e,n))return n?.push({k:"bump",d:e}),null;if(s[it.WON])return s;if(r===je.REC)s[it.REC+o]=e,s[it.IDX]=o+1,s[it.IDX]>=i.a[s[it.PAD]]&&(s[it.MODE]=je.PLAY,s[it.IDX]=0,s[it.E]=s[it.PAD],n?.push({k:"ghost",c:s[it.PAD]}));else if(r===je.PLAY&&s[it.MODE]===je.PLAY){const a=s[it.REC+o];xc(i,s,it.E,a,n),s[it.REC+o]=0,s[it.IDX]=o+1,s[it.IDX]>=i.a[s[it.PAD]]&&(s[it.MODE]=je.DONE)}wf(i,s,n);for(const a of i.timers)s[Gt+i.n+a]&&s[Gt+i.n+a]--;return s}function _o(i,t){let e=String.fromCharCode(t[it.P],t[it.KEYS]|t[it.INV]<<4|t[it.MODE]<<5,t[it.E]);if(t[it.MODE]===je.REC||t[it.MODE]===je.PLAY){e+=String.fromCharCode(t[it.IDX],t[it.PAD]);let r=0,o=0;for(let a=0;a<Lo;a++)r=r<<2|t[it.REC+a],++o===6&&(e+=String.fromCharCode(r),r=o=0)}let n=0,s=0;for(const r of i.dynCells)n=n<<4|t[Gt+i.n+r],++s===3&&(e+=String.fromCharCode(n),n=s=0);e+=String.fromCharCode(n);for(let r=0;r<i.n;r++)t[Gt+r]&&(e+=String.fromCharCode(r<<3|t[Gt+r]));return e}const Ol="180",Tf=0,yc=1,Af=2,cu=1,hu=2,Jn=3,xi=0,Je=1,Un=2,gi=0,Es=1,yi=2,Mc=3,Sc=4,Rf=5,Oi=100,Cf=101,Pf=102,Df=103,Lf=104,If=200,Uf=201,Nf=202,Of=203,Na=204,Oa=205,Ff=206,kf=207,Bf=208,zf=209,Vf=210,Hf=211,Gf=212,Wf=213,Xf=214,Fa=0,ka=1,Ba=2,Rs=3,za=4,Va=5,Ha=6,Ga=7,uu=0,qf=1,Yf=2,vi=0,$f=1,Kf=2,jf=3,fu=4,Jf=5,Zf=6,Qf=7,du=300,Cs=301,Ps=302,Wa=303,Xa=304,Io=306,xo=1e3,Vi=1001,qa=1002,on=1003,td=1004,wr=1005,Fn=1006,Go=1007,Hi=1008,Vn=1009,pu=1010,mu=1011,hr=1012,Fl=1013,qi=1014,kn=1015,yr=1016,kl=1017,Bl=1018,ur=1020,gu=35902,vu=35899,_u=1021,xu=1022,An=1023,fr=1026,dr=1027,zl=1028,Vl=1029,yu=1030,Hl=1031,Gl=1033,lo=33776,co=33777,ho=33778,uo=33779,Ya=35840,$a=35841,Ka=35842,ja=35843,Ja=36196,Za=37492,Qa=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,vl=36283,_l=36284,xl=36285,yl=36286,ed=3200,nd=3201,Mu=0,id=1,hi="",$e="srgb",Ds="srgb-linear",yo="linear",fe="srgb",Qi=7680,Ec=519,sd=512,rd=513,od=514,Su=515,ad=516,ld=517,cd=518,hd=519,Ml=35044,bc="300 es",Bn=2e3,Mo=2001;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wo=Math.PI/180,Sl=180/Math.PI;function Zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function Xo(i,t,e){return(1-e)*i+e*t}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==m){let g=1-a;const p=l*f+c*d+u*m+h*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,p*_);g=Math.sin(g*w)/A,a=Math.sin(a*w)/A}const y=a*_;if(l=l*g+f*y,c=c*g+d*y,u=u*g+m*y,h=h*g+v*y,g===1-a){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-a*d,t[e+2]=c*m+u*d+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new D,wc=new Fs;class Yt{constructor(t,e,n,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],x=s[4],y=s[7],A=s[2],w=s[5],R=s[8];return r[0]=o*v+a*_+l*A,r[3]=o*g+a*x+l*w,r[6]=o*p+a*y+l*R,r[1]=c*v+u*_+h*A,r[4]=c*g+u*x+h*w,r[7]=c*p+u*y+h*R,r[2]=f*v+d*_+m*A,r[5]=f*g+d*x+m*w,r[8]=f*p+d*y+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new Yt;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){const i=So("canvas");return i.style.display="block",i}const Tc={};function pr(i){i in Tc||(Tc[i]=!0,console.warn(i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ac=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){const i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:yo,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const re=pd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ts;class md{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=So("canvas")),ts.width=t.width,ts.height=t.height;const s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=So("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class Wl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($o(s[o].image)):r.push($o(s[o]))}else r=$o(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function $o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?md.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;const Ko=new D;class Ge extends Os{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Vi,s=Vi,r=Fn,o=Hi,a=An,l=Vn,c=Ge.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Zn(),this.name="",this.source=new Wl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=du;Ge.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(d+1)/2,A=(p+1)/2,w=(u+f)/4,R=(h+v)/4,I=(m+g)/4;return x>y&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=R/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=I/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends Os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ge(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends _d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bu extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Ar.subVectors(this.max,Hs),es.subVectors(t.a,Hs),ns.subVectors(t.b,Hs),is.subVectors(t.c,Hs),ni.subVectors(ns,es),ii.subVectors(is,ns),Ti.subVectors(es,is);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ti.z,Ti.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ti.z,0,-Ti.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ti.y,Ti.x,0];return!jo(e,es,ns,is,Ar)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,es,ns,is,Ar))?!1:(Rr.crossVectors(ni,ii),e=[Rr.x,Rr.y,Rr.z],jo(e,es,ns,is,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new D,new D,new D,new D,new D,new D,new D,new D],Mn=new D,Tr=new ji,es=new D,ns=new D,is=new D,ni=new D,ii=new D,Ti=new D,Hs=new D,Ar=new D,Rr=new D,Ai=new D;function jo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);const a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const yd=new ji,Gs=new D,Jo=new D;class Ji{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Jo)),this.expandByPoint(Gs.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qn=new D,Zo=new D,Cr=new D,si=new D,Qo=new D,Pr=new D,ta=new D;class Uo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Zo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=si.dot(this.direction),l=-si.dot(Cr),c=si.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zo).addScaledVector(Cr,f),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){Qo.subVectors(e,t),Pr.subVectors(n,t),ta.crossVectors(Qo,Pr);let o=this.direction.dot(ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);const l=a*this.direction.dot(Pr.crossVectors(si,Pr));if(l<0)return null;const c=a*this.direction.dot(Qo.cross(si));if(c<0||l+c>o)return null;const u=-a*si.dot(ta);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,m,v,g){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,m,v,g)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,n){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),Dr.crossVectors(nn,ri),s[0]=ri.x,s[4]=Dr.x,s[8]=nn.x,s[1]=ri.y,s[5]=Dr.y,s[9]=nn.y,s[2]=ri.z,s[6]=Dr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],x=n[7],y=n[11],A=n[15],w=s[0],R=s[4],I=s[8],E=s[12],b=s[1],L=s[5],F=s[9],W=s[13],q=s[2],G=s[6],B=s[10],nt=s[14],V=s[3],et=s[7],ft=s[11],Mt=s[15];return r[0]=o*w+a*b+l*q+c*V,r[4]=o*R+a*L+l*G+c*et,r[8]=o*I+a*F+l*B+c*ft,r[12]=o*E+a*W+l*nt+c*Mt,r[1]=u*w+h*b+f*q+d*V,r[5]=u*R+h*L+f*G+d*et,r[9]=u*I+h*F+f*B+d*ft,r[13]=u*E+h*W+f*nt+d*Mt,r[2]=m*w+v*b+g*q+p*V,r[6]=m*R+v*L+g*G+p*et,r[10]=m*I+v*F+g*B+p*ft,r[14]=m*E+v*W+g*nt+p*Mt,r[3]=_*w+x*b+y*q+A*V,r[7]=_*R+x*L+y*G+A*et,r[11]=_*I+x*F+y*B+A*ft,r[15]=_*E+x*W+y*nt+A*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+g*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=h*g*c-v*f*c+v*l*d-a*g*d-h*l*p+a*f*p,x=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,y=u*v*c-m*h*c+m*a*d-o*v*d-u*a*p+o*h*p,A=m*h*l-u*v*l-m*a*f+o*v*f+u*a*g-o*h*g,w=e*_+n*x+s*y+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return t[0]=_*R,t[1]=(v*f*r-h*g*r-v*s*d+n*g*d+h*s*p-n*f*p)*R,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*R,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*R,t[4]=x*R,t[5]=(u*g*r-m*f*r+m*s*d-e*g*d-u*s*p+e*f*p)*R,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*R,t[8]=y*R,t[9]=(m*h*r-u*v*r-m*n*d+e*v*d+u*n*p-e*h*p)*R,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*R,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*R,t[12]=A*R,t[13]=(u*v*s-m*h*s+m*n*f-e*v*f-u*n*g+e*h*g)*R,t[14]=(m*a*s-o*v*s-m*n*l+e*v*l+o*n*g-e*a*g)*R,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,v=o*u,g=o*h,p=a*h,_=l*c,x=l*u,y=l*h,A=n.x,w=n.y,R=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+y)*A,s[2]=(m-x)*A,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+p))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(m+x)*R,s[9]=(g-_)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);const c=1/r,u=1/o,h=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Bn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Mo)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Bn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Mo)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new D,Sn=new ae,Md=new D(0,0,0),Sd=new D(1,1,1),ri=new D,Dr=new D,nn=new D,Cc=new ae,Pc=new Fs;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ed=0;const Dc=new D,rs=new Fs,Yn=new ae,Lr=new D,Ws=new D,bd=new D,wd=new Fs,Lc=new D(1,0,0),Ic=new D(0,1,0),Uc=new D(0,0,1),Nc={type:"added"},Td={type:"removed"},os={type:"childadded",child:null},ea={type:"childremoved",child:null};class De extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new D,e=new Rn,n=new Fs,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Yt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Dc.copy(t).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ws,Lr,this.up):Yn.lookAt(Lr,Ws,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Yn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new D(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new D,$n=new D,na=new D,Kn=new D,as=new D,ls=new D,Oc=new D,ia=new D,sa=new D,ra=new D,oa=new Re,aa=new Re,la=new Re;class xn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),$n.subVectors(n,e),na.subVectors(t,e);const o=En.dot(En),a=En.dot($n),l=En.dot(na),c=$n.dot($n),u=$n.dot(na),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oa.setScalar(0),aa.setScalar(0),la.setScalar(0),oa.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oa,r.x),o.addScaledVector(aa,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),$n.subVectors(t,e),En.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;as.subVectors(s,n),ls.subVectors(r,n),ia.subVectors(t,n);const l=as.dot(ia),c=ls.dot(ia);if(l<=0&&c<=0)return e.copy(n);sa.subVectors(t,s);const u=as.dot(sa),h=ls.dot(sa);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(as,o);ra.subVectors(t,r);const d=as.dot(ra),m=ls.dot(ra);if(m>=0&&d<=m)return e.copy(r);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ls,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Oc.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Oc,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=ud(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return re.workingToColorSpace(He.copy(this),t),Math.round(Jt(He.r*255,0,255))*65536+Math.round(Jt(He.g*255,0,255))*256+Math.round(Jt(He.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(He.copy(this),e);const n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=$e){re.workingToColorSpace(He.copy(this),t);const e=He.r,n=He.g,s=He.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Ir);const n=Xo(oi.h,Ir.h,e),s=Xo(oi.s,Ir.s,e),r=Xo(oi.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new vt;vt.NAMES=wu;let Ad=0;class Mi extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Es,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Oa,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zn extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new D,Ur=new ut;let Rd=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ml,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ml&&(t.usage=this.usage),t}}class Tu extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Au extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cd=0;const cn=new ae,ha=new De,cs=new D,sn=new ji,Xs=new ji,ke=new D;class Se extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?Au:Tu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(sn.min,Xs.min),sn.expandByPoint(ke),ke.addVectors(sn.max,Xs.max),sn.expandByPoint(ke)):(sn.expandByPoint(Xs.min),sn.expandByPoint(Xs.max))}sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ke.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(t,c),ke.add(cs)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;const c=new D,u=new D,h=new D,f=new ut,d=new ut,m=new ut,v=new D,g=new D;function p(I,E,b){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(L),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(L),a[I].add(v),a[E].add(v),a[b].add(v),l[I].add(g),l[E].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,E=_.length;I<E;++I){const b=_[I],L=b.start,F=b.count;for(let W=L,q=L+F;W<q;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const x=new D,y=new D,A=new D,w=new D;function R(I){A.fromBufferAttribute(s,I),w.copy(A);const E=a[I];x.copy(E),x.sub(A.multiplyScalar(A.dot(E))).normalize(),y.crossVectors(w,E);const L=y.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,E=_.length;I<E;++I){const b=_[I],L=b.start,F=b.count;for(let W=L,q=L+F;W<q;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Le(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new ae,Ri=new Uo,Nr=new Ji,kc=new D,Or=new D,Fr=new D,kr=new D,ua=new D,Br=new D,Bc=new D,zr=new D;class Ie extends De{constructor(t=new Se,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(ua.fromBufferAttribute(h,t),o?Br.addScaledVector(ua,u):Br.addScaledVector(ua.sub(e),u))}e.add(Br)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Nr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Nr,kc)===null||Ri.origin.distanceToSquared(kc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,A=x;y<A;y+=3){const w=a.getX(y),R=a.getX(y+1),I=a.getX(y+2);s=Vr(this,p,t,n,c,u,h,w,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=Vr(this,o,t,n,c,u,h,_,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,A=x;y<A;y+=3){const w=y,R=y+1,I=y+2;s=Vr(this,p,t,n,c,u,h,w,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,x=g+1,y=g+2;s=Vr(this,o,t,n,c,u,h,_,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Pd(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:i}}function Vr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Or),i.getVertexPosition(l,Fr),i.getVertexPosition(c,kr);const u=Pd(i,t,e,n,Or,Fr,kr,Bc);if(u){const h=new D;xn.getBarycoord(Bc,Or,Fr,kr,h),s&&(u.uv=xn.getInterpolatedAttribute(s,a,l,c,h,new ut)),r&&(u.uv1=xn.getInterpolatedAttribute(r,a,l,c,h,new ut)),o&&(u.normal=xn.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};xn.getNormal(Or,Fr,kr,f.normal),u.face=f,u.barycoord=h}return u}class Si extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(h,2));function m(v,g,p,_,x,y,A,w,R,I,E){const b=y/R,L=A/I,F=y/2,W=A/2,q=w/2,G=R+1,B=I+1;let nt=0,V=0;const et=new D;for(let ft=0;ft<B;ft++){const Mt=ft*L-W;for(let Ht=0;Ht<G;Ht++){const ce=Ht*b-F;et[v]=ce*_,et[g]=Mt*x,et[p]=q,c.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[p]=w>0?1:-1,u.push(et.x,et.y,et.z),h.push(Ht/R),h.push(1-ft/I),nt+=1}}for(let ft=0;ft<I;ft++)for(let Mt=0;Mt<R;Mt++){const Ht=f+Mt+G*ft,ce=f+Mt+G*(ft+1),pe=f+(Mt+1)+G*(ft+1),ne=f+(Mt+1)+G*ft;l.push(Ht,ce,ne),l.push(ce,pe,ne),V+=6}a.addGroup(d,V,E),d+=V,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function Dd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Ld={clone:Ls,merge:qe};var Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cu extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new D,zc=new ut,Vc=new ut;class _n extends Cu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Vc),e.subVectors(Vc,zc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class Nd extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(hs,us,t,e);s.layers=this.layers,this.add(s);const r=new _n(hs,us,t,e);r.layers=this.layers,this.add(r);const o=new _n(hs,us,t,e);o.layers=this.layers,this.add(o);const a=new _n(hs,us,t,e);a.layers=this.layers,this.add(a);const l=new _n(hs,us,t,e);l.layers=this.layers,this.add(l);const c=new _n(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Pu extends Ge{constructor(t=[],e=Cs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Od extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:gi});r.uniforms.tEquirect.value=e;const o=new Ie(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Fn),new Nd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ie extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fd={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ql{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new ql(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hc extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new D;class Eo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Eo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class No extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const qs=new D,ds=new D,ps=new D,ms=new ut,Ys=new ut,Du=new ae,Hr=new D,$s=new D,Gr=new D,Gc=new ut,da=new ut,Wc=new ut;class Yl extends De{constructor(t=new No){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kd(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Eo(n,3,0,!1)),fs.setAttribute("uv",new Eo(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Wr(Hr.set(-.5,-.5,0),ps,o,ds,s,r),Wr($s.set(.5,-.5,0),ps,o,ds,s,r),Wr(Gr.set(.5,.5,0),ps,o,ds,s,r),Gc.set(0,0),da.set(1,0),Wc.set(1,1);let a=t.ray.intersectTriangle(Hr,$s,Gr,!1,qs);if(a===null&&(Wr($s.set(-.5,.5,0),ps,o,ds,s,r),da.set(0,1),a=t.ray.intersectTriangle(Hr,Gr,$s,!1,qs),a===null))return;const l=t.ray.origin.distanceTo(qs);l<t.near||l>t.far||e.push({distance:l,point:qs.clone(),uv:xn.getInterpolation(qs,Hr,$s,Gr,Gc,da,Wc,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Wr(i,t,e,n,s,r){ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*ms.x-s*ms.y,Ys.y=s*ms.x+r*ms.y):Ys.copy(ms),i.copy(t),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(Du)}class Bd extends Ge{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,u=on,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xc extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new ae,qc=new ae,Xr=[],Yc=new ji,zd=new ae,Ks=new Ie,js=new Ji;class Vd extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Yc.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Yc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),js.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),qc.multiplyMatrices(n,gs),Ks.matrixWorld=qc,Ks.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){const l=Xr[o];l.instanceId=r,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bd(new Float32Array(s*this.count),s,this.count,zl,kn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pa=new D,Hd=new D,Gd=new Yt;class ci{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=pa.subVectors(n,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Gd.getNormalMatrix(t),s=this.coplanarPoint(pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Ji,Wd=new ut(.5,.5),qr=new D;class $l{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],x=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,p-m,A-_).normalize(),s[1].setComponents(c+o,d+u,p+m,A+_).normalize(),s[2].setComponents(c+a,d+h,p+v,A+x).normalize(),s[3].setComponents(c-a,d-h,p-v,A-x).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,A-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,A-y).normalize(),e===Bn)s[5].setComponents(c+l,d+f,p+g,A+y).normalize();else if(e===Mo)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);const e=Wd.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lu extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const bo=new D,wo=new D,$c=new ae,Js=new Uo,Yr=new Ji,ma=new D,Kc=new D;class Xd extends De{constructor(t=new Se,e=new Lu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bo.fromBufferAttribute(e,s-1),wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bo.distanceTo(wo);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;$c.copy(s).invert(),Js.copy(t.ray).applyMatrix4($c);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){const p=u.getX(v),_=u.getX(v+1),x=$r(this,t,Js,l,p,_,v);x&&e.push(x)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=$r(this,t,Js,l,v,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){const p=$r(this,t,Js,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=$r(this,t,Js,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $r(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(bo.fromBufferAttribute(a,s),wo.fromBufferAttribute(a,r),e.distanceSqToSegment(bo,wo,ma,Kc)>n)return;ma.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ma);if(!(c<t.near||c>t.far))return{distance:c,point:Kc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const jc=new D,Jc=new D;class qd extends Xd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)jc.fromBufferAttribute(e,s),Jc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jc.distanceTo(Jc);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Iu extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zc=new ae,El=new Uo,Kr=new Ji,jr=new D;class Uu extends De{constructor(t=new Se,e=new Iu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,t.ray.intersectsSphere(Kr)===!1)return;Zc.copy(s).invert(),El.copy(t.ray).applyMatrix4(Zc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=c.getX(m);jr.fromBufferAttribute(h,g),Qc(jr,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)jr.fromBufferAttribute(h,m),Qc(jr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qc(i,t,e,n,s,r,o){const a=El.distanceSqToPoint(i);if(a<e){const l=new D;El.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class To extends Ge{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nu extends Ge{constructor(t,e,n=qi,s,r,o,a=on,l=on,c,u=fr,h=1){if(u!==fr&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ou extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class mr extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,u=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ks extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function _(){const y=new D,A=new D;let w=0;const R=(e-t)/n;for(let I=0;I<=r;I++){const E=[],b=I/r,L=b*(e-t)+t;for(let F=0;F<=s;F++){const W=F/s,q=W*l+a,G=Math.sin(q),B=Math.cos(q);A.x=L*G,A.y=-b*n+g,A.z=L*B,h.push(A.x,A.y,A.z),y.set(G,R,B).normalize(),f.push(y.x,y.y,y.z),d.push(W,1-b),E.push(m++)}v.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){const b=v[E][I],L=v[E+1][I],F=v[E+1][I+1],W=v[E][I+1];(t>0||E!==0)&&(u.push(b,L,W),w+=3),(e>0||E!==r-1)&&(u.push(L,F,W),w+=3)}c.addGroup(p,w,0),p+=w}function x(y){const A=m,w=new ut,R=new D;let I=0;const E=y===!0?t:e,b=y===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;const L=m;for(let F=0;F<=s;F++){const q=F/s*l+a,G=Math.cos(q),B=Math.sin(q);R.x=E*B,R.y=g*b,R.z=E*G,h.push(R.x,R.y,R.z),f.push(0,b,0),w.x=G*.5+.5,w.y=B*.5*b+.5,d.push(w.x,w.y),m++}for(let F=0;F<s;F++){const W=A+F,q=L+F;y===!0?u.push(q,q+1,W):u.push(q+1,q,W),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ws extends ks{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ws(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kl extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new D,y=new D,A=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],y),d(e[w+2],A),l(x,y,A,_)}function l(_,x,y,A){const w=A+1,R=[];for(let I=0;I<=w;I++){R[I]=[];const E=_.clone().lerp(y,I/w),b=x.clone().lerp(y,I/w),L=w-I;for(let F=0;F<=L;F++)F===0&&I===w?R[I][F]=E:R[I][F]=E.clone().lerp(b,F/L)}for(let I=0;I<w;I++)for(let E=0;E<2*(w-I)-1;E++){const b=Math.floor(E/2);E%2===0?(f(R[I][b+1]),f(R[I+1][b]),f(R[I][b])):(f(R[I][b+1]),f(R[I+1][b+1]),f(R[I+1][b]))}}function c(_){const x=new D;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function u(){const _=new D;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const y=g(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;o.push(y,1-A)}m(),h()}function h(){for(let _=0;_<o.length;_+=6){const x=o[_+0],y=o[_+2],A=o[_+4],w=Math.max(x,y,A),R=Math.min(x,y,A);w>.9&&R<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function m(){const _=new D,x=new D,y=new D,A=new D,w=new ut,R=new ut,I=new ut;for(let E=0,b=0;E<r.length;E+=9,b+=6){_.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),w.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),A.copy(_).add(x).add(y).divideScalar(3);const L=g(A);v(w,b+0,_,L),v(R,b+2,x,L),v(I,b+4,y,L)}}function v(_,x,y,A){A<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.vertices,t.indices,t.radius,t.details)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new ae;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jl extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yd extends jl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Jr=new D,ga=new Jl,va=new Jl,_a=new Jl;class $d extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ga.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,v,g),va.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,v,g),_a.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(ga.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),va.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),_a.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(ga.calc(l),va.calc(l),_a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function th(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Kd(i,t){const e=1-i;return e*e*t}function jd(i,t){return 2*(1-i)*i*t}function Jd(i,t){return i*i*t}function rr(i,t,e,n){return Kd(i,t)+jd(i,e)+Jd(i,n)}function Zd(i,t){const e=1-i;return e*e*e*t}function Qd(i,t){const e=1-i;return 3*e*e*i*t}function tp(i,t){return 3*(1-i)*i*i*t}function ep(i,t){return i*i*i*t}function or(i,t,e,n,s){return Zd(i,t)+Qd(i,e)+tp(i,n)+ep(i,s)}class Fu extends Gn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class np extends Gn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ku extends Gn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ip extends Gn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends Gn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sp extends Gn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(th(a,l.x,c.x,u.x,h.x),th(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var eh=Object.freeze({__proto__:null,ArcCurve:Yd,CatmullRomCurve3:$d,CubicBezierCurve:Fu,CubicBezierCurve3:np,EllipseCurve:jl,LineCurve:ku,LineCurve3:ip,QuadraticBezierCurve:Bu,QuadraticBezierCurve3:sp,SplineCurve:zu});class rp extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new eh[s.type]().fromJSON(s))}return this}}class nh extends rp{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ku(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Bu(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Fu(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new zu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new jl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vu extends nh{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new nh().fromJSON(s))}return this}}function op(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Hu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=up(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return gr(r,o,e,a,l,c,0),o}function Hu(i,t,e,n,s){let r;if(s===Sp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ih(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ih(o/n|0,i[o],i[o+1],r);return r&&Is(r,r.next)&&(_r(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Is(e,e.next)||we(e.prev,e,e.next)===0)){if(_r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?lp(i,n,s,r):ap(i)){t.push(l.i,i.i,c.i),_r(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=cp($i(i),t),gr(i,t,e,n,s,r,2)):o===2&&hp(i,t,e,n,s,r):gr($i(i),t,e,n,s,r,1);break}}}function ap(i){const t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&ir(s,a,r,l,o,c,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function lp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),v=Math.max(a,l,c),g=Math.max(u,h,f),p=bl(d,m,t,e,n),_=bl(v,g,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ir(a,u,l,h,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ir(a,u,l,h,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ir(a,u,l,h,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ir(a,u,l,h,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Is(n,s)&&Wu(n,e,e.next,s)&&vr(n,s)&&vr(s,n)&&(t.push(n.i,e.i,s.i),_r(e),_r(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function hp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xp(o,a)){let l=Xu(o,a);o=$i(o,o.next),l=$i(l,l.next),gr(o,t,e,n,s,r,0),gr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function up(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Hu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_p(c))}s.sort(fp);for(let r=0;r<s.length;r++)e=dp(s[r],e);return e}function fp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dp(i,t){const e=pp(i,t);if(!e)return t;const n=Xu(e,i);return $i(n,n.next),$i(e,e.next)}function pp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Is(i,e))return e;do{if(Is(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Gu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);vr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&mp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function mp(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function gp(i,t,e,n){let s=i;do s.z===0&&(s.z=bl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function bl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ir(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Gu(i,t,e,n,s,r,o,a)}function xp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yp(i,t)&&(vr(i,t)&&vr(t,i)&&Mp(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Is(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Is(i,t){return i.x===t.x&&i.y===t.y}function Wu(i,t,e,n){const s=Qr(we(i,t,e)),r=Qr(we(i,t,n)),o=Qr(we(e,n,i)),a=Qr(we(e,n,t));return!!(s!==r&&o!==a||s===0&&Zr(i,e,t)||r===0&&Zr(i,n,t)||o===0&&Zr(e,i,n)||a===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qr(i){return i>0?1:i<0?-1:0}function yp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function Mp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xu(i,t){const e=wl(i.i,i.x,i.y),n=wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ih(i,t,e,n){const s=wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ep{static triangulate(t,e,n=2){return op(t,e,n)}}class ar{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ar.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];sh(t),rh(n,t);let o=t.length;e.forEach(sh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rh(n,e[l]);const a=Ep.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function sh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Zl extends Se{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new D,f=new ut,d=new D,m=new D,v=new D;let g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){const x=n+_*u*s,y=Math.sin(x),A=Math.cos(x);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*y,h.y=t[w].y,h.z=t[w].x*A,o.push(h.x,h.y,h.z),f.x=_/e,f.y=w/(t.length-1),a.push(f.x,f.y);const R=l[3*w+0]*y,I=l[3*w+1],E=l[3*w+0]*A;c.push(R,I,E)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const y=x+_*t.length,A=y,w=y+t.length,R=y+t.length+1,I=y+1;r.push(A,w,I),r.push(R,I,w)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zl(t.points,t.segments,t.phiStart,t.phiLength)}}class Ql extends Kl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ql(t.radius,t.detail)}}class Ki extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const _=p*f-o;for(let x=0;x<c;x++){const y=x*h-r;m.push(y,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const x=_+c*p,y=_+c*(p+1),A=_+1+c*(p+1),w=_+1+c*p;d.push(x,y,w),d.push(y,A,w)}this.setIndex(d),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ao extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,d=new D,m=new ut;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const _=p+g,x=_,y=_+n+1,A=_+n+2,w=_+1;a.push(x,y,w),a.push(y,A,w)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class tc extends Se{constructor(t=new Vu([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function c(u){const h=s.length/3,f=u.extractPoints(e);let d=f.shape;const m=f.holes;ar.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const _=m[g];ar.isClockWise(_)===!0&&(m[g]=_.reverse())}const v=ar.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){const _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){const _=v[g],x=_[0]+h,y=_[1]+h,A=_[2]+h;n.push(x,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return bp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new tc(n,t.curveSegments)}}function bp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Bs extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new D,f=new D,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const w=A/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(w+y,1-x),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const x=u[p][_+1],y=u[p][_],A=u[p+1][_],w=u[p+1][_+1];(p!==0||o>0)&&d.push(x,y,w),(p!==n-1||l<Math.PI)&&d.push(y,A,w)}this.setIndex(d),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ec extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _i extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wp extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tp extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qu extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ap extends qu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xa=new ae,oh=new D,ah=new D;class Rp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(oh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Yu extends Cu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cp extends Rp{constructor(){super(new Yu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pp extends qu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Dp extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const lh=new ae;class Lp{constructor(t,e,n=0,s=1/0){this.ray=new Uo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(t,e=!0,n=[]){return Tl(t,this,n,e),n.sort(ch),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tl(t[s],this,n,e);return n.sort(ch),n}}function ch(i,t){return i.distance-t.distance}function Tl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Tl(r[o],t,e,!0)}}function hh(i,t,e,n){const s=Ip(n);switch(e){case _u:return i*t;case zl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case xu:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Gl:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case ja:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ip(i){switch(i){case Vn:case pu:return{byteLength:1,components:1};case hr:case mu:case yr:return{byteLength:2,components:1};case kl:case Bl:return{byteLength:2,components:4};case qi:case Fl:case kn:return{byteLength:4,components:1};case gu:case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);function $u(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Up(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Np,alphahash_pars_fragment:Op,alphamap_fragment:Fp,alphamap_pars_fragment:kp,alphatest_fragment:Bp,alphatest_pars_fragment:zp,aomap_fragment:Vp,aomap_pars_fragment:Hp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:$p,bumpmap_pars_fragment:Kp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Qp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,cube_uv_reflection_fragment:rm,defaultnormal_vertex:om,displacementmap_pars_vertex:am,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:dm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:vm,fog_vertex:_m,fog_pars_vertex:xm,fog_fragment:ym,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:Em,lights_lambert_fragment:bm,lights_lambert_pars_fragment:wm,lights_pars_begin:Tm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Im,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Om,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:Vm,map_pars_fragment:Hm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:$m,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:Jm,normal_fragment_begin:Zm,normal_fragment_maps:Qm,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:f0,dithering_pars_fragment:d0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:v0,shadowmap_vertex:_0,shadowmask_pars_fragment:x0,skinbase_vertex:y0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:E0,specularmap_fragment:b0,specularmap_pars_fragment:w0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:D0,uv_vertex:L0,worldpos_vertex:I0,background_vert:U0,background_frag:N0,backgroundCube_vert:O0,backgroundCube_frag:F0,cube_vert:k0,cube_frag:B0,depth_vert:z0,depth_frag:V0,distanceRGBA_vert:H0,distanceRGBA_frag:G0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:$0,meshbasic_frag:K0,meshlambert_vert:j0,meshlambert_frag:J0,meshmatcap_vert:Z0,meshmatcap_frag:Q0,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:fg,sprite_frag:dg},dt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},In={basic:{uniforms:qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:qe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:qe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:qe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:qe([dt.points,dt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:qe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:qe([dt.common,dt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:qe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:qe([dt.sprite,dt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:qe([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:qe([dt.lights,dt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};In.physical={uniforms:qe([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const to={r:0,b:0,g:0},Pi=new Rn,pg=new ae;function mg(i,t,e,n,s,r,o){const a=new vt(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const A=m(x);A===null?p(a,l):A&&A.isColor&&(p(A,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,y){const A=m(y);A&&(A.isCubeTexture||A.mapping===Io)?(u===void 0&&(u=new Ie(new Si(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ls(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Pi.copy(y.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Pi)),u.material.toneMapped=re.getTransfer(A.colorSpace)!==fe,(h!==A||f!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ie(new Ki(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ls(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=re.getTransfer(A.colorSpace)!==fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(to,Ru(i)),n.buffers.color.setClear(to.r,to.g,to.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g,dispose:_}}function gg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,L,F,W,q){let G=!1;const B=h(W,F,L);r!==B&&(r=B,c(r.object)),G=d(b,W,F,q),G&&m(b,W,F,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(b,L,F,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,L,F){const W=F.wireframe===!0;let q=n[b.id];q===void 0&&(q={},n[b.id]=q);let G=q[L.id];G===void 0&&(G={},q[L.id]=G);let B=G[W];return B===void 0&&(B=f(l()),G[W]=B),B}function f(b){const L=[],F=[],W=[];for(let q=0;q<e;q++)L[q]=0,F[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,L,F,W){const q=r.attributes,G=L.attributes;let B=0;const nt=F.getAttributes();for(const V in nt)if(nt[V].location>=0){const ft=q[V];let Mt=G[V];if(Mt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),ft===void 0||ft.attribute!==Mt||Mt&&ft.data!==Mt.data)return!0;B++}return r.attributesNum!==B||r.index!==W}function m(b,L,F,W){const q={},G=L.attributes;let B=0;const nt=F.getAttributes();for(const V in nt)if(nt[V].location>=0){let ft=G[V];ft===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor));const Mt={};Mt.attribute=ft,ft&&ft.data&&(Mt.data=ft.data),q[V]=Mt,B++}r.attributes=q,r.attributesNum=B,r.index=W}function v(){const b=r.newAttributes;for(let L=0,F=b.length;L<F;L++)b[L]=0}function g(b){p(b,0)}function p(b,L){const F=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;F[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),q[b]!==L&&(i.vertexAttribDivisor(b,L),q[b]=L)}function _(){const b=r.newAttributes,L=r.enabledAttributes;for(let F=0,W=L.length;F<W;F++)L[F]!==b[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function x(b,L,F,W,q,G,B){B===!0?i.vertexAttribIPointer(b,L,F,q,G):i.vertexAttribPointer(b,L,F,W,q,G)}function y(b,L,F,W){v();const q=W.attributes,G=F.getAttributes(),B=L.defaultAttributeValues;for(const nt in G){const V=G[nt];if(V.location>=0){let et=q[nt];if(et===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){const ft=et.normalized,Mt=et.itemSize,Ht=t.get(et);if(Ht===void 0)continue;const ce=Ht.buffer,pe=Ht.type,ne=Ht.bytesPerElement,X=pe===i.INT||pe===i.UNSIGNED_INT||et.gpuType===Fl;if(et.isInterleavedBufferAttribute){const Q=et.data,xt=Q.stride,Ft=et.offset;if(Q.isInstancedInterleavedBuffer){for(let Rt=0;Rt<V.locationSize;Rt++)p(V.location+Rt,Q.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Rt=0;Rt<V.locationSize;Rt++)g(V.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Rt=0;Rt<V.locationSize;Rt++)x(V.location+Rt,Mt/V.locationSize,pe,ft,xt*ne,(Ft+Mt/V.locationSize*Rt)*ne,X)}else{if(et.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q,et.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Q=0;Q<V.locationSize;Q++)g(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Q=0;Q<V.locationSize;Q++)x(V.location+Q,Mt/V.locationSize,pe,ft,Mt*ne,Mt/V.locationSize*Q*ne,X)}}else if(B!==void 0){const ft=B[nt];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(V.location,ft);break;case 3:i.vertexAttrib3fv(V.location,ft);break;case 4:i.vertexAttrib4fv(V.location,ft);break;default:i.vertexAttrib1fv(V.location,ft)}}}}_()}function A(){I();for(const b in n){const L=n[b];for(const F in L){const W=L[F];for(const q in W)u(W[q].object),delete W[q];delete L[F]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const F in L){const W=L[F];for(const q in W)u(W[q].object),delete W[q];delete L[F]}delete n[b.id]}function R(b){for(const L in n){const F=n[L];if(F[b.id]===void 0)continue;const W=F[b.id];for(const q in W)u(W[q].object),delete W[q];delete F[b.id]}}function I(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function vg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _g(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==An&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:w}}function xg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ci,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const _=r?0:n,x=_*4;let y=p.clippingState||null;l.value=y,y=u(m,f,x,d);for(let A=0;A!==x;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(h[x]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function yg(i){let t=new WeakMap;function e(o,a){return a===Wa?o.mapping=Cs:a===Xa&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wa||a===Xa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Od(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ss=4,uh=[.125,.215,.35,.446,.526,.582],Fi=20,ya=new Yu,fh=new vt;let Ma=null,Sa=0,Ea=0,ba=!1;const Ii=(1+Math.sqrt(5))/2,vs=1/Ii,dh=[new D(-Ii,vs,0),new D(Ii,vs,0),new D(-vs,0,Ii),new D(vs,0,Ii),new D(0,Ii,-vs),new D(0,Ii,vs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Mg=new D;class Ro{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Mg}=r;Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,Sa,Ea),this._renderer.xr.enabled=ba,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:yr,format:An,colorSpace:Ds,depthBuffer:!1},s=ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Eg(r,t,e)}return s}_compileMaterial(t){const e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,n,s,r){const l=new _n(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(fh),h.toneMapping=vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new zn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Ie(new Si,v);let p=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,p=!0):(v.color.copy(fh),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));const A=this._cubeSize;eo(s,y*A,x>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;eo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ya)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);const p=[];let _=0;for(let R=0;R<Fi;++R){const I=R/v,E=Math.exp(-I*I/2);p.push(E),R===0?_+=E:R<g&&(_+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const y=this._sizeLods[s],A=3*y*(s>x-Ss?s-x+Ss:0),w=4*(this._cubeSize-y);eo(e,A,w,3*y,2*y),l.setRenderTarget(e),l.render(h,ya)}}function Sg(i){const t=[],e=[],n=[];let s=i;const r=i-Ss+1+uh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ss?l=uh[o-i+Ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let w=0;w<d;w++){const R=w%3*2/3-1,I=w>2?0:-1,E=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];_.set(E,v*m*w),x.set(f,g*m*w);const b=[w,w,w,w,w,w];y.set(b,p*m*w)}const A=new Se;A.setAttribute("position",new Le(_,v)),A.setAttribute("uv",new Le(x,g)),A.setAttribute("faceIndex",new Le(y,p)),t.push(A),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ph(i,t,e){const n=new Yi(i,t,e);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Eg(i,t,e){const n=new Float32Array(Fi),s=new D(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function mh(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function gh(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function bg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Wa||l===Xa,u=l===Cs||l===Ps;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ro(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Ro(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){const A=_[x+0],w=_[x+1],R=_[x+2];f.push(A,w,w,R,R,A)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const A=x+0,w=x+1,R=x+2;f.push(A,w,w,R,R,A)}}else return;const g=new(Eu(f)?Au:Tu)(f,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ag(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Rg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let E=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const w=new Float32Array(y*A*4*h),R=new bu(w,y,A,h);R.type=kn,R.needsUpdate=!0;const I=x*4;for(let b=0;b<h;b++){const L=g[b],F=p[b],W=_[b],q=y*A*4*b;for(let G=0;G<L.count;G++){const B=G*I;d===!0&&(s.fromBufferAttribute(L,G),w[q+B+0]=s.x,w[q+B+1]=s.y,w[q+B+2]=s.z,w[q+B+3]=0),m===!0&&(s.fromBufferAttribute(F,G),w[q+B+4]=s.x,w[q+B+5]=s.y,w[q+B+6]=s.z,w[q+B+7]=0),v===!0&&(s.fromBufferAttribute(W,G),w[q+B+8]=s.x,w[q+B+9]=s.y,w[q+B+10]=s.z,w[q+B+11]=W.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new ut(y,A)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Ku=new Ge,vh=new Nu(1,1),ju=new bu,Ju=new xd,Zu=new Pu,_h=[],xh=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function zs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function Ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),Ne(e,n)}}function Og(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),Ne(e,n)}}function Fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),Ne(e,n)}}function kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vh.compareFunction=Su,r=vh):r=Ku,e.setTexture2D(t||r,s)}function Yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ju,s)}function $g(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zu,s)}function Kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ju,s)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Lg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Og;case 35676:return Fg;case 5124:case 35670:return kg;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}function Jg(i,t){i.uniform1fv(this.addr,t)}function Zg(i,t){const e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function Qg(i,t){const e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function tv(i,t){const e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function ev(i,t){const e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nv(i,t){const e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iv(i,t){const e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sv(i,t){i.uniform1iv(this.addr,t)}function rv(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function av(i,t){i.uniform4iv(this.addr,t)}function lv(i,t){i.uniform1uiv(this.addr,t)}function cv(i,t){i.uniform2uiv(this.addr,t)}function hv(i,t){i.uniform3uiv(this.addr,t)}function uv(i,t){i.uniform4uiv(this.addr,t)}function fv(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ku,r[o])}function dv(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ju,r[o])}function pv(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zu,r[o])}function mv(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ju,r[o])}function gv(i){switch(i){case 5126:return Jg;case 35664:return Zg;case 35665:return Qg;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}class vv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}}class _v{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}}class xv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function Eh(i,t){i.seq.push(t),i.map[t.id]=t}function yv(i,t,e){const n=i.name,s=n.length;for(wa.lastIndex=0;;){const r=wa.exec(n),o=wa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Eh(e,c===void 0?new vv(a,i,t):new _v(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new xv(a),Eh(e,h)),e=h}}}class fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);yv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function bh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Mv=37297;let Sv=0;function Ev(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const wh=new Yt;function bv(i){re._getMatrix(wh,re.workingColorSpace,i);const t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case yo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ev(i.getShaderSource(t),a)}else return r}function wv(i,t){const e=bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tv(i,t){let e;switch(t){case $f:e="Linear";break;case Kf:e="Reinhard";break;case jf:e="Cineon";break;case fu:e="ACESFilmic";break;case Zf:e="AgX";break;case Qf:e="Neutral";break;case Jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const no=new D;function Av(){re.getLuminanceCoefficients(no);const i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function Cv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sr(i){return i!==""}function Ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(Dv,Iv)}const Lv=new Map;function Iv(i,t){let e=Kt[t];if(e===void 0){const n=Lv.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}const Uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(Uv,Nv)}function Nv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ov(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Fv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Bv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uu:t="ENVMAP_BLENDING_MULTIPLY";break;case qf:t="ENVMAP_BLENDING_MIX";break;case Yf:t="ENVMAP_BLENDING_ADD";break}return t}function zv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Ov(e),c=Fv(e),u=kv(e),h=Bv(e),f=zv(e),d=Rv(e),m=Cv(r),v=s.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(g=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==vi?Tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Al(o),o=Ah(o,e),o=Rh(o,e),a=Al(a),a=Ah(a,e),a=Rh(a,e),o=Ch(o),a=Ch(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+g+o,y=_+p+a,A=bh(s,s.VERTEX_SHADER,x),w=bh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,A),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(L){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",W=s.getShaderInfoLog(A)||"",q=s.getShaderInfoLog(w)||"",G=F.trim(),B=W.trim(),nt=q.trim();let V=!0,et=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,w);else{const ft=Th(s,A,"vertex"),Mt=Th(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+ft+`
`+Mt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||nt==="")&&(et=!1);et&&(L.diagnostics={runnable:V,programLog:G,vertexShader:{log:B,prefix:g},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(A),s.deleteShader(w),I=new fo(s,v),E=Pv(s,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Mv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let Hv=0;class Gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wv(t),e.set(t,n)),n}}class Wv{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}}function Xv(i,t,e,n,s,r,o){const a=new Xl,l=new Gv,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,b,L,F,W){const q=F.fog,G=W.geometry,B=E.isMeshStandardMaterial?F.environment:null,nt=(E.isMeshStandardMaterial?e:t).get(E.envMap||B),V=nt&&nt.mapping===Io?nt.image.height:null,et=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=ft!==void 0?ft.length:0;let Ht=0;G.morphAttributes.position!==void 0&&(Ht=1),G.morphAttributes.normal!==void 0&&(Ht=2),G.morphAttributes.color!==void 0&&(Ht=3);let ce,pe,ne,X;if(et){const le=In[et];ce=le.vertexShader,pe=le.fragmentShader}else ce=E.vertexShader,pe=E.fragmentShader,l.update(E),ne=l.getVertexShaderID(E),X=l.getFragmentShaderID(E);const Q=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=W.isInstancedMesh===!0,Rt=W.isBatchedMesh===!0,Zt=!!E.map,Oe=!!E.matcap,P=!!nt,oe=!!E.aoMap,Xt=!!E.lightMap,zt=!!E.bumpMap,wt=!!E.normalMap,Me=!!E.displacementMap,Tt=!!E.emissiveMap,$t=!!E.metalnessMap,Fe=!!E.roughnessMap,Ce=E.anisotropy>0,T=E.clearcoat>0,M=E.dispersion>0,k=E.iridescence>0,K=E.sheen>0,tt=E.transmission>0,Y=Ce&&!!E.anisotropyMap,Lt=T&&!!E.clearcoatMap,ct=T&&!!E.clearcoatNormalMap,At=T&&!!E.clearcoatRoughnessMap,Ct=k&&!!E.iridescenceMap,ot=k&&!!E.iridescenceThicknessMap,gt=K&&!!E.sheenColorMap,Bt=K&&!!E.sheenRoughnessMap,Pt=!!E.specularMap,pt=!!E.specularColorMap,qt=!!E.specularIntensityMap,U=tt&&!!E.transmissionMap,at=tt&&!!E.thicknessMap,ht=!!E.gradientMap,yt=!!E.alphaMap,st=E.alphaTest>0,J=!!E.alphaHash,Et=!!E.extensions;let Wt=vi;E.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Wt=i.toneMapping);const _e={shaderID:et,shaderType:E.type,shaderName:E.name,vertexShader:ce,fragmentShader:pe,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&W._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&W.instanceColor!==null,instancingMorph:Ft&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ds,alphaToCoverage:!!E.alphaToCoverage,map:Zt,matcap:Oe,envMap:P,envMapMode:P&&nt.mapping,envMapCubeUVHeight:V,aoMap:oe,lightMap:Xt,bumpMap:zt,normalMap:wt,displacementMap:f&&Me,emissiveMap:Tt,normalMapObjectSpace:wt&&E.normalMapType===id,normalMapTangentSpace:wt&&E.normalMapType===Mu,metalnessMap:$t,roughnessMap:Fe,anisotropy:Ce,anisotropyMap:Y,clearcoat:T,clearcoatMap:Lt,clearcoatNormalMap:ct,clearcoatRoughnessMap:At,dispersion:M,iridescence:k,iridescenceMap:Ct,iridescenceThicknessMap:ot,sheen:K,sheenColorMap:gt,sheenRoughnessMap:Bt,specularMap:Pt,specularColorMap:pt,specularIntensityMap:qt,transmission:tt,transmissionMap:U,thicknessMap:at,gradientMap:ht,opaque:E.transparent===!1&&E.blending===Es&&E.alphaToCoverage===!1,alphaMap:yt,alphaTest:st,alphaHash:J,combine:E.combine,mapUv:Zt&&v(E.map.channel),aoMapUv:oe&&v(E.aoMap.channel),lightMapUv:Xt&&v(E.lightMap.channel),bumpMapUv:zt&&v(E.bumpMap.channel),normalMapUv:wt&&v(E.normalMap.channel),displacementMapUv:Me&&v(E.displacementMap.channel),emissiveMapUv:Tt&&v(E.emissiveMap.channel),metalnessMapUv:$t&&v(E.metalnessMap.channel),roughnessMapUv:Fe&&v(E.roughnessMap.channel),anisotropyMapUv:Y&&v(E.anisotropyMap.channel),clearcoatMapUv:Lt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(E.sheenRoughnessMap.channel),specularMapUv:Pt&&v(E.specularMap.channel),specularColorMapUv:pt&&v(E.specularColorMap.channel),specularIntensityMapUv:qt&&v(E.specularIntensityMap.channel),transmissionMapUv:U&&v(E.transmissionMap.channel),thicknessMapUv:at&&v(E.thicknessMap.channel),alphaMapUv:yt&&v(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(wt||Ce),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!G.attributes.uv&&(Zt||yt),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:W.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ht,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Zt&&E.map.isVideoTexture===!0&&re.getTransfer(E.map.colorSpace)===fe,decodeVideoTextureEmissive:Tt&&E.emissiveMap.isVideoTexture===!0&&re.getTransfer(E.emissiveMap.colorSpace)===fe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Un,flipSided:E.side===Je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Et&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&E.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)b.push(L),b.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(_(b,E),x(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function x(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const b=m[E.type];let L;if(b){const F=In[b];L=Ld.clone(F.uniforms)}else L=E.uniforms;return L}function A(E,b){let L;for(let F=0,W=u.length;F<W;F++){const q=u[F];if(q.cacheKey===b){L=q,++L.usedTimes;break}}return L===void 0&&(L=new Vv(i,b,E,r),u.push(L)),L}function w(E){if(--E.usedTimes===0){const b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function R(E){l.remove(E)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:I}}function qv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function a(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||Yv),n.length>1&&n.sort(f||Dh),s.length>1&&s.sort(f||Dh)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $v(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Lh,i.set(n,[o])):s>=r.length?(o=new Lh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new vt};break;case"SpotLight":e={position:new D,direction:new D,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function jv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Jv=0;function Zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qv(i){const t=new Kv,e=jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ae,o=new ae;function a(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,x=0,y=0,A=0,w=0,R=0;c.sort(Zv);for(let E=0,b=c.length;E<b;E++){const L=c[E],F=L.color,W=L.intensity,q=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*W,h+=F.g*W,f+=F.b*W;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],W);R++}else if(L.isDirectionalLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const nt=L.shadow,V=e.get(L);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=B,d++}else if(L.isSpotLight){const B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(F).multiplyScalar(W),B.distance=q,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[v]=B;const nt=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,nt.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[v]=nt.matrix,L.castShadow){const V=e.get(L);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,y++}v++}else if(L.isRectAreaLight){const B=t.get(L);B.color.copy(F).multiplyScalar(W),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=B,g++}else if(L.isPointLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const nt=L.shadow,V=e.get(L);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=B,m++}else if(L.isHemisphereLight){const B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(W),B.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==x||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,I.directionalLength=d,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=R,n.version=Jv++)}function l(c,u){let h=0,f=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Ih(i){const t=new Qv(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ih(i),t.set(s,[a])):r>=o.length?(a=new Ih(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`;function i_(i,t,e){let n=new $l;const s=new ut,r=new ut,o=new Re,a=new wp({depthPacking:nd}),l=new Tp,c={},u=e.maxTextureSize,h={[xi]:Je,[Je]:xi,[Un]:Un},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Se;m.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ie(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let p=this.type;this.render=function(w,R,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=p!==Jn&&this.type===Jn,q=p===Jn&&this.type!==Jn;for(let G=0,B=w.length;G<B;G++){const nt=w[G],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const et=V.getFrameExtents();if(s.multiply(et),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,V.mapSize.y=r.y)),V.map===null||W===!0||q===!0){const Mt=this.type!==Jn?{minFilter:on,magFilter:on}:{};V.map!==null&&V.map.dispose(),V.map=new Yi(s.x,s.y,Mt),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ft=V.getViewportCount();for(let Mt=0;Mt<ft;Mt++){const Ht=V.getViewport(Mt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),F.viewport(o),V.updateMatrices(nt,Mt),n=V.getFrustum(),y(R,I,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===Jn&&_(V,I),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,L)};function _(w,R){const I=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,I,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,I,d,v,null)}function x(w,R,I,E){let b=null;const L=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)b=L;else if(b=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const F=b.uuid,W=R.uuid;let q=c[F];q===void 0&&(q={},c[F]=q);let G=q[W];G===void 0&&(G=b.clone(),q[W]=G,R.addEventListener("dispose",A)),b=G}if(b.visible=R.visible,b.wireframe=R.wireframe,E===Jn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=I}return b}function y(w,R,I,E,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Jn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const W=t.update(w),q=w.material;if(Array.isArray(q)){const G=W.groups;for(let B=0,nt=G.length;B<nt;B++){const V=G[B],et=q[V.materialIndex];if(et&&et.visible){const ft=x(w,et,E,b);w.onBeforeShadow(i,w,R,I,W,ft,V),i.renderBufferDirect(I,null,W,ft,w,V),w.onAfterShadow(i,w,R,I,W,ft,V)}}}else if(q.visible){const G=x(w,q,E,b);w.onBeforeShadow(i,w,R,I,W,G,null),i.renderBufferDirect(I,null,W,G,w,null),w.onAfterShadow(i,w,R,I,W,G,null)}}const F=w.children;for(let W=0,q=F.length;W<q;W++)y(F[W],R,I,E,b)}function A(w){w.target.removeEventListener("dispose",A);for(const I in c){const E=c[I],b=w.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const s_={[Fa]:ka,[Ba]:Ha,[za]:Ga,[Rs]:Va,[ka]:Fa,[Ha]:Ba,[Ga]:za,[Va]:Rs};function r_(i,t){function e(){let U=!1;const at=new Re;let ht=null;const yt=new Re(0,0,0,0);return{setMask:function(st){ht!==st&&!U&&(i.colorMask(st,st,st,st),ht=st)},setLocked:function(st){U=st},setClear:function(st,J,Et,Wt,_e){_e===!0&&(st*=Wt,J*=Wt,Et*=Wt),at.set(st,J,Et,Wt),yt.equals(at)===!1&&(i.clearColor(st,J,Et,Wt),yt.copy(at))},reset:function(){U=!1,ht=null,yt.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,ht=null,yt=null,st=null;return{setReversed:function(J){if(at!==J){const Et=t.get("EXT_clip_control");J?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),at=J;const Wt=st;st=null,this.setClear(Wt)}},getReversed:function(){return at},setTest:function(J){J?Q(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(J){ht!==J&&!U&&(i.depthMask(J),ht=J)},setFunc:function(J){if(at&&(J=s_[J]),yt!==J){switch(J){case Fa:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=J}},setLocked:function(J){U=J},setClear:function(J){st!==J&&(at&&(J=1-J),i.clearDepth(J),st=J)},reset:function(){U=!1,ht=null,yt=null,st=null,at=!1}}}function s(){let U=!1,at=null,ht=null,yt=null,st=null,J=null,Et=null,Wt=null,_e=null;return{setTest:function(le){U||(le?Q(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(le){at!==le&&!U&&(i.stencilMask(le),at=le)},setFunc:function(le,Wn,Cn){(ht!==le||yt!==Wn||st!==Cn)&&(i.stencilFunc(le,Wn,Cn),ht=le,yt=Wn,st=Cn)},setOp:function(le,Wn,Cn){(J!==le||Et!==Wn||Wt!==Cn)&&(i.stencilOp(le,Wn,Cn),J=le,Et=Wn,Wt=Cn)},setLocked:function(le){U=le},setClear:function(le){_e!==le&&(i.clearStencil(le),_e=le)},reset:function(){U=!1,at=null,ht=null,yt=null,st=null,J=null,Et=null,Wt=null,_e=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,y=null,A=null,w=null,R=new vt(0,0,0),I=0,E=!1,b=null,L=null,F=null,W=null,q=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,nt=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=nt>=2);let et=null,ft={};const Mt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),ce=new Re().fromArray(Mt),pe=new Re().fromArray(Ht);function ne(U,at,ht,yt){const st=new Uint8Array(4),J=i.createTexture();i.bindTexture(U,J),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<ht;Et++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(at+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return J}const X={};X[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Rs),zt(!1),wt(yc),Q(i.CULL_FACE),oe(gi);function Q(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function xt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ft(U,at){return h[U]!==at?(i.bindFramebuffer(U,at),h[U]=at,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=at),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Rt(U,at){let ht=d,yt=!1;if(U){ht=f.get(at),ht===void 0&&(ht=[],f.set(at,ht));const st=U.textures;if(ht.length!==st.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Et=st.length;J<Et;J++)ht[J]=i.COLOR_ATTACHMENT0+J;ht.length=st.length,yt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ht)}function Zt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const Oe={[Oi]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};Oe[Df]=i.MIN,Oe[Lf]=i.MAX;const P={[If]:i.ZERO,[Uf]:i.ONE,[Nf]:i.SRC_COLOR,[Na]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Gf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(U,at,ht,yt,st,J,Et,Wt,_e,le){if(U===gi){v===!0&&(xt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),U!==Rf){if(U!==g||le!==E){if((p!==Oi||y!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,y=Oi),le)switch(U){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,x=null,A=null,w=null,R.set(0,0,0),I=0,g=U,E=le}return}st=st||at,J=J||ht,Et=Et||yt,(at!==p||st!==y)&&(i.blendEquationSeparate(Oe[at],Oe[st]),p=at,y=st),(ht!==_||yt!==x||J!==A||Et!==w)&&(i.blendFuncSeparate(P[ht],P[yt],P[J],P[Et]),_=ht,x=yt,A=J,w=Et),(Wt.equals(R)===!1||_e!==I)&&(i.blendColor(Wt.r,Wt.g,Wt.b,_e),R.copy(Wt),I=_e),g=U,E=!1}function Xt(U,at){U.side===Un?xt(i.CULL_FACE):Q(i.CULL_FACE);let ht=U.side===Je;at&&(ht=!ht),zt(ht),U.blending===Es&&U.transparent===!1?oe(gi):oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const yt=U.stencilWrite;a.setTest(yt),yt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function wt(U){U!==Tf?(Q(i.CULL_FACE),U!==L&&(U===yc?i.cullFace(i.BACK):U===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),L=U}function Me(U){U!==F&&(B&&i.lineWidth(U),F=U)}function Tt(U,at,ht){U?(Q(i.POLYGON_OFFSET_FILL),(W!==at||q!==ht)&&(i.polygonOffset(at,ht),W=at,q=ht)):xt(i.POLYGON_OFFSET_FILL)}function $t(U){U?Q(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Fe(U){U===void 0&&(U=i.TEXTURE0+G-1),et!==U&&(i.activeTexture(U),et=U)}function Ce(U,at,ht){ht===void 0&&(et===null?ht=i.TEXTURE0+G-1:ht=et);let yt=ft[ht];yt===void 0&&(yt={type:void 0,texture:void 0},ft[ht]=yt),(yt.type!==U||yt.texture!==at)&&(et!==ht&&(i.activeTexture(ht),et=ht),i.bindTexture(U,at||X[U]),yt.type=U,yt.texture=at)}function T(){const U=ft[et];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(U){ce.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function Bt(U){pe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),pe.copy(U))}function Pt(U,at){let ht=c.get(at);ht===void 0&&(ht=new WeakMap,c.set(at,ht));let yt=ht.get(U);yt===void 0&&(yt=i.getUniformBlockIndex(at,U.name),ht.set(U,yt))}function pt(U,at){const yt=c.get(at).get(U);l.get(at)!==yt&&(i.uniformBlockBinding(at,yt,U.__bindingPointIndex),l.set(at,yt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,ft={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,y=null,A=null,w=null,R=new vt(0,0,0),I=0,E=!1,b=null,L=null,F=null,W=null,q=null,ce.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:xt,bindFramebuffer:Ft,drawBuffers:Rt,useProgram:Zt,setBlending:oe,setMaterial:Xt,setFlipSided:zt,setCullFace:wt,setLineWidth:Me,setPolygonOffset:Tt,setScissorTest:$t,activeTexture:Fe,bindTexture:Ce,unbindTexture:T,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Ct,texImage3D:ot,updateUBOMapping:Pt,uniformBlockBinding:pt,texStorage2D:ct,texStorage3D:At,texSubImage2D:K,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Lt,scissor:gt,viewport:Bt,reset:qt}}function o_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,M){return d?new OffscreenCanvas(T,M):So("canvas")}function v(T,M,k){let K=1;const tt=Ce(T);if((tt.width>k||tt.height>k)&&(K=k/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(K*tt.width),Lt=Math.floor(K*tt.height);h===void 0&&(h=m(Y,Lt));const ct=M?m(Y,Lt):h;return ct.width=Y,ct.height=Lt,ct.getContext("2d").drawImage(T,0,0,Y,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Lt+")."),ct}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,M,k,K,tt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=M;if(M===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){const Lt=tt?yo:re.getTransfer(K);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=Lt===fe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(T,M){let k;return T?M===null||M===qi||M===ur?k=i.DEPTH24_STENCIL8:M===kn?k=i.DEPTH32F_STENCIL8:M===hr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qi||M===ur?k=i.DEPTH_COMPONENT24:M===kn?k=i.DEPTH_COMPONENT32F:M===hr&&(k=i.DEPTH_COMPONENT16),k}function A(T,M){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function w(T){const M=T.target;M.removeEventListener("dispose",w),I(M),M.isVideoTexture&&u.delete(M)}function R(T){const M=T.target;M.removeEventListener("dispose",R),b(M)}function I(T){const M=n.get(T);if(M.__webglInit===void 0)return;const k=T.source,K=f.get(k);if(K){const tt=K[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(T),Object.keys(K).length===0&&f.delete(k)}n.remove(T)}function E(T){const M=n.get(T);i.deleteTexture(M.__webglTexture);const k=T.source,K=f.get(k);delete K[M.__cacheKey],o.memory.textures--}function b(T){const M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let tt=0;tt<M.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=T.textures;for(let K=0,tt=k.length;K<tt;K++){const Y=n.get(k[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[K])}n.remove(T)}let L=0;function F(){L=0}function W(){const T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function q(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function G(T,M){const k=n.get(T);if(T.isVideoTexture&&$t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,T,M);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function B(T,M){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){X(k,T,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function nt(T,M){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){X(k,T,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function V(T,M){const k=n.get(T);if(T.version>0&&k.__version!==T.version){Q(k,T,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const et={[xo]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},ft={[on]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Mt={[sd]:i.NEVER,[hd]:i.ALWAYS,[rd]:i.LESS,[Su]:i.LEQUAL,[od]:i.EQUAL,[cd]:i.GEQUAL,[ad]:i.GREATER,[ld]:i.NOTEQUAL};function Ht(T,M){if(M.type===kn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===Go||M.magFilter===wr||M.magFilter===Hi||M.minFilter===Fn||M.minFilter===Go||M.minFilter===wr||M.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,et[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,et[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,et[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ft[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ft[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===on||M.minFilter!==wr&&M.minFilter!==Hi||M.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ce(T,M){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",w));const K=M.source;let tt=f.get(K);tt===void 0&&(tt={},f.set(K,tt));const Y=q(M);if(Y!==T.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[Y].usedTimes++;const Lt=tt[T.__cacheKey];Lt!==void 0&&(tt[T.__cacheKey].usedTimes--,Lt.usedTimes===0&&E(M)),T.__cacheKey=Y,T.__webglTexture=tt[Y].texture}return k}function pe(T,M,k){return Math.floor(Math.floor(T/k)/M)}function ne(T,M,k,K){const Y=T.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,K,M.data);else{Y.sort((ot,gt)=>ot.start-gt.start);let Lt=0;for(let ot=1;ot<Y.length;ot++){const gt=Y[Lt],Bt=Y[ot],Pt=gt.start+gt.count,pt=pe(Bt.start,M.width,4),qt=pe(gt.start,M.width,4);Bt.start<=Pt+1&&pt===qt&&pe(Bt.start+Bt.count-1,M.width,4)===pt?gt.count=Math.max(gt.count,Bt.start+Bt.count-gt.start):(++Lt,Y[Lt]=Bt)}Y.length=Lt+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ot=0,gt=Y.length;ot<gt;ot++){const Bt=Y[ot],Pt=Math.floor(Bt.start/4),pt=Math.ceil(Bt.count/4),qt=Pt%M.width,U=Math.floor(Pt/M.width),at=pt,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,qt,U,at,ht,k,K,M.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function X(T,M,k){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);const tt=ce(T,M),Y=M.source;e.bindTexture(K,T.__webglTexture,i.TEXTURE0+k);const Lt=n.get(Y);if(Y.version!==Lt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const ct=re.getPrimaries(re.workingColorSpace),At=M.colorSpace===hi?null:re.getPrimaries(M.colorSpace),Ct=M.colorSpace===hi||ct===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ot=v(M.image,!1,s.maxTextureSize);ot=Fe(M,ot);const gt=r.convert(M.format,M.colorSpace),Bt=r.convert(M.type);let Pt=x(M.internalFormat,gt,Bt,M.colorSpace,M.isVideoTexture);Ht(K,M);let pt;const qt=M.mipmaps,U=M.isVideoTexture!==!0,at=Lt.__version===void 0||tt===!0,ht=Y.dataReady,yt=A(M,ot);if(M.isDepthTexture)Pt=y(M.format===dr,M.type),at&&(U?e.texStorage2D(i.TEXTURE_2D,1,Pt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Pt,ot.width,ot.height,0,gt,Bt,null));else if(M.isDataTexture)if(qt.length>0){U&&at&&e.texStorage2D(i.TEXTURE_2D,yt,Pt,qt[0].width,qt[0].height);for(let st=0,J=qt.length;st<J;st++)pt=qt[st],U?ht&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Pt,pt.width,pt.height,0,gt,Bt,pt.data);M.generateMipmaps=!1}else U?(at&&e.texStorage2D(i.TEXTURE_2D,yt,Pt,ot.width,ot.height),ht&&ne(M,ot,gt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Pt,ot.width,ot.height,0,gt,Bt,ot.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Pt,qt[0].width,qt[0].height,ot.depth);for(let st=0,J=qt.length;st<J;st++)if(pt=qt[st],M.format!==An)if(gt!==null)if(U){if(ht)if(M.layerUpdates.size>0){const Et=hh(pt.width,pt.height,M.format,M.type);for(const Wt of M.layerUpdates){const _e=pt.data.subarray(Wt*Et/pt.data.BYTES_PER_ELEMENT,(Wt+1)*Et/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Wt,pt.width,pt.height,1,gt,_e)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,ot.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Pt,pt.width,pt.height,ot.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,ot.depth,gt,Bt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Pt,pt.width,pt.height,ot.depth,0,gt,Bt,pt.data)}else{U&&at&&e.texStorage2D(i.TEXTURE_2D,yt,Pt,qt[0].width,qt[0].height);for(let st=0,J=qt.length;st<J;st++)pt=qt[st],M.format!==An?gt!==null?U?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Pt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ht&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Pt,pt.width,pt.height,0,gt,Bt,pt.data)}else if(M.isDataArrayTexture)if(U){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Pt,ot.width,ot.height,ot.depth),ht)if(M.layerUpdates.size>0){const st=hh(ot.width,ot.height,M.format,M.type);for(const J of M.layerUpdates){const Et=ot.data.subarray(J*st/ot.data.BYTES_PER_ELEMENT,(J+1)*st/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ot.width,ot.height,1,gt,Bt,Et)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,gt,Bt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,ot.width,ot.height,ot.depth,0,gt,Bt,ot.data);else if(M.isData3DTexture)U?(at&&e.texStorage3D(i.TEXTURE_3D,yt,Pt,ot.width,ot.height,ot.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,gt,Bt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,ot.width,ot.height,ot.depth,0,gt,Bt,ot.data);else if(M.isFramebufferTexture){if(at)if(U)e.texStorage2D(i.TEXTURE_2D,yt,Pt,ot.width,ot.height);else{let st=ot.width,J=ot.height;for(let Et=0;Et<yt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Pt,st,J,0,gt,Bt,null),st>>=1,J>>=1}}else if(qt.length>0){if(U&&at){const st=Ce(qt[0]);e.texStorage2D(i.TEXTURE_2D,yt,Pt,st.width,st.height)}for(let st=0,J=qt.length;st<J;st++)pt=qt[st],U?ht&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt,Bt,pt):e.texImage2D(i.TEXTURE_2D,st,Pt,gt,Bt,pt);M.generateMipmaps=!1}else if(U){if(at){const st=Ce(ot);e.texStorage2D(i.TEXTURE_2D,yt,Pt,st.width,st.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Bt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Pt,gt,Bt,ot);g(M)&&p(K),Lt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Q(T,M,k){if(M.image.length!==6)return;const K=ce(T,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);const Y=n.get(tt);if(tt.version!==Y.__version||K===!0){e.activeTexture(i.TEXTURE0+k);const Lt=re.getPrimaries(re.workingColorSpace),ct=M.colorSpace===hi?null:re.getPrimaries(M.colorSpace),At=M.colorSpace===hi||Lt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ct=M.isCompressedTexture||M.image[0].isCompressedTexture,ot=M.image[0]&&M.image[0].isDataTexture,gt=[];for(let J=0;J<6;J++)!Ct&&!ot?gt[J]=v(M.image[J],!0,s.maxCubemapSize):gt[J]=ot?M.image[J].image:M.image[J],gt[J]=Fe(M,gt[J]);const Bt=gt[0],Pt=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),qt=x(M.internalFormat,Pt,pt,M.colorSpace),U=M.isVideoTexture!==!0,at=Y.__version===void 0||K===!0,ht=tt.dataReady;let yt=A(M,Bt);Ht(i.TEXTURE_CUBE_MAP,M);let st;if(Ct){U&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,qt,Bt.width,Bt.height);for(let J=0;J<6;J++){st=gt[J].mipmaps;for(let Et=0;Et<st.length;Et++){const Wt=st[Et];M.format!==An?Pt!==null?U?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,0,0,Wt.width,Wt.height,Pt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,qt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,0,0,Wt.width,Wt.height,Pt,pt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,qt,Wt.width,Wt.height,0,Pt,pt,Wt.data)}}}else{if(st=M.mipmaps,U&&at){st.length>0&&yt++;const J=Ce(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,qt,J.width,J.height)}for(let J=0;J<6;J++)if(ot){U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,gt[J].width,gt[J].height,Pt,pt,gt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,gt[J].width,gt[J].height,0,Pt,pt,gt[J].data);for(let Et=0;Et<st.length;Et++){const _e=st[Et].image[J].image;U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,0,0,_e.width,_e.height,Pt,pt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,qt,_e.width,_e.height,0,Pt,pt,_e.data)}}else{U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt,pt,gt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,Pt,pt,gt[J]);for(let Et=0;Et<st.length;Et++){const Wt=st[Et];U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,0,0,Pt,pt,Wt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,qt,Pt,pt,Wt.image[J])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function xt(T,M,k,K,tt,Y){const Lt=r.convert(k.format,k.colorSpace),ct=r.convert(k.type),At=x(k.internalFormat,Lt,ct,k.colorSpace),Ct=n.get(M),ot=n.get(k);if(ot.__renderTarget=M,!Ct.__hasExternalTextures){const gt=Math.max(1,M.width>>Y),Bt=Math.max(1,M.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,At,gt,Bt,M.depth,0,Lt,ct,null):e.texImage2D(tt,Y,At,gt,Bt,0,Lt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,ot.__webglTexture,0,Me(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,ot.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(T,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){const K=M.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Y=y(M.stencilBuffer,tt),Lt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Me(M);Tt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,T)}else{const K=M.textures;for(let tt=0;tt<K.length;tt++){const Y=K[tt],Lt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),At=x(Y.internalFormat,Lt,ct,Y.colorSpace),Ct=Me(M);k&&Tt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,At,M.width,M.height):Tt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,At,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,At,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const tt=K.__webglTexture,Y=Me(M);if(M.depthTexture.format===fr)Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(M.depthTexture.format===dr)Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Zt(T){const M=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=K}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=T.texture.mipmaps;K&&K.length>0?Rt(M.__webglFramebuffer[0],T):Rt(M.__webglFramebuffer,T)}else if(k){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),Ft(M.__webglDepthbuffer[K],T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else{const K=T.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ft(M.__webglDepthbuffer,T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(T,M,k){const K=n.get(T);M!==void 0&&xt(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Zt(T)}function P(T){const M=T.texture,k=n.get(T),K=n.get(M);T.addEventListener("dispose",R);const tt=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Lt=tt.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ct]=[];for(let At=0;At<M.mipmaps.length;At++)k.__webglFramebuffer[ct][At]=i.createFramebuffer()}else k.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)k.__webglFramebuffer[ct]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let ct=0,At=tt.length;ct<At;ct++){const Ct=n.get(tt[ct]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Tt(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const At=tt[ct];k.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ct]);const Ct=r.convert(At.format,At.colorSpace),ot=r.convert(At.type),gt=x(At.internalFormat,Ct,ot,At.colorSpace,T.isXRRenderTarget===!0),Bt=Me(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,k.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)xt(k.__webglFramebuffer[ct][At],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At);else xt(k.__webglFramebuffer[ct],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ct=0,At=tt.length;ct<At;ct++){const Ct=tt[ct],ot=n.get(Ct);let gt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(gt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,ot.__webglTexture),Ht(gt,Ct),xt(k.__webglFramebuffer,T,Ct,i.COLOR_ATTACHMENT0+ct,gt,0),g(Ct)&&p(gt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),Ht(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)xt(k.__webglFramebuffer[At],T,M,i.COLOR_ATTACHMENT0,ct,At);else xt(k.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,ct,0);g(M)&&p(ct),e.unbindTexture()}T.depthBuffer&&Zt(T)}function oe(T){const M=T.textures;for(let k=0,K=M.length;k<K;k++){const tt=M[k];if(g(tt)){const Y=_(T),Lt=n.get(tt).__webglTexture;e.bindTexture(Y,Lt),p(Y),e.unbindTexture()}}}const Xt=[],zt=[];function wt(T){if(T.samples>0){if(Tt(T)===!1){const M=T.textures,k=T.width,K=T.height;let tt=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(T),ct=M.length>1;if(ct)for(let Ct=0;Ct<M.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const At=T.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<M.length;Ct++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const ot=n.get(M[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,k,K,0,0,k,K,tt,i.NEAREST),l===!0&&(Xt.length=0,zt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Ct),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Xt.push(Y),zt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,zt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Ct=0;Ct<M.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const ot=n.get(M[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(T){return Math.min(s.maxSamples,T.samples)}function Tt(T){const M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $t(T){const M=o.render.frame;u.get(T)!==M&&(u.set(T,M),T.update())}function Fe(T,M){const k=T.colorSpace,K=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Ds&&k!==hi&&(re.getTransfer(k)===fe?(K!==An||tt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=Oe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Tt}function a_(i,t){function e(n,s=hi){let r;const o=re.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===yr)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===xu)return i.RGB;if(n===An)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===$a||n===Ka||n===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Za||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Za)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===_l||n===xl||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ou(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends Os{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new h_,p={},_=e.getContextAttributes();let x=null,y=null;const A=[],w=[],R=new ut;let I=null;const E=new _n;E.viewport=new Re;const b=new _n;b.viewport=new Re;const L=[E,b],F=new Dp;let W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=A[X];return Q===void 0&&(Q=new fa,A[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=A[X];return Q===void 0&&(Q=new fa,A[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=A[X];return Q===void 0&&(Q=new fa,A[X]=Q),Q.getHandSpace()};function G(X){const Q=w.indexOf(X.inputSource);if(Q===-1)return;const xt=A[Q];xt!==void 0&&(xt.update(X.inputSource,X.frame,c||o),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",nt);for(let X=0;X<A.length;X++){const Q=w[X];Q!==null&&(w[X]=null,A[X].disconnect(Q))}W=null,q=null,g.reset();for(const X in p)delete p[X];t.setRenderTarget(x),d=null,f=null,h=null,s=null,y=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ft=null,Rt=null;_.depth&&(Rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?dr:fr,Ft=_.stencil?ur:qi);const Zt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Yi(f.textureWidth,f.textureHeight,{format:An,type:Vn,depthTexture:new Nu(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yi(d.framebufferWidth,d.framebufferHeight,{format:An,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(X){for(let Q=0;Q<X.removed.length;Q++){const xt=X.removed[Q],Ft=w.indexOf(xt);Ft>=0&&(w[Ft]=null,A[Ft].disconnect(xt))}for(let Q=0;Q<X.added.length;Q++){const xt=X.added[Q];let Ft=w.indexOf(xt);if(Ft===-1){for(let Zt=0;Zt<A.length;Zt++)if(Zt>=w.length){w.push(xt),Ft=Zt;break}else if(w[Zt]===null){w[Zt]=xt,Ft=Zt;break}if(Ft===-1)break}const Rt=A[Ft];Rt&&Rt.connect(xt)}}const V=new D,et=new D;function ft(X,Q,xt){V.setFromMatrixPosition(Q.matrixWorld),et.setFromMatrixPosition(xt.matrixWorld);const Ft=V.distanceTo(et),Rt=Q.projectionMatrix.elements,Zt=xt.projectionMatrix.elements,Oe=Rt[14]/(Rt[10]-1),P=Rt[14]/(Rt[10]+1),oe=(Rt[9]+1)/Rt[5],Xt=(Rt[9]-1)/Rt[5],zt=(Rt[8]-1)/Rt[0],wt=(Zt[8]+1)/Zt[0],Me=Oe*zt,Tt=Oe*wt,$t=Ft/(-zt+wt),Fe=$t*-zt;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Fe),X.translateZ($t),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Rt[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ce=Oe+$t,T=P+$t,M=Me-Fe,k=Tt+(Ft-Fe),K=oe*P/T*Ce,tt=Xt*P/T*Ce;X.projectionMatrix.makePerspective(M,k,K,tt,Ce,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Mt(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,xt=X.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),F.near=b.near=E.near=Q,F.far=b.far=E.far=xt,(W!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,q=F.far),F.layers.mask=X.layers.mask|6,E.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Ft=X.parent,Rt=F.cameras;Mt(F,Ft);for(let Zt=0;Zt<Rt.length;Zt++)Mt(Rt[Zt],Ft);Rt.length===2?ft(F,E,b):F.projectionMatrix.copy(E.projectionMatrix),Ht(X,F,Ft)};function Ht(X,Q,xt){xt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Sl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(X){return p[X]};let ce=null;function pe(X,Q){if(u=Q.getViewerPose(c||o),m=Q,u!==null){const xt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ft=!1;xt.length!==F.cameras.length&&(F.cameras.length=0,Ft=!0);for(let P=0;P<xt.length;P++){const oe=xt[P];let Xt=null;if(d!==null)Xt=d.getViewport(oe);else{const wt=h.getViewSubImage(f,oe);Xt=wt.viewport,P===0&&(t.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(y))}let zt=L[P];zt===void 0&&(zt=new _n,zt.layers.enable(P),zt.viewport=new Re,L[P]=zt),zt.matrix.fromArray(oe.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(oe.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),P===0&&(F.matrix.copy(zt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ft===!0&&F.cameras.push(zt)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const P=h.getDepthInformation(xt[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Rt&&Rt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let P=0;P<xt.length;P++){const oe=xt[P].camera;if(oe){let Xt=p[oe];Xt||(Xt=new Ou,p[oe]=Xt);const zt=h.getCameraImage(oe);Xt.sourceTexture=zt}}}}for(let xt=0;xt<A.length;xt++){const Ft=w[xt],Rt=A[xt];Ft!==null&&Rt!==void 0&&Rt.update(Ft,Q,c||o)}ce&&ce(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const ne=new $u;ne.setAnimationLoop(pe),this.setAnimationLoop=function(X){ce=X},this.dispose=function(){}}}const Di=new Rn,f_=new ae;function d_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ru(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,Di.copy(y),Di.x*=-1,Di.y*=-1,Di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(Di)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=s[_.id];y===void 0&&(m(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));const A=x.program;n.updateUBOMapping(_,A);const w=t.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function u(_){const x=h();_.__bindingPointIndex=x;const y=i.createBuffer(),A=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,R=y.length;w<R;w++){const I=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,b=I.length;E<b;E++){const L=I[E];if(d(L,w,E,A)===!0){const F=L.__offset,W=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let G=0;G<W.length;G++){const B=W[G],nt=v(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,F+q,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,q),q+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,y,A){const w=_.value,R=x+"_"+y;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{const I=A[R];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return A[R]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function m(_){const x=_.uniforms;let y=0;const A=16;for(let R=0,I=x.length;R<I;R++){const E=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,L=E.length;b<L;b++){const F=E[b],W=Array.isArray(F.value)?F.value:[F.value];for(let q=0,G=W.length;q<G;q++){const B=W[q],nt=v(B),V=y%A,et=V%nt.boundary,ft=V+et;y+=et,ft!==0&&A-ft<nt.storage&&(y+=A-ft),F.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=nt.storage}}}const w=y%A;return w>0&&(y+=A-w),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class m_{constructor(t={}){const{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=$e;let w=0,R=0,I=null,E=-1,b=null;const L=new Re,F=new Re;let W=null;const q=new vt(0);let G=0,B=e.width,nt=e.height,V=1,et=null,ft=null;const Mt=new Re(0,0,B,nt),Ht=new Re(0,0,B,nt);let ce=!1;const pe=new $l;let ne=!1,X=!1;const Q=new ae,xt=new D,Ft=new Re,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Oe(){return I===null?V:1}let P=n;function oe(S,N){return e.getContext(S,N)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ol}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",st,!1),P===null){const N="webgl2";if(P=oe(N,S),P===null)throw oe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Xt,zt,wt,Me,Tt,$t,Fe,Ce,T,M,k,K,tt,Y,Lt,ct,At,Ct,ot,gt,Bt,Pt,pt,qt;function U(){Xt=new wg(P),Xt.init(),Pt=new a_(P,Xt),zt=new _g(P,Xt,t,Pt),wt=new r_(P,Xt),zt.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Me=new Rg(P),Tt=new qv,$t=new o_(P,Xt,wt,Tt,zt,Pt,Me),Fe=new yg(y),Ce=new bg(y),T=new Up(P),pt=new gg(P,T),M=new Tg(P,T,Me,pt),k=new Pg(P,M,T,Me),ot=new Cg(P,zt,$t),ct=new xg(Tt),K=new Xv(y,Fe,Ce,Xt,zt,pt,ct),tt=new d_(y,Tt),Y=new $v,Lt=new t_(Xt),Ct=new mg(y,Fe,Ce,wt,k,d,l),At=new i_(y,k,zt),qt=new p_(P,Me,zt,wt),gt=new vg(P,Xt,Me),Bt=new Ag(P,Xt,Me),Me.programs=K.programs,y.capabilities=zt,y.extensions=Xt,y.properties=Tt,y.renderLists=Y,y.shadowMap=At,y.state=wt,y.info=Me}U();const at=new u_(y,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=Xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(B,nt,!1))},this.getSize=function(S){return S.set(B,nt)},this.setSize=function(S,N,z=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,nt=N,e.width=Math.floor(S*V),e.height=Math.floor(N*V),z===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(B*V,nt*V).floor()},this.setDrawingBufferSize=function(S,N,z){B=S,nt=N,V=z,e.width=Math.floor(S*z),e.height=Math.floor(N*z),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,N,z,H){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,N,z,H),wt.viewport(L.copy(Mt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Ht)},this.setScissor=function(S,N,z,H){S.isVector4?Ht.set(S.x,S.y,S.z,S.w):Ht.set(S,N,z,H),wt.scissor(F.copy(Ht).multiplyScalar(V).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(S){wt.setScissorTest(ce=S)},this.setOpaqueSort=function(S){et=S},this.setTransparentSort=function(S){ft=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,z=!0){let H=0;if(S){let O=!1;if(I!==null){const rt=I.texture.format;O=rt===Gl||rt===Hl||rt===Vl}if(O){const rt=I.texture.type,mt=rt===Vn||rt===qi||rt===hr||rt===ur||rt===kl||rt===Bl,St=Ct.getClearColor(),_t=Ct.getClearAlpha(),kt=St.r,Vt=St.g,Nt=St.b;mt?(m[0]=kt,m[1]=Vt,m[2]=Nt,m[3]=_t,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=kt,v[1]=Vt,v[2]=Nt,v[3]=_t,P.clearBufferiv(P.COLOR,0,v))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ct.dispose(),Y.dispose(),Lt.dispose(),Tt.dispose(),Fe.dispose(),Ce.dispose(),k.dispose(),pt.dispose(),qt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",Cn),at.removeEventListener("sessionend",dc),bi.stop()};function ht(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=Me.autoReset,N=At.enabled,z=At.autoUpdate,H=At.needsUpdate,O=At.type;U(),Me.autoReset=S,At.enabled=N,At.autoUpdate=z,At.needsUpdate=H,At.type=O}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function J(S){const N=S.target;N.removeEventListener("dispose",J),Et(N)}function Et(S){Wt(S),Tt.remove(S)}function Wt(S){const N=Tt.get(S).programs;N!==void 0&&(N.forEach(function(z){K.releaseProgram(z)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,z,H,O,rt){N===null&&(N=Rt);const mt=O.isMesh&&O.matrixWorld.determinant()<0,St=_f(S,N,z,H,O);wt.setMaterial(H,mt);let _t=z.index,kt=1;if(H.wireframe===!0){if(_t=M.getWireframeAttribute(z),_t===void 0)return;kt=2}const Vt=z.drawRange,Nt=z.attributes.position;let Qt=Vt.start*kt,he=(Vt.start+Vt.count)*kt;rt!==null&&(Qt=Math.max(Qt,rt.start*kt),he=Math.min(he,(rt.start+rt.count)*kt)),_t!==null?(Qt=Math.max(Qt,0),he=Math.min(he,_t.count)):Nt!=null&&(Qt=Math.max(Qt,0),he=Math.min(he,Nt.count));const Te=he-Qt;if(Te<0||Te===1/0)return;pt.setup(O,H,St,z,_t);let xe,me=gt;if(_t!==null&&(xe=T.get(_t),me=Bt,me.setIndex(xe)),O.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*Oe()),me.setMode(P.LINES)):me.setMode(P.TRIANGLES);else if(O.isLine){let Ot=H.linewidth;Ot===void 0&&(Ot=1),wt.setLineWidth(Ot*Oe()),O.isLineSegments?me.setMode(P.LINES):O.isLineLoop?me.setMode(P.LINE_LOOP):me.setMode(P.LINE_STRIP)}else O.isPoints?me.setMode(P.POINTS):O.isSprite&&me.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ot=O._multiDrawStarts,Ee=O._multiDrawCounts,se=O._multiDrawCount,tn=_t?T.get(_t).bytesPerElement:1,Zi=Tt.get(H).currentProgram.getUniforms();for(let en=0;en<se;en++)Zi.setValue(P,"_gl_DrawID",en),me.render(Ot[en]/tn,Ee[en])}else if(O.isInstancedMesh)me.renderInstances(Qt,Te,O.count);else if(z.isInstancedBufferGeometry){const Ot=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ee=Math.min(z.instanceCount,Ot);me.renderInstances(Qt,Te,Ee)}else me.render(Qt,Te)};function _e(S,N,z){S.transparent===!0&&S.side===Un&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,br(S,N,z),S.side=xi,S.needsUpdate=!0,br(S,N,z),S.side=Un):br(S,N,z)}this.compile=function(S,N,z=null){z===null&&(z=S),p=Lt.get(z),p.init(N),x.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const H=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const rt=O.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){const St=rt[mt];_e(St,z,O),H.add(St)}else _e(rt,z,O),H.add(rt)}),p=x.pop(),H},this.compileAsync=function(S,N,z=null){const H=this.compile(S,N,z);return new Promise(O=>{function rt(){if(H.forEach(function(mt){Tt.get(mt).currentProgram.isReady()&&H.delete(mt)}),H.size===0){O(S);return}setTimeout(rt,10)}Xt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let le=null;function Wn(S){le&&le(S)}function Cn(){bi.stop()}function dc(){bi.start()}const bi=new $u;bi.setAnimationLoop(Wn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(S){le=S,at.setAnimationLoop(S),S===null?bi.stop():bi.start()},at.addEventListener("sessionstart",Cn),at.addEventListener("sessionend",dc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,I),p=Lt.get(S,x.length),p.init(N),x.push(p),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),pe.setFromProjectionMatrix(Q,Bn,N.reversedDepth),X=this.localClippingEnabled,ne=ct.init(this.clippingPlanes,X),g=Y.get(S,_.length),g.init(),_.push(g),at.enabled===!0&&at.isPresenting===!0){const rt=y.xr.getDepthSensingMesh();rt!==null&&zo(rt,N,-1/0,y.sortObjects)}zo(S,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(et,ft),Zt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Zt&&Ct.addToRenderList(g,S),this.info.render.frame++,ne===!0&&ct.beginShadows();const z=p.state.shadowsArray;At.render(z,S,N),ne===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,O=g.transmissive;if(p.setupLights(),N.isArrayCamera){const rt=N.cameras;if(O.length>0)for(let mt=0,St=rt.length;mt<St;mt++){const _t=rt[mt];mc(H,O,S,_t)}Zt&&Ct.render(S);for(let mt=0,St=rt.length;mt<St;mt++){const _t=rt[mt];pc(g,S,_t,_t.viewport)}}else O.length>0&&mc(H,O,S,N),Zt&&Ct.render(S),pc(g,S,N);I!==null&&R===0&&($t.updateMultisampleRenderTarget(I),$t.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(y,S,N),pt.resetDefaultState(),E=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],ne===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function zo(S,N,z,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||pe.intersectsSprite(S)){H&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);const mt=k.update(S),St=S.material;St.visible&&g.push(S,mt,St,z,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||pe.intersectsObject(S))){const mt=k.update(S),St=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ft.copy(mt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(St)){const _t=mt.groups;for(let kt=0,Vt=_t.length;kt<Vt;kt++){const Nt=_t[kt],Qt=St[Nt.materialIndex];Qt&&Qt.visible&&g.push(S,mt,Qt,z,Ft.z,Nt)}}else St.visible&&g.push(S,mt,St,z,Ft.z,null)}}const rt=S.children;for(let mt=0,St=rt.length;mt<St;mt++)zo(rt[mt],N,z,H)}function pc(S,N,z,H){const O=S.opaque,rt=S.transmissive,mt=S.transparent;p.setupLightsView(z),ne===!0&&ct.setGlobalState(y.clippingPlanes,z),H&&wt.viewport(L.copy(H)),O.length>0&&Er(O,N,z),rt.length>0&&Er(rt,N,z),mt.length>0&&Er(mt,N,z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function mc(S,N,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Yi(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?yr:Vn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const rt=p.state.transmissionRenderTarget[H.id],mt=H.viewport||L;rt.setSize(mt.z*y.transmissionResolutionScale,mt.w*y.transmissionResolutionScale);const St=y.getRenderTarget(),_t=y.getActiveCubeFace(),kt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(q),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Ct.render(z);const Vt=y.toneMapping;y.toneMapping=vi;const Nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ne===!0&&ct.setGlobalState(y.clippingPlanes,H),Er(S,z,H),$t.updateMultisampleRenderTarget(rt),$t.updateRenderTargetMipmap(rt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let he=0,Te=N.length;he<Te;he++){const xe=N[he],me=xe.object,Ot=xe.geometry,Ee=xe.material,se=xe.group;if(Ee.side===Un&&me.layers.test(H.layers)){const tn=Ee.side;Ee.side=Je,Ee.needsUpdate=!0,gc(me,z,H,Ot,Ee,se),Ee.side=tn,Ee.needsUpdate=!0,Qt=!0}}Qt===!0&&($t.updateMultisampleRenderTarget(rt),$t.updateRenderTargetMipmap(rt))}y.setRenderTarget(St,_t,kt),y.setClearColor(q,G),Nt!==void 0&&(H.viewport=Nt),y.toneMapping=Vt}function Er(S,N,z){const H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,rt=S.length;O<rt;O++){const mt=S[O],St=mt.object,_t=mt.geometry,kt=mt.group;let Vt=mt.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),St.layers.test(z.layers)&&gc(St,N,z,_t,Vt,kt)}}function gc(S,N,z,H,O,rt){S.onBeforeRender(y,N,z,H,O,rt),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(y,N,z,H,S,rt),O.transparent===!0&&O.side===Un&&O.forceSinglePass===!1?(O.side=Je,O.needsUpdate=!0,y.renderBufferDirect(z,N,H,O,S,rt),O.side=xi,O.needsUpdate=!0,y.renderBufferDirect(z,N,H,O,S,rt),O.side=Un):y.renderBufferDirect(z,N,H,O,S,rt),S.onAfterRender(y,N,z,H,O,rt)}function br(S,N,z){N.isScene!==!0&&(N=Rt);const H=Tt.get(S),O=p.state.lights,rt=p.state.shadowsArray,mt=O.state.version,St=K.getParameters(S,O.state,rt,N,z),_t=K.getProgramCacheKey(St);let kt=H.programs;H.environment=S.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(S.isMeshStandardMaterial?Ce:Fe).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,kt===void 0&&(S.addEventListener("dispose",J),kt=new Map,H.programs=kt);let Vt=kt.get(_t);if(Vt!==void 0){if(H.currentProgram===Vt&&H.lightsStateVersion===mt)return _c(S,St),Vt}else St.uniforms=K.getUniforms(S),S.onBeforeCompile(St,y),Vt=K.acquireProgram(St,_t),kt.set(_t,Vt),H.uniforms=St.uniforms;const Nt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Nt.clippingPlanes=ct.uniform),_c(S,St),H.needsLights=yf(S),H.lightsStateVersion=mt,H.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Vt,H.uniformsList=null,Vt}function vc(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=fo.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function _c(S,N){const z=Tt.get(S);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function _f(S,N,z,H,O){N.isScene!==!0&&(N=Rt),$t.resetTextureUnits();const rt=N.fog,mt=H.isMeshStandardMaterial?N.environment:null,St=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ds,_t=(H.isMeshStandardMaterial?Ce:Fe).get(H.envMap||mt),kt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Vt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!z.morphAttributes.position,Qt=!!z.morphAttributes.normal,he=!!z.morphAttributes.color;let Te=vi;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Te=y.toneMapping);const xe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,me=xe!==void 0?xe.length:0,Ot=Tt.get(H),Ee=p.state.lights;if(ne===!0&&(X===!0||S!==b)){const We=S===b&&H.id===E;ct.setState(H,S,We)}let se=!1;H.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ee.state.version||Ot.outputColorSpace!==St||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==_t||H.fog===!0&&Ot.fog!==rt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==Vt||Ot.morphTargets!==Nt||Ot.morphNormals!==Qt||Ot.morphColors!==he||Ot.toneMapping!==Te||Ot.morphTargetsCount!==me)&&(se=!0):(se=!0,Ot.__version=H.version);let tn=Ot.currentProgram;se===!0&&(tn=br(H,N,O));let Zi=!1,en=!1,Vs=!1;const be=tn.getUniforms(),an=Ot.uniforms;if(wt.useProgram(tn.program)&&(Zi=!0,en=!0,Vs=!0),H.id!==E&&(E=H.id,en=!0),Zi||b!==S){wt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),be.setValue(P,"projectionMatrix",S.projectionMatrix),be.setValue(P,"viewMatrix",S.matrixWorldInverse);const Ze=be.map.cameraPosition;Ze!==void 0&&Ze.setValue(P,xt.setFromMatrixPosition(S.matrixWorld)),zt.logarithmicDepthBuffer&&be.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&be.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,en=!0,Vs=!0)}if(O.isSkinnedMesh){be.setOptional(P,O,"bindMatrix"),be.setOptional(P,O,"bindMatrixInverse");const We=O.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),be.setValue(P,"boneTexture",We.boneTexture,$t))}O.isBatchedMesh&&(be.setOptional(P,O,"batchingTexture"),be.setValue(P,"batchingTexture",O._matricesTexture,$t),be.setOptional(P,O,"batchingIdTexture"),be.setValue(P,"batchingIdTexture",O._indirectTexture,$t),be.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&be.setValue(P,"batchingColorTexture",O._colorsTexture,$t));const ln=z.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ot.update(O,z,tn),(en||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,be.setValue(P,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(an.envMap.value=_t,an.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(an.envMapIntensity.value=N.environmentIntensity),en&&(be.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&xf(an,Vs),rt&&H.fog===!0&&tt.refreshFogUniforms(an,rt),tt.refreshMaterialUniforms(an,H,V,nt,p.state.transmissionRenderTarget[S.id]),fo.upload(P,vc(Ot),an,$t)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fo.upload(P,vc(Ot),an,$t),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&be.setValue(P,"center",O.center),be.setValue(P,"modelViewMatrix",O.modelViewMatrix),be.setValue(P,"normalMatrix",O.normalMatrix),be.setValue(P,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const We=H.uniformsGroups;for(let Ze=0,Vo=We.length;Ze<Vo;Ze++){const wi=We[Ze];qt.update(wi,tn),qt.bind(wi,tn)}}return tn}function xf(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function yf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,N,z){const H=Tt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Tt.get(S.texture).__webglTexture=N,Tt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const z=Tt.get(S);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const Mf=P.createFramebuffer();this.setRenderTarget=function(S,N=0,z=0){I=S,w=N,R=z;let H=!0,O=null,rt=!1,mt=!1;if(S){const _t=Tt.get(S);if(_t.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(_t.__webglFramebuffer===void 0)$t.setupRenderTarget(S);else if(_t.__hasExternalTextures)$t.rebindTextures(S,Tt.get(S.texture).__webglTexture,Tt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Nt=S.depthTexture;if(_t.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(S.width!==Nt.image.width||S.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(S)}}const kt=S.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(mt=!0);const Vt=Tt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?O=Vt[N][z]:O=Vt[N],rt=!0):S.samples>0&&$t.useMultisampledRTT(S)===!1?O=Tt.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[z]:O=Vt,L.copy(S.viewport),F.copy(S.scissor),W=S.scissorTest}else L.copy(Mt).multiplyScalar(V).floor(),F.copy(Ht).multiplyScalar(V).floor(),W=ce;if(z!==0&&(O=Mf),wt.bindFramebuffer(P.FRAMEBUFFER,O)&&H&&wt.drawBuffers(S,O),wt.viewport(L),wt.scissor(F),wt.setScissorTest(W),rt){const _t=Tt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,z)}else if(mt){const _t=N;for(let kt=0;kt<S.textures.length;kt++){const Vt=Tt.get(S.textures[kt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+kt,Vt.__webglTexture,z,_t)}}else if(S!==null&&z!==0){const _t=Tt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,z)}E=-1},this.readRenderTargetPixels=function(S,N,z,H,O,rt,mt,St=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t){wt.bindFramebuffer(P.FRAMEBUFFER,_t);try{const kt=S.textures[St],Vt=kt.format,Nt=kt.type;if(!zt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&z>=0&&z<=S.height-O&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+St),P.readPixels(N,z,H,O,Pt.convert(Vt),Pt.convert(Nt),rt))}finally{const kt=I!==null?Tt.get(I).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(S,N,z,H,O,rt,mt,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t)if(N>=0&&N<=S.width-H&&z>=0&&z<=S.height-O){wt.bindFramebuffer(P.FRAMEBUFFER,_t);const kt=S.textures[St],Vt=kt.format,Nt=kt.type;if(!zt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Qt),P.bufferData(P.PIXEL_PACK_BUFFER,rt.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+St),P.readPixels(N,z,H,O,Pt.convert(Vt),Pt.convert(Nt),0);const he=I!==null?Tt.get(I).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,he);const Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await dd(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,rt),P.deleteBuffer(Qt),P.deleteSync(Te),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,z=0){const H=Math.pow(2,-z),O=Math.floor(S.image.width*H),rt=Math.floor(S.image.height*H),mt=N!==null?N.x:0,St=N!==null?N.y:0;$t.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,mt,St,O,rt),wt.unbindTexture()};const Sf=P.createFramebuffer(),Ef=P.createFramebuffer();this.copyTextureToTexture=function(S,N,z=null,H=null,O=0,rt=null){rt===null&&(O!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0):rt=0);let mt,St,_t,kt,Vt,Nt,Qt,he,Te;const xe=S.isCompressedTexture?S.mipmaps[rt]:S.image;if(z!==null)mt=z.max.x-z.min.x,St=z.max.y-z.min.y,_t=z.isBox3?z.max.z-z.min.z:1,kt=z.min.x,Vt=z.min.y,Nt=z.isBox3?z.min.z:0;else{const ln=Math.pow(2,-O);mt=Math.floor(xe.width*ln),St=Math.floor(xe.height*ln),S.isDataArrayTexture?_t=xe.depth:S.isData3DTexture?_t=Math.floor(xe.depth*ln):_t=1,kt=0,Vt=0,Nt=0}H!==null?(Qt=H.x,he=H.y,Te=H.z):(Qt=0,he=0,Te=0);const me=Pt.convert(N.format),Ot=Pt.convert(N.type);let Ee;N.isData3DTexture?($t.setTexture3D(N,0),Ee=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Ee=P.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Ee=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const se=P.getParameter(P.UNPACK_ROW_LENGTH),tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Zi=P.getParameter(P.UNPACK_SKIP_PIXELS),en=P.getParameter(P.UNPACK_SKIP_ROWS),Vs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nt);const be=S.isDataArrayTexture||S.isData3DTexture,an=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const ln=Tt.get(S),We=Tt.get(N),Ze=Tt.get(ln.__renderTarget),Vo=Tt.get(We.__renderTarget);wt.bindFramebuffer(P.READ_FRAMEBUFFER,Ze.__webglFramebuffer),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Vo.__webglFramebuffer);for(let wi=0;wi<_t;wi++)be&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.get(S).__webglTexture,O,Nt+wi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.get(N).__webglTexture,rt,Te+wi)),P.blitFramebuffer(kt,Vt,mt,St,Qt,he,mt,St,P.DEPTH_BUFFER_BIT,P.NEAREST);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||Tt.has(S)){const ln=Tt.get(S),We=Tt.get(N);wt.bindFramebuffer(P.READ_FRAMEBUFFER,Sf),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ef);for(let Ze=0;Ze<_t;Ze++)be?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,O,Nt+Ze):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,O),an?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.__webglTexture,rt,Te+Ze):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,We.__webglTexture,rt),O!==0?P.blitFramebuffer(kt,Vt,mt,St,Qt,he,mt,St,P.COLOR_BUFFER_BIT,P.NEAREST):an?P.copyTexSubImage3D(Ee,rt,Qt,he,Te+Ze,kt,Vt,mt,St):P.copyTexSubImage2D(Ee,rt,Qt,he,kt,Vt,mt,St);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else an?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Ee,rt,Qt,he,Te,mt,St,_t,me,Ot,xe.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ee,rt,Qt,he,Te,mt,St,_t,me,xe.data):P.texSubImage3D(Ee,rt,Qt,he,Te,mt,St,_t,me,Ot,xe):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,rt,Qt,he,mt,St,me,Ot,xe.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,rt,Qt,he,xe.width,xe.height,me,xe.data):P.texSubImage2D(P.TEXTURE_2D,rt,Qt,he,mt,St,me,Ot,xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,se),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Zi),P.pixelStorei(P.UNPACK_SKIP_ROWS,en),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vs),rt===0&&N.generateMipmaps&&P.generateMipmap(Ee),wt.unbindTexture()},this.initRenderTarget=function(S){Tt.get(S).__webglFramebuffer===void 0&&$t.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$t.setTextureCube(S,0):S.isData3DTexture?$t.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$t.setTexture2DArray(S,0):$t.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){w=0,R=0,I=null,wt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function ic(i,t=i.init,e=15e4){if(t[it.WON])return{verdict:"solved",moves:[],states:1};const n=new Set([_o(i,t)]),s=[t],r=[-1],o=[0];for(let a=0;a<s.length;a++){for(let l=0;l<4;l++){const c=zi(i,s[a],l);if(!c)continue;if(c[it.WON]){const h=[l];for(let f=a;r[f]>=0;f=r[f])h.push(o[f]);return{verdict:"solved",moves:h.reverse(),states:s.length}}const u=_o(i,c);n.has(u)||(n.add(u),s.push(c),r.push(a),o.push(l))}if(s.length>e)return{verdict:"unknown",moves:[],states:s.length};a>64&&(s[a-64]=null)}return{verdict:"impossible",moves:[],states:s.length}}function Qu(i,t,e=i.init){const n=[];let s=e,r="",o=0;const a=new Set,l=new Map,c=i.exit%i.w,u=i.exit/i.w|0,h=new Map;for(let d=0;d<i.n;d++)e[Gt+d]&&h.set(d,d);t.forEach((d,m)=>{const v=[],g=lr(i,s),p=zi(i,s,d,v);if(!p)return;const _=s[it.P]%i.w,x=s[it.P]/i.w|0;Math.abs(_+Ui[d]-c)+Math.abs(x+Ni[d]-u)>Math.abs(_-c)+Math.abs(x-u)&&o++;let y="";for(const w of v){if(w.k==="move"&&(w.who===0&&l.set(w.to,(l.get(w.to)??0)+1),a.add(w.to)),w.k==="obj"){const R=h.get(w.from)??-1;h.delete(w.from),w.fall||h.set(w.to,R),a.add(-1-R),a.add(w.to),(w.how==="push"||w.how==="pull")&&(y=w.how+R+d,y!==r&&n.push({at:m,kind:w.how,c:w.from,t:0}))}if(w.k==="use"&&(a.add(w.c),n.push({at:m,kind:"use",c:w.c,t:i.t[w.c]})),(w.k==="key"||w.k==="unlock")&&(a.add(w.c),n.push({at:m,kind:w.k,c:w.c,t:i.t[w.c]})),w.k==="tele"){if(a.add(w.from),a.add(w.to),w.who===2){const R=h.get(w.from)??-1;h.delete(w.from),h.set(w.to,R)}n.push({at:m,kind:"tele",c:w.from,t:C.TELE})}w.k==="ghost"&&n.push({at:m,kind:"echo",c:w.c,t:C.ECHO}),w.k==="win"&&n.push({at:m,kind:"exit",c:w.c,t:C.EXIT})}r=y;const A=lr(i,p);if(i.inputs.length&&A.some((w,R)=>w!==g[R])&&!v.some(w=>w.k==="use")){const w=i.inputs.find(R=>i.t[R]===C.PLATE&&A[i.a[R]]!==g[i.a[R]]);w!==void 0&&n.push({at:m,kind:"plate",c:w,t:C.PLATE})}s=p});let f=0;for(let d=0;d<i.n;d++){e[Gt+d]&&!a.has(-1-d)&&f++;const m=i.t[d];[C.PLATE,C.LEVER,C.TIMER,C.INVERTER,C.KEY,C.LOCK,C.PIVOT,C.TELE,C.ONEWAY,C.ECHO,C.CONV].includes(m)&&!a.has(d)&&f++}return{acts:n,back:o,unused:f,revisits:[...l.values()].reduce((d,m)=>d+m-1,0)}}function Q_(i,t){const e=Qu(i,t.moves),n=new Set(e.acts.map(o=>o.kind+o.t)).size,s=32-Math.clz32(t.states),r=e.acts.length*3+t.moves.length+e.back+s*3;return{moves:t.moves.length,states:t.states,acts:e.acts,kinds:n,back:e.back,unused:e.unused,difficulty:r<45?1:r<72?2:r<100?3:r<135?4:5}}const Mr=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},g_=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},sc=i=>i.map(t=>t.join(" ")),tf=i=>i==="."||i==="#"||i==="_"||i==="~"||i==="*",v_=(i,t)=>i.reduce((e,n)=>e+n.filter(s=>s===t||(t.startsWith("+")?s.includes(t):s.split("+")[0].replace(/[0-9!]/g,"").startsWith(t))).length,0);function Uh(i,t){let e;try{e=yn({rows:i})}catch{return null}const n=ic(e,e.init,t.limit);if(n.verdict!=="solved"||n.moves.length<3)return null;const s=Qu(e,n.moves),r=n.moves.length,o=new Set(s.acts.map(d=>d.kind+d.t)).size,a=i.reduce((d,m)=>d+Xi(m).filter(v=>!tf(v)&&v!=="@"&&v!=="E").length,0),l=Math.max(0,r-s.acts.length*4),c=32-Math.clz32(n.states);let u=0,h=0;for(const d of s.acts)u=Math.max(u,d.at-h),h=d.at;const f=s.acts.length*7+o*5+s.back*2+Math.min(r,t.max)+c*3-l*3-s.unused*16-Math.max(0,r-t.max)*14-Math.max(0,t.min-r)*4-Math.max(0,u-7)*4-Math.max(0,a-(t.maxEnt??12))*8;return{rows:i,score:t.rate?t.rate(i,n.moves,n.states,f):f,moves:n.moves,states:n.states}}function __(i,t,e){const n=i.map(l=>l.slice()),s=n.length,r=n[0].length,o=1+(e()*3|0),a=()=>[e()*s|0,e()*r|0];for(let l=0;l<o;l++){const[c,u]=a(),h=e(),f=n[c][u],d=f.includes("@")||f==="E";if(h<.42){const[m,v]=a();n[c][u]=n[m][v],n[m][v]=f}else h<.7?d||(n[c][u]=f==="."?"#":"."):d||(n[c][u]=t.palette[e()*t.palette.length|0])}return n}function x_(i,t){const e=Mr(i.seed);let n=Uh(i.base,i),s=n;if(!s)return null;const r=new Set;for(let o=0;o<i.steps;o++){t&&o%20===0&&t(o/i.steps);const a=__(s.rows.map(Xi),i,e),l=sc(a),c=l.join("/");if(r.has(c)||(r.add(c),i.keep&&Object.entries(i.keep).some(([f,d])=>v_(a,f)<d)))continue;const u=Uh(l,i);if(!u)continue;const h=Math.max(1,14-(o*16/i.steps|0));(u.score>=s.score||e()*h>s.score-u.score+1)&&(s=u),u.score>n.score&&(n=u),o%(i.steps>>2||1)===0&&(s=n)}return n&&ef(n)}function ef(i,t=6e4){const e=yn({rows:i.rows}),n=i.rows.flatMap(f=>Xi(f).map(li)),s=new Set,r=new Set([_o(e,e.init)]),o=[e.init];for(let f=0;f<o.length&&o.length<t;f++){const d=o[f];s.add(d[it.P]),d[it.E]!==255&&s.add(d[it.E]);for(let m=0;m<e.n;m++)d[Gt+m]&&s.add(m);for(let m=0;m<4;m++){const v=zi(e,d,m);if(!v)continue;if(v[it.WON]){s.add(v[it.P]);continue}const g=_o(e,v);r.has(g)||(r.add(g),o.push(v))}}if(o.length>=t)return i;for(let f=0;f<e.n;f++)!s.has(f)&&(e.t[f]===C.FLOOR||e.t[f]===C.ICE||e.t[f]===C.PIT&&!1)&&(n[f].t=C.WALL);const a=(f,d)=>f<0||d<0||f>=e.w||d>=e.h?C.VOID:n[d*e.w+f].t,l=n.map((f,d)=>{if(f.t!==C.WALL)return f;const m=d%e.w,v=d/e.w|0;for(let g=-1;g<2;g++)for(let p=-1;p<2;p++){const _=a(m+p,v+g);if(_!==C.WALL&&_!==C.VOID)return f}return{...f,t:C.VOID}}),c=Array.from({length:e.h},(f,d)=>l.slice(d*e.w,d*e.w+e.w).map(ao));for(;c.length&&c[0].every(f=>f==="_");)c.shift();for(;c.length&&c[c.length-1].every(f=>f==="_");)c.pop();for(;c[0].length&&c.every(f=>f[0]==="_");)c.forEach(f=>f.shift());for(;c[0].length&&c.every(f=>f[f.length-1]==="_");)c.forEach(f=>f.pop());const u=sc(c),h=ic(yn({rows:u}),void 0,t);return h.verdict==="solved"&&h.moves.length===i.moves.length?{...i,rows:u,moves:h.moves,states:h.states}:i}function y_(i,t=2e4,e=""){let n=i;for(let s=0;s<i.rows.length;s++)for(let r=0;r<Xi(i.rows[s]).length;r++){const o=n.rows.map(Xi),a=o[s]?.[r];if(!(!a||tf(a)||a.includes("@")||a==="E"||/^t\d/.test(a)||e&&e.includes(a[0])&&!a.includes("+")))for(const l of a.includes("+")?[a.split("+")[0]]:[".","#"]){o[s][r]=l;const c=sc(o);let u;try{u=yn({rows:c})}catch{continue}const h=ic(u,void 0,t);if(h.verdict==="solved"&&h.moves.length>=n.moves.length){n={...n,rows:c,moves:h.moves,states:h.states};break}}}return ef(n)}const Nh=[{world:1,base:[". . . . # .",". .+b . Pr # .",". . . . Dr .","@ . . . # E",". . .+b . # .",". . . . # ."],palette:[".","#",".+b","Pr","Dr","~","Lb","Db"],keep:{P:1,D:1}},{world:2,base:["K . . . # .",". .+b . Pr # .",". . . Dr X .","@ . . . # E",". . .+b . # .",". . . . # ."],palette:[".","#",".+b","Pr","Dr","K","X","Pb","Db"],keep:{K:1,X:1,P:1}},{world:3,base:[". f . . # .",". .+b . f . .",". . ~ . # f","@ f . . # E",". . .+b . ~ .",". f . . # ."],palette:[".","#","f","f",".+b","~",">","<","^","v"],keep:{f:3}},{world:4,base:[". . * * * .","* .+b * * * .","* * # * . *","@ * * * . .","* * *+b * # E",". * * * # ."],palette:[".","#","*","*","*+b","Pr","Dr"],keep:{"*":8}},{world:5,base:[". . . . # .",". .+b . Pr # .",". . . . cvr .","@ . . . . .",". . .+b . # E",". . . . # ."],palette:[".","#",".+b","Pr","Dr","c>r","c<r","c^r","cvr","c>","cv"],keep:{c:2,P:1}},{world:6,base:[". t1 . . # .",". .+b . . # t1",". . . Pr # .","@ . . . # Dr",". . .+b . # E",". t2 . t2 # ."],palette:[".","#",".+b","Pr","Dr","~","f"],keep:{t:4,P:1}},{world:8,base:[". . . I # .",". .+b . Pr # .",". . . Dr . .","@ . . . # Dr!",". . .+b . # E",". . . . # ."],palette:[".","#",".+b","Pr","Dr","Dr!","I","Br"],keep:{I:1,D:2}}];function tx(i,t){const e=g_("retour-"+i),n=Nh[e%Nh.length];let s=null;for(let r=0;r<5&&(r<2||!s||s.score<150);r++){const o=x_({seed:e+r*7919,base:n.base,palette:n.palette,keep:n.keep,steps:420,limit:2500,min:14,max:34,maxEnt:9},a=>t?.((r+a)/5));o&&(!s||o.score>s.score)&&(s=o)}return s&&{world:n.world,...y_(s,3e3)}}const Zs=new D;function hn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Zs.copy(t),Zs[n]=0,Zs.normalize();const c=.5*o/(o+a),u=1-Zs.angleTo(i)/l;return Math.sign(Zs[e])===1?u*c:a/(o+a)+c+c*(1-u)}class rc extends Si{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,u=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,v=new D,g=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[_+0]=hn(v,c,"z","y",r,n),d[_+1]=1-hn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[_+0]=1-hn(v,c,"z","y",r,n),d[_+1]=1-hn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[_+0]=1-hn(v,c,"x","z",r,t),d[_+1]=hn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-hn(v,c,"x","z",r,t),d[_+1]=1-hn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-hn(v,c,"x","y",r,t),d[_+1]=1-hn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[_+0]=hn(v,c,"x","y",r,t),d[_+1]=1-hn(v,c,"y","x",r,e);break}}static fromJSON(t){return new rc(t.width,t.height,t.depth,t.segments,t.radius)}}function nf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Oh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const m=Oh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Oh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Le(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){const v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const Fh=new Map,kh=new Map,Us=new Set,Ei=(i,t)=>{let e=Fh.get(i);return e||(Fh.set(i,e=t()),Us.add(e)),e},It=(i,t,e,n=.04)=>Ei(`b${i},${t},${e},${n}`,()=>new rc(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01))),ye=(i,t,e,n=20)=>Ei(`c${i},${t},${e},${n}`,()=>new ks(i,t,e,n)),mn=(i,t=18)=>Ei(`s${i},${t}`,()=>new Bs(i,t,Math.max(6,t*.7|0))),Ke=(i,t,e=Math.PI*2,n=28)=>Ei(`t${i},${t},${e},${n}`,()=>new ec(i,t,8,n,e)),M_=(i,t)=>Ei(`p${i},${t}`,()=>new Ki(i,t)),di=(i,t=0)=>Ei(`o${i},${t}`,()=>new Ql(i,t)),jn=(i,t)=>Ei(`g${i},${t}`,()=>(i===0?new Ao(t*.42,t*.86,28):i===1?new mr(t*1.08,3,Math.PI/2):i===2?new mr(t*1.05,4,Math.PI/4):new Ao(t*.5,t*1.12,4)).rotateX(-Math.PI/2)),sf=i=>Ei("v"+i,()=>{const t=new Vu;return t.moveTo(-.5*i,-.28*i),t.lineTo(0,.22*i),t.lineTo(.5*i,-.28*i),t.lineTo(.5*i,.02*i),t.lineTo(0,.52*i),t.lineTo(-.5*i,.02*i),t.closePath(),new tc(t).rotateX(-Math.PI/2)});function Ut(i,{r:t=.55,m:e=0,e:n=0,o:s=1}={}){const r=[i,t,e,n,s].join();let o=kh.get(r);return o||(o=new _i({color:i,roughness:t,metalness:e,transparent:s<1,opacity:s}),n&&(o.emissive=new vt(i),o.emissiveIntensity=n),kh.set(r,o),Us.add(o)),o}function $(i,t,e=0,n=0,s=0,r=!0){const o=new Ie(i,t);return o.position.set(e,n,s),o.castShadow=r,o.receiveShadow=!0,o}class Qs{constructor(t=Mr(3)){this.rnd=t,this.parts=[]}add(t,e,n,s,r=0,o=-1){let a=t.clone();if(!a.index){const x=a.attributes.position.count;a.setIndex([...Array(x).keys()])}a.applyMatrix4(e),a.computeBoundingBox();const l=a.attributes.position,c=a.boundingBox,u=l.count,h=new Float32Array(u*3),f=new Float32Array(u).fill(r),d=new Float32Array(u*2),m=a.attributes.uv,v=new vt,g=o<0?this.rnd()*4|0:o,p=a.attributes.normal;for(let x=0;x<u;x++){const y=p.getY(x)>.5?g:0;v.copy(s).lerp(n,(l.getY(x)-c.min.y)/(c.max.y-c.min.y||1)),h.set([v.r,v.g,v.b],x*3),d[x*2]=((m?.getX(x)??0)*.98+.01+(y&1))/2,d[x*2+1]=((m?.getY(x)??0)*.98+.01+(y>>1))/2}const _=new Se;_.setIndex(a.index),_.setAttribute("position",l),_.setAttribute("normal",a.attributes.normal),_.setAttribute("uv",new Le(d,2)),_.setAttribute("color",new Le(h,3)),_.setAttribute("aDelay",new Le(f,1)),this.parts.push(_)}build(t){if(!this.parts.length)return null;const e=nf(this.parts);this.parts.forEach(s=>s.dispose()),this.parts=[];const n=new Ie(e,t);return n.castShadow=n.receiveShadow=!0,n}}const ze=(i,t,e,n=1,s=1,r=1,o=0,a=0,l=0)=>new ae().compose(new D(i,t,e),new Fs().setFromEuler(new Rn(a,o,l)),new D(n,s,r)),Bh=new Map;function Sr(i,t=""){let e=0;const n=new Map;for(const r of i.children){const o=r;if(!o.isMesh){r.isSprite||Sr(r,t&&t+"/"+e++);continue}if(o.userData.solo||o.children.length)continue;const a=o.material,l=a.uuid+ +o.castShadow+ +o.receiveShadow+o.renderOrder;n.set(l,[...n.get(l)??[],o])}let s=0;for(const r of n.values()){if(r.length<2)continue;const o=t&&`${t}#${s++}:${r.length}`;let a=o?Bh.get(o):void 0;const l=a?[]:r.map(u=>{u.updateMatrix();const h=u.geometry,f=new Se;for(const d of["position","normal","uv"])f.setAttribute(d,h.attributes[d].clone());if(f.setIndex(h.index?Array.from(h.index.array):Array.from({length:h.attributes.position.count},(d,m)=>m)),f.applyMatrix4(u.matrix),u.matrix.determinant()<0){const d=f.index;for(let m=0;m<d.count;m+=3){const v=d.getX(m);d.setX(m,d.getX(m+2)),d.setX(m+2,v)}}return f});a||(a=nf(l),o&&(Bh.set(o,a),Us.add(a)));const c=new Ie(a,r[0].material);c.castShadow=r[0].castShadow,c.receiveShadow=r[0].receiveShadow,c.renderOrder=r[0].renderOrder,l.forEach(u=>u.dispose());for(const u of r)u.removeFromParent(),Us.has(u.geometry)||u.geometry.dispose();i.add(c)}return i}const Dn=i=>(i.userData.solo=1,i);function zh(i){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),n=Mr(i.length*77+i.charCodeAt(0)),s=256,r=(a,l,c)=>{e.strokeStyle=c,e.lineWidth=l,e.lineJoin=e.lineCap="round",e.beginPath(),a.forEach(([u,h],f)=>f?e.lineTo(u,h):e.moveTo(u,h)),e.stroke()};for(let a=0;a<4;a++){e.save(),e.translate((a&1)*s,(a>>1)*s),e.beginPath(),e.rect(0,0,s,s),e.clip(),e.fillStyle="#e4e4e4",e.fillRect(0,0,s,s);for(let d=0;d<26;d++){const m=n()*s,v=n()*s,g=20+n()*80,p=e.createRadialGradient(m,v,0,m,v,g),_=n()<.5;p.addColorStop(0,_?"rgba(90,90,90,.13)":"rgba(255,255,255,.2)"),p.addColorStop(1,"rgba(128,128,128,0)"),e.fillStyle=p,e.fillRect(0,0,s,s)}const l=d=>{for(let m=0;m<d;m++){let v=n()*s,g=n()*s,p=n()*6.3;const _=[[v,g]];for(let x=0;x<7;x++)p+=(n()-.5)*1.4,v+=Math.cos(p)*16,g+=Math.sin(p)*16,_.push([v,g]);r(_,2.4,"rgba(50,50,50,.45)"),r(_.map(x=>[x[0]+1.5,x[1]+2]),1.4,"rgba(255,255,255,.4)")}},c=(d,m)=>{for(let v=0;v<d;v++)e.fillStyle=n()<.6?`rgba(40,40,40,${m*n()})`:`rgba(255,255,255,${m*n()})`,e.beginPath(),e.arc(n()*s,n()*s,.8+n()*2.4,0,7),e.fill()},u=(d,m=5)=>{e.lineWidth=m,e.strokeStyle="rgba(45,45,45,.6)",e.beginPath(),d(),e.stroke(),e.save(),e.translate(1.5,2.5),e.lineWidth=m*.4,e.strokeStyle="rgba(255,255,255,.55)",e.beginPath(),d(),e.stroke(),e.restore()},h=s/2;if(i==="stone"&&(c(260,.35),l(a===0?0:2),a===3&&u(()=>{e.arc(h,h,62,.4,5.6)})),i==="brick"&&(c(300,.4),a&&(u(()=>{e.moveTo(0,h+(a-2)*14),e.lineTo(s,h+(a-2)*14)}),u(()=>{const d=a===1?90:168;e.moveTo(d,0),e.lineTo(d,h),e.moveTo(s-d+20,h),e.lineTo(s-d+20,s)})),l(1)),i==="glyph"&&(c(200,.3),a===1&&u(()=>e.rect(44,44,168,168)),a===2&&u(()=>{e.moveTo(60,60),e.lineTo(196,60),e.lineTo(196,196),e.lineTo(96,196),e.lineTo(96,104),e.lineTo(152,104),e.lineTo(152,152)}),a===3&&u(()=>{e.moveTo(h,44),e.lineTo(212,h),e.lineTo(h,212),e.lineTo(44,h),e.closePath()}),l(1)),i==="ice"){for(let d=0;d<9;d++){const m=n()*s,v=n()*s;r([[m,v],[m+40+n()*60,v-30-n()*60]],1+n()*5,"rgba(255,255,255,.5)")}l(1),c(60,.3)}if(i==="metal"){if(a&1)for(let d=0;d<8;d++)for(let m=0;m<8;m++)e.save(),e.translate(16+m*32,16+d*32),e.rotate(m+d&1?.8:-.8),e.fillStyle="rgba(60,60,60,.5)",e.fillRect(-9,-2,20,7),e.fillStyle="rgba(255,255,255,.75)",e.fillRect(-10,-3,20,5),e.restore();else{u(()=>e.rect(26,26,204,204),4);for(const[d,m]of[[26,26],[230,26],[26,230],[230,230]])e.fillStyle="#777",e.beginPath(),e.arc(d,m+2,9,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(d,m,7,0,7),e.fill()}for(let d=0;d<30;d++){const m=n()*s,v=n()*s;r([[m,v],[m+n()*50-25,v+n()*14]],1,"rgba(60,60,60,.3)")}c(120,.3)}if(i==="circuit"){for(let d=0;d<4;d++){let m=24+n()*200&-16,v=24+n()*200&-16;const g=[[m,v]];for(let p=0;p<4;p++)p&1?m+=(n()<.5?-1:1)*48:v+=(n()<.5?-1:1)*48,g.push([m,v]);r(g,5,"rgba(255,255,255,.95)"),e.fillStyle="#fff",e.beginPath(),e.arc(m,v,8,0,7),e.fill()}u(()=>e.rect(10,10,236,236),3)}if(i==="marble"){for(let d=0;d<5;d++){let m=n()*s,v=0;const g=[[m,v]];for(;v<s;)m+=(n()-.45)*50,v+=22,g.push([m,v]);r(g,1+n()*5,"rgba(120,115,130,.28)")}a===2&&u(()=>{e.moveTo(h,40),e.lineTo(216,h),e.lineTo(h,216),e.lineTo(40,h),e.closePath()},3)}if(i==="split"&&(c(90,.2),a===1&&(e.fillStyle="rgba(60,60,60,.55)",e.beginPath(),e.moveTo(0,0),e.lineTo(s,s),e.lineTo(0,s),e.fill()),a===2&&u(()=>e.arc(h,h,70,0,7),4)),i==="mist"){c(80,.25);for(let d=1;d<=a;d++)u(()=>e.arc(h,h,30*d,.3*d,5.9),3)}i==="inlay"&&(c(200,.35),l(1),a&1&&(e.lineWidth=7,e.strokeStyle="#fff",e.strokeRect(38,38,180,180),e.lineWidth=3,e.strokeRect(56,56,144,144)));const f=e.createLinearGradient(0,0,0,s);f.addColorStop(0,"rgba(255,255,255,.35)"),f.addColorStop(.08,"rgba(255,255,255,0)"),f.addColorStop(.92,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,.25)"),e.fillStyle=f,e.fillRect(0,0,s,s),e.restore()}const o=new To(t);return o.colorSpace=$e,o.anisotropy=4,o}const Ta={};function Fo(i,t,e){if(Ta[i])return Ta[i];const n=document.createElement("canvas");n.width=n.height=t,e(n.getContext("2d"),t);const s=new To(n);return s.colorSpace=$e,Ta[i]=s}const oc=()=>Fo("glow",128,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(.6,"rgba(255,255,255,.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),S_=()=>Fo("shaft",128,(i,t)=>{const e=i.createLinearGradient(0,0,0,t);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(1,"rgba(255,255,255,.85)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),E_=()=>{const i=Fo("belt",128,(t,e)=>{t.fillStyle="#3a3a40",t.fillRect(0,0,e,e);for(let n=0;n<8;n++)t.fillStyle=n&1?"#33333a":"#45454d",t.fillRect(0,n*16,e,14);t.strokeStyle="#fff",t.lineWidth=15,t.lineJoin="miter",t.beginPath(),t.moveTo(26,84),t.lineTo(64,46),t.lineTo(102,84),t.stroke()});return i.wrapS=i.wrapT=xo,i},Vh=i=>Fo("n"+i,128,(t,e)=>{t.font="700 92px Philosopher, serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.strokeStyle="rgba(10,12,18,.85)",t.strokeText(""+i,e/2,e/2+4),t.fillStyle="#fff",t.fillText(""+i,e/2,e/2+4)}),fn=[{id:"oko",stars:0,cloak:"#d3332b",trim:"#f6d58a",eye:"#ffe9a6",hat:"none"},{id:"mousse",stars:8,cloak:"#4f8f55",trim:"#d9e88a",eye:"#eaffb0",hat:"leaf"},{id:"givre",stars:18,cloak:"#dcecf7",trim:"#4aa3d8",eye:"#7fe7ff",hat:"horns"},{id:"rouille",stars:28,cloak:"#b8683a",trim:"#5b5f66",eye:"#ffb45c",hat:"antenna",metal:!0},{id:"nuit",stars:40,cloak:"#2b3566",trim:"#c5cbff",eye:"#cfd6ff",hat:"moon"},{id:"braise",stars:52,cloak:"#2a2427",trim:"#ff7a2e",eye:"#ff9a4a",hat:"hatch"},{id:"porcelaine",stars:66,cloak:"#f7f3ea",trim:"#d9a441",eye:"#ffd36e",hat:"halo"},{id:"royal",stars:80,cloak:"#d8a531",trim:"#fff3c9",eye:"#ffffff",hat:"crown",metal:!0}];class Aa{constructor(t,e=!1){this.g=new ie,this.body=new ie,this.key=new ie,this.feet=[],this.tail=[],this.face=Math.PI*0,this.yaw=0,this.wind=0,this.hop=0,this.squash=0,this.blink=2,this.look=0,this.tp=[],this.last=new D;const n=(_,x={})=>e?Ut("#8dffdc",{r:.3,e:.55,o:.42}):Ut(_,x),s=!e,r=n(t.cloak,t.metal?{r:.32,m:.7}:{r:.8}),o=n(t.trim,t.metal?{r:.3,m:.8}:{r:.45,m:.25}),a=e?Ut("#0b2b2a",{o:.6}):Ut("#17141c",{r:.4}),l=_=>new Zl(_.map(x=>new ut(x[0],x[1])),24);this.body.add($(l([[0,.07],[.235,.07],[.262,.1],[.25,.2],[.215,.33],[.17,.43],[.1,.47],[0,.48]]),r,0,0,0,s)),this.body.add($(Ke(.248,.022),o,0,.115,0,s)).children[1].rotation.x=Math.PI/2;const c=new ie;c.position.set(0,.56,0),c.rotation.x=-.5,c.scale.setScalar(1.16),this.body.add(c);const u=$(new Bs(.225,32,24),r,0,0,0,s);u.scale.set(1,.98,1),c.add(u);const h=$(new ws(.12,.2,16),r,0,.15,-.13,s);h.rotation.x=-.8,c.add(h);const f=$(mn(.182,40),a,0,-.01,.062,!1);f.scale.set(1,.94,1),c.add(f);const d=$(Ke(.168,.024,Math.PI*2,40),o,0,-.005,.125,s);d.scale.y=.95,c.add(d),this.eye=$(mn(.092,32),e?Ut("#eafff8",{e:1.2}):Ut(t.eye,{e:1.5}),0,0,.2,!1),this.eye.scale.set(1,1.12,.55),c.add(Dn(this.eye));const m=$(mn(.038,12),a,0,0,.085,!1);m.scale.z=.5,this.eye.add(m),this.glow=new Yl(new No({map:oc(),color:e?"#8dffdc":t.eye,blending:yi,depthWrite:!1,opacity:.4,transparent:!0})),this.glow.scale.setScalar(.6),this.glow.position.set(0,0,.27),c.add(this.glow);for(const _ of[-.095,.095]){const x=$(mn(.07,12),a,_,.05,.04,s);x.scale.set(1,.75,1.35),this.feet.push(Dn(x)),this.g.add(x)}const v=$(ye(.022,.022,.14,10),o,0,0,-.07,s);v.rotation.x=Math.PI/2,this.key.add(v);for(const _ of[-.065,.065])this.key.add($(Ke(.055,.02,Math.PI*2,16),o,_,0,-.15,s));this.key.position.set(0,.33,-.2),this.body.add(this.key);const g=t.hat,p=new ie;if(p.position.set(0,.2,-.03),p.rotation.x=.3,c.add(p),!e){if(g==="leaf")for(const _ of[-1,1]){const x=$(mn(.09,12),Ut("#9ccc4e",{r:.6}),_*.08,.09,0);x.scale.set(1,.22,.5),x.rotation.z=_*.5,p.add(x)}if(g==="crown"){p.add($(new ks(.13,.115,.09,5,1,!0),new _i({color:t.trim,metalness:.8,roughness:.25,side:2}),0,.06,0));for(let _=0;_<5;_++)p.add($(mn(.028,8),Ut("#ff4f6d",{e:.5}),Math.sin(_*1.2566)*.13,.13,Math.cos(_*1.2566)*.13))}if(g==="horns")for(const _ of[-1,1]){const x=$(new ws(.045,.2,6),Ut("#9fe6ff",{r:.15,e:.25}),_*.13,.05,.02);x.rotation.z=-_*.45,p.add(x)}if(g==="halo"){const _=$(Ke(.17,.018),Ut("#ffd36e",{e:1.2}),0,.17,0,!1);_.rotation.x=Math.PI/2,p.add(_)}if(g==="antenna"&&p.add($(ye(.012,.012,.2,6),o,0,.1,0),$(mn(.04,10),Ut("#ff9a3c",{e:1.4}),0,.21,0)),g==="hatch")for(let _=0;_<3;_++){const x=$(new ws(.04-_*.006,.15-_*.03,5),Ut("#ff7a2e",{e:.9}),0,.06-_*.05,.04-_*.1);x.rotation.x=-_*.5,p.add(x)}if(g==="moon"){const _=$(Ke(.085,.024,Math.PI*1.25,20),Ut("#f1ecc8",{e:.7}),0,.15,0);_.rotation.z=-.6,p.add(_)}}Sr(this.body),this.g.add(this.body);for(let _=0;_<6;_++){const x=$(It(.12-_*.012,.03,.1,.012),o,0,0,0,s);this.tail.push(x),this.tp.push(new D)}}attach(t){t.add(this.g,...this.tail)}detach(){this.g.removeFromParent(),this.tail.forEach(t=>t.removeFromParent())}show(t){this.g.visible=t,this.tail.forEach(e=>e.visible=t)}turn(t){this.face=[Math.PI,Math.PI/2,0,-Math.PI/2][t]}tick(t,e){let n=this.face-this.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),this.yaw+=n*Math.min(1,e*18),this.g.rotation.y=this.yaw,this.squash*=Math.exp(-e*9);const s=Math.sin(t*2.4)*.012,r=this.squash;this.body.scale.set(1+r*.35-s*.5,1-r*.5+s,1+r*.35-s*.5),this.body.position.y=this.hop,this.feet.forEach((c,u)=>{c.position.y=.05+this.hop*.75,c.position.z=.04+(this.hop>.01?Math.sin(this.hop*14+u*3)*.06:0)}),this.wind*=Math.exp(-e*2.6),this.key.rotation.z+=(this.wind*9+.25)*e,this.blink-=e,this.blink<0&&(this.blink=2+Math.random()*3.5);const o=this.blink<.12?.12:1;this.eye.scale.y=1.12*o,this.glow.material.opacity=.32*o+Math.sin(t*3)*.05,this.eye.position.x=Math.sin(t*.7)*.018;const a=new D(0,.42+this.hop,-.2).applyAxisAngle(new D(0,1,0),this.yaw).add(this.g.position),l=new D(-Math.sin(this.yaw),0,-Math.cos(this.yaw));this.last.distanceToSquared(this.g.position)>4&&this.tp.forEach((c,u)=>c.copy(a).addScaledVector(l,u*.08)),this.last.copy(this.g.position),this.tp.forEach((c,u)=>{const h=u?this.tp[u-1]:a,f=h.clone().addScaledVector(l,u?.085:0);f.y-=u?.035:0,f.x+=Math.sin(t*3.4-u*.8)*.012*u,c.lerp(f,u?1-Math.exp(-e*16):1),c.y=Math.max(c.y,this.g.position.y+.04);const d=this.tail[u];d.position.copy(c),d.lookAt(h.x,h.y,h.z+1e-4)})}}const Hh=[0,2,4,7,9],Gh=[0,3,5,7,10],Wh=[0,2,3,7,9],Xh=[0,4,6,7,11],b_=[0,1,5,7,8],w_=[0,2,3,7,8],ys=[{sky:["#10293a","#2c5f6b","#f0a36b"],fog:"#28505e",floor:"#b9c4b4",floor2:"#a2b3a8",wall:"#3f6468",wallTop:"#5d8a88",rock:"#4c6468",trim:"#ffc07a",sun:"#ffd9a8",sunI:3.1,amb:"#a8d4dc",ground:"#3b4a4a",ambI:1.25,pattern:"stone",rough:.85,metal:0,bump:2.2,mote:"#ffe0b0",props:"ruin",scale:Hh,root:50},{sky:["#0d2a22","#2d6146","#e9d07e"],fog:"#2a5340",floor:"#d8bf8c",floor2:"#c6a972",wall:"#6b4a2c",wallTop:"#94683a",rock:"#6b5638",trim:"#9be07a",sun:"#fff0c4",sunI:3.2,amb:"#b9dcb0",ground:"#4a4426",ambI:1.15,pattern:"brick",rough:.9,metal:0,bump:2.6,mote:"#e8ff9f",props:"ruin",scale:Wh,root:48},{sky:["#2a0f1c","#7c2f36","#ffb07a"],fog:"#632a33",floor:"#e2a184",floor2:"#cf8568",wall:"#6e2c2a",wallTop:"#94403a",rock:"#5d2d2c",trim:"#ffd36e",sun:"#ffd0a0",sunI:3.1,amb:"#e8a59b",ground:"#4c2020",ambI:1.15,pattern:"glyph",rough:.85,metal:0,bump:2.4,mote:"#ffc79a",props:"arch",scale:b_,root:50},{sky:["#071a35","#1d5680","#8ff0e6"],fog:"#1d4c72",floor:"#f1ece4",floor2:"#ddd9d6",wall:"#2c5078",wallTop:"#3f709c",rock:"#33597c",trim:"#a8fff2",sun:"#dff3ff",sunI:2.9,amb:"#8fc4ee",ground:"#23425e",ambI:1.3,pattern:"ice",rough:.45,metal:.05,bump:1.2,mote:"#ffffff",props:"crystal",ice:!0,scale:Xh,root:52},{sky:["#17130f","#4a3a2c","#ff8a3a"],fog:"#3c3026",floor:"#8f8a82",floor2:"#7f7a74",wall:"#5a4a3e",wallTop:"#8a5f3e",rock:"#3a322c",trim:"#ff9a3c",sun:"#ffd2a0",sunI:3,amb:"#b0a598",ground:"#33271d",ambI:1.15,pattern:"metal",rough:.5,metal:.55,bump:2,mote:"#ffb060",props:"gear",scale:Gh,root:45},{sky:["#050c14","#0c3a48","#21e6c1"],fog:"#0b303c",floor:"#2f4f5e",floor2:"#264451",wall:"#1d6470",wallTop:"#3f9c9c",rock:"#0f2630",trim:"#3cf5d0",sun:"#c8fff4",sunI:2.7,amb:"#5fb6c4",ground:"#0c2028",ambI:1.35,pattern:"circuit",rough:.4,metal:.4,bump:1.4,mote:"#5cffe0",props:"cube",scale:Xh,root:47},{sky:["#34405c","#a9adbb","#fff3d6"],fog:"#b4b6c2",floor:"#f3eee4",floor2:"#ddd6ca",wall:"#8d7a58",wallTop:"#c2a468",rock:"#9b95a0",trim:"#e0a93a",sun:"#fff6e0",sunI:2.8,amb:"#dfe6f5",ground:"#8a8078",ambI:1.2,pattern:"marble",rough:.25,metal:.05,bump:.5,mote:"#fff2c8",props:"prism",scale:Hh,root:53,light:!0},{sky:["#5e1218","#c93f38","#f6d9cc"],fog:"#b43a35",floor:"#f1ebe2",floor2:"#cfc6be",wall:"#26222a",wallTop:"#4a4450",rock:"#5e1a1e",trim:"#ff5a4a",sun:"#ffffff",sunI:2.8,amb:"#ffc9c0",ground:"#501818",ambI:1.2,pattern:"split",rough:.5,metal:.05,bump:.8,mote:"#ffffff",props:"cube",scale:w_,root:49,light:!0},{sky:["#0f1530","#3d4f7c","#9fe8d8"],fog:"#34456c",floor:"#a9b4d0",floor2:"#97a3c4",wall:"#36447a",wallTop:"#4d5fa0",rock:"#36426a",trim:"#8dffdc",sun:"#dfe6ff",sunI:2.7,amb:"#9fb2ea",ground:"#2b3560",ambI:1.35,pattern:"mist",rough:.7,metal:0,bump:1.6,mote:"#a8ffe6",props:"arch",scale:Gh,root:50},{sky:["#060608","#2a2018","#ffcf5a"],fog:"#241c16",floor:"#837b6e",floor2:"#716a5f",wall:"#1d1a1c",wallTop:"#332c27",rock:"#1b1816",trim:"#ffd35c",sun:"#ffe9b8",sunI:3.3,amb:"#a89a88",ground:"#241a10",ambI:1.25,pattern:"inlay",rough:.4,metal:.3,bump:1.6,mote:"#ffdf8a",props:"gear",scale:Wh,root:43}],Ts=["#ff4f43","#2f9bff","#ffc52e","#37d67a"],Rl=["#ff3fc4","#8dff2e","#ffffff","#ff8a1f"],te=Math.PI,un=()=>Ut("#2c2d36",{r:.45,m:.5}),io=()=>Ut("#8d919c",{r:.35,m:.75}),Ye=()=>Ut("#f2c14e",{r:.28,m:.75}),wn=(i,t,e=.6)=>{const n=new Yl(new No({map:oc(),color:i,blending:yi,depthWrite:!1,transparent:!0,opacity:e}));return n.scale.setScalar(t),n},_s=i=>new _i({color:i,emissive:i,emissiveIntensity:.25,roughness:.4}),po=(i,t,e=.9,n=.07,s=.05,r=0)=>{for(const[o,a,l]of[[0,-1,0],[0,1,0],[-1,0,1],[1,0,1]]){const c=$(It(l?n:e,s,l?e:n,.02),t,o*(e-n)/2,r,a*(e-n)/2,!1);i.add(c)}};function Cl(i,t,e=.85){const n=new vt(t.rock).lerp(new vt(t.floor),.3),s=new vt("#05060a"),r=new Si(.94,e,.94);r.scale(-1,1,1);const o=r.attributes.position,a=[];for(let c=0;c<o.count;c++){const u=s.clone().lerp(n,o.getY(c)>0?1:0);a.push(u.r,u.g,u.b)}r.setAttribute("color",new ee(a,3));const l=Array.from(r.index.array);r.setIndex([...l.slice(0,12),...l.slice(18)]),i.add(new Ie(r,new zn({vertexColors:!0}))).children.at(-1).position.y=-e/2-.005}function qh(i,t){const e=new ie,n=t.pattern==="metal"||t.pattern==="circuit"||t.pattern==="inlay";if(i===On.CRATE){const s=n?Ut(t.pattern==="circuit"?"#e08a3c":"#a9793f",{r:.5,m:.15}):Ut(t.light?"#b9793f":"#c98a4b",{r:.75}),r=n?Ut("#5d4630",{r:.4,m:.5}):Ut("#7d4e28",{r:.7});e.add($(It(.7,.64,.7,.04),s,0,.35,0));for(const a of[-.33,.33])for(const l of[-.33,.33])e.add($(It(.13,.7,.13,.03),r,a,.36,l));for(const a of[.07,.65])for(const[l,c,u]of[[0,-.33,0],[0,.33,0],[-.33,0,1],[.33,0,1]])e.add($(It(u?.12:.62,.11,u?.62:.12,.03),r,l,a,c));const o=$(It(.78,.05,.1,.02),r,0,.685,0);o.rotation.y=te/4,e.add(o);for(const a of[-.33,.33])for(const l of[-.33,.33])e.add($(mn(.035,8),Ye(),a,.715,l,!1))}else if(i===On.MAGNET){e.add($(It(.74,.6,.74,.1),Ut("#3b4258",{r:.35,m:.6}),0,.32,0));for(const r of[.16,.46])e.add($(It(.79,.07,.79,.08),Ut("#d98a4a",{r:.3,m:.8}),0,r,0));const s=$(Ke(.17,.062,te,20),Ut("#ff4a5a",{r:.35,e:.35}),0,.66,-.03);s.rotation.x=-te/2,e.add(s);for(const r of[-.17,.17]){const o=$(It(.124,.1,.1,.03),Ut("#ff4a5a",{r:.35,e:.35}),r,.66,.02),a=$(It(.124,.11,.09,.03),Ut("#f5f7ff",{r:.3,e:.2}),r,.66,.11);e.add(o,a)}}else{e.add($(It(.78,.2,.78,.06),Ut("#4a4f63",{r:.4,m:.5}),0,.12,0)),po(e,Ye(),.8,.06,.05,.21);const s=$(It(.86,.46,.07,.02),Ut("#eaf6ff",{r:.03,m:1}),0,.46,0),r=$(It(.92,.52,.045,.02),Ye(),0,.46,0);s.rotation.y=r.rotation.y=i===On.MIRROR_A?te/4:-te/4,e.add(s,r)}return Sr(e,"o"+i)}function T_(i,t,e,n){const s=new ie,r={g:s,v:0,to:0,speed:9},o=Ts[t]??"#fff";switch(i){case C.PLATE:{s.add($(It(.86,.06,.86,.05),un(),0,.015,0,!1));const a=_s(o),l=new ie;l.add($(It(.68,.1,.68,.06),Ut("#e9e4da",{r:.5}),0,0,0));const c=$(jn(t,.23),a,0,.053,0,!1);l.add(c),po(s,a,.84,.05,.05,.04),s.add(l);const u=wn(o,1.5,0);u.position.y=.15,s.add(u),r.speed=16,r.upd=h=>{l.position.y=.085-h*.075,a.emissiveIntensity=.3+h*1.7,u.material.opacity=h*.4};break}case C.LEVER:case C.TIMER:{const a=_s(o);if(s.add($(It(.72,.16,.72,.05),un(),0,.08,0),$(It(.54,.22,.54,.06),Ut("#d7d2c8",{r:.5}),0,.24,0)),i===C.LEVER){const l=new ie;l.position.y=.33,l.add($(ye(.035,.045,.36,10),io(),0,.16,0),$(mn(.105,16),a,0,.37,0)),s.add(l);const c=$(jn(t,.12),a,0,.11,.31,!1);c.rotation.x=te/2,c.position.set(0,.24,.275),s.add(c);const u=wn(o,1.1,0);u.position.y=.6,s.add(u),r.upd=h=>{l.rotation.z=.62-h*1.24,a.emissiveIntensity=.15+h*1.8,u.material.opacity=h*.5}}else{const l=$(ye(.25,.27,.1,24),a,0,.4,0),c=new ie;c.position.y=.62;for(const f of[-1,1]){const d=$(new ws(.13,.19,14),Ut("#fff3d0",{r:.1,o:.75}),0,f*.09,0,!1);d.rotation.x=f>0?te:0,c.add(d)}s.add(l,c);const u=new Yl(new No({map:Vh(e),transparent:!0,depthTest:!1}));u.scale.setScalar(.52),u.position.y=1.02,u.renderOrder=9,s.add(u);const h=$(jn(t,.12),a,0,.24,.275,!1);h.rotation.x=te/2,s.add(h),r.num=f=>{u.material.map=Vh(f||e),u.material.opacity=f?1:.55,r.to=f?1:0,c.userData.r=(c.userData.r??0)+te},r.upd=(f,d,m)=>{a.emissiveIntensity=.15+f*1.7,c.rotation.z+=((c.userData.r??0)-c.rotation.z)*Math.min(1,m*9)},r.live=!0}break}case C.INVERTER:{s.add($(ye(.32,.38,.18,8),un(),0,.09,0),$(ye(.2,.27,.14,8),io(),0,.24,0));const a=new ie;a.position.y=.6;const l=(u,h)=>{const f=$(new Bs(.21,20,10,0,te*2,0,te/2),h);return f.rotation.x=u>0?0:te,f};a.add(l(1,Ut("#ffffff",{r:.25,e:.35})),l(-1,Ut("#15131a",{r:.25})));const c=$(Ke(.29,.025),Ye());c.rotation.x=te/2,a.add(c),s.add(a),r.speed=7,r.live=!0,r.upd=(u,h)=>{a.rotation.z=u*te,a.rotation.y=h*.8,a.position.y=.6+Math.sin(h*2)*.025};break}case C.DOOR:case C.RISER:{const a=_s(o);po(s,a,.94,.055,.04,.012),s.add($(It(.84,.02,.84,.01),un(),0,-.012,0,!1));const l=new ie;if(i===C.DOOR){l.add($(It(.8,.64,.8,.07),Ut("#3a3d4a",{r:.35,m:.6}),0,0,0));for(const u of[-.27,.27])l.add($(It(.09,.66,.82,.02),a,u,0,0));l.add($(It(.42,.66,.42,.05),Ut("#23252e",{r:.4,m:.4}),0,.005,0))}else l.add($(It(.86,.64,.86,.05),new _i({color:new vt(n.wall).lerp(new vt("#ffffff"),.22),roughness:.8}),0,0,0)),l.add($(It(.88,.08,.88,.03),a,0,.2,0));const c=$(jn(t,i===C.DOOR?.16:.26),a,0,.338,0,!1);if(l.add(c),i===C.DOOR){const u=$(jn(t,.13),a,0,.02,.412,!1);u.rotation.x=te/2,l.add(u)}s.add(l),r.upd=u=>{l.position.y=.33-u*.655,a.emissiveIntensity=.55-u*.3};break}case C.BRIDGE:{Cl(s,n);const a=_s(o);po(s,a,.96,.055,.05,0);const l=new ie;for(let h=0;h<4;h++)l.add($(It(.86,.09,.19,.03),Ut("#caa06a",{r:.7}),0,0,-.32+h*.213));const c=$(jn(t,.2),a,0,.05,0,!1);l.add(c),s.add(l);const u=$(jn(t,.22),new zn({color:o,transparent:!0,opacity:.5,depthWrite:!1}),0,.03,0,!1);s.add(Dn(u)),r.upd=(h,f)=>{l.position.y=-.05-(1-h)*.75,l.scale.set(1,1,.3+h*.7),l.visible=h>.02,u.material.opacity=(1-h)*(.42+Math.sin(f*3)*.12),u.visible=h<.98,a.emissiveIntensity=.3+h*.8},r.live=!0;break}case C.KEY:{const a=new ie,l=$(Ke(.13,.042),Ye(),0,.17,0);a.add(l,$(ye(.035,.035,.34,10),Ye(),0,-.12,0),$(It(.12,.05,.05,.01),Ye(),.06,-.26,0),$(It(.09,.05,.05,.01),Ye(),.05,-.17,0)),a.rotation.z=-.45;const c=wn("#ffd166",1.3,.5);s.add(a,c),c.position.y=.45,r.live=!0,r.speed=6,r.upd=(u,h)=>{a.position.y=.46+Math.sin(h*2.2)*.05+u*.8,a.rotation.y=h*1.6+u*9;const f=Math.max(.001,1-u);a.scale.setScalar(f),c.material.opacity=.5*f,s.visible=u<.99};break}case C.LOCK:{const a=new ie;a.add($(It(.84,.66,.84,.07),Ut("#4d3a24",{r:.5,m:.3}),0,0,0));for(const m of[-.22,.22])a.add($(It(.88,.09,.88,.03),Ye(),0,m,0));const l=$(ye(.17,.17,.04,24),Ye(),0,.345,0),c=$(ye(.055,.055,.05,14),un(),0,.35,-.03),u=$(It(.05,.05,.14,.01),un(),0,.35,.05);a.add(l,c,u);const h=l.clone();h.rotation.x=te/2,h.position.set(0,0,.43);const f=$(ye(.05,.05,.05,14),un(),0,.03,.435),d=$(It(.045,.13,.05,.01),un(),0,-.05,.435);f.rotation.x=te/2,a.add(h,f,d),s.add(a),r.speed=5,r.upd=m=>{a.position.y=.34-m*.72,a.visible=m<.99};break}case C.TELE:{const a=Rl[(t-1)%Rl.length],l=Ut(a,{e:.7});s.add($(ye(.43,.45,.05,32),un(),0,.02,0,!1));const c=$(Ke(.37,.032),l,0,.055,0,!1);c.rotation.x=te/2,s.add(c);const u=new ie;for(let f=0;f<3;f++){const d=$(Ke(.24-f*.06,.02,te*1.2,20),l,0,.05,0,!1);d.rotation.set(te/2,0,f*2.1),u.add(d)}s.add(u);for(let f=0;f<t;f++)s.add($(mn(.035,8),l,(f-(t-1)/2)*.12,.06,.44,!1));const h=wn(a,1.5,.4);h.position.y=.2,s.add(h),r.live=!0,r.upd=(f,d)=>{u.rotation.y=-d*1.7,h.material.opacity=.32+Math.sin(d*2.5)*.1};break}case C.ECHO:{const a=Ut("#8dffdc",{e:.9});s.add($(ye(.44,.46,.05,32),Ut("#2b3a55",{r:.4,m:.3}),0,.02,0,!1));const l=[];for(let u=0;u<3;u++){const h=$(Ke(.36-u*.11,.022,te*1.72,32),a,0,.055,0,!1);h.rotation.set(te/2,0,u*1.3),l.push(h),s.add(Dn(h))}const c=wn("#8dffdc",1.7,.3);c.position.y=.2,s.add(c),r.live=!0,r.upd=(u,h)=>{l.forEach((f,d)=>{f.rotation.z=(d&1?1:-1)*h*(.5+u*2.4)+d}),c.material.opacity=.25+u*.5};break}case C.LASER:{s.add($(It(.8,.5,.8,.08),Ut("#4a4f63",{r:.35,m:.6}),0,.26,0));const a=new ie;a.position.y=.32,a.rotation.y=-t*te/2;const l=$(ye(.16,.2,.18,18),Ye(),0,0,-.4),c=$(mn(.11,14),Ut("#fff2c0",{e:2}),0,0,-.45,!1);l.rotation.x=te/2,a.add(l,c),s.add(a);const u=$(di(.17),Ut("#ffe9a8",{e:1}),0,.6,0,!1);s.add(Dn(u));const h=wn("#ffe9a8",1.2,.5);h.position.y=.55,s.add(h),r.live=!0,r.upd=(f,d)=>{u.rotation.y=d};break}case C.RECV:{const a=_s(o);s.add($(It(.78,.24,.78,.06),un(),0,.12,0));const l=$(di(.25),a,0,.52,0);l.scale.y=1.15,s.add(Dn(l));for(let h=0;h<4;h++){const f=$(It(.07,.34,.07,.02),io(),Math.cos(h*te/2+te/4)*.4,.35,Math.sin(h*te/2+te/4)*.4);s.add(f)}const c=$(jn(t,.13),a,0,.245,.28,!1);s.add(c);const u=wn(o,1.9,0);u.position.y=.5,s.add(u),r.live=!0,r.upd=(h,f,d)=>{a.emissiveIntensity=.12+h*2,l.rotation.y+=d*(.3+h*3),u.material.opacity=h*.6};break}case C.PIVOT:{s.add($(ye(.36,.42,.16,28),un(),0,.08,0),$(ye(.3,.3,.05,28),Ye(),0,.18,0));const a=new ie;a.add($(It(.84,.5,.06,.02),Ut("#eaf6ff",{r:.03,m:1}),0,.46,0),$(It(.9,.56,.035,.02),Ye(),0,.46,0)),s.add(a),r.speed=10,r.upd=l=>{a.rotation.y=te/4-l*te/2};break}case C.ONEWAY:{const a=new _i({color:"#fff4d8",emissive:"#ffd98a",emissiveIntensity:.8}),l=new ie;l.rotation.y=-t*te/2,s.add($(It(.86,.04,.86,.03),un(),0,.012,0,!1),l);const c=[0,1].map(u=>{const h=$(sf(.52),a,0,.04,.22-u*.36,!1);return l.add(Dn(h)),h});r.live=!0,r.upd=(u,h)=>{c.forEach((f,d)=>{f.position.z=.22-d*.36-h*.5%1*.06,f.scale.setScalar(.92+Math.sin(h*4-d*1.4)*.08)})};break}case C.CONV:{const a=E_().clone();a.needsUpdate=!0;const l=new ie;l.rotation.y=-t*te/2,s.add(l);const c=$(M_(.72,.98),new _i({map:a,roughness:.6,color:e?Ts[e-1]:"#ffffff"}),0,.035,0,!1);c.rotation.x=-te/2,c.material.userData.map=a,l.add(Dn(c));const u=e?_s(Ts[e-1]):io();for(const h of[-.42,.42])l.add($(It(.1,.13,.99,.03),u,h,.04,0));if(e)for(const h of[-.42,.42]){const f=$(jn(e-1,.05),Ut("#ffffff",{e:.5}),h,.11,0,!1);l.add(f)}r.live=!0,r.speed=5,r.upd=(h,f,d)=>{const m=1-h*2;c.scale.y=Math.abs(m)<.1?.1:m,a.offset.y-=d*1.1};break}case C.EXIT:{const a=Ut(n.light?"#fffaf0":"#f4ead2",{r:.5});s.add($(ye(.45,.48,.08,36),a,0,.03,0,!1));const l=$(Ke(.37,.035),Ye(),0,.085,0,!1);l.rotation.x=te/2,s.add(l);const c=$(new mr(.34,32),new zn({color:"#f7b93e"}),0,.078,0,!1);c.rotation.x=-te/2,s.add(c);for(const m of[-.4,.4])s.add($(It(.13,.86,.16,.03),a,m,.47,-.33),$(It(.18,.1,.21,.03),Ye(),m,.08,-.33));const u=$(Ke(.4,.075,te,24),a,0,.88,-.33);s.add(u,$(di(.1),Ut("#ffd35c",{e:1.2}),0,1.29,-.3));const h=new zn({map:S_(),color:"#ffe7a0",transparent:!0,blending:yi,depthWrite:!1,side:Un,opacity:.5}),f=new Ie(new ks(.44,.34,1.9,28,1,!0),h);f.position.y=1.02,s.add(Dn(f));const d=wn("#ffe39a",2.3,.5);d.position.y=.25,s.add(d),r.live=!0,r.upd=(m,v)=>{h.opacity=.34+Math.sin(v*1.8)*.07+m*.5,d.material.opacity=.4+Math.sin(v*1.8)*.1+m*.5,f.scale.set(1+m*.5,1+m,1+m*.5)};break}case C.RUNE:{const a=$(di(.15),Ut("#c58bff",{r:.1,e:.9}),0,.4,0),l=wn("#c58bff",1.2,.6);l.position.y=.4,s.add(Dn(a),l),r.live=!0,r.speed=5,r.upd=(c,u)=>{a.rotation.y=u*1.5,a.position.y=.42+Math.sin(u*2)*.06+c,a.scale.set(1-c,1.5*(1-c),1-c),l.material.opacity=.6*(1-c),s.visible=c<.99};break}default:return null}return Sr(s,`m${i},${t},${e}`),r.upd?.(0,0,0),r}const Pn=360;class A_{constructor(){this.p=new Float32Array(Pn*3),this.v=new Float32Array(Pn*3),this.c=new Float32Array(Pn*3),this.s=new Float32Array(Pn),this.life=new Float32Array(Pn),this.max=new Float32Array(Pn),this.g=new Float32Array(Pn),this.i=0,this.base=new Float32Array(Pn),this.trails=[];const t=new Se;t.setAttribute("position",new Le(this.p,3)),t.setAttribute("color",new Le(this.c,3)),t.setAttribute("size",new Le(this.s,1)),this.mat=new Hn({uniforms:{map:{value:oc()},k:{value:1}},transparent:!0,depthWrite:!1,blending:yi,vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*k/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"uniform sampler2D map;varying vec3 c;void main(){gl_FragColor=vec4(c,1.)*texture2D(map,gl_PointCoord).a;}"}),this.pts=new Uu(t,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=5}spawn(t,e,n,s,r,o,a,l,c,u=0){const h=this.i=(this.i+1)%Pn,f=h*3;this.p.set([t,e,n],f),this.v.set([s,r,o],f),this.c.set([a.r,a.g,a.b],f),this.base[h]=l,this.life[h]=this.max[h]=c,this.g[h]=u}burst(t,e,n,s={}){const r=new vt(e),{v:o=1.4,up:a=1.6,size:l=.18,life:c=.7,g:u=4,ring:h}=s;for(let f=0;f<n;f++){const d=h?f/n*6.283:Math.random()*6.283,m=h?o:o*(.3+Math.random()*.7);this.spawn(t.x,t.y,t.z,Math.cos(d)*m,a*(h?.3:Math.random()),Math.sin(d)*m,r,l*(.6+Math.random()*.8),c*(.6+Math.random()*.6),u)}}link(t,e,n){this.trails.push({a:t.clone(),b:e.clone(),t:0,c:new vt(n)})}tick(t){for(const n of this.trails){n.t+=t*3;const s=Math.min(1,n.t),r=n.a.x+(n.b.x-n.a.x)*s,o=n.a.z+(n.b.z-n.a.z)*s,a=.15+Math.sin(s*3.14)*.9;for(let l=0;l<2;l++)this.spawn(r,a,o,(Math.random()-.5)*.3,.1,(Math.random()-.5)*.3,n.c,.26,.38)}this.trails=this.trails.filter(n=>n.t<1);for(let n=0;n<Pn;n++){if(this.life[n]<=0){this.s[n]=0;continue}this.life[n]-=t;const s=n*3;this.v[s+1]-=this.g[n]*t,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t,this.s[n]=this.base[n]*Math.max(0,this.life[n]/this.max[n])}const e=this.pts.geometry.attributes;e.position.needsUpdate=e.color.needsUpdate=e.size.needsUpdate=!0}}const tr=.135,Yh=.075,$h=.13,rn=D;class R_{constructor(t,e=fn[0]){this.canvas=t,this.scene=new Hc,this.cam=new _n(24,1,.5,120),this.sun=new Pp,this.hemi=new Ap,this.world=new ie,this.th=ys[0],this.mechs=new Map,this.boxes=[],this.fx=new A_,this.T=0,this.later=[],this.turn=[],this.busyTo=0,this.intro={value:9},this.tex=new Map,this.env=new Map,this.frag=new Map,this.secrets=new Map,this.fills=new Map,this.beamN=0,this.marks=new ie,this.float=new ie,this.winT=-1,this.grid=null,this.heroOn=!0,this.inset={top:90,bottom:110},this.onSound=()=>{},this.ratio=1,this.fast=1,this.calm=!1,this.camBase=new rn,this.camAim=new rn,this.zoom=1,this.center=new rn,this.slow=0,this.frames=0,this.linesM=new Map,this.cm=new Map,this.r=new m_({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.autoUpdate=!1,this.r.shadowMap.type=hu,this.r.toneMapping=fu,this.r.toneMappingExposure=1.02,this.pm=new Ro(this.r),this.ratio=Math.min(devicePixelRatio||1,2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=4,this.skyU={a:{value:new vt},b:{value:new vt},c:{value:new vt},t:{value:0},r:{value:1}},this.sky=new Ie(new Ki(2,2),new Hn({uniforms:this.skyU,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b,c;uniform float t,r;
      float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+3.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 p=vec2((u.x-.5)*r,u.y);float m=n(p*3.+vec2(t*.03,t*.02))*.6+n(p*7.-vec2(t*.04,0.))*.4;float d=length(vec2(p.x,(u.y-.42)*.8));
      vec3 k=mix(b,a,smoothstep(.05,1.05,d+.25*(m-.5)));k=mix(k,c,.42*smoothstep(.62,0.,length(vec2(p.x*1.1,u.y-.02))+.3*(m-.5)));k+=(m-.5)*.05;k*=1.-.32*smoothstep(.45,1.05,length(vec2(p.x*.8,u.y-.5)));gl_FragColor=vec4(k+(h(u*917.)-.5)*.012,1.);
      #include <colorspace_fragment>
      }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-100;const n=new Si(1,1,1);this.beams=new Vd(n,new zn({color:"#fff0b8",transparent:!0,opacity:.5,blending:yi,depthWrite:!1}),600),this.beams.frustumCulled=!1,this.beams.count=0,this.beams.renderOrder=4,this.scene.add(this.sky,this.world,this.sun,this.sun.target,this.hemi,this.fx.pts,this.beams,this.marks,this.float),this.scene.fog=new ql("#000",10,40),this.hero=new Aa(e),this.ghost=new Aa(e,!0),this.resize()}setLook(t){const e=this.L?this.pos(this.state[it.P]):this.hero.g.position.clone(),n=this.hero.face,s=this.hero.g.visible;this.hero.detach(),this.hero=new Aa(t),this.hero.g.position.copy(e),this.hero.yaw=this.hero.face=n,this.hero.attach(this.world),this.hero.show(s),this.heroA={o:this.hero.g,hero:this.hero,segs:[],cur:0}}pos(t,e=0){return new rn(t%this.L.w-(this.L.w-1)/2,e,(t/this.L.w|0)-(this.L.h-1)/2)}get busy(){return this.T<this.busyTo}environment(t){let e=this.env.get(t);if(e)return e;const n=new Hc,s=new Bs(5,24,16),r=s.attributes.position,o=[],a=new vt(t.amb).multiplyScalar(1.1),l=new vt(t.ground),c=new vt(t.sun).multiplyScalar(4.5),u=new vt;for(let h=0;h<r.count;h++){const f=r.getY(h)/5;u.copy(l).lerp(a,Math.max(0,Math.min(1,f*1.2+.3)));const d=(r.getX(h)*.5+r.getY(h)*.75+r.getZ(h)*.35)/5;d>.82&&u.lerp(c,(d-.82)*5),o.push(u.r,u.g,u.b)}return s.setAttribute("color",new ee(o,3)),n.add(new Ie(s,new zn({vertexColors:!0,side:Je}))),e=this.pm.fromScene(n,.03).texture,this.env.set(t,e),e}staticMat(t){const e=new _i({vertexColors:!0,...t});return e.onBeforeCompile=n=>{n.uniforms.uI=this.intro,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aDelay;uniform float uI;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float q=clamp((uI-aDelay)*1.6,0.,1.);q=1.-pow(1.-q,3.);transformed.y-=(1.-q)*9.;`)},e}clear(){for(const t of[this.world,this.float])t.traverse(e=>{const n=e;if(!n.geometry||n.userData.keep)return;Us.has(n.geometry)||n.geometry.dispose();const s=n.material;!Us.has(s)&&![...this.cm.values()].includes(s)&&(s.userData.map?.dispose(),s.dispose())});this.world.clear(),this.marks.clear(),this.float.clear(),this.mechs.clear(),this.boxes=[],this.frag.clear(),this.secrets.clear(),this.fills.clear(),this.later=[],this.turn=[],this.fx.trails=[],this.winT=-1,this.grid=null}load(t,e,n={}){this.clear(),this.L=t;const s=this.th=ys[(e-1)%ys.length],r=Mr(t.n*31+e),o=G=>new vt(G);this.skyU.a.value.set(s.sky[0]),this.skyU.b.value.set(s.sky[1]),this.skyU.c.value.set(s.sky[2]),this.scene.fog.color.set(s.fog),this.scene.environment=this.environment(s),this.scene.environmentIntensity=.55,this.sun.color.set(s.sun),this.sun.intensity=s.sunI,this.hemi.color.set(s.amb),this.hemi.groundColor.set(s.ground),this.hemi.intensity=s.ambI;let a=this.tex.get(s.pattern);a||this.tex.set(s.pattern,a=zh(s.pattern));const l=new Qs(r),c=new Qs(r),u=new Qs(r),h=new Qs(r),f=new Qs(r),d=o(s.floor),m=o(s.floor2),v=o(s.wall),g=o(s.wallTop),p=o(s.rock),_=o(s.fog),x=o(s.trim),y=It(.97,.4,.97,.045),A=new vt,w=new vt,R=(G,B)=>G>=0&&B>=0&&G<t.w&&B<t.h&&t.t[B*t.w+G]!==C.VOID,I=(G,B)=>R(G,B)&&(t.t[B*t.w+G]===C.WALL||t.t[B*t.w+G]===C.SECRET);this.hero.g.scale.setScalar(1),this.heroOn=t.init[it.P]!==fi;const E=this.heroOn?t.init[it.P]:0,b=E%t.w,L=E/t.w|0;for(let G=0;G<t.n;G++){const B=t.t[G];if(B===C.VOID)continue;const nt=G%t.w,V=G/t.w|0,et=this.pos(G),ft=Math.hypot(nt-b,V-L)*.055+r()*.05,Mt=(r()-.5)*.07,Ht=B===C.PIT||B===C.BRIDGE||B===C.FRAGILE;if(A.copy(nt+V&1?d:m).offsetHSL(0,0,Mt),w.copy(A).lerp(p,.65),B===C.WALL){const X=.56+r()*.1;A.copy(g).offsetHSL(0,0,Mt),w.copy(v).lerp(p,.35),c.add(It(.985,1,.985,.06),ze(et.x,X-.5,et.z),A,w,ft),this.decor(h,s,et,X,ft,r,x,g)}else if(B===C.ICE)f.add(y,ze(et.x,-.2,et.z),A.set("#6cc4ea").offsetHSL(0,0,Mt*.7),w.set("#1f6fb0"),ft);else if(Ht){if(B!==C.FRAGILE){const X=new ie;X.position.copy(et),B===C.PIT&&(Cl(X,s),this.world.add(X))}}else B!==C.SECRET&&l.add(y,ze(et.x,-.2,et.z),A,w,ft);if(B===C.FRAGILE){const X=new ie;X.position.copy(et),Cl(X,s),this.world.add(X);const Q=this.crackMat(s,a),xt=[],Ft=.06+r()*.1;for(const[Rt,Zt,Oe,P]of[[-.25+Ft/2,-.24,.44+Ft,.44],[.25+Ft/2,-.26,.43-Ft,.4],[-.27,.23,.39,.44],[.2,.22,.5,.46]]){const oe=$(It(Oe,.13,P,.025),Q,et.x+Rt,-.065+(r()-.5)*.02,et.z+Zt);oe.rotation.y=(r()-.5)*.07,oe.castShadow=!1,oe.userData.home=oe.position.clone(),xt.push(oe),this.world.add(oe)}this.frag.set(G,xt)}if(B===C.SECRET){l.add(y,ze(et.x,-.2,et.z),A,w,ft);const X=$(It(.985,.6,.985,.06),Ut("#"+g.clone().lerp(v,.55).getHexString(),{r:s.rough}),et.x,.3,et.z);X.add($(It(.5,.012,.03,.005),Ut(s.trim,{e:.5}),0,.302,.1,!1)),X.children[0].rotation.y=.5,this.secrets.set(G,X),this.world.add(X)}const ce=[0,1,2,3].filter(X=>!R(nt+Ui[X],V+Ni[X])).length,pe=(Ht?.9:.5)+r()*.5+(4-ce)*.28;A.copy(p).offsetHSL(0,0,Mt),w.copy(p).lerp(_,.8),u.add(ye(.705,.44+r()*.16,1,4),ze(et.x,-.4-pe/2-(Ht?.5:0),et.z,1,pe,1,Math.PI/4+(r()-.5)*.06),A,w,ft);const ne=T_(B,t.a[G],t.b[G],s);ne&&(ne.g.position.copy(et),this.mechs.set(G,ne),this.world.add(ne.g))}const F=(G,B)=>{const nt=G.build(B);nt?(nt.userData.own=1,this.world.add(nt)):B.dispose()},W=s.pattern==="circuit"||s.pattern==="inlay"?{emissive:x,emissiveMap:this.lines(s,a),emissiveIntensity:.7}:{};F(l,this.staticMat({map:a,bumpMap:a,bumpScale:s.bump,roughness:s.rough,metalness:s.metal,...W})),F(c,this.staticMat({map:a,bumpMap:a,bumpScale:s.bump,roughness:Math.min(1,s.rough+.1),metalness:s.metal,...W})),F(u,this.staticMat({roughness:1,flatShading:!0})),F(h,this.staticMat({roughness:.5,metalness:s.props==="gear"||s.props==="prism"?.6:.05}));let q=this.tex.get("ice");if(q||this.tex.set("ice",q=zh("ice")),F(f,this.staticMat({map:q,roughness:.05,metalness:.25,envMapIntensity:2.6})),this.occlusion(I,R),n.grid&&this.addGrid(),this.hero.attach(this.world),this.ghost.attach(this.world),this.heroA={o:this.hero.g,hero:this.hero,segs:[],cur:0},this.ghostA={o:this.ghost.g,hero:this.ghost,segs:[],cur:0},this.backdrop(s,r),this.motesFor(s),this.frame(),this.hero.turn(2),this.hero.yaw=this.hero.face,this.sync(n.state??t.init,!0),this.busyTo=0,n.intro){this.intro.value=0,this.busyTo=this.T+.75;const G=[...this.mechs.values()].map(V=>V.g),B=this.boxes.map(V=>V.g),nt=[...this.frag.values()].flat();for(const V of[...G,...B,...nt,...this.secrets.values()]){V.scale.setScalar(.001);const et=V.position.distanceTo(this.pos(E))*.055+.35,ft=this.T+et,Mt=()=>{const Ht=Math.min(1,(this.T-ft)/.28);V.scale.setScalar(Math.max(.001,1+2.2*(Ht-1)**3+1.2*(Ht-1)**2)),Ht<1&&this.later.push({t:0,f:Mt})};this.later.push({t:ft,f:Mt})}this.hero.g.position.y=4,this.heroA.segs=[{from:this.hero.g.position.clone(),to:this.pos(E),t0:this.T+.25,dur:.4,kind:"fall"}]}else this.intro.value=9}lines(t,e){let n=this.linesM.get(t.pattern);if(n)return n;const s=e.image,r=document.createElement("canvas");r.width=r.height=512;const o=r.getContext("2d");o.drawImage(s,0,0);const a=o.getImageData(0,0,512,512);for(let l=0;l<a.data.length;l+=4){const c=a.data[l]>247?255:0;a.data[l]=a.data[l+1]=a.data[l+2]=c}return o.putImageData(a,0,0),n=new To(r),n.colorSpace=$e,this.linesM.set(t.pattern,n),n}crackMat(t,e){let n=this.cm.get(t);return n||this.cm.set(t,n=new _i({color:new vt(t.floor).lerp(new vt("#ffffff"),.25),map:e,roughness:.9})),n}decor(t,e,n,s,r,o,a,l){const c=o(),u=n.x+(o()-.5)*.45,h=n.z+(o()-.5)*.45,f=new vt("#ffffff"),d=l.clone().lerp(f,.2),m=l.clone().multiplyScalar(.6),v=o()*6;if(e.props==="ruin"&&c<.5)if(c<.25)t.add(It(.3,.24,.26,.03),ze(u,s+.1,h,1,1,1,v,.1),d,m,r);else for(let g=0;g<4;g++)t.add(di(.13,1),ze(u+(o()-.5)*.4,s+.02,h+(o()-.5)*.4,1.2,.55+o()*.6,1.2,o()*6),new vt("#8fce5a"),new vt("#2f6b3c"),r);if(e.props==="arch"&&c<.45&&(t.add(ye(.2,.23,.34,10),ze(n.x,s+.15,n.z),d,m,r),t.add(It(.52,.09,.52,.02),ze(n.x,s+.03,n.z),a,m,r),c<.2&&t.add(mn(.13,12),ze(n.x,s+.42,n.z),a,m,r)),e.props==="crystal"&&c<.5)for(let g=0;g<3;g++)t.add(di(.13),ze(u+(o()-.5)*.3,s+.12,h+(o()-.5)*.3,.7,1.8+o()*1.6,.7,o()*6,(o()-.5)*.6,(o()-.5)*.6),new vt("#eaffff"),new vt("#5cc3e8"),r);if(e.props==="gear"&&c<.5)if(c<.28){t.add(ye(.3,.3,.1,12),ze(n.x,s+.05,n.z,1,1,1,v),a,m,r),t.add(ye(.13,.13,.17,12),ze(n.x,s+.06,n.z),d,m,r);for(let g=0;g<8;g++)t.add(It(.12,.09,.1,.02),ze(n.x+Math.cos(g*.785+v)*.33,s+.05,n.z+Math.sin(g*.785+v)*.33,1,1,1,-g*.785-v),a,m,r)}else t.add(ye(.09,.09,.9,10),ze(n.x,s+.08,h,1,1,1,0,0,Math.PI/2),d,m,r);if(e.props==="cube"&&c<.45)for(let g=0;g<2;g++){const p=.6+o()*.6;t.add(It(.24,.24,.24,.02),ze(u+g*.15-.1,s+.1*p,h-g*.18,p,p,p,v+g),g?a:d,m,r)}e.props==="prism"&&c<.4&&t.add(ye(0,.3,.32,4),ze(n.x,s+.15,n.z,1,1,1,Math.PI/4),a,a.clone().multiplyScalar(.6),r)}occlusion(t,e){const n=this.L,s=24,r=document.createElement("canvas");r.width=n.w*s,r.height=n.h*s;const o=r.getContext("2d");for(let h=0;h<n.h;h++)for(let f=0;f<n.w;f++){if(!e(f,h)||t(f,h))continue;const d=f*s,m=h*s,v=(p,_,x,y,A)=>{const w=o.createLinearGradient(p,_,x,y);w.addColorStop(0,`rgba(0,0,0,${A})`),w.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=w,o.fillRect(d,m,s,s)},g=s*.55;t(f,h-1)&&v(0,m,0,m+g,.5),t(f,h+1)&&v(0,m+s,0,m+s-g,.3),t(f-1,h)&&v(d,0,d+g,0,.42),t(f+1,h)&&v(d+s,0,d+s-g,0,.42)}const a=new To(r),l=new Ie(new Ki(n.w,n.h),new zn({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));l.rotation.x=-Math.PI/2,l.position.y=.006,l.renderOrder=1,l.userData.own=1,this.world.add(l);const c=l.material;c.userData.map=a,c.opacity=0;const u=()=>{c.opacity=Math.min(1,Math.max(0,this.intro.value-.6)*2.5),c.opacity<1&&this.later.push({t:0,f:u})};u()}addGrid(){const{w:t,h:e}=this.L,n=[];for(let r=0;r<=t;r++)n.push(r-t/2,.02,-e/2,r-t/2,.02,e/2);for(let r=0;r<=e;r++)n.push(-t/2,.02,r-e/2,t/2,.02,r-e/2);const s=new Se;s.setAttribute("position",new ee(n,3)),this.grid=new qd(s,new Lu({color:"#ffffff",transparent:!0,opacity:.22})),this.grid.userData.own=1,this.world.add(this.grid)}backdrop(t,e){const n=Ut("#"+new vt(t.wallTop).lerp(new vt(t.fog),.3).getHexString(),{r:.9}),s=Ut("#"+new vt(t.rock).lerp(new vt(t.fog),.4).getHexString(),{r:1}),r=Ut(t.trim,{r:.5,e:.25}),o=this.L.w/2,a=this.L.h/2;for(let l=0;l<11;l++){const c=new ie,u=.55+e()*.75,h=l&1?1:-1;c.position.set(h*(o*.7+e()*4),-6-e()*7,-a-4+(l+e())/11*(2*a+9)),l>7&&c.position.set((e()-.5)*2*o,-8-e()*5,(l-9)*4+(e()-.5)*3),c.scale.setScalar(u);const f=m=>(m.castShadow=!1,m.receiveShadow=!1,c.add(m),m);f($(It(1.5,.3,1.5,.05),n));const d=f($(ye(.95,.25,1.2,4),s,0,-.7,0));if(d.rotation.y=Math.PI/4,(t.props==="ruin"||t.props==="arch")&&(f($(ye(.17,.2,1+e(),10),n,-.3,.6,.1)),f($(ye(.17,.2,.5,10),n,.35,.4,-.2)),e()<.5&&f($(It(1.1,.2,.4,.03),n,0,1.2,0))),t.props==="gear"){const m=new ie;m.add($(Ke(.7,.16,6.3,24),r,0,0,0,!1));for(let v=0;v<10;v++)m.add($(It(.2,.2,.2,.02),r,Math.cos(v*.628)*.92,Math.sin(v*.628)*.92,0,!1));m.add($(It(1.3,.14,.14,.02),n,0,0,0,!1),$(It(.14,1.3,.14,.02),n,0,0,0,!1)),m.position.y=.7,m.rotation.x=-.7,m.userData.spin=(e()-.5)*1.4,c.add(m)}if(t.props==="crystal")for(let m=0;m<3;m++){const v=f($(di(.3),Ut("#9fe6ff",{r:.1,e:.15}),(e()-.5)*.8,.5,(e()-.5)*.8));v.scale.y=2+e()*2,v.rotation.z=(e()-.5)*.6}if(t.props==="cube"){const m=f($(It(.7,.7,.7,.04),e()<.4?r:n,0,1,0));m.rotation.set(e()*3,e()*3,0),m.userData.spin=e()-.5}if(t.props==="prism"){const m=f($(di(.6),r,0,1,0));m.scale.y=1.6,m.userData.spinY=e()-.5}for(const m of c.children)(m.userData.spin||m.userData.spinY)&&(m.userData.solo=1);Sr(c),c.userData={y:c.position.y,p:e()*6},this.float.add(c)}}motesFor(t){const n=new Float32Array(210),s=this.L.w+6,r=this.L.h+6;for(let a=0;a<70;a++)n.set([(Math.random()-.5)*s,Math.random()*6-2.5,(Math.random()-.5)*r],a*3);const o=new Se;o.setAttribute("position",new Le(n,3)),this.motes=new Uu(o,new Iu({color:t.mote,size:.1,map:wn("#fff",1).material.map,transparent:!0,opacity:t.light?.5:.75,blending:yi,depthWrite:!1})),this.motes.userData.own=1,this.world.add(this.motes)}frame(){if(!this.L)return;const t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,{w:n,h:s}=this.L;this.cam.clearViewOffset(),this.cam.aspect=t/e,this.cam.updateProjectionMatrix();const r=t>e?1.02:1.16,o=new rn(0,Math.sin(r),Math.cos(r)),a=[];for(const w of[-n/2,n/2])for(const R of[-s/2,s/2])for(const I of[0,.7])a.push(new rn(w,I,R));const l=this.inset.top,c=this.inset.bottom,u=this.inset.right??0,h=(t-20-u)/t,f=Math.max(.3,(e-l-c)/e);let d=4,m=70,v={x0:0,x1:0,y0:0,y1:0};for(let w=0;w<22;w++){const R=(d+m)/2;this.cam.position.copy(o).multiplyScalar(R),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld(),v={x0:9,x1:-9,y0:9,y1:-9};for(const I of a){const E=I.clone().project(this.cam);v.x0=Math.min(v.x0,E.x),v.x1=Math.max(v.x1,E.x),v.y0=Math.min(v.y0,E.y),v.y1=Math.max(v.y1,E.y)}(v.x1-v.x0)/2<=h&&(v.y1-v.y0)/2<=f?m=R:d=R}const g=Math.max(m,11);this.camBase.copy(o).multiplyScalar(g),this.camAim.set(0,0,0);const p=-(v.y0+v.y1)/4*e,_=l+(e-l-c)/2-e/2;this.cam.setViewOffset(t,e,u/2,p-_,t,e);const x=this.scene.fog;x.near=g-1,x.far=g+17;const y=Math.max(n,s)/2+1.2;this.sun.position.set(y*.55+3.2,9,-y*.1+2.8).multiplyScalar(1.2),this.sun.target.position.set(0,0,0);const A=this.sun.shadow.camera;A.left=A.bottom=-y*1.25,A.right=A.top=y*1.25,A.near=1,A.far=30,A.updateProjectionMatrix(),this.skyU.r.value=t/e,this.fx.mat.uniforms.k.value=e*this.ratio*2.3}revive(){this.env.clear(),this.pm=new Ro(this.r),this.L&&this.load(this.L,ys.indexOf(this.th)+1,{state:this.state})}resize(){const t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.r.setPixelRatio(this.ratio),this.r.setSize(t,e,!1),this.frame()}sync(t,e=!1){const n=this.L,s=this.state;this.state=t,this.turn=[],e&&(this.later=this.later.filter(l=>l.t===0)),this.busyTo=this.T,this.winT=-1,this.heroA.segs=[],this.ghostA.segs=[];const r=[];for(let l=0;l<n.n;l++)t[Gt+l]&&r.push([l,t[Gt+l]]);const o=this.boxes.slice();this.boxes=[];for(const[l,c]of r){let u=-1,h=1e9;o.forEach((d,m)=>{if(d.kind===c){const v=d.g.position.distanceTo(this.pos(l));v<h&&(h=v,u=m)}});let f;if(u>=0)f=o.splice(u,1)[0];else{const d=qh(c,this.th);d.position.copy(this.pos(l)),this.world.add(d),f={g:d,kind:c,cell:l,act:{o:d,segs:[],cur:0}}}f.cell=l,f.g.parent||this.world.add(f.g),f.g.scale.setScalar(1),f.g.visible=!0,f.g.rotation.x=f.g.rotation.z=0,f.act.segs=e||h>6?[]:[{from:f.g.position.clone(),to:this.pos(l),t0:this.T,dur:.12,kind:"lin"}],f.act.segs.length||f.g.position.copy(this.pos(l)),this.boxes.push(f)}o.forEach(l=>l.g.removeFromParent());const a=this.pos(this.heroOn?t[it.P]:0);e?this.hero.g.position.copy(a):this.heroA.segs=[{from:this.hero.g.position.clone(),to:a,t0:this.T,dur:.12,kind:"lin"}],this.hero.hop=0,s&&!e&&(this.hero.wind=-3),this.ghost.show(t[it.E]!==fi),t[it.E]!==fi&&this.ghost.g.position.copy(this.pos(t[it.E]));for(const[l,c]of this.frag){const u=t[Gt+n.n+l]>0;c.forEach(h=>{h.visible=!u,h.position.copy(h.userData.home),h.rotation.x=h.rotation.z=0})}for(const l of n.dynCells){const c=n.t[l];this.fill(l,c===C.PIT?t[Gt+n.n+l]===1:c===C.FRAGILE&&t[Gt+n.n+l]===2)}this.targets(t,e)}fill(t,e){const n=this.fills.get(t);if(e&&!n){const s=qh(1,this.th);s.scale.set(1.2,1,1.2),s.position.copy(this.pos(t,-.72)),this.world.add(s),this.fills.set(t,s)}else!e&&n&&(n.removeFromParent(),this.fills.delete(t))}targets(t,e=!1){const n=this.L,s=lr(n,t),r=new Set,o=[];au(n,t,s,h=>r.add(h),o);let a=0,l=0;for(const[h,f]of this.mechs){const d=n.t[h],m=t[Gt+n.n+h];let v=0;if(d===C.PLATE?v=t[it.P]===h||t[it.E]===h||t[Gt+h]?1:0:d===C.LEVER||d===C.KEY||d===C.LOCK||d===C.PIVOT?v=m:d===C.TIMER?(f.num?.(m),v=m?1:0):d===C.DOOR||d===C.BRIDGE||d===C.RISER?v=Ul(n,t,h,s)?1:0:d===C.INVERTER?v=t[it.INV]:d===C.RECV?v=r.has(h)?1:0:d===C.CONV?v=Nl(n,h,s)!==n.a[h]?1:0:d===C.ECHO?v=t[it.MODE]===je.REC&&t[it.PAD]===h?1:0:d===C.RUNE?v=t[it.RUNE]:d===C.EXIT&&(v=t[it.WON]),v!==f.to&&!e&&(d===C.DOOR||d===C.BRIDGE||d===C.RISER))if(v){a++;const g=n.inputs.filter(p=>n.a[p]===n.a[h]);s[n.a[h]]&&g.forEach(p=>this.fx.link(this.pos(p,.2),this.pos(h,.3),Ts[n.a[h]]))}else l++;f.to=v,e&&(f.v=v,f.upd?.(v,this.T,0))}a?this.onSound("open"):l&&this.onSound("close");const c=new ae;let u=0;for(const h of o)for(const f of h){if(f.c<0)continue;const d=this.pos(f.c,.42),m=f===h[0],v=f===h[h.length-1],g=(p,_)=>{const x=Ui[p]*_,y=Ni[p]*_;for(const A of[.05,.13])c.makeScale(x?.52:A,A,y?.52:A),c.setPosition(d.x+x*.25,d.y,d.z+y*.25),this.beams.setMatrixAt(u++,c)};!m&&u<590&&g(f.din,-1),!v&&u<590&&g(f.dout,1)}this.beamN=u,this.beams.count=u,this.beams.instanceMatrix.needsUpdate=!0}play(t,e){const n=this.L,s=this.T,r=this.calm?.6:1,o=this.state;this.state=e,this.heroA.cur=this.ghostA.cur=0,this.boxes.forEach(v=>v.act.cur=0);let a=0,l=!1,c=0;this.clearHint();const u=(v,g,p,_,x,y=0)=>{v.segs.push({from:this.pos(g),to:this.pos(p,y),t0:s+v.cur,dur:_,kind:x}),v.cur+=_,a=Math.max(a,v.cur),c=v.cur},h=(v,g,p=0)=>this.turn.push({t:s+v,f:()=>this.onSound(g,p)}),f=(v,g)=>this.turn.push({t:s+v,f:g});let d=!1;for(const v of t)if(v.k==="move"){const g=v.who?this.ghostA:this.heroA,p=g.hero;if(v.how==="belt"){if(!l){l=!0;const _=a;this.heroA.cur=Math.max(this.heroA.cur,_),this.ghostA.cur=Math.max(this.ghostA.cur,_),this.boxes.forEach(x=>x.act.cur=Math.max(x.act.cur,_)),h(_,"belt")}}else if(v.how==="walk"){const _=v.d;f(g.cur,()=>{p.turn(_),p.wind=2.4,this.dust(this.pos(v.from),3)}),v.who||h(g.cur,"step",n.t[v.to])}else d||(d=!0,h(g.cur,"slide"));u(g,v.from,v.to,(v.how==="walk"?tr:v.how==="slide"?Yh:$h)*r,v.how==="walk"?"walk":"lin")}else if(v.k==="obj"){const g=this.boxes.find(p=>p.cell===v.from);if(!g)continue;if(v.how==="belt"&&!l){l=!0;const p=a;this.heroA.cur=Math.max(this.heroA.cur,p),this.ghostA.cur=Math.max(this.ghostA.cur,p),this.boxes.forEach(_=>_.act.cur=Math.max(_.act.cur,p)),h(p,"belt")}if(v.how==="push"||v.how==="pull"){h(g.act.cur,"push");const p=this.pos(v.from);f(g.act.cur,()=>this.dust(p,5))}if(u(g.act,v.from,v.to,(v.how==="slide"?Yh:v.how==="belt"?$h:tr)*r,"lin"),g.cell=v.to,v.fall){g.cell=-1,u(g.act,v.to,v.to,.22,"fall",-.72);const p=v.to;f(g.act.cur,()=>{g.g.removeFromParent(),this.fill(p,!0),this.dust(this.pos(p),14),this.onSound("fall")})}}else if(v.k==="tele"){const g=v.who===2?this.boxes.find(x=>x.cell===v.from)?.act:v.who?this.ghostA:this.heroA;if(v.who===2){const x=this.boxes.find(y=>y.cell===v.from);x&&(x.cell=v.to)}if(!g)continue;h(g.cur,"tele");const p=this.pos(v.from,.3),_=this.pos(v.to,.3);f(g.cur,()=>this.fx.burst(p,"#9ff",14,{ring:!0,v:1.4,g:-2})),f(g.cur+.14,()=>this.fx.burst(_,"#9ff",14,{ring:!0,v:1.4,g:-2})),u(g,v.from,v.to,.28,"tele")}else if(v.k==="use"){const g=v.who?this.ghostA:this.heroA,p=g.hero,_=this.pos(v.c,.5);f(g.cur,()=>{p.turn(v.d),p.wind=2,p.squash=.4,this.onSound("use"),this.fx.burst(_,"#fff1c0",10,{v:1.2,size:.16})});const x=this.pos(v.who?o[it.E]:o[it.P]);g.segs.push({from:x,to:x.clone().add(new rn(Ui[v.d]*.2,0,Ni[v.d]*.2)),t0:s+g.cur,dur:tr,kind:"bump"}),g.cur+=tr,a=Math.max(a,g.cur)}else if(v.k==="break"){const g=v.c;f(Math.max(.05,c-.03),()=>{const p=this.frag.get(g);p&&(this.onSound("break"),this.dust(this.pos(g),9),p.forEach((_,x)=>{const y=this.T+x*.03,A=_.position.y,w=()=>{const R=this.T-y;R>0&&(_.position.y=A-R*R*9,_.rotation.x+=.03*(x-1.5),_.rotation.z+=.02*(x&1?1:-1)),R<.6?this.turn.push({t:0,f:w}):_.visible=!1};w()}))})}else if(v.k==="key"){h(c,"key");const g=this.pos(v.c,.5);f(c,()=>this.fx.burst(g,"#ffd166",16))}else if(v.k==="unlock"){h(0,"open");const g=this.pos(v.c,.5);f(0,()=>this.fx.burst(g,"#ffd166",12))}else if(v.k==="rune"){h(c,"rune");const g=this.pos(v.c,.5);f(c,()=>this.fx.burst(g,"#c58bff",26,{life:1.1}))}else if(v.k==="rec")h(c,"ghost");else if(v.k==="ghost"){const g=v.c;f(c,()=>{this.ghost.show(!0),this.ghost.g.position.copy(this.pos(g)),this.ghost.turn(2),this.fx.burst(this.pos(g,.3),"#8dffdc",22,{ring:!0,v:1.8,g:-1}),this.onSound("ghost",1)})}else if(v.k==="ghostEnd"){const g=this.pos(v.c,.4);f(c,()=>{this.ghost.show(e[it.E]!==fi),this.fx.burst(g,"#8dffdc",14)})}else if(v.k==="win"){const g=v.c;f(c,()=>{this.winT=this.T;const p=this.pos(g,.2);this.onSound("win"),this.fx.burst(p,"#ffe39a",60,{v:3.2,up:6,life:1.3,size:.3}),this.fx.burst(p,this.th.trim,30,{ring:!0,v:3.4,up:.6,life:.9})})}const m=Math.min(tr*.8,a);return f(m,()=>{this.state===e&&!l&&this.targets(e)}),f(a,()=>{this.state===e&&this.targets(e)}),this.busyTo=s+a*.92,a}bump(t){const e=this.pos(this.state[it.P]);this.hero.turn(t),!this.heroA.segs.length&&(this.heroA.segs=[{from:e,to:e.clone().add(new rn(Ui[t]*.12,0,Ni[t]*.12)),t0:this.T,dur:.13,kind:"bump"}],this.onSound("bump"))}dust(t,e){this.fx.burst(t.clone().setY(.06),"#"+new vt(this.th.floor).multiplyScalar(.35).getHexString(),e,{v:.7,up:.5,size:.3,life:.5,g:.4})}clearHint(){this.marks.clear()}mark(t){const e=new ie,n=$(Ke(.56,.045),Ut("#fff6cf",{e:1.6}),0,0,0,!1);n.rotation.x=Math.PI/2,e.add(n,wn("#fff0b0",2.4,.55)),e.position.copy(this.pos(t,.75)),e.userData.bob=1,this.marks.add(e)}arrows(t){t.forEach(({c:e,d:n},s)=>{const r=new ie,o=$(sf(.62),new zn({color:"#fff6cf",transparent:!0,opacity:.95,depthTest:!1}),0,0,0,!1);o.renderOrder=8,r.add(o),r.position.copy(this.pos(e,.16)).add(new rn(Ui[n]*.5,0,Ni[n]*.5)),r.rotation.y=-n*Math.PI/2,r.userData.wave=s,this.marks.add(r)})}run(t){const e=t.hero;for(;t.segs.length;){const n=t.segs[0],s=(this.T-n.t0)/n.dur;if(s<0)break;const r=Math.min(1,s);if(n.kind==="walk"?(t.o.position.lerpVectors(n.from,n.to,r<.5?2*r*r:1-2*(1-r)**2),e&&(e.hop=Math.sin(r*Math.PI)*.13)):n.kind==="lin"?t.o.position.lerpVectors(n.from,n.to,r):n.kind==="fall"?t.o.position.lerpVectors(n.from,n.to,r*r):n.kind==="bump"?t.o.position.lerpVectors(n.from,n.to,Math.sin(r*Math.PI)):(t.o.position.copy(r<.5?n.from:n.to),t.o.scale.setScalar(Math.max(.01,Math.abs(1-2*r)))),s<1)return;t.segs.shift(),t.o.scale.setScalar(1),n.kind==="bump"&&t.o.position.copy(n.from),e&&(e.hop=0,(n.kind!=="lin"||!t.segs.length)&&(e.squash=n.kind==="fall"?1:.32),n.kind==="fall"&&(this.dust(n.to,12),this.onSound("step")))}}tick(t){t=Math.min(t,.05),this.T+=t*this.fast;const e=this.T;this.intro.value+=t,this.skyU.t.value=e,this.sun.shadow.intensity=Math.min(1,Math.max(0,this.intro.value-.5)*2.5);const n=this.later.filter(l=>l.t<=e);n.length&&(this.later=this.later.filter(l=>l.t>e),n.sort((l,c)=>l.t-c.t).forEach(l=>l.f()));const s=this.turn.filter(l=>l.t<=e);if(s.length){this.turn=this.turn.filter(c=>c.t>e);const l=this.state;s.sort((c,u)=>c.t-u.t).forEach(c=>{this.state===l&&c.f()})}let r=this.heroA.segs.length+this.ghostA.segs.length+this.turn.length>0||this.boxes.some(l=>l.act.segs.length);this.run(this.heroA),this.ghost.g.visible&&this.run(this.ghostA);for(const l of this.boxes)this.run(l.act);if(this.winT>=0){const l=Math.min(1,(e-this.winT)/1.1);this.hero.hop=Math.sin(Math.min(1,l*2.2)*Math.PI/2)*.35+l*l*3.2,this.hero.face+=t*(4+l*16);const c=l>.7?Math.max(.01,1-(l-.7)*3.3):1;this.hero.g.scale.setScalar(c),l>=1&&this.hero.show(!1),Math.random()<.5&&this.fx.burst(this.hero.g.position.clone().setY(.2),"#ffe39a",2,{v:.8,up:4,life:1,g:0})}else this.hero.g.scale.x<1&&!this.heroA.segs.length&&this.hero.g.scale.setScalar(1),this.hero.g.visible!==this.heroOn&&this.hero.show(this.heroOn);this.hero.tick(e,t),this.ghost.g.visible&&this.ghost.tick(e+1,t);for(const l of this.mechs.values()){const c=l.to-l.v;if(Math.abs(c)>.001&&(r=!0),Math.abs(c)>.001)l.v+=c*Math.min(1,t*l.speed);else if(l.v=l.to,!l.live){l.done||(l.upd?.(l.v,e,t),l.done=1);continue}l.done=0,l.upd?.(l.v,e,t)}for(const[l,c]of this.secrets){const u=this.state[it.P]===l;c.position.y+=((u?-.24:.3)-c.position.y)*Math.min(1,t*12)}for(const l of this.float.children){l.position.y=l.userData.y+Math.sin(e*.4+l.userData.p)*.25,l.rotation.y+=t*.03;for(const c of l.children)c.userData.spin&&(c.rotation.z+=c.userData.spin*t),c.userData.spinY&&(c.rotation.y+=c.userData.spinY*t)}this.motes&&(this.motes.position.y=e*.12%1,this.motes.position.x=Math.sin(e*.15)*.5,this.motes.material.opacity=(.5+.2*Math.sin(e))*Math.sin(e*.12%1*Math.PI)),this.beams.material.opacity=.42+Math.sin(e*9)*.06;for(const l of this.marks.children)if(l.userData.bob)l.position.y=.8+Math.sin(e*4)*.1,l.rotation.y=e;else{const c=Math.max(0,Math.sin(e*4-l.userData.wave*.7));l.scale.setScalar(.8+c*.3),l.children[0].material.opacity=.5+c*.5}this.fx.tick(t);const o=this.hero.g.position;this.center.lerp(new rn(o.x*.05,0,o.z*.05),1-Math.exp(-t*3));const a=this.winT>=0?.9:1;this.zoom+=(a-this.zoom)*(1-Math.exp(-t*2)),this.cam.position.copy(this.camBase).multiplyScalar(this.zoom).add(this.center).add(new rn(Math.sin(e*.23)*.12,0,0)),this.cam.lookAt(this.center),this.r.shadowMap.needsUpdate=r||this.intro.value<2||this.winT>=0||this.frames%3===0,this.r.render(this.scene,this.cam),this.frames++,t>.026&&this.slow++,this.frames>90&&(this.slow>50&&this.ratio>1&&(this.ratio=Math.max(1,this.ratio-.35),this.resize()),this.frames=this.slow=0)}pick(t,e){const n=this.canvas.getBoundingClientRect(),s=new Lp;s.setFromCamera(new ut((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.cam);const r=s.ray.intersectPlane(new ci(new rn(0,1,0),-.15),new rn);if(!r)return-1;const o=Math.floor(r.x+this.L.w/2),a=Math.floor(r.z+this.L.h/2);return o<0||a<0||o>=this.L.w||a>=this.L.h?-1:a*this.L.w+o}thumbs(t,e,n=112){const s={},r={r:this.ratio,L:this.L,s:this.state,i:this.inset,w:ys.indexOf(this.th)+1},o=document.createElement("canvas");o.width=o.height=n;const a=o.getContext("2d"),l=this.canvas.clientWidth,c=this.canvas.clientHeight;for(const u of t){const h=yn({rows:[u==="E"||u==="@"?"@ _ E":u[0]==="t"?`${u} _ @ E ${u}`:`${u} _ @ E`]});this.load(h,e),this.hero.show(this.heroOn=u==="@"),this.float.visible=!1,this.sky.visible=!1;const f=u==="E"?2:0,d=this.pos(f,.12);this.r.setPixelRatio(1),this.r.setSize(n,n,!1),this.cam.clearViewOffset(),this.cam.aspect=1,this.cam.position.set(d.x+.6,6.4,d.z+4.4),this.cam.lookAt(d.x,.1,d.z),this.cam.fov=13,this.cam.updateProjectionMatrix(),this.r.setClearColor(0,0);for(const m of this.mechs.values())m.upd?.(m.v,.4,0);this.r.shadowMap.needsUpdate=!0,this.motes.visible=!1,this.r.render(this.scene,this.cam),a.clearRect(0,0,n,n),a.drawImage(this.canvas,0,0),s[u]=o.toDataURL("image/webp",.85)}return this.cam.fov=24,this.sky.visible=this.float.visible=!0,this.ratio=r.r,r.L&&this.load(r.L,r.w,{state:r.s}),this.r.setPixelRatio(this.ratio),this.r.setSize(l,c,!1),this.frame(),s}}const C_=(function(){const t=typeof document<"u"&&document.createElement("link").relList;return t&&t.supports&&t.supports("modulepreload")?"modulepreload":"preload"})(),P_=function(i,t){return new URL(i,t).href},Kh={},rf=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(e.map(u=>{if(u=P_(u,n),u in Kh)return;Kh[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(n)for(let m=o.length-1;m>=0;m--){const v=o[m];if(v.href===u&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":C_,h||(d.as="script"),d.crossOrigin="",d.href=u,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((m,v)=>{d.addEventListener("load",m),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};let Li=null,jh=0;const er=new Map;let so=!1;async function ac(i,t){if(!Li&&!so)try{Li=new Worker(new URL(""+new URL("worker-BZ9rRZ_b.js",import.meta.url).href,import.meta.url),{type:"module"}),Li.onmessage=n=>{const s=er.get(n.data.id);if(s){if("tick"in n.data)return s.tick?.(n.data.tick);er.delete(n.data.id),"err"in n.data?s.no(new Error(n.data.err)):s.ok(n.data.ok)}},Li.onerror=()=>{so=!0,Li=null;const n=[...er.values()];er.clear(),n.forEach(s=>s.no(new Error("worker")))}}catch{so=!0}const e=async()=>{await new Promise(s=>setTimeout(s,60));const{compute:n}=await rf(async()=>{const{compute:s}=await import("./compute-Bu77rPJs.js");return{compute:s}},[],import.meta.url);return n(i,t??(()=>{}))};if(!Li)return e();try{return await new Promise((n,s)=>{er.set(++jh,{ok:n,no:s,tick:t}),Li.postMessage({id:jh,...i})})}catch(n){if(so)return e();throw n}}const D_=()=>{ac({kind:"solve",rows:["@ E"]}).catch(()=>{}),rf(()=>import("./compute-Bu77rPJs.js"),[],import.meta.url).catch(()=>{})},of=(i,t,e)=>ac({kind:"solve",rows:i,state:t,limit:e}),L_=(i,t)=>ac({kind:"daily",key:i},t),Be=[{v:1,id:"1-1",world:1,par:7,two:10,rows:["@ . Dr E",". . # #",". .+b Pr .",". . . ."]},{v:1,id:"1-2",world:1,par:14,two:19,rows:[". . . . .",". . . Pr .",". # .+b . .","@ . . . .","# . Dr # .","~ # E # #"]},{v:1,id:"1-3",world:1,par:20,two:26,rows:[". # # # # _","Pb . . Lr # #","# Dr! . . .+b @",". Dr . . ~ ~","# # # Db . .",". . . . # E"]},{v:1,id:"2-1",world:2,par:14,two:19,rows:["K # . @ #",". . .+b # E",". . . X .",". . .+b . #",". . . . #"]},{v:1,id:"2-2",world:2,par:28,two:37,rows:["# # # # # #",". K # Pr . .","# Dr . . .+b .","# # . # . .","# . . . X #","@ . # # E #"]},{v:1,id:"2-3",world:2,par:22,two:29,rows:[". . # # # #","K .+b . . . @","Pr . . .+b . .","# # Pr . . #","_ # # . . Dr","_ _ # . # E"]},{v:1,id:"3-1",world:3,par:20,two:26,rows:["# ~ f # #",". f # . E",".+b . . ~ ~",". f .+b f .","~ . # f @"]},{v:1,id:"3-2",world:3,par:24,two:32,rows:[". . . # . .",". @ . . . f","# .+b . f . f",". ^ . f # f",". . . ~ E ~",". . ~ # # ~"]},{v:1,id:"3-3",world:3,par:25,two:33,rows:["_ # g # _ _","_ # % # f .","# # . # . .",". # . . # @",". .+b ^ . .+b f","f . . . ^ ~","~ f f f # E"]},{v:1,id:"4-1",world:4,par:20,two:26,rows:[". * . * *","* E * . *","@ # . # *","* . . * *","# *+b * * *","# * . # ."]},{v:1,id:"4-2",world:4,par:26,two:34,rows:["# * . *+b . .","* * . * # *","*+b * *+b * . #","* # @ * * .","E # # * . *",". * * * # *","# # # . . ."]},{v:1,id:"4-3",world:4,par:29,two:38,rows:["~ * . * . #",". * . Pr * *",". *+b * * . *","@ * . * . *",". . . * *+b .","# Dr # # # #","# * * * . E"]},{v:1,id:"5-1",world:5,par:21,two:28,rows:["c< . cv c^ Pr",". .+b .+b # .","# . cv . Pr",". . # . #","@ Dr . # #","# . E # _"]},{v:1,id:"5-2",world:5,par:33,two:43,rows:["# . . Pr . .",". . . . . .","# # c>r .+b . #","c>r @ . # c<r #","E # . . . .","# # . . . .","_ # . . c<r ."]},{v:1,id:"5-3",world:5,par:39,two:51,rows:["# # . . . #",". .+b . Lb . .","cvb c>r c>r . . .","@ . . ~ Pr .","c<b .+b . . . #","# cvb . # Dr #","# ~ # . . E"]},{v:1,id:"6-1",world:6,par:18,two:24,rows:[". . Pr t1 t1",". # @ # .+b",". .+b . # Pr",". . . Dr #",". . # E #"]},{v:1,id:"6-2",world:6,par:25,two:33,rows:[". t1 . t2 # # #",". . . t1 . % g","~ .+b Dr . Pr # #",". . # . t2 . _",". @ . . # . _","# . # # E Dr _","~ . # . . . _"]},{v:1,id:"6-3",world:6,par:34,two:45,rows:[". t1 # ~ . .",". .+b . t1 . .",". .+b # t2 Pr .","# . # . . #","# # . . @ t2","_ # . # # Dr","_ # # # # E"]},{v:1,id:"7-1",world:7,par:21,two:28,rows:["l> . . M/ #","# . . .+b .",". . .+b Rr #","# . . .+b .",". . .+b # @",". . . E Dr"]},{v:1,id:"7-2",world:7,par:35,two:46,rows:[". # # l> M/ #",". Dr! . .+b . .",". . # . . .",". .+/ . # Rr .","# @ # # # .","l> . . . M/ #","# Db .+/ . Rb #",". Dr .+\\ # # #","E # . # _ _"]},{v:1,id:"7-3",world:7,par:52,two:68,rows:["l> . . . M/ #",". . . .+/ . .","@ . . . . .",". # Db # Rr .","# # Dr . # .","l> Dr! . . M/ .",". . .+/ . Rb .","E Db # # # #",". . # _ _ _"]},{v:1,id:"8-1",world:8,par:26,two:34,rows:[". .+b . I . .",". . .+b . . #",". . . . . .",". . . . . #",". . Br! @ # #",". # . # . #","# # . Dr . #","_ # # E # #"]},{v:1,id:"8-2",world:8,par:45,two:59,rows:[". . # . . #",". # . . . .",". . . # . #",". # . . Pr #",". . .+b Br . I",". @ Pr Dr! # #","# # # Dr # #","# . . . . E"]},{v:1,id:"8-3",world:8,par:50,two:65,rows:["# # . . . .",". .+b . . . .",". Db! Pb . . .","# Dr! # # . .","@ . . . # I",". Dr . . . #","# . # . . #","E . . # . #"]},{v:1,id:"9-1",world:9,par:28,two:37,rows:[". . . e4 . .",". # Dr . Pr .",".+b . . # @ .",". . # . . #","Lb # # . Db E"]},{v:1,id:"9-2",world:9,par:33,two:43,rows:["_ # # e4 . . @","# Lb . f . Pr .","g % . . Dr f #","# # # Dr! # # #","_ # . Dr . Db E"]},{v:1,id:"9-3",world:9,par:39,two:51,rows:["Lb # # . # .",". . # . . .","Lb . # Pr e4 Lb","# Dr Pb . # #",". . @ Db E #"]},{v:1,id:"10-1",world:10,par:32,two:42,rows:[". . . . .",". .+m # Pr .",". @ . Dr #","# ~ . Dr .","# # ~ E #"]},{v:1,id:"10-2",world:10,par:46,two:60,rows:[". ~ .+b K . #",". # . * . .",". . Pr * # .","@ . # f .+m .",". .+b .+b X . #","# Dr . ~ # t1","# # t1 # # E"]},{v:1,id:"10-3",world:10,par:43,two:56,rows:[".+m # # # # #",". . Dr! # I #",". . Pr @ Dr .",". . # f .+b *","# # E # Dr! .",". . Dr! . Dr .","# # # ~ * ."]}],ro=[["1-3","2-2","2-3","3-1","3-2","3-3","4-1","4-2","4-3","5-1","5-2","5-3","6-1","6-3","7-1","7-2","7-3","8-1","8-2","8-3","9-1","9-2","10-1","10-2","s-3"]],pi=[{v:1,id:"s-3",world:3,par:38,two:50,rows:["K # . . . #","Db . Pr . K .",". Pb . .+b # @",". . . . Dr #","# . . # X #","# . # . X .","# # # . . E"]},{v:1,id:"s-6",world:6,par:48,two:63,rows:[". . # . . t1","Pr .+b # . # .",". . @ # ~ ~","t2 . .+b t2 Dr .+b",". . # # . t1",". . ~ # # ~",". . # # # E"]},{v:1,id:"s-9",world:9,par:37,two:49,rows:["Lb e4 Pr Pb # Lb","# . . . Dr .","# # # . # Lb","# # . . # #","# . @ Dr! Db E"]}],Jh=[{rows:[". . . . #",". .+b . Pr #","@ . . . Dr",". . . # E"],moves:[0,1,1,2,1,1,2]},{rows:["K . . . #",". .+b . Pr .","@ . . . X",". # Dr # .",". . . . E"],moves:[2,2,1,1,1,1]},{rows:[". f . . .","f .+b ~ f .","@ f . . f",". . f . E"],moves:[1,1,1,1,2]},{rows:[". * * * #","* *+b * * .","@ * * . *",". * # * *","# * * * E"],moves:[1,1,2]},{rows:[". . . . .",". .+b c> c> cv","@ . . # Pr",". . . . .","# E Dr . #"],moves:[1,2,2]},{rows:[". t1 # . Pr",". . # . .+b","@ . # . t1","# # # Dr #","# E . . #"],moves:[0,0,1,0,3,2,2,2,3,3]},{rows:["l> . . M/ .",". . . . .","@ . . Rr .","# Dr # # #",". . . E #"],moves:[0,1,0,1,1,2,2,3,2,2,1,1]},{rows:[". . I . .",". . . . .","# Dr! # Dr #","@ . # . .",". . # . E"],moves:[1,0,0,1,0,1,2,2,1,2]},{rows:[". e3 . . Pr",". . . . .","@ . # . .","# # # Dr #","# E . . #"],moves:[0,0,1,1,1,1,2,2,3,2,2,3,3]},{rows:[". . . . .",". .+m . Pr .","@ . . . .","# # Dr # #",". . . E ."],moves:[0,1,1,2,2,2,1]}],ko="retour-impossible",af=ko+"-secours",lc=()=>({v:1,best:{},stars:{},runes:[],trophies:[],look:"oko",set:{music:.6,sfx:.8,vib:!0,pad:!1,lang:"fr",calm:!1},stats:{moves:0,undos:0,wins:0,hints:0,time:0,clean:0,made:0,echo:0},daily:{last:"",streak:0,done:{}},cur:null,rev:0,t:0,last:"",mine:[],owned:[]});function lf(i,t){for(const e of Object.keys(t)){const n=i[e],s=t[e];e!=="cur"&&(typeof n!=typeof s||Array.isArray(n)!==Array.isArray(s)||n===null)&&(i[e]=s)}return i.cur&&(typeof i.cur.id!="string"||!Array.isArray(i.cur.moves))&&(i.cur=null),i}const Z=(()=>{const i=lc();for(const t of[ko,af])try{const e=JSON.parse(localStorage.getItem(t)||"{}");if(e&&e.v===1)return lf({...i,...e,set:{...i.set,...e.set},stats:{...i.stats,...e.stats},daily:{...i.daily,...e.daily}},i)}catch{}return i})();let Co=0,I_=0;function ti(){clearTimeout(Co),Co=0,Z.t=Math.max(Date.now(),Z.t+1),cf(Z);try{const i=JSON.stringify(Z);localStorage.setItem(ko,i),++I_%8===1&&localStorage.setItem(af,i)}catch{}}function Qe(){Co||(Co=window.setTimeout(ti,120))}function U_(){const i=Z.set,t=Z.mine;Object.assign(Z,lc(),{set:i,mine:t}),ti()}addEventListener("pagehide",ti);document.addEventListener("visibilitychange",()=>{document.hidden&&ti()});let ki=null,oo=!1,Ra=!1;function cf(i){if(ki){if(oo){Ra=!0;return}oo=!0;try{const t=ki.transaction("s","readwrite",{durability:"strict"}),e=()=>{oo=!1,Ra&&(Ra=!1,cf(Z))};t.oncomplete=t.onabort=t.onerror=e,t.objectStore("s").put(JSON.stringify(i),"jeu")}catch{oo=!1}}}function N_(){const i=new Promise(e=>{try{const n=indexedDB.open(ko,1);n.onupgradeneeded=()=>n.result.createObjectStore("s"),n.onerror=n.onblocked=()=>e(),n.onsuccess=()=>{ki=n.result,ki.onversionchange=()=>{ki?.close(),ki=null};const s=ki.transaction("s").objectStore("s").get("jeu");s.onerror=()=>e(),s.onsuccess=()=>{if(!t)try{const r=JSON.parse(s.result??"null");if(r?.v===1&&(r.t??0)>(Z.t??0)){const o=lc();Object.assign(Z,lf({...o,...r,set:{...o.set,...r.set},stats:{...o.stats,...r.stats},daily:{...o.daily,...r.daily}},o))}}catch{}e()}}}catch{e()}});let t=!1;try{navigator.storage?.persist?.().catch(()=>{})}catch{}return Promise.race([i,new Promise(e=>setTimeout(()=>{t=!0,e()},1e3))])}const cc={play:"Jouer",cont:"Continuer",daily:"Défi du jour",worlds:"Mondes",trophies:"Trophées",looks:"Personnages",editor:"Éditeur",settings:"Réglages",others:"Autres jeux",pause:"Pause",resume:"Reprendre",restart:"Recommencer",undo:"Annuler",redo:"Rétablir",hint:"Indice",quit:"Quitter",quitQ:"Quitter la salle ?",quitP:"Ta partie est gardée.",stay:"Rester",next:"Suivant",replay:"Rejouer",back:"Retour",close:"Fermer",win1:"Sorti !",win2:"Bien vu !",win3:"Impossible ? Non.",moves:"déplacements",record:"record",newRec:"nouveau record",perfect:"optimal",music:"Musique",sfx:"Bruitages",vib:"Vibrations",pad:"Flèches à l’écran",calm:"Animations rapides",lang:"Langue",wipe:"Effacer ma progression",wipeQ:"Tout effacer ?",wipeP:"Étoiles, trophées et personnages seront perdus. Tes salles sont gardées.",erase:"Effacer",cancel:"Annuler",progress:"Progression",rooms:"salles",streak:"jours de suite",undos:"retours en arrière",hours:"temps de jeu",hints:"indices",choose:"Choisir",chosen:"Choisi",wait:"Une salle se construit…",fail:"La salle du jour n’a pas pu être construite.",secret:"Salle secrète ouverte !",newLook:"Nouveau personnage !",trophy:"Trophée :",dead:"D’ici, plus d’issue. Reviens en arrière.",unsure:"Cette situation est trop vaste pour être calculée.",offline:"Pas de connexion","h.push":"Une caisse n’est pas à sa place.","h.pull":"L’aimant suit quand tu t’éloignes.","h.lever":"Un levier peut tout changer.","h.timer":"Le sablier compte tes pas.","h.inv":"Et si tout était à l’envers ?","h.pivot":"La lumière attend un autre angle.","h.key":"Il te faut une clé.","h.lock":"Ta clé ouvre une serrure.","h.tele":"Passe par un téléporteur.","h.plate":"Une dalle a besoin de poids.","h.echo":"Ton écho refera tes pas.","h.exit":"La voie est libre.",w1:"Le Réveil",w2:"Les Ruines oubliées",w3:"Le Temple fragile",w4:"Les Profondeurs glacées",w5:"L’Usine abandonnée",w6:"Le Labyrinthe quantique",w7:"La Chambre des miroirs",w8:"Le Monde inversé",w9:"Les Échos du passé",w10:"Le Retour impossible",secrets:"Salle secrète","t.first":"Premier pas","t.first.d":"Sortir d’une salle","t.ten":"Habitué des lieux","t.ten.d":"Sortir de 10 salles","t.all":"Retour possible","t.all.d":"Sortir des 30 salles","t.s30":"Astronome","t.s30.d":"Gagner 30 étoiles","t.s90":"Voûte céleste","t.s90.d":"Gagner 90 étoiles","t.clean":"Sans regret","t.clean.d":"Trois étoiles sans annuler, dès le monde 4","t.undo":"Reculer pour mieux sauter","t.undo.d":"Annuler 200 déplacements","t.echo":"Déjà vu","t.echo.d":"Finir une salle avec ton écho","t.rune":"Passe-muraille","t.rune.d":"Trouver les 3 cristaux cachés","t.week":"Rendez-vous","t.week.d":"7 défis du jour de suite","t.walk":"Mille pas en arrière","t.walk.d":"Faire 1000 déplacements","t.made":"Architecte","t.made.d":"Créer une salle vérifiée",new:"Nouvelle salle",import:"Importer",importP:"Colle ici une salle exportée.",badJson:"Cette salle est illisible.",copied:"Copié !",copy:"Copier",share:"Lien à partager",dup:"Dupliquer",del:"Supprimer",delQ:"Supprimer cette salle ?",test:"Tester",verify:"Vérifier",checking:"Recherche d’une solution…",ok:"Salle réalisable",okP:"Minimum prouvé :",ko:"Aucune sortie possible",koP:"Toutes les situations ont été essayées.",maybe:"Trop vaste pour conclure",maybeP:"Ni la sortie ni le minimum ne sont prouvés. La salle n’est pas validée.",seeSol:"Voir la solution",diff:"Difficulté",name:"Nom",width:"Largeur",height:"Hauteur",two:"Deux étoiles",mood:"Ambiance",unver:"À vérifier",untitled:"Sans nom","e.noStart":"Il manque le personnage.","e.noExit":"Il manque la sortie.","e.pair":"Chaque téléporteur doit avoir sa paire.","p.hand":"Modifier une case","p..":"Sol","p.#":"Mur","p._":"Vide","p.@":"Départ","p.E":"Sortie","p.+b":"Caisse","p.+m":"Aimant","p.+/":"Caisse miroir","p.~":"Trou","p.*":"Glace","p.f":"Dalle fragile","p.%":"Passage secret","p.P":"Plaque","p.L":"Levier","p.T":"Sablier","p.I":"Inverseur","p.D":"Porte","p.B":"Pont","p.W":"Mur mobile","p.K":"Clé","p.X":"Serrure","p.>":"Sens unique","p.c":"Tapis roulant","p.t":"Téléporteur","p.e":"Dalle d’écho","p.l":"Émetteur de lumière","p.R":"Récepteur","p.M":"Miroir pivotant",inv:"Inversé","n.1-1":"Si près, si loin","n.1-2":"Une de trop","n.1-3":"Un levier, deux portes","n.2-1":"L’autre côté","n.2-2":"La même caisse","n.2-3":"Le poids des clés","n.3-1":"Sur la pointe","n.3-2":"Boucher les trous","n.3-3":"Jamais deux fois","n.4-1":"Première glissade","n.4-2":"Coup de billard","n.4-3":"La banquise","n.5-1":"Horaires d’usine","n.5-2":"Chaîne de tri","n.5-3":"Marche arrière","n.6-1":"Ici et là","n.6-2":"Ni ici ni là","n.6-3":"Colis express","n.7-1":"Un rayon suffit","n.7-2":"Double foyer","n.7-3":"Angle mort","n.8-1":"Oui veut dire non","n.8-2":"L’envers du sol","n.8-3":"Noir puis blanc","n.9-1":"Toi, il y a quatre pas","n.9-2":"Le long détour","n.9-3":"À quatre mains","n.10-1":"Reculer pour avancer","n.10-2":"Tout ce que tu sais","n.10-3":"Le retour impossible","n.s-3":"La chapelle creuse","n.s-6":"Six sorties, une seule bonne","n.s-9":"Le chœur des échos"},O_={play:"Play",cont:"Continue",daily:"Daily puzzle",worlds:"Worlds",trophies:"Trophies",looks:"Characters",editor:"Editor",settings:"Settings",others:"Other games",pause:"Paused",resume:"Resume",restart:"Restart",undo:"Undo",redo:"Redo",hint:"Hint",quit:"Leave",quitQ:"Leave this room?",quitP:"Your game is saved.",stay:"Stay",next:"Next",replay:"Replay",back:"Back",close:"Close",win1:"You're out!",win2:"Well spotted!",win3:"Impossible? No.",moves:"moves",record:"best",newRec:"new best",perfect:"optimal",music:"Music",sfx:"Sounds",vib:"Vibration",pad:"On-screen arrows",calm:"Fast animations",lang:"Language",wipe:"Erase my progress",wipeQ:"Erase everything?",wipeP:"Stars, trophies and characters will be lost. Your rooms are kept.",erase:"Erase",cancel:"Cancel",progress:"Progress",rooms:"rooms",streak:"days in a row",undos:"steps back",hours:"play time",hints:"hints",choose:"Choose",chosen:"Chosen",wait:"A room is being built…",fail:"Today's room could not be built.",secret:"Secret room unlocked!",newLook:"New character!",trophy:"Trophy:",dead:"No way out from here. Step back.",unsure:"This position is too vast to compute.",offline:"No connection","h.push":"A crate is not where it should be.","h.pull":"The magnet follows when you walk away.","h.lever":"A lever could change everything.","h.timer":"The hourglass counts your steps.","h.inv":"What if everything were reversed?","h.pivot":"The light needs another angle.","h.key":"You need a key.","h.lock":"Your key opens a lock.","h.tele":"Take a teleporter.","h.plate":"A plate needs weight.","h.echo":"Your echo will repeat your steps.","h.exit":"The way is clear.",w1:"The Awakening",w2:"The Forgotten Ruins",w3:"The Fragile Temple",w4:"The Frozen Depths",w5:"The Abandoned Factory",w6:"The Quantum Maze",w7:"The Mirror Chamber",w8:"The Inverted World",w9:"Echoes of the Past",w10:"The Impossible Return",secrets:"Secret room","t.first":"First step","t.first.d":"Leave one room","t.ten":"Regular visitor","t.ten.d":"Leave 10 rooms","t.all":"Possible return","t.all.d":"Leave all 30 rooms","t.s30":"Stargazer","t.s30.d":"Earn 30 stars","t.s90":"Starry vault","t.s90.d":"Earn 90 stars","t.clean":"No regrets","t.clean.d":"Three stars without undo, from world 4","t.undo":"Run-up","t.undo.d":"Undo 200 moves","t.echo":"Déjà vu","t.echo.d":"Finish a room with your echo","t.rune":"Through the walls","t.rune.d":"Find the 3 hidden crystals","t.week":"Appointment","t.week.d":"7 daily puzzles in a row","t.walk":"A thousand steps","t.walk.d":"Make 1000 moves","t.made":"Architect","t.made.d":"Build a verified room",new:"New room",import:"Import",importP:"Paste an exported room here.",badJson:"This room can't be read.",copied:"Copied!",copy:"Copy",share:"Link to share",dup:"Duplicate",del:"Delete",delQ:"Delete this room?",test:"Test",verify:"Verify",checking:"Looking for a solution…",ok:"Room can be solved",okP:"Proven minimum:",ko:"No way out",koP:"Every position was tried.",maybe:"Too vast to decide",maybeP:"Neither the exit nor the minimum is proven. The room is not validated.",seeSol:"Watch the solution",diff:"Difficulty",name:"Name",width:"Width",height:"Height",two:"Two stars",mood:"Mood",unver:"Not verified",untitled:"Untitled","e.noStart":"The character is missing.","e.noExit":"The exit is missing.","e.pair":"Each teleporter needs its twin.","p.hand":"Edit a tile","p..":"Floor","p.#":"Wall","p._":"Void","p.@":"Start","p.E":"Exit","p.+b":"Crate","p.+m":"Magnet","p.+/":"Mirror crate","p.~":"Pit","p.*":"Ice","p.f":"Fragile tile","p.%":"Secret passage","p.P":"Pressure plate","p.L":"Lever","p.T":"Hourglass","p.I":"Inverter","p.D":"Door","p.B":"Bridge","p.W":"Moving wall","p.K":"Key","p.X":"Lock","p.>":"One way","p.c":"Conveyor","p.t":"Teleporter","p.e":"Echo pad","p.l":"Light emitter","p.R":"Receiver","p.M":"Turning mirror",inv:"Reversed","n.1-1":"So near, so far","n.1-2":"One too many","n.1-3":"One lever, two doors","n.2-1":"The other side","n.2-2":"The same crate","n.2-3":"The weight of keys","n.3-1":"On tiptoe","n.3-2":"Filling the gaps","n.3-3":"Never twice","n.4-1":"First slide","n.4-2":"Billiard shot","n.4-3":"The ice floe","n.5-1":"Factory hours","n.5-2":"Sorting line","n.5-3":"Reverse gear","n.6-1":"Here and there","n.6-2":"Neither here nor there","n.6-3":"Express parcel","n.7-1":"One beam will do","n.7-2":"Double focus","n.7-3":"Blind spot","n.8-1":"Yes means no","n.8-2":"Under the floor","n.8-3":"Black then white","n.9-1":"You, four steps ago","n.9-2":"The long way round","n.9-3":"Four hands","n.10-1":"Back to go forward","n.10-2":"All you know","n.10-3":"The impossible return","n.s-3":"The hollow chapel","n.s-6":"Many doors, one exit","n.s-9":"The choir of echoes"},F_={play:"Jugar",cont:"Continuar",daily:"Reto del día",worlds:"Mundos",trophies:"Trofeos",looks:"Personajes",editor:"Editor",settings:"Ajustes",others:"Otros juegos",pause:"Pausa",resume:"Reanudar",restart:"Reiniciar",undo:"Deshacer",redo:"Rehacer",hint:"Pista",quit:"Salir",quitQ:"¿Salir de la sala?",quitP:"Tu partida queda guardada.",stay:"Quedarme",next:"Siguiente",replay:"Repetir",back:"Atrás",close:"Cerrar",win1:"¡Fuera!",win2:"¡Bien visto!",win3:"¿Imposible? No.",moves:"movimientos",record:"récord",newRec:"nuevo récord",perfect:"óptimo",music:"Música",sfx:"Efectos",vib:"Vibración",pad:"Flechas en pantalla",calm:"Animaciones rápidas",lang:"Idioma",wipe:"Borrar mi progreso",wipeQ:"¿Borrar todo?",wipeP:"Perderás estrellas, trofeos y personajes. Tus salas se conservan.",erase:"Borrar",cancel:"Cancelar",progress:"Progreso",rooms:"salas",streak:"días seguidos",undos:"pasos atrás",hours:"tiempo de juego",hints:"pistas",choose:"Elegir",chosen:"Elegido",wait:"Construyendo una sala…",fail:"No se pudo construir la sala de hoy.",secret:"¡Sala secreta abierta!",newLook:"¡Nuevo personaje!",trophy:"Trofeo:",dead:"Desde aquí no hay salida. Retrocede.",unsure:"Esta situación es demasiado amplia para calcularla.",offline:"Sin conexión","h.push":"Una caja no está en su sitio.","h.pull":"El imán te sigue cuando te alejas.","h.lever":"Una palanca puede cambiarlo todo.","h.timer":"El reloj de arena cuenta tus pasos.","h.inv":"¿Y si todo fuera al revés?","h.pivot":"La luz necesita otro ángulo.","h.key":"Necesitas una llave.","h.lock":"Tu llave abre una cerradura.","h.tele":"Usa un teletransportador.","h.plate":"Una losa necesita peso.","h.echo":"Tu eco repetirá tus pasos.","h.exit":"El camino está libre.",w1:"El Despertar",w2:"Las Ruinas olvidadas",w3:"El Templo frágil",w4:"Las Profundidades heladas",w5:"La Fábrica abandonada",w6:"El Laberinto cuántico",w7:"La Cámara de los espejos",w8:"El Mundo invertido",w9:"Los Ecos del pasado",w10:"El Regreso imposible",secrets:"Sala secreta","t.first":"Primer paso","t.first.d":"Salir de una sala","t.ten":"Asiduo","t.ten.d":"Salir de 10 salas","t.all":"Regreso posible","t.all.d":"Salir de las 30 salas","t.s30":"Astrónomo","t.s30.d":"Ganar 30 estrellas","t.s90":"Bóveda celeste","t.s90.d":"Ganar 90 estrellas","t.clean":"Sin arrepentirse","t.clean.d":"Tres estrellas sin deshacer, desde el mundo 4","t.undo":"Tomar impulso","t.undo.d":"Deshacer 200 movimientos","t.echo":"Déjà vu","t.echo.d":"Terminar una sala con tu eco","t.rune":"Atraviesamuros","t.rune.d":"Encontrar los 3 cristales ocultos","t.week":"Cita diaria","t.week.d":"7 retos diarios seguidos","t.walk":"Mil pasos","t.walk.d":"Hacer 1000 movimientos","t.made":"Arquitecto","t.made.d":"Crear una sala verificada",new:"Nueva sala",import:"Importar",importP:"Pega aquí una sala exportada.",badJson:"Esta sala no se puede leer.",copied:"¡Copiado!",copy:"Copiar",share:"Enlace para compartir",dup:"Duplicar",del:"Eliminar",delQ:"¿Eliminar esta sala?",test:"Probar",verify:"Verificar",checking:"Buscando una solución…",ok:"Sala resoluble",okP:"Mínimo demostrado:",ko:"Sin salida posible",koP:"Se han probado todas las situaciones.",maybe:"Demasiado amplia para decidir",maybeP:"Ni la salida ni el mínimo están demostrados. La sala no está validada.",seeSol:"Ver la solución",diff:"Dificultad",name:"Nombre",width:"Ancho",height:"Alto",two:"Dos estrellas",mood:"Ambiente",unver:"Sin verificar",untitled:"Sin nombre","e.noStart":"Falta el personaje.","e.noExit":"Falta la salida.","e.pair":"Cada teletransportador necesita su par.","p.hand":"Editar una casilla","p..":"Suelo","p.#":"Muro","p._":"Vacío","p.@":"Inicio","p.E":"Salida","p.+b":"Caja","p.+m":"Imán","p.+/":"Caja espejo","p.~":"Foso","p.*":"Hielo","p.f":"Losa frágil","p.%":"Pasaje secreto","p.P":"Placa","p.L":"Palanca","p.T":"Reloj de arena","p.I":"Inversor","p.D":"Puerta","p.B":"Puente","p.W":"Muro móvil","p.K":"Llave","p.X":"Cerradura","p.>":"Sentido único","p.c":"Cinta transportadora","p.t":"Teletransportador","p.e":"Losa de eco","p.l":"Emisor de luz","p.R":"Receptor","p.M":"Espejo giratorio",inv:"Invertido","n.1-1":"Tan cerca, tan lejos","n.1-2":"Una de más","n.1-3":"Una palanca, dos puertas","n.2-1":"El otro lado","n.2-2":"La misma caja","n.2-3":"El peso de las llaves","n.3-1":"De puntillas","n.3-2":"Tapar los huecos","n.3-3":"Nunca dos veces","n.4-1":"Primer resbalón","n.4-2":"Carambola","n.4-3":"La banquisa","n.5-1":"Turno de fábrica","n.5-2":"Cadena de clasificación","n.5-3":"Marcha atrás","n.6-1":"Aquí y allá","n.6-2":"Ni aquí ni allá","n.6-3":"Paquete exprés","n.7-1":"Basta un rayo","n.7-2":"Doble foco","n.7-3":"Ángulo muerto","n.8-1":"Sí quiere decir no","n.8-2":"El revés del suelo","n.8-3":"Negro y luego blanco","n.9-1":"Tú, hace cuatro pasos","n.9-2":"El gran rodeo","n.9-3":"A cuatro manos","n.10-1":"Retroceder para avanzar","n.10-2":"Todo lo que sabes","n.10-3":"El regreso imposible","n.s-3":"La capilla hueca","n.s-6":"Muchas puertas, una salida","n.s-9":"El coro de los ecos"},k_={play:"Spielen",cont:"Weiter",daily:"Tagesrätsel",worlds:"Welten",trophies:"Trophäen",looks:"Figuren",editor:"Editor",settings:"Einstellungen",others:"Weitere Spiele",pause:"Pause",resume:"Fortsetzen",restart:"Neu starten",undo:"Zurück",redo:"Wiederholen",hint:"Tipp",quit:"Verlassen",quitQ:"Raum verlassen?",quitP:"Dein Spiel wird gespeichert.",stay:"Bleiben",next:"Weiter",replay:"Nochmal",back:"Zurück",close:"Schließen",win1:"Entkommen!",win2:"Gut gesehen!",win3:"Unmöglich? Nein.",moves:"Züge",record:"Rekord",newRec:"neuer Rekord",perfect:"optimal",music:"Musik",sfx:"Geräusche",vib:"Vibration",pad:"Pfeile auf dem Bildschirm",calm:"Schnelle Animationen",lang:"Sprache",wipe:"Fortschritt löschen",wipeQ:"Alles löschen?",wipeP:"Sterne, Trophäen und Figuren gehen verloren. Deine Räume bleiben.",erase:"Löschen",cancel:"Abbrechen",progress:"Fortschritt",rooms:"Räume",streak:"Tage in Folge",undos:"Schritte zurück",hours:"Spielzeit",hints:"Tipps",choose:"Wählen",chosen:"Gewählt",wait:"Ein Raum entsteht…",fail:"Der heutige Raum konnte nicht gebaut werden.",secret:"Geheimraum geöffnet!",newLook:"Neue Figur!",trophy:"Trophäe:",dead:"Von hier führt kein Weg hinaus. Geh zurück.",unsure:"Diese Lage ist zu groß zum Berechnen.",offline:"Keine Verbindung","h.push":"Eine Kiste steht nicht richtig.","h.pull":"Der Magnet folgt, wenn du weggehst.","h.lever":"Ein Hebel kann alles ändern.","h.timer":"Die Sanduhr zählt deine Schritte.","h.inv":"Und wenn alles umgekehrt wäre?","h.pivot":"Das Licht braucht einen anderen Winkel.","h.key":"Du brauchst einen Schlüssel.","h.lock":"Dein Schlüssel öffnet ein Schloss.","h.tele":"Nimm einen Teleporter.","h.plate":"Eine Platte braucht Gewicht.","h.echo":"Dein Echo wiederholt deine Schritte.","h.exit":"Der Weg ist frei.",w1:"Das Erwachen",w2:"Die vergessenen Ruinen",w3:"Der brüchige Tempel",w4:"Die eisigen Tiefen",w5:"Die verlassene Fabrik",w6:"Das Quantenlabyrinth",w7:"Die Spiegelkammer",w8:"Die verkehrte Welt",w9:"Echos der Vergangenheit",w10:"Die unmögliche Rückkehr",secrets:"Geheimraum","t.first":"Erster Schritt","t.first.d":"Einen Raum verlassen","t.ten":"Stammgast","t.ten.d":"10 Räume verlassen","t.all":"Mögliche Rückkehr","t.all.d":"Alle 30 Räume verlassen","t.s30":"Sterngucker","t.s30.d":"30 Sterne sammeln","t.s90":"Sternengewölbe","t.s90.d":"90 Sterne sammeln","t.clean":"Ohne Reue","t.clean.d":"Drei Sterne ohne Zurück, ab Welt 4","t.undo":"Anlauf nehmen","t.undo.d":"200 Züge zurücknehmen","t.echo":"Déjà-vu","t.echo.d":"Einen Raum mit deinem Echo schaffen","t.rune":"Durch die Wand","t.rune.d":"Die 3 versteckten Kristalle finden","t.week":"Verabredung","t.week.d":"7 Tagesrätsel in Folge","t.walk":"Tausend Schritte","t.walk.d":"1000 Züge machen","t.made":"Architekt","t.made.d":"Einen geprüften Raum bauen",new:"Neuer Raum",import:"Importieren",importP:"Füge hier einen exportierten Raum ein.",badJson:"Dieser Raum ist nicht lesbar.",copied:"Kopiert!",copy:"Kopieren",share:"Link zum Teilen",dup:"Duplizieren",del:"Löschen",delQ:"Diesen Raum löschen?",test:"Testen",verify:"Prüfen",checking:"Suche nach einer Lösung…",ok:"Raum ist lösbar",okP:"Bewiesenes Minimum:",ko:"Kein Ausweg",koP:"Alle Lagen wurden geprüft.",maybe:"Zu groß für ein Urteil",maybeP:"Weder Ausweg noch Minimum sind bewiesen. Der Raum ist nicht bestätigt.",seeSol:"Lösung ansehen",diff:"Schwierigkeit",name:"Name",width:"Breite",height:"Höhe",two:"Zwei Sterne",mood:"Stimmung",unver:"Ungeprüft",untitled:"Ohne Namen","e.noStart":"Die Figur fehlt.","e.noExit":"Der Ausgang fehlt.","e.pair":"Jeder Teleporter braucht sein Gegenstück.","p.hand":"Feld bearbeiten","p..":"Boden","p.#":"Mauer","p._":"Leere","p.@":"Start","p.E":"Ausgang","p.+b":"Kiste","p.+m":"Magnet","p.+/":"Spiegelkiste","p.~":"Loch","p.*":"Eis","p.f":"Brüchige Platte","p.%":"Geheimgang","p.P":"Druckplatte","p.L":"Hebel","p.T":"Sanduhr","p.I":"Umkehrer","p.D":"Tür","p.B":"Brücke","p.W":"Bewegliche Mauer","p.K":"Schlüssel","p.X":"Schloss","p.>":"Einbahn","p.c":"Förderband","p.t":"Teleporter","p.e":"Echo-Platte","p.l":"Lichtquelle","p.R":"Empfänger","p.M":"Drehspiegel",inv:"Umgekehrt","n.1-1":"So nah, so fern","n.1-2":"Eine zu viel","n.1-3":"Ein Hebel, zwei Türen","n.2-1":"Die andere Seite","n.2-2":"Dieselbe Kiste","n.2-3":"Das Gewicht der Schlüssel","n.3-1":"Auf Zehenspitzen","n.3-2":"Löcher stopfen","n.3-3":"Niemals zweimal","n.4-1":"Erste Rutschpartie","n.4-2":"Billardstoß","n.4-3":"Das Packeis","n.5-1":"Schichtbeginn","n.5-2":"Sortierband","n.5-3":"Rückwärtsgang","n.6-1":"Hier und dort","n.6-2":"Weder hier noch dort","n.6-3":"Eilpaket","n.7-1":"Ein Strahl genügt","n.7-2":"Doppelter Brennpunkt","n.7-3":"Toter Winkel","n.8-1":"Ja heißt nein","n.8-2":"Die Kehrseite","n.8-3":"Erst schwarz, dann weiß","n.9-1":"Du, vor vier Schritten","n.9-2":"Der lange Umweg","n.9-3":"Vierhändig","n.10-1":"Zurück, um voranzukommen","n.10-2":"Alles, was du weißt","n.10-3":"Die unmögliche Rückkehr","n.s-3":"Die hohle Kapelle","n.s-6":"Viele Türen, ein Ausgang","n.s-9":"Der Chor der Echos"},B_={play:"Gioca",cont:"Continua",daily:"Sfida del giorno",worlds:"Mondi",trophies:"Trofei",looks:"Personaggi",editor:"Editor",settings:"Impostazioni",others:"Altri giochi",pause:"Pausa",resume:"Riprendi",restart:"Ricomincia",undo:"Annulla",redo:"Ripristina",hint:"Indizio",quit:"Esci",quitQ:"Uscire dalla stanza?",quitP:"La partita resta salvata.",stay:"Resta",next:"Avanti",replay:"Rigioca",back:"Indietro",close:"Chiudi",win1:"Uscito!",win2:"Ben visto!",win3:"Impossibile? No.",moves:"mosse",record:"record",newRec:"nuovo record",perfect:"ottimale",music:"Musica",sfx:"Suoni",vib:"Vibrazione",pad:"Frecce a schermo",calm:"Animazioni veloci",lang:"Lingua",wipe:"Cancella i progressi",wipeQ:"Cancellare tutto?",wipeP:"Perderai stelle, trofei e personaggi. Le tue stanze restano.",erase:"Cancella",cancel:"Annulla",progress:"Progressi",rooms:"stanze",streak:"giorni di fila",undos:"passi indietro",hours:"tempo di gioco",hints:"indizi",choose:"Scegli",chosen:"Scelto",wait:"Si costruisce una stanza…",fail:"Non è stato possibile costruire la stanza di oggi.",secret:"Stanza segreta aperta!",newLook:"Nuovo personaggio!",trophy:"Trofeo:",dead:"Da qui non si esce. Torna indietro.",unsure:"Questa situazione è troppo vasta da calcolare.",offline:"Nessuna connessione","h.push":"Una cassa non è al suo posto.","h.pull":"Il magnete ti segue quando ti allontani.","h.lever":"Una leva può cambiare tutto.","h.timer":"La clessidra conta i tuoi passi.","h.inv":"E se tutto fosse al contrario?","h.pivot":"La luce vuole un altro angolo.","h.key":"Ti serve una chiave.","h.lock":"La tua chiave apre una serratura.","h.tele":"Usa un teletrasporto.","h.plate":"Una lastra ha bisogno di peso.","h.echo":"La tua eco ripeterà i tuoi passi.","h.exit":"La via è libera.",w1:"Il Risveglio",w2:"Le Rovine dimenticate",w3:"Il Tempio fragile",w4:"Le Profondità ghiacciate",w5:"La Fabbrica abbandonata",w6:"Il Labirinto quantico",w7:"La Camera degli specchi",w8:"Il Mondo capovolto",w9:"Gli Echi del passato",w10:"Il Ritorno impossibile",secrets:"Stanza segreta","t.first":"Primo passo","t.first.d":"Uscire da una stanza","t.ten":"Habitué","t.ten.d":"Uscire da 10 stanze","t.all":"Ritorno possibile","t.all.d":"Uscire da tutte le 30 stanze","t.s30":"Astronomo","t.s30.d":"Ottenere 30 stelle","t.s90":"Volta celeste","t.s90.d":"Ottenere 90 stelle","t.clean":"Senza rimpianti","t.clean.d":"Tre stelle senza annullare, dal mondo 4","t.undo":"Prendere la rincorsa","t.undo.d":"Annullare 200 mosse","t.echo":"Déjà vu","t.echo.d":"Finire una stanza con la tua eco","t.rune":"Passamuro","t.rune.d":"Trovare i 3 cristalli nascosti","t.week":"Appuntamento","t.week.d":"7 sfide di fila","t.walk":"Mille passi","t.walk.d":"Fare 1000 mosse","t.made":"Architetto","t.made.d":"Creare una stanza verificata",new:"Nuova stanza",import:"Importa",importP:"Incolla qui una stanza esportata.",badJson:"Questa stanza non è leggibile.",copied:"Copiato!",copy:"Copia",share:"Link da condividere",dup:"Duplica",del:"Elimina",delQ:"Eliminare questa stanza?",test:"Prova",verify:"Verifica",checking:"Cerco una soluzione…",ok:"Stanza risolvibile",okP:"Minimo dimostrato:",ko:"Nessuna uscita possibile",koP:"Tutte le situazioni sono state provate.",maybe:"Troppo vasta per decidere",maybeP:"Né l’uscita né il minimo sono dimostrati. La stanza non è convalidata.",seeSol:"Vedi la soluzione",diff:"Difficoltà",name:"Nome",width:"Larghezza",height:"Altezza",two:"Due stelle",mood:"Atmosfera",unver:"Da verificare",untitled:"Senza nome","e.noStart":"Manca il personaggio.","e.noExit":"Manca l’uscita.","e.pair":"Ogni teletrasporto deve avere il suo gemello.","p.hand":"Modifica una casella","p..":"Pavimento","p.#":"Muro","p._":"Vuoto","p.@":"Partenza","p.E":"Uscita","p.+b":"Cassa","p.+m":"Magnete","p.+/":"Cassa specchio","p.~":"Buca","p.*":"Ghiaccio","p.f":"Lastra fragile","p.%":"Passaggio segreto","p.P":"Piastra","p.L":"Leva","p.T":"Clessidra","p.I":"Invertitore","p.D":"Porta","p.B":"Ponte","p.W":"Muro mobile","p.K":"Chiave","p.X":"Serratura","p.>":"Senso unico","p.c":"Nastro trasportatore","p.t":"Teletrasporto","p.e":"Lastra d’eco","p.l":"Emettitore di luce","p.R":"Ricevitore","p.M":"Specchio girevole",inv:"Invertito","n.1-1":"Così vicino, così lontano","n.1-2":"Una di troppo","n.1-3":"Una leva, due porte","n.2-1":"L’altro lato","n.2-2":"La stessa cassa","n.2-3":"Il peso delle chiavi","n.3-1":"In punta di piedi","n.3-2":"Tappare i buchi","n.3-3":"Mai due volte","n.4-1":"Prima scivolata","n.4-2":"Colpo di biliardo","n.4-3":"La banchisa","n.5-1":"Orario di fabbrica","n.5-2":"Linea di smistamento","n.5-3":"Retromarcia","n.6-1":"Qui e là","n.6-2":"Né qui né là","n.6-3":"Pacco espresso","n.7-1":"Basta un raggio","n.7-2":"Doppio fuoco","n.7-3":"Angolo cieco","n.8-1":"Sì vuol dire no","n.8-2":"Il rovescio del suolo","n.8-3":"Nero e poi bianco","n.9-1":"Tu, quattro passi fa","n.9-2":"Il lungo giro","n.9-3":"A quattro mani","n.10-1":"Indietro per avanzare","n.10-2":"Tutto ciò che sai","n.10-3":"Il ritorno impossibile","n.s-3":"La cappella cava","n.s-6":"Tante porte, una uscita","n.s-9":"Il coro degli echi"},z_={play:"Jogar",cont:"Continuar",daily:"Desafio do dia",worlds:"Mundos",trophies:"Troféus",looks:"Personagens",editor:"Editor",settings:"Ajustes",others:"Outros jogos",pause:"Pausa",resume:"Retomar",restart:"Recomeçar",undo:"Desfazer",redo:"Refazer",hint:"Dica",quit:"Sair",quitQ:"Sair da sala?",quitP:"Seu jogo fica salvo.",stay:"Ficar",next:"Próximo",replay:"Repetir",back:"Voltar",close:"Fechar",win1:"Escapou!",win2:"Boa sacada!",win3:"Impossível? Não.",moves:"movimentos",record:"recorde",newRec:"novo recorde",perfect:"ótimo",music:"Música",sfx:"Efeitos",vib:"Vibração",pad:"Setas na tela",calm:"Animações rápidas",lang:"Idioma",wipe:"Apagar meu progresso",wipeQ:"Apagar tudo?",wipeP:"Estrelas, troféus e personagens serão perdidos. Suas salas ficam.",erase:"Apagar",cancel:"Cancelar",progress:"Progresso",rooms:"salas",streak:"dias seguidos",undos:"passos atrás",hours:"tempo de jogo",hints:"dicas",choose:"Escolher",chosen:"Escolhido",wait:"Uma sala está sendo construída…",fail:"Não foi possível construir a sala de hoje.",secret:"Sala secreta aberta!",newLook:"Novo personagem!",trophy:"Troféu:",dead:"Daqui não há saída. Volte atrás.",unsure:"Esta situação é ampla demais para calcular.",offline:"Sem conexão","h.push":"Uma caixa não está no lugar certo.","h.pull":"O ímã segue quando você se afasta.","h.lever":"Uma alavanca pode mudar tudo.","h.timer":"A ampulheta conta seus passos.","h.inv":"E se tudo fosse ao contrário?","h.pivot":"A luz precisa de outro ângulo.","h.key":"Você precisa de uma chave.","h.lock":"Sua chave abre uma fechadura.","h.tele":"Use um teletransportador.","h.plate":"Uma placa precisa de peso.","h.echo":"Seu eco repetirá seus passos.","h.exit":"O caminho está livre.",w1:"O Despertar",w2:"As Ruínas esquecidas",w3:"O Templo frágil",w4:"As Profundezas geladas",w5:"A Fábrica abandonada",w6:"O Labirinto quântico",w7:"A Câmara dos espelhos",w8:"O Mundo invertido",w9:"Os Ecos do passado",w10:"O Retorno impossível",secrets:"Sala secreta","t.first":"Primeiro passo","t.first.d":"Sair de uma sala","t.ten":"Frequentador","t.ten.d":"Sair de 10 salas","t.all":"Retorno possível","t.all.d":"Sair das 30 salas","t.s30":"Astrônomo","t.s30.d":"Ganhar 30 estrelas","t.s90":"Abóbada celeste","t.s90.d":"Ganhar 90 estrelas","t.clean":"Sem arrependimento","t.clean.d":"Três estrelas sem desfazer, a partir do mundo 4","t.undo":"Tomar impulso","t.undo.d":"Desfazer 200 movimentos","t.echo":"Déjà vu","t.echo.d":"Terminar uma sala com seu eco","t.rune":"Atravessa-paredes","t.rune.d":"Encontrar os 3 cristais escondidos","t.week":"Encontro marcado","t.week.d":"7 desafios seguidos","t.walk":"Mil passos","t.walk.d":"Fazer 1000 movimentos","t.made":"Arquiteto","t.made.d":"Criar uma sala verificada",new:"Nova sala",import:"Importar",importP:"Cole aqui uma sala exportada.",badJson:"Não é possível ler esta sala.",copied:"Copiado!",copy:"Copiar",share:"Link para compartilhar",dup:"Duplicar",del:"Excluir",delQ:"Excluir esta sala?",test:"Testar",verify:"Verificar",checking:"Procurando uma solução…",ok:"Sala solucionável",okP:"Mínimo comprovado:",ko:"Nenhuma saída possível",koP:"Todas as situações foram testadas.",maybe:"Ampla demais para decidir",maybeP:"Nem a saída nem o mínimo foram comprovados. A sala não está validada.",seeSol:"Ver a solução",diff:"Dificuldade",name:"Nome",width:"Largura",height:"Altura",two:"Duas estrelas",mood:"Ambiente",unver:"A verificar",untitled:"Sem nome","e.noStart":"Falta o personagem.","e.noExit":"Falta a saída.","e.pair":"Cada teletransportador precisa do seu par.","p.hand":"Editar uma casa","p..":"Piso","p.#":"Parede","p._":"Vazio","p.@":"Início","p.E":"Saída","p.+b":"Caixa","p.+m":"Ímã","p.+/":"Caixa espelho","p.~":"Buraco","p.*":"Gelo","p.f":"Piso frágil","p.%":"Passagem secreta","p.P":"Placa","p.L":"Alavanca","p.T":"Ampulheta","p.I":"Inversor","p.D":"Porta","p.B":"Ponte","p.W":"Parede móvel","p.K":"Chave","p.X":"Fechadura","p.>":"Mão única","p.c":"Esteira","p.t":"Teletransportador","p.e":"Placa de eco","p.l":"Emissor de luz","p.R":"Receptor","p.M":"Espelho giratório",inv:"Invertido","n.1-1":"Tão perto, tão longe","n.1-2":"Uma a mais","n.1-3":"Uma alavanca, duas portas","n.2-1":"O outro lado","n.2-2":"A mesma caixa","n.2-3":"O peso das chaves","n.3-1":"Na ponta dos pés","n.3-2":"Tapar os buracos","n.3-3":"Nunca duas vezes","n.4-1":"Primeiro deslize","n.4-2":"Tacada de bilhar","n.4-3":"A banquisa","n.5-1":"Turno da fábrica","n.5-2":"Linha de triagem","n.5-3":"Marcha a ré","n.6-1":"Aqui e ali","n.6-2":"Nem aqui nem ali","n.6-3":"Encomenda expressa","n.7-1":"Um raio basta","n.7-2":"Foco duplo","n.7-3":"Ponto cego","n.8-1":"Sim quer dizer não","n.8-2":"O avesso do chão","n.8-3":"Preto e depois branco","n.9-1":"Você, quatro passos atrás","n.9-2":"O longo desvio","n.9-3":"A quatro mãos","n.10-1":"Recuar para avançar","n.10-2":"Tudo o que você sabe","n.10-3":"O retorno impossível","n.s-3":"A capela oca","n.s-6":"Muitas portas, uma saída","n.s-9":"O coro dos ecos"},mo={fr:["Français",cc],en:["English",O_],es:["Español",F_],de:["Deutsch",k_],it:["Italiano",B_],pt:["Português",z_]};let hf=cc;function Zh(i){hf=(mo[i]??mo.fr)[1],typeof document<"u"&&(document.documentElement.lang=i in mo?i:"fr")}const j=i=>hf[i]??cc[i]??i;let jt=null,Wi,xr,As,Pl,pn=1,dn=0,uf=0,hc=.5,uc=.8;const Ln=i=>440*2**((i-69)/12);function Po(){if(jt){jt.state==="suspended"&&!document.hidden&&jt.resume();return}try{jt=new AudioContext({latencyHint:.1})}catch{return}const i=jt.createDynamicsCompressor();i.connect(jt.destination),Wi=jt.createGain(),xr=jt.createGain(),Wi.connect(i),xr.connect(i),Dl(hc,uc),Pl=jt.createBuffer(1,jt.sampleRate,jt.sampleRate);const t=Pl.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;const e=jt.createBuffer(2,jt.sampleRate*2.6,jt.sampleRate);for(let s=0;s<2;s++){const r=e.getChannelData(s);for(let o=0;o<r.length;o++)r[o]=(Math.random()*2-1)*(1-o/r.length)**3}const n=jt.createConvolver();n.buffer=e,As=jt.createGain(),As.gain.value=.5,As.connect(n),n.connect(Wi),dn=jt.currentTime+.2,window.setInterval(V_,200),document.addEventListener("visibilitychange",()=>{jt&&(document.hidden?jt.suspend():(dn=jt.currentTime+.3,jt.resume()))})}function Dl(i,t){hc=i,uc=t,jt&&(Wi.gain.setTargetAtTime(i*.55,jt.currentTime,.1),xr.gain.setTargetAtTime(t*.9,jt.currentTime,.02))}function Qh(i){i!==pn&&(pn=i,uf=0)}function ue(i,t,e,n,s,r,o=.005,a,l=0){const c=jt.createOscillator(),u=jt.createGain();c.type=n,c.frequency.setValueAtTime(i,t),a&&c.frequency.exponentialRampToValueAtTime(a,t+e),u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(s,t+o),u.gain.exponentialRampToValueAtTime(4e-4,t+e);let h=c;if(l){const f=jt.createBiquadFilter();f.type="lowpass",f.frequency.value=l,c.connect(f),h=f}return h.connect(u),u.connect(r),c.start(t),c.stop(t+e+.05),u}function bn(i,t,e,n,s,r,o="bandpass"){const a=jt.createBufferSource(),l=jt.createBiquadFilter(),c=jt.createGain();a.buffer=Pl,l.type=o,l.frequency.setValueAtTime(e,i),r&&l.frequency.exponentialRampToValueAtTime(r,i+t),l.Q.value=n,c.gain.setValueAtTime(s,i),c.gain.exponentialRampToValueAtTime(4e-4,i+t),a.connect(l),l.connect(c),c.connect(xr),a.start(i,Math.random()*.5,t+.05)}function V_(){if(!jt||jt.state!=="running"||hc===0){jt&&(dn=Math.max(dn,jt.currentTime+.1));return}const i=ys[(pn-1)%10],t=.52+pn%3*.06,e=i.scale;for(;dn<jt.currentTime+.6;){const n=uf++,s=n>>4,r=n&15,o=Mr(pn*997+(s>>1)*13),a=Array.from({length:8},()=>({k:o()*8|0,on:o()<.62})),l=a[r<8?r:15-r],c=u=>i.root+12*(u/5|0)+e[u%5];if(r%8===0){const u=[0,3,1,2][n>>3&3];for(const[h,f]of[[u,.11],[u+2,.07],[u+4,.06]])for(const d of[-.06,.06])ue(Ln(c(h)-12+d),dn,t*9.5,pn===5?"sawtooth":"triangle",f*.5,As,t*2.6,void 0,520+pn*30);ue(Ln(c(u)-24),dn,t*8,"sine",.12,Wi,.4)}if(l.on&&s%4!==3){const u=Ln(c(l.k)+12),h=.055+(r%4===0?.03:0);ue(u,dn,1.5,[4,7].includes(pn)?"sine":"triangle",h,As,.006),ue(u*2.01,dn,.5,"sine",h*.35,As,.003),ue(u,dn,.8,"sine",h*.6,Wi,.006)}(pn===5||pn===10)&&r%4===2&&H_(dn),dn+=t}}function H_(i){ue(90,i,.16,"sine",.1,Wi,.004,45)}function Tn(i,t=0){if(!jt||jt.state!=="running"||uc===0)return;const e=jt.currentTime+.003,n=xr,s=.92+Math.random()*.16;switch(i){case"step":{const r=t===C.ICE,o=pn===5||pn===6;bn(e,.06,r?3200:o?1700:850*s,1.2,.28),ue((o?240:150)*s,e,.08,"sine",.22,n,.002,80);break}case"push":bn(e,.2,420*s,.9,.5,260),ue(95*s,e,.15,"triangle",.3,n,.004,60);break;case"slide":bn(e,.3,2600,2,.16,5200);break;case"belt":ue(70,e,.24,"square",.07,n,.01,90,500),bn(e,.2,900,3,.12);break;case"use":ue(320,e,.05,"square",.12,n,.001,180,1800),ue(660,e+.05,.16,"triangle",.18,n),bn(e,.03,3e3,1,.3);break;case"open":bn(e,.4,240,1,.4,620),ue(180,e,.32,"triangle",.14,n,.02,330),ue(784,e+.16,.5,"sine",.08,n);break;case"close":bn(e,.26,500,1,.35,180),ue(150,e+.16,.16,"sine",.3,n,.002,55);break;case"tele":ue(300,e,.3,"sine",.2,n,.01,1500),ue(1500,e+.13,.3,"sine",.14,n,.01,420);break;case"bump":case"no":ue(130,e,.11,"triangle",.28,n,.002,75);break;case"key":[0,4,7,12].forEach((r,o)=>ue(Ln(79+r),e+o*.055,.35,"triangle",.13,n));break;case"rune":[0,3,7,10,14,19].forEach((r,o)=>ue(Ln(67+r),e+o*.09,.9,"sine",.13,n));break;case"break":for(let r=0;r<4;r++)bn(e+r*.035,.1,500+Math.random()*900,1.4,.32);ue(110,e+.04,.3,"sine",.22,n,.002,40);break;case"fall":ue(90,e,.28,"sine",.5,n,.002,38),bn(e,.16,300,.8,.4);break;case"ghost":[0,7,12].forEach((r,o)=>{ue(Ln(72+r),e+(t?2-o:o)*.08,.6,"sine",.11,n,.03)});break;case"undo":ue(520,e,.13,"sine",.13,n,.004,260),bn(e,.1,1800,2,.08,700);break;case"star":{const r=[72,76,79][t]??84;ue(Ln(r),e,.7,"triangle",.24,n),ue(Ln(r+12),e,.9,"sine",.14,n),bn(e,.1,5e3,1,.1);break}case"win":[0,4,7,12,16].forEach((r,o)=>{ue(Ln(60+r),e+o*.07,1.3,"triangle",.13,n),ue(Ln(72+r),e+o*.07,1.1,"sine",.08,n)});break;case"tap":ue(420,e,.06,"triangle",.14,n,.001,300);break}}function G_(i,t,e,n){let s=-1,r=0,o=0,a=!1;i.addEventListener("pointerdown",h=>{h.target.closest?.("button,a,input")||!n()||(s=h.pointerId,r=h.clientX,o=h.clientY,a=!1)}),addEventListener("pointermove",h=>{if(h.pointerId!==s||a)return;const f=h.clientX-r,d=h.clientY-o,m=Math.abs(f),v=Math.abs(d);Math.max(m,v)<20||Math.max(m,v)<Math.min(m,v)*1.25||(a=!0,n()&&t(m>v?f>0?1:3:d>0?2:0))});const l=h=>{h.pointerId===s&&(s=-1)};addEventListener("pointerup",l),addEventListener("pointercancel",l);const c={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,KeyW:0,KeyD:1,KeyS:2,KeyA:3},u={z:0,w:0,d:1,s:2,q:3,a:3};addEventListener("keydown",h=>{if(!n()||h.target.closest?.("input,textarea,select")||h.ctrlKey||h.metaKey)return;const f=h.code.startsWith("Arrow")?c[h.code]:u[h.key.toLowerCase()]??c[h.code];f!==void 0?(h.preventDefault(),t(f)):h.code==="Backspace"||h.key.toLowerCase()==="u"?(h.preventDefault(),e.undo()):h.key.toLowerCase()==="r"?e.reset():h.key==="Escape"&&e.back()})}const nr=(i,t)=>{if(i)try{navigator.vibrate?.(t)}catch{}},ge=(i,t=!1)=>`<svg viewBox="0 0 24 24" aria-hidden="true" ${t?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'}>${i}</svg>`,Dt={undo:ge('<path d="M8.5 4.5 4 9l4.5 4.5"/><path d="M4.5 9H14a5.5 5.5 0 0 1 0 11h-3"/>'),redo:ge('<path d="M15.5 4.5 20 9l-4.5 4.5"/><path d="M19.5 9H10a5.5 5.5 0 0 0 0 11h3"/>'),reset:ge('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.5 3v4.500H16"/>'),hint:ge('<path d="M9 17.500h6M10 21h4"/><path d="M12 3a6.5 6.5 0 0 0-3.8 11.800c.5.4.8 1 .8 1.700h6c0-.7.3-1.3.8-1.700A6.5 6.5 0 0 0 12 3Z"/>'),pause:ge('<path d="M8.5 5v14M15.5 5v14"/>'),back:ge('<path d="M14.5 5 7.5 12l7 7"/>'),next:ge('<path d="m9.5 5 7 7-7 7"/>'),close:ge('<path d="m6 6 12 12M18 6 6 18"/>'),cup:ge('<path d="M7 4h10v5.500a5 5 0 0 1-10 0Z"/><path d="M7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.5 5M12 14.500V18M8.5 20.500h7"/>'),hero:ge('<path d="M5 21c0-9 2.5-17 7-17s7 8 7 17Z"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>'),edit:ge('<path d="M4 4h7v7H4zM13 13h7v7h-7z"/><path d="m14 9.5 5-5 1.5 1.5-5 5H14Z"/><path d="M4 14.500h5.500V20H4z"/>'),gear:ge('<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.600l2.1 2.100M16.3 16.300l2.1 2.100M5.6 18.400l2.1-2.100M16.3 7.700l2.1-2.1"/>'),play:ge('<path d="M7 4.500v15l12.5-7.500Z"/>',!0),star:ge('<path d="m12 2.8 2.8 6 6.5.8-4.8 4.5 1.3 6.500L12 17.400l-5.8 3.2 1.3-6.500L2.7 9.600l6.5-.8Z"/>',!0),lock:ge('<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),key:ge('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M17.5 12v3.500M21 12v2.5"/>'),hand:ge('<path d="M5 4l14 6.5-6 2-2 6.500Z"/>'),sliders:ge('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>'),check:ge('<path d="m4.5 12.5 5 5 10-11"/>'),plus:ge('<path d="M12 5v14M5 12h14"/>'),minus:ge('<path d="M5 12h14"/>'),copy:ge('<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 5V4H4v11.500h1.5"/>'),trash:ge('<path d="M4.5 7h15M9.5 7V4h5v3M6.5 7l1 13h9l1-13"/>'),link:ge('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'),json:ge('<path d="M9 4C6 4 7.5 10 4.5 12 7.5 14 6 20 9 20M15 4c3 0 1.5 6 4.5 8-3 2-1.5 8-4.5 8"/>'),sun:ge('<circle cx="12" cy="12" r="4.5"/><path d="M12 2.500v2M12 19.500v2M2.5 12h2M19.5 12h2M5.3 5.300l1.4 1.400M17.3 17.300l1.4 1.400M5.3 18.700l1.4-1.400M17.3 6.700l1.4-1.4"/>'),gem:ge('<path d="M12 2.5 19 9l-7 12.500L5 9Z"/><path d="M5 9h14"/>')},W_=`<svg class="logo" viewBox="0 0 640 232" role="img" aria-label="Retour impossible"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset=".55" stop-color="#ffe9b4"/><stop offset="1" stop-color="#f3b562"/></linearGradient></defs>
<g fill="url(#lg)" font-family="Philosopher,serif" font-weight="700"><g font-size="172" text-anchor="middle"><text x="62" y="136">R</text><text x="168" y="136">E</text><text x="266" y="136">T</text><text x="488" y="136">U</text><text transform="translate(586 136) scale(-1 1)">R</text></g>
<text x="320" y="216" font-size="70" textLength="600" lengthAdjust="spacing" text-anchor="middle">IMPOSSIBLE</text></g>
<g fill="none" stroke="#ff6a55" stroke-width="17" stroke-linecap="round"><path d="M352 38.500a47 47 0 1 0 45 9"/></g><path d="M365 8v62l-43-28Z" fill="#ff6a55" stroke="#ff6a55" stroke-width="5" stroke-linejoin="round"/><circle cx="371" cy="84" r="13" fill="#ffe9b4"/></svg>`,Do=()=>document.getElementById("ui");function lt(i,t="",e=""){const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n}function bt(i,t,e,n=""){const s=lt("button",i,t);return s.type="button",n&&s.setAttribute("aria-label",n),s.addEventListener("click",r=>{r.stopPropagation(),e()}),s}const ff=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),df={modal:()=>{}};function gn(i,t,e){df.modal();const n=lt("div","mod "+i),s=lt("div",i.includes("vic")?"in":"sheet "+(i.includes("large")?"w":"")),r=()=>{n.remove()};return n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.append(s),t(s,r),e&&n.addEventListener("click",o=>{o.target===n&&(r(),e())}),Do().append(n),r}let tu=0;function vn(i,t=3200){if(document.querySelector(".say")?.remove(),clearTimeout(tu),!i)return;const e=lt("div","say"+(document.querySelector(".vic")?" haute":""));e.setAttribute("role","status"),e.textContent=i,Do().append(e),tu=window.setTimeout(()=>e.remove(),t)}const X_=10,pf=999;function eu(){for(let i=Z.rev+1;i<=ro.length;i++)for(const t of ro[i-1])Z.best[t]!==void 0&&(Z.best[t]=pf),Z.cur?.id===t&&(Z.cur=null);Z.rev<ro.length&&(Z.rev=ro.length,Qe())}const Bo=i=>Be.filter(t=>t.world===i),ei=i=>Z.best[i]!==void 0,q_=i=>Bo(i).reduce((t,e)=>t+(Z.stars[e.id]??0),0),mi=()=>[...Be,...pi].reduce((i,t)=>i+(Z.stars[t.id]??0),0),fc=i=>i===1||fc(i-1)&&Bo(i-1).filter(t=>!ei(t.id)).length<=1;function Ll(i){if(pi.find(r=>r.id===i))return Z.runes.includes(i);const e=Be.find(r=>r.id===i),n=Bo(e.world),s=n.indexOf(e);return fc(e.world)&&n.slice(0,s).filter(r=>!ei(r.id)).length<=1}const xs=()=>Be.find(i=>!ei(i.id)&&Ll(i.id))??Be[Be.length-1],Y_=()=>{const i=[...Be,...pi];return Math.floor(100*(i.filter(t=>ei(t.id)).length*2+mi())/(i.length*5))},nu=i=>(fn.find(t=>t.id===i)?.stars??0)<=mi(),mf=[["first",()=>Z.stats.wins>0],["ten",()=>Be.filter(i=>ei(i.id)).length>=10],["all",()=>Be.every(i=>ei(i.id))],["s30",()=>mi()>=30],["s90",()=>mi()>=90],["clean",()=>Z.stats.clean>0],["undo",()=>Z.stats.undos>=200],["walk",()=>Z.stats.moves>=1e3],["echo",()=>Z.stats.echo>0],["rune",()=>Z.runes.length>=pi.length],["week",()=>Z.daily.streak>=7],["made",()=>Z.stats.made>0]];function gf(){const i=mf.filter(([t,e])=>!Z.trophies.includes(t)&&e()).map(t=>t[0]);return Z.trophies.push(...i),i}const Ca=(i=new Date)=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;function vf(i){const t=i;if(!t||!Array.isArray(t.rows)||t.rows.length>16||!t.rows.every(n=>typeof n=="string"&&n.length<200))throw new Error("format");yn(t);const e=(n,s,r)=>typeof n=="number"&&n>=s&&n<=r?Math.round(n):void 0;return{v:1,id:"",name:String(t.name??"").slice(0,24),world:e(t.world,1,10)??1,rows:t.rows.map(String),par:e(t.par,1,999),two:e(t.two,1,999)}}const $_=i=>btoa(String.fromCharCode(...new TextEncoder().encode(i))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Il={link:i=>location.href.split("#")[0]+"#salle-"+$_(JSON.stringify([i.name,i.world,i.rows,i.par,i.two])),read:i=>{if(!i.startsWith("#salle-"))return null;try{const[t,e,n,s,r]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(i.slice(7).replace(/-/g,"+").replace(/_/g,"/")),o=>o.charCodeAt(0))));return vf({name:t,world:e,rows:n,par:s,two:r})}catch{return null}}},Pa=[[".","."],["#","#"],["_","_"],["@","@"],["E","E"],["+b",".+b"],["P","Pr"],["L","Lr"],["D","Dr"],["B","Br"],["W","Wr"],["K","K"],["X","X"],["+m",".+m"],["f","f"],["~","~"],[">",">"],["*","*"],["c","c>"],["t","t1"],["T","Tr6"],["I","I"],["l","l>"],["R","Rr"],["M","M/"],["+/",".+/"],["e","e5"],["%","%"]],iu=i=>{if(i==="@"||i.endsWith("+@"))return"@";const t=i.indexOf("+");return t>0?i[t+1]==="\\"?"+/":i.slice(t):"^>v<".includes(i[0])?">":"E.#_~*f%PLDBWKXTIlRMect".includes(i[0])?i[0]:"."},su=["●","▲","■","◆"],Ae=()=>{Po(),Tn("tap")};let ru={},ou=0;class K_{constructor(t,e){this.app=t,this.exit=e,this.g=[],this.past=[],this.future=[],this.brush=".",this.tok=Object.fromEntries(Pa),this.sel=-1,this.off=[]}list(){this.stop();const t=this.app.borrow("rooms","veil"),e=lt("div","bar");e.append(bt("ic",Dt.back,()=>{Ae(),this.exit()},j("back")),lt("h2","",j("editor")));const n=lt("div","scroll"),s=lt("div","home two");s.className="duo2",s.style.cssText="display:grid;grid-template-columns:1.4fr 1fr;gap:10px;width:100%;max-width:560px",s.append(bt("btn go",Dt.plus+j("new"),()=>{Ae();const r={v:1,id:"m-"+Date.now().toString(36),name:"",world:1+Z.mine.length%10,rows:[". . . . .",". . . . .",". @ . E .",". . . . .",". . . . ."]};Z.mine.unshift(r),ti(),this.open(r.id)}),bt("btn sub",Dt.json+j("import"),()=>{Ae(),this.import()})),n.append(s),t.append(e,n);for(const r of Z.mine){const o=lt("div","salle"),a=bt("n",`${ff(r.name||j("untitled"))}<small>${r.par?Dt.check+r.par+" "+j("moves"):j("unver")}</small>`,()=>{Ae(),this.open(r.id)});o.append(a,bt("",Dt.play,()=>{Ae(),r.par?this.app.start(r,"mine"):(this.open(r.id),this.verify())},j("play")),bt("",Dt.copy,()=>{Ae(),Z.mine.splice(Z.mine.indexOf(r)+1,0,{...structuredClone(r),id:"m-"+Date.now().toString(36),name:(r.name||j("untitled")).slice(0,20)+" 2"}),Qe(),this.list()},j("dup")),bt("",Dt.link,()=>{Ae(),this.export(r)},j("share")),bt("",Dt.trash,()=>{Ae(),this.app.ask(j("delQ"),"",j("del"),()=>{Z.mine=Z.mine.filter(l=>l!==r),Qe(),this.list()})},j("del"))),n.append(o)}}async copy(t,e){try{await navigator.clipboard.writeText(t)}catch{e.select();try{document.execCommand("copy")}catch{return}}vn(j("copied"),1600)}export(t){const e=JSON.stringify({v:1,name:t.name,world:t.world,rows:t.rows,par:t.par,two:t.two},null,1);let n=!0;try{yn(t)}catch{n=!1}gn("",(s,r)=>{const o=lt("div","tete");o.append(lt("h2","","JSON"),bt("ic",Dt.close,()=>{Ae(),r()},j("close")));const a=lt("textarea","champ");a.value=e,a.readOnly=!0,a.setAttribute("aria-label","JSON"),s.append(o,a,bt("btn go",Dt.copy+j("copy"),()=>this.copy(e,a))),n&&t.par&&location.hostname.endsWith("github.io")&&s.append(bt("btn sub",Dt.link+j("share"),()=>this.copy(Il.link(t),a)))},()=>{})}import(){gn("",(t,e)=>{const n=lt("div","tete");n.append(lt("h2","",j("import")),bt("ic",Dt.close,()=>{Ae(),e()},j("close")));const s=lt("textarea","champ");s.placeholder='{ "rows": [ … ] }',s.setAttribute("aria-label","JSON"),t.append(n,lt("p","",j("importP")),s,bt("btn go",j("import"),()=>{Ae();try{const r=s.value.indexOf("#salle-"),o=r>=0?Il.read(s.value.slice(r).trim()):vf(JSON.parse(s.value));if(!o)throw 0;o.id="m-"+Date.now().toString(36),delete o.par,delete o.two,Z.mine.unshift(o),ti(),e(),this.list()}catch{vn(j("badJson"))}}))},()=>{})}open(t){const e=Z.mine.find(f=>f.id===t);if(!e)return this.list();this.stop(),this.l=e,this.g=e.rows.map(Xi);const n=this.root=this.app.borrow("edit","ed"),s=lt("div","bar");s.append(bt("ic",Dt.back,()=>{Ae(),this.list()},j("back")),bt("ic",Dt.sliders,()=>{Ae(),this.sheet()},j("settings")),lt("i"),bt("ic u",Dt.undo,()=>{Ae(),this.time(this.past,this.future)},j("undo")),bt("ic r",Dt.redo,()=>{Ae(),this.time(this.future,this.past)},j("redo")),bt("ic",Dt.check,()=>{Ae(),this.verify()},j("verify")),bt("ic on",Dt.play,()=>{Ae(),this.test()},j("test")));const r=lt("div","outils",'<div class="props"></div><div class="pal"></div>');n.append(s,r),this.palette(),this.props(),this.app.layout(),this.draw();let o=-1,a=new Set;const l=document.body,c=f=>{f.target.closest("button,.outils,.mod,.bar")||o!==-1||document.querySelector(".mod")||(o=f.pointerId,a=new Set,this.brush!=="hand"&&this.mark(),u(f))},u=f=>{if(f.pointerId!==o)return;const d=this.app.stage.pick(f.clientX,f.clientY);d<0||a.has(d)||(a.add(d),this.paint(d))},h=f=>{f.pointerId===o&&(o=-1)};l.addEventListener("pointerdown",c),l.addEventListener("pointermove",u),l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),this.off=[()=>l.removeEventListener("pointerdown",c),()=>l.removeEventListener("pointermove",u),()=>l.removeEventListener("pointerup",h),()=>l.removeEventListener("pointercancel",h)]}stop(){this.off.forEach(t=>t()),this.off=[]}json(){return JSON.stringify([this.g,this.l.world])}mark(){this.past.push(this.json()),this.past.length>100&&this.past.shift(),this.future=[]}time(t,e){const n=t.pop();n&&(e.push(this.json()),[this.g,this.l.world]=JSON.parse(n),this.sel=-1,this.commit())}commit(){this.l.rows=this.g.map(t=>t.join(" ")),delete this.l.par,delete this.l.two,Qe(),this.draw(),this.props()}draw(){const t=yn(this.l,!0);this.app.stage.load(t,this.l.world,{grid:!0}),this.sel>=0&&this.app.stage.mark(this.sel);const e=(n,s)=>{const r=this.root.querySelector(n);r&&(r.disabled=!s)};e(".u",this.past.length>0),e(".r",this.future.length>0)}paint(t){const e=this.g[0].length,n=t%e,s=t/e|0,r=this.g[s][n];if(this.brush==="hand"){this.sel=t,this.app.stage.clearHint(),this.app.stage.mark(t),this.props(),Tn("tap");return}const o=this.brush,a=this.tok[o];let l=a;if((o==="@"||o==="E")&&this.g.forEach((c,u)=>c.forEach((h,f)=>{(o==="@"?iu(h)==="@":h==="E")&&(this.g[u][f]=h.endsWith("+@")?h.slice(0,-2):".")})),o==="@"||o[0]==="+"){const c=li(this.g[s][n]),h=[C.FLOOR,C.ICE,C.PLATE,C.FRAGILE,C.ONEWAY,C.CONV].includes(c.t)?{...c,o:0,p:!1}:li(".");o==="@"?h.p=!0:h.o=li(a).o,l=ao(h)}else if("P*f>c".includes(o)){const c=li(r),u=li(a);u.o=c.o,u.p=c.p,l=ao(u)}l===r&&(l="."),this.g[s][n]=l,Tn("use"),this.commit()}palette(){ou!==this.l.world&&(ru=this.app.stage.thumbs(Pa.map(n=>n[1]),this.l.world),ou=this.l.world);const t=this.root.querySelector(".pal");t.replaceChildren();const e=(n,s)=>{const r=bt(n===this.brush?"on":"",s,()=>{this.brush=n,this.sel=-1,this.app.stage.clearHint(),Tn("tap"),t.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o===r)),this.props()},j("p."+n));t.append(r)};e("hand",Dt.hand),Pa.forEach(([n,s])=>e(n,n==="_"?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3.5"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>':`<img src="${ru[s]}" alt="">`))}props(){const t=this.root.querySelector(".props");t.replaceChildren();const e=this.brush==="hand",n=this.g[0].length;if(e&&this.sel<0){t.append(lt("b","",j("p.hand")));return}const s=e?this.g[this.sel/n|0][this.sel%n]:this.tok[this.brush],r=li(s),o=e?iu(s):this.brush;t.append(lt("b","",j("p."+o)));const a=h=>()=>{Tn("tap"),h();const f=ao(r);e?(this.mark(),this.g[this.sel/n|0][this.sel%n]=f,this.commit()):(this.tok[this.brush]=f,this.props())},l=(h,f,d,m="",v="")=>{const g=bt(f?"on":"",h,a(d),v);g.style.cssText=m,t.append(g)},c=(h,f,d,m)=>{l(Dt.minus,!1,()=>m(Math.max(h,d-1))),t.append(lt("b","",""+d)),l(Dt.plus,!1,()=>m(Math.min(f,d+1)))};[C.PLATE,C.LEVER,C.TIMER,C.DOOR,C.BRIDGE,C.RISER,C.RECV].includes(r.t)&&Ts.forEach((h,f)=>l(su[f],r.a===f,()=>{r.a=f},`background:${h};color:#fff`)),r.t===C.CONV&&Ts.forEach((h,f)=>l(su[f],r.b===f+1,()=>{r.b=r.b===f+1?0:f+1},`background:${h};color:#fff`)),[C.ONEWAY,C.CONV,C.LASER].includes(r.t)&&l(Dt.next.replace("<svg",`<svg style="transform:rotate(${r.a*90-90}deg)"`),!1,()=>{r.a=r.a+1&3}),[C.DOOR,C.BRIDGE,C.RISER,C.LEVER].includes(r.t)&&l(j("inv"),r.b===1,()=>{r.b^=1},"padding:0 11px;width:auto"),r.t===C.TIMER&&c(2,14,r.b,h=>{r.b=h}),r.t===C.ECHO&&c(2,12,r.a,h=>{r.a=h}),r.t===C.TELE&&Rl.forEach((h,f)=>l(""+(f+1),r.a===f+1,()=>{r.a=f+1},`background:${h};color:#111`)),r.t===C.PIVOT&&l(r.a?"\\":"/",!1,()=>{r.a^=1}),r.o>=3&&l(r.o===3?"/":"\\",!1,()=>{r.o=7-r.o})}sheet(){gn("",(t,e)=>{const n=lt("div","tete");n.append(lt("h2","",j("settings")),bt("ic",Dt.close,()=>{Ae(),e()},j("close")));const s=lt("input","champ");s.value=this.l.name??"",s.maxLength=24,s.placeholder=j("name"),s.setAttribute("aria-label",j("name")),s.oninput=()=>{this.l.name=s.value,Qe()},t.append(n,s);const r=(l,c,u)=>{const h=lt("div","lig",`<span>${j(l)}</span>`),f=lt("div","pm"),d=lt("b","",""+c()),m=v=>()=>{Ae(),u(v),d.textContent=""+c()};f.append(bt("",Dt.minus,m(-1),"−"),d,bt("",Dt.plus,m(1),"+")),h.append(f),t.append(h)},o=l=>{this.mark(),l(),this.sel=-1,this.commit(),this.app.layout()};r("width",()=>this.g[0].length,l=>{const c=this.g[0].length+l;c<3||c>10||o(()=>this.g.forEach(u=>l>0?u.push("."):u.pop()))}),r("height",()=>this.g.length,l=>{const c=this.g.length+l;c<3||c>12||o(()=>{l>0?this.g.push(this.g[0].map(()=>".")):this.g.pop()})}),this.l.par&&r("two",()=>this.l.two,l=>{this.l.two=Math.max(this.l.par,Math.min(999,this.l.two+l)),Qe()}),t.append(lt("span","",j("mood")));const a=lt("div","amb");for(let l=1;l<=10;l++)a.append(bt(l===this.l.world?"on":"",`<img src="./mondes/${l}.webp" alt="">`,()=>{Ae(),this.l.world=l,Qe(),a.querySelectorAll("button").forEach((c,u)=>c.classList.toggle("on",u+1===l)),this.draw(),this.palette()},j("w"+l)));t.append(a)},()=>{})}bad(){try{return yn(this.l),null}catch(t){const e=t.message;return j("e."+e)}}test(){const t=this.bad();if(t)return vn(t);const e=this.l.id;this.stop(),this.app.start(this.l,"mine",[],()=>this.open(e))}async verify(){const t=this.bad();if(t)return vn(t);const e=this.l,n=e.rows.join();let s=!0;const r=gn("",a=>a.append(lt("h2","",j("verify")),lt("p","",j("checking"))),()=>{s=!1}),o=await of(e.rows,void 0,25e4).catch(()=>null);if(r(),!(!s||n!==e.rows.join())){if(!o)return vn(j("maybe"));o.verdict==="solved"&&(e.par=o.moves.length,e.two??=Math.ceil(e.par*1.35)+1,o.acts.length>3&&Z.stats.made++,gf(),ti()),gn("",(a,l)=>{const c=o.verdict==="solved"?["ok",""]:o.verdict==="impossible"?["ko","koP"]:["maybe","maybeP"];a.append(lt("h2","",j(c[0]))),o.verdict==="solved"?a.append(lt("p","",`${j("okP")} <b>${o.moves.length}</b> ${j("moves")}`),lt("div","lig",`<span>${j("diff")}</span><span class="count">${Dt.gem.repeat(o.report.difficulty)}</span>`)):a.append(lt("p","",j(c[1]))),o.verdict==="solved"&&a.append(bt("btn sub",Dt.play+j("seeSol"),()=>{Ae(),l(),this.stop(),this.app.showSolution(e,o.moves,()=>this.open(e.id))})),a.append(bt("btn go",j("close"),()=>{Ae(),l()}))},()=>{})}}}const j_="1.3",ve=()=>{Po(),Tn("tap")};class J_{constructor(t){this.scr="home",this.hist=[],this.moves=[],this.queue=-1,this.kind="camp",this.undone=0,this.hintAt=-1,this.hintFrom=0,this.before=[],this.hintN=0,this.hintA=null,this.over=!1,this.demo=null,this.demoT=0,this.resetHome=!1,this.afterEdit=null,this.sol=null,this.clock=0,this.skip=0,this.token=0,this.armed=!1,eu(),df.modal=()=>this.arm(),Zh(Z.set.lang),Dl(Z.set.music,Z.set.sfx),this.stage=new R_(t,fn.find(r=>r.id===Z.look)),this.stage.onSound=(r,o)=>{this.scr==="home"&&r!=="win"||Tn(r,o)},this.stage.calm=Z.set.calm,G_(document.body,r=>this.go(r),{undo:()=>this.undo(),reset:()=>this.restart(),back:()=>this.pause()},()=>this.scr==="play"&&!document.querySelector(".mod")&&!this.sol),setTimeout(D_,1500),t.addEventListener("webglcontextrestored",()=>this.stage.revive()),history.replaceState({i:0},""),addEventListener("popstate",()=>{this.armed=!1,this.goBack()&&this.arm()}),addEventListener("resize",()=>{this.insets(),this.stage.resize()});let e=performance.now();const n=r=>{if(requestAnimationFrame(n),document.hidden){e=r;return}if(r-e<10)return;const o=(r-e)/1e3;e=r,this.tick(Math.min(o,.1))};requestAnimationFrame(n);const s=Il.read(location.hash);s?(history.replaceState(null,"",location.pathname+location.search),this.home(),this.start(s,"shared")):this.home()}tick(t){if(!((this.scr==="worlds"||this.scr==="rooms")&&(this.skip=(this.skip+1)%4))){if(this.stage.tick(t),this.scr==="play"&&!this.over&&(this.clock+=t,this.clock>5&&(Z.stats.time+=this.clock,this.clock=0,Qe())),this.scr==="play"&&this.queue>=0&&!this.stage.busy){const e=this.queue;this.queue=-1,this.move(e)}if(this.scr==="play"&&this.sol&&!this.stage.busy&&(this.demoT-=t,this.demoT<0)){this.demoT=.32;const e=this.sol.shift();e===void 0?this.sol=null:this.move(e)}if(this.scr==="home"&&this.demo&&(this.demoT-=t,this.demoT<0)){const e=this.demo;if(e.i>=e.m.length){this.showDemo(!0);return}const n=[],s=zi(e.L,e.s,e.m[e.i++],n);s&&(e.s=s,this.demoT=this.stage.play(n,s)+.42+(e.i>=e.m.length?2.2:0))}}}arm(){this.armed||(this.armed=!0,history.pushState({i:1},""))}goBack(){const t=[...document.querySelectorAll(".mod")].pop();if(t&&!t.classList.contains("vic"))return(t.querySelector(".tete .ic")??t).click(),this.scr!=="home";if(t||this.scr==="home")return t?(t.querySelector(".ic")?.click(),!0):!1;if(this.scr==="play"&&!this.over)return this.afterEdit?this.afterEdit():this.pause(),!0;const e=document.querySelector(".bar .ic, .persos .nav:last-child .ic");return e?e.click():this.home(),this.scr!=="home"}screen(t,e){return t!=="home"&&this.arm(),Do().replaceChildren(),this.scr=t,this.queue=-1,this.el=lt("div","scr "+e),Do().append(this.el),this.el}insets(){const t=n=>document.querySelector(n)?.getBoundingClientRect(),e=innerWidth>innerHeight&&innerHeight<=560;this.scr==="home"?this.stage.inset=e?{top:(t(".logo")?.bottom??120)+4,bottom:26,right:innerWidth-(t(".home .m")?.left??innerWidth*.6)+10}:{top:(t(".logo")?.bottom??160)+8,bottom:innerHeight-(t(".home .m")?.top??innerHeight-300)+8}:this.scr==="play"?this.stage.inset={top:(t(".haut")?.bottom??100)+6,bottom:e?12:innerHeight-(t(".bas")?.top??innerHeight-90)+10}:this.scr==="looks"?this.stage.inset={top:30,bottom:innerHeight*.34}:this.scr==="edit"&&(this.stage.inset={top:(t(".bar")?.bottom??70)+6,bottom:innerHeight-(t(".outils")?.top??innerHeight-200)+8}),this.stage.frame()}home(){if(this.resetHome){ti(),location.reload();return}const t=this.screen("home","home"),e=Z.stats.wins>0||!!Z.cur,n=lt("div","m");t.innerHTML=W_,this.token++,e?n.append(bt("btn go",Dt.play+j("cont"),()=>{ve(),this.resume()})):n.append(bt("btn go",Dt.play+j("play"),()=>{ve(),this.start(Be[0],"camp")}));const s=lt("div","two");s.append(bt("btn sub",j(e?"play":"worlds"),()=>{ve(),this.worlds()}),bt("btn sub",Dt.sun+j("daily"),()=>{ve(),this.daily()})),n.append(s);const r=lt("div","row");r.append(bt("ic",Dt.cup,()=>{ve(),this.trophies()},j("trophies")),bt("ic",Dt.hero,()=>{ve(),this.looks()},j("looks")),bt("ic",Dt.edit,()=>{ve(),this.editor()},j("editor")),bt("ic",Dt.gear,()=>{ve(),this.settings()},j("settings"))),n.append(r);const o=lt("div","foot",`<span>MrTataf</span><span>V${j_}</span>`);o.append(bt("",j("others"),()=>{ve(),this.others()})),n.append(o),t.append(n),Qh(xs().world),this.showDemo(!1),this.insets()}showDemo(t){const e=xs().world,n=Jh[(e-1)%Jh.length],s=yn(n);this.demo={L:s,m:n.moves,i:0,s:s.init,w:e},this.demoT=t?1.5:1.8,this.stage.load(s,e,{intro:!0})}resume(){const t=Z.cur;if(t){const e=this.find(t.id);if(e)return this.start(e.data,e.kind,t.moves)}this.start(xs(),"camp")}find(t){const e=[...Be,...pi].find(s=>s.id===t);if(e)return{data:e,kind:"camp"};if(Z.daily.cache&&"j-"+Z.daily.cache.key===t&&Z.daily.cache.key===Ca())return{data:Z.daily.cache.level,kind:"daily"};const n=Z.mine.find(s=>s.id===t);return n?{data:n,kind:"mine"}:null}worlds(t=xs().world){const e=this.screen("worlds","veil"),n=lt("div","bar");n.append(bt("ic",Dt.back,()=>{ve(),this.home()},j("back")),lt("h2","",j("worlds")),lt("div","count",Dt.star+mi()));const s=lt("div","scroll"),r=xs();e.append(n,s),this.demo=null;for(let o=1;o<=X_;o++){const a=fc(o),l=Bo(o),c=lt("section","monde"+(a?"":" off"),`<img src="./mondes/${o}.webp" alt="" ${o>3?'loading="lazy"':""}><div class="g"></div><header><h3>${j("w"+o)}</h3><div class="count">${Dt.star}${q_(o)}/${l.length*3}</div></header>`),u=lt("div","pas");if(a)for(const h of[...l,...pi.filter(f=>f.world===o&&Z.runes.includes(f.id))]){const f=h.id[0]==="s",d=Z.stars[h.id]??0,m=bt((f?"sec ":"")+(h===r&&!ei(h.id)?"new":""),`<span>${f?"◆":Be.indexOf(h)+1}</span><span class="et">${[1,2,3].map(v=>Dt.star.replace("<svg",`<svg class="${v<=d?"y":""}"`)).join("")}</span>`,()=>{ve(),this.start(h,"camp")},`${this.title(h)}, ${d}/3`);m.disabled=!Ll(h.id),u.append(m)}else c.append(lt("div","clos",Dt.lock));c.append(u),s.append(c),o===t&&requestAnimationFrame(()=>c.scrollIntoView({block:"center"}))}}title(t){return t.name||(t.id[0]==="j"?j("daily"):t.id?j("n."+t.id):j("untitled"))}start(t,e,n=[],s=null){this.data=t,this.kind=e,this.L=yn(t),this.hist=[this.L.init],this.moves=[],this.undone=0,this.over=!1,this.sol=null,this.hintN=0,this.hintAt=-1,this.hintA=null,this.demo=null,this.before=[],this.afterEdit=s,this.token++;for(const f of n){const d=zi(this.L,this.cur,f);if(!d||d[it.WON])break;this.hist.push(d),this.moves.push(f)}const r=this.screen("play","hud"),o=lt("div","haut"),a=this.L.t.includes(C.ECHO)||this.L.t.includes(C.KEY);o.append(bt("ic",Dt.pause,()=>{ve(),this.pause()},j("pause")),lt("div","tit",`<h2>${ff((e==="camp"&&t.id[0]!=="s"?Be.indexOf(t)+1+" · ":"")+this.title(t))}</h2><div class="obj"></div>${a?'<div class="sup"></div>':""}`),lt("div","nb","0"));const l=lt("div","bas"),c=bt("ic big",Dt.undo,()=>{},j("undo"));let u=0;const h=()=>{clearInterval(u),clearTimeout(u)};c.addEventListener("pointerdown",f=>{f.stopPropagation(),this.undo(),h(),u=window.setTimeout(()=>{u=window.setInterval(()=>this.undo(),110)},380)});for(const f of["pointerup","pointercancel","blur"])addEventListener(f,h,{capture:!0});if(c.addEventListener("pointerleave",h),c.addEventListener("keydown",f=>{(f.key==="Enter"||f.key===" ")&&this.undo()}),l.append(bt("ic",Dt.reset,()=>{ve(),this.restart()},j("restart")),c,bt("ic",Dt.hint,()=>{ve(),this.hint()},j("hint"))),r.append(o,lt("div","mid")),Z.set.pad){const f=lt("div","pad");[["left:58px;top:0",0],["right:0;top:58px",1],["left:58px;bottom:0",2],["left:0;top:58px",3]].forEach(([m,v])=>{const g=bt("",Dt.next,()=>{},["↑","→","↓","←"][v]);g.style.cssText=m,g.firstChild.style.transform=`rotate(${v*90-90}deg)`,g.addEventListener("pointerdown",p=>{p.stopPropagation(),this.go(v)}),f.append(g)});const d=lt("div","bas0");d.append(f,l),d.style.cssText="width:100%;display:grid;justify-items:center",r.append(d)}else r.append(l);if(e==="camp"&&(Z.last=t.id),this.keep(),Qh(t.world),this.insets(),Z.set.pad&&innerWidth<innerHeight&&(this.stage.inset.bottom+=180,this.stage.frame()),this.stage.load(this.L,t.world,{intro:!0,state:this.cur}),this.stats(),t===Be[0]&&!ei(t.id)&&!n.length&&matchMedia("(pointer:coarse)").matches){const f=this.token;setTimeout(()=>{f===this.token&&!this.moves.length&&r.append(lt("i","geste"))},1500)}}levels(){return[...Be,...pi]}get cur(){return this.hist[this.hist.length-1]}keep(){this.kind==="shared"||this.afterEdit||(Z.cur=this.over?null:{id:this.data.id,moves:this.moves},Qe())}stats(){const t=this.moves.length,e=this.data,n=document.querySelector(".nb"),s=document.querySelector(".obj");if(!n||!s)return;n.textContent=""+t;const r=a=>Dt.star.repeat(a);s.innerHTML=e.par?`<span class="${t>(e.two??e.par)?"ko":""}">${r(2)}${e.two}</span><span class="${t>e.par?"ko":""}">${r(3)}${e.par}</span>`:"";const o=document.querySelector(".sup");if(o){const a=this.cur,l=a[it.MODE];let c=a[it.KEYS]?`<span class="keys">${Dt.key.repeat(a[it.KEYS])}</span>`:"";if(l===je.REC||l===je.PLAY){const u=this.L.a[a[it.PAD]],h=a[it.IDX];c+=`<span class="rec">${Array.from({length:u},(f,d)=>{const m=l===je.REC?d<h:!0,v=l===je.REC?a[it.REC+d]:this.moves[this.moves.length-h-u+d];return`<i class="${l===je.PLAY&&d<h?"done":""}">${m?Dt.next.replace("<svg",`<svg style="transform:rotate(${v*90-90}deg)"`):""}</i>`}).join("")}</span>`}o.innerHTML=c}}go(t){if(Po(),!(this.over||this.sol)){if(this.stage.busy){this.queue=t;return}this.move(t)}}move(t){if(this.over)return;const e=[],n=zi(this.L,this.cur,t,e);if(!n){this.stage.bump(t),nr(Z.set.vib,8);return}this.hist.push(n),this.moves.push(t),Z.stats.moves++,this.before=[],document.querySelectorAll(".say,.geste").forEach(r=>r.remove()),this.hintA&&(this.moves.length>this.hintAt||this.hintA.moves[this.moves.length-1-this.hintFrom]!==t)&&(this.hintN=0,this.hintA=null);const s=this.stage.play(e,n);if(e.some(r=>r.k==="use"||r.k==="obj")&&nr(Z.set.vib,12),this.stats(),n[it.WON]){this.over=!0;const r=this.token,o=this.credit();setTimeout(()=>{r===this.token&&this.victory(o)},s*1e3+950)}this.keep()}undo(){if(!(this.scr!=="play"||this.over||this.sol)){if(this.hist.length<2){if(!this.before.length)return;for(const t of this.before)this.hist.push(zi(this.L,this.cur,t)),this.moves.push(t);this.before=[]}else this.hist.pop(),this.moves.pop();this.undone++,this.queue=-1,Z.stats.undos++,this.hintN=0,this.hintA=null,this.stage.clearHint(),vn(""),this.stage.sync(this.cur),Tn("undo"),nr(Z.set.vib,6),this.stats(),this.keep()}}restart(){if(!(!this.moves.length||this.over&&!document.querySelector(".vic"))){if(this.over||this.sol)return this.start(this.data,this.kind,[],this.afterEdit);this.before=this.moves,this.hist=[this.L.init],this.moves=[],this.queue=-1,this.hintN=0,this.hintA=null,vn(""),this.stage.clearHint(),this.stage.sync(this.cur),Tn("undo"),this.stats(),this.keep()}}async hint(){if(this.over||this.sol)return;const t=this.token,e=this.moves.length;if(!this.hintA){const r=await of(this.data.rows,this.cur,12e4).catch(()=>null);if(t!==this.token||e!==this.moves.length)return;if(!r||r.verdict==="unknown")return vn(j("unsure"));if(r.verdict==="impossible"){vn(j("dead"));const o=document.querySelector(".big");o?.classList.remove("warn"),o?.offsetWidth,o?.classList.add("warn");return}this.hintA=r,this.hintAt=e+r.acts[0].at,this.hintFrom=e,this.hintN=0,Z.stats.hints++}const n=this.hintA,s=n.acts[0];if(this.hintN=Math.min(3,this.hintN+1),this.hintN===1){const r=s.kind==="use"?{[C.LEVER]:"lever",[C.TIMER]:"timer",[C.INVERTER]:"inv",[C.PIVOT]:"pivot"}[s.t]??"lever":{unlock:"lock"}[s.kind]??s.kind;vn(j("h."+r),4200)}else if(this.stage.clearHint(),this.stage.mark(s.c),this.hintN===3){const r=e-this.hintFrom,o=n.moves.slice(r,s.at+1).slice(0,7),a=n.path.slice(r,s.at+1).slice(0,7);this.stage.arrows(o.map((l,c)=>({c:a[c],d:l})))}}pause(){if(this.over||document.querySelector(".mod"))return;const t=gn("",e=>{e.append(lt("h2","",j("pause")),bt("btn go",j("resume"),()=>{ve(),t()}),bt("btn sub",j("restart"),()=>{ve(),t(),this.restart()}),bt("btn sub",j("settings"),()=>{ve(),t(),this.settings()}),bt("btn sub",j("quit"),()=>{ve(),t(),this.leave()}))},()=>{})}leave(){const t=()=>this.afterEdit?this.afterEdit():this.kind==="camp"?this.worlds(this.data.world):this.kind==="mine"?this.editor():this.home();if(!this.moves.length||this.sol)return t();const e=this.kind!=="shared"&&!this.afterEdit;this.ask(j("quitQ"),e?j("quitP"):"",j("quit"),t,j("stay"))}ask(t,e,n,s,r=j("cancel")){const o=gn("",a=>{a.append(lt("h2","",t)),e&&a.append(lt("p","",e)),a.append(bt("btn go",r,()=>{ve(),o()}),bt("btn sub",n,()=>{ve(),o(),s()}))},()=>{})}credit(){const t=this.data,e=this.moves.length,n=t.par?e<=t.par?3:e<=(t.two??t.par)?2:1:1,s=!this.afterEdit&&this.kind!=="shared",r=Z.best[t.id],o=r===pf?void 0:r;let a=[];const l=mi();if(s){if(Z.stats.wins++,(o===void 0||e<o)&&(Z.best[t.id]=e),Z.stars[t.id]=Math.max(Z.stars[t.id]??0,n),this.kind==="camp"&&n===3&&!this.undone&&t.world>=4&&Z.stats.clean++,this.cur[it.E]!==255&&Z.stats.echo++,this.kind==="camp"&&this.cur[it.RUNE]){const u=pi.find(h=>h.world===t.world);u&&!Z.runes.includes(u.id)&&(Z.runes.push(u.id),a.push(j("secret")))}if(this.kind==="daily"){const u=t.id.slice(2),h=new Date;h.setDate(h.getDate()-1),Z.daily.last!==u&&(Z.daily.streak=Z.daily.last===Ca(h)?Z.daily.streak+1:1,Z.daily.last=u),Z.daily.done[u]=Math.max(Z.daily.done[u]??0,n);const f=Object.keys(Z.daily.done).sort();for(;f.length>60;)delete Z.daily.done[f.shift()]}const c=mi();fn.some(u=>u.stars>l&&u.stars<=c)&&a.push(j("newLook")),a.push(...gf().map(u=>j("trophy")+" "+j("t."+u))),Z.cur=null,ti()}return{st:n,old:o,news:a,real:s}}victory({st:t,old:e,news:n,real:s}){const r=this.data,o=this.moves.length;nr(Z.set.vib,[20,60,30]),document.querySelector(".hud")?.setAttribute("hidden",""),gn("vic",(a,l)=>{const c=this.kind==="camp"&&r.id[0]!=="s"?Be[Be.indexOf(r)+1]:null,u=lt("div","etoiles",Dt.star.repeat(3));a.append(u),[...u.children].forEach((m,v)=>{v<t&&setTimeout(()=>{m.isConnected&&(m.classList.add("y"),Tn("star",v))},180+v*330)});const h=s&&e!==void 0?Math.min(e,o):o;a.append(lt("h2","",j("win"+t)),lt("div","res",`<div><b>${o}</b><small>${j("moves")}</small></div>${s&&e!==void 0?`<div><b>${h}</b><small>${o<e?j("newRec"):j("record")}</small></div>`:""}${r.par&&t<3?`<div><b>${r.par}</b><small>${j("perfect")}</small></div>`:""}`));const f=m=>()=>{ve(),l(),m()},d=lt("div","duo");d.append(bt("ic",Dt.back,f(()=>this.afterEdit?this.afterEdit():this.kind==="camp"?this.worlds(r.world):this.kind==="mine"?this.editor():this.home()),j("back")),bt("ic",Dt.reset,f(()=>this.start(r,this.kind,[],this.afterEdit)),j("replay"))),c&&Ll(c.id)?d.append(bt("btn go",j("next")+Dt.next,f(()=>this.start(c,"camp")))):d.append(bt("btn go",this.afterEdit?j("editor"):j("close"),f(()=>this.afterEdit?this.afterEdit():this.kind==="camp"?this.worlds(r.world):this.home()))),a.append(d)}),n.forEach((a,l)=>setTimeout(()=>vn(a,2600),1300+l*2700))}showSolution(t,e,n){this.start(t,"mine",[],n),this.sol=e.slice(),this.demoT=1.1}async daily(){const t=Ca(),e=Z.daily.cache;if(e?.key===t)return this.start(e.level,"daily",Z.cur?.id==="j-"+t?Z.cur.moves:[]);const n=++this.token;let s=null;const r=gn("",c=>{c.append(lt("h2","",j("daily")),lt("p","",j("wait")),lt("div","pct",'<i style="width:3%"></i>')),s=c.querySelector("i")},()=>{this.token++}),o=await L_(t,c=>{s&&(s.style.width=3+c*97+"%")}).catch(()=>null);if(n!==this.token)return;if(r(),!o)return vn(j("fail"));const a=o.moves.length,l={v:1,id:"j-"+t,world:o.world,rows:o.rows,par:a,two:Math.ceil(a*1.35)+1};delete Z.best[l.id],Z.daily.cache={key:t,level:l},Qe(),this.start(l,"daily")}head(t,e,n){const s=lt("div","tete");s.append(lt("h2","",e),bt("ic",Dt.close,()=>{ve(),n()},j("close"))),t.append(s)}trophies(){const t=Math.floor(Z.stats.time/3600),e=Math.floor(Z.stats.time/60)%60,n=Y_();gn("large",(s,r)=>{this.head(s,j("trophies"),r),s.append(lt("div","lig",`<span>${j("progress")}</span><b>${n} %</b>`),lt("div","pct",`<i style="width:${n}%"></i>`),lt("div","sta",[[Be.filter(o=>ei(o.id)).length+"/30","rooms"],[Z.stats.moves,"moves"],[Z.stats.undos,"undos"],[Z.daily.streak,"streak"],[Z.stats.hints,"hints"],[t?`${t} h ${e}`:`${e} min`,"hours"]].map(([o,a])=>`<div><b>${o}</b>${j(a)}</div>`).join("")),lt("div","tro",mf.map(([o])=>`<div class="${Z.trophies.includes(o)?"ok":""}"><b>${j("t."+o)}</b>${j("t."+o+".d")}</div>`).join("")))},()=>{})}looks(){let t=Math.max(0,fn.findIndex(h=>h.id===Z.look));const e=this.screen("looks","persos");this.demo=null;const n=yn({rows:["_ . _",". @ .","_ . _"]},!0);this.insets(),this.stage.load(n,xs().world,{intro:!0});const s=lt("h2"),r=lt("div","count"),o=lt("div","nav"),a=lt("div","nav"),l=bt("btn go","",()=>{ve(),nu(fn[t].id)&&(Z.look=fn[t].id,Qe(),c())});l.style.minWidth="210px";const c=()=>{const h=fn[t],f=nu(h.id);this.stage.setLook(h),s.textContent=h.id[0].toUpperCase()+h.id.slice(1),r.innerHTML=f?"":`${Dt.lock}${mi()} / ${h.stars}${Dt.star}`,r.style.minHeight="26px",l.textContent=Z.look===h.id?j("chosen"):j("choose"),l.disabled=!f||Z.look===h.id},u=h=>()=>{ve(),t=(t+h+fn.length)%fn.length,c()};o.append(bt("ic",Dt.back,u(-1),"←"),s,bt("ic",Dt.next,u(1),"→")),s.style.cssText="min-width:170px;text-align:center",a.append(bt("ic",Dt.close,()=>{ve(),this.stage.setLook(fn.find(h=>h.id===Z.look)),this.home()},j("back")),l),e.append(o,r,a),c()}settings(){gn("",(t,e)=>{this.head(t,j("settings"),e);const n=Z.set,s=(c,u)=>{const h=lt("div","lig",`<span>${j(c)}</span>`);u.setAttribute("aria-label",j(c)),h.append(u),t.append(h)},r=c=>{const u=lt("input");u.type="range",u.min="0",u.max="1",u.step=".05",u.value=""+n[c],u.oninput=()=>{n[c]=+u.value,Po(),Dl(n.music,n.sfx),Qe()},u.onchange=()=>c==="sfx"&&Tn("key"),s(c,u)},o=c=>{const u=bt("sw","",()=>{n[c]=!n[c],u.setAttribute("aria-checked",""+n[c]),this.stage.calm=n.calm,ve(),c==="vib"&&nr(n.vib,25),Qe()});u.setAttribute("role","switch"),u.setAttribute("aria-checked",""+n[c]),s(c,u)};r("music"),r("sfx"),o("vib"),o("pad"),o("calm");const a=lt("select","",Object.entries(mo).map(([c,[u]])=>`<option value="${c}" ${c===n.lang?"selected":""}>${u}</option>`).join("")),l=()=>{this.scr==="home"?this.home():this.scr==="play"&&this.start(this.data,this.kind,this.moves.slice(),this.afterEdit)};a.onchange=()=>{n.lang=a.value,Zh(n.lang),Qe(),e(),l(),this.settings()},s("lang",a),this.scr==="home"?t.append(bt("btn sub",j("wipe"),()=>{ve(),e(),this.ask(j("wipeQ"),j("wipeP"),j("erase"),()=>{U_(),eu(),this.stage.setLook(fn[0]),this.home()})})):t.querySelector(".tete button").addEventListener("click",()=>{n.pad!==!!document.querySelector(".pad")&&l()})})}async others(){gn("large",async(t,e)=>{this.head(t,j("others"),e);const n=lt("div","jeux");t.append(n);try{const s=await fetch("../jeux/liste.json");if(!s.ok)throw 0;const r=await s.json();n.append(...r.filter(o=>o.id!=="retour-impossible").map(o=>{const a=lt("a");a.href=`https://mrtataf.github.io/${encodeURIComponent(o.id)}/`;const l=new Image;l.src=`../jeux/${encodeURIComponent(o.id)}.jpg`,l.alt="",l.loading="lazy";const c=lt("b"),u=lt("span");return c.textContent=o.nom,u.textContent=o.mot,a.append(l,c,u),a}))}catch{const s=lt("a","btn sub","mrtataf.github.io/jeux");s.href="https://mrtataf.github.io/jeux/",s.target="_blank",s.rel="noopener",s.style.gridColumn="1/-1",n.append(s)}},()=>{})}editor(t){this.demo=null;const e=new K_(this,()=>this.home());t?e.open(t):e.list()}borrow(t,e){return this.screen(t,e)}layout(){this.insets()}refresh(){this.scr==="home"&&!document.querySelector(".mod")?location.reload():this.resetHome=!0}}const Z_=()=>{let i;try{i=new J_(document.getElementById("c"))}catch(t){const e=document.getElementById("boot");throw e.style.color="#fff4d9",e.textContent="Ce navigateur ne peut pas afficher la 3D.",t}document.getElementById("boot")?.remove(),new URLSearchParams(location.search).has("atelier")&&(window.app=i),matchMedia("(pointer:coarse)").matches&&addEventListener("click",t=>{const e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&!t.target.closest("input,a,textarea,select")&&e.requestFullscreen({navigationUI:"hide"}).catch(()=>{})});try{if("serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){const t=navigator.serviceWorker;let e=!!t.controller;t.addEventListener("controllerchange",()=>{if(!e){e=!0;return}i.refresh()}),t.register("sw.js").then(n=>document.addEventListener("visibilitychange",()=>{document.hidden||n.update().catch(()=>{})})).catch(()=>{})}}catch{}};Promise.all([N_(),Promise.race([Promise.all([document.fonts.load("700 40px Philosopher"),document.fonts.load("500 16px Outfit")]),new Promise(i=>setTimeout(i,2500))]).catch(()=>{})]).finally(Z_);export{it as S,zi as a,Q_ as b,tx as d,yn as p,Qu as r,ic as s};
