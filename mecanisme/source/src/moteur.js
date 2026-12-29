// Règles du jeu, sans aucun affichage : pièces mobiles, verrous, objets, actes déclenchés, sauvegarde, solution de référence.
// Une condition est un objet : { piece: valeur | [min, max], '@acte': 1, '#objet': 'lieu' }. Tout doit être vrai.
export const TAU = Math.PI * 2, EPS = .035;
export const borne = (x, a, b) => Math.max(a, Math.min(b, x));
export const enroule = x => { x = (x + Math.PI) % TAU; return (x < 0 ? x + TAU : x) - Math.PI };
export const lisse = u => { u = borne(u, 0, 1); return u * u * (3 - 2 * u) };
export function courbe(K, x) { if (x <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (x <= K[i][0]) { const [a, p] = K[i - 1], [b, q] = K[i]; return p + (q - p) * lisse((x - a) / (b - a)) } return K.at(-1)[1] }

export class Partie {
  constructor(def, etat, outils = []) {
    this.def = def; this.ecoute = () => { };
    this.v = {}; for (const [k, p] of Object.entries(def.pieces)) if (!p.lie) this.v[k] = p.de || 0;
    this.o = {}; for (const [k, o] of Object.entries(def.objets)) this.o[k] = o.de || 'la';
    for (const k of outils) if (this.o[k] === undefined || this.o[k] === 'nulle part') this.o[k] = 'sac';
    this.a = {}; this.gestes = 0; this.aides = 0;
    if (etat) this.charge(etat); this.verifie(true);
  }
  // --- lecture
  val(k, src = this.v) { const l = this.def.pieces[k].lie; if (!l) return src[k]; if (l.somme) { let s = l.plus || 0; for (const [j, c] of Object.entries(l.somme)) s += c * this.val(j, src); return s } let x = this.val(l.de, src); if (l.plat !== undefined) x = Math.max(l.plat, x); return l.courbe ? courbe(l.courbe, x) : (l.plus || 0) + x * (l.k ?? 1) }
  egal(k, n) { const p = this.def.pieces[k]; if (!p) throw Error('pièce inconnue : ' + k); const x = this.val(k); return Array.isArray(n) ? x >= n[0] - EPS && x <= n[1] + EPS : p.boucle ? Math.abs(enroule(x - n)) < EPS : Math.abs(x - n) < EPS }
  vrai(c) { if (!c) return true; for (const [k, n] of Object.entries(c)) { if (k[0] === '@') { if (!!this.a[k.slice(1)] !== !!n) return false } else if (k[0] === '#') { const l = this.o[k.slice(1)]; if (n[0] === '!' ? l === n.slice(1) : l !== n) return false } else if (!this.egal(k, n)) return false } return true }
  ici(k) { const d = this.def.pieces[k].dans; return !d || this.o[d] === 'sac' }
  libre(k) { const p = this.def.pieces[k]; if (p.fixe) return false; if (p.lie) return !!p.lie.tire && this.libre(p.lie.de) && this.vrai(p.si); return this.ici(k) && this.vrai(p.si) && !(p.fige && this.vrai(p.fige)) }
  limites(k) { const p = this.def.pieces[k]; let a = p.min ?? -Infinity, b = p.max ?? Infinity; if (p.limite) { const [c, d] = p.limite(this, this.v[k]); a = Math.max(a, c); b = Math.min(b, d) } return [a, b] }
  // --- gestes du joueur. Une pièce verrouillée garde un petit jeu : on la sent buter.
  pousse(k, x) {
    const p = this.def.pieces[k]; if (p.lie) { if (!this.libre(k)) return this.val(k); const k2 = p.lie.k ?? 1; this.pousse(p.lie.de, (x - (p.lie.plus || 0)) / k2); return this.val(k) }
    if (!this.libre(k)) return this.v[k]; const [a, b] = this.limites(k), y = borne(x, a, b); if (y !== x) this.ecoute('butee', k); const av = this.v[k]; this.v[k] = y;
    if (p.cran && Math.round(av / p.cran) !== Math.round(y / p.cran)) this.ecoute('cran', k); if (p.vif) this.verifie(); return y;
  }
  lache(k) {
    const p = this.def.pieces[k]; if (p.lie) return p.lie.tire && this.lache(p.lie.de); if (!this.ici(k)) return; this.gestes++; if (!this.libre(k)) return this.verifie();
    const [a, b] = this.limites(k); let y = this.v[k];
    const res = typeof p.ressort === 'function' ? p.ressort(this) : p.ressort; if (res) y = p.de || 0; else if (p.cran) y = borne(Math.round(y / p.cran) * p.cran, a, b); else if (p.aimant !== undefined) for (const m of [].concat(p.aimant)) if (Math.abs(y - m) < (p.attire || .12) && m >= a && m <= b) y = m;
    if (p.appuie && this.v[k] >= p.max - EPS) this.verifie(); this.v[k] = y; this.verifie();
  }
  prenable(o) { const d = this.def.objets[o]; return this.o[o] === 'la' ? this.vrai(d.prise) : !!this.def.places[this.o[o]]?.reprend }
  prend(o) { if (!this.prenable(o)) return false; this.o[o] = this.def.objets[o].doc ? 'fini' : 'sac'; this.gestes++; this.ecoute('prise', o); this.verifie(); return true }
  accepte(o, l) { const p = this.def.places[l]; return this.o[o] === 'sac' && p.objets.includes(o) && this.vrai(p.si) && !Object.values(this.o).includes(l) }
  forme(o, l) { return this.vrai(this.def.places[l].forme?.[o]) }
  pose(o, l) { if (!this.accepte(o, l) || !this.forme(o, l)) return false; this.o[o] = l; this.gestes++; this.ecoute('pose', o, l); this.verifie(); return true }
  unit(a, b) { const u = (this.def.unions || []).find(u => (u.a === a && u.b === b) || (u.a === b && u.b === a)); if (!u || this.o[a] !== 'sac' || this.o[b] !== 'sac') return null; this.o[a] = this.o[b] = 'fini'; this.o[u.donne] = 'sac'; this.gestes++; this.ecoute('union', u.donne); this.verifie(); return u.donne }
  // --- conséquences : un acte ne se produit qu'une fois. L'état final est inscrit tout de suite, l'image suit à son rythme.
  verifie(muet) { let encore = true, n = 0; while (encore) { encore = false; if (++n > 60) throw Error('actes en boucle'); for (const [k, c] of Object.entries(this.def.actes)) if (!this.a[k] && this.vrai(c.quand)) { this.a[k] = 1; for (const [p, v] of c.fais || []) this.v[p] = v; for (const o of c.rend || []) this.o[o] = 'sac'; for (const o of c.use || []) this.o[o] = 'fini'; encore = true; if (!muet) this.ecoute('acte', k) } } }
  get finie() { return this.vrai(this.def.fin) }
  // --- sauvegarde
  sauve() { return JSON.parse(JSON.stringify({ v: this.v, o: this.o, a: this.a, g: this.gestes, i: this.aides })) }
  charge(e) { for (const k in this.v) if (Number.isFinite(e.v?.[k])) { const p = this.def.pieces[k]; let y = borne(e.v[k], p.min ?? -Infinity, p.max ?? Infinity); if (p.cran) y = Math.round(y / p.cran) * p.cran; this.v[k] = y } for (const k in this.o) if (e.o?.[k]) this.o[k] = e.o[k]; for (const k in this.def.actes) if (e.a?.[k]) this.a[k] = 1; this.gestes = e.g || 0; this.aides = e.i || 0 }
  // --- solution de référence : sert aux indices, aux essais et aux films
  suivante() { return this.def.solution.find(s => !this.vrai(s.fait)) }
  gestesDe(s) { return s.dyn ? this.def[s.dyn](this) : s.g }
  geste(g) {
    const [t, a, b] = g; if (t === 'prend') return this.prend(a); if (t === 'pose') return this.pose(a, b); if (t === 'unit') return !!this.unit(a, b);
    if (t === 'va') { const y = this.cible(a, b), x0 = this.val(a), n = Math.max(2, Math.ceil(Math.abs(y - x0) / .2)); for (let i = 1; i <= n; i++) this.pousse(a, x0 + (y - x0) * i / n); const ok = this.a.fin || Math.abs(this.val(a) - y) < EPS || !!this.def.pieces[a].appuie; this.lache(a); return ok }
    throw Error('geste ' + t)
  }
  cible(k, n) { const p = this.def.pieces[k]; return p.boucle || (p.lie && this.def.pieces[p.lie.de].boucle) ? this.val(k) + enroule(n - this.val(k)) : n }
}

// Contrôle d'une boîte : références, cycles impossibles, solution rejouable.
export function controle(def, outils = []) {
  const E = [], vu = c => { for (const k of Object.keys(c || {})) { if (k[0] === '@') { if (!def.actes[k.slice(1)]) E.push('acte inconnu ' + k) } else if (k[0] === '#') { if (!def.objets[k.slice(1)]) E.push('objet inconnu ' + k) } else if (!def.pieces[k]) E.push('pièce inconnue ' + k) } };
  for (const p of Object.values(def.pieces)) { vu(p.si); vu(p.fige); if (p.lie?.de && !def.pieces[p.lie.de]) E.push('lien vers ' + p.lie.de) } for (const a of Object.values(def.actes)) { vu(a.quand); for (const f of a.fais || []) if (!def.pieces[f[0]] || def.pieces[f[0]].lie) E.push('acte sur ' + f[0]) } for (const o of Object.values(def.objets)) vu(o.prise); for (const s of def.solution) vu(s.fait);
  // ce qu'un acte attend, en remontant les verrous : aucun acte ne doit dépendre de lui-même
  const attend = (c, S) => { for (const k of Object.keys(c || {})) if (k[0] === '@') { if (c[k]) S.add(k.slice(1)) } else if (k[0] === '#') { const o = def.objets[k.slice(1)]; if (o.prise && c[k] !== 'la') attend(o.prise, S); if (def.places[c[k]]) attend(def.places[c[k]].si, S) } else { const p = def.pieces[k]; if (!p.lie && Math.abs((p.de || 0) - (Array.isArray(c[k]) ? c[k][0] : c[k])) > EPS) attend(p.si, S) } return S };
  const D = Object.fromEntries(Object.entries(def.actes).map(([k, a]) => [k, attend(a.quand, new Set())])), etat = {}; const suis = (k, ch) => { if (etat[k] === 2) return; if (etat[k] === 1) { E.push('cycle : ' + [...ch, k].join(' > ')); return } etat[k] = 1; for (const j of D[k]) suis(j, [...ch, k]); etat[k] = 2 }; Object.keys(D).forEach(k => suis(k, []));
  if (!E.length) { const p = new Partie(def, null, outils); for (const s of def.solution) { if (p.vrai(s.fait)) { E.push('étape déjà faite : ' + s.id); continue } for (const g of p.gestesDe(s)) if (!p.geste(g)) E.push(`étape ${s.id} : geste refusé ${JSON.stringify(g)}`); if (!p.vrai(s.fait)) E.push('étape sans effet : ' + s.id) } if (!p.finie) E.push('solution incomplète') }
  return E;
}
