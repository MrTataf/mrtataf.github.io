'use strict';
const VERSION='1.0';
/* Nom du bot sans @ : s'il est rempli, l'appli affiche un bouton « Poser une question au bot » */
const BOT='';
const API='https://anotrdjlnivixifmvdhr.supabase.co/rest/v1/',CLE='sb_publishable_7CAOJR0Dpww7Fa6TH_vLMA_v9-W1WGI';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const vue=$('#vue');
const M={g(k,d){try{return JSON.parse(localStorage.getItem('kf-'+k))??d}catch{return d}},s(k,v){try{localStorage.setItem('kf-'+k,JSON.stringify(v))}catch{}}};
const S=p=>_s(p);
const IC={maison:S('<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'),installer:S('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'),regler:S('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),depanner:S('<path d="M14.500 6.500a4 4 0 0 0-5 5L4 17l3 3 5.500-5.500a4 4 0 0 0 5-5L15 12l-3-3z"/>'),outils:S('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'),
retour:S('<path d="M15 5l-7 7 7 7"/>'),chercher:KICO.rech,etoile:S('<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>'),partage:S('<path d="M12 15V4M8 7l4-4 4 4M5 12v8h14v-8"/>'),coche:S('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),lire:S('<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>'),pause:S('<path d="M8 5v14M16 5v14" stroke-width="3"/>'),pouce:S('<path d="M7 11v9H4v-9zM7 11l4-8c2 0 2.500 1.500 2 3l-.7 3H19c1.500 0 2 1 1.800 2.200l-1.300 7c-.2 1.200-1 1.800-2 1.800H7"/>'),
haut:S('<path d="m5 15 7-7 7 7"/>'),bas:S('<path d="m5 9 7 7 7-7"/>'),gauche:S('<path d="m15 5-7 7 7 7"/>'),droite:S('<path d="m9 5 7 7-7 7"/>'),revenir:S('<path d="M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 8"/>'),
cle:S('<path d="M8 3h8v14H8zM10 17h4v4h-4zM12 7v.1"/>'),box:S('<path d="M3 9h18v8H3zM6 13h.1M10 13h8M6 17v2M18 17v2"/>'),tel:S('<path d="M7 2.500h10v19H7zM11 18.500h2"/>'),pc:S('<path d="M5 5h14v10H5zM2 19h20"/>'),puce:KICO.system,tele:S('<path d="M3 5h18v12H3zM8 21h8"/>'),manette:KICO.games,
charge:S('<path d="M12 3a9 9 0 1 1-9 9M12 7v5l3 2"/>'),son:S('<path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6"/>'),film:KICO.media,puzzle:KICO.ext,alerte:S('<path d="M12 4 2.500 20h19zM12 10v4M12 17v.1"/>'),st:S('<path d="M3 5h18v14H3zM6 15h5M14 15h4M6 11.500h8"/>'),reseau:KICO.services,cadre:S('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
journal:KICO.journal,noms:S('<path d="M4 20h16M6 16l1-4 8.500-8.500 3 3L10 15z"/>'),clavier:S('<path d="M3 6h18v12H3zM7 10h.1M11 10h.1M15 10h.1M8 14h8"/>'),dossier:KICO.fich,liste:S('<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>'),theme:S('<circle cx="12" cy="12" r="8"/><path d="M12 4v16a8 8 0 0 0 0-16" fill="currentColor"/>'),bot:S('<path d="M4 5h16v11H9l-5 4z"/>')};
const COUL={installer:'bleu',regler:'cyan',depanner:'rouge',outils:'magenta',maison:'jaune'};
const NAV=[['maison','Accueil','#/'],['installer','Installer','#/installer'],['regler','Régler','#/regler'],['depanner','Dépanner','#/depanner'],['outils','Outils','#/outils']];
const pic=(i,c)=>`<span class="pic" style="--c:var(--${c})">${IC[i]}</span>`;
const lien=(h,i,c,t,d='')=>`<a href="${h}">${i?pic(i,c):''}<span class="tx"><b>${esc(t)}</b>${d?`<small>${esc(d)}</small>`:''}</span></a>`;
function info(t){const e=$('#info');e.textContent=t;e.classList.add('on');clearTimeout(info.t);info.t=setTimeout(()=>e.classList.remove('on'),2300)}
async function copier(t){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}info('Copié')}

/* --- Supabase : compteurs anonymes --- */
let CPT={};
const appel=(c,o={})=>fetch(API+c,{...o,headers:{apikey:CLE,'Content-Type':'application/json'}}).then(r=>{if(!r.ok)throw r.status;return r.status==204?null:r.json()});
appel('kodi_app_fiches?select=id,aides').then(l=>{l.forEach(x=>CPT[x.id]=x.aides);majAide()}).catch(()=>{});
const VUES=new Set;
function compter(id){if(VUES.has(id))return;VUES.add(id);appel('rpc/kodi_app_vue',{method:'POST',body:JSON.stringify({p_fiche:id})}).catch(()=>{})}
function visiteur(){let v=M.g('id');if(!v){v=crypto.randomUUID();M.s('id',v)}return v}
const blocAide=id=>`<div class="aide"><button class="btn sec" data-aide="${id}">${IC.pouce}<span></span></button></div>`;
function majAide(){$$('[data-aide]').forEach(b=>{const id=b.dataset.aide,v=M.g('votes',[]).includes(id),n=CPT[id]||0;b.classList.toggle('on',v);$('span',b).textContent=(v?'Merci !':'Ça m’a aidé')+(n?' · '+n:'')})}
async function voter(id){const v=M.g('votes',[]);if(v.includes(id))return;try{const n=await appel('rpc/kodi_app_aide',{method:'POST',body:JSON.stringify({p_fiche:id,p_visiteur:visiteur()})});CPT[id]=n;M.s('votes',[...v,id]);majAide()}catch{info('Pas de connexion, réessaie plus tard')}}

/* --- éléments communs --- */
const estFav=h=>M.g('fav',[]).some(f=>f[0]==h);
function barre(titre,{retour,fav}={}){
  const h=location.hash;
  return `<div class="barre">${retour?`<button class="rond" data-retour="${retour}" aria-label="Retour">${IC.retour}</button>`:''}<div class="esp">${esc(titre)}</div>${fav?`<button class="rond ${estFav(h)?'on':''}" data-fav="${esc(fav)}" aria-label="Ajouter aux favoris">${IC.etoile}</button><button class="rond" data-part="${esc(fav)}" aria-label="Partager">${IC.partage}</button>`:''}<button class="rond" data-cherche aria-label="Rechercher">${IC.chercher}</button></div>`}
const boutonBot=()=>BOT?`<div class="lst" style="margin-top:14px">${lien('https://t.me/'+BOT,'bot','bleu','Poser une question au bot','Sur Telegram')}</div>`:'';
const copie=(c)=>`<div class="code"><code>${esc(c)}</code><button class="btn sec" data-copie="${esc(c)}">Copier</button></div>`;
function ecranMini(e){
  const li=x=>{const f=x[0]=='*';const [a,b]=(f?x.slice(1):x).split('|');return[f,a,b]};let h='';
  if(e.m=='menu')h=`<b>${esc(e.t)}</b>`+e.i.map(x=>{const[f,a,b]=li(x);return`<div class="li ${f?'f':''}"><span>${esc(a)}</span>${b?`<em>${esc(b)}</em>`:''}</div>`}).join('');
  if(e.m=='champ')h=`<b>${esc(e.t)}</b><div class="champ">${esc(e.u)}</div>`;
  if(e.m=='boite')h=`<b>${esc(e.t)}</b><div class="boite"><p>${esc(e.x)}</p><div>${e.b.map(x=>{const[f,a]=li(x);return`<span class="${f?'f':''}">${esc(a)}</span>`}).join('')}</div></div>`;
  if(e.m=='applis')h=`<div class="tuiles">${e.i.map(x=>{const[f,a]=li(x);return`<span class="${f?'f':''}">${esc(a)}</span>`}).join('')}</div>`;
  if(e.m=='cmd')h=`<div class="cmd">$ ${esc(e.c).replace(/\n/g,'\n$ ')}</div>`;
  return`<div class="tv pied" aria-hidden="true"><div class="ecran"><div class="mini">${h}</div></div></div>`;
}
const listeReg=ids=>`<div class="lst">${ids.map(id=>{const r=REGLAGES.find(r=>r.id==id);return lien('#/reglage/'+id,'lire','cyan',r.t,'Voir la démo')}).join('')}</div>`;

/* --- pages --- */
let tele=null,verrou=null;
const P={};
P.accueil=()=>{
  const app=M.g('app'),g=GUIDES.find(x=>x.id==app),et=M.g('etapes',{})[app]||0,faits=M.g('faits',[]),fav=M.g('fav',[]);
  vue.innerHTML=barre('Kodi Facile')+`<section class="hero"><div class="tv pied" id="demo" role="img" aria-label="Démonstration des menus de Kodi"></div><div><h1>Installe et règle Kodi. La télé te montre où appuyer.</h1><div class="ver" id="ver">Dernière version stable : 21.3</div></div></section>
  ${g&&et<g.s.length?`<h2>Reprendre</h2><div class="lst">${lien('#/guide/'+g.id,g.i,g.c,g.n,'Étape '+(et+1)+' sur '+g.s.length)}</div>`:''}
  <h2>Installer sur…</h2><div class="grille">${GUIDES.slice(0,app?4:6).map(carteApp).join('')}</div>
  <div class="duo"><a class="btn sec" href="#/installer">Tous les appareils</a></div>
  <h2>Juste après l’installation</h2><div class="lst">${DEPART.map(id=>{const r=REGLAGES.find(r=>r.id==id);return`<a href="#/reglage/${id}"><span class="fait ${faits.includes(id)?'on':''}">${IC.coche}</span><span class="tx"><b>${esc(r.t)}</b></span></a>`}).join('')}</div>
  <h2>Ça coince ?</h2><div class="lst">${PANNES.slice(0,4).map(p=>lien('#/panne/'+p.id,p.i,'rouge',p.t)).join('')}</div><div class="duo"><a class="btn sec" href="#/depanner">Toutes les pannes</a></div>
  ${fav.length?`<h2>Tes favoris</h2><div class="lst">${fav.map(f=>lien(f[0],'etoile','jaune',f[1])).join('')}</div>`:''}
  ${boutonBot()}<footer>Appli indépendante, sans lien avec le projet Kodi. Kodi est une marque de la Kodi Foundation. Les libellés des menus viennent de Kodi 21, logiciel libre sous licence GPL.<br>Version ${VERSION}</footer>`;
  tele=new Tele($('#demo'));$('#demo').onclick=()=>location.hash='#/kodi';
  const d=['langue','sttaille','fluide','telecommande'];let i=0;const t=tele;
  const suite=()=>{if(!t.el.isConnected)return;const r=REGLAGES.find(r=>r.id==d[i++%d.length]);t.allume(550);t.reset(r);t.ondone=()=>setTimeout(suite,2400);t.vers(r.g);setTimeout(()=>t.joue(),700)};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){}else suite();
  version();
};
async function version(){
  let v=M.g('ver');
  if(!v||Date.now()-v.q>432e5){try{const r=await(await fetch('https://api.github.com/repos/xbmc/xbmc/releases/latest')).json();const m=/^v?(\d+\.\d+(?:\.\d+)?)/.exec(r.tag_name||'');if(m&&!r.prerelease){v={v:m[1],d:r.published_at,q:Date.now()};M.s('ver',v)}}catch{}}
  const e=$('#ver');if(e&&v)e.textContent='Dernière version stable : '+v.v;
}
const carteApp=g=>`<a class="app" href="#/guide/${g.id}">${pic(g.i,g.c)}<span><b>${esc(g.n)}</b><small>${esc(g.d)}</small></span></a>`;
P.installer=()=>{vue.innerHTML=barre('Installer')+`<h1>Sur quel appareil ?</h1><div class="grille" style="margin-top:18px">${GUIDES.map(carteApp).join('')}</div>`};
P.guide=(id,n)=>{
  const g=GUIDES.find(g=>g.id==id);if(!g)return P.installer();
  const et=M.g('etapes',{});M.s('app',id);compter('i-'+id);
  if(n==null&&et[id]>0&&et[id]<g.s.length){return location.replace('#/guide/'+id+'/'+(et[id]+1))}
  n=Math.max(1,Math.min(+n||1,g.s.length+1));et[id]=n-1;M.s('etapes',et);
  const tete=barre(g.n,{retour:n>1?`#/guide/${id}/${n-1}`:'#/installer',fav:'Installer Kodi : '+g.n});
  if(n>g.s.length){
    const sam=g.suite;
    vue.innerHTML=tete+`<div class="etape">${sam?`<h1>À toi de jouer</h1><p>Le guide pour la box Google TV est prêt.</p><div class="duo"><a class="btn" href="#/guide/${sam}">Voir le guide</a></div>`:`<h1>Kodi est installé !</h1><p>Il est en anglais, c’est normal. On règle ça tout de suite.</p><div class="duo"><a class="btn" href="#/reglage/langue">${IC.lire}Le passer en français</a></div><h2>Ensuite</h2>${listeReg(DEPART.slice(1))}`}${blocAide('i-'+id)}</div>`;
    return majAide();
  }
  const s=g.s[n-1];
  vue.innerHTML=tete+`<div class="etape">${n==1&&g.alerte?`<div class="alerte"><b>${esc(g.alerte.t)}</b>${esc(g.alerte.x)}</div>`:''}<div class="pas">${ecranMini(s.e)}<div><div class="num">Étape ${n} sur ${g.s.length}</div><h1>${esc(s.t)}</h1><p>${esc(s.d)}</p>${s.code?copie(s.code):''}${s.a?`<div class="note">${esc(s.a)}</div>`:''}</div></div>
  <div class="duo">${n>1?`<a class="btn sec" href="#/guide/${id}/${n-1}">Précédent</a>`:''}<a class="btn" href="#/guide/${id}/${n+1}">${n==g.s.length?'C’est fait':'Suivant'}</a></div>${g.lien?`<div class="lst" style="margin-top:18px"><a href="${g.lien[1]}" target="_blank" rel="noopener"><span class="tx"><b>${esc(g.lien[0])}</b><small>${esc(new URL(g.lien[1]).host)}</small></span></a></div>`:''}</div>`;
  eveil();
};
async function eveil(){try{verrou=await navigator.wakeLock?.request('screen')}catch{}}
P.regler=()=>{
  const f=M.g('faits',[]);
  vue.innerHTML=barre('Régler')+`<h1>Tu veux régler quoi ?</h1><div class="lst" style="margin-top:18px"><button class="va" data-cherche>${pic('chercher','jaune')}<span class="tx"><b>Trouver n’importe quel réglage</b><small>${Object.keys(KIDX).length} réglages de Kodi 21, la télé t’y emmène</small></span></button></div>`+
  THEMES.map(([t,n])=>`<h2>${n}</h2><div class="lst">${REGLAGES.filter(r=>r.th==t).map(r=>`<a href="#/reglage/${r.id}"><span class="tx"><b>${esc(r.t)}</b></span>${f.includes(r.id)?`<span class="fait on">${IC.coche}</span>`:''}</a>`).join('')}</div>`).join('');
};
/* chemin écrit d'un but */
function chemin(b){
  if(b.inst){const e=EXTENSIONS.find(e=>e.id==b.inst);return['Paramètres','Extensions',KTXT.depot[0],CATS[e.c][0],e.n,'Installer']}
  if(b.pick)return['Vidéos','Fichiers','Ajouter une source de vidéos…','Parcourir','ton dossier','OK','Films'];
  const {x,S:Se,C}=KIDX[b.set],k=b.v2?1:0;
  return[KTXT.param[k],Se.l[k],C.l[k],x.l[k],...(b.v2?[b.v2]:b.v!=null?[x.t=='b'?(b.v?'Activé':'Désactivé'):x.o[b.v][0]]:[])];
}
const filHtml=a=>`<div class="fil">${a.map(esc).join('<i>›</i>').replace(/<i>›<\/i>/g,' <i>›</i> ')}</div>`;
const niveau=b=>b.set&&KIDX[b.set].x.n>1?` <span class="doux">(niveau ${KTXT[NIV[KIDX[b.set].x.n]][0]})</span>`:'';
const TOUCH={haut:'Appuie sur haut',bas:'Appuie sur bas',gauche:'Appuie sur gauche',droite:'Appuie sur droite',ok:'Appuie sur OK',retour:'Appuie sur Retour'};
const manette=()=>`<div class="manette"><div><button data-k="retour" aria-label="Retour">${IC.revenir}</button><small>Retour</small></div><div class="croix">${['haut','gauche','ok','droite','bas'].map(k=>`<button class="${k}" data-k="${k}" aria-label="${k}">${k=='ok'?'OK':IC[k]}</button>`).join('')}</div><div><button data-k="accueil" aria-label="Accueil">${IC.maison}</button><small>Accueil</small></div></div>`;
function labo(o,buts,fini){
  const t=tele=new Tele($('#tv')),c=$('.consigne');t.reset(o);
  const guide=buts&&buts.length;
  const maj=(k)=>{
    $$('.manette .vise').forEach(e=>e.classList.remove('vise'));
    if(k){const e=$(`.manette [data-k="${k}"]`);if(e){e.classList.add('tape');setTimeout(()=>e.classList.remove('tape'),170)}}
    if(!guide)return;
    const s=t.suivante();
    if(t.fait||!s){c.classList.add('bon');c.innerHTML=`<kbd>${IC.coche}</kbd><span>C’est réglé !</span>`}
    else{c.classList.remove('bon');c.innerHTML=`<kbd>${s=='ok'?'OK':IC[s=='retour'?'revenir':s]}</kbd><span>${TOUCH[s]}</span>`;if(!t.auto)$(`.manette [data-k="${s}"]`)?.classList.add('vise')}
    const b=$('#lire');if(b)b.innerHTML=t.auto?IC.pause+'Pause':IC.lire+(t.fait?'Revoir':'Montre-moi');
  };
  t.onkey=maj;t.onpause=()=>maj();t.ondone=()=>{setTimeout(()=>{maj();fini&&fini()},50)};
  $$('.manette [data-k]').forEach(b=>b.onclick=()=>t.touche(b.dataset.k));
  if(guide){t.vers(buts);const lance=()=>{if(t.auto)return t.pause();if(t.fait){t.reset(o);t.vers(buts)}t.joue();maj()};$('#lire').onclick=lance;$('#essai').onclick=()=>{t.pause();t.reset(o);t.vers(buts);maj();$('.labo').scrollIntoView({behavior:'smooth'});info('À toi : suis la touche jaune')};maj();t.allume(450);setTimeout(()=>{if(t.el.isConnected&&!t.auto&&!t.fait)lance()},1000)}
  else t.allume(450);
}
const blocLabo=g=>`<div class="labo"><div class="colle"><div class="tv" id="tv"></div></div><div>${g?'<div class="consigne" aria-live="off"></div>':''}${g?`<div class="duo"><button class="btn" id="lire"></button><button class="btn sec" id="essai">J’essaie</button></div>`:''}${manette()}</div></div>`;
P.reglage=id=>{
  const r=REGLAGES.find(r=>r.id==id);if(!r)return P.regler();compter('r-'+id);
  const ok=M.g('faits',[]).includes(id);
  vue.innerHTML=barre('Régler',{retour:'#/regler',fav:r.t})+`<h1 style="font-size:clamp(23px,6.4vw,34px)">${esc(r.t)}</h1><p class="doux" style="margin:7px 0 10px">${esc(r.q)}</p>`+blocLabo(1)+
  `<h2>Le chemin</h2><div class="lst">${r.g.map(b=>`<div><div class="tx">${filHtml(chemin(b))}${niveau(b)}</div></div>`).join('')}</div>${r.note?`<div class="note">${esc(r.note)}</div>`:''}
  <div class="duo"><button class="btn ${ok?'':'sec'}" id="fait">${IC.coche}<span>${ok?'Fait sur ma télé':'Marquer comme fait'}</span></button></div>
  ${r.outil?`<div class="lst">${lienOutil(r.outil)}</div>`:''}${blocAide('r-'+id)}`;
  labo(r,r.g);majAide();
  $('#fait').onclick=()=>{let f=M.g('faits',[]);const y=f.includes(id);f=y?f.filter(x=>x!=id):[...f,id];M.s('faits',f);const b=$('#fait');b.classList.toggle('sec',y);$('span',b).textContent=y?'Marquer comme fait':'Fait sur ma télé'};
};
P.ou=id=>{
  const K=KIDX[id];if(!K)return P.regler();const x=K.x,b={set:id,voir:1};
  vue.innerHTML=barre('Réglage',{retour:'#/regler',fav:x.l[0]})+`<h1 style="font-size:clamp(23px,6.4vw,34px)">${esc(x.l[0])}</h1><p class="doux" style="margin:7px 0 10px">${esc(x.h||'')}</p>`+blocLabo(1)+`<h2>Le chemin</h2><div class="lst"><div><div class="tx">${filHtml(chemin(b))}${niveau(b)}</div></div></div>${id=='addons.unknownsources'?'<div class="note">À laisser coupé en général : une extension venue d’ailleurs peut faire ce qu’elle veut sur ton appareil. Tout ce que propose cette appli vient du dépôt officiel.</div>':''}`;
  labo({},[b]);
};
P.kodi=()=>{vue.innerHTML=barre('Explorer Kodi',{retour:'#/outils'})+blocLabo(0)+`<p class="doux" style="text-align:center">Promène-toi, rien ne peut casser.</p>`;labo({},null)};
P.depanner=()=>{vue.innerHTML=barre('Dépanner')+`<h1>Qu’est-ce qui coince ?</h1><div class="lst" style="margin-top:18px">${PANNES.map(p=>lien('#/panne/'+p.id,p.i,'rouge',p.t)).join('')}</div><h2>Tu ne trouves pas ?</h2><div class="lst">${lienOutil('journal')}</div>${boutonBot()}`};
P.panne=(id,ch)=>{
  const p=PANNES.find(p=>p.id==id);if(!p)return P.depanner();
  const c=(ch||'a').split('-'),k=c[c.length-1],n=p.n[k];if(!n)return P.panne(id);
  if(!ch)compter('d-'+id);
  const ret=c.length>1?`#/panne/${id}/${c.slice(0,-1).join('-')}`:'#/depanner';
  let h=barre(p.t,{retour:ret,fav:p.t});
  if(n.q)h+=`<h1 style="margin:10px 0 20px">${esc(n.q)}</h1><div class="lst">${n.r.map(r=>`<a href="#/panne/${id}/${c.join('-')}-${r[1]}"><span class="tx"><b>${esc(r[0])}</b></span></a>`).join('')}</div>`;
  else h+=`<h1 style="margin-top:10px">${esc(n.s)}</h1><ol class="sol">${n.d.map(d=>`<li><span>${esc(d)}</span></li>`).join('')}</ol>${n.reg?listeReg(n.reg):''}${n.k?`<div class="lst">${lien('#/ou/'+n.k,'lire','cyan',KIDX[n.k].x.l[0],'Voir où ça se trouve')}</div>`:''}${n.guide?`<div class="lst">${lien('#/guide/'+n.guide,GUIDES.find(g=>g.id==n.guide).i,'bleu','Guide '+GUIDES.find(g=>g.id==n.guide).n)}</div>`:''}${n.outil?`<div class="lst" style="margin-top:10px">${lienOutil(n.outil)}</div>`:''}${blocAide('d-'+id)}<div class="duo"><a class="btn sec" href="#/panne/${id}">Recommencer</a></div>`;
  vue.innerHTML=h;majAide();
};
const OUTILS={kodi:['tele','cyan','Explorer Kodi','Les vrais menus, à la télécommande'],journal:['journal','rouge','Analyser un journal','Trouve l’erreur dans kodi.log'],noms:['noms','jaune','Bien nommer ses fichiers','Pour avoir les affiches et résumés'],telecommande:['tel','vert','Télécommande','Pilote Kodi depuis ton téléphone'],extensions:['puzzle','bleu','Extensions officielles','Une sélection utile en français'],touches:['clavier','magenta','Raccourcis clavier','Les touches qui font gagner du temps'],dossiers:['dossier','gris','Où sont les fichiers','Dossiers et journaux selon l’appareil']};
const lienOutil=k=>{const o=OUTILS[k];return lien(k=='kodi'?'#/kodi':'#/outil/'+k,...o)};
P.outils=()=>{vue.innerHTML=barre('Outils')+`<h1>La boîte à outils</h1><div class="lst" style="margin-top:18px">${Object.keys(OUTILS).map(lienOutil).join('')}</div><h2>Affichage</h2><div class="lst"><button data-theme>${pic('theme','gris')}<span class="tx"><b>Thème</b><small id="nth">${nomTheme()}</small></span></button></div>`};
P.outil=k=>{const o=OUTILS[k];if(!o||!O[k])return P.outils();vue.innerHTML=barre(o[2],{retour:'#/outils',fav:o[2]})+'<div id="o"></div>';O[k]($('#o'))};
const O={};
O.telecommande=e=>{
  const v=M.g('tel',{ip:'',port:'8080'});
  e.innerHTML=`<h1>Ton téléphone devient la télécommande</h1><p class="doux" style="margin:8px 0 20px">Même Wi-Fi que Kodi, et le contrôle à distance activé.</p><div class="champs"><div class="cote large"><label>Adresse IP de Kodi<input id="ip" inputmode="decimal" placeholder="192.168.1.23" value="${esc(v.ip)}"></label><label>Port<input id="port" inputmode="numeric" value="${esc(v.port)}"></label></div><button class="btn" id="go">Ouvrir la télécommande</button></div><div class="note">L’adresse IP est dans Kodi : Paramètres, Infos sur le système.</div><h2>Pas encore activé ?</h2>${listeReg(['telecommande','applis'])}`;
  $('#go').onclick=()=>{const ip=$('#ip').value.trim().replace(',','.'),p=$('#port').value.trim()||'8080';if(!/^(\d{1,3})(\.\d{1,3}){3}$/.test(ip)||ip.split('.').some(x=>+x>255))return info('Adresse attendue : 192.168.1.23');if(!/^\d+$/.test(p)||+p<1||+p>65535)return info('Le port est un nombre, souvent 8080');M.s('tel',{ip,port:p});window.open(`http://${ip}:${p}/`,'_blank','noopener')};
};
O.noms=e=>{
  let type='film';const net=s=>s.replace(/[<>:"/\\|?*]/g,' ').replace(/\s+/g,' ').trim();
  e.innerHTML=`<div class="puces"><button class="on" data-ty="film">Film</button><button data-ty="serie">Série</button></div><div class="champs"><label>Titre<input id="nt" placeholder="Le Voyage dans la Lune"></label><div class="cote"><label>Année<input id="na" inputmode="numeric" maxlength="4" placeholder="1902"></label><label id="lx">Extension<input id="nx" value="mkv"></label></div><div class="cote" id="se" hidden><label>Saison<input id="ns" inputmode="numeric" value="1"></label><label>Nombre d’épisodes<input id="ne" inputmode="numeric" value="3"></label></div></div><div class="arbo" id="ar"></div><div class="duo"><button class="btn" id="cp">Copier</button></div><div class="note">Un doute sur l’année ? Prends celle affichée sur themoviedb.org, c’est là que Kodi va chercher.</div>`;
  let txt='';
  const maj=()=>{
    const v=i=>$('#'+i).value.trim(),t=net(v('nt'))||(type=='film'?'Le Voyage dans la Lune':'Ma série'),a=/^\d{4}$/.test(v('na'))?v('na'):v('nt')?'':'1902',x=v('nx').replace(/^\.+/,'').replace(/[^a-z0-9]/gi,'')||'mkv',n=t+(a?` (${a})`:'');
    let l;
    if(type=='film')l=[[0,'Films/'],[1,n+'/'],[2,n+'.'+x]];
    else{const s=String(Math.min(99,Math.max(0,parseInt(v('ns'))||0))).padStart(2,'0'),c=Math.min(60,Math.max(1,parseInt(v('ne'))||1));l=[[0,'Séries/'],[1,n+'/'],[2,`Saison ${s}/`],...Array.from({length:c},(_,i)=>[3,`${t} S${s}E${String(i+1).padStart(2,'0')}.${x}`])]}
    txt=l.filter(x=>x[0]).map(x=>x[1].replace('/','')).join('\n');$('#ar').innerHTML=l.map(([p,s])=>`<div style="--p:${p*16}px">${esc(s)}</div>`).join('');
  };
  $$('[data-ty]').forEach(b=>b.onclick=()=>{type=b.dataset.ty;$$('[data-ty]').forEach(x=>x.classList.toggle('on',x==b));$('#se').hidden=type=='film';$('#nt').placeholder=type=='film'?'Le Voyage dans la Lune':'Ma série';maj()});
  $$('input',e).forEach(i=>i.oninput=maj);$('#cp').onclick=()=>copier(txt);maj();
};
const masque=s=>s.replace(/\/\/[^/@\s]+:[^/@\s]+@/g,'//***@').replace(/((?:token|key|password|passwd|pwd|auth|secret)["']?\s*[=:]\s*["']?)[^\s&"',]+/gi,'$1***').replace(/\b(?!127\.0\.0\.1)(\d{1,3}\.\d{1,3})\.\d{1,3}\.\d{1,3}\b/g,'$1.x.x');
function analyser(txt){
  const L=txt.split(/\r?\n/),R={v:(txt.match(/Starting Kodi \(([\d.]+[^\s)]*)/)||txt.match(/Kodi compiled .*?\b(\d\d\.\d+)/)||[])[1],os:(txt.match(/Running on (.+)/)||[])[1],lig:L.length,err:0,av:0,t:[]};
  const G={};let bloc=null;
  const range=(ligne,ext)=>{const m=MOTIFS.find(m=>m[0].test(ligne));if(!m)return false;const k=m[2]+'|'+(ext||'');(G[k]??={m,ext,n:0,l:ligne}).n++;return true};
  const autres={};
  const clore=()=>{if(!bloc)return;const t=bloc.join('\n'),a=[...t.matchAll(/addons[\/\\]((?:plugin|script|service|skin|context|weather|metadata|repository|screensaver)\.[\w.\-]+)/g)].map(x=>x[1]).filter(x=>!x.startsWith('script.module.'));const ext=a[0];const der=bloc.map(s=>s.trim()).filter(s=>/^(\w+\.)*\w*(Error|Exception|Exit|Interrupt)\b/.test(s)).pop()||bloc.find(s=>/Error Contents/.test(s))||bloc[0];
    const m=MOTIFS.find((m,i)=>i<MOTIFS.length-1&&m[0].test(der))||MOTIFS.find((m,i)=>i<MOTIFS.length-1&&i!=5&&m[0].test(t))||MOTIFS[MOTIFS.length-1];const k=m[2]+'|'+(ext||'');(G[k]??={m,ext,n:0,l:der}).n++;bloc=null};
  const neuve=/^\s*(\d{4}-\d\d-\d\d |\d\d:\d\d:\d\d)/;
  for(const l of L){
    if(bloc){if(/End of Python script error report/.test(l)||(neuve.test(l)&&!/EXCEPTION|-->Python/.test(l))||bloc.length>120){clore();if(/End of Python/.test(l))continue}else{bloc.push(l);continue}}
    if(/EXCEPTION Thrown|PythonToCppException/.test(l)){R.err++;bloc=[l];continue}
    const e=/\b(error|fatal)\b\s*<|(?:^|\s)(ERROR|FATAL|SEVERE)\s*[:<]/.test(l),w=/\bwarning\b\s*<|\sWARNING\s*[:<]/.test(l);
    if(w)R.av++;
    if(e){R.err++;const a=(l.match(/((?:plugin|script|service|skin|weather|metadata)\.[\w\-]+(?:\.[\w\-]+)*)/)||[])[1];if(!range(l,a)){const c=l.replace(/^.*?(?:error|fatal|ERROR|FATAL|SEVERE)\s*(?:<[^>]*>)?\s*:?\s*/,'').slice(0,160),k=c.replace(/\d+/g,'#');(autres[k]??={l:c,n:0}).n++}}
  }
  clore();
  R.t=Object.values(G).sort((a,b)=>b.m[1]-a.m[1]||b.n-a.n);R.a=Object.values(autres).sort((a,b)=>b.n-a.n).slice(0,6);return R;
}
O.journal=e=>{
  e.innerHTML=`<h1>Donne-moi ton journal, je cherche la panne</h1><p class="doux" style="margin:8px 0 18px">Le fichier s’appelle kodi.log. Il reste sur ton appareil, rien n’est envoyé.</p><div class="champs"><button class="btn" id="fi">${IC.dossier}Choisir le fichier</button><input type="file" id="ff" accept=".log,.txt,text/*,application/octet-stream" hidden><label>Ou colle le texte<textarea class="zone" id="zt" spellcheck="false"></textarea></label></div><div id="rj" style="margin-top:18px"></div><h2>Où le trouver</h2>${JOURNAUX.map(([a,b])=>`<div class="et" style="margin-top:14px">${a}</div>${copie(b)}`).join('')}<div class="note">Introuvable sur ta box ? Installe « Kodi Logfile Uploader » depuis le dépôt officiel : il donne un lien vers ton journal, à ouvrir sur ton téléphone.</div>`;
  const va=t=>{
    const rj=$('#rj');if(t.trim().length<20){rj.innerHTML='';return}
    const r=analyser(t);let h='';
    if(!r.v&&!/kodi|xbmc|<general>|EXCEPTION|error/i.test(t))h=`<div class="alerte"><b>Ça ne ressemble pas à un journal de Kodi</b>Vérifie que c’est bien le fichier kodi.log.</div>`;
    else{
      const vieux=r.v&&parseFloat(r.v)<21;
      h=`<h2 style="margin-top:0">${r.t.length?(r.t.length>1?r.t.length+' pistes trouvées':'Une piste trouvée'):r.err?'Des erreurs, mais rien de connu':'Aucune erreur dans ce journal'}</h2><p class="doux" style="margin-bottom:14px">${r.v?'Kodi '+esc(r.v)+' · ':''}${r.os?esc(r.os.split(',')[0].slice(0,70))+' · ':''}${r.err} erreur${r.err>1?'s':''}, ${r.lig} lignes</p>`;
      if(vieux)h+=`<div class="verdict" style="--c:var(--jaune)"><b>Ta version de Kodi est ancienne</b>Passe à la version 21 avant de chercher plus loin.</div>`;
      h+=r.t.slice(0,10).map(x=>`<div class="verdict" style="--c:var(--${x.m[1]>2?'rouge':x.m[1]>1?'jaune':'gris'})"><b>${esc(x.m[2])}</b>${x.ext?`<div class="ou">${esc(x.ext)}</div>`:''}<div>${esc(x.m[3])}</div><code>${esc(masque(x.l.trim()).slice(0,240))}${x.n>1?' · '+x.n+' fois':''}</code></div>`).join('');
      if(r.a.length)h+=`<h2>Autres erreurs</h2>${r.a.map(x=>`<div class="verdict" style="--c:var(--gris)"><code style="margin:0">${esc(masque(x.l))}${x.n>1?' · '+x.n+' fois':''}</code></div>`).join('')}<p class="doux">Kodi en écrit souvent, même quand tout va bien.</p>`;
      if(r.err)h+=`<div class="duo"><button class="btn sec" id="cr">Copier le résumé</button></div>`;
    }
    rj.innerHTML=h;const c=$('#cr');if(c)c.onclick=()=>copier([`Kodi ${r.v||'?'} · ${r.os||'?'}`,...r.t.map(x=>`- ${x.m[2]}${x.ext?' ['+x.ext+']':''} (x${x.n}) : ${masque(x.l.trim()).slice(0,240)}`),...r.a.map(x=>`- ${masque(x.l)} (x${x.n})`)].join('\n'));
    rj.scrollIntoView({behavior:'smooth',block:'start'});
  };
  $('#fi').onclick=()=>$('#ff').click();
  $('#ff').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;if(f.size>4e7)return info('Fichier trop gros (40 Mo maximum)');va(await f.text());ev.target.value=''};
  let t;$('#zt').oninput=ev=>{clearTimeout(t);t=setTimeout(()=>va(ev.target.value),500)};
};
O.extensions=e=>{
  let c='video';const d=()=>{e.innerHTML=`<p class="doux" style="margin-bottom:12px">Toutes viennent du dépôt officiel, déjà présent dans Kodi.</p><div class="puces">${Object.entries(CATS).map(([k,v])=>`<button class="${k==c?'on':''}" data-c="${k}">${v[2]}</button>`).join('')}</div><div class="lst">${EXTENSIONS.filter(x=>x.c==c).map(x=>lien('#/extension/'+x.id,'','',x.n,x.d)).join('')}</div>`;$$('[data-c]',e).forEach(b=>b.onclick=()=>{c=b.dataset.c;d()})};d();
};
P.extension=id=>{
  const x=EXTENSIONS.find(x=>x.id==id);if(!x)return P.outil('extensions');const b={inst:id};
  vue.innerHTML=barre('Extension',{retour:'#/outil/extensions',fav:x.n})+`<h1 style="font-size:clamp(23px,6.4vw,34px)">${esc(x.n)}</h1><p class="doux" style="margin:7px 0 10px">${esc(x.d)}</p>`+blocLabo(1)+`<h2>Le chemin</h2><div class="lst"><div><div class="tx">${filHtml(chemin(b))}</div></div></div><div class="note">Déjà installée mais en panne ? Commence par la mettre à jour.</div>`;
  labo({},[b]);
};
O.touches=e=>{e.innerHTML=TOUCHES.map(([t,l],i)=>`<h2 ${i?'':'style="margin-top:6px"'}>${t}</h2><table>${l.map(([a,b])=>`<tr><td><kbd>${esc(a)}</kbd></td><td>${esc(b)}</td></tr>`).join('')}</table>`).join('')};
O.dossiers=e=>{e.innerHTML=`<h2 style="margin-top:6px">Le dossier de Kodi</h2>${DOSSIERS.map(([a,b])=>`<div class="et" style="margin-top:14px">${a}</div>${copie(b)}`).join('')}<div class="note">Tes réglages sont dans le sous-dossier « userdata ». Copie-le pour tout sauvegarder.</div><h2>Le journal kodi.log</h2>${JOURNAUX.map(([a,b])=>`<div class="et" style="margin-top:14px">${a}</div>${copie(b)}`).join('')}`};

/* --- recherche --- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
const SYN={wifi:'wi-fi reseau',anglais:'francais',firestick:'fire tv',buffering:'coupures cache',saccade:'fluide',saccades:'fluide',lag:'saccades',audio:'son',subtitles:'sous-titres',addon:'extension',addons:'extensions',plugin:'extension',nas:'smb reseau',ampli:'dolby passthrough',francais:'langue',bug:'plante',remote:'telecommande',log:'journal',google:'android',freebox:'android',shield:'android'};
let IDX=null;
function index(){return IDX??=[
  ...GUIDES.map(g=>['Installer',g.n,'#/guide/'+g.id,g.i,g.c,g.d+' installer '+g.s.map(s=>s.t).join(' ')]),
  ...REGLAGES.map(r=>['Démos',r.t,'#/reglage/'+r.id,'lire','cyan',r.q+' '+r.id]),
  ...PANNES.map(p=>['Pannes',p.t,'#/panne/'+p.id,p.i,'rouge',p.id+' '+Object.values(p.n).map(n=>n.s||n.q).join(' ')]),
  ...Object.entries(OUTILS).map(([k,o])=>['Outils',o[2],k=='kodi'?'#/kodi':'#/outil/'+k,o[0],o[1],o[3]]),
  ...EXTENSIONS.map(x=>['Extensions',x.n,'#/extension/'+x.id,'puzzle','bleu',x.d]),
  ...Object.values(KIDX).map(k=>['Tous les réglages de Kodi',k.x.l[0],'#/ou/'+k.x.id,'','',k.x.l[1]+' '+(k.x.h||''),k.S.l[0]+' › '+k.C.l[0]])
].map(a=>({g:a[0],t:a[1],h:a[2],i:a[3],c:a[4],s:a[6]||'',nt:norm(a[1]),nx:norm(a[5]+' '+(a[6]||''))}))}
function chercher(q){
  const m=norm(q).split(/\s+/).filter(x=>x.length>1&&!['les','des','une','mon','mes','pas','sur','dans','pour','avec','est','de','le','la','un','du','et','je','ma'].includes(x));
  if(!m.length)return[];
  return index().map(e=>{let s=0;for(const w of m){let p=0;for(const [v,f] of [[w,1],...(SYN[w]||'').split(' ').filter(Boolean).map(v=>[v,.6])]){const c=v.length>4&&v.endsWith('s')?v.slice(0,-1):v;const x=(e.nt.split(/[^a-z0-9]+/).includes(c)?13:e.nt.startsWith(c)?11:new RegExp('(^|[^a-z0-9])'+c.replace(/[^\w ]/g,'.')).test(e.nt)?10:e.nt.includes(c)?5:new RegExp('(^|[^a-z0-9])'+c.replace(/[^\w ]/g,'.')).test(e.nx)?3:0)*f;p=Math.max(p,x)}if(!p)s-=6;s+=p}return[s+(e.g[0]=='T'?-1:1),e]}).filter(x=>x[0]>2).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
const dlg=$('#cherche');
function ouvrirCherche(){$('#q').value='';affiche('');dlg.showModal();$('#q').focus()}
function affiche(q){
  const r=chercher(q),G={};r.forEach(e=>(G[e.g]??=[]).push(e));
  $('#res').innerHTML=!q.trim()?`<h2>Souvent cherché</h2><div class="lst">${['langue','fluide','opensub','cache'].map(id=>{const x=REGLAGES.find(r=>r.id==id);return lien('#/reglage/'+id,'lire','cyan',x.t)}).join('')}</div>`:!r.length?`<p style="padding:20px 0">Rien trouvé pour « ${esc(q)} ». Essaie un seul mot, comme « son » ou « image ».</p>`:Object.entries(G).map(([g,l])=>`<h2>${g}</h2><div class="lst">${l.slice(0,g[0]=='T'?14:5).map(e=>lien(e.h,e.i,e.c,e.t,e.s)).join('')}</div>`).join('');
}
$('#q').oninput=e=>affiche(e.target.value);
$('form',dlg).onsubmit=e=>{if(e.submitter==null){e.preventDefault();$('#q').blur()}};
$('#q').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();e.target.blur()}};
$('#res').onclick=e=>{if(e.target.closest('a'))dlg.close()};
dlg.onclick=e=>{if(e.target==dlg)dlg.close()};

/* --- thème, clics, navigation --- */
const nomTheme=()=>({clair:'Clair',sombre:'Sombre'}[M.g('theme')]||'Comme ton appareil');
const metT=()=>{const t=M.g('theme');t?document.documentElement.dataset.t=t:delete document.documentElement.dataset.t};metT();
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('cherche'in d)ouvrirCherche();
  if(d.copie)copier(d.copie);
  if(d.aide)voter(d.aide);
  if(d.retour)location.hash=d.retour;
  if(d.fav){const h=location.hash;let f=M.g('fav',[]);const y=f.some(x=>x[0]==h);f=y?f.filter(x=>x[0]!=h):[[h,d.fav],...f];M.s('fav',f);b.classList.toggle('on',!y);info(y?'Retiré des favoris':'Ajouté aux favoris')}
  if(d.part){const u=location.href;navigator.share?navigator.share({title:d.part,url:u}).catch(()=>{}):copier(u)}
  if('theme'in d){const o=[undefined,'clair','sombre'],n=o[(o.indexOf(M.g('theme')??undefined)+1)%3];M.s('theme',n??null);metT();$('#nth').textContent=nomTheme()}
});
document.addEventListener('keydown',e=>{
  if(!$('.manette')||dlg.open||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  const k={ArrowUp:'haut',ArrowDown:'bas',ArrowLeft:'gauche',ArrowRight:'droite',Backspace:'retour',Home:'accueil'}[e.key]||(e.key=='Enter'&&!e.target.closest('a,button')?'ok':null);
  if(k){e.preventDefault();tele.touche(k)}
});
const POS={};let avant='';
function route(){
  POS[avant]=scrollY;const h=location.hash||'#/',p=h.slice(2).split('/').map(x=>{try{return decodeURIComponent(x)}catch{return x}});
  if(tele){tele.ondone=null;tele.auto=false;clearTimeout(tele.tm);tele=null}
  verrou?.release?.().catch(()=>{});verrou=null;if(dlg.open)dlg.close();
  const a=p[0]||'accueil';(Object.hasOwn(P,a)?P[a]:P.accueil)(p[1],p[2]);
  const sec={guide:'installer',installer:'installer',reglage:'regler',ou:'regler',regler:'regler',panne:'depanner',depanner:'depanner',outil:'outils',outils:'outils',kodi:'outils',extension:'outils'}[a]||'maison';
  $('#nav').innerHTML=`<div class="logo"><img src="icon-192.png" alt="">Kodi Facile</div>`+NAV.map(([k,n,l])=>`<a href="${l}" class="${k==sec?'on':''}" ${k==sec?'aria-current="page"':''} style="--c:var(--${COUL[k]})">${IC[k]}${n}</a>`).join('');
  const racine=/^#\/(installer|regler|depanner|outils)?$/.test(h);scrollTo(0,racine&&avant.length>h.length?POS[h]||0:0);
  avant=h;
}
addEventListener('hashchange',route);route();
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
