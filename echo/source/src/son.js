// ÉCHO — musique et sons, entièrement synthétisés. La musique s'enrichit à chaque ÉCHO.
let X, sortie, bM, bS, rev, vib = true, volM = .7, volS = .9, actif = null, minut, prochain = 0, pasM = 0, couches = 0, filtre;
const MUS = [ // tonique (Hz), gamme, accords (degrés), tempo, timbre de l'arpège
  [110, [0, 2, 3, 7, 10], [0, 3, 1, 4], 66, 'sine'], [123.5, [0, 3, 5, 7, 10], [0, 2, 3, 1], 76, 'triangle'], [98, [0, 2, 5, 7, 9], [0, 1, 3, 2], 70, 'triangle'], [116.5, [0, 2, 4, 7, 11], [0, 4, 2, 3], 72, 'sine'], [103.8, [0, 1, 5, 7, 8], [0, 3, 0, 1], 80, 'square'],
  [92.5, [0, 2, 3, 7, 8], [0, 2, 4, 2], 54, 'sine'], [110, [0, 3, 5, 6, 10], [0, 1, 3, 1], 78, 'triangle'], [98, [0, 2, 3, 7, 9], [0, 3, 2, 4], 92, 'square'], [87.3, [0, 1, 3, 7, 8], [0, 4, 1, 3], 86, 'triangle'], [130.8, [0, 2, 4, 7, 9], [0, 3, 2, 4], 64, 'sine']];
const note = (m, d) => { const [f, g] = MUS[m], n = g.length; return f * 2 ** ((g[((d % n) + n) % n] + 12 * Math.floor(d / n)) / 12) };
export function demarre(Ctx = window.AudioContext || window.webkitAudioContext, ctx) {
  if (X) { if (X.state === 'suspended') X.resume(); return } if (!ctx && !Ctx) return; X = ctx || new Ctx({ latencyHint: .12 });
  sortie = X.createDynamicsCompressor(); sortie.threshold.value = -14; sortie.ratio.value = 5; sortie.connect(X.destination);
  filtre = X.createBiquadFilter(); filtre.type = 'lowpass'; filtre.frequency.value = 18000; bM = X.createGain(); bS = X.createGain(); bM.connect(filtre).connect(sortie); bS.connect(sortie);
  rev = X.createConvolver(); const n = X.sampleRate * 2.8 | 0, b = X.createBuffer(2, n, X.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2 } rev.buffer = b; const rg = X.createGain(); rg.gain.value = .34; rev.connect(rg).connect(sortie); const e = X.createGain(); e.gain.value = .6; filtre.connect(e).connect(rev); const e2 = X.createGain(); e2.gain.value = .4; bS.connect(e2).connect(rev);
  regle({});
}
export function regle({ musique, effets, vibrations }) { if (musique !== undefined) volM = musique; if (effets !== undefined) volS = effets; if (vibrations !== undefined) vib = vibrations; if (X) { bM.gain.setTargetAtTime(volM * 1.5, X.currentTime, .1); bS.gain.setTargetAtTime(volS * 1.9, X.currentTime, .02) } }
export const vibre = p => { if (vib) try { navigator.vibrate?.(p) } catch { } };
export function veille(oui) { if (X) oui ? X.suspend() : X.resume() }
function voix(type, f, t, d, v, o = {}) { const s = X.createOscillator(), g = X.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + (o.df || d)); if (o.det) s.detune.value = o.det; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.att || .005)); g.gain.exponentialRampToValueAtTime(.0001, t + d); let n = s; if (o.lp) { const l = X.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(o.lp, t); if (o.lp2) l.frequency.exponentialRampToValueAtTime(o.lp2, t + d); l.Q.value = o.q || .7; s.connect(l); n = l } if (o.pan) { const p = X.createStereoPanner(); p.pan.value = o.pan; n.connect(p); n = p } n.connect(g).connect(o.but || bS); s.start(t); s.stop(t + d + .05) }
let tampon; function souffle(t, d, v, f1, f2, q = 1, o = {}) { if (!tampon) { tampon = X.createBuffer(1, X.sampleRate * 2, X.sampleRate); const a = tampon.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1 } const s = X.createBufferSource(); s.buffer = tampon; s.loop = true; const l = X.createBiquadFilter(); l.type = o.t || 'bandpass'; l.Q.value = q; l.frequency.setValueAtTime(f1, t); l.frequency.exponentialRampToValueAtTime(f2, t + d); const g = X.createGain(); g.gain.setValueAtTime(.0001, t); if (o.inv) { g.gain.exponentialRampToValueAtTime(v, t + d * .85); g.gain.linearRampToValueAtTime(.0001, t + d) } else { g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d) } s.connect(l).connect(g).connect(o.but || bS); s.start(t, Math.random()); s.stop(t + d + .05) }
// ——— musique
export function musique(m) { if (actif === m) return; actif = m; if (m === null || !X) { return } pasM = 0; prochain = Math.max(prochain, X.currentTime + .1); clearInterval(minut); minut = setInterval(ordo, 90) }
export const echos = n => { couches = n };
function ordo() { if (!X || X.state !== 'running' || actif === null) return; if (prochain < X.currentTime) prochain = X.currentTime + .05; while (prochain < X.currentTime + .35) { joue16(actif, pasM, prochain); prochain += 60 / MUS[actif][3] / 4; pasM++ } }
export function joue16(m, p, t) {
  const [f, , acc, bpm, tim] = MUS[m], mes = p >> 4, q = p & 15, deg = acc[(mes >> 1) % 4], b = 60 / bpm, r = (n) => { const x = Math.sin(n * 127.1 + m * 31.7) * 43758.5; return x - Math.floor(x) };
  if (p % 32 === 0) for (const [d, v, pan] of [[0, .06, 0], [2, .042, -.4], [4, .036, .4], [6, .022, .2]]) for (const det of [-7, 6]) voix('sawtooth', note(m, deg + d) * (d ? 1 : .5) * 1, t, b * 9.6, v, { att: b * 2.6, lp: 260 + 130 * r(mes), lp2: 700, det, pan, but: bM });
  if (q === 0 || (couches > 2 && q === 10)) voix('sine', note(m, deg) / 2, t, b * 2.4, .2, { att: .03, but: bM });
  if (p % 64 === 28 || p % 64 === 44) voix('sine', note(m, deg + 10 + (r(p) * 5 | 0)), t, 3.4, .05, { att: .01, pan: r(p + 1) - .5, but: bM });
  if (couches > 0 && r(p % 32 + 3) < .42 + couches * .07) voix(tim, note(m, deg + 5 + [0, 2, 4, 7, 4, 2, 5, 9][(p + (mes & 1) * 3) & 7]), t, .55, tim === 'square' ? .022 : .05, { lp: 1500, pan: (q & 1 ? .5 : -.5), but: bM });
  if (couches > 1 && q % 4 === 2) voix('triangle', note(m, deg + 12 + (r(q + mes) * 3 | 0)), t, 1.2, .028, { pan: .6 * (r(p) - .5), but: bM });
  if (couches > 2 && q % 2 === 0) souffle(t, .05, q % 8 === 4 ? .06 : .025, 7000, 5200, 1.5, { but: bM });
  if (couches > 3 && q % 8 === 0) voix('sine', 120, t, .32, .34, { f2: 42, df: .12, but: bM });
  if (couches > 4 && q % 4 === 0) voix('sawtooth', note(m, deg + 15 + (q >> 2)), t, .8, .016, { lp: 2600, but: bM });
}
// ——— sons du jeu
let mM = 0; export const ton = m => { mM = m };
const S = {
  pas: t => { souffle(t, .05, .09, 900 + Math.random() * 300, 380, 1.2); voix('sine', 170 + Math.random() * 25, t, .06, .07, { f2: 90 }) },
  bute: t => { voix('sine', 130, t, .12, .22, { f2: 70 }); souffle(t, .05, .08, 400, 200) },
  plaque: t => { voix('sine', note(mM, 7), t, .5, .15); voix('triangle', note(mM, 7) / 2, t, .14, .2, { f2: note(mM, 7) / 2.4 }) }, relache: t => voix('sine', note(mM, 5), t, .25, .08, { f2: note(mM, 4) }),
  levier: t => { souffle(t, .04, .25, 2600, 1200, 3); voix('triangle', note(mM, 5), t + .03, .3, .16); voix('triangle', note(mM, 9), t + .1, .4, .13) },
  ouvre: t => { souffle(t, .45, .13, 240, 900, 1.4); voix('sawtooth', 62, t, .4, .1, { lp: 300, f2: 88 }) }, ferme: t => { souffle(t, .3, .12, 800, 180, 1.4); voix('sine', 95, t + .16, .22, .26, { f2: 48 }) },
  cristal: t => [10, 12, 14, 17].forEach((d, i) => voix('sine', note(mM, d), t + i * .055, .9, .12, { pan: i * .3 - .45 })),
  pousse: t => { souffle(t, .24, .2, 320, 210, 2.2); voix('sine', 74, t, .2, .16) }, comble: t => { voix('sine', 110, t + .08, .5, .5, { f2: 34 }); souffle(t + .08, .35, .3, 500, 90, .7, { t: 'lowpass' }) },
  tele: t => { voix('sine', 300, t, .34, .14, { f2: 1900 }); voix('sine', 1900, t + .1, .4, .08, { f2: 420 }); souffle(t, .35, .1, 800, 5200, 2) }, miroir: t => { voix('sine', 1250, t, .7, .08); voix('sine', 1875, t + .02, .9, .06); souffle(t, .1, .08, 3000, 1500, 4) },
  ordre: (t, n = 1) => { voix('sine', note(mM, 7 + n * 2), t, .7, .16); voix('triangle', note(mM, 2 + n * 2), t, .3, .1) }, faux: t => { voix('sawtooth', 150, t, .35, .11, { lp: 700, f2: 90 }); voix('sawtooth', 159, t, .35, .1, { lp: 700, f2: 94 }) },
  duo: t => voix('sine', note(mM, 9), t, .6, .16), accord: t => [5, 7, 9, 12, 14].forEach(d => voix('sine', note(mM, d), t, 1.8, .11, { att: .01 })),
  casse: t => { souffle(t, .3, .3, 1500, 220, .8); for (let i = 0; i < 4; i++) voix('triangle', 220 + Math.random() * 400, t + Math.random() * .14, .1, .08, { f2: 90 }) },
  efface: t => { voix('sawtooth', 520, t, .6, .13, { lp: 1800, lp2: 200, f2: 55 }); souffle(t, .5, .2, 4000, 260, 1.2) },
  echo: t => { [0, .13, .26, .39].forEach((x, i) => { voix('sine', note(mM, 9), t + x, .8, .2 / (i + 1), { pan: i % 2 ? .5 : -.5 }); voix('sine', note(mM, 12), t + x + .04, .8, .13 / (i + 1)) }) },
  rembobine: t => { souffle(t, .75, .35, 300, 5200, 1.6, { inv: 1 }); voix('sawtooth', 70, t, .72, .1, { att: .5, f2: 560, lp: 1500 }); voix('sine', 1500, t, .6, .05, { f2: 210 }); if (filtre) { filtre.frequency.cancelScheduledValues(t); filtre.frequency.setTargetAtTime(260, t, .08); filtre.frequency.setTargetAtTime(18000, t + .75, .35) } },
  gagne: t => { [0, 2, 4, 5, 7, 9, 10, 12].forEach((d, i) => voix('sine', note(mM, d + 5), t + i * .07, 1.4, .13, { pan: Math.sin(i) * .6 })); for (const d of [0, 2, 4, 7]) { voix('triangle', note(mM, d + 5), t + .56, 3, .1, { att: .02 }); voix('sawtooth', note(mM, d), t + .56, 3.2, .035, { att: .15, lp: 1400 }) } voix('sine', note(mM, 0) / 2, t + .56, 2.6, .36); souffle(t + .4, 1.4, .06, 6000, 2000, 1) },
  etoile: (t, n = 0) => { voix('sine', note(mM, 10 + n * 2), t, 1, .18); voix('sine', note(mM, 15 + n * 2), t + .05, 1, .09) },
  tic: t => { voix('sine', 1150, t, .05, .09); souffle(t, .02, .08, 4000, 3000, 3) }, part: t => { voix('sine', note(mM, 5), t, .3, .13, { f2: note(mM, 7) }) },
  clic: t => { voix('sine', 720, t, .07, .1, { f2: 980 }) }, retour: t => voix('sine', 760, t, .09, .09, { f2: 480 }), pose: t => { voix('triangle', 330, t, .08, .14, { f2: 260 }) },
};
export function son(n, a) { if (!X || X.state !== 'running' || volS === 0) return; S[n]?.(X.currentTime + .005, a) }
export const _test = (n, t) => S[n](t), NOMS = Object.keys(S);
