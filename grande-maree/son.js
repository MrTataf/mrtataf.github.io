// Tous les sons sont fabriqués par le jeu : mer, musique, cloches, corne de brume.
let A,M,mus,fx,rev,mer,ambi,prochain=0,pas=0,etat={mus:true,son:true,monde:0,force:0},tour=0;
const hz=n=>440*2**((n-69)/12);
const ACC=[[[50,57,62,66,69],[47,54,62,66,71],[43,55,59,62,69],[45,57,61,64,69]],[[48,55,60,64,71],[45,57,60,64,67],[41,53,60,64,69],[43,55,59,62,69]],[[45,52,59,60,64],[41,52,57,60,64],[48,55,59,64,67],[43,50,57,59,62]],[[49,56,61,64,68],[45,57,61,64,68],[52,56,59,64,71],[47,54,59,63,66]],[[40,52,55,59,62],[36,52,55,60,62],[43,50,55,59,62],[38,50,54,57,60]],[[46,53,60,62,65],[43,50,58,62,65],[39,51,58,62,67],[41,53,57,60,67]]];
function bruit(d){const b=A.createBuffer(1,A.sampleRate*d,A.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;return b}
let bb;
export function demarre(){if(A){if(A.state!=='running')A.resume();return}
  try{A=new (self.AudioContext||self.webkitAudioContext)({latencyHint:.1})}catch(e){return}
  const c=A.createDynamicsCompressor();c.threshold.value=-14;c.connect(A.destination);M=A.createGain();M.gain.value=.85;M.connect(c);
  const ir=A.createBuffer(2,A.sampleRate*2.6,A.sampleRate);for(let k=0;k<2;k++){const x=ir.getChannelData(k);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2.6)}rev=A.createConvolver();rev.buffer=ir;const rg=A.createGain();rg.gain.value=.5;rev.connect(rg);rg.connect(M);
  mus=A.createGain();fx=A.createGain();ambi=A.createGain();for(const g of[mus,fx,ambi])g.connect(M);const s=A.createGain();s.gain.value=.55;mus.connect(s);s.connect(rev);const s2=A.createGain();s2.gain.value=.35;fx.connect(s2);s2.connect(rev);
  bb=bruit(3);const n=A.createBufferSource();n.buffer=bb;n.loop=true;const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=520;mer=A.createGain();mer.gain.value=.09;const l=A.createOscillator(),lg=A.createGain();l.frequency.value=.11;lg.gain.value=.045;l.connect(lg);lg.connect(mer.gain);l.start();n.connect(f);f.connect(mer);mer.connect(ambi);n.start();
  regle({});prochain=A.currentTime+.1;setInterval(bat,90)}
export function regle(o){Object.assign(etat,o);if(!A)return;const t=A.currentTime;mus.gain.setTargetAtTime(etat.mus?.5:0,t,.2);fx.gain.setTargetAtTime(etat.son?.8:0,t,.05);ambi.gain.setTargetAtTime(etat.son?(etat.monde===4?1.9:1):0,t,.4)}
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume()});
function note(d,n,t,o){const g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.f||3000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v,t+(o.a||.005));g.gain.exponentialRampToValueAtTime(.0004,t+o.d);f.connect(g);g.connect(d);for(const[ty,m,v]of o.o){const q=A.createOscillator(),k=A.createGain();q.type=ty;q.frequency.value=hz(n)*m;q.detune.value=o.det?(Math.random()-.5)*o.det:0;k.gain.value=v;q.connect(k);k.connect(f);q.start(t);q.stop(t+o.d+.05)}}
function souffle(d,t,o){const s=A.createBufferSource();s.buffer=bb;const f=A.createBiquadFilter();f.type=o.ty||'bandpass';f.Q.value=o.q||.8;f.frequency.setValueAtTime(o.f,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);const g=A.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0004,t+o.d);s.connect(f);f.connect(g);g.connect(d);s.start(t,Math.random()*2,o.d+.1)}
const MAR=[['sine',1,1],['sine',4,.22],['triangle',2,.12]];
function bat(){if(!A||A.state!=='running')return;if(prochain<A.currentTime-.5)prochain=A.currentTime+.05;const dt=60/92/2;while(prochain<A.currentTime+.25){const t=prochain,k=pas%16,ac=ACC[etat.monde][(pas>>4)&3],F=etat.force;
    if(k===0){for(let i=1;i<5;i++)note(mus,ac[i],t,{v:.05,a:1.1,d:16*dt*1.25,f:500+F*900,f2:380,det:14,o:[['sawtooth',1,.5],['sawtooth',1.005,.5],['sine',1,.7]]});note(mus,ac[0]-12+(ac[0]<42?12:0),t,{v:.2,a:.03,d:8*dt,f:400,o:[['triangle',1,1]]})}
    if(k===8||(F>.5&&(k===6||k===14)))note(mus,ac[0]-12+(ac[0]<42?12:0),t,{v:.15,a:.02,d:3*dt,f:400,o:[['triangle',1,1]]});
    const motif=[0,2,4,3,1,4,2,3][(pas+(pas>>5))%8];if(F>.5?((pas*5)%8)<6:(k%4===0||(k===6&&(pas>>4)%2)))note(mus,ac[motif]+12+(F>.5&&k%8===4?12:0),t+Math.random()*.008,{v:.09+.05*F*(k%4===0),d:.9,f:2600,o:MAR});
    if(F>.5){if(k%4===0)note(mus,33,t,{v:.34,d:.2,f:220,o:[['sine',1,1]]});souffle(mus,t,{f:k%2?5200:3600,v:k%2?.03:.018,d:.05})}
    pas++;prochain+=dt}}
const ok=()=>A&&A.state==='running'&&etat.son;const now=()=>A.currentTime+.005;
export const joue={
  pose(){if(!ok())return;const t=now();souffle(fx,t,{f:900,f2:300,v:.35,d:.09});note(fx,ACC[etat.monde][0][2]+12,t,{v:.3,d:.6,f:3500,o:MAR})},
  tourne(){if(!ok())return;const t=now();note(fx,ACC[etat.monde][0][3]+12,t,{v:.2,d:.3,f:3000,o:MAR});souffle(fx,t,{f:1800,v:.14,d:.04})},
  ote(){if(!ok())return;note(fx,ACC[etat.monde][0][1],now(),{v:.22,d:.25,f:1200,o:MAR})},
  clic(){if(!ok())return;souffle(fx,now(),{f:1400,v:.16,d:.035});note(fx,72,now(),{v:.06,d:.12,o:[['sine',1,1]]})},
  bord(i){if(!ok())return;const a=ACC[etat.monde][(pas>>4)&3];const n=a[1+i%4]+12+12*(Math.floor(i/4)%2);note(fx,n,now(),{v:.17,d:.7,f:4200,o:MAR})},
  plouf(){if(!ok())return;const t=now();souffle(fx,t,{f:1500,f2:260,v:.3,d:.34});note(fx,50,t,{v:.14,d:.2,f:500,o:[['sine',1,1]]})},
  corne(){if(!ok())return;const t=now();for(const n of[43,50,55])note(fx,n,t,{v:.13,a:.12,d:2.2,f:700,f2:420,det:10,o:[['sawtooth',1,.6],['square',.5,.25]]})},
  mouette(){if(!ok())return;let t=now();for(let i=0;i<3;i++){const o=A.createOscillator(),g=A.createGain();o.type='triangle';o.frequency.setValueAtTime(1150,t);o.frequency.linearRampToValueAtTime(1750,t+.08);o.frequency.exponentialRampToValueAtTime(820,t+.3);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.05);g.gain.exponentialRampToValueAtTime(.0005,t+.32);o.connect(g);g.connect(fx);o.start(t);o.stop(t+.35);t+=.3+Math.random()*.1}},
  grille(){if(!ok())return;const t=now();for(let i=0;i<6;i++)souffle(fx,t+i*.07,{f:2200-i*120,q:6,v:.5,d:.09});note(fx,38,t+.4,{v:.4,d:.5,f:300,o:[['sine',1,1]]})},
  vague(){if(!ok())return;souffle(fx,now(),{ty:'lowpass',f:300,f2:1400,v:.9,a:1.1,d:3.4})},
  tonnerre(){if(!ok())return;souffle(fx,now()+.35,{ty:'lowpass',f:260,f2:60,v:1.3,a:.05,d:2.8})},
  bouee(i){if(!ok())return;const a=ACC[etat.monde][0];for(const k of[0,.07])note(fx,a[2+i%3]+12+(i===2?5:0)*0+(k?12:0),now()+k,{v:.3,d:1.1,f:5000,o:MAR})},
  rate(){if(!ok())return;const t=now();[57,53,50].forEach((n,i)=>note(fx,n,t+i*.16,{v:.25,d:.6,f:1500,o:MAR}))}};
