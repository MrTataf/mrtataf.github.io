// Nain Porte Quoi ! : toutes les règles du jeu (aucun dessin ici, pour pouvoir simuler des parties entières).
(function(G){'use strict';
const W=8,H=13,TIC=1/30;
const hasard=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---------- les nains ---------- */
// p prix, d dégâts, c cadence (s), r portée (cases). Niveaux 1 à 3, puis une des deux évolutions.
const NAINS={
 fronde:{nom:'Nain Solent',des:0,mot:'Il vise. Il touche. Il se moque.',niv:[{p:60,d:13,c:.72,r:2.3},{p:55,d:23,c:.68,r:2.4},{p:95,d:40,c:.62,r:2.6}],
  ev:[{nom:'Nain Cessant',mot:'Tire sans s’arrêter',p:210,d:27,c:.2,r:2.7},{nom:'Nain Soluble',mot:'Gros sel : ×3 sur limaces et escargots',p:210,d:88,c:.62,r:2.8,sel:3}]},
 chou:{nom:'Nain Digeste',des:1,sol:1,mot:'Mange tes légumes. En pleine face.',niv:[{p:100,d:24,c:1.7,r:2.7,z:.95},{p:85,d:42,c:1.65,r:2.8,z:1},{p:140,d:72,c:1.6,r:3,z:1.1}],
  ev:[{nom:'Nain Nombrable',mot:'Une pluie de choux de Bruxelles',p:290,d:46,c:1.6,r:3.1,z:.85,multi:5},{nom:'Nain Fect',mot:'Le compost pue, colle et ronge',p:270,d:80,c:1.7,r:3.1,z:1.15,flaque:[5,46,.7]}]},
 eau:{nom:'Nain Ondation',des:3,mot:'Trempe et ralentit tout le monde.',niv:[{p:80,d:4,c:.5,r:2.2,z:.6,mou:.7},{p:70,d:7,c:.48,r:2.4,z:.7,mou:.62},{p:110,d:12,c:.45,r:2.6,z:.8,mou:.55}],
  ev:[{nom:'Nain Pulsif',mot:'Le jet repousse les bêtes',p:240,d:34,c:.5,r:2.8,z:.75,mou:.52,recul:.17},{nom:'Nain Mobile',mot:'Congèle tout autour de lui',p:250,d:16,c:.45,r:2.7,z:.8,mou:.5,gel:[3.4,1.25]}]},
 abeille:{nom:'Nain Secte',des:6,mot:'Ses abeilles passent sous les carapaces.',niv:[{p:110,d:16,c:1.9,r:2.7,dur:3},{p:95,d:28,c:1.8,r:2.9,dur:3},{p:150,d:48,c:1.7,r:3.1,dur:3}],
  ev:[{nom:'Nain Vasion',mot:'Trois essaims à la fois',p:300,d:50,c:1.6,r:3.3,dur:3,multi:3},{nom:'Nain Extricable',mot:'Le miel englue et fragilise',p:280,d:56,c:1.4,r:3.2,dur:3.5,miel:[.62,1.35]}]},
 feu:{nom:'Nain Cendie',des:11,sol:1,mot:'Merguez ? Non. Limace grillée.',niv:[{p:120,d:6,c:.2,r:1.75,cone:.5,brule:9},{p:105,d:10.5,c:.2,r:1.85,cone:.55,brule:15},{p:165,d:18,c:.2,r:1.95,cone:.6,brule:26}],
  ev:[{nom:'Nain Fernal',mot:'Une flamme qui n’en finit pas',p:310,d:30,c:.2,r:2.9,cone:.42,brule:48},{nom:'Nain Vitation',mot:'Barbecue pour tout le quartier',p:310,d:25,c:.2,r:2,cone:4,brule:44}]},
 elec:{nom:'Nain Tensité',des:16,mot:'Bête mouillée, bête foudroyée.',niv:[{p:150,d:30,c:1.35,r:2.4,ch:3},{p:130,d:52,c:1.3,r:2.5,ch:4},{p:200,d:88,c:1.25,r:2.7,ch:4}],
  ev:[{nom:'Nain Terminable',mot:'L’éclair saute de bête en bête',p:360,d:92,c:1.05,r:2.9,ch:10},{nom:'Nain Stantané',mot:'Un seul coup de jus, mais quel coup',p:360,d:420,c:1.9,r:3,ch:1,sonne:.7}]},
 son:{nom:'Nain Strument',des:22,mot:'Autour de sa bombarde, tout le monde tape plus vite.',niv:[{p:130,d:0,c:9,r:1.6,vite:1.22},{p:120,d:0,c:9,r:1.8,vite:1.32},{p:180,d:0,c:9,r:2,vite:1.42}],
  ev:[{nom:'Nain Fatigable',mot:'Fest-noz pour tout le jardin',p:320,d:0,c:9,r:3.1,vite:1.55},{nom:'Nain Spirant',mot:'Donne du cœur et des muscles',p:320,d:0,c:9,r:2.1,vite:1.42,fort:1.45}]},
 loin:{nom:'Nain Visible',des:30,fort:1,mot:'Personne ne l’a jamais vu rater.',niv:[{p:190,d:76,c:2.5,r:4.2},{p:170,d:135,c:2.4,r:4.6},{p:260,d:235,c:2.3,r:5}],
  ev:[{nom:'Nain Placable',mot:'Le noyau de pêche qui fait tomber les gros',p:450,d:680,c:2.7,r:5.8,gros:1.9},{nom:'Nain Faillible',mot:'Un tir qui traverse toute la file',p:450,d:270,c:2.2,r:5.6,perce:1}]}
};
const ORDRE=Object.keys(NAINS);

/* ---------- les bêtes ---------- */
// v vie, a allure (cases/s), ar carapace (0 à 1), o pièces, m morsure sur la citrouille, t taille
const BETES={
 limace:{nom:'Limace de canapé',v:42,a:.62,o:6,m:1,t:1,mou:1},
 fourmi:{nom:'Fourmidable',v:26,a:1.2,o:4,m:1,t:.8},
 puceron:{nom:'Puceron perdu',v:13,a:.88,o:2,m:1,t:.6},
 guepe:{nom:'Guêpe-toi de là',v:42,a:.85,o:8,m:1,t:.85,vol:1},
 escargot:{nom:'Escargot de course',v:85,a:.45,ar:.5,o:9,m:1,t:1.1,mou:1,fin:'limace'},
 chenille:{nom:'Chenille de mariage',v:120,a:.55,o:9,m:1,t:1.1,fin:'papillon'},
 papillon:{nom:'Papillon volage',v:55,a:.8,o:6,m:1,t:1,vol:1},
 taupe:{nom:'Taupe modèle',v:120,a:.62,o:12,m:2,t:1.1,terre:[3,2.2]},
 scarabee:{nom:'Scarabaffe',v:170,a:.46,ar:.72,o:14,m:2,t:1.2},
 criquet:{nom:'Criquet-crac',v:75,a:.42,o:9,m:1,t:1,saut:[1.9,1.5]},
 cloporte:{nom:'Cloporte-à-porte',v:125,a:.55,ar:.25,o:11,m:1,t:1.05,boule:1},
 punaise:{nom:'Punaise de lit',v:105,a:.6,o:11,m:1,t:1,pue:[1.5,3]},
 coccinelle:{nom:'Coccinelle de garde',v:115,a:.55,ar:.2,o:13,m:1,t:1,soin:[1.4,.055]},
 raymond:{nom:'Raymond',mot:'Il a tout son temps.',v:1500,a:.27,ar:.45,o:150,m:10,t:2.5,mou:1,boss:1,fin:'limace',nf:5},
 taupechef:{nom:'Taupe Chef',mot:'Il va cuisiner Josette.',v:1500,a:.36,o:180,m:10,t:2.1,boss:1,terre:[5,2.6],sort:[1.7,3]},
 crapaud:{nom:'Sire Crapaud',mot:'Il saute les étapes.',v:1900,a:.22,o:200,m:10,t:2.2,boss:1,saut:[3.6,2.4]},
 cocotte:{nom:'Cocotte-Minute',mot:'Elle picore du nain.',v:2300,a:.32,o:220,m:10,t:2.4,boss:1,bec:[4.5,2.2,3.5]},
 frelonne:{nom:'Sa Majesté Frelonne',mot:'Elle ne voyage jamais seule.',v:1500,a:.3,o:240,m:10,t:2.2,boss:1,vol:1,pond:[5,'guepe',2]},
 robot:{nom:'Turbotonte 3000',mot:'La tondeuse du voisin. Il veut gagner le concours.',v:3000,a:.24,ar:.5,o:300,m:10,t:2.4,boss:1,rage:1,pond:[8,'scarabee',1]}
};
const BOSS=['raymond','taupechef','crapaud','cocotte','frelonne','robot'];
const ARRIVE={limace:0,fourmi:1,puceron:3,guepe:5,escargot:7,chenille:11,taupe:14,scarabee:18,criquet:21,cloporte:25,punaise:29,coccinelle:33};
const POIDS={limace:1,fourmi:.9,puceron:.42,guepe:1.7,escargot:2,chenille:2.9,taupe:2.6,scarabee:3.6,criquet:1.8,cloporte:2.7,punaise:2.2,coccinelle:2.8};
const OUTILS={rateau:{nom:'Le râteau',des:4,mot:'Elles marchent toujours dessus.',c:26},tondeuse:{nom:'La tondeuse',des:13,mot:'Elle remonte tout le chemin.',c:80},orage:{nom:'L’orage',des:25,mot:'Mouille et foudroie tout le jardin.',c:95}};

/* ---------- la cabane : améliorations gardées pour toujours ---------- */
const CABANE={depart:{nom:'Tirelire',prix:[1,2,3,4]},vies:{nom:'Peau de Josette',prix:[2,3,4]},gains:{nom:'Pourboires',prix:[2,3,4,5]},outils:{nom:'Outils affûtés',prix:[2,3,4]},chance:{nom:'Trèfle',prix:[3,4,5]}};
for(const k of ORDRE)CABANE[k]={nom:NAINS[k].nom,nain:1,prix:[2,3,5]};

/* ---------- les vagues ---------- */
function vague(n,w,r,nc){ // niveau, numéro de vague, hasard, nombre de chemins -> [[bête,nombre,écart,retard,chemin,élite]]
 const dispo=Object.keys(ARRIVE).filter(k=>ARRIVE[k]<=n),neuf=dispo.find(k=>ARRIVE[k]===n&&n);
 let b=(7+Math.min(n,30)*.12)*(1+.17*w);const g=[],nb=w<1?1:w<4?1+(r()<.6):2+(r()<.4);let ret=0;
 for(let i=0;i<nb;i++){let k;if(neuf&&w>=1&&i===0&&(w===1||r()<.45))k=neuf;else{const l=dispo.filter(k=>!(w<2&&POIDS[k]>1.6)&&!g.some(q=>q[0]===k));k=l[Math.floor(Math.pow(r(),.75)*l.length)]||'limace'}
  const c=Math.max(1,Math.min(34,Math.round(b/nb/POIDS[k]))),e={fourmi:.42,puceron:.3,limace:1.1,guepe:.8}[k]||1.15;
  g.push([k,c,+(e*(.75+r()*.5)).toFixed(2),+ret.toFixed(1),nc>1?Math.floor(r()*nc):0,0]);ret+=r()<.45?.8:c*e*.6}
 if(n>=5&&w>=3&&r()<.3){const l=dispo.filter(k=>k!=='puceron');g.push([l[Math.floor(r()*l.length)],1,1,ret,nc>1?Math.floor(r()*nc):0,1])}
 return g}
const nbVagues=n=>n===0?5:Math.min(15,6+Math.floor((n%10)*.45)+Math.floor(n/10)*1+(n%10===9?1:0));
const gonfle=w=>1+.2*w+.022*w*w;
const cree=(x,y)=>({x,y});

/* ---------- le chemin ---------- */
function trace(cells){ // liste de cases -> points tous les 0,05, coins arrondis
 const P=[],a=cells[0],b=cells[1],dx=a[0]-b[0],dy=a[1]-b[1],l=[[a[0]+dx*1.6,a[1]+dy*1.6],[a[0]+dx*.5,a[1]+dy*.5]];const lig=(p,q)=>{const n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/.05));for(let i=0;i<n;i++)P.push([p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n])};
 lig(l[0],l[1]);
 for(let i=0;i<cells.length-1;i++){const c=cells[i],p=i?cells[i-1]:[c[0]+dx,c[1]+dy],q=cells[i+1],e=[(c[0]+p[0])/2,(c[1]+p[1])/2],s=[(c[0]+q[0])/2,(c[1]+q[1])/2];
  if(p[0]===q[0]||p[1]===q[1])lig(e,s);else{const o=[e[0]+s[0]-c[0],e[1]+s[1]-c[1]],n=16;let u=Math.atan2(e[1]-o[1],e[0]-o[0]),v=Math.atan2(s[1]-o[1],s[0]-o[0]);if(v-u>Math.PI)v-=2*Math.PI;if(u-v>Math.PI)v+=2*Math.PI;for(let k=0;k<n;k++){const t=u+(v-u)*k/n;P.push([o[0]+Math.cos(t)*.5,o[1]+Math.sin(t)*.5])}}}
 const z=cells[cells.length-1],y=cells[cells.length-2],m=[(z[0]+y[0])/2,(z[1]+y[1])/2];lig(m,[m[0]+(z[0]-m[0])*.2,m[1]+(z[1]-m[1])*.2]);
 return finir(P)}
function finir(P){const n=P.length,A=new Float32Array(n);for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];A[i]=Math.atan2(b[0]-a[0],b[1]-a[1])}
 const D=new Float32Array(n);for(let i=1;i<n;i++)D[i]=D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
 const L=D[n-1],N=Math.ceil(L/.05),x=new Float32Array(N+1),y=new Float32Array(N+1),a=new Float32Array(N+1);for(let i=0,j=0;i<=N;i++){const s=i*L/N;while(j<n-2&&D[j+1]<s)j++;const t=Math.min(1,(s-D[j])/Math.max(1e-6,D[j+1]-D[j]));x[i]=P[j][0]+(P[j+1][0]-P[j][0])*t;y[i]=P[j][1]+(P[j+1][1]-P[j][1])*t;a[i]=t<.5?A[j]:A[j+1]}
 return{L,N,x,y,a}}
function pos(c,s){const f=Math.max(0,Math.min(c.N,s/c.L*c.N)),i=Math.min(c.N-1,f|0),t=f-i;return[c.x[i]+(c.x[i+1]-c.x[i])*t,c.y[i]+(c.y[i+1]-c.y[i])*t,t<.5?c.a[i]:c.a[i+1]]}

/* ---------- une partie ---------- */
class Partie{
 constructor(niv,o={}){this.niv=niv;this.n=niv.n;this.cab=o.cab||{};this.sansfin=!!o.sansfin;this.r=hasard((o.graine||1)*7919+niv.n*131+5);this.rv=hasard(niv.g||niv.n*977+3);
  const cb=k=>this.cab[k]||0;this.or=(niv.or||200)+25*cb('depart');this.vies=this.viesMax=20+3*cb('vies');this.gain=1+.06*cb('gains');this.outilC=1-.12*cb('outils');this.crit=.04*cb('chance');
  this.ch=niv.c.map(trace);this.cv=this.ch;this.nc=niv.c.length;
  this.sol=new Map();niv.c.forEach(c=>c.forEach(q=>this.sol.set(q[0]+','+q[1],'c')));const z=niv.c[0][niv.c[0].length-1];this.but=z;
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(z[0]+a)+','+(z[1]+b);if(!this.sol.has(k))this.sol.set(k,'j')}
  this.spec=new Map();for(const[k,x,y]of niv.x||[]){this.spec.set(x+','+y,k);if('reds'.includes(k))this.sol.set(x+','+y,k)}
  this.lant=(niv.x||[]).filter(q=>q[0]==='l').map(q=>[q[1],q[2]]);for(const q of this.lant)this.sol.set(q[0]+','+q[1],'l');
  this.nb=this.sansfin?1e9:nbVagues(niv.n);this.w=0;this.file=[];this.t=0;this.tours=[];this.betes=[];this.tirs=[];this.flaques=[];this.rateaux=[];this.tond=null;this.evt=[];this.id=1;this.pause=0;this.etat='';this.fini=0;this.cd={rateau:0,tondeuse:0,orage:0};this.tues=0;this.suiv=this.prepare(0)}
 prepare(w){const g=vague(this.n,w,this.rv,this.nc);if(!this.sansfin&&this.n%10===9&&w===this.nb-1)g.push([BOSS[this.n/10|0],1,1,2,0,2]);if(this.sansfin&&w%10===9)g.push([BOSS[(w/10|0)%6],1,1,2,0,2]);return g}
 gonfle(w){return this.niv.d*gonfle(w)*(this.sansfin&&w>8?Math.pow(1.11,w-8):1)}
 get apercu(){return this.w<this.nb?this.suiv:null}
 get attente(){return this.file.length>0}
 lancer(){if(this.w>=this.nb||this.file.length||this.etat)return false;if(this.w&&this.pause>0){const b=Math.ceil(this.pause);this.or+=b;this.evt.push(['prime',b])}
  for(const[k,n,e,ret,c,el]of this.suiv)for(let i=0;i<n;i++)this.file.push([this.t+ret+i*e,k,this.nc>1&&!el&&i%2?(c+1)%this.nc:c,el,this.w]);this.file.sort((a,b)=>a[0]-b[0]);
  if(this.w)this.or+=30+6*this.w;this.w++;this.pause=0;this.evt.push(['vague',this.w]);if(this.w<this.nb)this.suiv=this.prepare(this.w);return true}
 libre(x,y){return x>=0&&y>=0&&x<W&&y<H&&!this.sol.has(x+','+y)&&!this.tours.some(t=>t.x===x&&t.y===y)}
 rocher(x,y){return this.spec.get(x+','+y)==='r'&&this.sol.get(x+','+y)==='r'}
 casse(x,y){if(!this.rocher(x,y)||this.or<40)return false;this.or-=40;this.sol.delete(x+','+y);this.spec.delete(x+','+y);this.evt.push(['casse',x,y]);return true}
 prix(k,st){return Math.round(st.p*((this.cab[k]||0)>=3?.88:1))}
 poser(k,x,y){const p=this.prix(k,NAINS[k].niv[0]);if(this.or<p||!this.libre(x,y))return null;this.or-=p;const t={id:this.id++,k,x,y,niv:1,ev:-1,cd:.25,ang:0,mode:NAINS[k].fort?1:0,inv:p,sonne:0,cible:null,gel:1,degats:0,w0:this.w};this.tours.push(t);this.recalc();this.evt.push(['pose',t]);return t}
 suivant(t,ev){const N=NAINS[t.k];return t.niv<3?N.niv[t.niv]:t.niv===3?N.ev[ev]:null}
 ameliorer(t,ev=0){const s=this.suivant(t,ev);if(!s)return false;const p=this.prix(t.k,s);if(this.or<p)return false;this.or-=p;t.inv+=p;t.niv++;if(t.niv===4)t.ev=ev;this.recalc();this.evt.push(['plus',t]);return true}
 rend(t){return t.w0===this.w&&!this.file.length&&!this.betes.length?t.inv:Math.round(t.inv*.7)}
 vendre(t){const i=this.tours.indexOf(t);if(i<0)return;this.tours.splice(i,1);this.or+=this.rend(t);this.recalc();this.evt.push(['vend',t])}
 base(k,niv,ev){return niv===4?NAINS[k].ev[ev]:NAINS[k].niv[niv-1]}
 portee(k,niv,ev,x,y){const c=x+','+y;let r=this.base(k,niv,ev).r*((this.cab[k]||0)>=2?1.1:1);if(this.spec.get(c)==='p')r*=1.25;if(this.niv.nuit&&!this.lant.some(l=>Math.hypot(l[0]-x,l[1]-y)<2.3))r*=.78;return r}
 recalc(){for(const t of this.tours){t.b=this.base(t.k,t.niv,t.ev);t.r=this.portee(t.k,t.niv,t.ev,t.x,t.y);t.f=((this.cab[t.k]||0)>=1?1.15:1)*(this.spec.get(t.x+','+t.y)==='t'?1.3:1);t.v=1;t.boost=0}
  for(const s of this.tours)if(s.k==='son'&&!(s.sonne>0)){const plus=(this.cab.son||0)>=1?.05:0;for(const t of this.tours)if(t!==s&&t.k!=='son'&&Math.hypot(t.x-s.x,t.y-s.y)<=s.r+.05){t.v=Math.max(t.v,s.b.vite+plus);t.boost=Math.max(t.boost,s.b.fort||1)}}
  for(const t of this.tours)if(t.boost)t.f*=t.boost}
 nait(k,c,s,mul,el,w){const B=BETES[k],e={id:this.id++,k,B,c,el,s,v:0,vm:0,x:0,y:0,a:0,t:0,mou:0,mouF:1,eau:0,gel:0,brule:0,bd:0,ab:0,abd:0,miel:0,mielF:1,mielM:1,sous:0,ct:B.terre?B.terre[0]*(.6+this.r()*.6):B.saut?B.saut[0]*(.5+this.r()*.5):B.bec?B.bec[0]:B.pond?B.pond[0]:0,boule:0,saut:0,vit:.94+this.r()*.12,dec:(this.r()-.5)*.34*(B.t<1.3?1:0),mul,w,touche:0};
  e.vm=e.v=B.v*mul*(el===1?5:1);e.o=B.o*2.4*(el===1?4:1);e.m=B.m*(el===1?3:1);e.taille=B.t*(el===1?1.5:1);if(el)e.dec=0;this.place(e);this.betes.push(e);this.evt.push(['nait',e]);return e}
 route(e){return e.B.vol?this.cv[e.c]:this.ch[e.c]}
 place(e){const q=pos(this.route(e),e.s);e.a=q[2];e.x=q[0]+Math.cos(e.a)*e.dec;e.y=q[1]-Math.sin(e.a)*e.dec}
 reste(e){return this.route(e).L-e.s}
 blesse(e,d,type,t){if(e.mort)return 0;if(e.sous>0&&type!=='outil')return 0;let ar=e.B.ar||0;if(e.boule)ar=Math.max(ar,.6);if(type==='elec'||type==='perce')ar*=.5;else if(type!=='choc')ar=0;d*=1-ar;if(e.miel>0)d*=e.mielM;if(this.crit&&t&&type!=='feu'&&this.r()<this.crit){d*=2.5;this.evt.push(['crit',e])}
  const q=Math.min(d,e.v);e.v-=d;if(type!=='feu'&&type!=='piqure'&&type!=='pue')e.touche=.12;if(t)t.degats+=q;if(e.v<=0)this.tue(e);return q}
 tue(e){if(e.mort)return;e.mort=1;this.tues++;const o=e.o*this.gain;this.or+=o;this.evt.push(['mort',e,o]);const B=e.B;
  if(B.fin&&e.el!==1){const n=B.nf||1;for(let i=0;i<n;i++){const b=this.nait(B.fin,e.c,B.fin==='papillon'?this.colle(e):Math.max(0,e.s-i*.35),e.mul*(B.boss?1.4:.75),0,e.w);b.o=Math.round(b.o*.5)}}
  if(B.pue)this.assomme(e.x,e.y,B.pue[0],B.pue[1],'pue')}
 colle(e){const c=this.cv[e.c];let m=1e9,s=0;for(let i=0;i<=c.N;i+=3){const d=(c.x[i]-e.x)**2+(c.y[i]-e.y)**2;if(d<m){m=d;s=i/c.N*c.L}}return s}
 assomme(x,y,r,d,q){let n=0;for(const t of this.tours)if(Math.hypot(t.x-x,t.y-y)<=r){t.sonne=Math.max(t.sonne,d);n++}this.evt.push(['onde',x,y,r,q]);if(n)this.recalc()}
 zone(x,y,r,f,sol){for(const e of this.betes)if(!e.mort&&!(e.sous>0)&&!(sol&&e.B.vol)&&(e.x-x)**2+(e.y-y)**2<=(r+e.taille*.12)**2)f(e)}
 mouille(e,b){const k=e.B.boss?.5:1;e.eau=2.6;e.mou=2;e.mouF=Math.min(e.mou>0?e.mouF:1,1-(1-b.mou)*k);e.brule=0}
 vise(t){const N=NAINS[t.k],r2=t.r*t.r;let m=null,s=-1e18;for(const e of this.betes){if(e.mort||e.sous>0||(N.sol&&e.B.vol))continue;const d=(e.x-t.x)**2+(e.y-t.y)**2;if(d>r2+e.taille*.25)continue;let q=t.mode===1?e.v*1e3-this.reste(e):-this.reste(e);if(t.b.sel&&e.B.mou)q+=t.mode?e.v*2e3:2.5;if(t.k==='abeille'&&e.ab>.6)q-=t.mode?1e9:4;if(q>s){s=q;m=e}}return m}
 tire(t,e){const b=t.b,f=t.f;t.cible=e;const d=Math.hypot(e.x-t.x,e.y-t.y);
  if(t.k==='fronde'){this.tirs.push({k:'caillou',t,e,x:e.x,y:e.y,r:d/11,T:d/11,f:()=>{if(!e.mort)this.blesse(e,b.d*f*(b.sel&&e.B.mou?b.sel:1),b.sel&&e.B.mou?'sel':'choc',t)}})}
  else if(t.k==='chou'){const T=.35+d/6,q=pos(this.route(e),e.s+(e.gel>0?0:this.allure(e)*T)),n=b.multi||1;for(let i=0;i<n;i++){const a=i*2.4,g=n>1?.25+.32*this.r():0,x=q[0]+Math.cos(a)*g,y=q[1]+Math.sin(a)*g,TT=T+i*.07;this.tirs.push({k:n>1?'bruxelles':'chou',t,x,y,r:TT,T:TT,f:()=>{this.evt.push(['boum',x,y,b.z]);this.zone(x,y,b.z,e=>this.blesse(e,b.d*f*(1-.4*Math.min(1,Math.hypot(e.x-x,e.y-y)/b.z)),'choc',t),1);if(b.flaque)this.flaques.push({x,y,r:b.z*.95,t:b.flaque[0],T:b.flaque[0],d:b.flaque[1]*f,m:b.flaque[2],tour:t})}})}}
  else if(t.k==='eau'){this.tirs.push({k:'eau',t,e,x:e.x,y:e.y,r:d/8,T:d/8,f:()=>{const x=e.x,y=e.y;this.evt.push(['plouf',x,y]);this.zone(x,y,b.z,q=>{this.mouille(q,b);this.blesse(q,b.d*f,'eau',t);if(b.recul&&!q.B.boss&&(q.rc=(q.rc||0)+b.recul)<3.4)q.s=Math.max(0,q.s-b.recul/(q.el?2.5:1))})}})}
  else if(t.k==='abeille'){const n=b.multi||1;let pris=[];for(let i=0;i<n;i++){let c=i?null:e;if(i){let m=1e9;for(const q of this.betes)if(!q.mort&&!(q.sous>0)&&!pris.includes(q)&&(q.x-t.x)**2+(q.y-t.y)**2<t.r*t.r){const z=q.ab*10+this.reste(q)*.1;if(z<m){m=z;c=q}}if(!c)c=e}pris.push(c);this.tirs.push({k:'essaim',t,e:c,x:c.x,y:c.y,r:.3+d/7,T:.3+d/7,f:()=>{if(c.mort)return;c.ab=b.dur;c.abd=Math.max(c.ab>0?c.abd:0,b.d*f);c.abt=t;if(b.miel){c.miel=b.dur;c.mielF=c.B.boss?1-(1-b.miel[0])/2:b.miel[0];c.mielM=b.miel[1]}}})}}
  else if(t.k==='feu'){const a=Math.atan2(e.x-t.x,e.y-t.y);for(const q of this.betes){if(q.mort||q.sous>0||q.B.vol)continue;const dx=q.x-t.x,dy=q.y-t.y;if(dx*dx+dy*dy>t.r*t.r+.3)continue;let da=Math.abs(Math.atan2(dx,dy)-a);if(da>Math.PI)da=2*Math.PI-da;if(da>b.cone)continue;if(q.eau<=0){q.brule=2.5;q.bd=Math.max(q.bd,b.brule*f);q.bt=t}this.blesse(q,b.d*f*(q.eau>0?.7:1),'feu',t)}}
  else if(t.k==='elec'){const v=[e];let c=e;while(v.length<b.ch){let m=1.7*1.7,z=null;for(const q of this.betes)if(!q.mort&&!(q.sous>0)&&!v.includes(q)){const s=(q.x-c.x)**2+(q.y-c.y)**2;if(s<m){m=s;z=q}}if(!z)break;v.push(z);c=z}this.evt.push(['eclair',t,v.map(q=>[q.x,q.y,q.B.vol?1:0])]);v.forEach((q,i)=>{this.blesse(q,b.d*f*(q.eau>0?1.8:1)*Math.pow(.88,i),'elec',t);if(b.sonne)this.fige(q,b.sonne)})}
  else if(t.k==='loin'){this.evt.push(['tir',t,e.x,e.y]);if(b.perce){const a=Math.atan2(e.x-t.x,e.y-t.y),sx=Math.sin(a),sy=Math.cos(a);for(const q of this.betes){if(q.mort||q.sous>0)continue;const dx=q.x-t.x,dy=q.y-t.y,l=dx*sx+dy*sy;if(l<0||l>t.r+1.5)continue;if(Math.abs(dx*sy-dy*sx)<.32+q.taille*.12)this.blesse(q,b.d*f,'perce',t)}}else this.blesse(e,b.d*f*(b.gros&&(e.el||e.B.boss)?b.gros:1),'perce',t)}
  this.evt.push(['tire',t,e])}
 allure(e){if(e.gel>0)return 0;const B=e.B;let a=B.a*e.vit;if(e.mou>0)a*=e.mouF;if(e.miel>0)a*=e.mielF;if(e.colle)a*=e.colle;if(e.boule)a*=2.1;if(e.sous>0)a*=1.25;if(B.rage)a*=1+.7*(1-e.v/e.vm);if(!B.vol&&this.niv.x){const m=this.spec.get(Math.round(e.x)+','+Math.round(e.y));if(m==='b')a*=.65;else if(m==='g')a*=1.5}return a}
 outil(k,x,y){if(this.cd[k]>0||this.etat)return false;
  if(k==='rateau'){if(this.sol.get(x+','+y)!=='c')return false;this.rateaux.push({x,y,n:4,cd:0});this.evt.push(['rateau',x,y])}
  else if(k==='tondeuse'){this.tond=this.ch.map((c,i)=>({c:i,s:c.L,v:new Set()}));this.evt.push(['tondeuse'])}
  else if(k==='orage'){this.orageT=2.6;this.orageN=0;for(const e of this.betes)if(!e.mort){e.eau=8;e.mou=5;e.mouF=Math.min(e.mouF,e.B.boss?.8:.62);e.brule=0}this.evt.push(['orage'])}
  this.cd[k]=OUTILS[k].c*this.outilC;return true}
 fige(e,d){if(!e.B.boss&&!(e.imm>0)&&!(e.gel>0))e.gel=d}
 part(e,p,pb){this.blesse(e,e.vm*(e.B.boss?pb:e.el?p*.5:p),'outil')}
 tic(){if(this.etat)return;const dt=TIC;this.t+=dt;for(const k in this.cd)if(this.cd[k]>0)this.cd[k]-=dt;
  while(this.file.length&&this.file[0][0]<=this.t){const[,k,c,el,w]=this.file.shift();this.nait(k,c,0,this.gonfle(w),el,w);if(!this.file.length&&this.w<this.nb){this.pause=22}}
  if(this.w&&!this.file.length&&this.w<this.nb){this.pause-=dt;if(!this.betes.length&&this.pause>4)this.pause=4;if(this.pause<=0){this.pause=0;this.lancer()}}
  // flaques de compost
  for(const e of this.betes)e.colle=0;
  for(const f of this.flaques){f.t-=dt;this.zone(f.x,f.y,f.r,e=>{e.colle=Math.min(e.colle||1,e.B.boss?.85:f.m);this.blesse(e,f.d*dt,'pue',f.tour)},1)}this.flaques=this.flaques.filter(f=>f.t>0);
  // bêtes
  for(let i=0;i<this.betes.length;i++){const e=this.betes[i];if(e.mort)continue;const B=e.B;e.t+=dt;if(e.touche>0)e.touche-=dt;if(e.mou>0&&(e.mou-=dt)<=0)e.mouF=1;if(e.eau>0)e.eau-=dt;if(e.miel>0)e.miel-=dt;
   if(e.brule>0){e.brule-=dt;this.blesse(e,e.bd*dt,'feu',e.bt);if(e.brule<=0)e.bd=0;if(e.mort)continue}
   if(e.ab>0){e.ab-=dt;this.blesse(e,e.abd*dt,'piqure',e.abt);if(e.ab<=0)e.abd=0;if(e.mort)continue}
   if(B.soin)this.zone(e.x,e.y,B.soin[0],q=>{if(q!==e&&q.v<q.vm)q.v=Math.min(q.vm,q.v+q.vm*B.soin[1]*dt*(q.B.boss?.3:1))});
   if(B.boule&&!e.boule&&e.v<e.vm*.6){e.boule=1;this.evt.push(['boule',e])}
   if(e.gel>0){e.gel-=dt;e.imm=2.2;continue}if(e.imm>0)e.imm-=dt;
   if(e.saut>0){e.saut-=dt;e.s+=B.saut[1]*dt/.5}
   else{e.s+=this.allure(e)*dt;
    if(B.terre){e.ct-=dt;if(e.ct<=0){if(e.sous>0){e.sous=0;e.ct=B.terre[0];this.evt.push(['sort',e]);if(B.sort)this.assomme(e.x,e.y,B.sort[0],B.sort[1],'terre')}else{e.sous=1;e.ct=B.terre[1];this.evt.push(['entre',e])}}}
    if(B.saut&&(e.ct-=dt)<=0){e.ct=B.saut[0];e.saut=.5;this.evt.push(['saut',e])}
    if(B.bec&&(e.ct-=dt)<=0){let m=B.bec[1]**2,z=null;for(const t of this.tours){const d=(t.x-e.x)**2+(t.y-e.y)**2;if(d<m&&!(t.sonne>0)){m=d;z=t}}if(z){z.sonne=B.bec[2];e.ct=B.bec[0];e.becT=.6;this.recalc();this.evt.push(['bec',e,z])}else e.ct=.3}
    if(B.pond&&(e.ct-=dt)<=0&&e.s>1.5){e.ct=B.pond[0];for(let j=0;j<B.pond[2];j++){const q=this.nait(B.pond[1],e.c,Math.max(0,(BETES[B.pond[1]].vol===B.vol?e.s:e.s)-.3-j*.5),e.mul*.7,0,e.w);q.o=1}}}
   if(e.becT>0)e.becT-=dt;
   if(e.s>=this.route(e).L){e.mort=2;this.vies=Math.max(0,this.vies-e.m);this.evt.push(['croque',e]);if(this.vies<=0){this.etat='perdu';this.evt.push(['perdu']);return}continue}
   this.place(e);
   if(!B.vol&&!(e.sous>0)&&!(e.saut>0))for(const q of this.rateaux)if(q.cd<=0&&q.n>0&&(q.x-e.x)**2+(q.y-e.y)**2<.09){q.cd=.7;q.n--;this.evt.push(['clac',q,e]);this.part(e,.45,.05);this.fige(e,1.1);break}}
  for(const q of this.rateaux)if(q.cd>0)q.cd-=dt;this.rateaux=this.rateaux.filter(q=>q.n>0||q.cd>0);
  if(this.tond){let vit=0;for(const m of this.tond){m.s-=4.2*dt;if(m.s<0)continue;vit=1;const p=pos(this.ch[m.c],m.s);m.x=p[0];m.y=p[1];m.a=p[2];for(const e of this.betes)if(!e.mort&&!e.B.vol&&!m.v.has(e)&&(e.x-p[0])**2+(e.y-p[1])**2<.45){m.v.add(e);this.part(e,.7,.1)}}if(!vit)this.tond=null}
  if(this.orageT>0){this.orageT-=dt;if(2.6-this.orageT>this.orageN*.24&&this.orageN<10){this.orageN++;let m=null;for(const e of this.betes)if(!e.mort&&!(e.sous>0)&&(!m||e.v>m.v))m=e;if(m){this.evt.push(['foudre',m.x,m.y]);const x=m.x,y=m.y;this.zone(x,y,.7,e=>this.part(e,.42,.035))}}}
  // nains
  let re=0;for(const t of this.tours){if(t.sonne>0){t.sonne-=dt;if(t.sonne<=0)re=1;continue}if(t.k==='son')continue;t.cd-=dt*t.v;
   if(t.b.gel&&(t.gel-=dt*t.v)<=0){let n=0;this.zone(t.x,t.y,t.r,e=>{n++;this.fige(e,t.b.gel[1]);this.mouille(e,t.b)});if(n){t.gel=t.b.gel[0];this.evt.push(['givre',t])}else t.gel=.2}
   if(t.cd<=0){const e=this.vise(t);if(e){t.ang=Math.atan2(e.x-t.x,e.y-t.y);this.tire(t,e);t.cd=t.b.c}else{t.cible=null;t.cd=.08}}
   else if(t.cible&&!t.cible.mort)t.ang=Math.atan2(t.cible.x-t.x,t.cible.y-t.y)}
  if(re)this.recalc();
  for(const p of this.tirs){p.r-=dt;if(p.e&&!p.e.mort){p.x=p.e.x;p.y=p.e.y}if(p.r<=0){p.fin=1;p.f()}}this.tirs=this.tirs.filter(p=>!p.fin);
  this.betes=this.betes.filter(e=>!e.mort);
  if(this.w>=this.nb&&!this.file.length&&!this.betes.length){this.etat='gagne';this.evt.push(['gagne'])}}
 get etoiles(){const p=this.vies/this.viesMax;return this.etat!=='gagne'?0:p>=.9?3:p>=.5?2:1}
}
G.R={W,H,TIC,NAINS,ORDRE,BETES,BOSS,ARRIVE,OUTILS,CABANE,Partie,hasard,trace,pos,nbVagues,vague,gonfle};
})(typeof self!=='undefined'?self:globalThis);
