// Sésame — tous les sons et la musique sont fabriqués ici, aucun fichier audio.
let ctx, sortie, zique, bruits, echo, minuteur, theme, pas = 0, prochain = 0, muet = false, blanc;
const f = m => 440 * 2 ** ((m - 69) / 12);

export function demarrer() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC({ latencyHint: .12 });
  const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
  sortie = ctx.createGain(); sortie.gain.value = muet ? 0 : .9; sortie.connect(comp);
  echo = ctx.createConvolver();
  const n = ctx.sampleRate * 3, b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { const k = i / n; l += ((Math.random() * 2 - 1) - l) * (.7 - .6 * k); d[i] = l * (1 - k) ** 3; } }
  echo.buffer = b; const eg = ctx.createGain(); eg.gain.value = .55; echo.connect(eg).connect(sortie);
  zique = ctx.createGain(); zique.gain.value = .5; zique.connect(sortie); const ze = ctx.createGain(); ze.gain.value = .8; zique.connect(ze).connect(echo);
  bruits = ctx.createGain(); bruits.gain.value = .75; bruits.connect(sortie); const be = ctx.createGain(); be.gain.value = .35; bruits.connect(be).connect(echo);
  blanc = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const w = blanc.getChannelData(0); for (let i = 0; i < w.length; i++) w[i] = Math.random() * 2 - 1;
  if (theme) musique(theme);
}
export function couper(m) { muet = m; if (ctx) sortie.gain.setTargetAtTime(m ? 0 : .9, ctx.currentTime, .05); }
export function pause(p) { if (ctx) p ? ctx.suspend() : ctx.resume(); }

function note(freq, t, d, v, type = 'sine', dest = bruits, att = .005, glisse) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (glisse) o.frequency.exponentialRampToValueAtTime(glisse, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(dest); o.start(t); o.stop(t + d + .05);
}
function souffle(t, d, v, f0, f1, q = 1, type = 'bandpass', att = .01) {
  const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = blanc; s.loop = true;
  fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.connect(fl).connect(g).connect(bruits); s.start(t, Math.random()); s.stop(t + d + .05);
}
const cloche = (m, t, v = .2, d = 1.4, dest = bruits) => { note(f(m), t, d, v, 'sine', dest); note(f(m) * 2.76, t, d * .4, v * .25, 'sine', dest); note(f(m) * 5.4, t, d * .15, v * .12, 'sine', dest); };
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

export function son(nom, i = 0) {
  if (!ctx || muet || ctx.state !== 'running') return;
  const t = ctx.currentTime + .005, r = (theme ? theme.note : 57) + 12;
  switch (nom) {
    case 'tap': souffle(t, .05, .35, 2400, 900, 2); note(210, t, .08, .22, 'triangle', bruits, .002, 120); break;
    case 'tourne': souffle(t, .09, .3, 1500, 600, 3); souffle(t + .1, .05, .4, 3200, 1500, 4); note(150, t + .1, .09, .25, 'triangle', bruits, .002, 90); break;
    case 'pierre': souffle(t, .22, .5, 420, 180, 1.2); note(82, t + .12, .16, .4, 'sine', bruits, .004, 50); break;
    case 'note': cloche(r + PENTA[i % 11], t, .22); break;
    case 'monte': cloche(r + 12 + PENTA[i % 11], t, .1, .5); break;
    case 'lumiere': note(f(r + 12), t, .35, .09, 'sine', bruits, .02, f(r + 24)); break;
    case 'eau': for (let k = 0; k < 7; k++) note(320 + Math.random() * 500 + k * 45, t + k * .05, .09, .1, 'sine', bruits, .01, 700 + k * 90); souffle(t, .4, .12, 900, 1600, 2); break;
    case 'non': note(155, t, .2, .22, 'triangle', bruits, .005, 110); note(147, t + .09, .25, .2, 'triangle', bruits, .005, 90); break;
    case 'bon': cloche(r + 12, t, .16, .8); cloche(r + 19, t + .09, .16, 1); break;
    case 'sceau': [0, 7, 12, 16].forEach((n, k) => cloche(r + n, t + k * .08, .17, 1.6)); note(55, t, .5, .5, 'sine', bruits, .01, 38); break;
    case 'gagne': [0, 4, 7, 12, 16, 19, 24].forEach((n, k) => cloche(r + n, t + k * .075, .17, 2)); break;
    case 'porte': souffle(t, 1.9, .55, 110, 260, .9, 'lowpass', .25); note(44, t, 2, .5, 'sine', bruits, .2, 34); for (let k = 0; k < 6; k++) souffle(t + .1 + k * .26, .07, .22, 1900, 700, 5); souffle(t + .5, 1.6, .18, 500, 3800, .8, 'bandpass', .8); break;
    case 'air': souffle(t, 1, .28, 300, 2400, .7, 'bandpass', .5); break;
    case 'monde': [0, 7, 12, 19, 24].forEach((n, k) => note(f(theme.note + n), t + k * .12, 3.2, .09, k % 2 ? 'triangle' : 'sine', bruits, .5)); note(f(theme.note - 12), t, 3, .3, 'sine', bruits, .1); break;
    case 'aide': [12, 16, 19].forEach((n, k) => cloche(r + n, t + k * .1, .1, .9)); break;
  }
}

// Musique : nappes d'accords + mélodie clairsemée, propres à chaque monde
export function musique(th) {
  theme = th; if (!ctx) return;
  clearInterval(minuteur); pas = 0; prochain = ctx.currentTime + .2;
  minuteur = setInterval(() => { if (ctx.state === 'running') { if (prochain < ctx.currentTime - 1) prochain = ctx.currentTime + .1; while (prochain < ctx.currentTime + .5) { jouer(prochain); prochain += 60 / theme.tempo / 2; pas++; } } }, 120);
}
let melo = 4;
function jouer(t) {
  const g = theme.gamme, deg = n => theme.note + g[((n % 7) + 7) % 7] + 12 * Math.floor(n / 7), croche = 60 / theme.tempo / 2;
  const mesure = Math.floor(pas / 16), acc = theme.accords[mesure % theme.accords.length], k = pas % 16;
  if (k === 0) {
    [0, 2, 4, 6].forEach((x, i) => { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), fl = ctx.createBiquadFilter(), v = ctx.createGain(), d = croche * 17; o.type = o2.type = theme.nappe || 'sawtooth'; o.frequency.value = f(deg(acc + x)); o2.frequency.value = f(deg(acc + x)) * 1.005;
      fl.type = 'lowpass'; fl.frequency.setValueAtTime(300, t); fl.frequency.linearRampToValueAtTime(900, t + d / 2); fl.frequency.linearRampToValueAtTime(300, t + d);
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(i === 3 ? .022 : .04, t + d * .3); v.gain.linearRampToValueAtTime(0, t + d);
      o.connect(fl); o2.connect(fl); fl.connect(v).connect(zique); o.start(t); o2.start(t); o.stop(t + d + .1); o2.stop(t + d + .1); });
    note(f(deg(acc) - 12), t, croche * 14, .2, 'sine', zique, .15);
  }
  if (theme.arpege && k % 2 === 0) note(f(deg(acc + [0, 2, 4, 7, 4, 2, 6, 4][k / 2]) + 12), t, .7, .045, theme.timbre || 'triangle', zique);
  if ([0, 3, 6, 8, 11, 14].includes(k) && Math.random() < .42) { melo += [-2, -1, 1, 2, 3, -3][Math.random() * 6 | 0]; melo = Math.max(2, Math.min(11, melo)); if (k === 0) melo = acc % 7 + [0, 2, 4][Math.random() * 3 | 0] + 2;
    cloche(deg(melo) + 12, t, .075, 1.8, zique); }
  if (theme.battue && k % 8 === 0) note(70, t, .3, .3, 'sine', zique, .005, 40);
  if (theme.tic && k % 2 === 0) { const s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), v = ctx.createGain(); s.buffer = blanc; hp.type = 'bandpass'; hp.Q.value = 6; hp.frequency.value = k % 4 ? 2600 : 3400; v.gain.setValueAtTime(.07, t); v.gain.exponentialRampToValueAtTime(.0001, t + .04); s.connect(hp).connect(v).connect(zique); s.start(t, Math.random()); s.stop(t + .05); }
}
