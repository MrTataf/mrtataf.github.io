// La machine : pièces + rails, simulation des billes, énergie, cycles. Aucun affichage ici.
import { RB, JEU, MATS, voie, repere, traceSol, mettreEnPente, MOTS, PENTE_MIN, PENTE_MAX } from './voies.js';
import { PIECES, GENRES, ports, corps, voiesPiece, liftDe, versMonde, versLocal, COUL } from './pieces.js';
export const DT = 1 / 240, VERSION_MOTEUR = 1; const D2 = 4 * RB * RB, IN = 2.5 / (RB * RB);
const M = { cx: 0, cy: 0, cz: 0, tx: 0, ty: 0, tz: 0, ux: 0, uy: 0, uz: 0 };
export const solBol = (b, r) => b.y + .22 * r + .16 * r * r - .035 / Math.max(r, .12);

export class Monde {
  constructor(d = {}) {
    this.g = d.g ?? 10; this.taille = d.taille ?? 5; this.libre = !!d.libre; this.id = d.id || 1; this.pieces = d.pieces || []; this.rails = d.rails || [];
    this.billes = []; this.stock = (d.billes || []).map(b => ({ ...b })); this.ev = []; this.t = 0; this.tic = 0; this.voies = new Map(); this.lifts = new Map(); this.actifs = new Map(); this.paires = []; this.ratio = 1; this.demande = 0; this.force = 0;
    this.sec = new Array(180).fill(0); this.secG = new Array(180).fill(0); this.is = 0; this.vecu = 0; this.cycles = 0; this.gain = 0; this.perdues = 0; this.dist = 0; this.nid = 1; this.coup = 0;
    for (const p of this.pieces) p.y ??= 0; this.assembler();
  }
  donnees() { return { v: 1, g: this.g, taille: this.taille, libre: this.libre, id: this.id, pieces: this.pieces.map(p => ({ ...p })), rails: this.rails.map(r => ({ ...r, via: r.via.map(v => [...v]) })), billes: this.toutes().map(b => ({ g: b.g, c: b.c, m: b.m })) } }
  toutes() { return [...this.billes, ...this.stock] }
  piece(id) { return this.pieces.find(p => p.id === id) }
  rail(id) { return this.rails.find(r => r.id === id) }

  /* ---------- Assemblage ---------- */
  assembler() {
    const avant = this.voies, V = new Map(), garde = (v, sig) => { const a = avant.get(v.cle); if (a && a.sig === sig) return a; v.sig = sig; return v };
    this.actifs.forEach(a => a.vu = 0); const L = new Map();
    for (const p of this.pieces) {
      const d = PIECES[p.t], sig = [p.t, p.x, p.y, p.z, p.r, p.h].join(); for (const v of voiesPiece(p)) { const w = garde(v, sig); w.portes = []; w.suiv = w.prec = null; w.fin = false; V.set(w.cle, w) }
      let A = this.actifs.get(p.id); if (!A) this.actifs.set(p.id, A = { phase: 0, cote: 0, ang: 0, w: 0, ouvre: 0, n: 0, passe: 0, occ: 0, file: 0, bloque: 0, tampon: [] }); A.vu = 1; A.p = p;
      const v = n => V.get(p.id + n);
      if (d.cat === 'lift') { const q = { ...liftDe(p), p, A }; q.n = Math.round(q.lt / d.espace); q.pas = q.lt / q.n; const o = this.lifts.get(p.id); q.place = o && o.n === q.n && o.sig === sig ? o.place : new Array(q.n).fill(null); q.sig = sig; q.e = v('e'); q.s = v('s'); q.e.fin = true; q.e.mur = .5; q.e.lift = q; L.set(p.id, q) }
      if (d.moulin) v('v').moulin = { ...d.moulin, A }; if (d.accel) v('v').accel = d.accel; if (d.cloche) v('v').cloche = { s: d.cloche, A, p };
      if (d.lames) v('e').zone = { t: 'lames', p, d: d.lames, s: v('s') }; if (d.bol) v('e').zone = { t: 'bol', p, d: d.bol, s: v('s') };
      if (p.t === 'aiguille' || p.t === 'trieur') { v('e').suiv = v('g'); v('e').choix = [v('g'), v('d')]; v('e').tri = { p, A }; v('g').prec = v('d').prec = v('e') }
      if (p.t === 'jonction') { v('a').suiv = v('b').suiv = v('s'); v('s').prec = v('a'); for (const n of 'ab') { const g = { s: v(n).len - .34, ouvert: true, A, n }; v(n).portes.push(g); A[n] = g } A.va = v('a'); A.vb = v('b'); A.vs = v('s') }
      if (d.sas) { const g = { s: d.sas, ouvert: false, A }; v('v').portes.push(g); A.porte = g; A.v = v('v') }
      if (d.cuve) { const g = { s: d.cuve, ouvert: false, A }; v('v').portes.push(g); A.porte = g; A.v = v('v') }
    }
    for (const [k, A] of this.actifs) if (!A.vu) this.actifs.delete(k);
    for (const r of this.rails) { const v = garde(this.voieRail(r), JSON.stringify([r.de, r.vers, r.mat, r.trace, r.via, this.bout(r.de, 's'), this.bout(r.vers, 'e')])); v.portes = []; V.set('r' + r.id, v) }
    for (const r of this.rails) { const v = V.get('r' + r.id), a = this.voiePort(V, r.de, 's'), b = this.voiePort(V, r.vers, 'e'); a.suiv = v; v.prec = a; v.suiv = b; if (!b.prec) b.prec = v; else if (b.nu === 'e' || b.nu === 'v' || b.nu === 'a' || b.nu === 'b') b.prec = v }
    this.voies = V;
    const ote = []; for (const [id, q] of this.lifts) { const n = L.get(id); if (!n || n.place !== q.place) q.place.forEach(b => b && ote.push(b)) } this.lifts = L; this.zones = [...V.values()].filter(v => v.zone).map(v => v.zone);
    for (const b of this.billes) if (b.mode === 'voie' && V.get(b.v.cle) !== b.v) ote.push(b); else if (b.mode === 'zone' && !this.zones.some(z => z.p.id === b.zo.p.id && V.get(b.zo.s.cle) === b.zo.s)) ote.push(b); else if (b.mode === 'zone') b.zo = this.zones.find(z => z.p.id === b.zo.p.id);
    for (const b of ote) this.ranger(b); this.indexer(); this.energie();
  }
  ranger(b) { const i = this.billes.indexOf(b); if (i < 0) return; this.billes.splice(i, 1); this.stock.push({ g: b.g, c: b.c, m: b.m }) }
  voiePort(V, [id, k], sens) { const p = this.piece(id), t = p.t; const n = sens === 's' ? (t === 'aiguille' || t === 'trieur' ? 'gd'[k] : ['jonction', 'lames', 'entonnoir'].includes(t) || PIECES[t].cat === 'lift' ? 's' : 'v') : t === 'jonction' ? 'ab'[k] : ['aiguille', 'trieur', 'lames', 'entonnoir'].includes(t) || PIECES[t].cat === 'lift' ? 'e' : 'v'; return V.get(id + n) }
  bout([id, k], sens) { return ports(this.piece(id))[sens][k] }
  voieRail(r) { const A = this.bout(r.de, 's'), B = this.bout(r.vers, 'e'), t = r.trace, sol = traceSol(A, B, r.via, t.R, t.m, t.k, t.o), e = mettreEnPente(sol, A.y, B.y); r.long = sol.long; r.pente = e.pente; return voie('r' + r.id, e.P, { mat: r.mat, rail: r.id }) }
  indexer() { this.cases = new Map(); for (const v of this.voies.values()) for (let i = 0; i <= v.n; i += 3) { const k = Math.floor(v.C[i * 3] * 2) + ',' + Math.floor(v.C[i * 3 + 1] * 2) + ',' + Math.floor(v.C[i * 3 + 2] * 2); let c = this.cases.get(k); if (!c) this.cases.set(k, c = []); c.push(v, i) } }
  energie() { let f = 0, d = 0; for (const p of this.pieces) { const D = PIECES[p.t]; if (D.force) f += D.force; if (D.conso) d += D.conso(p.h) * (D.cat === 'lift' ? 1 + ((p.n || 1) - 1) * .5 : 1) } this.force = f; this.demande = d; this.ratio = this.libre || d <= f ? 1 : f ? Math.max(.12, f / d) : .12 }

  /* ---------- Tracé des rails : essaie des dizaines de chemins, ne garde qu'un chemin vérifié ---------- */
  obstacles(sauf) { const O = { c: [], v: [] }; for (const p of this.pieces) for (const c of corps(p)) O.c.push({ ...c, id: p.id }); for (const v of this.voies.values()) if (!(v.rail && sauf?.has(v.rail)) && !(v.piece && sauf?.has('p' + v.piece))) O.v.push(v); return O }
  libreSur(P, O, de, vers) { // P : points du tracé, serrés de .06
    let s = 0; const tot = P.length * .06, G = new Map(), lim = this.taille + .3;
    for (let i = 0; i < P.length; i += 3) {
      const [x, y, z] = P[i]; s = i * .06; if (Math.abs(x) > lim || Math.abs(z) > lim) return false;
      for (const c of O.c) { if ((c.id === de && s < .5) || (c.id === vers && tot - s < .5)) continue; if (y > c.y0 - .3 && y < c.y1 + .25 && (x - c.x) ** 2 + (z - c.z) ** 2 < (c.r + .2) ** 2) return false }
      const kx = Math.floor(x), kz = Math.floor(z); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const L = G.get((kx + a) * 1000 + kz + b); if (L) for (const j of L) if (i - j > 24 && (x - P[j][0]) ** 2 + (z - P[j][2]) ** 2 < .23 && Math.abs(y - P[j][1]) < .5) return false }
      const k = kx * 1000 + kz; let L = G.get(k); if (!L) G.set(k, L = []); L.push(i);
    }
    for (const v of O.v) { const pa = v.piece === de, pb = v.piece === vers; for (let q = 0; q <= v.n; q += 4) { const X = v.C[q * 3], Y = v.C[q * 3 + 1], Z = v.C[q * 3 + 2], L0 = Math.floor(X), L2 = Math.floor(Z); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const L = G.get((L0 + a) * 1000 + L2 + b); if (L) for (const j of L) { const t = j * .06; if ((pa && t < .75) || (pb && tot - t < .75)) continue; if ((X - P[j][0]) ** 2 + (Z - P[j][2]) ** 2 < .21 && Math.abs(Y - P[j][1]) < .5) return false } } } }
    return true;
  }
  /** Cherche un tracé de `de` vers `vers`. Renvoie {trace, long, pente} ou {err}. */
  chercher(de, vers, via = [], veut = null, sauf = new Set()) {
    const A = this.bout(de, 's'), B = this.bout(vers, 'e'), dy = A.y - B.y; if (dy < .08) return { err: 'haut' }; const O = this.obstacles(sauf); let mieux = null, err = 'pente'; const cible = this.piece(vers[0]).t === 'boucle' ? .62 : .16;
    for (const R of [1.1, .8, 1.5, 2, .62]) for (const m of via.length ? ['LSL'] : MOTS) for (const o of [0, 1]) for (let k = 0; k <= 7; k++) {
      if (veut != null && k !== veut) continue; if (!k && o) continue; const sol = traceSol(A, B, via.map(v => [...v]), R, m, k, o); if (!sol) continue; const p = dy / sol.long; if (p < PENTE_MIN) break; if (k && p * 2 * Math.PI * R < .52) break; if (p > PENTE_MAX) continue;
      const cout = sol.long * .14 + Math.abs(Math.log(p / cible)) * (cible > .3 ? 6 : 2.2) + (R < .7 ? 2.5 : R < 1 ? .5 : 0) + k * .15; if (mieux && cout >= mieux.cout) continue; const e = mettreEnPente(sol, A.y, B.y); if (e.max > 1.4) continue; err = 'place';
      if (!this.libreSur(e.P, O, de[0], vers[0])) continue; mieux = { trace: { R, m, k, o }, long: sol.long, pente: p, cout, P: e.P };
    }
    return mieux || { err };
  }
  /** La pièce p tient-elle là ? (corps contre corps, voies contre corps, plateau) */
  tient(p, sauf = new Set()) {
    const C = corps(p), V = voiesPiece(p), O = this.obstacles(new Set([...sauf, 'p' + p.id])), lim = this.taille; for (const c of C) if (Math.abs(c.x) + c.r > lim + .2 || Math.abs(c.z) + c.r > lim + .2) return false; for (const v of V) if (Math.abs(v.C[0]) > lim + .2 || Math.abs(v.C[2]) > lim + .2 || Math.abs(v.C[v.n * 3]) > lim + .2 || Math.abs(v.C[v.n * 3 + 2]) > lim + .2) return false;
    for (const v of V) for (let i = 1; i < v.n * 3; i += 3) if (v.C[i] < .3) return false;
    const heurte = (c, v, m) => { for (let i = 0; i <= v.n; i += 3) { const x = v.C[i * 3], y = v.C[i * 3 + 1], z = v.C[i * 3 + 2]; if (y > c.y0 - .25 && y < c.y1 + .25 && (x - c.x) ** 2 + (z - c.z) ** 2 < (c.r + m) ** 2) return true } return false };
    for (const c of O.c) { if (c.id === p.id) continue; for (const q of C) if (q.y0 < c.y1 && q.y1 > c.y0 && (q.x - c.x) ** 2 + (q.z - c.z) ** 2 < (q.r + c.r) ** 2) return false; for (const v of V) if (heurte(c, v, .2)) return false }
    for (const w of O.v) { for (const c of C) if (heurte(c, w, .2)) return false; for (const v of V) for (let i = 0; i <= v.n; i += 5) for (let j = 0; j <= w.n; j += 5) if ((v.C[i * 3] - w.C[j * 3]) ** 2 + (v.C[i * 3 + 2] - w.C[j * 3 + 2]) ** 2 < .2 && Math.abs(v.C[i * 3 + 1] - w.C[j * 3 + 1]) < .5) return false }
    return true;
  }
  /** Points libres : sorties et entrées sans rail. */
  libres(sens) { const R = []; for (const p of this.pieces) ports(p)[sens].forEach((q, k) => { if (!this.rails.some(r => { const b = sens === 's' ? r.de : r.vers; return b[0] === p.id && b[1] === k })) R.push({ ...q, b: [p.id, k] }) }); return R }
  /** Relie deux points. Le rail est ajouté seulement si un vrai chemin existe. */
  relier(de, vers, mat, via = [], veut = null) { const c = this.chercher(de, vers, via, veut); if (c.err) return c; const r = { id: this.id++, de, vers, mat, via, trace: c.trace }; this.rails.push(r); this.assembler(); return { rail: r } }
  /** Déplace / tourne / règle une pièce ; ses rails se retracent. Rien ne change si un rail n'a plus de chemin. */
  bouger(p, ch) {
    const av = { ...p }, R = this.rails.filter(r => r.de[0] === p.id || r.vers[0] === p.id), tr = R.map(r => r.trace), sauf = new Set(R.map(r => r.id)); Object.assign(p, ch); const remet = err => { for (const k in ch) if (!(k in av)) delete p[k]; Object.assign(p, av); R.forEach((r, i) => r.trace = tr[i]); this.assembler(); return { err } };
    if (!this.tient(p, sauf)) return remet('place'); const vieux = this.voies; this.voies = new Map([...vieux].filter(([k, v]) => v.piece !== p.id && !(v.rail && sauf.has(v.rail)))); for (const v of voiesPiece(p)) this.voies.set(v.cle, v);
    for (const r of R) { const c = this.chercher(r.de, r.vers, r.via, null, sauf); if (c.err) { this.voies = vieux; return remet(c.err) } r.trace = c.trace; sauf.delete(r.id); this.voies.set('r' + r.id, this.voieRail(r)) } this.voies = vieux; this.assembler(); return { ok: 1 };
  }
  /** Insère une pièce traversée au milieu d'un rail : hauteur, sens et rails calculés tout seuls. */
  inserer(t, r, s, opts = {}) {
    const d = PIECES[t], v = this.voies.get('r' + r.id), A = this.bout(r.de, 's'), B = this.bout(r.vers, 'e'); if (d.chute == null) return { err: 'place' }; const dispo = A.y - B.y - d.chute; if (dispo < .25) return { err: 'haut' };
    const G = [], f0 = s / v.len; for (const df of [0, .04, -.04, .08, -.08, .13, -.13, .19, -.19]) { const f = f0 + df; if (f > .06 && f < .94) G.push(f) } const i = this.rails.indexOf(r), id = this.id; this.rails.splice(i, 1); const base = this.voies; this.voies = new Map(base); this.voies.delete('r' + r.id); let essais = 0;
    const rate = (e) => { this.voies = base; this.id = id; if (!this.rails.includes(r)) this.rails.splice(i, 0, r); return { err: e } };
    for (const f of G) { const q = repere(v, f * v.len), x0 = Math.round(q.cx * 2) / 2, z0 = Math.round(q.cz * 2) / 2, r0 = Math.round(Math.atan2(q.tz, q.tx) / (Math.PI / 4)); for (const dr of [0, 1, -1]) for (const part of t === 'boucle' ? [.75, .85, .6, .92] : [f, .5, .3, .7]) { if (essais++ > 60) return rate('place');
      const p = { id, t, x: x0, z: z0, r: ((r0 + dr) % 8 + 8) % 8, y: Math.round((A.y - dispo * part - d.chute) * 20) / 20, ...opts }; if (!this.tient(p)) continue; this.pieces.push(p); const V0 = this.voies; this.voies = new Map(V0); for (const w of voiesPiece(p)) this.voies.set(w.cle, w); const nbS = ports(p).s.length; let ok = null;
      const c1 = this.chercher(r.de, [id, 0]); if (!c1.err) { const r1 = { id: id + 1, de: r.de, vers: [id, 0], mat: r.mat, via: [], trace: c1.trace }; this.voies.set('r' + r1.id, this.voieRail(r1)); for (let k = 0; k < nbS && !ok; k++) { const c2 = this.chercher([id, k], r.vers); if (!c2.err) ok = [r1, { id: id + 2, de: [id, k], vers: r.vers, mat: r.mat, via: [], trace: c2.trace }] } }
      this.voies = V0; if (ok) { this.voies = base; this.id = id + 3; this.rails.push(...ok); this.assembler(); return { piece: p } } this.pieces.pop() } }
    return rate('place');
  }
  poser(t, x, z, r = 0, y = 0, opts = {}) { const d = PIECES[t], p = { id: this.id, t, x, z, r, y: d.sol ? 0 : y, ...opts }; if (d.h) p.h ??= d.h; if (!this.tient(p)) return { err: 'place' }; this.id++; this.pieces.push(p); this.assembler(); return { piece: p } }
  /** Retire une pièce. Si elle était au milieu d'un rail, le rail se referme. */
  retirer(p) { const e = this.rails.filter(r => r.vers[0] === p.id), s = this.rails.filter(r => r.de[0] === p.id); this.pieces.splice(this.pieces.indexOf(p), 1); this.rails = this.rails.filter(r => r.de[0] !== p.id && r.vers[0] !== p.id); this.assembler(); if (e.length === 1 && s.length === 1 && e[0].de[0] !== s[0].vers[0] | PIECES[p.t].cat !== 'lift') return this.relier(e[0].de, s[0].vers, e[0].mat); return {} }
  retirerRail(r) { this.rails.splice(this.rails.indexOf(r), 1); this.assembler() }
  ajouter(g = 'verre', c = 'bleu', m = 0) { this.stock.push({ g, c, m }) }

  /* ---------- Simulation ---------- */
  naitre(s, v, pos) { const G = GENRES[s.g], b = { g: s.g, c: s.c, m: s.m || 0, id: this.nid++, x: pos[0], y: pos[1], z: pos[2], vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, qx: Math.random() - .5, qy: Math.random() - .5, qz: Math.random() - .5, qw: .5, mode: 'porte', v: null, s: 0, G, d: 0, vus: new Set(), calme: 0, sol: 0, dep: this.t, tc: 0 }; const m = Math.hypot(b.qx, b.qy, b.qz, b.qw); b.qx /= m; b.qy /= m; b.qz /= m; b.qw /= m; this.billes.push(b); return b }
  emettre(e) { if (this.ev.length < 400) this.ev.push(e) }
  avancer(n = 1) { while (n--) this.pas() }
  pas() {
    this.tic++; this.t += DT; if (this.coup > 0) this.coup -= DT; if (this.tic % 240 === 0) this.seconde(); if (this.tic % 4 === 1) this.voisins();
    for (const q of this.lifts.values()) this.lift(q); this.mecanismes();
    for (let i = this.billes.length - 1; i >= 0; i--) { const b = this.billes[i]; if (b.mode === 'porte') continue; b.vy -= this.g * DT; const x = b.x, y = b.y, z = b.z; b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT; if (b.mode === 'voie') this.surVoie(b); else if (b.mode === 'zone') this.dansZone(b); else this.enVol(b, i); const m = Math.hypot(b.x - x, b.y - y, b.z - z); b.d += m; this.dist += m }
    this.chocs(); if (this.tic % 2 === 0) for (const b of this.billes) tourner(b, DT * 2);
  }
  /** Impulsion de contact : normale n sortante, rebond, frottement avec roulement. Renvoie l'impulsion normale. */
  contact(b, nx, ny, nz, e, mu, ex = 0) {
    const vn = b.vx * nx + b.vy * ny + b.vz * nz; if (vn >= 0 && !ex) return 0; const j = vn < 0 ? -vn * (1 + (vn < -.35 ? e : 0)) : 0; b.vx += j * nx; b.vy += j * ny; b.vz += j * nz;
    const rx = -RB * nx, ry = -RB * ny, rz = -RB * nz; let tx = b.vx + b.wy * rz - b.wz * ry, ty = b.vy + b.wz * rx - b.wx * rz, tz = b.vz + b.wx * ry - b.wy * rx; const a = tx * nx + ty * ny + tz * nz; tx -= a * nx; ty -= a * ny; tz -= a * nz; const vt = Math.hypot(tx, ty, tz); if (vt < 1e-7) return j;
    const jt = Math.min(mu * (j + ex), vt * 2 / 7) / vt, ix = -jt * tx, iy = -jt * ty, iz = -jt * tz; b.vx += ix; b.vy += iy; b.vz += iz; b.wx += (ry * iz - rz * iy) * IN; b.wy += (rz * ix - rx * iz) * IN; b.wz += (rx * iy - ry * ix) * IN; return j;
  }
  suivre(b, v, s) { if (b.v !== v) { b.v = v; if (v.piece) b.vus.add(v.piece) } b.s = s; b.mode = 'voie' }
  surVoie(b) {
    let v = b.v, s = b.s, f = repere(v, s, M), dx = b.x - f.cx, dy = b.y - f.cy, dz = b.z - f.cz; s += dx * f.tx + dy * f.ty + dz * f.tz;
    if (s > v.len) { if (v.zone) return this.entrerZone(b, v.zone); let w = v.suiv; if (v.tri) w = this.trier(b, v); if (w) { b.lib = v; this.suivre(b, w, s = s - v.len); v = w } else if (v.fin) s = v.len; else return this.lacher(b) }
    else if (s < 0) { let w = v.prec; if (v.nu === 's' && b.lib && b.lib.suiv === v) w = b.lib; if (w && w.zone == null) { this.suivre(b, w, s = w.len + s); v = w } else if (w || v.lift || !w) { if (s < -.02) s = 0; const T = repere(v, 0, M), t = b.vx * T.tx + b.vy * T.ty + b.vz * T.tz; if (t < 0) { b.vx -= t * T.tx; b.vy -= t * T.ty; b.vz -= t * T.tz } } }
    f = repere(v, s, M); dx = b.x - f.cx; dy = b.y - f.cy; dz = b.z - f.cz; const e = dx * f.tx + dy * f.ty + dz * f.tz; s = Math.max(0, Math.min(v.len, s + e)); if (Math.abs(e) > 1e-4) { f = repere(v, s, M); dx = b.x - f.cx; dy = b.y - f.cy; dz = b.z - f.cz } b.s = s;
    const ux = f.ux, uy = f.uy, uz = f.uz, rx = f.ty * uz - f.tz * uy, ry = f.tz * ux - f.tx * uz, rz = f.tx * uy - f.ty * ux, u = dx * rx + dy * ry + dz * rz, w = dx * ux + dy * uy + dz * uz;
    let nx = 0, ny = 0, nz = 0, pen = 0, mu = .45;
    if (v.tube || w <= 0) { const m = Math.hypot(u, w); if (m > JEU) { pen = m - JEU; const a = -u / m, c = -w / m; nx = a * rx + c * ux; ny = a * ry + c * uy; nz = a * rz + c * uz } }
    else if (w <= v.mur) { const m = Math.abs(u); if (m > JEU) { mu = .1; pen = m - JEU; const a = -Math.sign(u); nx = a * rx; ny = a * ry; nz = a * rz } } else return this.lacher(b);
    if (pen) { b.x += pen * nx; b.y += pen * ny; b.z += pen * nz; let ex = 0;
      // dans un creux, la voie dévie la bille sans lui voler d'énergie
      if (b.tv === v) { const ax = f.tx - b.tx, ay = f.ty - b.ty, az = f.tz - b.tz_, h = ax * nx + ay * ny + az * nz; if (h > 0) { const q = b.vx * b.tx + b.vy * b.ty + b.vz * b.tz_; b.vx += q * ax; b.vy += q * ay; b.vz += q * az; ex = Math.abs(q) * h }
        const px = b.ty * f.tz - b.tz_ * f.ty, py = b.tz_ * f.tx - b.tx * f.tz, pz = b.tx * f.ty - b.ty * f.tx, wx = b.wx, wy = b.wy, wz = b.wz; b.wx += py * wz - pz * wy; b.wy += pz * wx - px * wz; b.wz += px * wy - py * wx }
      const j = this.contact(b, nx, ny, nz, b.G.e * .6, mu, ex), q = .03 / RB; b.wx += (ny * b.vz - nz * b.vy) * q - b.wx * .03; b.wy += (nz * b.vx - nx * b.vz) * q - b.wy * .03; b.wz += (nx * b.vy - ny * b.vx) * q - b.wz * .03; if (j > .55 && pen > .002) this.emettre({ t: 'choc', x: b.x, y: b.y, z: b.z, f: j * b.G.m, m: v.son, g: b.g }) }
    b.tv = v; b.tx = f.tx; b.ty = f.ty; b.tz_ = f.tz;
    let vt = b.vx * f.tx + b.vy * f.ty + b.vz * f.tz; const fr = Math.exp(-v.k * b.G.k * DT), a = Math.abs(vt), k = (a < 1e-6 ? 1 : fr * Math.max(0, 1 - .045 * b.G.k * DT / a)) - 1; b.vx += k * vt * f.tx; b.vy += k * vt * f.ty; b.vz += k * vt * f.tz; vt *= 1 + k; const kw = 1 + k; b.wx *= kw; b.wy *= kw; b.wz *= kw;
    const but = p => { const d = s - p; b.x -= d * f.tx; b.y -= d * f.ty; b.z -= d * f.tz; b.s = p; if (vt > 0) { const q = vt * (vt > .4 ? 1.12 : 1); b.vx -= q * f.tx; b.vy -= q * f.ty; b.vz -= q * f.tz; if (vt > .3) this.emettre({ t: 'butee', x: b.x, y: b.y, z: b.z, f: vt * b.G.m }) } };
    for (const g of v.portes) if (!g.ouvert && s < g.s && s + RB > g.s - .0) but(g.s - RB);
    if (v.fin && s > v.len - .005) but(v.len - .005);
    if (v.accel && s > v.accel.a && s < v.accel.b) { const c = v.accel.v * Math.min(1, this.ratio * 1.1); if (vt < c) { const q = Math.min(c - vt, 55 * DT); b.vx += q * f.tx; b.vy += q * f.ty; b.vz += q * f.tz; const o = q / RB; b.wx += (uy * f.tz - uz * f.ty) * o; b.wy += (uz * f.tx - ux * f.tz) * o; b.wz += (ux * f.ty - uy * f.tx) * o } }
    if (v.moulin) { const m = v.moulin, h = m.y + JEU, amp = Math.sqrt(m.R * m.R - (m.y - .1) ** 2) || .3, X = s - m.s; if (Math.abs(X) < .52) { const pa = Math.PI * 2 / m.n, aB = Math.atan2(X, h), ab = Math.floor((m.A.ang - aB) / pa) * -1, dv = aB + ab * pa - m.A.ang, vp = m.A.w * h; if (dv > -.32 && dv < .3 && vt > vp && dv > -.27) { const j = (vt - vp) * .55, inv = j * .35; b.vx -= inv * f.tx; b.vy -= inv * f.ty; b.vz -= inv * f.tz; m.A.w += j / h * .75; if (j > .12) this.emettre({ t: 'pale', x: b.x, y: b.y, z: b.z, f: j }) } } }
    if (v.cloche && b.cl !== v && s > v.cloche.s) { b.cl = v; v.cloche.A.coup = this.t; v.cloche.A.n++; this.emettre({ t: 'cloche', x: b.x, y: b.y, z: b.z, n: v.cloche.p.note ?? 4, f: Math.min(2, .4 + a * .3), id: v.cloche.p.id }) } else if (b.cl && b.cl !== v) b.cl = null;
    // une bille arrêtée sans raison pendant 12 s est repêchée, jamais perdue
    if (a < .02) { b.calme += DT; if (b.calme > 10 && !v.fin && !v.portes.some(g => g.s > s - .1)) { b.calme = 0; if (!this.devant(b, v, s)) { this.emettre({ t: 'panne', x: b.x, y: b.y, z: b.z, id: v.piece, r: v.rail }); this.repecher(b) } } } else b.calme = 0;
  }
  /** Une bille arrêtée juste devant celle-ci ? (alors c'est une file d'attente, pas une panne) */
  devant(b, v, s) { return this.billes.some(o => o !== b && o.mode === 'voie' && (o.v === v ? o.s > s && o.s - s < .4 : o.v === v.suiv && v.len - s + o.s < .4)) }
  trier(b, v) { const { p, A } = v.tri, d = PIECES[p.t]; let k; if (p.t === 'aiguille') { k = A.cote; A.cote ^= 1 } else { const q = p.regle ?? d.regle; k = b.c === q && b.g !== 'acier' || b.g === q ? 0 : 1; if (A.cote !== k) A.cote = k; A.n++ } this.emettre({ t: 'clac', x: b.x, y: b.y, z: b.z }); if (!v.choix[k].suiv && v.choix[1 - k].suiv && p.t === 'aiguille') { k = 1 - k } return v.choix[k] }
  lacher(b) { b.mode = 'vol'; b.v = null; b.sol = 0 }
  repecher(b) { this.perdues++; this.emettre({ t: 'repeche', x: b.x, y: b.y, z: b.z }); this.ranger(b) }
  entrerZone(b, z) { b.mode = 'zone'; b.zo = z; b.v = null; b.vus.add(z.p.id); b.tz = 0; b.lk = -1 }
  dansZone(b) {
    const z = b.zo, d = z.d, p = z.p, a = p.r * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); let [x, y, w] = versLocal(p, b.x, b.y, b.z); b.tz += DT; const vers = (nx, ny, nz) => [nx * c - nz * s, ny, nx * s + nz * c], pousse = (nx, ny, nz, q, e, mu) => { const n = vers(nx, ny, nz); b.x += n[0] * q; b.y += n[1] * q; b.z += n[2] * q; return this.contact(b, n[0], n[1], n[2], e, mu) };
    const sortir = () => { let best = 0, bd = 9; const v = z.s; for (let i = 0; i <= Math.min(v.n, 40); i++) { const q = i * 3, m = (v.C[q] - b.x) ** 2 + (v.C[q + 1] - b.y) ** 2 + (v.C[q + 2] - b.z) ** 2; if (m < bd) { bd = m; best = i } } b.lib = null; this.suivre(b, v, best * v.h) };
    if (z.t === 'bol') {
      const r = Math.hypot(x, w); if (r < d.trou && y < .92) return sortir(); if (r > d.R - .02) { pousse(-x / r, 0, -w / r, r - d.R + .02, .2, .1) } const h = solBol(d, r); if (y < h && r > .13) { const g = .22 + .32 * r + .035 / (r * r), m = Math.hypot(1, g); pousse(-g / m * x / r, 1 / m, -g / m * w / r, (h - y) / m, .25, .3); const k = Math.exp(-.15 * b.G.k * DT); b.vx *= k; b.vz *= k }
      if (b.tz > 60) return this.repecher(b); return;
    }
    // cascade de lames : la bille rebondit réellement d'une lame à l'autre
    if (Math.abs(w) > .1) pousse(0, 0, -Math.sign(w), Math.abs(w) - .1, .3, .1); if (x > d.fx && y > .3) pousse(-1, 0, 0, x - d.fx, .25, .1); if (x < -.85 && y < 1.6) pousse(1, 0, 0, -.85 - x, .2, .1);
    const ca = Math.cos(d.a), sa = Math.sin(d.a); for (let k = 0; k < d.n; k++) { const X = x - (d.x + k * d.dx), Y = y - (d.y - k * d.dy), l = X * ca + Y * sa, h = -X * sa + Y * ca; if (Math.abs(l) < d.l + RB * .6 && Math.abs(h) < RB + .025) { const cl = Math.max(-d.l, Math.min(d.l, l)), e = l - cl, m = Math.hypot(e, h) || 1; if (m < RB + .025) { const nx = (e * ca - h * sa) / m, ny = (e * sa + h * ca) / m, j = pousse(nx, ny, 0, RB + .025 - m, .5 + b.G.e * .3, .25); if (j > .3 && (b.lk !== k || j > .9)) { b.lk = k; this.emettre({ t: 'lame', x: b.x, y: b.y, z: b.z, n: k, f: Math.min(3, j), id: p.id }); this.actifs.get(p.id)['l' + k] = this.t } [x, y, w] = versLocal(p, b.x, b.y, b.z) } } }
    if (y < .2 && x > .8) { const k = .4; b.vy *= k; return sortir() } if (y < -.4 || b.tz > 12) return this.lacher(b);
  }
  enVol(b, i) {
    if (b.y < RB) { b.y = RB; const j = this.contact(b, 0, 1, 0, b.G.e, .4); if (j > .4) this.emettre({ t: 'choc', x: b.x, y: b.y, z: b.z, f: j * b.G.m, m: 0, g: b.g }); const k = Math.exp(-.8 * DT); b.vx *= k; b.vz *= k; b.wx *= k; b.wz *= k; b.sol += DT; if (b.sol > 2.2 || Math.hypot(b.x, b.z) > this.taille * 1.5 + 2) return this.repecher(b) }
    const X = Math.floor(b.x * 2), Y = Math.floor(b.y * 2), Z = Math.floor(b.z * 2); let bd = .2, bv = null, bi = 0; for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) for (let e = -1; e < 2; e++) { const L = this.cases.get((X + a) + ',' + (Y + c) + ',' + (Z + e)); if (L) for (let q = 0; q < L.length; q += 2) { const v = L[q], k = L[q + 1] * 3, m = (v.C[k] - b.x) ** 2 + (v.C[k + 1] - b.y) ** 2 + (v.C[k + 2] - b.z) ** 2; if (m < bd) { bd = m; bv = v; bi = L[q + 1] } } }
    if (!bv) return; const f = repere(bv, bi * bv.h, M), dx = b.x - f.cx, dy = b.y - f.cy, dz = b.z - f.cz, s = dx * f.tx + dy * f.ty + dz * f.tz, ax = dx - s * f.tx, ay = dy - s * f.ty, az = dz - s * f.tz, w = ax * f.ux + ay * f.uy + az * f.uz, m = Math.hypot(ax, ay, az), u = Math.sqrt(Math.max(0, m * m - w * w)); if (Math.abs(s) > .12) return;
    if (!bv.tube && u < .14 && w > -.05 && w < bv.mur) return this.suivre(b, bv, bi * bv.h + s); if (m < .4 && (bv.tube || w < .1)) { const n = [ax / m, ay / m, az / m]; b.x += n[0] * (.4 - m); b.y += n[1] * (.4 - m); b.z += n[2] * (.4 - m); this.contact(b, ...n, b.G.e, .3) }
  }
  voisins() {
    const G = this.gr ||= new Map(), B = this.billes, P = this.paires; G.clear(); P.length = 0; const c = .55, L = (2 * RB + .16) ** 2;
    for (let i = 0; i < B.length; i++) { const b = B[i]; if (b.mode === 'porte') continue; const X = Math.floor(b.x / c) + 500, Y = Math.floor(b.y / c) + 500, Z = Math.floor(b.z / c) + 500; for (let x = X - 1; x <= X + 1; x++) for (let y = Y - 1; y <= Y + 1; y++) for (let z = Z - 1; z <= Z + 1; z++) { const q = G.get(x * 1e6 + y * 1e3 + z); if (q) for (const o of q) if ((o.x - b.x) ** 2 + (o.y - b.y) ** 2 + (o.z - b.z) ** 2 < L) P.push(b, o) } const k = X * 1e6 + Y * 1e3 + Z; let q = G.get(k); if (!q) G.set(k, q = []); q.push(b) }
  }
  chocs() {
    const P = this.paires; for (let i = 0; i < P.length; i += 2) { const a = P[i], b = P[i + 1]; if (a.mode === 'porte' || b.mode === 'porte') continue; let x = b.x - a.x, y = b.y - a.y, z = b.z - a.z; const d2 = x * x + y * y + z * z; if (d2 >= D2 || d2 < 1e-9) continue; const d = Math.sqrt(d2); x /= d; y /= d; z /= d; const wa = 1 / a.G.m, wb = 1 / b.G.m, W = wa + wb, c = (2 * RB - d) * .6 / W; a.x -= x * c * wa; a.y -= y * c * wa; a.z -= z * c * wa; b.x += x * c * wb; b.y += y * c * wb; b.z += z * c * wb;
      const vn = (b.vx - a.vx) * x + (b.vy - a.vy) * y + (b.vz - a.vz) * z; if (vn >= 0) continue; const j = -vn * (1 + (vn < -.25 ? (a.G.e + b.G.e) * .8 : 0)) / W; a.vx -= x * j * wa; a.vy -= y * j * wa; a.vz -= z * j * wa; b.vx += x * j * wb; b.vy += y * j * wb; b.vz += z * j * wb; if (-vn > .22) this.emettre({ t: 'bille', x: a.x, y: a.y, z: a.z, f: j, g: a.g, g2: b.g }) }
  }
  /* --- remontées : contrainte mécanique, une bille par logement --- */
  lift(q) {
    const A = q.A, p = q.p, D = PIECES[p.t]; let der = null; for (const b of this.billes) if (b.v === q.s && b.mode === 'voie' && (!der || b.s < der.s)) der = b; const plein = der && der.s < 2 * RB + .02; const cad = D.cad[(p.n || 1) - 1] / 60 * this.ratio * (this.coup > 0 ? 2 : 1); A.cad = cad * 60; let dl = cad * q.pas * DT;
    if (plein) { for (let k = 0; k < q.n; k++) { const l = (A.phase + k * q.pas) % q.lt; if (q.place[k] && l + dl >= q.lc) { A.bloque += DT; dl = 0; break } } } A.vit = dl / DT; const ph = A.phase; A.phase = (ph + dl) % q.lt;
    if (dl) for (let k = 0; k < q.n; k++) {
      const l0 = (ph + k * q.pas) % q.lt, l = (ph + dl + k * q.pas) % q.lt; let b = q.place[k];
      if (l < l0) { A.passe++; this.emettre({ t: 'cran', x: p.x, y: .5, z: p.z, k: p.t }); if (!b) b = this.charger(q, k); if (b) A.tampon.push(this.t) }
      if (!b) continue; if (l >= q.lc) { q.place[k] = null; this.suivre(b, q.s, Math.min(.03 + l - q.lc, q.s.len)); const f = repere(q.s, b.s, M); b.x = f.cx; b.y = f.cy - JEU; b.z = f.cz; const v = Math.min(.7, .3 + dl / DT * .5); b.vx = f.tx * v; b.vy = f.ty * v; b.vz = f.tz * v; b.wx = (f.uy * f.tz - f.uz * f.ty) * v / RB; b.wy = (f.uz * f.tx - f.ux * f.tz) * v / RB; b.wz = (f.ux * f.ty - f.uy * f.tx) * v / RB; continue }
      const g = q.pos(l), m = versMonde(p, g[0], g[1], g[2]), e = Math.min(1, l / .22), x = b.ox + (m[0] - b.ox) * e, y = b.oy + (m[1] - b.oy) * e, z = b.oz + (m[2] - b.oz) * e; b.vx = (x - b.x) / DT; b.vy = (y - b.y) / DT; b.vz = (z - b.z) / DT; b.x = x; b.y = y; b.z = z; if (p.t === 'vis') { b.wx = b.wz = 0; b.wy = -cad * 9 } else { b.wx *= .99; b.wy *= .99; b.wz *= .99 }
    }
  }
  charger(q, k) {
    let b = null; for (const o of this.billes) if (o.v === q.e && o.mode === 'voie' && o.s > q.e.len - .12) { b = o; break } if (b) this.valider(b, q.p); else if (this.stock.length) { const f = repere(q.e, q.e.len, M); b = this.naitre(this.stock.shift(), q.e, [f.cx, f.cy - JEU, f.cz]) } if (!b) return null;
    b.mode = 'porte'; b.v = null; b.lift = q; b.ox = b.x; b.oy = b.y; b.oz = b.z; b.d = 0; b.vus.clear(); b.dep = this.t; b.calme = 0; q.place[k] = b; return b;
  }
  /** Un cycle n'est payé qu'ici : la bille a vraiment fait le trajet et une remontée la reprend. Chaque mécanisme compte une fois. */
  valeur(b) { let v = 1 + b.d * .06; for (const id of b.vus) { const p = this.piece(id); if (p) v += PIECES[p.t].bonus || 0 } return v * b.G.v }
  valider(b, p) { if (b.d < 1.5) return; const v = this.valeur(b); this.cycles++; this.gain += v; this.sec[this.is]++; this.secG[this.is] += v; b.tc = this.t - b.dep; this.tour = this.tour ? this.tour * .95 + b.tc * .05 : b.tc; this.emettre({ t: 'cycle', x: b.x, y: b.y, z: b.z, v, c: b.c, g: b.g, vus: [...b.vus], p: p.id }) }
  mecanismes() {
    for (const A of this.actifs.values()) { const p = A.p, D = PIECES[p.t];
      if (D.moulin) { A.ang += A.w * DT; A.w *= Math.exp(-.9 * DT) }
      else if (p.t === 'jonction') { if (this.tic % 8) continue; const proche = v => this.billes.some(b => b.v === v && b.mode === 'voie' && b.s > v.len - .85), occ = v => this.billes.some(b => b.v === v && b.mode === 'voie' && b.s > v.len - .36), sort = this.billes.some(b => b.v === A.vs && b.mode === 'voie' && b.s < .3), a = proche(A.va), b = proche(A.vb), oa = occ(A.va), ob = occ(A.vb); if (oa || ob) { A.a.ouvert = oa; A.b.ouvert = ob && !oa; A.cote = oa ? 1 : 0 } else if (sort) { A.a.ouvert = A.b.ouvert = false } else if (a && b) { A.a.ouvert = !A.cote; A.b.ouvert = !!A.cote } else { A.a.ouvert = !b; A.b.ouvert = !a } }
      else if (p.t === 'tour') { const T = 60 / (p.cadence ?? D.cadence); if (A.porte.ouvert) { if (!this.billes.some(b => b === A.b && b.v === A.v && b.s < D.sas + .02)) { A.porte.ouvert = false; this.emettre({ t: 'clac', x: p.x, y: p.y, z: p.z }) } } else if (this.t - (A.der || 0) >= T) { const b = this.billes.find(b => b.v === A.v && b.mode === 'voie' && b.s > D.sas - RB - .03 && b.s < D.sas); if (b) { A.b = b; A.der = this.t; A.porte.ouvert = true } } if (this.tic % 60 === 0) A.file = this.billes.filter(b => b.v === A.v && b.s < D.sas).length }
      else if (p.t === 'sas') { if (this.tic % 4) continue; const n = this.billes.filter(b => b.v === A.v && b.mode === 'voie' && b.s < D.sas).length; A.file = n; if (!A.porte.ouvert) { if (n >= Math.min(7, p.lot ?? D.lot)) { const pr = this.billes.filter(b => b.v === A.v && b.mode === 'voie' && b.s > D.sas - 2 * RB * (p.lot ?? D.lot) - .1 && b.s < D.sas && Math.hypot(b.vx, b.vy, b.vz) < .15).length; if (pr >= Math.min(7, p.lot ?? D.lot)) { A.porte.ouvert = true; this.emettre({ t: 'clac', x: p.x, y: p.y, z: p.z }) } } } else if (!n) A.porte.ouvert = false }
      else if (p.t === 'teinture') { if (A.porte.ouvert) { if (!this.billes.some(b => b === A.b && b.v === A.v && b.s < D.cuve + .02)) { A.porte.ouvert = false; A.b = null } } else { const b = this.billes.find(b => b.v === A.v && b.mode === 'voie' && b.s > D.cuve - RB - .02 && b.s < D.cuve); if (b) { if (A.b !== b) { A.b = b; A.deb = 0 } A.deb += DT * this.ratio; if (A.deb > D.duree) { const c = p.couleur ?? D.couleur; if (b.c !== c) { b.c = c; A.n++ } A.porte.ouvert = true; this.emettre({ t: 'teinte', x: b.x, y: b.y, z: b.z, c }) } } } }
    }
  }
  seconde() {
    this.is = (this.is + 1) % 180; this.sec[this.is] = 0; this.secG[this.is] = 0; this.vecu++; this.demi = this.demi || 0;
    for (const q of this.lifts.values()) { const A = q.A; A.occ += (q.place.filter((b, k) => b).length / Math.max(1, Math.floor(q.lc / q.pas)) - A.occ) * .1; let f = 0; const vus = new Set(); for (let v = q.e; v && f < 99 && !vus.has(v); v = v.prec) { vus.add(v); let n = 0; for (const b of this.billes) if (b.v === v && b.mode === 'voie' && Math.hypot(b.vx, b.vy, b.vz) < .22) n++; f += n; if (!n && v !== q.e) break } A.file = f; A.fileM = (A.fileM || 0) * .9 + f * .1; while (A.tampon.length && A.tampon[0] < this.t - 60) A.tampon.shift() }
  }
  /** Cadences mesurées sur les n dernières secondes réellement simulées. */
  mesure(n = 60) { const k = Math.min(n, this.vecu, 179); let c = 0, g = 0; for (let i = 1; i <= k; i++) { const j = (this.is - i + 360) % 180; c += this.sec[j]; g += this.secG[j] } return k ? { min: c / k * 60, gain: g / k * 60, sur: k } : { min: 0, gain: 0, sur: 0 } }
  /** État d'une remontée : 0 fluide, 1 presque pleine, 2 saturée. */
  etat(q) { const f = q.A.fileM || 0; return f > 4 || (this.stock.length > 3 && q.A.occ > .8) ? 2 : f > 1.8 || q.A.occ > .85 ? 1 : 0 }
}
function tourner(b, dt) { const x = b.wx * dt * .5, y = b.wy * dt * .5, z = b.wz * dt * .5, { qx, qy, qz, qw } = b; b.qx += x * qw + y * qz - z * qy; b.qy += y * qw + z * qx - x * qz; b.qz += z * qw + x * qy - y * qx; b.qw += -x * qx - y * qy - z * qz; const m = 1 / Math.hypot(b.qx, b.qy, b.qz, b.qw); b.qx *= m; b.qy *= m; b.qz *= m; b.qw *= m }

/* ---------- Machines toutes faites ---------- */
export const depart = () => { const m = new Monde({ taille: 4 }); const a = m.poser('godets', -2, 0, 2, 0, { h: 3 }).piece; m.poser('ressort', -3, -2.5, 1); m.relier([a.id, 0], [a.id, 0], 'bois'); m.ajouter('verre', 'bleu', 0); return m };
