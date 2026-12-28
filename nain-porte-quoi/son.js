// Tous les sons et la musique sont fabriqués par le jeu.
let A,M,mus,fx,rev,bb,prochain=0,pas=0,etat={mus:true,son:true,monde:0,force:0,boss:0};
const hz=n=>440*2**((n-69)/12);
// un air par monde : [tempo, accords, mélodie, timbre]
const AIRS=[
 [116,[[48,64,67,72],[53,65,69,72],[55,65,67,71],[48,64,67,72]],[76,0,79,76,72,0,74,76, 77,0,81,77,74,0,72,0, 79,0,77,74,71,0,74,77, 76,74,72,0,67,0,72,0],'pince'],
 [104,[[50,65,69,72],[55,65,71,74],[48,64,67,71],[45,64,67,73]],[77,76,74,0,69,0,72,74, 0,71,74,77,76,0,74,0, 72,0,76,79,83,0,79,76, 73,0,76,79,81,79,76,0],'vibra'],
 [96,[[45,60,64,69],[53,60,65,69],[48,64,67,72],[55,62,67,71]],[76,0,0,74,72,0,69,0, 72,0,77,0,76,74,72,0, 79,0,0,76,74,0,72,0, 74,0,71,0,67,0,71,0],'flute'],
 [126,[[50,62,65,69],[48,60,64,67],[46,62,65,70],[45,61,64,69]],[74,77,81,77,74,0,69,0, 72,76,79,76,72,0,67,0, 70,74,77,74,82,0,81,79, 81,0,79,76,73,0,69,0],'accordeon'],
 [92,[[40,59,64,67],[45,60,64,69],[47,59,63,66],[40,59,64,67]],[71,0,76,0,79,78,76,0, 72,0,76,0,81,79,76,0, 75,0,78,0,81,0,78,75, 76,0,71,0,67,0,64,0],'vibra'],
 [108,[[55,62,67,71],[52,59,64,67],[48,60,64,67],[50,62,66,69]],[79,0,83,0,86,0,83,79, 76,0,79,0,83,0,79,76, 72,76,79,84,83,0,79,0, 81,0,78,0,74,0,78,81],'boite']];
export function demarre(){if(A){if(A.state!=='running')A.resume();return}
  try{A=new(self.AudioContext||self.webkitAudioContext)()}catch(e){return}
  const c=A.createDynamicsCompressor();c.threshold.value=-15;c.connect(A.destination);M=A.createGain();M.gain.value=.85;M.connect(c);
  const ir=A.createBuffer(2,A.sampleRate*1.5,A.sampleRate);for(let k=0;k<2;k++){const x=ir.getChannelData(k);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3)}rev=A.createConvolver();rev.buffer=ir;const rg=A.createGain();rg.gain.value=.4;rev.connect(rg);rg.connect(M);
  mus=A.createGain();fx=A.createGain();mus.connect(M);fx.connect(M);const s=A.createGain();s.gain.value=.4;mus.connect(s);s.connect(rev);const s2=A.createGain();s2.gain.value=.2;fx.connect(s2);s2.connect(rev);
  bb=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const x=bb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;regle({});prochain=A.currentTime+.1;setInterval(bat,90)}
export function regle(o){if(o.monde!=null&&o.monde!==etat.monde||o.boss!=null&&o.boss!==etat.boss)pas=0;Object.assign(etat,o);if(!A)return;const t=A.currentTime;mus.gain.setTargetAtTime(etat.mus?.42:0,t,.15);fx.gain.setTargetAtTime(etat.son?.75:0,t,.05)}
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume()});
function note(d,n,t,o){const g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.f||3000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v,t+(o.a||.004));if(o.tenu)g.gain.setValueAtTime(o.v,t+o.d*.7);g.gain.exponentialRampToValueAtTime(.0004,t+o.d);f.connect(g);g.connect(d);for(const[ty,m,v,g2]of o.o){const q=A.createOscillator(),k=A.createGain();q.type=ty;q.frequency.setValueAtTime(hz(n)*m,t);if(g2)q.frequency.exponentialRampToValueAtTime(hz(n)*m*g2,t+o.d);k.gain.value=v;q.connect(k);k.connect(f);q.start(t);q.stop(t+o.d+.05)}}
function souffle(d,t,o){const s=A.createBufferSource();s.buffer=bb;s.loop=true;const f=A.createBiquadFilter();f.type=o.ty||'bandpass';f.Q.value=o.q||.8;f.frequency.setValueAtTime(o.f,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);const g=A.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v,t+(o.a||.003));g.gain.exponentialRampToValueAtTime(.0004,t+o.d);s.connect(f);f.connect(g);g.connect(d);s.start(t,Math.random()*1.5);s.stop(t+o.d+.05)}
const TIM={pince:{v:.15,d:.38,f:3200,f2:700,o:[['triangle',1,1],['square',1,.18]]},vibra:{v:.15,d:.9,f:2600,o:[['sine',1,1],['sine',4,.16]]},flute:{v:.1,d:.42,a:.05,f:2300,tenu:1,o:[['triangle',1,1],['sine',2,.2]]},accordeon:{v:.075,d:.3,a:.02,f:2600,tenu:1,o:[['sawtooth',1,.6],['sawtooth',1.007,.6],['square',.5,.25]]},boite:{v:.13,d:1.1,f:6000,o:[['sine',1,1],['sine',3,.3],['sine',5.4,.08]]}};
function bat(){if(!A||A.state!=='running')return;if(prochain<A.currentTime-.5)prochain=A.currentTime+.05;const[tp,AC,ME,ti]=AIRS[etat.monde]||AIRS[0],B=etat.boss,dt=60/(tp*(B?1.18:1))/2;
  while(prochain<A.currentTime+.25){const t=prochain,k=pas%8,m=(pas>>3)&3,ac=AC[m],F=etat.force,tour=(pas>>5)%4,b=B?-3:0;
    if(k%4===0)note(mus,ac[0]-12+(k===4?7:0)+b,t,{v:.24,d:.34,f:520,f2:180,o:[['triangle',1,1],['sine',1,.6]]});
    if(k%4===2)for(let i=1;i<4;i++)note(mus,ac[i]+b,t+i*.006,{v:.05,d:.13,f:2200,o:[['triangle',1,1],['square',1,.2]]});
    if(F>.5||tour>0||etat.accueil){const n=ME[(pas+(tour===3?8:0))%32];if(n&&!(tour===2&&k%2))note(mus,n+b+(tour===2?-12:0),t+Math.random()*.006,TIM[ti])}
    if(F>.5){if(k%4===0)note(mus,36,t,{v:.34,d:.13,f:300,o:[['sine',1,1,.5]]});if(k%4===2)souffle(mus,t,{f:1900,v:.1,d:.07});souffle(mus,t,{f:7000,v:k%2?.045:.022,d:.03,ty:'highpass'});if(B&&k===7)note(mus,41,t,{v:.25,d:.12,f:400,o:[['sine',1,1,.6]]})}
    pas++;prochain+=dt}}
const ok=()=>A&&A.state==='running'&&etat.son,now=()=>A.currentTime+.004,der={};
const lim=(k,ms)=>{const t=performance.now();if(t-(der[k]||0)<ms)return false;der[k]=t;return true};
const SIN=[['sine',1,1]];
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
