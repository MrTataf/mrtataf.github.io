/* La télé simulée : reproduit la navigation de Kodi et sait aller seule à un réglage. */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KIDX={};
KSEC.forEach((S,si)=>S.c.forEach((C,ci)=>C.s.forEach(x=>KIDX[x.id]={si,ci,x,S,C})));
const NIV=['base','std','avance','expert'];
const HAUT=['alim','param','rech'];
const MENU=['films','series','musique','clips','tv','radio','jeux','ext','images','videos','favoris','meteo'];
/* grille des Paramètres : 4 colonnes, comme dans Kodi */
const GRILLE=[{k:'fich'},{k:'ext',go:'ext'},{k:'info',go:'info'},{k:'journal'},{sec:0},{sec:1},{sec:2},{sec:3},{sec:4},{sec:6},{k:'profils'},{sec:5}];

class Tele{
  constructor(el,{auto=false}={}){
    this.el=el;this.reset();this.onkey=null;this.ondone=null;
    el.classList.add('tv');
    el.innerHTML='<div class="ecran"><div class="k-tete"></div><div class="k-corps"></div><div class="k-aide"></div><div class="k-voile"><div class="k-pop"><b></b><div class="col"><div class="scr"></div></div></div></div><div class="k-toast"></div><div class="mire"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    const q=s=>el.querySelector(s);
    this.d={tete:q('.k-tete'),corps:q('.k-corps'),aide:q('.k-aide'),voile:q('.k-voile'),pop:q('.k-pop'),toast:q('.k-toast'),mire:q('.mire')};
    this.dessine();
  }
  allume(ms=700){this.d.mire.classList.add('on');setTimeout(()=>this.d.mire.classList.remove('on'),ms)}
  reset(o={}){clearTimeout(this.tm);this.S={p:[{w:'home',i:0,h:-1}],n:1,v:{},l:o.en?1:0,pop:null,inst:{},src:null,cat:0};this.buts=[];this.gi=0;this.msg='';if(this.d)this.dessine()}
  get f(){return this.S.p[this.S.p.length-1]}
  T(a){return a[this.S.l]||a[0]}
  K(k){return this.T(KTXT[k])}
  val(x){return this.S.v[x.id]??x.v}
  /* réglages visibles d'une catégorie au niveau courant */
  vis(C){return C.s.filter(x=>x.n<=this.S.n)}
  actif(x){return !x.p||!KIDX[x.p[0]]||(this.val(KIDX[x.p[0]].x)==x.p[1])}
  cats(S){return S.c.filter(C=>this.vis(C).length)}
  /* fenêtres en liste */
  liste(w){
    const K=k=>({k,l:this.K(k)}),S=this.S,[a,b]=w.split(':');
    switch(a){
      case'ext':return{t:this.K('ext'),i:[{...K('mes'),go:'mes'},K('recent'),{...K('depot'),go:'depot'},K('zip'),K('rech')]};
      case'mes':return{t:this.K('mes'),i:Object.keys(S.inst).length?Object.keys(S.inst).map(id=>({k:id,l:EXTENSIONS.find(e=>e.id==id).n,go:'addon:'+id})):[{k:'-',l:this.K('aucun')}]};
      case'depot':return{t:this.K('depot'),i:Object.keys(CATS).map(c=>({k:c,l:CATS[c][S.l],go:'cat:'+c}))};
      case'cat':return{t:CATS[b][S.l],i:EXTENSIONS.filter(e=>e.c==b).sort((x,y)=>x.n.localeCompare(y.n)).map(e=>({k:e.id,l:e.n,r:S.inst[e.id]?'✓':'',go:'addon:'+e.id}))};
      case'addon':{const e=EXTENSIONS.find(e=>e.id==b);return{t:e.n,x:e.d,i:S.inst[b]?[K('lancer'),K('config'),K('maj')]:[{...K('installer'),do:()=>{S.inst[b]=1;this.toast(e.n+' · '+(S.l?'Add-on installed':'Extension installée'))}}]}}
      case'info':return{t:this.K('info'),i:[{k:'v',l:'Kodi',r:'21.3'},{k:'ip',l:S.l?'IP address':'Adresse IP',r:'192.168.1.23'},{k:'m',l:S.l?'Free memory':'Mémoire libre',r:'1240 Mo'}]};
      case'videos':return{t:this.K('videos'),i:[{...K('fichiers'),go:'fichiers'},K('playlists'),{k:'extv',l:this.K('extv')}]};
      case'fichiers':return{t:this.K('fichiers'),i:[...(S.srcok?[{k:'src',l:'Films',r:S.cat?this.K('films'):''}]:[]),{...K('ajout'),go:'source'}]};
      case'source':return{t:this.K('ajout').replace('…','').replace('...',''),i:[{k:'chemin',l:S.src||('<'+this.K('aucun')+'>')},{...K('parcourir'),go:'browse'},{...K('ok'),do:()=>{if(!S.src)return this.toast(S.l?'Choose a folder first':'Choisis d’abord un dossier');S.srcok=1;this.f.w='contenu';this.f.i=0}},{...K('annuler'),back:1}]};
      case'browse':return{t:this.K('parcourir'),i:[{k:'int',l:S.l?'Internal storage':'Mémoire interne',go:'dossiers'},{k:'usb',l:'USB',go:'dossiers'},{...K('smb'),go:'dossiers'}]};
      case'dossiers':return{t:'NAS',i:[{k:'films',l:'Films',go:'dossier'},{k:'series',l:'Séries',go:'dossier'},{k:'photos',l:'Photos',go:'dossier'}]};
      case'dossier':return{t:'NAS / Films',i:[{...K('ok'),do:()=>{S.src='smb://NAS/Films/';S.p.splice(-3)}},{...K('annuler'),back:1}]};
      case'contenu':return{t:this.K('contenu'),i:[{k:'categorie',l:this.K('categorie'),r:this.K(['aucun','films','series','clips'][S.cat]),do:()=>this.popup('contenu',this.K('categorie'),['aucun','films','series','clips'].map(k=>[this.K(k),this.K(k),k]),S.cat,n=>{S.cat=n})},{...K('ok'),do:()=>{S.p.pop();this.toast(S.l?'Scanning for movies…':'Recherche des films en cours…')}},{...K('annuler'),back:1}]};
    }
    return{t:this.K(a)||a,i:[{k:'-',l:S.l?'Empty':'Vide'}]};
  }
  popup(id,t,o,i,cb){this.S.pop={id,t,o,i:Math.max(0,i),cb}}
  toast(m){this.msg=m;const t=this.d.toast;t.textContent=m;t.classList.add('on');clearTimeout(this.tt);this.tt=setTimeout(()=>t.classList.remove('on'),2400)}
  ouvre(w){this.S.p.push({w,i:0})}
  setval(x,n){
    this.S.v[x.id]=n;
  }
  /* appui sur une touche : haut bas gauche droite ok retour accueil */
  touche(k,parAuto){
    const S=this.S,f=this.f;
    if(!parAuto&&this.auto)this.pause();
    if(k=='accueil'){S.pop=null;S.p=[{w:'home',i:0,h:-1}]}
    else if(S.pop){
      const P=S.pop,n=P.o.length;
      if(k=='haut')P.i=(P.i+n-1)%n;else if(k=='bas')P.i=(P.i+1)%n;
      else if(k=='retour')S.pop=null;
      else if(k=='ok'){S.pop=null;P.cb(P.i)}
    }
    else if(f.w=='home'){
      if(f.h>=0){
        if(k=='gauche')f.h=Math.max(0,f.h-1);else if(k=='droite')f.h=Math.min(2,f.h+1);
        else if(k=='bas'){f.h=-1;f.i=0}else if(k=='haut'){f.h=-1;f.i=MENU.length-1}
        else if(k=='ok'&&f.h==1)this.ouvre('settings');
      }else{
        if(k=='haut'){f.i?f.i--:f.h=0}else if(k=='bas'){f.i<MENU.length-1?f.i++:f.h=0}
        else if(k=='ok'){const m=MENU[f.i];this.ouvre(m)}
      }
    }
    else if(f.w=='settings'){
      if(k=='haut'&&f.i>3)f.i-=4;else if(k=='bas'&&f.i<8)f.i+=4;
      else if(k=='gauche'&&f.i%4)f.i--;else if(k=='droite'&&f.i%4<3)f.i++;
      else if(k=='retour')S.p.pop();
      else if(k=='ok'){const g=GRILLE[f.i];if(g.sec!=null)S.p.push({w:'sec',s:g.sec,z:0,c:0,i:0});else if(g.go)this.ouvre(g.go);else this.ouvre(g.k)}
    }
    else if(f.w=='sec'){
      const cs=this.cats(KSEC[f.s]),nc=cs.length;
      if(k=='retour'){f.z?f.z=0:S.p.pop()}
      else if(!f.z){
        if(k=='haut')f.c=(f.c+nc)%(nc+1);else if(k=='bas')f.c=(f.c+1)%(nc+1);
        else if(f.c==nc){if(k=='ok'){S.n=(S.n+1)%4;f.c=this.cats(KSEC[f.s]).length}}
        else if(k=='ok'||k=='droite'){const L=this.vis(cs[f.c]);f.z=1;f.i=Math.max(0,L.findIndex(x=>this.actif(x)))}
      }else{
        const L=this.vis(cs[f.c]),x=L[f.i];
        const av=d=>{let j=f.i;for(let t=0;t<L.length;t++){j=(j+d+L.length)%L.length;if(this.actif(L[j])){f.i=j;return}}};
        const r=x.t=='r'?x.o.length:0;
        if(k=='haut')av(-1);else if(k=='bas')av(1);
        else if(r&&(k=='droite'||k=='ok'))this.setval(x,Math.min(r-1,this.val(x)+1));
        else if(r&&k=='gauche')this.setval(x,Math.max(0,this.val(x)-1));
        else if(k=='gauche')f.z=0;
        else if(k=='ok'){
          if(x.t=='b')this.setval(x,this.val(x)?0:1);
          else if(x.t=='l')this.popup(x.id,this.T(x.l),this.opts(x),this.val(x),n=>{
            if(x.id=='locale.language'&&n==1)return this.popup('langue+',this.K('get'),['Dutch','English (US)','French','German','Italian','Portuguese','Spanish'].map(a=>[a,a]),0,m=>{if(m==2){S.l=0;S.fr=1;this.toast('Kodi est en français !')}});
            this.setval(x,n)});
          else if(x.t=='x')this.toast(S.l?'The on-screen keyboard opens here':'Le clavier s’ouvre ici pour taper');
          else this.toast(S.l?'This button opens a window':'Ce bouton ouvre une fenêtre');
          S.vu=x.id;
        }
      }
    }
    else{
      const L=this.liste(f.w).i,n=L.length;
      if(k=='haut')f.i=(f.i+n-1)%n;else if(k=='bas')f.i=(f.i+1)%n;
      else if(k=='retour'||k=='gauche')S.p.pop();
      else if(k=='ok'){const it=L[f.i];if(it.do)it.do();else if(it.back)S.p.pop();else if(it.go)this.ouvre(it.go)}
    }
    this.flash=k;this.dessine();this.onkey&&this.onkey(k,parAuto);
    this.verifie();
  }
  opts(x){return x.id=='locale.language'?[[this.S.fr?'French':'English'],[this.K('get')]].map(a=>[a[0],a[0]]):x.o}
  /* --- pilote automatique --- */
  vers(buts){
    /* ajoute les réglages parents nécessaires et développe les installations */
    const r=[];
    const add=b=>{
      if(b.inst){const e=EXTENSIONS.find(e=>e.id==b.inst);r.push({pick:[['home','param'],['settings','ext'],['ext','depot'],['depot',e.c],['cat:'+e.c,e.id],['addon:'+e.id,'installer']],fini:()=>this.S.inst[e.id]});return}
      if(b.set){const p=KIDX[b.set].x.p;if(p&&KIDX[p[0]])add({set:p[0],v:p[1]})}
      r.push(b);
    };
    buts.forEach(add);this.buts=r;this.gi=0;this.pi=0;this.fait=false;this.S.vu=null;this.dessine();
  }
  atteint(b){
    if(b.pick)return b.fini?!!b.fini():(this.S.cat==1&&this.f.w=='fichiers');
    if(b.v2)return !!this.S.fr;
    const x=KIDX[b.set].x;
    if(this.S.pop)return false;
    const f=this.f,K=KIDX[b.set];
    const dessus=f.w=='sec'&&f.s==K.si&&f.z==1&&this.vis(this.cats(KSEC[f.s])[f.c])[f.i]===x;
    if(b.v==null)return b.voir?dessus:this.S.vu==x.id;
    return this.val(x)==b.v&&(dessus||b.passe);
  }
  verifie(){
    while(this.gi<this.buts.length&&this.atteint(this.buts[this.gi])){this.gi++;this.pi=0}
    if(this.buts.length&&this.gi>=this.buts.length&&!this.fait){this.fait=true;this.pause();this.ondone&&this.ondone()}
  }
  suivante(){
    const b=this.buts[this.gi];if(!b)return null;
    const S=this.S,f=this.f,P=S.pop;
    const vl=(i,j,n)=>{if(i==j)return'ok';const bas=(j-i+n)%n,haut=(i-j+n)%n;return bas<=haut?'bas':'haut'};
    if(b.pick){
      const cur=P?'pop':f.w;
      let j=b.pick.findIndex((e,n)=>n>=(this.pi||0)&&e[0]==cur);
      if(cur=='source')j=b.pick.findIndex(e=>e[0]=='source'&&e[1]==(S.src?'ok':'parcourir'));
      if(cur=='contenu')j=b.pick.findIndex(e=>e[0]=='contenu'&&e[1]==(S.cat==1?'ok':'categorie'));
      if(j<0)j=b.pick.findIndex(e=>e[0]==cur);
      if(j<0)return'retour';
      const k=b.pick[j][1];
      if(cur=='home')return k=='param'?this.versParam(f):this.versMenu(f,MENU.indexOf(k));
      if(cur=='settings')return this.grille(f,GRILLE.findIndex(g=>g.k==k));
      if(cur=='pop')return vl(P.i,P.o.findIndex(o=>o[2]==k),P.o.length);
      const L=this.liste(f.w).i;return vl(f.i,L.findIndex(i=>i.k==k),L.length);
    }
    const {si,x,C}=KIDX[b.set];
    if(!this.actif(x)&&this.gi>0){this.gi--;return this.suivante()}
    if(P){
      if(P.id==x.id)return b.v==null?'retour':vl(P.i,b.v,P.o.length);
      if(P.id=='langue+')return vl(P.i,P.o.findIndex(o=>o[0]==b.v2),P.o.length);
      return'retour';
    }
    if(f.w=='home')return this.versParam(f);
    if(f.w=='settings')return this.grille(f,GRILLE.findIndex(g=>g.sec==si));
    if(f.w!='sec'||f.s!=si)return'retour';
    const cs=this.cats(KSEC[si]),nc=cs.length;
    if(S.n<x.n){if(f.z)return'gauche'==this.gaucheOk(f)?'gauche':'retour';return vl(f.c,nc,nc+1)}
    const ci=cs.indexOf(C);
    if(f.z&&f.c!=ci)return this.gaucheOk(f);
    if(!f.z)return f.c==ci?'droite':vl(f.c,ci,nc+1)=='ok'?'droite':vl(f.c,ci,nc+1);
    const L=this.vis(C),j=L.indexOf(x);
    if(f.i!=j){ /* plus court chemin parmi les réglages actifs */
      const A=L.filter(y=>this.actif(y)),a=A.indexOf(L[f.i]),z=A.indexOf(x);if(z<0)return'retour';return vl(a,z,A.length)}
    if(x.t=='r'&&b.v!=null)return this.val(x)<b.v?'droite':'gauche';
    return'ok';
  }
  gaucheOk(f){const x=this.vis(this.cats(KSEC[f.s])[f.c])[f.i];return x&&x.t=='r'?'retour':'gauche'}
  versParam(f){return f.h<0?(f.i>MENU.length/2?'bas':'haut'):f.h==1?'ok':f.h<1?'droite':'gauche'}
  versMenu(f,j){if(f.h>=0)return j>MENU.length/2?'haut':'bas';return f.i==j?'ok':f.i<j?'bas':'haut'}
  grille(f,j){const a=f.i>>2,b=j>>2;return a<b?'bas':a>b?'haut':f.i%4<j%4?'droite':f.i%4>j%4?'gauche':'ok'}
  joue(){
    if(this.auto||!this.buts.length||this.fait)return;this.auto=true;this.derniere=null;
    const pas=()=>{
      if(!this.auto||!this.el.isConnected){this.auto=false;return}
      const k=this.suivante();if(!k){this.pause();return}
      const rep=k==this.derniere&&k!='ok';this.derniere=k;
      this.touche(k,true);
      if(this.auto){const n=this.suivante();this.tm=setTimeout(pas,n==k&&k!='ok'?(rep?190:330):n=='ok'?720:760)}
    };
    this.tm=setTimeout(pas,450);
  }
  pause(){this.auto=false;clearTimeout(this.tm);this.onpause&&this.onpause()}
  /* --- dessin --- */
  col(box,html,foc){
    const s=box.querySelector('.scr');
    if(s._h!==html){s.innerHTML=html;s._h=html}
    let F=null;s.querySelectorAll('.f').forEach(e=>e.classList.remove('f'));
    if(foc!=null){F=s.querySelector('[data-i="'+foc+'"]');F&&F.classList.add('f')}
    const H=box.clientHeight,tot=s.scrollHeight;
    let y=0;if(F&&tot>H){y=F.offsetTop-(H-F.offsetHeight)/2;y=Math.max(0,Math.min(y,tot-H))}
    s.style.transform='translateY('+(-y)+'px)';
  }
  valeur(x){
    const v=this.val(x);
    if(x.t=='b')return'<i class="inter'+(v?' on':'')+'"></i>';
    if(x.id=='locale.language')return esc(this.opts(x)[0][0]);
    if(x.t=='l'||x.t=='r')return esc(v<0||!x.o[v]?'':this.T(x.o[v]));
    if(x.t=='x')return esc(x.d||'');return'›';
  }
  dessine(){
    if(!this.d)return;const S=this.S,f=this.f,D=this.d;
    const gab=f.w=='home'?'home':f.w=='settings'?'grille':f.w=='sec'?'sec':'liste';
    if(D.corps._g!==gab){
      D.corps._g=gab;D.corps.className='k-corps g-'+gab;
      D.corps.innerHTML=gab=='home'?'<div class="k-gauche"><div class="k-haut"></div><div class="col"><div class="scr"></div></div></div><div class="k-droite"></div>'
        :gab=='grille'?'<div class="k-gr"></div>'
        :gab=='sec'?'<div class="col c1"><div class="scr"></div></div><div class="col c2"><div class="scr"></div></div>'
        :'<div class="k-info"></div><div class="col"><div class="scr"></div></div>';
    }
    let titre='',aide='';
    const li=(i,l,r='',c='')=>`<div class="li ${c}" data-i="${i}"><span>${esc(l)}</span>${r?`<em>${r}</em>`:''}</div>`;
    if(gab=='home'){
      titre='';D.corps.querySelector('.k-haut').innerHTML=HAUT.map((h,i)=>`<i class="${f.h==i?'f':''}">${KICO[h]}</i>`).join('');
      this.col(D.corps.querySelector('.col'),MENU.map((m,i)=>li(i,this.K(m))).join(''),f.h<0?f.i:null);
      const k=f.h<0?MENU[f.i]:HAUT[f.h];
      D.corps.querySelector('.k-droite').innerHTML=`<b>${esc(this.K(k))}</b><div class="aff"><i></i><i></i><i></i><i></i><i></i><i></i></div>`;
    }else if(gab=='grille'){
      titre=this.K('param');
      D.corps.querySelector('.k-gr').innerHTML=GRILLE.map((g,i)=>`<div class="${f.i==i?'f':''}">${KICO[g.k||KSEC[g.sec].id]||''}<span>${esc(g.k?this.K(g.k):this.T(KSEC[g.sec].l))}</span></div>`).join('');
    }else if(gab=='sec'){
      const Se=KSEC[f.s],cs=this.cats(Se),n=cs.length;f.c=Math.min(f.c,n);
      titre=this.K('param')+' / '+this.T(Se.l);
      this.col(D.corps.querySelector('.c1'),cs.map((c,i)=>li(i,this.T(c.l),'',f.z&&f.c==i?'act':'')).join('')+li(n,'⚙ '+this.K(NIV[S.n]),'','niv'),f.z?null:f.c);
      D.corps.classList.toggle('z1',!!f.z);
      if(f.c<n){
        const L=this.vis(cs[f.c]);let g0='';
        this.col(D.corps.querySelector('.c2'),L.map((x,i)=>{let h='';const g=x.g?this.T(x.g):'';if(g&&g!=g0){h=`<div class="gr">${esc(g)}</div>`}g0=g;return h+li(i,this.T(x.l),this.valeur(x),this.actif(x)?'':'off')}).join(''),f.z?f.i:null);
        if(f.z&&L[f.i]&&!S.l)aide=L[f.i].h||'';
      }else this.col(D.corps.querySelector('.c2'),`<div class="gr">${S.l?'Settings level':'Niveau de réglages'}</div>`+NIV.map((k,i)=>li(i,this.K(k),i==S.n?'✓':'')).join(''),S.n);
    }else{
      const L=this.liste(f.w);titre=L.t;f.i=Math.min(f.i,L.i.length-1);
      D.corps.querySelector('.k-info').textContent=L.x||'';
      this.col(D.corps.querySelector('.col'),L.i.map((x,i)=>li(i,x.l,esc(x.r||''))).join(''),f.i);
    }
    D.tete.innerHTML=`<b>${esc(titre)}</b><span>${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</span>`;
    D.aide.textContent=aide;D.aide.classList.toggle('on',!!aide);
    D.voile.classList.toggle('on',!!S.pop);
    if(S.pop){D.pop.querySelector('b').textContent=S.pop.t;this.col(D.pop.querySelector('.col'),S.pop.o.map((o,i)=>li(i,this.T(o))).join(''),S.pop.i)}
  }
}
const _s=(p)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const KICO={
 alim:_s('<path d="M12 3v8M7 6a8 8 0 1 0 10 0"/>'),param:_s('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>'),rech:_s('<circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/>'),
 fich:_s('<path d="M3 6h6l2 2h10v11H3z"/>'),ext:_s('<path d="M4 8h5a2 2 0 1 1 4 0h5v5a2 2 0 1 0 0 4v3H4z"/>'),info:_s('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>'),journal:_s('<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>'),
 player:_s('<path d="M7 4v16l13-8z"/>'),media:_s('<path d="M4 5h16v14H4zM8 5v14M16 5v14M4 12h16"/>'),pvr:_s('<path d="M4 8h16v11H4zM8 3l4 5 4-5"/>'),services:_s('<circle cx="12" cy="18" r="1.5"/><path d="M8 14a6 6 0 0 1 8 0M5 10.500a10 10 0 0 1 14 0"/>'),
 games:_s('<path d="M7 8h10a5 5 0 0 1 4 8c-2 2-4-1-5-2H8c-1 1-3 4-5 2a5 5 0 0 1 4-8zM8 10v3M6.500 11.500h3"/>'),interface:_s('<path d="M4 5h16v11H4zM9 20h6"/>'),profils:_s('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),system:_s('<path d="M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>')
};
