// Règles de Grande Marée, partagées entre le jeu et le fabricant de niveaux.
// Niveau : w,h ; g = hauteurs (0 = mer) ; d = portes [x,z,sens,couleur,rangs] ; b = bateaux [x,z,couleur,besoin]
// p = dalles [x,z,besoin] ; q = grilles [x,z] (fermées tant que la dalle n'a pas son compte) ; m = [instant, niveau de la mer] ; n = cases d'algues (pas de panneau) ; t = panneaux disponibles
// Panneaux : f flèche · e échelle · s saut · p partage · u parapluie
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
    if(s){if(s.k==='f')d=s.d;else if(s.k==='p'){this.tog[c]=(this.tog[c]||0)+1;d=(d+(this.tog[c]&1?3:1))&3}else if(s.k==='e')ech=true;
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
const M={Sim,jouer,DX,DZ};
if(typeof module!=='undefined')module.exports=M;else R.G=M;
})(this);
