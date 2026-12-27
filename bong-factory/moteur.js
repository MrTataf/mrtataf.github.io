// Règles du jeu, partagées entre le jeu et le fabricant de niveaux.
// Pièce : {k,x,y,s,v,l,g}  k=type s=état v=paramètre l=longueur g=engrenage lié
// R aiguillage · T trappe · C tapis · F trieur · S emplacement · G roue · X rampe fixe · P peinture · B bouton · D porte · V emplacement libre (construction) · M calcul (v = 2, 3 : multiplie ; -2 : une sur deux ; -10 : les dix premières)
(function(r){
const TOUCH='RTCFS', N=6;
function lire(a){return {w:a[0],h:a[1],src:a[2],tk:a[3],sol:a[5],max:a[6],direct:a[7]||[],plan:a[8],tray:a[9],p:a[4].map(q=>({k:q[0],x:q[1],y:q[2],s:q[3],v:q[4]||0,l:q[5]||1,g:q[6]||0}))}}
function carte(L){const o=new Int16Array(L.w*L.h).fill(-1);L.p.forEach((p,i)=>{for(let j=0;j<p.l;j++)o[p.y*L.w+p.x+j]=i});return o}
// où part une bille de couleur c : décalage de colonne (null = roue, une sur deux)
function sortie(p,s,x,c){switch(p.k){
  case'R':case'X':return s?1:-1;
  case'T':return s?(p.v?1:-1):0;
  case'C':return s?p.x+p.l-x:p.x-1-x;
  case'F':return c===p.v?0:(s?1:-1);
  case'S':return s===0?0:s===1?-1:1;
  case'G':return null;}
  return 0}
function sim(L,o,st,vu){const {w,h,p}=L;let ouvert=false,f,bloque;const db=p.find(q=>q.k==='B');
  for(let tour=0;tour<2;tour++){f=new Int32Array(w*(h+1)*N);bloque=0;let presse=0;
    for(const [x,m] of L.src)for(const [c,n] of m)f[x*N+c]+=n;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=o[y*w+x],b=(y*w+x)*N,d=((y+1)*w+x)*N;
      for(let c=0;c<N;c++){const n=f[b+c];if(!n)continue;
        if(i<0){f[d+c]+=n;continue}
        const q=p[i];if(vu)vu[i]|=1<<c;
        if(q.k==='D'&&!ouvert){bloque+=n;continue}
        if(q.k==='B')presse+=n;
        if(q.k==='P'){f[d+q.v]+=n;continue}
        if(q.k==='M'){f[d+c]+=q.v>0?n*q.v:q.v===-2?(n+1)>>1:Math.max(0,n+q.v);continue}
        const e=sortie(q,st[i],x,c);
        if(e===null){const g=(n+1)>>1;f[d-N+c]+=g;f[d+N+c]+=n-g}else f[d+e*N+c]+=n}}
    if(ouvert||!db||presse<db.v)break;ouvert=true}
  return {bas:f.subarray(h*w*N),bloque}}
// résultat d'un réglage : 0 = perdu, sinon 1 à 3 étoiles selon les billes sauvées
function etoiles(L,total){const m=L.tk.reduce((a,t)=>a+t[2],0);return total>=L.max?3:total>=(m+L.max)/2?2:1}
function note(L,o,st){const r=sim(L,o,st);let t=0;for(const[x,c,n,l=1]of L.tk){let v=0;for(let j=x;j<x+l;j++){for(let k=0;k<N;k++)if(k!==c&&r.bas[j*N+k])return{e:0,t:0};v+=r.bas[j*N+c]}if(v<n)return{e:0,t:0};t+=v}return{e:etoiles(L,t),t}}
// ce qui bouge quand on touche la pièce i
function touche(L,st,i){const g=L.p[i].g,r=st.slice();L.p.forEach((q,j)=>{if(j===i||(g&&q.g===g))r[j]=q.k==='S'?(r[j]+1)%3:1-r[j]});return r}
const M={TOUCH,N,lire,carte,sortie,sim,note,etoiles,touche};
if(typeof module!=='undefined')module.exports=M;else r.M=M;
})(this);
