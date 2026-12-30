// Tous les sons sont fabriqués ici, puis déclenchés par les vrais chocs du moteur.
const SR = 44100, TAU = Math.PI * 2; let g = 3; const al = () => ((g = (g * 1664525 + 1013904223) >>> 0) / 2147483648 - 1);
const PENTA = [0, 2, 4, 7, 9]; export const freq = n => 440 * 2 ** ((PENTA[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5) - 9) / 12);
/** Synthèse modale : quelques résonances amorties + un souffle d'attaque. */
function modes(d, M, bruit = 0, bd = 400) { const n = d * SR | 0, a = new Float32Array(n); for (const [f, A, k] of M) for (let i = 0, p = al() * .2; i < n; i++) a[i] += A * Math.exp(-i / SR * k) * Math.sin(TAU * f * i / SR + p); let l = 0; for (let i = 0; i < n && bruit; i++) { l += (al() - l) * .5; a[i] += l * bruit * Math.exp(-i / SR * bd) } let m = 0; for (const v of a) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) a[i] = a[i] / m * Math.min(1, i / 20) * Math.min(1, (n - i) / 300); return a }
function roule(kind) { const n = SR * 3, a = new Float32Array(n); let x = 0, y = 0, z = 0; const [f1, q, gr] = [[.035, .985, .5], [.11, .95, .3], [.16, .975, .25], [.22, .93, .2]][kind]; let b = 0; for (let i = 0; i < n + 4000; i++) { const w = al(); x += (w - x) * f1; y = y * q + (x - z); z = x; b += (y - b) * (kind ? .7 : .35); const m = 1 + gr * Math.sin(i / SR * TAU * 9) * Math.sin(i / SR * TAU * 23.67); if (i >= 4000) a[i - 4000] = b * m } for (let i = 0; i < 4000; i++) { const t = i / 4000; a[i] = a[i] * t + a[n - 4000 + i] * (1 - t) } const L = a.slice(0, n - 4000); let m = 0; for (const v of L) m = Math.max(m, Math.abs(v)); return L.map(v => v / m) }
let banque = null;
function fabriquer() {
  return banque ||= {
    verre: [0, 1, 2].map(k => modes(.22, [[3900 + k * 420, 1, 42], [6700 + k * 510, .55, 60], [9400 + k * 300, .25, 90], [1900 + k * 130, .22, 90]], .5, 900)), boisc: [0, 1, 2].map(k => modes(.16, [[430 + k * 60, 1, 48], [980 + k * 90, .5, 70], [1740, .2, 110]], .9, 300)), metal: [0, 1, 2].map(k => modes(.4, [[2300 + k * 260, .8, 16], [3710 + k * 180, .6, 20], [5930, .35, 26], [8100, .2, 40]], .4, 700)),
    cran: [modes(.09, [[1500, .8, 110], [3300, .4, 160]], 1, 500), modes(.09, [[1250, .8, 110], [2900, .4, 160]], 1, 500)], clac: [modes(.14, [[620, 1, 60], [1430, .6, 80], [2900, .3, 120]], 1, 260)], sourd: [modes(.12, [[210, 1, 45], [520, .4, 70]], .8, 240)],
    cloche: [modes(3.4, [[440, 1, 1.3], [880.8, .55, 1.9], [1056, .42, 2.3], [1322, .28, 2.9], [1764, .3, 3.6], [2640, .14, 6], [3700, .07, 9], [220, .28, 1]], .12, 900)], lame: [modes(1.5, [[440, 1, 3.6], [1755, .34, 8], [3960, .15, 16]], .2, 900)], piece: [modes(.5, [[1760, .7, 11], [2640, .5, 13], [3520, .18, 18]])], goutte: [modes(.3, [[700, 1, 18], [1050, .4, 25]])],
    roule: [0, 1, 2, 3].map(roule) };
}
export class Son {
  constructor(ctx, vol) {
    this.x = ctx; const c = fabriquer(); this.b = {}; for (const k in c) this.b[k] = c[k].map(a => { const b = ctx.createBuffer(1, a.length, SR); b.copyToChannel(a, 0); return b });
    const m = this.m = ctx.createGain(), z = ctx.createDynamicsCompressor(); z.threshold.value = -14; z.ratio.value = 4; m.connect(z); const fo = ctx.createGain(); fo.gain.value = 2.6; z.connect(fo); fo.connect(this.sortie = ctx.createGain()); this.sortie.connect(ctx.destination);
    const ir = ctx.createBuffer(2, SR * 1.6 | 0, SR); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let l = 0; for (let i = 0; i < d.length; i++) { l += (al() - l) * .45; d[i] = l * Math.exp(-i / SR * 4.2) * (i > 500 ? 1 : 0) } } const cv = ctx.createConvolver(); cv.buffer = ir; const rv = this.rv = ctx.createGain(); rv.gain.value = .32; rv.connect(cv); cv.connect(m);
    this.bus = {}; for (const k of ['billes', 'meca', 'notes', 'amb']) { const q = this.bus[k] = ctx.createGain(); q.connect(m); q.connect(rv) }
    this.r = this.b.roule.map((b, i) => { const s = ctx.createBufferSource(), a = ctx.createGain(); s.buffer = b; s.loop = true; a.gain.value = 0; s.connect(a); a.connect(this.bus.billes); s.start(0, i * .4); return { s, a } });
    { const s = ctx.createBufferSource(), a = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = this.b.roule[0]; s.loop = true; s.playbackRate.value = .33; f.type = 'lowpass'; f.frequency.value = 240; a.gain.value = .12; s.connect(f); f.connect(a); a.connect(this.bus.amb); s.start() }
    this.volume(vol); this.der = {};
  }
  volume(v) { for (const k in this.bus) this.bus[k].gain.value = (v[k] ?? 1) ** 1.6 }
  joue(n, bus, vol, rate, pan, t) { if (vol < .006) return; const x = this.x, B = this.b[n], s = x.createBufferSource(), a = x.createGain(), p = x.createStereoPanner(); s.buffer = B[Math.random() * B.length | 0]; s.playbackRate.value = rate; a.gain.value = Math.min(1, vol); p.pan.value = pan; s.connect(a); a.connect(p); p.connect(this.bus[bus]); s.start(t) }
  /** Joue les événements d'une image. cam : caméra ; la distance règle le volume. */
  image(ev, cam, t = this.x.currentTime) {
    let n = 0; const M = cam.matrixWorldInverse.elements, pri = ev.length > 14 ? ev.slice().sort((a, b) => ((b.t === 'cloche' || b.t === 'lame') - (a.t === 'cloche' || a.t === 'lame')) || (b.f || 0) - (a.f || 0)).slice(0, 14) : ev;
    for (const e of pri) { const px = M[0] * e.x + M[4] * e.y + M[8] * e.z + M[12], pz = M[2] * e.x + M[6] * e.y + M[10] * e.z + M[14], py = M[1] * e.x + M[5] * e.y + M[9] * e.z + M[13], d = Math.hypot(px, py, pz), at = Math.min(1.3, 5 / (d + 1.2)), pan = Math.max(-.8, Math.min(.8, px / (Math.abs(pz) + 2))), h = .94 + Math.random() * .12, f = e.f || 1, w = t + (n++ % 5) * .003;
      if (e.t === 'bille') { const q = this.der.b || 0; if (t - q < .012) continue; this.der.b = t; const m = e.g === 'acier' || e.g2 === 'acier'; this.joue(e.g === 'gomme' || e.g2 === 'gomme' ? 'sourd' : m ? 'metal' : 'verre', 'billes', Math.min(.55, f * .22) * at, h * (m ? 1.1 : 1), pan, w) }
      else if (e.t === 'choc') this.joue(['boisc', 'metal', 'verre', 'metal'][e.m], 'billes', Math.min(.5, f * .16) * at, h * (e.m === 1 ? .8 : .9), pan, w); else if (e.t === 'butee') this.joue('boisc', 'billes', Math.min(.35, f * .14) * at, h * 1.2, pan, w); else if (e.t === 'pale') this.joue('boisc', 'meca', Math.min(.4, f * .25) * at, h * .8, pan, w);
      else if (e.t === 'cloche') this.joue('cloche', 'notes', Math.min(.6, .28 * f) * at, freq(e.n + 2) / 440, pan, w); else if (e.t === 'lame') this.joue('lame', 'notes', Math.min(.6, .3 * f) * at, freq(9 - e.n) / 440, pan, w);
      else if (e.t === 'cran') this.joue('cran', 'meca', .11 * at, h * (e.k === 'roue' ? .7 : e.k === 'vis' ? 1.3 : 1), pan, w); else if (e.t === 'clac') this.joue('clac', 'meca', .22 * at, h, pan, w); else if (e.t === 'cycle') this.joue('piece', 'notes', .1 * at, freq(5 + (Math.random() * 5 | 0)) / 880, pan, w); else if (e.t === 'teinte') this.joue('goutte', 'meca', .4 * at, h, pan, w) }
  }
  /** Roulement continu : une boucle par matière, réglée sur la vitesse des billes proches. */
  roulement(m, cam, t = this.x.currentTime) { const P = cam.position, a = [0, 0, 0, 0], v = [0, 0, 0, 0]; for (const b of m.billes) { if (b.mode === 'porte' || b.mode === 'vol') continue; const s = Math.hypot(b.vx, b.vy, b.vz), k = b.mode === 'zone' ? 1 : b.v.son, d = Math.hypot(b.x - P.x, b.y - P.y, b.z - P.z), q = s * (5 / (d + 1.2)) ** 1.6 * .5; a[k] += q; v[k] += q * s } this.r.forEach((r, k) => { r.a.gain.setTargetAtTime(Math.min(.5, .085 * Math.sqrt(a[k]) * [1.4, .9, .8, .75][k]), t, .06); r.s.playbackRate.setTargetAtTime(.65 + Math.min(1, (a[k] ? v[k] / a[k] : 0) * .16), t, .08) }) }
  silence() { for (const r of this.r) r.a.gain.setTargetAtTime(0, this.x.currentTime, .05) }
}
