// Moteur d'ARCHITECTE. Aucun lien avec l'affichage, aucun hasard, aucune horloge : mêmes pièces, même résultat, partout.
// Repère : x est, z sud, hauteurs entières (une hauteur = une demi-case). Directions : 0 est, 1 sud, 2 ouest, 3 nord. Droite = d + 1.
export const DX = [1, 0, -1, 0], DZ = [0, 1, 0, -1]; export const VERSION_MOTEUR = 1;
const op = d => (d + 2) & 3, cle = (x, z) => x + ',' + z;
// Personnages : p = poids
export const PERSOS = { explo: { p: 2 }, costaud: { p: 4 }, petit: { p: 1 }, porteur: { p: 2 }, grimpe: { p: 2 } };
// Pièces. genre : tablier (sol porté), volume (bloc plein), dessus (posé sur un sol), meca (se transforme)
export const T = {
  plateforme: { g: 'tablier', n: 1 }, planche2: { g: 'tablier', n: 2 }, planche3: { g: 'tablier', n: 3 }, cuivre3: { g: 'tablier', n: 3, m: 1 }, rampe: { g: 'tablier', n: 1, monte: 1 }, escalier: { g: 'tablier', n: 1, monte: 2 },
  suspendu: { g: 'tablier', n: 5, corde: 1 }, pilier: { g: 'volume', h: 2 }, bloc: { g: 'volume', h: 1 }, jambe: { g: 'volume', h: 2, mur: 1 },
  panneau: { g: 'dessus' }, echelle: { g: 'dessus' }, ressort: { g: 'dessus' }, poids: { g: 'dessus', w: 3 }, lest: { g: 'dessus', w: 1 }, bouton: { g: 'dessus' }, levier: { g: 'dessus' },
  tournant: { g: 'meca' }, accordeon: { g: 'meca', n: 3 }, pontlevis: { g: 'meca', n: 2 }, poulie: { g: 'meca' }, arbre: { g: 'meca', n: 3 }, vermoulu: { g: 'meca', n: 1 },
  pierre: { g: 'fixe' }, rocher: { g: 'fixe' }, tunnel: { g: 'fixe' } };
// Portée → poids maximal. La portée est le nombre de cases sans appui.
const FORCE = [[99, 6, 4, 3, 2, 1, 0], [99, 9, 8, 6, 5, 4, 3, 2, 1, 0]];
export const force = (m, s) => FORCE[m][Math.min(s, FORCE[m].length - 1)];
const plat = h => [h, h, h, h], axe = (r, a, b) => { const q = [null, null, null, null]; q[op(r)] = a; q[r] = b; return q };
const lon = p => p.n || T[p.t].n || 1;

// ---- Où sont les sols d'une pièce, selon l'état s de son mécanisme
export function sols(p, s = 0) {
  const { x, y, z, r = 0, t } = p, n = lon(p), D = T[t], L = [], ligne = (k0, k1, f) => { for (let i = k0; i < k1; i++) L.push({ x: x + DX[r] * i, z: z + DZ[r] * i, i, ...f(i) }) };
  if (t === 'plateforme') L.push({ x, z, i: 0, q: plat(y) });
  else if (D.monte) L.push({ x, z, i: 0, q: axe(r, y, y + D.monte) });
  else if (D.g === 'tablier') ligne(0, n, () => ({ q: axe(r, y, y) }));
  else if (t === 'pilier' || t === 'bloc') L.push({ x, z, i: 0, q: plat(y + D.h), ferme: 1 });
  else if (t === 'pierre') ligne(0, n, () => ({ q: p.o ? plat(y) : axe(r, y, y), ferme: 1 }));
  else if (t === 'tournant') { const a = (r + s) & 3; for (const i of [-1, 0, 1]) L.push({ x: x + DX[a] * i, z: z + DZ[a] * i, i, q: axe(a, y, y), ferme: 1 }) }
  else if (t === 'accordeon') ligne(0, n, i => ({ q: s ? axe(r, y + i, y + i + 1) : axe(r, y, y), ferme: 1 }));
  else if (t === 'pontlevis') { if (s) ligne(0, n, () => ({ q: axe(r, y, y), ferme: 1 })) }
  else if (t === 'arbre') { if (s) ligne(1, n + 1, () => ({ q: axe(r, y, y), ferme: 1 })) }
  else if (t === 'vermoulu') { if (!s) ligne(0, n, () => ({ q: axe(r, y, y) })) }
  else if (t === 'poulie') { const h = p.h || 3, a = s ? y + h : y, b = s ? y : y + h, qa = plat(a), qb = plat(b); qa[r] = null; qb[op(r)] = null; L.push({ x, z, i: 0, q: qa, ferme: 1, cab: 1 }, { x: x + DX[r] * 2, z: z + DZ[r] * 2, i: 1, q: qb, ferme: 1, cab: 1 }) }
  for (const u of L) { const v = u.q.filter(k => k !== null); u.b = Math.min(...v); u.h = Math.max(...v); u.c = (u.b + u.h) / 2; u.p = p; u.m = D.m || 0; u.corde = D.corde } return L;
}
// ---- Place occupée [bas, haut[ par case : sert aux collisions. Un sol réserve la hauteur d'un marcheur (2).
export function places(p) {
  const { x, y, z, r = 0, t } = p, D = T[t], L = [], n = lon(p), c = (i, a, b, o) => L.push([x + DX[o ?? r] * i, z + DZ[o ?? r] * i, a, b]);
  if (D.g === 'volume') c(0, D.mur ? y - 2 : y, D.mur ? y : y + D.h);
  else if (t === 'tournant') { c(0, y, y + 2); for (let o = 0; o < 4; o++) c(1, y, y + 2, o) }
  else if (t === 'accordeon') for (let i = 0; i < n; i++) c(i, y, y + i + 3);
  else if (t === 'pontlevis') { for (let i = 0; i < n; i++) c(i, y, y + 2) }
  else if (t === 'arbre') { c(0, y, y + 2); for (let i = 1; i <= n; i++) c(i, y, y + 2) }
  else if (t === 'poulie') { const h = p.h || 3; c(0, y, y + h + 2); c(1, y - 1, y + h + 3); c(2, y, y + h + 2) }
  else if (D.g === 'dessus' || t === 'rocher' || t === 'tunnel') { }
  else for (const u of sols(p)) L.push([u.x, u.z, u.b, u.h + 2]);
  return L;
}
const HAUT = c => c === '.' ? -1 : c === '~' ? 0 : parseInt(c, 36);
export class Terrain { constructor(map) { this.map = map; this.D = map.length; this.W = Math.max(...map.map(l => l.length)) } t(x, z) { const c = this.map[z]?.[x]; return c === undefined ? -1 : HAUT(c) } sec(x, z) { return this.t(x, z) > 0 } dedans(x, z) { return x >= 0 && z >= 0 && x < this.W && z < this.D } }

// ---- Carte des sols accessibles, pour un état donné des mécanismes : le graphe de navigation
export class Carte {
  constructor(niv, pieces, etat = null, casse = null) {
    const g = niv.terrain; this.g = g; this.C = new Map(); this.sur = new Map(); this.vol = []; const met = u => { const k = cle(u.x, u.z), l = this.C.get(k); l ? l.push(u) : this.C.set(k, [u]) };
    for (let z = 0; z < g.D; z++) for (let x = 0; x < g.W; x++) { const h = g.t(x, z); if (h > 0) met({ x, z, q: plat(h), b: h, h, c: h, ferme: 1, sol: 1 }) }
    pieces.forEach((p, i) => { if (casse && casse.has(i)) return; const D = T[p.t]; if (D.g === 'dessus' || p.t === 'tunnel' || p.t === 'rocher') { const k = cle(p.x, p.z) + ',' + (etat && D.g === 'dessus' ? niveauDe(p, pieces, etat) : p.y); const l = this.sur.get(k); l ? l.push({ p, i }) : this.sur.set(k, [{ p, i }]); if (p.t !== 'rocher') return } if (D.g === 'volume') this.vol.push(p); if (p.t === 'arbre' && !(etat && etat[i])) this.sur.set(cle(p.x, p.z) + ',' + p.y, [{ p, i }]); if (p.t === 'rocher') return; for (const u of sols(p, etat ? etat[i] : p.s || 0)) { u.i0 = u.i; u.i = i; met(u) } });
    // Un sol recouvert de trop près n'est plus praticable ; à hauteur égale, le tablier passe devant l'appui.
    for (const l of this.C.values()) for (const a of l) { a.ouvert = true; for (const b of l) if (a !== b) { if (b.b === a.h && b.h === a.b) { if (rang(a) < rang(b) || (rang(a) === rang(b) && (a.i ?? -1) < (b.i ?? -1))) a.ouvert = false } else if (b.b >= a.b && b.b - a.h < 2 && (b.b > a.b || b.h > a.h)) a.ouvert = false } }
    for (const v of this.vol) for (const a of this.C.get(cle(v.x, v.z)) || []) { const [, , b, h] = places(v)[0]; if (a.p !== v && b < a.h + 2 && h > a.h) a.ouvert = false }
  }
  en(x, z, h) { return (this.C.get(cle(x, z)) || []).find(u => u.ouvert && u.c === h) }
  dessus(u, t) { const l = this.sur.get(cle(u.x, u.z) + ',' + u.c); return l && l.find(o => !t || o.p.t === t) }
  // Sol voisin dans la direction d : les bords doivent être à la même hauteur.
  vers(u, d) { const h = u.q[d]; if (h === null) return null; for (const v of this.C.get(cle(u.x + DX[d], u.z + DZ[d])) || []) if (v.ouvert && v.q[op(d)] === h) return v; return null }
  // Posé : quelque chose de solide juste dessous.
  pose(u) { if (u.pose !== undefined) return u.pose; if (u.ferme) return u.pose = true; if (this.g.t(u.x, u.z) === u.b && u.b > 0) return u.pose = true; return u.pose = this.vol.some(v => v.x === u.x && v.z === u.z && (T[v.t].mur ? v.y : v.y + T[v.t].h) === u.b) }
  // Portée d'un sol : distances aux deux appuis les plus proches, par deux bords différents. Un seul appui : porte-à-faux.
  portee(u) {
    if (u.S !== undefined) return u.S; if (this.pose(u)) return u.S = 0; const L = [];
    for (let d = 0; d < 4; d++) { if (u.q[d] === null) continue; const vu = new Set([u]); let front = [this.vers(u, d)].filter(v => v), n = 1, ok = 0; while (front.length && !ok) { const F = []; for (const v of front) { if (vu.has(v)) continue; vu.add(v); if (this.pose(v)) { ok = 1; break } for (let e = 0; e < 4; e++) { const w = this.vers(v, e); if (w && !vu.has(w)) F.push(w) } } if (ok) break; front = F; n++ } if (ok) L.push(n) }
    L.sort((a, b) => a - b); return u.S = L.length > 1 ? L[0] + L[1] - 1 : L.length ? 2 * L[0] + 1 : 99;
  }
  max(u) { const s = this.portee(u); if (s === 0) return 99; if (u.corde) { return this.bouts(u) ? 2 : 0 } return s === 99 ? 0 : force(u.m, s) }
  bouts(u) { const L = []; for (const l of this.C.values()) for (const v of l) if (v.i === u.i) L.push(v); return L.every(v => { const k = v.i0; if (k > 0 && k < L.length - 1) return true; const d = k ? u.p.r || 0 : op(u.p.r || 0), w = this.vers(v, d); return this.pose(v) || (w && this.pose(w)) }) }
  // Tout ce qui ploie ensemble
  trave(u) { if (this.pose(u)) return [u]; const vu = new Set([u]), P = [u]; while (P.length) { const v = P.pop(); for (let d = 0; d < 4; d++) { const w = this.vers(v, d); if (w && !vu.has(w) && !this.pose(w)) { vu.add(w); P.push(w) } } } return [...vu] }
}
// Un objet posé dans une nacelle monte et descend avec elle.
export function nacelleDe(p, pieces) { for (let i = 0; i < pieces.length; i++) if (pieces[i].t === 'poulie') { const u = sols(pieces[i], pieces[i].s || 0).find(u => u.x === p.x && u.z === p.z && u.c === p.y); if (u) return [i, u.i] } return null }
function niveauDe(p, pieces, etat) { const n = nacelleDe(p, pieces); return n ? sols(pieces[n[0]], etat[n[0]])[n[1]].c : p.y }
const rang = u => u.sol ? 0 : T[u.p.t].g === 'volume' ? 1 : 2;

// ---- Pose d'une pièce : null si tout va bien, sinon la raison
const touche = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] < b[3] && b[2] < a[3];
export function refus(niv, p, autres, carte) {
  const g = niv.terrain, P = places(p), D = T[p.t], C = carte || new Carte(niv, autres);
  if (D.g === 'dessus') { const u = (C.C.get(cle(p.x, p.z)) || []).find(v => v.ouvert && v.c === p.y && v.b === v.h); if (!u) return 'appui'; const o = C.sur.get(cle(p.x, p.z) + ',' + p.y); if (o && !(o.length === 1 && ((T[p.t].w && o[0].p.t === 'bouton') || (p.t === 'bouton' && T[o[0].p.t].w)))) return 'pris'; if (reserve(niv, p.x, p.z, p.y)) return 'pris'; if (['ressort', 'echelle', 'bouton', 'levier'].includes(p.t) && !C.pose(u)) return 'appui'; if (p.t === 'echelle' && !haltes(C, u, p.r)) return 'appui'; return null }
  for (const a of P) { if (!g.dedans(a[0], a[1])) return 'dehors'; const h = g.t(a[0], a[1]); if (h > a[2] && !D.mur) return 'pris'; if (D.mur && h > a[2] && h > a[3] - 2) return 'pris'; if (D.g !== 'volume' && !D.monte && h === a[2] && h > 0 && p.t !== 'arbre') { if (p.t !== 'poulie' && !(p.t === 'tournant' && a === P[0])) return 'pris' } }
  for (const [x, z, h] of niv.reserves) for (const a of P) if (touche(a, [x, z, h, h + 2])) return 'pris';
  for (const q of autres) if (q !== p) { if (['dessus', 'fixe'].includes(T[q.t].g) && q.t !== 'pierre') { for (const a of P) if (touche(a, [q.x, q.z, q.y, q.y + 2])) return 'pris'; continue } for (const b of places(q)) for (const a of P) if (touche(a, b)) return 'pris' }
  // Appuis
  const top = (x, z, y) => (y >= 0 && g.t(x, z) === y) || autres.some(q => q !== p && T[q.t].g === 'volume' && !T[q.t].mur && q.x === x && q.z === z && q.y + T[q.t].h === y);
  if (D.mur) { const v = g.t(p.x + DX[p.r], p.z + DZ[p.r]); return v >= p.y && p.y >= 2 ? null : 'appui' }
  if (D.g === 'volume') return top(p.x, p.z, p.y) ? null : 'appui';
  if (p.t === 'tournant') return g.t(p.x, p.z) >= 0 || autres.some(q => q !== p && T[q.t].g === 'volume' && q.x === p.x && q.z === p.z) ? null : 'appui';
  if (p.t === 'poulie') { return g.t(p.x + DX[p.r], p.z + DZ[p.r]) >= 0 ? null : 'appui' }
  const L = sols(p, p.t === 'pontlevis' ? 1 : 0);
  if (p.t === 'accordeon' || p.t === 'pontlevis') { const u = L[0], w = C.vers(u, op(p.r)); return w && C.pose(w) ? null : 'appui' }
  if (L.some(u => top(u.x, u.z, u.b))) return null;
  for (const u of L) for (let d = 0; d < 4; d++) if (u.q[d] !== null && C.vers(u, d)) return null;
  if (C.vol.some(v => T[v.t].mur && L.some(u => v.x === u.x && v.z === u.z && v.y === u.b))) return null;
  return 'appui';
}
const reserve = (niv, x, z, h) => niv.reserves.some(r => r[0] === x && r[1] === z && r[2] === h);
const haltes = (C, u, r) => { for (let n = 2; n <= 4; n++) for (const v of C.C.get(cle(u.x + DX[r], u.z + DZ[r])) || []) if (v.ouvert && v.q[op(r)] === u.c + n) return v; return null };
// Toutes les poses possibles d'une pièce : c'est ce que le doigt peut attraper.
export function poses(niv, mod, autres) { const g = niv.terrain, C = new Carte(niv, autres), L = [], tous = ['pilier', 'bloc', 'poids', 'lest', 'bouton', 'levier', 'ressort', 'plateforme'].includes(mod.t) ? [0] : [0, 1, 2, 3], ym = niv.ymax || 12; for (let z = 0; z < g.D; z++) for (let x = 0; x < g.W; x++) for (let y = 0; y <= ym; y++) for (const r of tous) { const p = { ...mod, x, y, z, r }; if (!refus(niv, p, autres, C)) L.push(p) } return L }
// Pièces qui ne tiennent plus à rien (après le retrait d'une autre)
export function envol(niv, L) { let S = [...L], ch = true; const F = []; while (ch) { ch = false; for (const p of S) { if (niv.fixe.includes(p)) continue; const R = S.filter(q => q !== p), e = refus(niv, p, [...niv.fixe, ...R.filter(q => !niv.fixe.includes(q))]); if (e === 'appui') { S = R; F.push(p); ch = true; break } } } if (!F.length) { const C = new Carte(niv, [...niv.fixe, ...L]); for (const l of C.C.values()) for (const u of l) if (u.p && T[u.p.t].g === 'tablier' && C.portee(u) === 99 && !F.includes(u.p)) F.push(u.p) } return F }

export function preparer(n) { const terrain = new Terrain(n.map); const niv = { ...n, terrain, fixe: (n.fixe || []).map(p => ({ r: 0, ...p })) }; const h = (x, z, y) => y ?? terrain.t(x, z); niv.persos = n.persos.map(p => ({ d: 0, retard: 0, ...p, y: h(p.x, p.z, p.y) })); niv.buts = n.buts.map(b => ({ ...b, y: h(b.x, b.z, b.y) })); niv.roues = (n.roues || []).map(b => ({ ...b, y: h(b.x, b.z, b.y) })); niv.reserves = [...niv.persos, ...niv.buts].map(p => [p.x, p.z, p.y]); return niv }

// ---- Expédition. Tout est calculé d'avance et enregistré en « actes » ; l'affichage ne fait que relire.
export function simuler(niv, posees, o = {}) {
  const P = [...niv.fixe, ...posees], M = P.map(p => p.s || 0), casse = new Set(), A = [], ev = []; let C = new Carte(niv, P, M, casse), leviers = {}, latch = {}; for (const p of P) if (p.t === 'levier') leviers[p.k] = 0;
  const H = niv.persos.map((p, i) => ({ i, t: p.t, x: p.x, z: p.z, h: p.y, d: p.d, att: p.retard, ok: false, u: C.en(p.x, p.z, p.y) })), roues = new Set(), etats = new Map(); let fin = null, chute = 0;
  const charge = u => { let w = 0; for (const h of H) if (!h.ok && !h.tombe && h.u === u) w += PERSOS[h.t].p; for (const o of C.sur.get(cle(u.x, u.z) + ',' + u.c) || []) w += T[o.p.t].w || 0; return w };
  const acte = (dur, L, plus = {}) => { const a = { dur, c: H.map((h, i) => L[i] || { a: h.ok ? 'fini' : h.tombe ? 'parti' : h.att > 0 ? 'attend0' : 'attend', x0: h.x, z0: h.z, h0: h.h, x1: h.x, z1: h.z, h1: h.h, d0: h.d, d1: h.d }), m: [...M], casse: [...casse], ev: [], ...plus }; A.push(a); return a };
  const echec = (type, h, x) => { if (!fin) fin = { ok: false, type, qui: h ? h.t : null, i: h ? h.i : -1, x: h ? h.x : 0, z: h ? h.z : 0, h: h ? h.h : 0, n: A.length, ...x } };
  // Les mécanismes répondent aux poids et aux commandes jusqu'au repos.
  const regler = (centre = []) => {
    for (let tour = 0; tour < 12; tour++) {
      const N = [...M], act = {}; P.forEach((p, i) => { if (casse.has(i)) return; if (p.t === 'bouton') { const u = C.en(p.x, p.z, p.y), on = !!u && charge(u) >= (p.w || 1); N[i] = on ? 1 : 0; if (on) act[p.k] = 1 } if (p.t === 'levier') { N[i] = leviers[p.k] ? 1 : 0; if (leviers[p.k]) act[p.k] = 1 } });
      P.forEach((p, i) => { if (casse.has(i)) return; if (p.t === 'pontlevis' || p.t === 'accordeon') N[i] = (act[p.k] ? 1 : 0) ^ (p.s || 0); if (p.t === 'arbre' && act[p.k] && p.k) N[i] = 1; if (p.t === 'tournant' && centre.includes(i)) N[i] = M[i] + 1; if (p.t === 'poulie') { const S = sols(p, M[i]).map(u => C.en(u.x, u.z, u.c)), a = S[0] ? charge(S[0]) : 0, b = S[1] ? charge(S[1]) : 0; if (a > b) N[i] = 0; if (b > a) N[i] = 1 } }); centre = [];
      const ch = []; N.forEach((v, i) => { if (v !== M[i]) ch.push(i) }); if (!ch.length) return; const gros = ch.filter(i => !['bouton', 'levier'].includes(P[i].t)); const m0 = [...M], porte = H.map(h => !h.ok && !h.tombe && h.u && h.u.p && T[h.u.p.t].g === 'meca' ? [h.u.i, h.u.i0] : null); ch.forEach(i => M[i] = N[i]); C = new Carte(niv, P, M, casse);
      const L = {}; H.forEach((h, k) => { if (h.ok || h.tombe) return; const av = { a: 'regarde', x0: h.x, z0: h.z, h0: h.h, d0: h.d }; if (porte[k]) { const [i, j] = porte[k], v = sols(P[i], M[i]).find(u => u.i === j); if (!v) { h.tombe = true; av.a = 'tombe'; echec('releve', h) } else { if (P[i].t === 'tournant') { h.d = (h.d + 1) & 3; av.a = 'tourne'; av.piv = [P[i].x, P[i].z] } else if (m0[i] !== M[i]) av.a = 'porte'; h.x = v.x; h.z = v.z; h.h = v.c; h.u = C.en(v.x, v.z, v.c) } } else h.u = C.en(h.x, h.z, h.h) || h.u; L[k] = { ...av, x1: h.x, z1: h.z, h1: h.h, d1: h.d } });
      if (gros.length) acte(gros.some(i => P[i].t === 'arbre') ? 1.7 : gros.some(i => P[i].t === 'accordeon') ? 1.9 : 1.35, L, { m0, meca: gros }); else if (A.length) A.at(-1).ev.push({ n: 'clic', i: ch[0], on: M[ch[0]] }), A.at(-1).m = [...M];
      if (fin) return;
    }
  };
  acte(.9, {}); regler();
  const rompre = () => { for (const h of H) { if (h.ok || h.tombe || !h.u || C.pose(h.u)) continue; const tr = C.trave(h.u); let w = 0; for (const u of tr) w += charge(u); const m = C.max(h.u); if (w > m) { const I = [...new Set(tr.map(u => u.i))]; const L = {}; I.forEach(i => casse.add(i)); for (const k of H) if (!k.ok && !k.tombe && I.includes(k.u.i)) { k.tombe = true; L[k.i] = { a: 'tombe', x0: k.x, z0: k.z, h0: k.h, x1: k.x, z1: k.z, h1: k.h, d0: k.d, d1: k.d } } echec(C.portee(h.u) === 99 ? 'envol' : 'casse', h, { charge: w, max: m, S: C.portee(h.u), corde: !!h.u.corde }); acte(2.1, L, { rompu: I }).ev.push({ n: 'rupture' }); return true } if (A.length && w === m) A.at(-1).ev.push({ n: 'grince', i: h.u.i }); } return false };
  for (let pas = 0; pas < 600 && !fin; pas++) {
    const s = H.map(h => h.ok ? '-' : [h.x, h.z, h.h, h.d, Math.max(0, h.att)].join()).join('|') + '#' + M.map((m, i) => P[i].t === 'tournant' ? m & 3 : m).join() + '#' + casse.size + '#' + roues.size + JSON.stringify(leviers); if (etats.has(s)) { boucle(etats.get(s)); break } etats.set(s, A.length);
    const L = {}, centre = [], quitte = [], fini = [], sauts = [];
    for (const h of H) {
      if (h.ok || h.tombe) continue; if (h.att > 0) { h.att--; continue } const u = h.u, av = { x0: h.x, z0: h.z, h0: h.h, d0: h.d };
      const res = C.dessus(u, 'ressort'); if (res && h.bond !== pas && !h.vientDeSauter) { const w = saut(C, u, h.d); if (h.t === 'costaud') { } else { h.vientDeSauter = true; if (h.t === 'porteur') h.brise = 'ressort'; quitte.push(u); if (w) { h.x = w.x; h.z = w.z; h.h = w.c; h.u = w; L[h.i] = { ...av, a: 'saute', x1: h.x, z1: h.z, h1: h.h, d1: h.d } } else { h.tombe = true; h.x += DX[h.d] * 3; h.z += DZ[h.d] * 3; L[h.i] = { ...av, a: 'saute', rate: 1, x1: h.x, z1: h.z, h1: h.h, d1: h.d }; echec('vide', h) } sauts.push(h); continue } }
      h.vientDeSauter = false; let v = null, d = h.d, acc = 'marche';
      const ar = C.g && arbreDevant(u, h.d); if (ar !== null && h.t === 'costaud' && P[ar].r === h.d) { L[h.i] = { ...av, a: 'pousse', x1: h.x, z1: h.z, h1: h.h, d1: h.d }; h.pousse = ar; continue }
      const essais = u.cab ? [0, 1, 3] : [0, 1, 3, 2]; for (const e of essais) { d = (h.d + e) & 3; v = passe(u, d, h); if (v) { acc = v.acc; v = v.v; break } }
      if (!v) { L[h.i] = { ...av, a: u.cab ? 'attend' : 'cherche', x1: h.x, z1: h.z, h1: h.h, d1: h.d }; continue }
      if (d === op(h.d)) { h.d = d; L[h.i] = { ...av, a: 'cherche', x1: h.x, z1: h.z, h1: h.h, d1: d }; continue }
      const e = u.q[d]; h.d = d; h.x = v.x; h.z = v.z; h.h = v.c; quitte.push(u); h.u = v; L[h.i] = { ...av, a: acc, x1: h.x, z1: h.z, h1: h.h, d1: d, e: acc === 'marche' ? e : undefined, bois: v.p ? v.p.t : 0 };
      if (h.t === 'porteur' && v.h - v.b === 2) h.brise = 'escalier';
    }
    const bouge = Object.values(L).some(l => l.a !== 'attend'), at = acte(Object.values(L).some(l => l.a === 'saute' || l.a === 'grimpe') ? .95 : bouge ? .5 : .6, L);
    for (const h of H) { if (h.ok || h.tombe || !L[h.i]) continue; const l = L[h.i]; if (l.a === 'pousse') { M[h.pousse] = 1; const m0 = [...M]; m0[h.pousse] = 0; C = new Carte(niv, P, M, casse); H.forEach(k => { if (!k.ok && !k.tombe) k.u = C.en(k.x, k.z, k.h) }); acte(1.7, { [h.i]: { ...l, a: 'pousse2' } }, { m0, meca: [h.pousse] }); continue } if (!['marche', 'saute', 'grimpe'].includes(l.a)) continue;
      niv.roues.forEach((r, i) => { if (!roues.has(i) && r.x === h.x && r.z === h.z && r.y === h.h) { roues.add(i); at.ev.push({ n: 'roue', i }) } });
      if (h.brise) { at.ev.push({ n: 'brise', i: h.i }); echec('globe', h, { par: h.brise }); continue }
      const s = C.dessus(h.u); if (s) { const p = s.p; if (C.dessus(h.u, 'panneau')) h.d = C.dessus(h.u, 'panneau').p.r; if (C.dessus(h.u, 'levier')) { const k = C.dessus(h.u, 'levier').p.k; leviers[k] ^= 1; at.ev.push({ n: 'levier', i: C.dessus(h.u, 'levier').i }) } }
      if (h.u.p && h.u.p.t === 'tournant' && h.u.i0 === 0) centre.push(h.u.i);
      const b = niv.buts.find(b => b.x === h.x && b.z === h.z && b.y === h.h && (!b.pour || b.pour === h.t)); if (b) { h.ok = true; h.arr = A.length; at.ev.push({ n: 'arrive', i: h.i }) } }
    if (fin) { if (fin.type === 'vide') { const h = H[fin.i]; acte(1.6, { [h.i]: { a: 'tombe', x0: h.x, z0: h.z, h0: h.h, x1: h.x, z1: h.z, h1: h.h, d0: h.d, d1: h.d } }) } else acte(1.6, {}); break } if (rompre()) break;
    for (const u of quitte) if (u.p && u.p.t === 'vermoulu' && !casse.has(u.i) && !H.some(h => !h.ok && !h.tombe && h.u.i === u.i)) { M[u.i] = 1; at.ev.push({ n: 'vermoulu', i: u.i }); at.m = [...M]; C = new Carte(niv, P, M, casse); H.forEach(k => { if (!k.ok && !k.tombe) k.u = C.en(k.x, k.z, k.h) || k.u }) }
    regler(centre); if (fin) { acte(1.2, {}); break } if (H.every(h => h.ok)) { fin = { ok: true, n: A.length } }
  }
  if (!fin) fin = { ok: false, type: 'long', i: -1, n: A.length };
  function arbreDevant(u, d) { const l = C.sur.get(cle(u.x + DX[d], u.z + DZ[d]) + ',' + u.q[d]); const o = l && l.find(o => o.p.t === 'arbre'); return o && !M[o.i] ? o.i : null }
  function passe(u, d, h) {
    const l = C.dessus(u, 'echelle'); if (l && l.p.r === d && h.t === 'grimpe') { const v = haltes(C, u, d); if (v) return { v, acc: 'grimpe' } }
    if (h.t === 'grimpe' && u.q[d] !== null) for (const v of C.C.get(cle(u.x + DX[d], u.z + DZ[d])) || []) { const e = v.ouvert && C.dessus(v, 'echelle'); if (e && e.p.r === op(d) && haltes(C, v, e.p.r) === u) return { v, acc: 'grimpe' } }
    const v = C.vers(u, d); if (!v) return null; const s = C.sur.get(cle(v.x, v.z) + ',' + v.c); if (s) for (const o of s) { if (o.p.t === 'rocher' || o.p.t === 'arbre') return null; if (o.p.t === 'tunnel' && (h.t !== 'petit' || (o.p.r & 1) !== (d & 1))) return null } return { v, acc: 'marche' };
  }
  // Une situation déjà vécue ne mènera jamais ailleurs : on dit où ça coince et on s'arrête là.
  function boucle(n0) { let k = -1, h = null; for (let i = n0; i < A.length && k < 0; i++) A[i].c.forEach((c, j) => { if (k < 0 && c.a === 'cherche') { k = i; h = j } }); const fixe = A.slice(n0).every(a => !a.meca); if (k >= 0) { if (fixe) { A.length = Math.min(A.length, k + 1) } const c = A[k].c[h]; fin = { ok: false, type: 'loin', qui: H[h].t, i: h, x: c.x0, z: c.z0, h: c.h0, n: A.length, d: c.d0, tourne: !fixe }; return } const w = H.find(q => !q.ok && q.u && q.u.cab) || H.find(q => !q.ok); fin = { ok: false, type: w.u && w.u.cab ? 'nacelle' : 'rond', qui: w.t, i: w.i, x: w.x, z: w.z, h: w.h, n: A.length } }
  return { P, A, fin, roues: roues.size, nb: posees.length, persos: niv.persos };
}
function saut(C, u, d) { const L = (C.C.get(cle(u.x + DX[d] * 3, u.z + DZ[d] * 3)) || []).filter(v => v.ouvert && v.b === v.h && v.c <= u.c + 2).sort((a, b) => b.c - a.c); return L[0] || null }
// Objectif bonus et étoiles
export function etoiles(niv, r) { if (!r.fin.ok) return [0, 0, 0]; const e = niv.etoile; let b = 0; if (e.roues) b = r.roues >= niv.roues.length; if (e.solide) b = !r.A.some(a => a.ev.some(v => v.n === 'grince')); if (e.sans) b = !r.P.slice(niv.fixe.length).some(p => [e.sans].flat().includes(p.t)); if (e.avec) b = r.P.slice(niv.fixe.length).some(p => p.t === e.avec); return [1, r.nb <= niv.eco ? 1 : 0, b ? 1 : 0] }
// Chemin prévisible : ce que feront les personnages tant que rien ne se transforme.
export function apercu(niv, posees) { const r = simuler(niv, posees), L = r.persos.map(p => [[p.x, p.y, p.z]]); for (const a of r.A) { if (a.meca || a.rompu) break; a.c.forEach((c, i) => { if (c.x1 !== c.x0 || c.z1 !== c.z0) { if (c.e !== undefined) L[i].push([(c.x0 + c.x1) / 2, c.e, (c.z0 + c.z1) / 2]); L[i].push([c.x1, c.h1, c.z1]) } }) } return L }
