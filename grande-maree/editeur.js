// Éditeur de niveaux et niveaux des joueurs.
import * as D from './scene.js';
import {demarre,regle,joue} from './son.js';
const {Sim,jouer,DX,DZ}=self.G,$=s=>document.querySelector(s),W=8,H=10,RANGS=30;
const NA=['La jetée','Le quai','La digue','Le phare','La cale','Le ponton','L’îlot','La passerelle','Le rocher','La crique','Le môle','La rade','Le chenal','La grève','Le récif','Le sémaphore'],NB=['du goéland','des embruns','de minuit','du vieux marin','sans retour','des cirés','du grand large','des courants','de la sardine','du dernier bateau','des parapluies','du crabe','des tempêtes','des étourdis','de l’équinoxe','du homard','des bigorneaux','de la mouette rieuse','du capitaine','des galettes'];
export const nom=f=>`${NA[f.a%NA.length]} ${NB[f.b%NB.length]}`;
let J;export function relie(j){J=j}
const ent=(v,a,b)=>{v=Math.floor(+v);if(!(v>=a&&v<=b))throw 0;return v};
// sens d'un bateau : dos au quai le plus proche
function sensBat(L,x,z){let m=2,s=-1;for(let d=0;d<4;d++){const q=(a,b)=>a<0||b<0||a>=L.w||b>=L.h?0:L.g[b*L.w+a],t=(q(x-DX[d],z-DZ[d])?2:0)+(q(x+DX[d],z+DZ[d])?0:1);if(t>s){s=t;m=d}}return m}
// relit un niveau reçu (tout est revérifié, puis rejoué avec la solution de son auteur)
export function lire(n){try{const w=ent(n.w,1,10),h=ent(n.h,1,10),g=n.g.map(v=>ent(v,0,5));if(g.length!==w*h)return null;const L={w,h,g,a:ent(n.a??0,0,5)};const pris=new Set(),cs=(q)=>{const x=ent(q[0],0,w-1),z=ent(q[1],0,h-1),c=z*w+x;if(pris.has(c))throw 0;pris.add(c);return[x,z]};
  if(!n.d.length||n.d.length>3||!n.b.length||n.b.length>4)return null;
  L.d=n.d.map(q=>{const p=cs(q);if(!g[p[1]*w+p[0]])throw 0;return[...p,ent(q[2],0,3),ent(q[3]||0,0,1),RANGS]});L.b=n.b.map(q=>{const p=cs(q);if(g[p[1]*w+p[0]])throw 0;return[...p,ent(q[2]||0,0,1),1,0]});L.b.forEach(b=>b[4]=sensBat(L,b[0],b[1]));
  if(n.p&&n.q?.length){L.p=[...cs(n.p),8];L.q=n.q.slice(0,4).map(cs)}if(n.m)L.m=[26,1];
  const s={};L.t={};L.s=n.s.map(q=>{const c=ent(q[0],0,w*h-1),k=q[1],d=ent(q[2]||0,0,3);if(!'fespu'.includes(k)||k.length!==1||s[c])throw 0;s[c]={k,d};L.t[k]=(L.t[k]||0)+1;return[c,k,d]});
  const r=jouer(L,s);if(!r.tous||!r.ok)return null;L.b.forEach((b,i)=>b[3]=Math.max(1,Math.floor(r.S.sauves[i]*.85)));L.par=L.s.length;return L}catch(e){return null}}

/* ---------- petite carte en relief ---------- */
export function mini(L,c){const S=2,u=10;c.width=c.height=112*S;const x=c.getContext('2d');x.scale(S,S);const m=D.MONDES[L.a||0],f=x.createLinearGradient(0,0,0,112);f.addColorStop(0,m.clair);f.addColorStop(1,m.prof);x.fillStyle=f;x.fillRect(0,0,112,112);
  const n=L.w+L.h,k=Math.min(100/(n*u*.87),96/(n*u*.5+28));x.translate(56,56);x.scale(k,k);const ox=-(L.w-L.h)*u*.87/2,oy=-n*u*.25+8,P=(a,b,y)=>[ox+(a-b)*u*.87,oy+(a+b)*u*.5-y*6];const po=(p,c)=>{x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill();x.strokeStyle=c;x.lineWidth=.5;x.stroke()};
  for(let z=0;z<L.h;z++)for(let a=0;a<L.w;a++){const h=L.g[z*L.w+a];if(h){po([P(a,z+1,h),P(a+1,z+1,h),P(a+1,z+1,0),P(a,z+1,0)],'#b9ab97');po([P(a+1,z+1,h),P(a+1,z,h),P(a+1,z,0),P(a+1,z+1,0)],'#8f8574');po([P(a,z,h),P(a+1,z,h),P(a+1,z+1,h),P(a,z+1,h)],h===1&&L.m?'#a9b7ae':['','#dcd1be','#e6dccb','#efe7d8','#f8f2e6','#fffaf0'][h])}
    const d=L.d.find(q=>q[0]===a&&q[1]===z),b=L.b.find(q=>q[0]===a&&q[1]===z);if(d){const C=D.CIRES[d[3]];po([P(a+.15,z+.85,h+1.4),P(a+.85,z+.85,h+1.4),P(a+.85,z+.85,h),P(a+.15,z+.85,h)],'#fff');po([P(a+.85,z+.85,h+1.4),P(a+.85,z+.15,h+1.4),P(a+.85,z+.15,h),P(a+.85,z+.85,h)],'#cfcabd');po([P(a+.05,z+.05,h+1.5),P(a+.95,z+.05,h+1.5),P(a+.95,z+.95,h+1.5),P(a+.05,z+.95,h+1.5)],C)}
    if(b){const[X,Y]=P(a+.5,z+.5,0);x.fillStyle='#fff';x.beginPath();x.ellipse(X,Y,6.5,3.6,0,0,7);x.fill();x.fillStyle=D.CIRES[b[2]];x.beginPath();x.ellipse(X,Y-1,4.6,2.4,0,0,7);x.fill()}
    if(L.p&&L.p[0]===a&&L.p[1]===z){const[X,Y]=P(a+.5,z+.5,h);x.fillStyle='#e0a035';x.beginPath();x.ellipse(X,Y,4.5,2.6,0,0,7);x.fill()}if(L.q?.some(q=>q[0]===a&&q[1]===z)){const[X,Y]=P(a+.5,z+.5,h);x.fillStyle='#e0a035';for(const i of[-3,0,3])x.fillRect(X+i-.7,Y-9,1.4,9)}}
  return c}

/* ---------- éditeur ---------- */
let E=null,outil='h2',hist=[],sel=null,peint=null,dernH=2;
const vierge=()=>{const g=Array(W*H).fill(0);for(let z=1;z<6;z++)g[z*W+2]=g[z*W+3]=2;for(let x=2;x<6;x++)g[5*W+x]=g[6*W+x]=2;return{w:W,h:H,g,a:0,d:[[2,1,2,0,RANGS]],b:[[2,7,0,1,2]],p:null,q:[],m:null,edit:1}};
const I=c=>[c%W,c/W|0],est=(q,c)=>q&&q[0]===c%W&&q[1]===(c/W|0);
const garde=()=>{J.sv.br={g:E.g,a:E.a,d:E.d,b:E.b,p:E.p,q:E.q,m:E.m};J.garde()};
const photo=()=>{hist.push(JSON.stringify([E.g,E.a,E.d,E.b,E.p,E.q,E.m]));if(hist.length>60)hist.shift()};
export const actif=()=>!!E;
const OUT=[['h0','<svg viewBox="0 0 24 24"><path d="M2 9c3.300-3 5 3 8.300 0s5 3 8.300 0 2-1 3-1M2 16c3.300-3 5 3 8.300 0s5 3 8.300 0 2-1 3-1"/></svg>','Mer'],...[1,2,3,4].map(h=>['h'+h,bloc(h),'Hauteur '+h]),
 ['porte','<svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6M5 9v12h14V9M9.500 21v-7h5v7"/></svg>','Maison'],['bateau','<svg viewBox="0 0 24 24"><path d="M3 15h18l-3 5.500H6zM8 15v-5h6v5M11 10V3.500l4 2.300-4 1.700"/></svg>','Bateau'],['dalle','<svg viewBox="0 0 24 24"><ellipse cx="12" cy="17" rx="9" ry="4"/><path d="M12 3v9M8.500 8.500L12 12l3.500-3.500"/></svg>','Dalle'],['grille','<svg viewBox="0 0 24 24"><path d="M5 3v18M12 3v18M19 3v18M5 8h14M5 15.500h14"/></svg>','Grille'],['maree','<svg viewBox="0 0 24 24"><path d="M12 13V3M8 6.500L12 2.500l4 4M2 18c3.300-3 5 3 8.300 0s5 3 8.300 0 2-1 3-1"/></svg>','La mer monte']];
function bloc(h){let s='';for(let i=0;i<4;i++)s+=`<rect x="4" y="${18.4-i*5}" width="16" height="3.600" rx="1" ${i<h?'fill="currentColor"':'opacity=".35"'} stroke-width="1.200"/>`;return`<svg viewBox="0 0 24 24">${s}</svg>`}
export function editeur(neuf){J.montre('edit');const br=J.sv.br;E=!neuf&&br?{...vierge(),...JSON.parse(JSON.stringify(br))}:vierge();hist=[];sel=null;J.pret(E);D.marges(70,222);D.charger(E,E.a,{yaw:.3,pit:1.26});regle({monde:E.a,force:0});maj()}
function maj(){for(const b of E.b)b[4]=sensBat(E,b[0],b[1]);const o=$('#eout');if(!o.children.length)o.replaceChildren(...OUT.map(([k,s,t])=>{const b=document.createElement('button');b.innerHTML=s;b.dataset.k=k;b.setAttribute('aria-label',t);b.onclick=()=>{joue.clic();if(k==='maree'){photo();E.m=E.m?null:[26,1];redes()}else{outil=k;if(k[0]==='h'&&+k[1])dernH=+k[1]}ferme();maj()};return b}));
  for(const b of o.children)b.className=b.dataset.k===outil?'on':b.dataset.k==='maree'&&E.m?'act':'';
  const c=$('#ecol');if(!c.children.length)c.replaceChildren(...D.MONDES.map((m,i)=>{const b=document.createElement('button');b.style.background=`linear-gradient(${m.haut},${m.bas} 48%,${m.clair} 50%,${m.prof})`;b.setAttribute('aria-label',m.nom);b.onclick=()=>{if(E.a===i)return;joue.clic();photo();E.a=i;garde();const v={...D.vueActuelle()};D.charger(E,i,{yaw:.3,pit:1.26});Object.assign(D.vueActuelle(),v);regle({monde:i});ferme();maj()};return b}));[...c.children].forEach((b,i)=>b.className=i===E.a?'on':'');$('#eann').classList.toggle('vide',!hist.length)}
function redes(){for(const b of E.b)b[4]=sensBat(E,b[0],b[1]);D.refais();garde()}
const ote=c=>{E.d=E.d.filter(q=>!est(q,c));E.b=E.b.filter(q=>!est(q,c));E.q=E.q.filter(q=>!est(q,c));if(est(E.p,c))E.p=null},objet=c=>E.d.find(q=>est(q,c))||E.b.find(q=>est(q,c))||E.q.find(q=>est(q,c))||(est(E.p,c)?E.p:null);
function peins(c){const h=+outil[1];if(E.g[c]===h&&!(h&&E.b.some(q=>est(q,c))))return;if(!h&&!E.b.some(q=>est(q,c)))ote(c);if(h&&E.b.some(q=>est(q,c)))ote(c);E.g[c]=h;redes();joue.tourne()}
// un doigt peint, deux doigts tournent et zooment
export function bas(c){if(c==null)return;ferme();if(outil[0]!=='h')return;peint={c,n:0,y:E.g[c]*D.HS,avant:JSON.stringify([E.g,E.a,E.d,E.b,E.p,E.q,E.m])}}
export function glisse(c){if(!peint||c==null)return;if(!peint.n){if(c===peint.c)return;hist.push(peint.avant);peint.n=1;peins(peint.c)}peins(c)}
export const plan=()=>peint?.y;
export function annuleTrait(){if(peint?.n){remet(hist.pop())}peint=null}
export function leve(c,tap){const p=peint;peint=null;if(!tap||c==null){maj();return}
  const o=objet(c);if(o&&(outil[0]==='h'||est(sel&&sel.q,c)||!['dalle','grille'].includes(outil)||o===E.p||E.q.includes(o))){choisit(c,o);return}
  photo();if(outil[0]==='h')peins(c);else pose(c);maj()}
function pose(c){const[x,z]=I(c),non=()=>{hist.pop();J.dire('Pas plus');};
  if(outil==='porte'){if(E.d.length>=3)return non();ote(c);if(!E.g[c])E.g[c]=dernH;let d=2,s=-1;for(const k of[2,1,3,0]){const a=x+DX[k],b=z+DZ[k],h=a<0||b<0||a>=W||b>=H?0:E.g[b*W+a],t=h&&h<=E.g[c]?2:h?0:1;if(t>s){s=t;d=k}}E.d.push([x,z,d,0,RANGS])}
  else if(outil==='bateau'){if(E.b.length>=4)return non();ote(c);E.g[c]=0;E.b.push([x,z,0,1,2])}
  else{if(!E.g[c])E.g[c]=dernH;if(outil==='dalle'){ote(c);E.p=[x,z,8]}else{if(E.q.length>=4)return non();ote(c);E.q.push([x,z])}}
  redes();joue.pose();choisit(c,objet(c),1)}
function choisit(c,q,muet){sel={c,q};const b=$('#bulle');b.hidden=false;$('#btour').hidden=!E.d.includes(q);$('#bcoul').hidden=!(E.d.includes(q)||E.b.includes(q));const k=E.d.includes(q)?3:2;$('#bcoul').style.color=D.CIRES[1-(q[k]||0)];if(!muet)joue.clic()}
export function ferme(){sel=null;$('#bulle').hidden=true}
export function place(){if(!sel)return;const[x,z]=I(sel.c),[a,b]=D.ecran(x,E.g[sel.c]*D.HS+(E.d.includes(sel.q)||E.b.includes(sel.q)?1.5:.9),z);$('#bulle').style.transform=`translate(${Math.max(85,Math.min(innerWidth-85,a))}px,${Math.max(100,b-20)}px) translate(-50%,-50%)`}
function remet(s){if(!s)return;const a=E.a;[E.g,E.a,E.d,E.b,E.p,E.q,E.m]=JSON.parse(s);if(a!==E.a){D.charger(E,E.a,{yaw:.3,pit:1.26});regle({monde:E.a})}redes();ferme();maj()}
$('#btour').onclick=()=>{photo();sel.q[2]=(sel.q[2]+1)&3;redes();joue.tourne();maj()};$('#bcoul').onclick=()=>{photo();const k=E.d.includes(sel.q)?3:2;sel.q[k]=1-sel.q[k];redes();choisit(sel.c,sel.q);maj()};$('#bsup').onclick=()=>{photo();ote(sel.c);redes();ferme();joue.ote();maj()};
$('#eann').onclick=()=>{joue.clic();if(hist.length)remet(hist.pop())};
let sur=0;$('#evid').onclick=()=>{joue.clic();if(Date.now()-sur>2500){sur=Date.now();$('#evid').classList.add('sur');J.dire('Tout effacer ?');setTimeout(()=>$('#evid').classList.remove('sur'),2500);return}sur=0;$('#evid').classList.remove('sur');photo();Object.assign(E,{g:Array(W*H).fill(0),d:[],b:[],p:null,q:[],m:null});redes();ferme();maj()};
$('#red').onclick=()=>{joue.clic();garde();E=null;ferme();J.fondu(()=>liste())};
// niveau recadré, prêt à jouer
function rogne(){let a=W,b=0,c=H,d=0;const v=(x,z)=>{a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,z);d=Math.max(d,z)};E.g.forEach((h,i)=>h&&v(i%W,i/W|0));E.b.forEach(q=>v(q[0],q[1]));const w=b-a+1,h=d-c+1,g=[];for(let z=c;z<=d;z++)for(let x=a;x<=b;x++)g.push(E.g[z*W+x]);const L={w,h,g,a:E.a,d:E.d.map(q=>[q[0]-a,q[1]-c,q[2],q[3],RANGS]),b:E.b.map(q=>[q[0]-a,q[1]-c,q[2],1,q[4]]),t:{f:9,e:9,s:9,p:9,u:9},s:[],par:99};if(E.p&&E.q.length){L.p=[E.p[0]-a,E.p[1]-c,8];L.q=E.q.map(q=>[q[0]-a,q[1]-c])}if(E.m)L.m=[...E.m];return L}
$('#ego').onclick=()=>{demarre();const m=!E.d.length?'Il manque une maison':!E.b.length?'Il manque un bateau':E.d.some(q=>!E.b.some(b=>b[2]===q[3]))?'Il manque un bateau de la même couleur':E.p&&!E.q.length?'Il manque une grille':E.q.length&&!E.p?'Il manque une dalle':'';if(m){joue.rate();J.dire(m);return}
  joue.clic();garde();const L=rogne();E=null;ferme();J.fondu(()=>J.ouvre(L,L.a,{essai:1}))};
// après un essai réussi : ne garde que les panneaux qui servent
export function recette(L,signes){const s={};for(const c in signes)s[c]={k:signes[c].k,d:'fp'.includes(signes[c].k)?signes[c].d:0};const vu=new Set(),S=new Sim(L,s),de=S.decide.bind(S);S.decide=r=>{vu.add(r.z*L.w+r.x);de(r)};while(!S.fini)S.tic();if(!S.gagne||S.perdus||S.sauves.reduce((a,b)=>a+b,0)!==S.total)return null;
  const n={w:L.w,h:L.h,g:L.g,a:L.a,d:L.d.map(q=>q.slice(0,4)),b:L.b.map(q=>q.slice(0,3)),s:[...vu].filter(c=>s[c]).map(c=>[c,s[c].k,s[c].d])};if(L.p){n.p=L.p.slice(0,2);n.q=L.q}if(L.m)n.m=1;return lire(n)?n:null}

/* ---------- publier ---------- */
let pub=null;const des=()=>{pub.a=Math.random()*NA.length|0;pub.b=Math.random()*NB.length|0;$('#pnom').textContent=nom(pub)};
export function publie(n){pub={n,a:0,b:0};des();mini(lire(n),$('#pmini'));$('#ppse').hidden=!!J.sv.code;$('#ppse').value='';$('#perr').textContent='';$('#publier').hidden=false}
$('#pde').onclick=()=>{joue.tourne();des()};$('#rpub').onclick=()=>{joue.clic();$('#publier').hidden=true};
$('#pform').addEventListener('submit',async e=>{e.preventDefault();const er=t=>$('#perr').textContent=t,b=$('#pok');if(b.disabled)return;b.disabled=true;er('');try{if(!J.sv.code){const v=$('#ppse').value.trim();if(v.length<2){er('Choisis un pseudo');return}const m=await J.inscrit(v);if(m){er(m);return}$('#ppse').hidden=true}
    const r=await J.rpc('publier',{p_code:J.sv.code,p_a:pub.a,p_b:pub.b,p_niveau:pub.n});if(r.erreur){er({double:'Ce niveau existe déjà',trop:'Reviens demain pour en publier d’autres'}[r.erreur]||'Ce niveau ne peut pas être publié');return}
    joue.corne();document.activeElement?.blur();$('#publier').hidden=true;delete J.sv.br;J.garde();J.fondu(()=>liste('moi'))}catch(x){er('Pas de connexion')}finally{b.disabled=false}});
export async function partage(f){const url='https://mrtataf.github.io/grande-maree/?n='+f.id,t=`Grande Marée : ${nom(f)}`;try{if(navigator.share)await navigator.share({title:t,text:t,url});else{await navigator.clipboard.writeText(url);J.dire('Lien copié')}}catch(e){}}

/* ---------- niveaux des joueurs ---------- */
let tri='nouveau',cours=[],tour=0;
export async function liste(t){J.montre('joueurs');if(t)tri=t;for(const b of $('#jtri').children)b.classList.toggle('on',b.dataset.t===tri);$('#jcree').textContent=J.sv.br?'Continuer mon niveau':'Créer un niveau';const o=$('#jliste'),n=++tour;o.replaceChildren();const mot=t=>{const p=document.createElement('p');p.textContent=t;o.replaceChildren(p)};
  try{const r=await J.rpc('niveaux',{p_tri:tri,p_code:J.sv.code||''});if(n!==tour)return;cours=[];for(const f of r){f.L=lire(f.niveau);if(f.L)cours.push(f)}if(!cours.length){mot(tri==='moi'?'Tes niveaux publiés seront ici':'Sois le premier à en publier un');return}
    o.replaceChildren(...cours.map(f=>{const d=document.createElement('div'),b=document.createElement('button');b.className='jn';const c=mini(f.L,document.createElement('canvas')),v=document.createElement('span'),h=document.createElement('b'),i=document.createElement('i');h.textContent=nom(f);i.textContent=f.auteur;const p=document.createElement('em');p.textContent=`♥ ${f.coeurs}`;v.append(h,i,p);b.append(c,v);const e=(J.sv.c||{})[f.id];if(e){const k=document.createElement('u');k.innerHTML=J.bouees(e);b.append(k)}b.onclick=()=>{joue.clic();J.fondu(()=>joueN(f))};d.append(b);
      if(tri==='moi'){const s=(t,g,l)=>{const q=document.createElement('button');q.className='rd';q.innerHTML=t;q.setAttribute('aria-label',l);q.onclick=g;d.append(q);return q};s(PART,()=>partage(f),'Partager');let su=0;const x=s('<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',async()=>{if(Date.now()-su>2500){su=Date.now();x.classList.add('sur');J.dire('Retirer ce niveau ?');setTimeout(()=>x.classList.remove('sur'),2500);return}try{await J.rpc('retirer',{p_code:J.sv.code,p_id:f.id});liste()}catch(e){J.dire('Pas de connexion')}},'Retirer')}
      return d}))}catch(e){if(n===tour)mot('Pas de connexion')}}
export const PART='<svg viewBox="0 0 24 24"><path d="M12 15V3M7.500 7L12 2.500 16.500 7M5 12v8.500h14V12"/></svg>';
export function joueN(f){J.ouvre(f.L,f.L.a,{f})}
export const suivant=f=>{const i=cours.findIndex(q=>q.id===f.id);return i>=0?cours[i+1]:null};
export async function parLien(id){try{const f=await J.rpc('niveau',{p_id:id,p_code:J.sv.code||''});if(!f)return J.dire('Ce niveau n’existe plus');f.L=lire(f.niveau);if(f.L)J.fondu(()=>joueN(f))}catch(e){J.dire('Pas de connexion')}}
$('#jtri').onclick=e=>{const b=e.target.closest('button');if(b){joue.clic();liste(b.dataset.t)}};$('#jcree').onclick=()=>{demarre();joue.clic();J.fondu(()=>editeur())};
