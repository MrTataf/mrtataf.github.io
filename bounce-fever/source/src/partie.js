// Règles d'une partie, sans aucun affichage. Entrées : un angle, l'instant du tir, Fever ou non. Sorties : un état et une liste d'événements.
import { PAS, G, RB, VMAX, sin, cos, contact, rebond, choc, K } from './physique.js';
export const VERSION_MOTEUR = 1, LX = 5, HAUT = 16.2, LANCEUR = [0, 15.15], CANON = .95, V0 = 12.5, AMAX = 1720, LB = .45; // angle en vingtièmes de degré, 0 = vers le bas
export const VAL = { bleue: 100, or: 1000, violette: 2500, verte: 500, rouge: 500, metal: 800, double: 500, jumelle: 400, levier: 300, cocon: 600 };
export const ZONES = [25000, 10000, 50000, 10000, 25000], BILLE_RESTANTE = 10000, FEVER = 100;
export const JAUGE = { suite: 2, verte: 25, longvol: 8, anneau: 10, chaine: 8, bumper: 2, levier: 8, capte: 12, exploit: 5 };
export const POUVOIR = { spark: { portee: 2.3, liens: 2 }, nova: { portee: 2.7 }, duo: { ecart: 3.2 } };
const RC = { rond: .27, barre: .17 }, EXPLO = 1.75, ANNEAU = .62;
export const LUCIOLE = { T: 4.4, on: .62 }, BILLES_MAX = 14;
export const rayon = c => c.r || (c.b != null ? RC.barre : RC.rond);

export class Partie {
  constructor(niv, o = {}) {
    this.niv = niv; this.perso = o.perso || 'spark'; this.tick = 0; this.billes = niv.billes; this.score = 0; this.jauge = 0; this.balles = []; this.ev = []; this.fini = null; this.gagne = false; this.n = 0; this.vol = false; this.coups = []; this.maxCombo = 0; this.gagneFever = false; this.nt = 0; this.ft = 0; this.naitre = [];
    const S = this.S = []; niv.cibles.forEach((c, i) => { const g = c.g ?? -1; S.push(c.b != null ? { q: 'cible', i, g, rond: false, r: rayon(c), e: .82, mu: .12, ax: c.x - LB * cos(c.b), ay: c.y - LB * sin(c.b), bx: c.x + LB * cos(c.b), by: c.y + LB * sin(c.b) } : { q: 'cible', i, g, rond: true, r: rayon(c), e: .86, mu: .1, ax: c.x, ay: c.y, bx: c.x, by: c.y }) });
    const mur = (ax, ay, bx, by, p = {}) => S.push({ q: 'mur', i: -1, g: -1, rond: false, r: .1, e: .62, mu: .15, ax, ay, bx, by, ...p });
    mur(-LX - .1, -2, -LX - .1, HAUT + 1, { e: .74 }); mur(LX + .1, -2, LX + .1, HAUT + 1, { e: .74 }); mur(-LX, HAUT + .1, LX, HAUT + .1);
    (niv.murs || []).forEach((m, i) => mur(m.p[0], m.p[1], m.p[2], m.p[3], { i, g: m.g ?? -1, r: m.r || .1, e: m.e ?? .62 }));
    (niv.bumpers || []).forEach((b, i) => S.push({ q: 'bumper', i, g: b.g ?? -1, rond: true, r: b.r || .55, e: .8, mu: .05, elan: 10.5, ax: b.x, ay: b.y, bx: b.x, by: b.y }));
    (niv.ressorts || []).forEach((b, i) => S.push({ q: 'ressort', i, g: -1, rond: false, r: .16, e: .8, mu: .05, elan: 13, ax: b.p[0], ay: b.p[1], bx: b.p[2], by: b.p[3] }));
    this.bac = niv.bac === null ? null : { l: 1.05, a: 3.7, T: 5.2, ...niv.bac }; if (this.bac) for (const s of [-1, 1]) { S.push({ q: 'rebord', i: s, g: -2, rond: true, r: .11, e: .6, mu: .1, ax: 0, ay: .62, bx: 0, by: .62 }) }
    for (let k = 1; k < 5; k++) S.push({ q: 'zone', i: k, g: -3, rond: false, r: .07, e: .5, mu: .1, ax: -LX + k * 2, ay: -1, bx: -LX + k * 2, by: .85 });
    this.W = new Float64Array(S.length * 7); this.GR = (niv.groupes || []).map(g => ({ ...g })); this.gs = new Float64Array(this.GR.length * 6); this.decl = new Float64Array(this.GR.length).fill(-1); // déclenchement des bascules
    this.etat = new Uint8Array(niv.cibles.length); this.pv = Uint8Array.from(niv.cibles, c => c.k === 'metal' ? c.pv || 2 : 1); this.ors = niv.cibles.filter(c => c.k === 'or').length; this.orsT = this.ors; this.boum = []; this.zones = false; this.fantome = null; this.raz(); this.placer(true);
  }
  raz() { this.combo = 0; this.x2 = false; this.fever = false; this.feverUtilise = false; this.dernier = null; this.passe = 0; this.nb = 0; this.t3 = []; this.ptsTir = 0; this.depart = this.tick; this.neuf = this.tick }
  clone() { const c = Object.create(Partie.prototype); Object.assign(c, this); c.W = this.W.slice(); c.gs = this.gs.slice(); c.decl = this.decl.slice(); c.etat = this.etat.slice(); c.pv = this.pv.slice(); c.balles = this.balles.map(b => ({ ...b })); c.boum = this.boum.map(b => ({ ...b })); c.naitre = this.naitre.slice(); c.t3 = this.t3.slice(); c.coups = this.coups.slice(); c.dernier = this.dernier && [...this.dernier]; c.ev = []; return c }
  // ---- mécanismes : leur position ne dépend que du temps et des leviers touchés
  bacX() { return this.bac.a * sin(6.283185307179586 * this.tick * PAS / this.bac.T) }
  placer(tout) {
    const t = this.tick * PAS, gs = this.gs, W = this.W;
    this.GR.forEach((g, k) => { let a = 0, x = 0, y = 0, w = 0, vx = 0, vy = 0; if (g.t === 'rot') { a = g.w * t; w = g.w } else if (g.t === 'va') { const p = 6.283185307179586 / g.T, u = p * t + (g.ph || 0), s = sin(u), c = cos(u) * p; x = g.dx * s; y = g.dy * s; vx = g.dx * c; vy = g.dy * c } else if (g.t === 'tour' && this.nt) { const u = Math.min(1, (this.tick - this.ft) * PAS / g.d), s = u * u * (3 - 2 * u); a = g.a * (this.nt - 1 + s); w = u < 1 ? g.a * 6 * u * (1 - u) / g.d : 0 } else if (g.t === 'bascule' && this.decl[k] >= 0) { const u = Math.min(1, (this.tick - this.decl[k]) * PAS / g.d), s = u * u * (3 - 2 * u), v = u < 1 ? 6 * u * (1 - u) / g.d : 0; a = g.a * s; w = g.a * v } gs[k * 6] = a; gs[k * 6 + 1] = x; gs[k * 6 + 2] = y; gs[k * 6 + 3] = w; gs[k * 6 + 4] = vx; gs[k * 6 + 5] = vy });
    const bx = this.bac ? this.bacX() : 0, S = this.S;
    for (let k = 0; k < S.length; k++) { const s = S[k], o = k * 7; if (s.g === -1 || s.g === -3) { if (!tout) continue; W[o] = s.ax; W[o + 1] = s.ay; W[o + 2] = s.bx; W[o + 3] = s.by } else if (s.g === -2) { W[o] = W[o + 2] = bx + s.i * this.bac.l; W[o + 1] = W[o + 3] = s.ay } else { const g = this.GR[s.g], a = gs[s.g * 6], x = g.x + gs[s.g * 6 + 1], y = g.y + gs[s.g * 6 + 2], c = cos(a), n = sin(a); let dx = s.ax - g.x, dy = s.ay - g.y; W[o] = x + dx * c - dy * n; W[o + 1] = y + dx * n + dy * c; dx = s.bx - g.x; dy = s.by - g.y; W[o + 2] = x + dx * c - dy * n; W[o + 3] = y + dx * n + dy * c } const mx = W[o + 4] = (W[o] + W[o + 2]) / 2, my = W[o + 5] = (W[o + 1] + W[o + 3]) / 2; if (tout) W[o + 6] = Math.sqrt((W[o] - mx) * (W[o] - mx) + (W[o + 1] - my) * (W[o + 1] - my)) + s.r }
  }
  pos(i) { const o = i * 7; return [this.W[o + 4], this.W[o + 5]] }
  angleGroupe(g) { return g >= 0 ? this.gs[g * 6] : 0 }
  // ---- tir
  bouche(a) { const r = a * .0008726646259971648; return [LANCEUR[0] + CANON * sin(r), LANCEUR[1] - CANON * cos(r), sin(r), -cos(r)] }
  peut() { return !this.vol && !this.fini && this.billes > 0 }
  tirer(a, fever = false) {
    if (!this.peut()) return false; a = Math.max(-AMAX, Math.min(AMAX, Math.round(a))); this.raz(); this.fever = fever && this.jauge >= FEVER; if (this.fever) this.jauge = 0; this.billes--; this.n++; this.vol = true; const [x, y, dx, dy] = this.bouche(a); this.coups.push([a, this.tick, this.fever ? 1 : 0]);
    this.balles = [this.balle(x, y, dx * V0, dy * V0)]; this.ev.push({ n: 'tir', x, y, a, fever: this.fever }); return true;
  }
  balle(x, y, vx, vy) { return { x, y, vx, vy, w: 0, r: RB, ax: x, ay: y, at: this.tick, deg: 0, por: -1, an: 0, id: this.nb++ } }
  dit(n, p) { if (!this.fantome) this.ev.push({ n, ...p }) }
  plus(k) { if (!this.fever) { const a = this.jauge; this.jauge = Math.min(FEVER, a + k); if (a < FEVER && this.jauge >= FEVER) this.dit('plein', {}) } }
  points(p, x, y) { p = p * (this.x2 ? 2 : 1) * (this.fever ? 2 : 1); this.score += p; this.ptsTir += p; return p }
  exploit(q, x, y) { this.plus(JAUGE.exploit); const p = this.points(2000); this.dit('exploit', { q, x, y, p }) }
  // Lucioles : une cible avec une phase f s'allume et s'éteint selon un cycle fixe ; éteinte, la bille passe au travers
  phase(i) { const f = this.niv.cibles[i].f; if (f == null || this.etat[i]) return 0; const u = this.tick * PAS / LUCIOLE.T + f; return u - Math.floor(u) }
  visible(i) { return this.phase(i) < LUCIOLE.on }
  // Une cible est atteinte : par la bille (b), ou par un pouvoir ou une explosion (b = null)
  toucher(i, b, cause) {
    if (this.etat[i] !== 0) return; const c = this.niv.cibles[i], [x, y] = this.pos(i); this.neuf = this.tick;
    if (--this.pv[i] > 0) { this.dit('fele', { i, x, y }); return }
    this.etat[i] = 1; this.combo++; if (this.combo > this.maxCombo) this.maxCombo = this.combo; const m = Math.min(10, 1 + Math.floor(this.combo / 5)); if (c.k === 'double') this.x2 = true; const p = this.points(VAL[c.k] * m); if (this.combo > 4) this.plus(JAUGE.suite);
    this.dit('touche', { i, k: c.k, x, y, p, m, combo: this.combo, cause });
    if (b && this.dernier) { const dx = x - this.dernier[0], dy = y - this.dernier[1]; if (dx * dx + dy * dy > 42) { this.plus(JAUGE.longvol); this.exploit('longvol', x, y) } } if (b) this.dernier = [x, y];
    if (this.combo === 15) this.exploit('pluie', x, y); if (this.combo === 20) { this.billes++; this.dit('cadeau', { x, y }) } if (this.combo === 30) this.exploit('legende', x, y);
    if (c.k === 'cocon') { this.etat[i] = 2; this.naitre.push([x, y]); this.dit('cocon', { i, x, y }) } if (c.k === 'verte') this.plus(JAUGE.verte); if (c.k === 'rouge') this.boum.push({ t: this.tick + 26, i, r: EXPLO, ch: cause === 'boum' }); if (c.k === 'jumelle') { this.dit('lien', { i, j: c.j }); this.boum.push({ t: this.tick + 30, i: c.j, seul: 1 }) }
    if (c.k === 'levier') { this.plus(JAUGE.levier); if (this.decl[c.o] < 0) { this.decl[c.o] = this.tick; this.dit('levier', { i, x, y, g: c.o }) } }
    if (c.k === 'or') { this.ors--; this.t3.push(this.tick); if (this.t3.length > 2 && this.tick - this.t3[this.t3.length - 3] < 200) { this.t3 = []; this.exploit('triple', x, y) } if (this.ors === 0) { this.gagne = true; this.zones = true; this.gagneFever = this.fever; if (this.billes === 0) this.exploit('dernier', x, y); this.dit('finale', { i, x, y }) } }
    if (this.fever && b && this.perso === 'spark') { const P = POUVOIR.spark, L = this.proches(x, y, P.portee).slice(0, P.liens); for (const j of L) { this.dit('eclair', { i, j }); this.toucher(j, null, 'eclair') } }
  }
  proches(x, y, r) { const L = []; for (let j = 0; j < this.etat.length; j++) if (this.etat[j] === 0 && this.visible(j)) { const [a, c] = this.pos(j), d = (a - x) * (a - x) + (c - y) * (c - y); if (d < r * r) L.push([d, j]) } return L.sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(p => p[1]) }
  impact(b, s, k, v, nx, ny) {
    const x = b.x - nx * b.r, y = b.y - ny * b.r; if (this.fantome) { this.fantome.push([b.x, b.y]); return }
    if (v > .5 || s.q === 'cible') this.dit('choc', { q: s.q, i: s.i, x, y, v, nx, ny, k: s.q === 'cible' ? this.niv.cibles[s.i].k : null }); if (s.q === 'bumper' || s.q === 'ressort') { this.points(200); this.plus(JAUGE.bumper); this.neuf = this.tick; if (s.q === 'bumper' && ++this.passe === 5) this.exploit('impulsion', x, y) }
    if (s.q === 'cible' || s.q === 'bumper') this.premier(b, x, y); if (s.q === 'cible') this.toucher(s.i, b, 'bille');
  }
  premier(b, x, y) {
    if (!this.fever || this.feverUtilise) return; this.feverUtilise = true;
    if (this.perso === 'nova') { this.dit('nova', { x, y, r: POUVOIR.nova.portee }); this.proches(x, y, POUVOIR.nova.portee).forEach(j => this.toucher(j, null, 'nova')) }
    if (this.perso === 'duo') this.dedouble = b;
  }
  tic() {
    this.tick++; if (this.GR.length || this.bac) this.placer(false); if (!this.vol) return;
    for (let k = 0; k < this.balles.length; k++) this.bouger(this.balles[k]);
    if (this.dedouble) { const b = this.dedouble; this.dedouble = null; const c = this.balle(b.x, b.y, b.vx, b.vy); c.j = b.id; b.vx -= POUVOIR.duo.ecart; c.vx += POUVOIR.duo.ecart; b.vy += 1.5; c.vy += 1.5; this.balles.push(c); this.dit('duo', { x: b.x, y: b.y }) }
    for (let i = 0; i < this.balles.length; i++) for (let j = i + 1; j < this.balles.length; j++) { const P = this.balles[i], R = this.balles[j]; if (R.j === P.id) { if ((P.x - R.x) * (P.x - R.x) + (P.y - R.y) * (P.y - R.y) < 4 * RB * RB) continue; R.j = -1 } const v = choc(P, R); if (v > .5) this.dit('choc', { q: 'bille', x: this.balles[i].x, y: this.balles[i].y, v }) }
    if (this.fantome) return;
    while (this.naitre.length) { const [x, y] = this.naitre.shift(); if (this.balles.length < BILLES_MAX) this.balles.push(this.balle(x, y, this.nb % 2 ? 1.6 : -1.6, 5.5)) }
    for (let k = 0; k < this.boum.length; k++) { const e = this.boum[k]; if (e.t > this.tick) continue; this.boum.splice(k--, 1); if (e.seul) { this.toucher(e.i, null, 'lien'); continue } const [x, y] = this.pos(e.i), L = this.proches(x, y, e.r); this.dit('boum', { x, y, r: e.r }); if (L.some(j => this.niv.cibles[j].k === 'rouge') || L.length > 5) { this.plus(JAUGE.chaine); this.exploit('chaine', x, y) } L.forEach(j => this.toucher(j, null, 'boum')) }
    // sorties, billes coincées
    for (let k = 0; k < this.balles.length; k++) { const b = this.balles[k]; let ote = false;
      if (b.y < .5 && b.vy < 0 && this.bac && !this.zones && Math.abs(b.x - this.bacX()) < this.bac.l - .1) { ote = true; const s = this.billes === 0 && this.balles.length === 1; this.billes++; this.plus(JAUGE.capte); this.dit('capte', { x: b.x, y: b.y }); if (s) this.exploit('sauvetage', b.x, 1.5) }
      else if (b.y < -.6) { ote = true; if (this.zones) { const z = Math.max(0, Math.min(4, Math.floor((b.x + LX) / 2))); this.score += ZONES[z]; this.dit('zone', { z, x: -LX + 1 + z * 2, p: ZONES[z] }) } else this.dit('perdue', { x: b.x }) }
      else { const dx = b.x - b.ax, dy = b.y - b.ay; if (dx * dx + dy * dy > .5) { b.ax = b.x; b.ay = b.y; b.at = this.tick } if (this.tick - b.at > 300 || this.tick - this.neuf > 1200) { // règle : les cibles allumées qui retiennent la bille disparaissent ; sinon la bille est rappelée
          let q = 0; for (let j = 0; j < this.etat.length; j++) if (this.etat[j] === 1) { const [x, y] = this.pos(j); if ((x - b.x) * (x - b.x) + (y - b.y) * (y - b.y) < 2.2) { this.etat[j] = 2; q++; this.dit('efface', { i: j, x, y }) } } b.at = this.tick; this.neuf = this.tick; if (!q && ++b.deg > 1) { ote = true; this.dit('rappel', { x: b.x, y: b.y }) } }
        if (this.tick - this.depart > 10800) { ote = true; this.dit('rappel', { x: b.x, y: b.y }) } }
      if (ote) this.balles.splice(k--, 1) }
    if (!this.balles.length && !this.boum.length) this.finTir();
  }
  finTir() {
    this.vol = false; this.nt++; this.ft = this.tick; const L = []; for (let j = 0; j < this.etat.length; j++) if (this.etat[j] === 1) { this.etat[j] = 2; L.push(j) } this.dit('fintir', { L, combo: this.combo, p: this.ptsTir });
    if (this.gagne) { const b = this.billes * BILLE_RESTANTE; this.score += b; this.fini = 'gagne'; this.dit('gagne', { billes: this.billes, bonus: b }) } else if (this.billes <= 0) { this.fini = 'perdu'; this.dit('perdu', {}) }
  }
  bouger(b) {
    let gx = 0, gy = -G; for (const m of this.niv.aimants || []) { const dx = m.x - b.x, dy = m.y - b.y, d2 = dx * dx + dy * dy; if (d2 < m.r * m.r && d2 > .01) { const d = Math.sqrt(d2), f = m.f * (1 - d / m.r); gx += dx / d * f; gy += dy / d * f } }
    b.vx += gx * PAS; b.vy += gy * PAS; const v2 = b.vx * b.vx + b.vy * b.vy; if (v2 > VMAX * VMAX) { const q = VMAX / Math.sqrt(v2); b.vx *= q; b.vy *= q }
    let reste = PAS; const S = this.S, W = this.W;
    for (let tour = 0; tour < 6 && reste > 0; tour++) {
      let q = -1, qt = 1e9, qx = 0, qy = 0, qd = 0; const port = b.r + VMAX * PAS + .01;
      for (let k = 0; k < S.length; k++) { const o = k * 7, dx = b.x - W[o + 4], dy = b.y - W[o + 5], R = W[o + 6] + port; if (dx > R || dx < -R || dy > R || dy < -R) continue; const s = S[k]; const lu = s.q === 'cible' && this.niv.cibles[s.i].f != null; if (s.q === 'cible' && (this.etat[s.i] === 2 || lu && !this.visible(s.i))) continue; if (s.g === -3 && !this.zones) continue; if (s.g === -2 && this.zones) continue;
        let sx = 0, sy = 0; if (s.g >= 0) { const g = s.g * 6; sx = this.gs[g + 4] - this.gs[g + 3] * (b.y - this.GR[s.g].y - this.gs[g + 2]); sy = this.gs[g + 5] + this.gs[g + 3] * (b.x - this.GR[s.g].x - this.gs[g + 1]) }
        if (contact(b, W, o, s.rond, s.r, reste, sx, sy) && !(lu && K.dedans > .1) && (K.t < qt || K.t === qt && K.dedans > qd)) { q = k; qt = K.t; qx = K.nx; qy = K.ny; qd = K.dedans } }
      if (q < 0) { b.x += b.vx * reste; b.y += b.vy * reste; break }
      b.x += b.vx * qt + qx * qd; b.y += b.vy * qt + qy * qd; reste -= qt; const s = S[q]; let sx = 0, sy = 0; if (s.g >= 0) { const g = s.g * 6; sx = this.gs[g + 4] - this.gs[g + 3] * (b.y - this.GR[s.g].y - this.gs[g + 2]); sy = this.gs[g + 5] + this.gs[g + 3] * (b.x - this.GR[s.g].x - this.gs[g + 1]) }
      const v = rebond(b, qx, qy, s.e, s.mu, sx, sy, s.elan); if (v > 0) this.impact(b, s, q, v, qx, qy);
    }
    if (b.x > LX - b.r + .05) b.x = LX - b.r; else if (b.x < b.r - LX - .05) b.x = b.r - LX; // coincée contre le bord par un mécanisme : elle reste dans le tableau
    (this.niv.portails || []).forEach((p, k) => { const dx = b.x - p.x, dy = b.y - p.y, d = dx * dx + dy * dy; if (b.por === k) { if (d > .5) b.por = -1; return } if (b.por < 0 && d < .16) { const z = this.niv.portails[p.v]; this.dit('portail', { x: p.x, y: p.y, X: z.x, Y: z.y }); b.x = z.x + dx; b.y = z.y + dy; b.por = p.v; b.ax = b.x; b.ay = b.y; b.at = this.tick; if (this.fantome) this.fantome.push([p.x, p.y], null, [z.x, z.y]) } });
    if (!this.fantome) (this.niv.anneaux || []).forEach((p, k) => { const dx = b.x - p.x, dy = b.y - p.y; if (dx * dx + dy * dy < ANNEAU * ANNEAU) { if (!(b.an & 1 << k)) { b.an |= 1 << k; this.plus(JAUGE.anneau); const q = this.points(1500); this.dit('anneau', { k, x: p.x, y: p.y, p: q }) } } });
  }
  // Trajectoire annoncée : la vraie physique, exécutée sur une copie, jusqu'au 1er rebond (ou au 2e avec l'aide)
  prevoir(a, rebonds = 1) {
    const c = this.clone(), [x, y, dx, dy] = c.bouche(a); c.fantome = []; c.vol = true; c.balles = [c.balle(x, y, dx * V0, dy * V0)]; const P = [[x, y]]; let fin = 0, vus = 0;
    for (let k = 0; k < 900; k++) { c.tic(); const b = c.balles[0]; while (c.fantome.length) { const f = c.fantome.shift(); P.push(f); if (f && c.fantome.length === 0 && b.por < 0) { vus++; if (vus === rebonds) fin = k + 34 } } P.push([b.x, b.y]); if (fin && k >= fin || b.y < -.5) break; if (vus > rebonds) break } return P;
  }
  // Dernière cible dorée : la bille va-t-elle la toucher (2) ou la frôler (1) dans les n prochains pas ?
  imminent(n = 110) {
    if (this.ors !== 1 || !this.vol) return 0; const i = this.niv.cibles.findIndex((c, j) => c.k === 'or' && this.etat[j] === 0), c = this.clone(), R = rayon(this.niv.cibles[i]) + (this.niv.cibles[i].b != null ? LB : 0) + RB + .16; let f = 0; if (this.pv[i] > 1) return 0;
    for (let k = 0; k < n && c.vol; k++) { c.tic(); c.ev.length = 0; if (c.etat[i]) return 2; const [x, y] = c.pos(i); for (const b of c.balles) if ((b.x - x) * (b.x - x) + (b.y - y) * (b.y - y) < R * R) f = 1 } return f;
  }
}
// Rejoue une partie entière à partir de ses tirs [angle, instant, fever]
export function rejouer(niv, perso, coups) { const p = new Partie(niv, { perso }); for (const [a, t, f] of coups) { let g = 0; while ((p.vol || p.tick < t) && g++ < 1e6) { p.tic(); p.ev.length = 0 } if (p.tick !== t || !p.tirer(a, !!f)) return null } while (p.vol) { p.tic(); p.ev.length = 0 } return p }
// Étoiles : réussir, atteindre le score, remplir le défi du tableau
export function etoiles(p) { const E = p.niv.etoiles, s = E.second; return p.fini !== 'gagne' ? [false, false, false] : [true, p.score >= E.score, s.t === 'billes' ? p.billes >= s.v : s.t === 'combo' ? p.maxCombo >= s.v : p.gagneFever] }
