// Le monde physique d'un tableau : cibles, billes, explosions, arcs, champs, trous noirs. Ne connaît ni l'écran ni le son.
// Il avance à pas fixe (240 par seconde) et raconte ce qui se passe dans `ev`. Un tir = [angle en 1/20 de degré, numéro du pas].
import { PAS, G, VMAX, sin, cos, distance, N, rebond, choc, borner } from './physique.js';
import { Alea } from './alea.js'; import { gagner, absolu, MULT, RESTE } from './chaos.js';
import { AM } from './ameliorations.js'; import { REL } from './reliques.js'; import { SYN, complete } from './synergies.js';
export const VERSION_MOTEUR = 1, L = 10, H = 16, LX = 5, LY = .95, CANON = .8, V0 = 12.5, AMAX = 1640, RB = .2;
// Limites du jeu, affichées dans l'aide : elles font partie des règles et ne dépendent jamais de l'appareil.
export const LIM = { billes: 160, eclats: 140, reactions: 14, profondeur: 14, generation: 4, tir: 60 * 240, bille: 40 * 240 };
const D2R = 3.141592653589793 / 3600;
export const POINTS = { n: 100, r: 250, or: 1000, x: 200, c: 150, v: 200, m: 200, p: 150, cage: 400, plaque: 300 };
const SOLIDE = { mur: 1, bumper: 1, levier: 1, ressort: 1 }, RESTI = { mur: .62, bumper: .9, ressort: .8, levier: .6, c: .84, plaque: .7, or: .8 };

export class Monde {
  // cfg : { tab, graine, am: { id: niveau }, rel: [id], hp, billes, reglages }
  constructor(cfg) {
    this.cfg = cfg; this.al = new Alea(cfg.graine || 1); this.tick = 0; this.E = []; this.B = []; this.ecl = []; this.R = []; this.champs = []; this.trous = []; this.ev = []; this.T = []; this.nid = 1;
    this.jauge = 0; this.palier = 0; this.absolu = 0; this.nAbs = 0; this.score = 0; this.combo = 0; this.vol = false; this.t0 = 0; this.tirs = 0; this.fini = ''; this.phase = 0; this.dbl = 0; this.pris = 0; this.or = 0; this.finT = 0; this.leviers = {}; this.synV = {}; this.c = {};
    this.stats = { billes: 0, max: 0, detruits: 0, booms: 0, arcs: 0, chaine: 0, mult: 1 };
    const g = cfg.reglages || {}; this.st = { degats: 1, taille: 1, resti: 0, g: g.g ?? 1, vit: g.vit ?? 1, portee: 2.4, sauts: 0, arcD: 1, souffle: 1, boomD: 2, panier: 1, previ: 1, mur: 0, attire: 0, repousse: 0, chaos: 1, absolu: 1, tramp: 0, faille: 0, sat: 0, eclats: 0, reserve: 0, billesMax: LIM.billes, elan: 0, foret: 0, lent: 1, or: 1, acier: 1, titan: 0, murCharge: 0, arcFaille: 0, tesla: 0, prop: 1, derniere: 1, tirMulti: 0, boomBoom: 1, cometeBoom: 0, trouNova: 0, champV: 0, ouvre: 0, second: 1 };
    this.brancher(); if (g.taille) this.st.taille *= g.taille; if (g.resti) this.st.resti += g.resti; if (g.billesMax) this.st.billesMax = g.billesMax; if (g.multi) this.st.tirMulti += g.multi - 1; if (g.degats) this.st.degats *= g.degats; if (g.souffle) this.st.souffle *= g.souffle; if (g.portee) this.st.portee *= g.portee;
    this.reserve = Math.max(1, (cfg.billes ?? cfg.tab.billes) + (g.fixe ? 0 : this.st.reserve)); this.phases = 0; cfg.tab.E.forEach((e, i) => { this.phases = Math.max(this.phases, e.ph || 0) }); this.poser(0); this.grille();
  }
  // ---- améliorations, reliques et synergies : réglages puis réactions, toujours dans l'ordre du catalogue
  brancher() {
    const am = this.cfg.am || {}, rel = this.cfg.rel || []; this.sur = {}; this.familles = {}; const brancher = (o, n) => { if (o.st) o.st(this.st, n); for (const k in o.on || {}) (this.sur[k] ||= []).push([o.on[k], n]) };
    for (const a of AM) if (am[a.id]) { this.familles[a.f] = (this.familles[a.f] || 0) + am[a.id]; brancher(a, am[a.id]) } for (const r of REL) if (rel.includes(r.id)) brancher(r, 1); this.syn = SYN.filter(s => complete(s, am, rel)); for (const s of this.syn) brancher(s, 1);
  }
  appel(k, ...a) { const L = this.sur[k]; if (L) for (const [f, n] of L) f(this, n, ...a) }
  emet(n, o) { o.n = n; o.t = this.tick; this.ev.push(o) }
  // une synergie nommée se révèle quand elle agit vraiment pour la première fois
  revele(id, x, y) { if (!this.synV[id]) { this.synV[id] = 1; this.score += 2500; this.emet('synergie', { id, x, y }) } }
  // compteur d'amélioration : vrai une fois tous les n appels (palier 3 : 1,5 fois plus vite)
  tous(k, n, q = 1) { let v = (this.c[k] || 0) + q * (this.palier >= 3 ? 1.5 : 1); const ok = v >= n; if (ok) v -= n; this.c[k] = v; return ok }
  // ---- cibles
  poser(ph) {
    const h = this.cfg.hp || 1; for (const m of this.cfg.tab.E) if ((m.ph || 0) === ph) this.ajouter(m, h);
  }
  ajouter(m, h = 1) {
    const e = { k: m.k, bx: m.x, by: m.y, ba: m.a || 0, x: m.x, y: m.y, c: 1, s: 0, hw: m.hw || 0, hh: m.hh || 0, rad: m.r ?? .2, mv: m.mv || null, hp: 0, hpm: 0, or: !!m.or || m.k === 'or', vif: true, ph: m.ph || 0, phf: m.phf ?? 99, prot: m.prot || 0, tenu: m.tenu || 0, id: m.id || 0, vers: m.vers || 0, n: m.n || 0, gen: m.gen || null, forme: m.forme || '', ne: this.tick, vx: 0, vy: 0, om: 0, cond: 0, tc: 0, solide: !!SOLIDE[m.k], sens: m.k === 'portail', elan: m.elan || 0, i: this.E.length, m };
    if (!e.solide && !e.sens) e.hp = e.hpm = (m.hp || 1) === 1 && !e.or ? (h > 6 ? 3 : h > 2.4 ? 2 : 1) : Math.max(1, Math.round((m.hp || 1) * h)); this.poseA(e, this.tick, e); e.eng = e.hw + e.hh + e.rad; this.E.push(e); return e;
  }
  poseA(e, tick, o) {
    let x = e.bx, y = e.by, a = e.ba; const t = tick * PAS; if (e.mv) for (const m of e.mv) {
      if (m.t === 'va') { const s = sin(t * 6.283185307179586 / m.per + (m.p || 0)); x += m.dx * s; y += m.dy * s }
      else { const w = m.t === 'tour' || m.t === 'spin' ? m.w * t : m.amp * sin(t * 6.283185307179586 / m.per + (m.p || 0)); if (m.t !== 'spin') { const c = cos(w), s = sin(w), dx = x - m.cx, dy = y - m.cy; x = m.cx + dx * c - dy * s; y = m.cy + dx * s + dy * c } if (!m.droit) a += w }
    } o.x = x; o.y = y; if (a !== o.a0) { o.a0 = a; o.c = cos(a); o.s = sin(a) }
  }
  grille() { const g = this.g = Array.from({ length: 12 * 18 }, () => []); this.mob = []; for (const e of this.E) { if (!e.vif) continue; if (e.mv) { this.mob.push(e.i); continue } const q = e.eng + .5; for (let y = Math.max(0, Math.floor(e.y - q)); y <= Math.min(17, Math.floor(e.y + q)); y++) for (let x = Math.max(-1, Math.floor(e.x - q)); x <= Math.min(10, Math.floor(e.x + q)); x++) g[y * 12 + x + 1].push(e.i) } }
  ciblesVives() { return this.E.filter(e => e.vif && !e.solide && !e.sens && this.touchable(e)) }
  touchable(e) { return !e.prot || this.leviers[e.prot] }
  proche(x, y, R, sauf) { let m = null, d = R; for (const e of this.E) { if (!e.vif || e.solide || e.sens || (sauf && sauf.includes(e.i)) || !this.touchable(e)) continue; const dx = e.x - x, dy = e.y - y; if (dx > R + 1 || dx < -R - 1 || dy > R + 1 || dy < -R - 1) continue; const q = distance(e, x, y); if (q < d) { d = q; m = e } } return m }
  // ---- billes
  bille(o) {
    if (this.B.length >= this.st.billesMax) { if (!this.plein) { this.plein = this.tick; this.emet('plein', {}) } return null }
    const b = { id: this.nid++, x: 5, y: 1, vx: 0, vy: 0, w: 0, gen: 0, r: RB, imp: 0, charge: 0, ne: this.tick, tramp: 0, faille: 0, der: -1, dt: -99, ax: 0, ay: 0, at: this.tick, coup: 0, tp: 0, comete: 0, furie: 0, bonus: 1, el: 0, ...o }; b.r = Math.min(.46, (b.gen ? RB * .78 * this.st.second : RB) * this.st.taille * (o.k || 1)); this.B.push(b); this.stats.billes++; if (this.B.length > this.stats.max) this.stats.max = this.B.length; return b;
  }
  enfant(p, vx, vy, k) { if (p.gen >= LIM.generation) return null; const b = this.bille({ x: p.x, y: p.y, vx, vy, gen: p.gen + 1, bonus: p.bonus, k }); if (b) { b.der = p.der; b.dt = this.tick; this.emet('naissance', { x: b.x, y: b.y }) } return b }
  pluie(n) { for (let i = 0; i < n; i++) { const b = this.bille({ x: .6 + this.al.n() * 8.8, y: .35, vx: this.al.entre(-3, 3), vy: this.al.entre(2, 6), gen: 2 }); if (b) this.emet('naissance', { x: b.x, y: b.y, pluie: 1 }) } }
  peut() { return !this.vol && this.reserve > 0 && !this.fini }
  tirer(a) {
    if (!this.peut()) return false; a = Math.round(Math.max(-AMAX, Math.min(AMAX, a))); this.T.push([a, this.tick]); this.reserve--; this.tirs++; this.vol = true; this.t0 = this.tick; this.combo = 0; this.pris = 0; this.plein = 0; this.nChaine = 0; this.lancer(a, 1); const n = this.st.tirMulti; for (let i = 0; i < n; i++) { const e = (i >> 1) + 1; this.lancer(a + (i % 2 ? -1 : 1) * e * Math.min(130, 1500 / n), 1) } this.emet('tir', { a, dernier: !this.reserve }); this.appel('tir', a); return true;
  }
  lancer(a, bonus) { const s = sin(a * D2R), c = cos(a * D2R), v = V0 * this.st.vit * this.st.lent; return this.bille({ x: LX + s * CANON, y: LY + c * CANON, vx: s * v, vy: c * v, bonus: bonus * (this.reserve === 0 ? this.st.derniere : 1), lancee: 1 }) }
  // ---- dégâts. cause : bille, boom, arc, eclat, trou, sat
  degatsBille(b) { const v2 = b.vx * b.vx + b.vy * b.vy; let d = this.st.degats * b.bonus; if (b.gen) d *= .75; if (this.st.elan) { const v = Math.sqrt(v2); if (v > 11) d *= 1 + this.st.elan * Math.min(1, (v - 11) / 7) } if (b.comete) d *= 2; if (b.furie) d *= 2; return Math.max(1, d) }
  frapper(e, d, cause, b, prof = 0) {
    if (!e.vif || e.sens || this.fini === 'perdu') return false; if (e.k === 'levier') { if (cause !== 'sat') this.actionner(e); return false } if (e.solide) return false; if (!this.touchable(e)) { this.emet('pare', { x: e.x, y: e.y, i: e.i }); return false }
    if (this.palier >= 4) d += 1; if (e.cond > this.tick) d *= 1.5; if (e.hpm > 2) d *= this.st.acier; e.hp -= d; e.tc = this.tick; if (cause === 'bille') this.appel('impact', b, e);
    if (e.hp > .001) { this.emet('blesse', { x: e.x, y: e.y, i: e.i, k: e.k, d, cause }); return false } if (e.vif) this.detruire(e, cause, b, prof); return true;
  }
  detruire(e, cause, b, prof) {
    e.vif = false; e.hp = 0; this.combo++; this.stats.detruits++; if (cause !== 'bille') { this.nChaine++; if (this.nChaine > this.stats.chaine) this.stats.chaine = this.nChaine } const m = MULT[this.palier] * (this.dbl > this.tick ? 2 : 1) * (1 + Math.floor(this.combo / 10) * .5); if (m > this.stats.mult) this.stats.mult = m; const p = Math.round((POINTS[e.k] || 100) * m / 10) * 10; this.score += p; if (e.or) this.or += 2; gagner(this, 'detruit');
    this.emet('detruit', { x: e.x, y: e.y, i: e.i, k: e.k, or: e.or, p, combo: this.combo, cause });
    if (e.k === 'x') this.plus(9, 'boom', { x: e.x, y: e.y, R: 1.55, d: 3, prof: prof + 1 }); else if (e.k === 'c') this.eclater(e.x, e.y, 3, 1); else if (e.k === 'v') this.plus(6, 'orage', { x: e.x, y: e.y, i: e.i, prof: prof + 1 }); else if (e.k === 'p') { this.dbl = this.tick + 1920; this.emet('double', { x: e.x, y: e.y }) } else if (e.k === 'cage') for (let i = 0; i < (e.n || 1); i++) { const q = this.bille({ x: e.x, y: e.y, vx: this.al.entre(-3, 3), vy: this.al.entre(-6, -2), gen: 1 }); if (q) this.emet('naissance', { x: e.x, y: e.y, cage: 1 }) }
    this.appel('detruit', e, cause, b, prof);
  }
  actionner(e) { if (this.leviers[e.id]) return; this.leviers[e.id] = this.tick + 1; e.tc = this.tick; this.emet('levier', { x: e.x, y: e.y, i: e.i, id: e.id }); for (const q of this.E) if (q.vif && q.tenu === e.id) { q.vif = false; this.emet('retire', { x: q.x, y: q.y, i: q.i }) } }
  // Réactions différées : une explosion en déclenche une autre quelques instants plus tard. 14 au plus par pas, le reste attend son tour.
  plus(dt, q, o) { if ((o.prof || 0) > LIM.profondeur) return; this.R.push({ t: this.tick + dt, q, ...o }) }
  exploser(x, y, R, d, prof = 0, src = '') {
    R *= this.st.souffle; if (prof > 1) R *= this.st.boomBoom; this.stats.booms++; gagner(this, 'boom'); this.emet('boom', { x, y, R, prof, src }); const L = []; for (const e of this.E) if (e.vif && !e.sens && Math.abs(e.x - x) < R + e.eng && Math.abs(e.y - y) < R + e.eng && distance(e, x, y) < R) L.push(e); for (const e of L) this.frapper(e, d, 'boom', null, prof);
    for (const b of this.B) { const dx = b.x - x, dy = b.y - y, q = Math.sqrt(dx * dx + dy * dy); if (q < R + .3 && q > 1e-6) { const f = 9 * (1 - q / (R + .3)) + 2; b.vx += dx / q * f; b.vy += dy / q * f - 1.5; borner(b) } }
    if (this.st.eclats) this.eclater(x, y, this.st.eclats, 1); this.appel('boom', x, y, R, prof);
  }
  // Arc électrique : va réellement de cible en cible et blesse chacune d'elles.
  arc(x, y, e, sauts, d, prof = 0) {
    const vus = []; let px = x, py = y; for (let k = 0; k <= sauts && e; k++) { vus.push(e.i); const metal = e.k === 'v' || e.k === 'r' || e.k === 'plaque' || e.k === 'm'; this.stats.arcs++; gagner(this, 'arc'); this.emet('arc', { x: px, y: py, x2: e.x, y2: e.y, i: e.i }); px = e.x; py = e.y; const el = e; this.appel('arc', e); this.frapper(el, d * this.st.arcD, 'arc', null, prof + 1); e = this.proche(px, py, this.st.portee * (metal ? 1.6 : 1), vus) }
    if (vus.length >= 4) this.appel('reseau', px, py, vus.length);
  }
  eclater(x, y, n, d) { for (let i = 0; i < n && this.ecl.length < LIM.eclats; i++) { const a = this.al.n() * 6.283185307179586, v = 9 + this.al.n() * 5; this.ecl.push({ x, y, vx: cos(a) * v, vy: sin(a) * v, t: this.tick, d }) } }
  champ(x, y) { if (this.champs.length >= 6) this.champs.shift(); this.champs.push({ x, y, t: this.tick, fin: this.tick + 600, R: 2.1 }); this.emet('champ', { x, y }) }
  trouNoir(x, y, dur) { if (this.trous.length >= 2) return; this.trous.push({ x: Math.max(1.5, Math.min(8.5, x)), y: Math.max(3, Math.min(13, y)), t: this.tick, fin: this.tick + dur, R: 3.6 }); this.emet('trou', { x, y }) }
  // ---- forces sur une bille (les mêmes pour la vraie bille et pour la ligne de visée)
  forces(b, reel) {
    let ax = 0, ay = G * this.st.g * (this.inverse > this.tick ? -.8 : 1); for (const i of this.aim) { const e = this.E[i]; if (!e.vif) continue; const dx = e.x - b.x, dy = e.y - b.y, d2 = dx * dx + dy * dy; if (d2 < 5.3) { const d = Math.sqrt(d2) + .25, f = 17 * (1 - d / 2.6); if (f > 0) { ax += dx / d * f; ay += dy / d * f } } }
    for (const c of this.champs) { const dx = c.x - b.x, dy = c.y - b.y, d = Math.sqrt(dx * dx + dy * dy) + .3; if (d < c.R) { const f = 34 * (1 - d / c.R); ax += dx / d * f; ay += dy / d * f; if (reel && this.st.champV) { ax += b.vx * 1.6; ay += b.vy * 1.6; b.furie = Math.max(b.furie, 60) } } }
    for (const c of this.trous) { const dx = c.x - b.x, dy = c.y - b.y, d = Math.sqrt(dx * dx + dy * dy) + .5; if (d < c.R * 1.6) { const f = 46 / d; ax += dx / d * f - dy / d * 9 - b.vx * .8; ay += dy / d * f + dx / d * 9 - b.vy * .8; b.at = this.tick; b.ax = b.x; b.ay = b.y } }
    if (this.st.centre) { const dx = 5 - b.x; ax += dx * this.st.centre } if (this.st.attire && this.but) { const dx = this.but.x - b.x, dy = this.but.y - b.y, d = Math.sqrt(dx * dx + dy * dy) + .5; if (d < 6) { const f = this.st.attire * (1 - d / 7); ax += dx / d * f; ay += dy / d * f } } b.vx += ax * PAS; b.vy += ay * PAS; borner(b);
  }
  // Avance une bille d'un pas et résout ses contacts. touche(e, v) est appelé à chaque impact.
  avancer(b, touche, bord) {
    b.x += b.vx * PAS; b.y += b.vy * PAS; const gx = Math.max(0, Math.min(11, Math.floor(b.x) + 1)), gy = Math.max(0, Math.min(17, Math.floor(b.y))), C = this.g[gy * 12 + gx];
    for (let q = 0; q < 2; q++) { const L = q ? this.mob : C; for (let k = 0; k < L.length; k++) { const e = this.E[L[k]]; if (!e.vif) continue; const dx = b.x - e.x, dy = b.y - e.y, m = e.eng + b.r; if (dx > m || dx < -m || dy > m || dy < -m) continue; let d = distance(e, b.x, b.y) - b.r; if (d >= 0) continue; touche(e, d, N.x, N.y) } }
    if (b.x < b.r) { b.x = b.r; const v = rebond(b, 1, 0, .8 + this.st.resti * .5, .12, 0, 0, this.st.mur); if (v) bord(0, v) } else if (b.x > L - b.r) { b.x = L - b.r; const v = rebond(b, -1, 0, .8 + this.st.resti * .5, .12, 0, 0, this.st.mur); if (v) bord(1, v) } if (b.y < b.r && b.vy < 0) { b.y = b.r; const v = rebond(b, 0, 1, .7, .1, 0, 0, 0); if (v) bord(2, v) }
  }
  // Recule la bille à l'instant du contact, puis rebond. Renvoie la vitesse d'impact.
  heurter(b, e, d, nx, ny) {
    const sx = e.vx - e.om * (b.y - e.y), sy = e.vy + e.om * (b.x - e.x), vn = (b.vx - sx) * nx + (b.vy - sy) * ny; let p = -d; if (vn < 0) { const t = Math.min(PAS, p / -vn); b.x -= (b.vx - sx) * t; b.y -= (b.vy - sy) * t; const d2 = distance(e, b.x, b.y) - b.r; nx = N.x; ny = N.y; p = d2 < 0 ? -d2 : 0; b.x += nx * p; b.y += ny * p } else { p = Math.min(p, .08); b.x += nx * p; b.y += ny * p }
    const u = Math.min(.96, (RESTI[e.k] || .74) + this.st.resti); const v = rebond(b, nx, ny, u, .16, sx, sy, e.k === 'bumper' ? 9.5 : 0); if (e.k === 'ressort') { const w = e.elan || 15; b.vx = b.vx * .5 + e.s * w; b.vy = -e.c * w } return v;
  }
  mouvoir() { for (const i of this.mob) { const e = this.E[i], x = e.x, y = e.y, a = e.a0; this.poseA(e, this.tick, e); e.vx = (e.x - x) / PAS; e.vy = (e.y - y) / PAS; e.om = (e.a0 - a) / PAS; if (e.vx * e.vx + e.vy * e.vy > 400) { e.vx = e.vy = e.om = 0 } } }
  // ---- un pas de simulation
  tic() {
    this.tick++; if (this.tick === 1 || this.nE !== this.E.length) { this.nE = this.E.length; this.aim = this.E.filter(e => e.k === 'm').map(e => e.i) } this.mouvoir(); if (!this.vol) { this.phases_(); return }
    const T = this.tick; if (this.absolu) absolu(this);
    if (this.R.length) { let n = 0; const L = this.R; this.R = []; for (const r of L) { if (r.t > T || n >= LIM.reactions) { this.R.push(r); continue } n++; if (r.q === 'boom') this.exploser(r.x, r.y, r.R, r.d, r.prof, r.src); else if (r.q === 'orage') for (let k = 0; k < 3; k++) { const e = this.proche(r.x, r.y, 3.2, this.orV = k ? this.orV : [r.i]); if (!e) break; this.orV.push(e.i); this.arc(r.x, r.y, e, 1 + this.st.sauts, 2, r.prof) } else if (r.q === 'tir') { const b = this.lancer(r.a, .8); if (b) this.emet('echo', {}) } else if (r.q === 'fin') { const e = this.E[r.i]; if (e.vif && !e.solide) { this.emet('boom', { x: e.x, y: e.y, R: .7, prof: 9, src: 'fin' }); e.prot = 0; this.detruire(e, 'fin', null, 99) } } } }
    if (T % 24 === 0) { this.but = null; let m = 1e9; const b0 = this.B[0]; if (b0) for (const e of this.E) if (e.vif && e.or && this.touchable(e)) { const d = (e.x - b0.x) * (e.x - b0.x) + (e.y - b0.y) * (e.y - b0.y); if (d < m) { m = d; this.but = e } } this.appel('pouls') }
    if (this.champs.length && this.champs[0].fin <= T) this.champs.shift();
    for (let k = this.trous.length - 1; k >= 0; k--) { const c = this.trous[k]; if ((T - c.t) % 40 === 20) for (const e of this.E) if (e.vif && !e.solide && !e.sens && distance(e, c.x, c.y) < 1.7) this.frapper(e, 1, 'trou', null, 2); if (c.fin <= T) { this.trous.splice(k, 1); this.emet('effondre', { x: c.x, y: c.y }); this.exploser(c.x, c.y, 2, 3 + this.st.trouNova, 2, 'trou'); for (const b of this.B) { const dx = b.x - c.x, dy = b.y - c.y, d = Math.sqrt(dx * dx + dy * dy) || 1; if (d < 2.5) { b.vx = dx / d * 15; b.vy = dy / d * 15 } } } }
    const B = this.B, px = this.panier(T);
    for (let n = 0; n < B.length; n++) {
      const b = B[n]; if (b.mort) continue; if (b.furie) b.furie--; this.forces(b, true); this.avancer(b, (e, d, nx, ny) => this.contact(b, e, d, nx, ny), (q, v) => { if (v > 1) { this.emet('mur', { x: b.x, y: b.y, v, q }); this.appel('mur', b, q) } });
      if (b.y > 15.45 && b.y < 15.95 && b.vy > 0 && b.x > px - .85 * this.st.panier && b.x < px + .85 * this.st.panier) { b.mort = 1; gagner(this, 'capte'); if (!b.gen && !this.pris) { this.pris = 1; this.reserve++; this.emet('capte', { x: b.x, y: 15.4 }) } else { this.or += this.or < 40 ? 1 : 0; this.emet('piece', { x: b.x, y: 15.4 }) } this.appel('capte', b); continue }
      if (b.y > H + .5) { if (b.tramp < this.st.tramp && (!b.gen || this.st.trampTous)) { b.tramp++; b.y = H + .3; b.vy = -17.5; b.vx = b.vx * .5 + this.al.entre(-3, 3); this.emet('tramp', { x: b.x, y: H }); continue } if (b.faille < this.st.faille && b.gen < 2) { b.faille++; const x = 1 + this.al.n() * 8; this.emet('portail', { x: b.x, y: 15.8, x2: x, y2: .6 }); b.x = x; b.y = .6; b.vy = 7; b.vx *= .4; this.appel('faille', b); continue } b.mort = 1; this.emet('perdue', { x: b.x, y: b.y, gen: b.gen }); this.appel('perdue', b); continue }
      // bille coincée : si elle bouge de moins de 0,5 unité en 1 s, elle reçoit une secousse ; à la cinquième, elle est rappelée
      if (T - b.at >= 240) { const dx = b.x - b.ax, dy = b.y - b.ay; if (dx * dx + dy * dy < .25) { if (++b.coup > 4) { b.mort = 1; this.emet('rappel', { x: b.x, y: b.y }); continue } b.vy = -6 - b.coup; b.vx = this.al.entre(-6, 6); this.emet('secousse', { x: b.x, y: b.y }) } b.ax = b.x; b.ay = b.y; b.at = T } if (T - b.ne > LIM.bille) { b.mort = 1; this.emet('rappel', { x: b.x, y: b.y }) }
    }
    if (B.length > 1) this.entreBilles(); this.appel('pas'); this.satellites(T);
    for (let k = this.ecl.length - 1; k >= 0; k--) { const f = this.ecl[k]; f.vy += G * .6 * PAS; f.x += f.vx * PAS; f.y += f.vy * PAS; let fin = T - f.t > 110 || f.x < 0 || f.x > L || f.y > H; if (!fin && T - f.t > 5 && T % 2 === k % 2) { const C = this.g[Math.max(0, Math.min(17, Math.floor(f.y))) * 12 + Math.floor(f.x) + 1]; for (let q = 0; q < 2 && !fin; q++) for (const i of q ? this.mob : C) { const e = this.E[i]; if (e.vif && !e.sens && Math.abs(e.x - f.x) < e.eng + .1 && Math.abs(e.y - f.y) < e.eng + .1 && distance(e, f.x, f.y) < .06) { this.frapper(e, f.d, 'eclat', null, 3); fin = true; break } } } if (fin) this.ecl.splice(k, 1) }
    if (B.some(b => b.mort)) this.B = B.filter(b => !b.mort); this.phases_(); if (T - this.t0 > LIM.tir || (this.finT && T - this.finT > 1300)) { for (const b of this.B) this.emet('rappel', { x: b.x, y: b.y }); this.B = [] }
    if (!this.B.length && !this.R.length && !this.ecl.length && !this.trous.length && !this.absolu) this.finTir();
  }
  panier(t) { return 5 + 3.7 * sin(t * PAS * .9) }
  contact(b, e, d, nx, ny) {
    if (e.sens) { if (this.tick - b.tp > 90 && d < -b.r) { const o = this.E.find(q => q.id === e.vers && q.sens); if (o) { this.emet('portail', { x: e.x, y: e.y, x2: o.x, y2: o.y }); b.x = o.x; b.y = o.y; b.tp = this.tick; this.appel('faille', b) } } return }
    const neuf = b.der !== e.i || this.tick - b.dt > 14; let perce = false; const vx = b.vx, vy = b.vy;
    if (!e.solide && this.touchable(e) && (this.st.foret || b.comete) && neuf) { const dg = this.degatsBille(b) * (e.cond > this.tick ? 1.5 : 1) * (e.hpm > 2 ? this.st.acier : 1) + (this.palier >= 4 ? 1 : 0); perce = dg >= e.hp && (b.comete || this.tous('foret', 2)) }
    const v = perce ? 6 : this.heurter(b, e, d, nx, ny); if (perce) { b.vx = vx; b.vy = vy } if (!neuf && v < 2) { b.der = e.i; b.dt = this.tick; return } b.der = e.i; b.dt = this.tick;
    this.emet('impact', { x: b.x - nx * b.r, y: b.y - ny * b.r, v, k: e.k, i: e.i, nx, ny, perce }); if (neuf) { b.imp++; gagner(this, 'impact'); if (e.k === 'bumper' || e.k === 'levier' || e.solide) this.appel('dur', b, e) } this.frapper(e, this.degatsBille(b), 'bille', b);
  }
  entreBilles() {
    const B = this.B, n = B.length, h = this.h || (this.h = new Int32Array(24 * 36)), nx = this.nx && this.nx.length >= n ? this.nx : (this.nx = new Int32Array(Math.max(256, n * 2))); h.fill(-1); for (let i = 0; i < n; i++) { const b = B[i]; b.cx = Math.max(0, Math.min(21, Math.floor(b.x * 2))); b.cy = Math.max(0, Math.min(34, Math.floor(b.y * 2))); const c = b.cy * 24 + b.cx + 1; nx[i] = h[c]; h[c] = i }
    const rep = this.st.repousse; for (let i = 0; i < n; i++) { const b = B[i]; if (b.mort) continue; for (let y = b.cy - 1; y <= b.cy + 1; y++) { if (y < 0) continue; for (let x = b.cx; x <= b.cx + 2; x++) for (let j = h[y * 24 + x]; j >= 0; j = nx[j]) { if (j <= i) continue; const c = B[j]; if (c.mort || this.tick - c.ne < 24 || this.tick - b.ne < 24) continue; const v = choc(b, c); if (v > 1.5) { this.emet('entre', { x: (b.x + c.x) / 2, y: (b.y + c.y) / 2, v }); this.appel('entre', b, c, v) } else if (rep) { const dx = c.x - b.x, dy = c.y - b.y, d = Math.sqrt(dx * dx + dy * dy) || 1, f = rep * PAS * (1 - d / 1.2); if (f > 0) { b.vx -= dx / d * f; b.vy -= dy / d * f; c.vx += dx / d * f; c.vy += dy / d * f } } } } }
  }
  posSat(b, k, n, T) { const a = (T - b.ne) * PAS * 7 + k * 6.283185307179586 / n; return [b.x + cos(a) * (b.r + .42), b.y + sin(a) * (b.r + .42)] }
  satellites(T) { const n = this.st.sat; if (!n || T % 6) return; for (const b of this.B) { if (b.gen) continue; for (let k = 0; k < n; k++) { const [x, y] = this.posSat(b, k, n, T), e = this.proche(x, y, .12); if (e && T - e.tc > 20) { this.emet('impact', { x, y, v: 5, k: e.k, i: e.i, nx: 0, ny: -1, sat: 1 }); this.frapper(e, this.st.satD || 1, 'sat', b, 1) } } } }
  // Quand toutes les cibles rouges d'une phase sont détruites, le tableau se transforme ; après la dernière phase, c'est gagné.
  phases_() {
    for (const e of this.E) if (e.gen && e.vif && this.vol && (this.tick - e.ne) % e.gen.per === e.gen.per - 1) { const m = e.gen.L[this.c.gen = ((this.c.gen || 0) + 1) % e.gen.L.length]; if (!this.E.some(q => q.vif && q.m === m)) { this.ajouter(m, 1); this.emet('pousse', { x: m.x, y: m.y }); this.grille() } }
    if (this.fini || !this.vol || this.E.some(e => e.vif && (e.or || (this.cfg.tab.tout && !e.solide && !e.sens)))) return;
    if (this.phase < this.phases) { this.phase++; for (const e of this.E) if (e.vif && e.phf < this.phase) { e.vif = false; this.emet('boom', { x: e.x, y: e.y, R: .8, prof: 9, src: 'fin' }) } this.poser(this.phase); this.grille(); this.emet('phase', { p: this.phase }); return }
    this.fini = 'gagne'; this.finT = this.tick; this.emet('gagne', {}); let k = 0; const L = this.E.filter(e => e.vif && !e.solide && !e.sens); L.sort((a, b) => b.y - a.y || a.x - b.x); const p = Math.max(1, Math.min(7, Math.floor(420 / Math.max(1, L.length)))); for (const e of L) this.R.push({ t: this.tick + 40 + k++ * p, q: 'fin', i: e.i });
  }
  finTir() { this.vol = false; this.champs = []; this.inverse = 0; if (this.palier) { this.jauge *= RESTE; let p = 0; for (const s of [15, 35, 58, 80, 100]) if (this.jauge >= s) p++; this.palier = p } else this.jauge *= RESTE; if (this.fini === 'gagne') { this.emet('fin', { gagne: 1 }); return } this.appel('finTir'); this.emet('finTir', { combo: this.combo }); if (!this.reserve) { this.fini = 'perdu'; this.emet('fin', { gagne: 0 }) } }
  // ---- ligne de visée : la vraie physique, sur une bille témoin
  prevoir(a, rebonds = this.st.previ) {
    const s = sin(a * D2R), c = cos(a * D2R), v = V0 * this.st.vit * this.st.lent, b = { x: LX + s * CANON, y: LY + c * CANON, vx: s * v, vy: c * v, w: 0, r: Math.min(.46, RB * this.st.taille), furie: 0, at: 0, ax: 0, ay: 0 }, P = [[b.x, b.y]], sauve = this.mob.map(i => { const e = this.E[i]; return [e.x, e.y, e.c, e.s, e.a0, e.vx, e.vy, e.om] }), T = this.tick; let n = 0; if (!this.aim) this.aim = this.E.filter(e => e.k === 'm').map(e => e.i);
    for (let k = 0; k < 420 && n < rebonds; k++) { this.tick++; if (k < 420) this.mouvoir(); this.forces(b, false); this.avancer(b, (e, d, nx, ny) => { if (e.sens) return; this.heurter(b, e, d, nx, ny); if (n < rebonds) { P.push([b.x, b.y, 1]) } n++ }, () => { P.push([b.x, b.y]) }); if (k % 5 === 0) P.push([b.x, b.y]); if (b.y > H) break }
    this.tick = T; this.mob.forEach((i, k) => { const e = this.E[i], q = sauve[k];[e.x, e.y, e.c, e.s, e.a0, e.vx, e.vy, e.om] = q }); return P;
  }
  // ---- copie exacte, pour revoir un tir
  photo() { const o = {}; for (const k of Object.keys(this)) if (!['sur', 'syn', 'cfg', 'ev', 'g', 'h', 'nx', 'but', 'al', 'E'].includes(k)) o[k] = this[k]; const c = structuredClone(o); c.al = this.al.s; c.E = this.E.map(e => ({ ...e })); return { c, cfg: this.cfg } }
  static depuis(ph) { const M = new Monde(ph.cfg), c = structuredClone({ ...ph.c, E: 0 }); Object.assign(M, c); M.al = new Alea(ph.c.al); M.E = ph.c.E.map(e => ({ ...e })); M.ev = []; M.nE = -1; M.grille(); return M }
}
