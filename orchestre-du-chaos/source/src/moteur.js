// Moteur physique : billes pleines, pas fixe de 1/960 s, aucun hasard, aucune horloge. Même machine = même musique.
// Jamais Math.sin / cos / atan2 ici (voir calcul.js).
import { sinus, cosinus } from './calcul.js';
export const DT = 1 / 960, G = 22, SEUIL = .8, VERSION_MOTEUR = 1, ELAN = .6;
const TAN = .16, PAL = .9, VL = 3; export const TUNE = { pen: .45, bout: .24, ouv: .24, dv: 1, toit: 0, gen: .5, rail: .16, trou: .1 };
export const segPiece = p => { const c = cosinus(p.a || 0) * p.L / 2, s = sinus(p.a || 0) * p.L / 2; return [p.x - c, p.y - s, p.x + c, p.y + s] };

export class Monde {
  constructor(machine) {
    const M = this.machine = machine; this.h = M.pas || DT; this.R = M.R || .2; this.n = 0; this.t = 0; this.billes = []; this.notes = []; this.bruits = []; this.segs = []; this.cases = new Map(); this.mob = []; this.lanceurs = []; this.aig = []; this.cotes = []; this.rates = 0; this.id = 0; this.muets = new Set(); this.touche = new Map();
    for (const p of M.pieces) this.poser(p);
    this.vois = []; this.vn = 0; this.vide = M.vide ?? -4;
  }
  seg(x1, y1, x2, y2, o) { const s = { x1, y1, x2, y2, r: .05, e: .1, mu: .3, vx: 0, vy: 0, on: true, ...o }; s.dx = x2 - x1; s.dy = y2 - y1; s.q = 1 / (s.dx * s.dx + s.dy * s.dy || 1); if (o && o.mobile) return s; this.segs.push(s); this.cv = (this.cv || 0) + 1; const m = s.r + this.R + .02; for (let i = Math.floor(Math.min(x1, x2) - m); i <= Math.floor(Math.max(x1, x2) + m); i++)for (let j = Math.floor(Math.min(y1, y2) - m); j <= Math.floor(Math.max(y1, y2) + m); j++) { const k = i * 4096 + j; let c = this.cases.get(k); if (!c) this.cases.set(k, c = []); c.push(s) } return s }
  oter(s) { this.cv++; this.segs.splice(this.segs.indexOf(s), 1); for (const c of this.cases.values()) { const i = c.indexOf(s); if (i >= 0) c.splice(i, 1) } }
  poser(p) {
    if (p.t === 'lame') return this.seg(...segPiece(p), { r: .08, e: p.e ?? ELAN, mu: .04, p });
    if (p.t === 'ressort') return this.seg(...segPiece(p), { r: .08, e: 0, mu: .04, saut: p.v, p });
    if (p.t === 'rampe') return this.seg(...segPiece(p), { r: .06, e: .12, mu: .35, p });
    if (p.t === 'mur') return this.seg(p.x1, p.y1, p.x2, p.y2, { r: p.r || .05, e: p.e ?? .3, mu: .1, p });
    if (p.t === 'lanceur') { for (const [i, t] of p.temps.entries()) this.lanceurs.push({ p, i, n: Math.round(t / this.h) }); this.lanceurs.sort((a, b) => a.n - b.n || (a.p.id < b.p.id ? -1 : 1)); return }
    if (p.t === 'aiguille') { const f = s => { const c = p.L * .8, k = p.L * .6; return this.seg(p.x, p.y, p.x - s * c * .62, p.y + k * 1.15, { r: .06, e: .15, mu: .1, p, mobile: true }) }; const a = { p, s: p.s, sens: { 1: f(1), '-1': f(-1) }, dedans: null, hist: [] }; this.aig.push(a); return }
    if (p.t === 'etage') return this.etage(p);
  }
  bille(x, y, vx = 0, vy = 0, o) { const b = { id: this.id++, x, y, vx, vy, w: 0, ang: 0, lib: null, ...o }; this.billes.push(b); this.vn = 0; return b }

  // ---- étage d'orchestrion : deux côtés en miroir, chacun son circuit fermé de billes
  etage(E) {
    const R = this.R, { cx, yr, cap, canaux, sup } = E, yg = yr - (cap * 2 + 1.7) * R; E.yg = yg;
    for (const sx of [-1, 1]) {
      const C = canaux.filter(c => c.cote === sx).sort((a, b) => a.i - b.i); if (!C.length) continue; const m = E.m, uw = .15 + m + .06, uo = uw + 2 * R + .16, X = u => cx + sx * u, ry = u => yr + (u - .15) * TUNE.rail, gy = u => E.yb - (u - .15) * TAN - Math.max(0, u - (uw - TUNE.gen)) * TUNE.pen;
      const cote = { E, sx, C, uw, uo, ry, gy, lift: 0, marche: true, portes: [], volets: [], yBas: gy(uo) - .45, yHaut: ry(uw) + .12 }; cote.H = Math.ceil((cote.yHaut - cote.yBas) / PAL) * PAL; this.cotes.push(cote);
      let u0 = .15; const rail = (a, b) => b - a > .02 && this.seg(X(a), ry(a), X(b), ry(b), { r: .03, e: .05, mu: .3, bruit: 'rail' });
      for (const c of C) {
        const u = c.u = .15 + c.i + .31, h = R + .035, H = h + TUNE.trou; c.x = X(u); c.yg = yg; c.cote_ = cote; rail(c.i ? u0 : 9, u - H); u0 = u + H;
        for (const s of [-1, 1]) this.seg(X(u + s * H), ry(u + s * H) - .03, X(u + s * h), ry(u) - .2, { r: .025, e: .05, mu: .02, bruit: 'verre' }), this.seg(X(u + s * h), ry(u) - .2, X(u + s * h), yg - .02, { r: .025, e: .05, mu: .02, bruit: 'verre' });
        const P = this.seg(X(u - h), yg, X(u + h), yg, { r: .03, e: .02, mu: .2, mobile: true, porte: c }); cote.portes.push(P); c.porte = P;
        const f = this.seg(X(u - H), ry(u - H), X(u + H), ry(u + H), { r: .03, e: .05, mu: .3, mobile: true, on: false, bruit: 'rail' }), o = this.seg(X(u - H), ry(u - H), X(u - H - .06), ry(u - H) + .46, { r: .03, e: .05, mu: .05, mobile: true, bruit: 'volet' }); c.volet = { f, o, plein: false }; cote.volets.push(c.volet);
        const la = { t: 'lame', id: c.id, x: X(u - .05), y: c.yl, a: -sx * .36, L: .4, inst: c.inst, note: c.note, e: .42, canal: c }; c.lame = la; this.seg(...segPiece(la), { r: .07, e: la.e, mu: .04, p: la });
      }
      rail(u0, uw); { const z = C[0].i ? .15 : C[0].u - R - .035 - TUNE.trou; if (C[0].i) rail(.15, C[0].u - R - .035 - TUNE.trou); this.seg(X(z), ry(z), X(z), ry(z) + .6, { r: .03, e: .1 }) }
      for (let i = 0; i <= m; i++) { const u = .15 + i; if (i && i < m) this.seg(X(u), yg - .1, X(u), gy(u) + 2 * R + .35, { r: .03, e: 0, mu: .02, bruit: 'corde' }) } this.seg(X(.13), yg - .1, X(.13), gy(.15), { r: .03, e: 0, mu: .02 });
      this.seg(X(.1), gy(.1), X(uw - TUNE.gen), gy(uw - TUNE.gen), { r: .04, e: .08, mu: .3, bruit: 'bois' }); this.seg(X(uw - TUNE.gen), gy(uw - TUNE.gen), X(uo), gy(uo), { r: .04, e: .05, mu: .3, bruit: 'bois' });
      if (TUNE.toit) { this.seg(X(uw), gy(uw) + 2 * R + TUNE.ouv, X(uw - TUNE.toit), gy(uw - TUNE.toit) + 2 * R + TUNE.ouv, { r: .03, e: .05, mu: .02 }); this.seg(X(uw), gy(uw - TUNE.toit) + 2 * R + TUNE.ouv + .4, X(uw - TUNE.toit), gy(uw - TUNE.toit) + 2 * R + TUNE.ouv, { r: .03, e: .05, mu: .02 }) }
      this.seg(X(uw), gy(uw) + 2 * R + TUNE.ouv, X(uw), ry(uw), { r: .03, e: 0, mu: .02 }); this.seg(X(uo), gy(uo) - .3, X(uo), ry(uw) + .8, { r: .03, e: .05, mu: .02 }); this.seg(X(uo), ry(uw) + .8, X(uw - .2), ry(uw) + 1.15, { r: .03, e: .1, mu: .02 });
      cote.pal = []; for (let k = 0; k < Math.round(cote.H / PAL); k++) { const s = this.seg(X(uo - .02), 0, X(uw + .1), 0, { r: .035, e: .02, mu: .1, mobile: true, bruit: 'lift' }); s.k = k; cote.pal.push(s) } this.palettes(cote, 0);
      const inv = 1 / (2 * R); let reste = C.length * cap + sup; for (const c of C) for (let k = 0; k < cap && reste > 0; k++, reste--)this.bille(c.x, yg + .03 + R + k * 2 * R, 0, 0, { c: sx });
      for (const v of cote.volets) { v.plein = v.f.on = true; v.o.on = false } const nr = Math.floor((uw - .5) / (2 * R + .02)), ng = Math.floor((uw - 1) / (2 * R + .05)); for (let k = 0; reste > 0; k++, reste--) { if (k < nr) { const u = C[0].u + k * (2 * R + .02); this.bille(X(u), ry(u) + .05 + R, 0, 0, { c: sx }); continue } const q = k - nr, u = uw - .75 - (q % ng) * (2 * R + .05); this.bille(X(u), gy(u) + .05 + R + Math.floor(q / ng) * (2 * R + .03), 0, 0, { c: sx }) }
    }
    this.mob = this.cotes;
  }
  palettes(c, v) { const X = u => c.E.cx + c.sx * u; for (const s of c.pal) { const y = c.yBas + (c.lift + s.k * PAL) % c.H; s.y1 = y + .1; s.y2 = y - .04; s.x1 = X(c.uo - .02); s.x2 = X(c.uw + TUNE.bout); s.dx = s.x2 - s.x1; s.dy = s.y2 - s.y1; s.q = 1 / (s.dx * s.dx + s.dy * s.dy); s.vy = v } }
  liberer(c) { if (this.muets.has(c.piste)) return true; let b = null; for (const q of this.billes) if (q.c === c.cote && Math.abs(q.x - c.x) < .12 && q.y > c.yg && q.lib !== c && (!b || q.y < b.y) && q.y < c.yg + 3 * this.R) b = q; if (!b || b.y > c.yg + this.R + .12) { this.rates++; return false } b.lib = c; b.x = c.x; b.y = c.yg + .03 + this.R; b.vx = b.vy = b.w = 0; c.tir = this.t; c.crans = (c.crans || 0) + 1; this.bruits.push({ t: this.t, k: 'cran', x: c.x, y: c.yg, v: 1 }); return true }
  mecanismes() {
    const R = this.R; for (const c of this.cotes) {
      if (this.n % 8 === 0) { // embrayage de l'ascenseur, volets des tubes
        let plein = false; const xs = c.E.cx + c.sx * (c.uw - .55), ys = c.ry(c.uw); for (const b of this.billes) if (b.c === c.sx && Math.abs(b.x - xs) < .4 && b.y > ys - .2 && b.y < ys + 1 && Math.abs(b.vx) < .25 && Math.abs(b.vy) < .4) plein = true; c.marche = !plein;
        for (const [i, k] of c.C.entries()) { const v = c.volets[i]; let n = 0; const top = c.ry(k.u); for (const b of this.billes) if (b.c === c.sx && Math.abs(b.x - k.x) < R + .1 && b.y < top + R * .6 && b.y > k.yg && b.lib !== k) n++; const veut = n >= c.E.cap; if (veut !== v.plein) { let libre = true; if (veut) for (const b of this.billes) if (b.c === c.sx && Math.abs(b.x - k.x) < R + .1 && b.y > top - R - .03 && b.y < top + R * .6) { libre = false; break } if (libre) { v.plein = veut; v.f.on = veut; v.o.on = false; v.quand = this.t } } else if (!veut && !v.o.on) { let libre = true; for (const b of this.billes) if (b.c === c.sx && dist(b, v.o) < R + .035) { libre = false; break } v.o.on = libre } }
      }
      if (c.marche) c.lift += VL * TUNE.dv * this.h; this.palettes(c, c.marche ? VL * TUNE.dv : 0);
    }
  }
  pas() {
    const R = this.R, B = this.billes; this.n++; this.t = this.n * this.h;
    while (this.lanceurs.length && this.lanceurs[0].n < this.n) { const { p, i } = this.lanceurs.shift(); this.bille(p.x, p.y, p.vx || 0, p.vy || 0, { src: p.id, rang: i, coul: p.coul }); this.bruits.push({ t: this.t, k: 'lache', x: p.x, y: p.y, v: 1 }) }
    if (this.cotes.length) this.mecanismes(); if (this.avant) this.avant(this);
    if (B.length > 1) { if (this.vn-- <= 0) this.voisins(); for (let i = 0; i < this.vois.length; i += 2) this.choc(this.vois[i], this.vois[i + 1]) }
    for (let i = 0; i < B.length; i++) {
      const b = B[i]; b.vy -= G * this.h; b.x += b.vx * this.h; b.y += b.vy * this.h; b.ang += b.w * this.h;
      const cx = Math.floor(b.x), cy = Math.floor(b.y); if (b.cx !== cx || b.cy !== cy || b.cv !== this.cv) { b.cx = cx; b.cy = cy; b.cv = this.cv; b.cs = this.cases.get(cx * 4096 + cy) } const c = b.cs; if (c) for (let j = 0; j < c.length; j++)this.contact(b, c[j]);
      for (const k of this.cotes) if (k.sx === b.c && Math.abs(b.y - k.E.yg) < 14 && k.E.y0 < b.y && k.E.y1 > b.y) { const u = (b.x - k.E.cx) * k.sx; if (u > k.uw - R - .1) { for (const s of k.pal) { const d = s.y1 - b.y; if (d < .5 && d > -.5) this.contact(b, s) } } if (b.y > k.E.yg - .3 && u < k.uw) for (const c of k.C) { const d = u - c.u; if (d > .5 || d < -.5) continue; if (b.lib !== c) this.contact(b, c.porte); this.contact(b, c.volet.plein ? c.volet.f : c.volet.o) } if (b.lib && b.y < b.lib.yg - 2 * R) b.lib = null }
      for (const a of this.aig) { const p = a.p; this.contact(b, a.sens[a.s]); const pres = Math.abs(b.x - p.x) < p.L && Math.abs(b.y - p.y) < p.L; if (pres && a.dedans === null && b.y > p.y && b.y < p.y + p.L * .55) a.dedans = b.id; else if (a.dedans === b.id && (!pres || b.y < p.y - .1)) { a.dedans = null; a.s = -a.s; a.hist.push([this.t, a.s]); this.bruits.push({ t: this.t, k: 'clac', x: p.x, y: p.y, v: 1 }) } }
      if (b.y < this.vide) { this.bruits.push({ t: this.t, k: 'bac', x: b.x, y: b.y, v: 1 }); B.splice(i--, 1); this.vn = 0; this.sorties = (this.sorties || 0) + 1 }
    }
  }
  contact(b, s) {
    if (!s.on) return; let u = ((b.x - s.x1) * s.dx + (b.y - s.y1) * s.dy) * s.q; u = u < 0 ? 0 : u > 1 ? 1 : u; const nx = b.x - s.x1 - u * s.dx, ny = b.y - s.y1 - u * s.dy, l = this.R + s.r, d2 = nx * nx + ny * ny; if (d2 >= l * l || d2 === 0) return;
    const d = Math.sqrt(d2), ux = nx / d, uy = ny / d, rx = b.vx - s.vx, ry = b.vy - s.vy, vn = rx * ux + ry * uy; b.x += ux * (l - d); b.y += uy * (l - d); if (vn >= 0) return;
    const v = -vn, tx = -uy, ty = ux; let jn = v * (1 + (v < .5 ? 0 : s.e)); if (s.saut && v > .3) jn = v + s.saut;
    const vt = rx * tx + ry * ty - b.w * this.R, jm = s.mu * jn; let jt = -vt * 2 / 7; jt = jt > jm ? jm : jt < -jm ? -jm : jt;
    b.vx += ux * jn + tx * jt; b.vy += uy * jn + ty * jt; b.w -= jt * 2.5 / this.R;
    if (s.p && s.p.inst) { const k = s.p.id + '/' + b.id, a = this.touche.get(k), t = this.t - Math.min(this.h, (l - d) / v); this.touche.set(k, this.t); if (v > SEUIL && (a === undefined || this.t - a > .03)) this.notes.push({ t, bille: b.id, piece: s.p.id, inst: s.p.inst, note: s.p.note, piste: s.p.canal ? s.p.canal.piste : s.p.piste || 0, v, force: Math.min(1, v / 9), x: b.x, y: b.y, nx: ux, ny: uy }) }
    else if (v > .7) this.bruits.push({ t: this.t, k: s.saut ? 'ressort' : s.bruit || (s.p ? s.p.t : 'metal'), x: b.x, y: b.y, v, p: s.p && s.p.id });
    if (v < .5) b.roule = this.n;
  }
  voisins() { const B = this.billes, m = 2 * this.R + .16 * this.h / DT, V = this.vois = []; this.vn = 7; const S = B.slice().sort((a, b) => a.x - b.x || a.id - b.id); for (let i = 0; i < S.length; i++)for (let j = i + 1; j < S.length && S[j].x - S[i].x < m; j++)if (Math.abs(S[j].y - S[i].y) < m) V.push(S[i], S[j]) }
  choc(a, b) { if (a.lib || b.lib) return; const l = 2 * this.R, dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy; if (d2 >= l * l || d2 === 0) return; const d = Math.sqrt(d2), ux = dx / d, uy = dy / d, c = (l - d) * .5; a.x -= ux * c; a.y -= uy * c; b.x += ux * c; b.y += uy * c; const vn = (b.vx - a.vx) * ux + (b.vy - a.vy) * uy; if (vn >= 0) return; const j = -vn * (1 + (vn < -.6 ? .5 : 0)) / 2; a.vx -= ux * j; a.vy -= uy * j; b.vx += ux * j; b.vy += uy * j; if (vn < -.7) this.bruits.push({ t: this.t, k: 'choc', x: a.x, y: a.y, v: -vn }) }
  jusqua(t) { const n = Math.round(t / this.h); while (this.n < n) this.pas(); return this }
  fini() { return !this.lanceurs.length && !this.billes.length }
}
export function dist(b, s) { let u = ((b.x - s.x1) * s.dx + (b.y - s.y1) * s.dy) * s.q; u = u < 0 ? 0 : u > 1 ? 1 : u; const x = b.x - s.x1 - u * s.dx, y = b.y - s.y1 - u * s.dy; return Math.sqrt(x * x + y * y) }
