/** Musique et bruitages entièrement synthétisés : aucune ressource externe, aucun droit à gérer. */
import { THEMES } from '../render/themes';
import type { SoundName } from '../render/stage';
import { T } from '../engine/types';
import { rng } from '../generator/generator';

let ac: AudioContext | null = null, music: GainNode, sfx: GainNode, wet: GainNode, noise: AudioBuffer, timer = 0, world = 1, next = 0, stepN = 0, vm = .5, vs = .8;
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
export function wake() {
  if (ac) { if (ac.state === 'suspended' && !document.hidden) ac.resume(); return }
  try { ac = new AudioContext({ latencyHint: .1 }) } catch { return }
  const out = ac.createDynamicsCompressor(); out.connect(ac.destination); music = ac.createGain(); sfx = ac.createGain(); music.connect(out); sfx.connect(out); volumes(vm, vs);
  noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const ir = ac.createBuffer(2, ac.sampleRate * 2.6, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / q.length) ** 3 } const cv = ac.createConvolver(); cv.buffer = ir; wet = ac.createGain(); wet.gain.value = .5; wet.connect(cv); cv.connect(music); next = ac.currentTime + .2; timer = window.setInterval(sched, 200);
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else { next = ac.currentTime + .3; ac.resume() } });
}
export function volumes(m: number, s: number) { vm = m; vs = s; if (!ac) return; music.gain.setTargetAtTime(m * .55, ac.currentTime, .1); sfx.gain.setTargetAtTime(s * .9, ac.currentTime, .02) }
export function setWorld(w: number) { if (w !== world) { world = w; stepN = 0 } }

function tone(f: number, t: number, dur: number, type: OscillatorType, vol: number, dest: AudioNode, att = .005, to?: number, cut = 0) {
  const o = ac!.createOscillator(), g = ac!.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0004, t + dur); let n: AudioNode = o; if (cut) { const l = ac!.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = cut; o.connect(l); n = l } n.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .05); return g;
}
function hiss(t: number, dur: number, f: number, q: number, vol: number, to?: number, type: BiquadFilterType = 'bandpass') { const s = ac!.createBufferSource(), b = ac!.createBiquadFilter(), g = ac!.createGain(); s.buffer = noise; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + dur); b.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0004, t + dur); s.connect(b); b.connect(g); g.connect(sfx); s.start(t, Math.random() * .5, dur + .05) }

/** Une mélodie de huit notes, jouée à l'endroit puis à l'envers : le thème du jeu, un palindrome. */
function sched() {
  if (!ac || ac.state !== 'running' || vm === 0) { if (ac) next = Math.max(next, ac.currentTime + .1); return }
  const th = THEMES[(world - 1) % 10], beat = .52 + (world % 3) * .06, sc = th.scale;
  while (next < ac.currentTime + .6) {
    const n = stepN++, phrase = n >> 4, pos = n & 15, r = rng(world * 997 + (phrase >> 1) * 13), notes = Array.from({ length: 8 }, () => ({ k: r() * 8 | 0, on: r() < .62 })), q = notes[pos < 8 ? pos : 15 - pos], deg = (k: number) => th.root + 12 * (k / 5 | 0) + sc[k % 5];
    if (pos % 8 === 0) { const b = [0, 3, 1, 2][(n >> 3) & 3]; for (const [k, v] of [[b, .11], [b + 2, .07], [b + 4, .06]]) for (const de of [-.06, .06]) tone(hz(deg(k) - 12 + de), next, beat * 9.5, world === 5 ? 'sawtooth' : 'triangle', v * .5, wet, beat * 2.6, undefined, 520 + world * 30); tone(hz(deg(b) - 24), next, beat * 8, 'sine', .12, music, .4) }
    if (q.on && phrase % 4 !== 3) { const f = hz(deg(q.k) + 12), v = .055 + (pos % 4 === 0 ? .03 : 0); tone(f, next, 1.5, [4, 7].includes(world) ? 'sine' : 'triangle', v, wet, .006); tone(f * 2.01, next, .5, 'sine', v * .35, wet, .003); tone(f, next, .8, 'sine', v * .6, music, .006) }
    if (world === 5 || world === 10) { if (pos % 4 === 2) hissMusic(next) }
    next += beat;
  }
}
function hissMusic(t: number) { const g = tone(90, t, .16, 'sine', .1, music, .004, 45); void g }

export function play(s: SoundName | 'star' | 'tap' | 'undo' | 'no', a = 0) {
  if (!ac || ac.state !== 'running' || vs === 0) return; const t = ac.currentTime + .003, S = sfx, v = .92 + Math.random() * .16;
  switch (s) {
    case 'step': { const ice = a === T.ICE, metal = world === 5 || world === 6; hiss(t, .06, ice ? 3200 : metal ? 1700 : 850 * v, 1.2, .28); tone((metal ? 240 : 150) * v, t, .08, 'sine', .22, S, .002, 80); break }
    case 'push': hiss(t, .2, 420 * v, .9, .5, 260); tone(95 * v, t, .15, 'triangle', .3, S, .004, 60); break;
    case 'slide': hiss(t, .3, 2600, 2, .16, 5200); break;
    case 'belt': tone(70, t, .24, 'square', .07, S, .01, 90, 500); hiss(t, .2, 900, 3, .12); break;
    case 'use': tone(320, t, .05, 'square', .12, S, .001, 180, 1800); tone(660, t + .05, .16, 'triangle', .18, S); hiss(t, .03, 3000, 1, .3); break;
    case 'open': hiss(t, .4, 240, 1, .4, 620); tone(180, t, .32, 'triangle', .14, S, .02, 330); tone(784, t + .16, .5, 'sine', .08, S); break;
    case 'close': hiss(t, .26, 500, 1, .35, 180); tone(150, t + .16, .16, 'sine', .3, S, .002, 55); break;
    case 'tele': tone(300, t, .3, 'sine', .2, S, .01, 1500); tone(1500, t + .13, .3, 'sine', .14, S, .01, 420); break;
    case 'bump': case 'no': tone(130, t, .11, 'triangle', .28, S, .002, 75); break;
    case 'key': [0, 4, 7, 12].forEach((k, i) => tone(hz(79 + k), t + i * .055, .35, 'triangle', .13, S)); break;
    case 'rune': [0, 3, 7, 10, 14, 19].forEach((k, i) => tone(hz(67 + k), t + i * .09, .9, 'sine', .13, S)); break;
    case 'break': for (let i = 0; i < 4; i++) hiss(t + i * .035, .1, 500 + Math.random() * 900, 1.4, .32); tone(110, t + .04, .3, 'sine', .22, S, .002, 40); break;
    case 'fall': tone(90, t, .28, 'sine', .5, S, .002, 38); hiss(t, .16, 300, .8, .4); break;
    case 'ghost': [0, 7, 12].forEach((k, i) => { tone(hz(72 + k), t + (a ? 2 - i : i) * .08, .6, 'sine', .11, S, .03) }); break;
    case 'undo': tone(520, t, .13, 'sine', .13, S, .004, 260); hiss(t, .1, 1800, 2, .08, 700); break;
    case 'star': { const k = [72, 76, 79][a] ?? 84; tone(hz(k), t, .7, 'triangle', .24, S); tone(hz(k + 12), t, .9, 'sine', .14, S); hiss(t, .1, 5000, 1, .1); break }
    case 'win': [0, 4, 7, 12, 16].forEach((k, i) => { tone(hz(60 + k), t + i * .07, 1.3, 'triangle', .13, S); tone(hz(72 + k), t + i * .07, 1.1, 'sine', .08, S) }); break;
    case 'tap': tone(420, t, .06, 'triangle', .14, S, .001, 300); break;
  }
}
