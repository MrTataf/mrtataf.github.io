// Tout le son est fabriqué ici, sans fichier audio : matières, notes accordées, musique en couches qui suit le CHAOS ENGINE.
// Le même code sert en direct et pour la bande-son des vidéos (contexte hors ligne, horloge imposée par `quand`).
const hz = m => 440 * 2 ** ((m - 69) / 12);
const MONDES = {
  atelier: { bpm: 104, base: 62, gamme: [0, 2, 4, 7, 9], acc: [[0, 4, 7, 14], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], mel: [0, -1, 2, 4, -1, 3, -1, 2, 5, -1, 4, -1, 2, 3, -1, 1] },
  mines: { bpm: 96, base: 57, gamme: [0, 3, 5, 7, 10], acc: [[0, 7, 10, 15], [-4, 3, 8, 12], [3, 10, 14, 19], [-2, 5, 10, 14]], mel: [4, -1, -1, 3, -1, 2, -1, -1, 5, -1, 4, -1, 2, -1, 0, -1] },
  coeur: { bpm: 126, base: 50, gamme: [0, 3, 5, 7, 10], acc: [[0, 7, 12, 15], [-4, 3, 8, 15], [-5, 2, 7, 11], [0, 3, 7, 12]], mel: [0, 0, 3, 0, 4, 0, 3, 2, 0, 0, 5, 0, 4, 3, 2, 1] }
};
export class Son {
  constructor() { this.v = { musique: .7, effets: 1 }; this.asmr = false; this.actifs = []; this.monde = MONDES.atelier; this.pas = 0; this.niv = 0; this.note_ = 0; this.dn = 0; this.cpt = {}; this.muet = false }
  get t() { return this.quand ?? this.c.currentTime }
  demarre() { if (this.c) { if (this.c.state === 'suspended') this.c.resume().catch(() => { }); return } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; this.brancher(new A({ latencyHint: 'interactive' })); this.boucle = setInterval(() => { if (this.c.state === 'running') this.sequence(this.c.currentTime + .14) }, 40) }
  brancher(c) {
    this.c = c; const g = v => { const q = c.createGain(); q.gain.value = v; return q }, comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 6; comp.attack.value = .003; comp.release.value = .16; const lim = c.createDynamicsCompressor(); lim.threshold.value = -4; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08; this.m = g(.8); this.m.connect(comp); comp.connect(lim); lim.connect(c.destination); this.fx = g(1); this.fx.connect(this.m); this.mus = g(1); this.fil = c.createBiquadFilter(); this.fil.type = 'lowpass'; this.fil.frequency.value = 15000; this.mus.connect(this.fil); this.fil.connect(this.m);
    const n = c.sampleRate * 2.2 | 0, b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const u = i / n; y += ((Math.random() * 2 - 1) - y) * (1 - u * .75); d[i] = y * (1 - u) ** 3 } } const rev = c.createConvolver(); rev.buffer = b; const r = g(.34); rev.connect(r); r.connect(this.m); this.env = g(.5); this.env.connect(rev); this.fx.connect(this.env); const em = g(.35); this.fil.connect(em); em.connect(rev);
    const s = c.sampleRate, bb = this.br = c.createBuffer(1, s, s), d = bb.getChannelData(0); for (let i = 0; i < s; i++) d[i] = Math.random() * 2 - 1; this.volumes(); this.proch = this.t + .1;
  }
  volumes() { if (!this.c) return; this.fx.gain.setTargetAtTime(this.v.effets, this.t, .05); this.mus.gain.setTargetAtTime((this.asmr ? 0 : this.v.musique) * .55, this.t, .1) }
  pause(o) { if (this.c && this.c.suspend) o ? this.c.suspend() : this.c.resume() }
  // Gestion des voix : chaque sorte de son a sa place ; au-delà, les plus faibles sont ignorés, jamais les importants.
  place(q, d, max) { const t = this.t; if (this.actifs.length > 60) this.actifs = this.actifs.filter(a => a.f > t); let n = 0; for (const a of this.actifs) if (a.f > t && a.q === q) n++; if (n >= max) return false; this.actifs.push({ q, f: t + d }); return true }
  osc(f, t, d, v, { type = 'sine', dest, f2, att = .002, pan = 0 } = {}) { if (f > 13000 || v < .002) return; const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(18, f2), t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g); let s = g; if (pan) { s = c.createStereoPanner(); s.pan.value = pan; g.connect(s) } s.connect(dest || this.fx); o.start(t); o.stop(t + d + .02) }
  bruit(t, d, v, f, { f2, q = 1, type = 'bandpass', dest, att = .002, pan = 0 } = {}) { const c = this.c, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.br; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0004, t + d); s.connect(b); b.connect(g); let z = g; if (pan) { z = c.createStereoPanner(); z.pan.value = pan; g.connect(z) } z.connect(dest || this.fx); s.start(t, Math.random() * .8); s.stop(t + d + .02) }
  n(i) { const G = this.monde.gamme, l = G.length; return this.monde.base + 12 + G[(i % l + l) % l] + 12 * Math.floor(i / l) }
  // la mélodie des rebonds : elle monte tant que les impacts s'enchaînent, puis tourne dans le haut de la gamme
  suite() { const t = this.t; if (t - this.dn > 1.5) this.note_ = 0; this.dn = t; const k = this.note_++; return k < 14 ? k : 9 + (k * 3) % 7 }
  cloche(m, t, v, d, br, pan) { const f = hz(m); this.osc(f, t, d, .26 * v, { pan }); this.osc(f * 2.756, t, d * .42, .10 * v * br, { pan }); this.osc(f * 5.404, t, d * .18, .06 * v * br, { pan }) }
  evt(e, M) {
    if (!this.c || this.muet) return; const t = this.t, pan = e.x == null ? 0 : Math.max(-.8, Math.min(.8, (e.x - 5) / 6)), A = this.asmr;
    switch (e.n) {
      case 'tir': this.osc(230, t, .2, .7, { f2: 48 }); this.bruit(t, .12, .5, 1500, { f2: 300, q: .7 }); this.osc(90, t, .16, .6, { f2: 40 }); this.bruit(t + .02, .03, .4, 4200, { q: 3 }); this.note_ = 0; if (e.dernier) this.osc(hz(this.monde.base - 12), t, 1.6, .16, { type: 'triangle' }); break;
      case 'mur': { const v = Math.min(1, e.v / 16); if (v > .08 && this.place('mur', .07, 4)) { this.osc(170 + v * 70, t, .09, .34 * v, { f2: 85, pan }); this.bruit(t, .04, .2 * v, 1100, { pan }) } break }
      case 'entre': { const v = Math.min(1, e.v / 12); if (v > .12 && this.place('entre', .06, 4)) this.cloche(96 + (e.v * 3 | 0) % 5, t, .32 * v, .10, 1.3, pan); break }
      case 'impact': {
        const v = Math.min(1, .28 + e.v / 14); if (!this.place('impact', .09, 9)) return; const lourd = M ? Math.max(0, M.st.degats - 1) * .1 : 0; if (e.k === 'mur') { this.osc(300, t, .07, .22 * v, { f2: 190, pan }); this.bruit(t, .03, .15 * v, 2300, { pan }); return } if (e.k === 'bumper') { this.osc(150, t, .28, .55, { f2: 560, type: 'triangle', pan }); this.osc(80, t, .15, .5, { f2: 42, pan }); this.cloche(this.n(this.suite()) + 12, t, .3, .3, 1, pan); return } if (e.k === 'ressort') { for (let i = 0; i < 5; i++) this.osc(190 * (1 + i * .45), t + i * .03, .2, .2, { f2: 700 + i * 160, type: 'triangle', pan }); return }
        const i = A ? (Math.random() * 6 | 0) + 6 : this.suite(), m = this.n(i); if (lourd) this.osc(120, t, .13, Math.min(.5, lourd + .15), { f2: 50, pan });
        if (e.k === 'c') { this.cloche(m + 12, t, .8 * v, 1.0, 1.4, pan); this.bruit(t, .03, .14 * v, 7500, { pan }) } else if (e.k === 'r' || e.k === 'plaque' || e.k === 'cage') { const f = hz(m); this.osc(f, t, .5, .13 * v, { type: 'triangle', pan }); this.osc(f * 1.483, t, .4, .08 * v, { pan }); this.osc(f * 2.54, t, .3, .06 * v, { pan }); this.bruit(t, .05, .22 * v, 3100, { q: 2.5, pan }) } else if (e.k === 'or') { this.cloche(m, t, v, .9, .8, pan); this.osc(hz(m - 12), t, .5, .2 * v, { type: 'triangle', pan }) } else { this.cloche(m, t, .85 * v, .42, 1, pan); this.bruit(t, .018, .2 * v, 4800, { q: .8, pan }) } break }
      case 'detruit': { if (!this.place('casse', .14, 6) && !e.or) return; const k = this.n((e.combo * 2) % 12 + 3); if (e.or) { for (let j = 0; j < 4; j++) this.cloche(this.n([4, 7, 9, 12][j]), t + j * .055, .75, 1.2, 1, (j % 2 - .5) * .5); this.osc(95, t, .45, .65, { f2: 34 }) } else if (e.k === 'c') { for (let j = 0; j < 4; j++) this.cloche(94 + Math.random() * 18, t + j * .022 + Math.random() * .02, .35, .3, 1, pan) } else if (e.k === 'cage') { this.bruit(t, .2, .4, 2600, { q: 3 }); for (let j = 0; j < 3; j++) this.cloche(k + j * 5, t + j * .06, .5, .5, 1, pan) } else { this.bruit(t, .07, .26, 2600 + Math.random() * 1800, { f2: 900, pan }); this.osc(hz(k), t, .16, .10, { type: 'triangle', pan }) } break }
      case 'boom': { const g = Math.min(1, e.R / 1.8); if (!this.place(g > .7 ? 'Boum' : 'boum', .22, g > .7 ? 3 : 4)) return; const s = e.src === 'fin' ? .4 : 1; this.osc(150 - g * 50, t, .34 + g * .5, (.45 + g * .5) * s, { f2: 28 }); this.bruit(t, .22 + g * .5, (.32 + g * .35) * s, 2400 - g * 800, { f2: 110, type: 'lowpass', pan }); if (s === 1) this.bruit(t, .03, .4, 5200, { pan, q: .6 }); break }
      case 'arc': if (!this.place('arc', .09, 4)) return; for (let k = 0; k < 3; k++) this.bruit(t + k * .022, .028, .28, 2600 + Math.random() * 5200, { q: 4, pan }); this.osc(1500 + Math.random() * 900, t, .09, .05, { type: 'sawtooth', f2: 240, pan }); break;
      case 'decharge': this.bruit(t, .4, .5, 6000, { f2: 500, q: 1 }); this.osc(70, t, .4, .6, { f2: 34 }); this.osc(2200, t, .25, .08, { type: 'square', f2: 110 }); break;
      case 'naissance': if (this.place('ne', .08, 3)) this.osc(420 + Math.random() * 160, t, .12, .15, { f2: 1050, pan }); break;
      case 'portail': if (this.place('portail', .3, 2)) { this.osc(280, t, .3, .2, { f2: 1700 }); this.osc(1700, t + .1, .35, .12, { f2: 380 }); this.bruit(t, .35, .18, 500, { f2: 5200, q: 2 }) } break;
      case 'trou': { const d = 4; for (const [f, v] of [[hz(this.monde.base - 24), .5], [hz(this.monde.base - 17), .28], [hz(this.monde.base - 23.7), .34]]) this.osc(f, t, d, v, { type: 'triangle', att: .8, f2: f * .7 }); this.bruit(t, d, .22, 180, { f2: 900, q: 5, att: 1.5 }); this.osc(2400, t, 1.6, .06, { f2: 60 }); break }
      case 'effondre': this.osc(60, t, 1.4, 1, { f2: 20 }); this.bruit(t, 1.1, .5, 7000, { f2: 90, type: 'lowpass' }); break;
      case 'champ': this.osc(90, t, .7, .3, { f2: 180, att: .1 }); this.osc(181, t, .7, .13, { f2: 362, type: 'square', att: .1 }); break;
      case 'comete': this.bruit(t, 1, .3, 700, { f2: 7000, q: 1.5, att: .2 }); this.osc(hz(this.n(5)), t, 1, .12, { f2: hz(this.n(12)), type: 'triangle' }); break;
      case 'levier': for (let k = 0; k < 6; k++) this.bruit(t + k * .06, .03, .42, 1700 - k * 160, { q: 4 }); this.osc(90, t + .4, .4, .7, { f2: 42 }); this.bruit(t + .4, .14, .5, 520); break;
      case 'capte': this.osc(200, t, .2, .5, { f2: 90 });[0, 2, 4, 5, 7, 9].forEach((k, i) => this.cloche(this.n(k), t + .04 + i * .05, .5, .8, 1, (i % 2 - .5) * .6)); break;
      case 'piece': if (this.place('piece', .1, 2)) { this.cloche(98, t, .3, .15, 1, pan); this.cloche(103, t + .05, .3, .25, 1, pan) } break;
      case 'tramp': this.osc(120, t, .3, .4, { f2: 480, type: 'triangle' }); break;
      case 'perdue': if (this.place('perdue', .15, 2)) this.osc(210, t, .28, e.gen ? .08 : .24, { f2: 75, type: 'triangle' }); break;
      case 'palier': if (e.p < 5) for (let k = 0; k <= e.p + 2; k++) this.osc(hz(this.n(k * 2)), t + k * .04, .35, .09, { type: k % 2 ? 'square' : 'sawtooth' }); break;
      case 'absolu': this.osc(55, t, 2, 1, { f2: 26 }); this.bruit(t, 1.6, .5, 200, { f2: 9000, q: .8, att: .05 }); for (const k of [0, 4, 7, 9, 12, 14]) { this.osc(hz(this.n(k)) * 1.004, t, 2.2, .07, { type: 'sawtooth', att: .01 }); this.osc(hz(this.n(k)) * .996, t, 2.2, .06, { type: 'sawtooth', att: .01 }) } this.pas = 0; this.proch = t + .03; break;
      case 'renverse': this.osc(110, t, 1, .3, { f2: 660, type: 'triangle' }); break; case 'echo': this.osc(230, t, .2, .4, { f2: 60 }); break;
      case 'phase': this.osc(48, t, 2, 1, { f2: 24 }); this.bruit(t, 1.2, .6, 900, { f2: 90, type: 'lowpass' }); for (let k = 0; k < 8; k++) this.bruit(t + .3 + k * .09, .05, .4, 700 + k * 120, { q: 5 }); break;
      case 'synergie': [0, 2, 4, 7, 9, 12, 14].forEach((k, i) => { this.cloche(this.n(k), t + i * .05, .55, 1.4, 1, (i % 2 - .5)); this.osc(hz(this.n(k) - 12), t + i * .05, .5, .07, { type: 'sawtooth' }) }); break;
      case 'gagne': { let q = t, d = .26; this.osc(80, t, .8, .8, { f2: 30 }); for (let k = 0; k < 10; k++) { this.cloche(this.n(k + 2), q, .8, .8, 1, (k % 2 - .5) * .7); q += d; d *= .74 } for (const k of [0, 2, 4, 5, 7]) this.osc(hz(this.n(k)), q, 2, .075, { type: 'sawtooth', att: .01 }); break }
      case 'perdu': [7, 5, 3, 0].forEach((k, i) => this.osc(hz(this.monde.base + k), t + i * .22, .6, .16, { type: 'triangle' })); break;
    }
  }
  clic() { if (!this.c) return; const t = this.t; this.cloche(88, t, .3, .09, 1, 0); this.osc(280, t, .05, .22, { f2: 150 }) }
  cran() { if (this.c) this.bruit(this.t, .01, .10, 3600, { q: 3 }) }
  carte(r) { if (!this.c) return; const t = this.t; for (let k = 0; k < 3 + r; k++) this.cloche(this.n(k * 2 + r), t + k * .06, .55, .8 + r * .2, 1, (k % 2 - .5) * .5); this.osc(110, t, .3, .5, { f2: 45 }) }
  joue(m) { this.monde = MONDES[m] || this.monde }
  // ---- musique : une couche de plus par palier de chaos
  sequence(fin) { if (this.proch < this.t - .3) this.proch = this.t + .05; while (this.proch < fin) { if (!this.asmr && this.v.musique > 0) this.temps(this.pas, this.proch); this.proch += 60 / (this.monde.bpm * (this.niv >= 5 ? 1.12 : 1)) / 4; this.pas++ } }
  temps(p, t) {
    const S = this.monde, q = p % 16, me = Math.floor(p / 16), A = S.acc[me % 4], b = S.base, n = this.niv, D = this.mus, o = (m, d, v, type, x = {}) => this.osc(hz(m), t, d, v, { type, dest: D, ...x }), cr = (v, f, d = .035) => this.bruit(t, d, v, f, { type: 'highpass', dest: D });
    if (q === 0) for (const k of A) { o(b + k, 2.8, .055, 'sine', { att: .5 }); o(b + k + .06, 2.8, .028, 'triangle', { att: .6 }); if (n >= 4) o(b + 12 + k, 2, .026, 'sawtooth', { att: .03 }) }
    if (q % 4 === 0) { const h = q % 8 === 0; this.bruit(t, .018, h ? .22 : .15, h ? 2100 : 1500, { q: 7, dest: D }); this.osc(h ? 1250 : 940, t, .025, .05, { dest: D }) } // le tic-tac de l'horloge
    if (n >= 1 && (q === 0 || q === 6 || q === 10)) o(b - 12 + A[0], .42, .34, 'triangle', { f2: hz(b - 12 + A[0]) * .995 }); const m = S.mel[q]; if (m >= 0 && (me % 4 > 1 || n >= 3)) { const k = this.n(m + (me % 2)) - 12; this.osc(hz(k), t, .5, .075, { dest: D }); this.osc(hz(k) * 3.01, t, .12, .02, { dest: D }) }
    if (n >= 2) { if (q % 2 === 0) cr(q % 4 === 2 ? .10 : .05, 8000); o(b + 12 + A[q * 3 % 4], .13, .035, 'square') } if (n >= 3 && q % 4 === 0) this.osc(155, t, .22, .75, { f2: 40, dest: D }); if (n >= 3 && q % 8 === 4) { this.bruit(t, .16, .36, 1900, { q: .6, dest: D }); this.osc(200, t, .1, .2, { f2: 110, dest: D }) }
    if (n >= 4) { cr(.05, 10500, .02); o(b - 12 + A[0] + (q % 4 === 2 ? 12 : 0), .13, .17, 'sawtooth') } if (n >= 5) { const R = [0, 2, 4, 5, 7, 5, 4, 2, 4, 5, 7, 9, 7, 5, 4, 7][q], k = this.n(R + [0, 1, 0, 2][me % 4]); o(k, .2, .085, 'sawtooth', { att: .005 }); o(k + 12, .16, .04, 'square', { att: .005 }); if (q === 14) this.bruit(t, .1, .3, 2400, { dest: D }) }
  }
}
