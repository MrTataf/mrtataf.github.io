// Règles de Grande Marée, partagées entre le jeu et le fabricant de niveaux.
// Niveau : w,h ; g = hauteurs (0 = mer) ; d = portes [x,z,sens,couleur,rangs] ; b = bateaux [x,z,couleur,besoin]
// p = dalles [x,z,besoin] ; q = grilles [x,z] (fermées tant que la dalle n'a pas son compte) ; m = [instant, niveau de la mer] ; n = cases d'algues (pas de panneau) ; t = panneaux disponibles
// Panneaux : f flèche · e échelle · s saut · p partage (d : 0 haut-bas, 1 gauche-droite ; un rang sur deux de chaque côté) · u parapluie
(function(R){
const DX=[0,1,0,-1],DZ=[-1,0,1,0];
class Sim{
  constructor(L,signes,opt={}){this.L=L;this.o=opt;this.s=signes||{};this.t=0;this.mer=0;this.rangs=[];this.ouvert=false;this.presse=0;this.tog={};this.sorti=L.d.map(()=>0);this.eau=0;this.sauves=L.b.map(()=>0);this.perdus=0;this.evt=[];
    const n=L.w*L.h;this.sp=new Int8Array(n);// 1 porte 2 bateau 3 dalle 4 grille
    this.ib=new Int8Array(n);for(const q of L.d)this.sp[q[1]*L.w+q[0]]=1;L.b.forEach((q,i)=>{this.sp[q[1]*L.w+q[0]]=2;this.ib[q[1]*L.w+q[0]]=i});if(L.p)this.sp[L.p[1]*L.w+L.p[0]]=3;for(const q of L.q||[])this.sp[q[1]*L.w+q[0]]=4;
    this.total=L.d.reduce((a,q)=>a+(opt.rangs||q[4]),0);this.dernier=Math.max(...L.d.map(q=>opt.rangs||q[4]))}
  // hauteur utile : -1 mur infranchissable, 0 eau
  H(x,z){const L=this.L;if(x<0||z<0||x>=L.w||z>=L.h)return 0;const c=z*L.w+x,h=L.g[c];if(this.sp[c]===1)return 99;if(this.sp[c]===4&&!this.ouvert)return 98;return h<=this.mer?0:h}
  bat(x,z){const L=this.L;return x>=0&&z>=0&&x<L.w&&z<L.h&&this.sp[z*L.w+x]===2?this.ib[z*L.w+x]:-1}
  seg(r,k,x,z,h,dur,fin=0,b=-1){r.pk=r.k?{k:r.k,x0:r.x0,h0:r.h0,z0:r.z0,x:r.x,h:r.h,z:r.z,t0:r.t0,dur:r.dur,d:r.dd}:null;r.x0=r.x;r.z0=r.z;r.h0=r.h;r.x=x;r.z=z;r.h=h;r.k=k;r.t0=this.t;r.dur=dur;r.fin=fin;r.b=b;r.dd=r.d}
  chute(a,b){return a-b>2?2:1}
  vers(r,x,z,k,dur){// arrivée sur une case : bateau, eau ou sol
    const b=this.bat(x,z);if(b>=0){const ok=this.L.b[b][2]===r.c;this.seg(r,k,x,z,ok?this.mer+.6:this.mer,dur,ok?2:1,b);return}
    const h=this.H(x,z);this.seg(r,k,x,z,h||this.mer,dur,h?0:1)}
  marche(r,d,ech){const x=r.x+DX[d],z=r.z+DZ[d];r.d=d;if(this.bat(x,z)>=0){this.vers(r,x,z,1,this.chute(r.h,this.mer));return true}
    const h=this.H(x,z);if(h>r.h){if(!ech||h>90)return false;this.seg(r,2,x,z,h,1+Math.ceil((h-r.h)/2));return true}
    this.vers(r,x,z,h===r.h?0.5:1,h===r.h?1:this.chute(r.h,h));return true}
  decide(r){const L=this.L,c=r.z*L.w+r.x,s=this.s[c];let d=r.d,ech=false;
    if(!s&&this.o.sonde&&this.sp[c]===0&&!this.o.vu[c]){this.stop=[c,d];return}
    if(s){if(s.k==='f')d=s.d;else if(s.k==='p'){this.tog[c]=(this.tog[c]||0)+1;d=((s.d&1)+(this.tog[c]&1?0:2))&3}else if(s.k==='e')ech=true;
      else if(s.k==='s'){const x1=r.x+DX[d],z1=r.z+DZ[d],x2=x1+DX[d],z2=z1+DZ[d],hm=this.H(x1,z1),hl=this.H(x2,z2);
        if(hm<=r.h+1){if(hl<=r.h+1){this.vers(r,x2,z2,3,2);return}this.vers(r,x1,z1,3,1);return}}
      else if(s.k==='u'){let k=1,x=r.x+DX[d],z=r.z+DZ[d];if(this.H(x,z)<=r.h){for(;;k++){const a=r.h-(k-1);x=r.x+DX[d]*k;z=r.z+DZ[d]*k;const h=this.H(x,z);
            if(h>a){this.vers(r,x-DX[d],z-DZ[d],4,k);return}
            if(this.bat(x,z)>=0||a<=this.mer||h===a){this.vers(r,x,z,4,k);return}}}}}
    if(this.marche(r,d,ech))return;if(this.marche(r,(d+2)&3,ech))return;this.seg(r,7,r.x,r.z,r.h,1)}
  fin(r){r.mort=true;if(r.fin===2){this.sauves[r.b]++;this.evt.push(['b',r])}else{this.perdus++;this.evt.push(['p',r])}}
  tic(){const L=this.L;this.t++;const t=this.t;
    if(L.m&&t===L.m[0]){this.mer=L.m[1];this.evt.push(['m'])}
    for(const r of this.rangs){if(r.mort)continue;if(r.t0+r.dur>t)continue;
      if(r.fin){this.fin(r);continue}
      const h=this.H(r.x,r.z);if(!h){r.fin=1;r.noye=true;this.fin(r);continue}
      const c=r.z*L.w+r.x;if(this.sp[c]===3&&r.k!==7){this.presse++;if(this.presse===L.p[2]){this.ouvert=true;this.evt.push(['o'])}}
      if(this.o.boucle){const k=c*4+r.d;r.v=r.v||{};r.v[k]=(r.v[k]||0)+1;if(r.v[k]>this.o.boucle){this.perdus++;return}}
      this.decide(r);if(this.stop)return}
    for(let i=0;i<L.d.length;i++){const q=L.d[i],n=this.o.rangs||q[4];if(this.sorti[i]<n){const h=L.g[q[1]*L.w+q[0]];const r={n:this.rangs.length,x:q[0],z:q[1],h,d:q[2],c:q[3],porte:i,ne:t};this.rangs.push(r);this.sorti[i]++;if(!this.marche(r,q[2],false))this.seg(r,7,r.x,r.z,r.h,1)}}
  }
  get fini(){return this.t>=this.dernier&&this.rangs.every(r=>r.mort)||this.t>this.dernier+160}
  get gagne(){return this.L.b.every((b,i)=>this.sauves[i]>=b[3])}
}
// joue tout le niveau d'un coup
function jouer(L,s){const S=new Sim(L,s);while(!S.fini)S.tic();const sv=S.sauves.reduce((a,b)=>a+b,0);return{ok:S.gagne,tous:sv===S.total,sv,t:S.t,S}}
// chemin d'un bateau vers le large, par l'eau seulement ; mur(x,z) dit si une case du décor est prise. Rend une ligne adoucie, ou null s'il est enfermé.
const LARGE=36;
function route(L,i,mur){const A=trace(L,i,mur,0),B=A&&trace(L,i,mur,1);return B&&frotte(L,B,L.b[i][4])<frotte(L,A,L.b[i][4])-.02?B:A}
// de combien la coque mord sur un mur pendant la sortie
function frotte(L,P,d){let m=0;for(let s=0;s<L.w+L.h;s+=.08){const[x,z,y]=cap(P,s,d);for(let u=-.86;u<=.7;u+=.12){const w=u<-.3?.4*Math.sqrt(Math.max(0,1-((-u-.3)/.6)**2)):.38;for(const c of[-w,w]){const a=x+Math.cos(y)*c+Math.sin(y)*u,b=z-Math.sin(y)*c+Math.cos(y)*u,q=Math.round(a),r=Math.round(b);if(q>=0&&r>=0&&q<L.w&&r<L.h&&L.g[r*L.w+q]>0)m=Math.max(m,Math.min(.5-Math.abs(a-q),.5-Math.abs(b-r)))}}}return m}
// devant : 1 pour avancer d'une case avant de tourner
function trace(L,i,mur,devant){const m=LARGE,w=L.w+2*m,h=L.h+2*m,b=L.b[i],dur=new Uint8Array(w*h),pres=new Float32Array(w*h);
  for(let z=0;z<h;z++)for(let x=0;x<w;x++){const a=x-m,c=z-m,d=a>=0&&c>=0&&a<L.w&&c<L.h;if(d?L.g[c*L.w+a]>0:mur&&mur(a,c))dur[z*w+x]=1}
  for(let z=1;z<h-1;z++)for(let x=1;x<w-1;x++)if(dur[z*w+x])for(let a=-1;a<2;a++)for(let c=-1;c<2;c++)pres[(z+c)*w+x+a]=1.2;
  L.b.forEach((q,k)=>{if(k!==i)for(const e of[0,1])pres[(q[1]+DZ[q[4]]*e+m)*w+q[0]+DX[q[4]]*e+m]+=9});
  const n=w*h*4,co=new Float64Array(n).fill(1e9),de=new Int32Array(n).fill(-1),pile=[];const met=(v,k)=>{let j=pile.length;pile.push([v,k]);while(j){const p=j-1>>1;if(pile[p][0]<=pile[j][0])break;[pile[p],pile[j]]=[pile[j],pile[p]];j=p}},ote=()=>{const r=pile[0],f=pile.pop();if(pile.length){pile[0]=f;let j=0;for(;;){let a=2*j+1;if(a>=pile.length)break;if(a+1<pile.length&&pile[a+1][0]<pile[a][0])a++;if(pile[j][0]<=pile[a][0])break;[pile[a],pile[j]]=[pile[j],pile[a]];j=a}}return r};
  const s=((b[1]+m)*w+b[0]+m)*4+b[4];co[s]=0;met(0,s);let fin=-1;
  while(pile.length){const[v,k]=ote();if(v>co[k])continue;const c=k>>2,d=k&3,x=c%w,z=c/w|0;if(!x||!z||x===w-1||z===h-1){fin=k;break}
    for(let e=0;e<4;e++){if(devant&&k===s&&e!==d)continue;const t=(z+DZ[e])*w+x+DX[e];if(dur[t])continue;const r=e===d?0:(e^d)===2?6:1.6,q=v+1+pres[t]+r,l=t*4+e;if(q<co[l]){co[l]=q;de[l]=k;met(q,l)}}}
  if(fin<0)return null;let P=[];for(let k=fin;k>=0;k=de[k])P.push([(k>>2)%w-m,((k>>2)/w|0)-m]);P.reverse();P[0]=[b[0]+DX[b[4]]*.2,b[1]+DZ[b[4]]*.2];
  for(let t=0;t<2;t++){const Q=[P[0]];for(let j=0;j<P.length-1;j++){const[a,c]=P[j],[d,e]=P[j+1];if(j)Q.push([a*.75+d*.25,c*.75+e*.25]);if(j<P.length-2)Q.push([a*.25+d*.75,c*.25+e*.75])}Q.push(P[P.length-1]);P=Q}
  let l=0;P[0].push(0);for(let j=1;j<P.length;j++){l+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);P[j].push(l)}return P}
// point à la distance s ; avant le départ on prolonge vers l'arrière, après la fin on file tout droit
function surRoute(P,s,d){if(s<=0)return[P[0][0]+DX[d]*s,P[0][1]+DZ[d]*s];let a=0,b=P.length-1;while(b-a>1){const c=a+b>>1;P[c][2]<=s?a=c:b=c}const p=P[a],q=P[b],u=(s-p[2])/Math.max(1e-6,q[2]-p[2]);return[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u]}
// position et cap : l'avant et l'arrière du bateau suivent tous les deux le chemin
function cap(P,s,d){const a=surRoute(P,s+.45,d),r=surRoute(P,s-.45,d);return[(a[0]+r[0])/2,(a[1]+r[1])/2,Math.atan2(r[0]-a[0],r[1]-a[1])]}
const allure=t=>t<=0?0:.68*(Math.exp(.55*t)-1);
// départs décalés quand deux bateaux se gêneraient
function departs(L,R){const T=[];R.forEach((P,i)=>{let r=0;if(P)for(;r<6;r+=.6){let gene=false;for(let k=0;k<i&&!gene;k++)for(let t=0;t<9;t+=.12){const a=cap(P,allure(t-r),L.b[i][4]),b=R[k]?cap(R[k],allure(t-T[k]),L.b[k][4]):[L.b[k][0],L.b[k][1]];if(t>.3&&Math.hypot(a[0]-b[0],a[1]-b[1])<1.05&&(allure(t-r)>.2||allure(t-T[k])>.2)){gene=true;break}}if(!gene)break}T.push(r)});return T}
const M={Sim,jouer,DX,DZ,route,cap,allure,departs,frotte};
if(typeof module!=='undefined')module.exports=M;else R.G=M;
})(this);
