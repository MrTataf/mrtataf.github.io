// Grande Marée : écrans, commandes et déroulé des niveaux.
import * as D from './scene.js';
import {demarre,regle,joue} from './son.js';
import * as ED from './editeur.js';
const VERSION='1.8';
const EN_LIGNE={url:'https://wnslwzysltikdmxxqmop.supabase.co/rest/v1/rpc/maree_',cle:'sb_publishable_b_wloQIHDCDBTA2A9OcyAQ_OUZ92kP6'};
const {Sim,DX,DZ}=self.G,NIV=self.NIVEAUX,TIC=.36,$=s=>document.querySelector(s),PAR=D.PAR;
let sv={e:{},son:true,mus:true,nom:'',code:'',vit:1};try{Object.assign(sv,JSON.parse(localStorage.getItem('grande-maree')||'{}'))}catch(e){}
const garde=()=>{try{localStorage.setItem('grande-maree',JSON.stringify(sv))}catch(e){}};
const bits=m=>(m&1)+(m>>1&1)+(m>>2&1),vib=n=>{try{navigator.vibrate?.(n)}catch(e){}};
const nb=n=>n.toLocaleString('fr-FR');
let neuve=false,ecran='accueil',no=0,L=null,S=null,tt=0,signes={},outil=null,dern=null,vit=1,fant=null,figer=0,mo=0,com=null,titre=null,attente=0,dernEvt=0,nbBord=0,eclT=4,mouT=6,plf=0;
try{D.init($('#toile'))}catch(e){const n=$('#noir');n.textContent='La 3D est désactivée sur ce navigateur';n.style.cssText='display:grid;place-items:center;padding:24px;text-align:center;font-size:22px';throw e}

/* ---------- écrans ---------- */
const IC={go:'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',stop:'<svg viewBox="0 0 24 24" style="fill:none;stroke-width:3"><path d="M4 5v5h5M4.600 10A8 8 0 1 1 4 14"/></svg>',s1:'<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',s0:'<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>'};
const BOUEE='<svg class="b" viewBox="0 0 40 40" style="stroke:none"><circle cx="20" cy="20" r="13" fill="none" stroke="#fff" stroke-width="10"/><g fill="none" stroke="#e5402f" stroke-width="10"><path d="M10.800 10.800A13 13 0 0 1 16 7.600M29.200 10.800A13 13 0 0 1 32.400 16M29.200 29.200A13 13 0 0 1 24 32.400M10.800 29.200A13 13 0 0 1 7.600 24" stroke-linecap="butt"/></g></svg>';
function montre(e){ecran=e;for(const q of['accueil','niveaux','jeu','joueurs','edit'])$('#'+q).hidden=q!==e;$('#top').hidden=true;$('#fin').classList.add('off');$('#corb').hidden=true;$('#etiq').replaceChildren();$('#voile').hidden=e==='niveaux'||e==='joueurs';$('#publier').hidden=true;$('#ftop').hidden=true}
function fondu(f){$('#noir').classList.remove('ok');setTimeout(()=>{f();requestAnimationFrame(()=>requestAnimationFrame(()=>$('#noir').classList.add('ok')))},380)}
const sauvesTotal=()=>Object.values(sv.e).reduce((a,q)=>a+q[1],0);
const premier=()=>{for(let i=0;i<NIV.length;i++)if(!sv.e[i])return i;return 0};
const ouvert=i=>{let r=0;for(let k=0;k<i;k++)if(!sv.e[k])r++;return r<=2};
const DEMO={w:9,h:10,g:[0,3,0,0,3,0,0,4,0, 0,3,0,0,2,0,0,4,4, 0,3,2,0,2,2,0,4,0, 0,3,2,0,0,0,0,4,0, 3,3,0,0,2,0,0,0,0, 0,3,0,1,2,0,0,0,0, 0,3,0,0,0,0,0,2,2, 0,3,2,2,2,2,2,2,0, 0,0,0,0,1,1,0,2,0, 0,0,0,0,0,0,0,0,0],d:[[1,0,2,0,1e6],[4,0,2,0,1e6],[7,0,2,1,1e6]],b:[[8,7,0,1,1],[4,9,0,1,2],[7,9,1,1,2]],t:{},graine:4242};
const DEMOS={64:{k:'f',d:1},22:{k:'s'},49:{k:'s'},34:{k:'u'}};
const bas=()=>innerHeight<560,margesA=()=>bas()?D.marges(10,14):D.marges(innerHeight*.24,292),margesJ=()=>bas()?D.marges(66,14):D.marges(118,206);
function accueil(){if(neuve){location.reload();return}montre('accueil');S=null;L=DEMO;const m=Math.min(5,Math.floor(premier()/10));margesA();D.charger(L,m,{yaw:.62,pit:.6});for(const c in DEMOS)D.poser(+c,DEMOS[c]);titre=new Sim(L,DEMOS);for(let i=0;i<46;i++)titre.tic();tt=titre.t;const n=sauvesTotal();$('#cpt').innerHTML=n?`<b>${nb(n)}</b> sauvés`:'';$('#jouer').textContent=n?`Niveau ${premier()+1}`:'Jouer';regle({monde:m,force:0});D.videGerbes()}
function niveaux(m){montre('niveaux');titre=S=null;const r=$('#rail');r.replaceChildren();$('#pts').innerHTML=D.MONDES.map(()=>'<u></u>').join('');const P=[[20,6],[54,11],[84,20],[60,33],[24,38],[16,54],[46,60],[80,66],[66,83],[28,88]],po=premier();
  D.MONDES.forEach((w,k)=>{const d=document.createElement('div');d.className='md';d.style.background=`linear-gradient(${w.haut},${w.bas} 46%,${w.clair} 47%,${w.prof})`;d.innerHTML=`<h2>${w.nom}</h2><div class="ch"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M${P.map((p,i)=>i?`S${(P[i-1][0]+p[0])/2+(p[1]-P[i-1][1])*.4} ${p[1]} ${p[0]} ${p[1]}`:p.join(' ')).join('')}"/></svg></div>`;const c=d.lastChild;
    P.forEach((p,i)=>{const q=k*10+i,b=document.createElement('button'),e=sv.e[q],o=ouvert(q);b.className='nv'+(e?' fait':'')+(o?' ouv':'')+(q===po?' ici':'');b.style.left=p[0]+'%';b.style.top=p[1]+'%';b.innerHTML=q+1+(e?`<i>${BOUEE.repeat(bits(e[0]))}</i>`:'');b.disabled=!o;b.onclick=()=>{joue.clic();fondu(()=>lance(q))};c.append(b)});r.append(d)});
  const aj=()=>{const k=Math.round(r.scrollLeft/r.clientWidth);[...$('#pts').children].forEach((u,i)=>u.classList.toggle('on',i===k))};r.onscroll=aj;r.scrollLeft=(m??Math.floor(po/10))*r.clientWidth;aj()}

/* ---------- un niveau ---------- */
const besoin=()=>com?.essai?total():L.b.reduce((a,b)=>a+b[3],0),total=()=>L.d.reduce((a,q)=>a+q[4],0);
const reste=k=>(L.t[k]||0)-Object.values(signes).filter(s=>s.k===k).length;
function lance(n){no=n;ouvre(NIV[n],Math.floor(n/10),null);
  const vus=new Set();for(let i=0;i<n;i++)for(const k in NIV[i].t)vus.add(k);const neuf=Object.keys(L.t).find(k=>!vus.has(k));if(neuf)montreIndice(L.s.find(q=>q[1]===neuf))}
// com : null pour l'aventure, {f} pour un niveau de joueur, {essai} depuis l'éditeur
function ouvre(niv,m,c){com=c;mo=m;L=niv;montre('jeu');$('#aide').style.visibility=c?.essai?'hidden':'';titre=null;S=null;signes=c?.essai&&c.signes||{};dern=null;fant=null;figer=0;vit=sv.vit||1;margesJ();D.charger(L,m);for(const c in signes)D.poser(+c,signes[c]);$('#flot').hidden=!L.m;outil=Object.keys(L.t)[0]||null;repos();
  const et=$('#etiq');L.b.forEach((b,i)=>{const e=document.createElement('div');e.className='et'+(b[2]?' r':'');et.append(e)});if(L.p){const e=document.createElement('div');e.className='et';et.append(e)}
  regle({monde:m,force:0});maj()}
function repos(){S=null;tt=0;D.ouvrir(0);D.reculeMer();D.revient();D.videGerbes();D.cinema(null);figer=0;nbBord=0;$('#fin').classList.add('off');$('#jeu').hidden=false;$('#etiq').hidden=false;regle({force:0})}
function maj(){$('#go').innerHTML=S?IC.stop:IC.go;$('#go').style.background=S?'var(--ecume)':'';$('#vit').textContent='×'+vit;
  const o=$('#outils'),K=Object.keys(L.t);if(o.children.length!==K.length||o.dataset.k!==K.join('')){o.dataset.k=K.join('');o.replaceChildren(...K.map(k=>{const b=document.createElement('button'),c=document.createElement('canvas');b.className='ou';b.dataset.k=k;b.setAttribute('aria-label',{f:'Flèche',e:'Échelle',s:'Saut',p:'Partage',u:'Parapluie'}[k]);D.dessine(k,c);b.append(c,document.createElement('b'));b.onclick=()=>{outil=k;joue.clic();fermeC();maj()};return b}))}
  for(const b of o.children){const r=reste(b.dataset.k);b.lastChild.textContent=r;b.classList.toggle('sel',b.dataset.k===outil&&K.length>1);b.classList.toggle('vide',!r)}jauge()}
function jauge(){const s=S?S.sauves.reduce((a,b)=>a+b,0):0,b=besoin(),t=total(),j=$('#jauge'),g=S?S.gagne:false;j.querySelector('.r').style.transform=`scaleX(${s/t})`;j.querySelector('.c').style.left=b/t*100+'%';j.querySelector('span').textContent=`${s*PAR} / ${(g?t:b)*PAR}`;j.classList.toggle('ok',g)}
const fermeC=()=>{dern=null;$('#corb').hidden=true};
// sens d'arrivée de la foule sur une case, pour orienter la flèche du bon côté
function sonde(c){const vu=new Uint8Array(L.w*L.h).fill(1);vu[c]=0;const q={...signes};delete q[c];const X=new Sim(L,q,{sonde:1,vu,rangs:2});while(!X.stop&&X.t<130)X.tic();return X}
const arrivee=c=>{const X=sonde(c);return X.stop?X.stop[1]:null};
function devine(c){const X=sonde(c);const x=c%L.w,z=c/L.w|0,bon=d=>{const a=x+DX[d],b=z+DZ[d];if(X.bat(a,b)>=0)return 2;const h=X.H(a,b);return h>0&&h<=L.g[c]?1:0};const d=X.stop?X.stop[1]:null;const l=d==null?[2,1,3,0]:[(d+1)&3,(d+3)&3,(d+2)&3];return d==null?l.sort((a,b)=>bon(b)-bon(a))[0]:l[0]}
// sens de départ d'un panneau : le partage se met en travers de la foule
function oriente(k,c){if(k==='f')return devine(c);if(k!=='p')return 0;const s=arrivee(c);return s==null?1:1-(s&1)}
function touche(c){if(c==null){fermeC();return}
  // une fois la foule partie, les panneaux ne bougent plus : le bouton retour se signale
  if(S){$('#go').animate([{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(1)'}],{duration:320,easing:'ease-out'});vib(10);return}
  const b=L.sp||(L.sp=new Sim(L).sp);if(fant&&fant[0]===c){const[,k,d]=fant;if(reste(k)<=0){const mal=Object.keys(signes).find(q=>signes[q].k===k&&!bonne(+q));if(mal)ote(+mal)}if(signes[c])ote(c);met(c,{k,d});montreIndice(null);fermeC();return}
  if(b[c]){fermeC();return}const s=signes[c];
  if(s){if(outil&&outil!==s.k&&reste(outil)>0&&dern!==c){dern=c;corb(c);return}if(outil&&outil!==s.k&&reste(outil)>0){ote(c);met(c,{k:outil,d:oriente(outil,c)});return}
    if(s.k==='f'||s.k==='p'){s.d=s.k==='f'?(s.d+1)&3:1-(s.d&1);D.tourner(c,s);joue.tourne();vib(8)}corb(c);return}
  if(!outil||reste(outil)<=0){const k=Object.keys(L.t).find(k=>reste(k)>0);if(!k){fermeC();[...$('#outils').children].forEach(b=>b.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:160}));return}outil=k}
  met(c,{k:outil,d:oriente(outil,c)})}
function met(c,s){signes[c]=s;D.poser(c,s);joue.pose();vib(14);corb(c);maj()}
function ote(c){delete signes[c];D.enlever(c);joue.ote();fermeC();maj()}
function corb(c){dern=c;$('#corb').hidden=false}
$('#corb').onclick=()=>{if(dern!=null)ote(dern)};
const bonne=c=>L.s.some(q=>q[0]===c&&signes[c]&&q[1]===signes[c].k&&(!'fp'.includes(q[1])||q[2]===signes[c].d));
function montreIndice(q){fant=q||null;D.indice(q?q[0]:null,q?.[1],q?.[2])}
$('#aide').onclick=()=>{joue.clic();if(S){repos();maj()}const q=L.s.find(q=>!bonne(q[0]));if(q){montreIndice(q);return}for(const c of Object.keys(signes))if(!bonne(+c))ote(+c)};
function go(){demarre();if(S){repos();maj();joue.clic();return}fermeC();if(fant&&(com||no>1))montreIndice(null);S=new Sim(L,signes);tt=0;dernEvt=0;nbBord=0;D.videGerbes();regle({force:1});joue.corne();vib(20);maj()}
$('#go').onclick=go;$('#vit').onclick=()=>{vit=vit===1?2:vit===2?4:1;sv.vit=vit;garde();joue.clic();maj()};
function evenements(){for(const e of S.evt){dernEvt=S.t;if(e[0]==='b'){D.saute(e[1].b);joue.bord(nbBord++);if(S.gagne&&!S.fete){S.fete=1;joue.corne();vib([20,40,20])}}
    else if(e[0]==='p'){if(performance.now()-plf>90){plf=performance.now();joue.plouf()}vib(12)}
    else if(e[0]==='o'){D.ouvrir(1);joue.grille();vib(40)}else if(e[0]==='m'){D.maree(S.mer);joue.vague();vib(60)}}
  if(S.evt.length){S.evt.length=0;jauge()}}
function termine(){figer=1;const s=S.sauves.reduce((a,b)=>a+b,0),g=S.gagne,m=g?1|(s===S.total?2:0)|(Object.keys(signes).length<=L.par?4:0):0;fermeC();regle({force:0});
  setTimeout(()=>{if(!S||!figer)return;$('#jeu').hidden=true;$('#etiq').hidden=true;const f=$('#fin');
    const es=com?.essai,cf=com?.f;if(g&&!es){if(cf){sv.c=sv.c||{};sv.c[cf.id]=(sv.c[cf.id]||0)|m;garde();if(sv.code&&!cf.moi)rpc('avis',{p_code:sv.code,p_id:cf.id,p_quoi:'reussi'}).catch(()=>{})}else{const a=sv.e[no]||[0,0];sv.e[no]=[a[0]|m,Math.max(a[1],s*PAR)];garde();synchro()}}
    let rc=null;if(es&&g&&s===S.total){rc=ED.recette(L,signes);com.signes={...signes}}com&&(com.rc=rc);if(cf){$('#ftop').hidden=false;$('#ftop b').textContent=ED.nom(cf);$('#ftop i').textContent=cf.auteur;$('#fcoeur').classList.toggle('on',!!cf.aime);$('#fsig').hidden=$('#fcoeur').hidden=!!cf.moi}else $('#ftop').hidden=true;
    if(g){D.appareille();joue.corne();D.cinema({pit:.36,tour:.09,v:.7,dist:D.vueActuelle().dist*.86})}else joue.rate();
    f.querySelector('.bs').innerHTML=g&&!es?[['Arrivés',1],['Tous sauvés',2],[`${L.par} panneau${L.par>1?'x':''}`,4]].map(([t,b],i)=>`<div class="${m&b?'on':''}">${BOUEE.replace('style="',`style="animation-delay:${.35+i*.22}s;`)}${t}</div>`).join(''):'';
    if(g&&!es)[1,2,4].forEach((b,i)=>m&b&&setTimeout(()=>{joue.bouee(i);vib(15)},450+i*220));
    f.querySelector('h3').textContent=g?`${s*PAR} sauvés`:`${s*PAR} sauvés`;const mq=L.b.reduce((a,b,i)=>a+Math.max(0,b[3]-S.sauves[i]),0)*PAR;f.querySelector('p').textContent=g?(es?(rc?'':s<S.total?'Sauve tout le monde pour publier':'Relance sans toucher aux panneaux'):!com&&no===NIV.length-1?`${nb(sauvesTotal())} personnes te disent merci`:''):es?'Sauve tout le monde pour publier':`Il en manque ${mq}`;$('#fsui').textContent=!g||(es&&!rc)?'Réessayer':es?'Publier':cf?(ED.suivant(cf)?'Suivant':'Retour'):no===NIV.length-1?'Fin':'Suivant';$('#frej').hidden=!g||(es&&!rc);f.dataset.g=g?1:'';f.classList.remove('off')},g?500:300)}
$('#fsui').onclick=()=>{joue.clic();if(com?.essai&&com.rc){ED.publie(com.rc);return}if(com?.f&&$('#fin').dataset.g){const q=ED.suivant(com.f);fondu(()=>q?ED.joueN(q):ED.liste());return}if($('#fin').dataset.g&&!com){if(no===NIV.length-1)fondu(accueil);else fondu(()=>lance(no+1))}else{repos();maj()}};
$('#frej').onclick=()=>{joue.clic();repos();maj()};const retour=()=>{joue.clic();const c=com;fondu(()=>c?.essai?ED.editeur():c?ED.liste():niveaux(Math.floor(no/10)))};$('#fmen').onclick=$('#rjeu').onclick=retour;
$('#bjou').onclick=()=>{demarre();joue.clic();fondu(()=>ED.liste())};$('#rjou').onclick=()=>{joue.clic();fondu(accueil)};
async function avis(quoi,oui=true){if(!sv.code){classement();note('Choisis d’abord un pseudo');return false}try{await rpc('avis',{p_code:sv.code,p_id:com.f.id,p_quoi:quoi,p_oui:oui});return true}catch(e){note('Pas de connexion')}}
$('#fcoeur').onclick=async()=>{const f=com.f;if(await avis('coeur',!f.aime)){f.aime=!f.aime;f.coeurs+=f.aime?1:-1;$('#fcoeur').classList.toggle('on',f.aime);if(f.aime)joue.bouee(1)}};$('#fpar').onclick=()=>ED.partage(com.f);
let sg=0;$('#fsig').onclick=async()=>{if(Date.now()-sg>2500){sg=Date.now();note('Signaler ce niveau ?');return}sg=0;if(await avis('signale'))note('Merci')};
let nt;function note(t){const n=$('#note');n.textContent=t;n.classList.add('on');clearTimeout(nt);nt=setTimeout(()=>n.classList.remove('on'),2400)}$('#rniv').onclick=()=>{joue.clic();fondu(accueil)};
$('#jouer').onclick=()=>{demarre();joue.clic();fondu(()=>lance(premier()))};$('#bniv').onclick=()=>{demarre();joue.clic();fondu(()=>niveaux())};
const majSon=()=>document.querySelectorAll('.bson').forEach(b=>b.innerHTML=sv.son?IC.s1:IC.s0);document.querySelectorAll('.bson').forEach(b=>b.onclick=()=>{sv.son=!sv.son;sv.mus=sv.son;garde();demarre();regle({son:sv.son,mus:sv.mus});majSon()});majSon();regle({son:sv.son,mus:sv.mus});

/* ---------- doigts ---------- */
const T=$('#toile'),dg=new Map();let bouge=0,ec=0;
T.addEventListener('pointerdown',e=>{demarre();dg.set(e.pointerId,[e.clientX,e.clientY]);if(dg.size===1){bouge=0;if(ecran==='edit')ED.bas(D.viseCase(e.clientX,e.clientY))}else{if(ecran==='edit')ED.annuleTrait();const[a,b]=[...dg.values()];ec=Math.hypot(a[0]-b[0],a[1]-b[1]);bouge=99}if(ecran==='jeu'&&dg.size===1&&!figer)D.viser(D.vise(e.clientX,e.clientY))});
addEventListener('pointermove',e=>{const p=dg.get(e.pointerId);if(!p||(ecran!=='jeu'&&ecran!=='edit'))return;const dx=e.clientX-p[0],dy=e.clientY-p[1];if(dg.size===2){p[0]=e.clientX;p[1]=e.clientY;const[a,b]=[...dg.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(ec)D.zoome(ec/n);ec=n;if(ecran==='edit')D.pivote(dx/2,dy/2);return}if(bouge<10){bouge=Math.hypot(dx,dy);if(bouge<10)return;D.viser(null)}p[0]=e.clientX;p[1]=e.clientY;if(ecran==='edit'){if(bouge<90)ED.glisse(D.viseCase(e.clientX,e.clientY,ED.plan()))}else D.pivote(dx,dy)});
const leve=e=>{if(!dg.delete(e.pointerId))return;D.viser(null);if(ecran==='edit'){if(!dg.size)ED.leve(D.viseCase(e.clientX,e.clientY),e.type==='pointerup'&&bouge<10);return}if(e.type==='pointerup'&&bouge<10&&dg.size===0&&ecran==='jeu'&&!figer)touche(D.vise(e.clientX,e.clientY))};addEventListener('pointerup',leve);addEventListener('pointercancel',leve);
T.addEventListener('wheel',e=>D.zoome(e.deltaY>0?1.08:.93),{passive:true});
addEventListener('keydown',e=>{if(ecran!=='jeu'||figer)return;if(e.key===' '){e.preventDefault();go()}else if(e.key==='Backspace'&&dern!=null)ote(dern);else{const k=Object.keys(L.t)[+e.key-1];if(k){outil=k;maj()}}});
addEventListener('resize',()=>{ecran==='accueil'?margesA():ecran==='edit'?D.marges(70,222):margesJ();D.taille()});

/* ---------- boucle ---------- */
let av=0,ms=16,nq=0,q=1;
function image(t){requestAnimationFrame(image);if(self.FIGE)return;pas(Math.min(.05,(t-av)/1000));const d=t-av;av=t;if(d<200&&!document.hidden){ms+=(d-ms)*.03;if(++nq>90&&ms>27&&q>.5){q*=.82;nq=0;ms=18;D.qualite(q)}}}
function pas(dt){if(ecran==='niveaux'||ecran==='joueurs')return;
  if(titre){tt+=dt/TIC;while(tt>=titre.t+1){titre.tic();for(const e of titre.evt)if(e[0]==='b')D.saute(e[1].b);titre.evt.length=0;if(titre.t%20===0){titre.rangs=titre.rangs.filter(r=>!r.mort||r.t0+r.dur>titre.t-4);titre.sauves=titre.sauves.map(()=>900)}}D.dessineFoule(titre,tt)}
  else if(S){tt+=dt*(figer?1:vit)/TIC;while(tt>=S.t+1){S.tic();evenements();if(!figer&&(S.fini||(S.t>S.dernier+24&&S.t-dernEvt>42&&!(L.m&&S.t<L.m[0])))){termine()}}D.dessineFoule(S,tt)}
  else D.dessineFoule(null,0);
  if(ecran==='jeu'){if(L.m){const v=S?Math.max(0,1-Math.max(0,tt)/L.m[0]):1;$('#flot i').style.transform=`scaleX(${1-v})`;$('#flot').classList.toggle('fin',v===0)}
    if(mo===4&&(eclT-=dt)<0){eclT=6+Math.random()*9;D.eclair();joue.tonnerre()}}
  if((mouT-=dt)<0){mouT=11+Math.random()*16;joue.mouette()}
  D.rendre(dt);if(ecran==='edit')ED.place();
  if(ecran==='jeu'&&!$('#jeu').hidden){const et=$('#etiq').children;L.b.forEach((b,i)=>{const e=et[i],p=D.bateauPos(i),[x,y]=D.ecran(p.x,p.y+1.55,p.z),s=S?S.sauves[i]:0,f=s>=b[3];const tx=com?.essai?`${s*PAR}`:f?`${s*PAR} ✓`:S?`${s*PAR} / ${b[3]*PAR}`:`${b[3]*PAR}`;if(e.textContent!==tx)e.textContent=tx;e.classList.toggle('ok',f);e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`});
    if(L.p){const e=et[L.b.length],n=Math.max(0,L.p[2]-(S?S.presse:0))*PAR,[x,y]=D.ecran(L.p[0],L.g[L.p[1]*L.w+L.p[0]]*D.HS+.75,L.p[1]);if(e.textContent!=n)e.textContent=n;e.hidden=!n;e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}
    if(dern!=null){const[x,y]=D.ecran(dern%L.w,L.g[dern]*D.HS+.1,dern/L.w|0);$('#corb').style.transform=`translate(${Math.min(innerWidth-30,x+46)}px,${y-40}px)`}}}
self.JEU={ED,ouvre,lance,go,pas,niveaux,accueil,met,etat:()=>({S,tt,L,signes,sv}),D,vitesse:v=>vit=v,touche};

/* ---------- en ligne ---------- */
async function rpc(f,o={}){const r=await fetch(EN_LIGNE.url+f,{method:'POST',headers:{apikey:EN_LIGNE.cle,'Content-Type':'application/json'},body:JSON.stringify(o)});if(!r.ok)throw 0;return r.json()}
function recevoir(d){sv.nom=d.nom;for(const k in d.faits||{}){const a=sv.e[k]||[0,0],b=d.faits[k];sv.e[k]=[a[0]|b[0],Math.max(a[1],b[1])]}garde()}
async function synchro(){if(!sv.code)return;try{const d=await rpc('sync',{p_code:sv.code,p_faits:sv.e});if(!d.erreur)recevoir(d)}catch(e){}}
let modeCode=false;const dire=t=>$('#pied').textContent=t;
async function inscrit(v){const d=await rpc('creer',{p_nom:v});if(d.erreur)return{pris:'Ce pseudo est déjà pris',nom:'De 2 à 14 lettres'}[d.erreur]||'Réessaie plus tard';sv.code=d.code;sv.nom=d.nom;garde();synchro();return ''}
async function classement(){$('#top').hidden=false;$('#ins').hidden=!!sv.code;const p=$('#pied');p.replaceChildren();const bt=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;p.append(b);return b};
  if(sv.code){const s=document.createElement('div');s.textContent=`Ton code pour jouer sur un autre téléphone : ${sv.code}`;s.style.userSelect='text';p.append(s);let sur=0;const b=bt('Me retirer du classement',async()=>{if(Date.now()-sur>3000){sur=Date.now();b.textContent='Vraiment ?';return}try{await rpc('supprimer',{p_code:sv.code});sv.code=sv.nom='';garde();classement()}catch(e){dire('Pas de connexion')}})}
  else bt(modeCode?'Choisir un pseudo':'J’ai déjà un code',()=>{modeCode=!modeCode;$('#nom').placeholder=modeCode?'Ton code':'Ton pseudo';$('#nom').value='';classement()});
  try{await synchro();const d=await rpc('classement');$('#tous').textContent=d.total?`${nb(d.total)} personnes sauvées par tous les joueurs`:'';$('#liste').replaceChildren(...d.liste.map((j,i)=>{const li=document.createElement('li');if(j.nom===sv.nom)li.className='moi';for(const[t,x]of[['b',i+1],['span',j.nom],['em',nb(j.sauves)]]){const e=document.createElement(t);e.textContent=x;li.append(e)}return li}))}catch(e){dire('Pas de connexion')}}
$('#btop').onclick=()=>{demarre();joue.clic();classement()};$('#rtop').onclick=()=>{joue.clic();if(ecran==='accueil')accueil();$('#top').hidden=true};
$('#ins').addEventListener('submit',async e=>{e.preventDefault();const v=$('#nom').value.trim();if(!v)return;try{if(modeCode){const d=await rpc('sync',{p_code:v,p_faits:sv.e});if(d.erreur)return dire('Code inconnu');sv.code=v.toUpperCase().replace(/[^A-Z0-9]/g,'');recevoir(d)}else{const d=await rpc('creer',{p_nom:v});if(d.erreur)return dire({pris:'Ce pseudo est déjà pris',nom:'De 2 à 14 lettres'}[d.erreur]||'Réessaie plus tard');sv.code=d.code;sv.nom=d.nom;garde()}document.activeElement?.blur();classement()}catch(x){dire('Pas de connexion')}});

ED.relie({sv,garde,rpc,montre,fondu,ouvre,inscrit,dire:note,pret:n=>{L=n;titre=S=null;com=null},bouees:m=>BOUEE.repeat(bits(m))});
const lien=+new URLSearchParams(location.search).get('n');if(lien)history.replaceState(null,'',location.pathname);
document.fonts.load('800 40px Br').finally(()=>{accueil();requestAnimationFrame(t=>{av=t;image(t);$('#noir').classList.add('ok');if(lien>0)ED.parLien(lien)})});
// une nouvelle version s'installe toute seule au prochain passage par l'accueil
if('serviceWorker'in navigator&&location.protocol==='https:'){const w=navigator.serviceWorker;let avant=!!w.controller;w.addEventListener('controllerchange',()=>{if(!avant){avant=true;return}neuve=true;if(ecran==='accueil'&&$('#top').hidden&&$('#autres').hidden)location.reload()});w.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{})}
// plein écran dès le premier appui sur un téléphone (cache la barre du haut)
if(matchMedia('(pointer:coarse)').matches)addEventListener('click',e=>{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen&&!e.target.closest('input,a'))d.requestFullscreen({navigationUI:'hide'}).catch(()=>{})});
$('#ver').textContent='V'+VERSION;
$('#baut').onclick=async()=>{joue.clic();$('#autres').hidden=false;const o=$('#aliste');if(o.children.length)return;try{const r=await(await fetch('../jeux/liste.json')).json();o.replaceChildren(...r.filter(j=>j.id!=='grande-maree').map(j=>{const a=document.createElement('a'),i=new Image(),b=document.createElement('b'),t=document.createElement('i');a.href=`https://mrtataf.github.io/${j.id}/`;i.src=`../jeux/${j.id}.jpg`;i.alt='';i.loading='lazy';b.textContent=j.nom;t.textContent=j.mot;a.append(i,b,t);return a}))}catch(e){note('Pas de connexion')}};$('#raut').onclick=()=>{joue.clic();$('#autres').hidden=true;if(neuve)location.reload()};
