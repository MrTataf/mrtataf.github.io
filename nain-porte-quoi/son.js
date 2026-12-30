// Tous les sons et la musique sont fabriqués par le jeu.
let A,M,mus,fx,rev,bb,prochain=0,etat={mus:true,son:true,monde:0,force:0,boss:0};
const hz=n=>440*2**((n-69)/12);
// un air par monde : tempo, gamme, trois parties de 8 mesures, timbres. La mélodie garde son thème mais change à chaque passage.
const AIRS=[
 {t:104,g:[0,2,4,5,7,9,11],p:['C Am F G C Em F G','F C Dm Am F C G G','Am Em F C Dm Am F G'],ti:['pince','flute','vibra']},
 {t:94,g:[2,4,6,7,9,11,1],p:['D Bm G A D F#m G A','G D Em Bm G D A A','Bm F#m G D Em D G A'],ti:['vibra','pince','flute']},
 {t:84,g:[0,2,4,5,7,9,11],p:['Am F C G Am F C G','F G Em Am F G C C','Dm Am F C Dm F G G'],ti:['flute','vibra','boite']},
 {t:108,g:[5,7,9,10,0,2,4],p:['Dm Bb F C Dm Bb F C','Bb F Gm Dm Bb F C C','F C Dm Am Bb F Gm C'],ti:['accordeon','pince','flute']},
 {t:80,g:[7,9,11,0,2,4,6],p:['Em C G D Em C G D','C G Am Em C G D D','Am Em C G Am C D D'],ti:['vibra','boite','flute']},
 {t:96,g:[7,9,11,0,2,4,6],p:['G Em C D G Bm C D','C G Am Em C G D D','Em Bm C G Am G C D'],ti:['boite','vibra','flute']}];
const BOSS_={t:126,g:[9,11,0,2,4,5,8],p:['Am Am F E Am C F E','Dm Am Dm E Dm Am F E','Am F Dm E Am F Dm E'],ti:['accordeon','pince','accordeon']};
const NOTES={C:0,'C#':1,D:2,E:4,F:5,'F#':6,G:7,A:9,Bb:10,B:11};
const accord=n=>{const m=n.endsWith('m'),r=NOTES[m?n.slice(0,-1):n],b=r>7?r+36:r+48;const v=[0,m?3:4,7].map(k=>{let q=r+k;while(q<57)q+=12;while(q>=69)q-=12;return q}).sort((a,b)=>a-b);return{b:b-12<33?b:b-12,v,pc:v.map(q=>q%12)}};
const RY=[[0,3,4,6],[0,2,4],[0,4,5,6],[2,3,4],[0,1,2,4,6],[0,6],[0,2,3,4,7],[4,6]],FORME=[0,0,1,3,2,0,1,2,3,1,0,2,2,3];
let mes=0,pt=null,theme={},haut=74;
// une phrase : les notes fortes tombent sur l'accord, les autres se promènent dans la gamme
function phrase(X,a,rang,ry){const l=[];for(const k of ry){const fort=k%4===0;let m=null,d=99;const cible=haut+(Math.random()-.5)*(fort?9:6);for(let q=67;q<=86;q++){const pc=q%12;if(!(fort?a.pc:X.g).includes(pc))continue;const e=Math.abs(q-cible)+(q===haut?2.5:0)+Math.random()*1.5;if(e<d){d=e;m=q}}haut=haut*.35+m*.65+(76-m)*.14;l.push([k,m])}return l}
export function demarre(){if(A){if(A.state!=='running')A.resume();return}
  try{A=new(self.AudioContext||self.webkitAudioContext)({latencyHint:.1})}catch(e){return}
  const c=A.createDynamicsCompressor();c.threshold.value=-15;c.connect(A.destination);M=A.createGain();M.gain.value=.85;M.connect(c);
  const ir=A.createBuffer(2,A.sampleRate*1.5,A.sampleRate);for(let k=0;k<2;k++){const x=ir.getChannelData(k);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3)}rev=A.createConvolver();rev.buffer=ir;const rg=A.createGain();rg.gain.value=.4;rev.connect(rg);rg.connect(M);
  mus=A.createGain();fx=A.createGain();mus.connect(M);fx.connect(M);const s=A.createGain();s.gain.value=.4;mus.connect(s);s.connect(rev);const s2=A.createGain();s2.gain.value=.2;fx.connect(s2);s2.connect(rev);
  bb=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const x=bb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;regle({});fetch('voix.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>A.decodeAudioData(b)).then(b=>{bv=b}).catch(()=>{});prochain=A.currentTime+.1;setInterval(bat,90)}
export function regle(o){if(o.monde!=null&&o.monde!==etat.monde||o.boss!=null&&o.boss!==etat.boss)mes=0;Object.assign(etat,o);if(!A)return;const t=A.currentTime;mus.gain.setTargetAtTime(etat.mus?.42:0,t,.15);fx.gain.setTargetAtTime(etat.son?.75:0,t,.05)}
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume()});
function note(d,n,t,o){const g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.f||3000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v,t+(o.a||.004));if(o.tenu)g.gain.setValueAtTime(o.v,t+o.d*.7);g.gain.exponentialRampToValueAtTime(.0004,t+o.d);f.connect(g);g.connect(d);for(const[ty,m,v,g2]of o.o){const q=A.createOscillator(),k=A.createGain();q.type=ty;q.frequency.setValueAtTime(hz(n)*m,t);if(g2)q.frequency.exponentialRampToValueAtTime(hz(n)*m*g2,t+o.d);k.gain.value=v;q.connect(k);k.connect(f);q.start(t);q.stop(t+o.d+.05)}}
function souffle(d,t,o){const s=A.createBufferSource();s.buffer=bb;s.loop=true;const f=A.createBiquadFilter();f.type=o.ty||'bandpass';f.Q.value=o.q||.8;f.frequency.setValueAtTime(o.f,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);const g=A.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v,t+(o.a||.003));g.gain.exponentialRampToValueAtTime(.0004,t+o.d);s.connect(f);f.connect(g);g.connect(d);s.start(t,Math.random()*1.5);s.stop(t+o.d+.05)}
const TIM={pince:{v:.15,d:.38,f:3200,f2:700,o:[['triangle',1,1],['square',1,.18]]},vibra:{v:.15,d:.9,f:2600,o:[['sine',1,1],['sine',4,.16]]},flute:{v:.1,d:.42,a:.05,f:2300,tenu:1,o:[['triangle',1,1],['sine',2,.2]]},accordeon:{v:.075,d:.3,a:.02,f:2600,tenu:1,o:[['sawtooth',1,.6],['sawtooth',1.007,.6],['square',.5,.25]]},boite:{v:.13,d:1.1,f:6000,o:[['sine',1,1],['sine',3,.3],['sine',5.4,.08]]}};
function bat(){if(!A||A.state!=='running')return;if(prochain<A.currentTime-.5)prochain=A.currentTime+.05;while(prochain<A.currentTime+.3)mesure()}
// on compose une mesure à la fois ; calme entre les vagues, plus vif pendant
function mesure(){const B=etat.boss,X=B?BOSS_:AIRS[etat.monde]||AIRS[0],F=B?1:etat.force,t0=prochain,dt=60/(X.t*(F?1:.88))/2,k=mes%8,tour=(mes>>3)%FORME.length,f=FORME[tour],repos=f===3,pa=repos?0:f,a=accord(X.p[pa].split(' ')[k]),S=(n,q,o)=>note(mus,n,t0+q*dt+Math.random()*.008,o);
  if(k===0&&!repos){const id=etat.monde+'/'+B+'/'+pa;pt=theme[id]||(theme[id]=[0,1].map(()=>RY[Math.random()*RY.length|0]))}
  if(F){S(a.b,0,{v:.2,d:.42,f:480,f2:170,o:[['triangle',1,1],['sine',1,.6]]});S(a.b+7,4,{v:.13,d:.34,f:480,f2:170,o:[['triangle',1,1],['sine',1,.6]]});
    for(const q of k%2?[2,6]:[2,5,6])for(const n of a.v)S(n,q,{v:.035,d:.15,f:1900,o:[['triangle',1,1],['square',1,.12]]});
    if(!repos){S(36,0,{v:.22,d:.13,f:260,o:[['sine',1,1,.5]]});if(B||pa===2)S(36,4,{v:.18,d:.12,f:260,o:[['sine',1,1,.5]]});for(const q of[2,4,6])souffle(mus,t0+q*dt,{f:5600,v:.014,d:.035,ty:'highpass'});if(B)for(const q of[2,6])souffle(mus,t0+q*dt,{f:1800,v:.07,d:.07})}}
  else{S(a.b,0,{v:.13,a:.03,d:dt*7,f:420,f2:200,o:[['sine',1,1],['triangle',1,.4]]});for(const n of a.v)S(n,0,{v:.02,a:dt*1.6,d:dt*8.5,f:900,o:[['triangle',1,1],['sine',1,.7]]});if(k%2===0)[0,1,2].forEach(i=>S(a.v[i]+12,2+i,{v:.028,d:1.1,f:1900,o:[['sine',1,1],['sine',2,.15]]}))}
  const joueM=!repos&&(F?!(k===7||(k===3&&tour%2)):(tour%2===0&&k%4<2));
  if(joueM){const ti=TIM[X.ti[(pa+(tour>6?1:0))%3]],ry=k%4===3?[0,4]:pt[k%2];for(const[q,n]of phrase(X,a,k,F?ry:ry.filter(q=>q%2===0)))S(n,q,{...ti,v:ti.v*(F?.62:.42)*(q%4?.85:1),f:ti.f*(F?1:.7)})}
  mes++;prochain+=8*dt}
const ok=()=>A&&A.state==='running'&&etat.son,now=()=>A.currentTime+.004,der={};
const lim=(k,ms)=>{const t=performance.now();if(t-(der[k]||0)<ms)return false;der[k]=t;return true};
const SIN=[['sine',1,1]];
// les voix (ElevenLabs) : un seul fichier, [début, durée] de chaque réplique. Une seule parle à la fois.
const VOIX={"fronde1":[0.1,0.922],"fronde2":[1.222,1.711],"chou1":[3.133,1.114],"chou2":[4.447,1.05],"eau1":[5.697,1.071],"eau2":[6.969,1.925],"abeille1":[9.093,1.178],"abeille2":[10.471,1.605],"feu1":[12.276,1.135],"feu2":[13.611,0.751],"elec1":[14.563,1.05],"elec2":[15.813,1.327],"son1":[17.34,1.414],"son2":[18.954,1.37],"loin1":[20.524,2.095],"loin2":[22.819,0.986],"plus":[24.005,1.967],"croque":[26.173,1.178],"boss":[27.551,2.522],"gagne":[30.273,2.33]};let bv=null,parle=0,dv={};
export function voix(k,repos=0,force){if(!ok()||!bv)return;const t=A.currentTime;if(!force&&(t<parle+.15||t<(dv[k]?.t??-99)+repos))return;const n=dv[k]?.n===1?2:dv[k]?1:Math.random()<.5?1:2,c=VOIX[k+n]||VOIX[k];if(!c)return;dv[k]={t,n};const s=A.createBufferSource(),g=A.createGain();s.buffer=bv;g.gain.value=.95;s.connect(g);g.connect(fx);s.start(t+.06,c[0],c[1]);parle=t+.06+c[1]}
export const joue={
 clic(){if(!ok())return;note(fx,76,now(),{v:.1,d:.07,o:[['triangle',1,1]]})},
 pose(){if(!ok())return;const t=now();note(fx,55,t,{v:.35,d:.13,f:900,o:[['sine',1,1,.6]]});souffle(fx,t,{f:700,v:.3,d:.08});note(fx,79,t+.07,{v:.12,d:.25,o:[['triangle',1,1]]});note(fx,84,t+.13,{v:.12,d:.3,o:[['triangle',1,1]]})},
 plus(n){if(!ok())return;const t=now();[72,76,79,84,88].slice(0,2+n).forEach((q,i)=>note(fx,q,t+i*.06,{v:.16,d:.34,f:5000,o:[['triangle',1,1],['sine',2,.3]]}))},
 vend(){if(!ok())return;const t=now();for(const[q,d]of[[88,0],[93,.06]])note(fx,q,t+d,{v:.13,d:.22,f:7000,o:[['square',1,.4],['sine',1,.7]]})},
 non(){if(!ok()||!lim('non',150))return;note(fx,46,now(),{v:.2,d:.16,f:700,o:[['square',1,1]]})},
 tire(k,ev){if(!ok()||!lim('t'+k,k==='feu'?130:55))return;const t=now();
  if(k==='fronde')note(fx,79,t,{v:.07,d:.07,f:3000,o:[['triangle',1,1,.45]]});else if(k==='chou'){note(fx,43,t,{v:.26,d:.16,f:600,o:[['sine',1,1,.5]]});souffle(fx,t,{f:500,v:.16,d:.1})}else if(k==='eau')souffle(fx,t,{f:1500,f2:3600,v:.045,d:.12});else if(k==='abeille')note(fx,57,t,{v:.035,d:.32,a:.05,f:1500,o:[['sawtooth',1,1,1.12],['sawtooth',1.03,1,1.1]]});else if(k==='feu')souffle(fx,t,{f:500,f2:900,v:.07,d:.2,a:.03});else if(k==='elec'){souffle(fx,t,{f:4200,f2:1500,v:ev===1?.3:.13,d:ev===1?.2:.1,q:3});note(fx,ev===1?55:69,t,{v:.06,d:.1,f:4000,o:[['sawtooth',1,1,.4]]})}else if(k==='loin'){souffle(fx,t,{f:1700,f2:300,v:ev===0?.42:.26,d:ev===0?.26:.15});note(fx,50,t,{v:.22,d:.12,f:700,o:[['sine',1,1,.4]]})}},
 boum(){if(!ok()||!lim('boum',70))return;const t=now();souffle(fx,t,{f:420,f2:140,v:.3,d:.16,ty:'lowpass'})},
 mort(b,t0){if(!ok())return;if(b){const t=now();for(let i=0;i<5;i++)souffle(fx,t+i*.09,{f:700-i*90,f2:120,v:.5,d:.4,ty:'lowpass'});[60,64,67,72,76].forEach((n,i)=>note(fx,n,t+.3+i*.09,{v:.2,d:.7,o:TIM.accordeon.o}));return}if(!lim('mort',45))return;const t=now(),n=86-Math.min(24,t0*12);note(fx,n,t,{v:.12,d:.09,f:3500,o:[['sine',1,1,.35]]});souffle(fx,t,{f:1200,f2:400,v:.09,d:.06})},
 croque(){if(!ok())return;const t=now();for(let i=0;i<3;i++)souffle(fx,t+i*.075,{f:1500-i*200,v:.5,d:.06,q:1.6});note(fx,50,t+.1,{v:.3,d:.3,f:800,o:[['triangle',1,1,.55]]})},
 vague(){if(!ok())return;const t=now();[60,60,67].forEach((n,i)=>note(fx,n,t+i*.13,{v:.14,a:.02,d:i===2?.5:.13,f:1900,tenu:1,o:[['sawtooth',1,.6],['square',.5,.3]]}))},
 boss(){if(!ok())return;const t=now();[48,47,46,41].forEach((n,i)=>note(fx,n,t+i*.27,{v:.26,a:.02,d:i===3?1.2:.25,f:900,tenu:1,o:[['sawtooth',1,.6],['sawtooth',1.01,.6]]}))},
 clac(){if(!ok())return;const t=now();souffle(fx,t,{f:2600,v:.7,d:.05,q:2});note(fx,62,t+.02,{v:.35,d:.3,f:2500,o:[['sine',1,1,.8],['triangle',2.7,.3]]})},
 tondeuse(){if(!ok())return;const t=now();note(fx,38,t,{v:.22,a:.15,d:4.2,f:900,tenu:1,o:[['sawtooth',1,.6,1.25],['square',.5,.5,1.25]]});souffle(fx,t,{f:900,v:.12,a:.2,d:4})},
 tonnerre(){if(!ok()||!lim('ton',110))return;const t=now();souffle(fx,t,{f:3500,f2:300,v:.4,d:.12});souffle(fx,t+.02,{f:240,f2:60,v:.9,d:.7,ty:'lowpass'})},
 givre(){if(!ok()||!lim('giv',150))return;const t=now();[91,95,98].forEach((n,i)=>note(fx,n,t+i*.035,{v:.07,d:.35,f:8000,o:SIN}))},
 toc(){if(!ok())return;note(fx,67,now(),{v:.35,d:.08,f:2500,o:[['square',1,.5],['sine',1,1]]})},
 etoile(i){if(!ok())return;const t=now();[72,76,79][i]&&[0,.05,.1].forEach((d,j)=>note(fx,[72,76,79][i]+j*12/ (j===1?1:1),t+d,{v:.2,d:.7,f:7000,o:[['triangle',1,1],['sine',2,.4]]}))},
 gagne(){if(!ok())return;const t=now();[[67,0],[67,.12],[67,.24],[72,.36],[76,.6],[79,.84]].forEach(([n,d])=>{note(fx,n,t+d,{v:.15,a:.012,d:.32,f:2600,tenu:1,o:TIM.accordeon.o});note(fx,n-12,t+d,{v:.1,d:.3,f:1500,o:TIM.accordeon.o})})},
 perd(){if(!ok())return;const t=now();[64,63,62,57].forEach((n,i)=>note(fx,n,t+i*.24,{v:.2,a:.02,d:i===3?.95:.24,f:1300,tenu:1,o:[['sawtooth',1,.6,i===3?.86:1],['square',.5,.3,i===3?.86:1]]}))},
 debloque(){if(!ok())return;const t=now();[60,64,67,72,76,79,84].forEach((n,i)=>note(fx,n,t+i*.07,{v:.17,d:.6,f:6000,o:[['triangle',1,1],['sine',2,.4]]}))}};
