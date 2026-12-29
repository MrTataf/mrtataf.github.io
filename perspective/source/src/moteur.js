// PERSPECTIVE, moteur pur : aucune dépendance, aucun lien avec l'affichage.
// Repère : x est, y haut, z sud. Un nœud est une dalle d'une case dont le dessus est à la hauteur y.
// Un port est le milieu d'un bord de dalle. Deux ports opposés au même endroit se touchent.
// Dans une vue de direction d, deux points séparés de k·d tombent au même endroit de l'écran :
// deux SEUILS dorés opposés, visibles, séparés de k·d deviennent un vrai passage.
export const DIR = { e: [1, 0, 0], s: [0, 0, 1], w: [-1, 0, 0], n: [0, 0, -1] };
export const COTES = 'eswn', OPP = { e: 'w', w: 'e', n: 's', s: 'n' };
// Direction vers la caméra pour chacun des huit points de vue. Pairs : isométriques. Impairs : de face.
export const VUES = [[1, 1, 1], [0, 1, 1], [-1, 1, 1], [-1, 1, 0], [-1, 1, -1], [0, 1, -1], [1, 1, -1], [1, 1, 0]];
export const EP = .5; // épaisseur d'une dalle
const tourneCote = (c, q) => COTES[(COTES.indexOf(c) + q + 400) % 4]; // q quarts de tour e→s→w→n
const rot = (x, z, q) => { q = ((q % 4) + 4) % 4; return q === 0 ? [x, z] : q === 1 ? [-z, x] : q === 2 ? [-x, -z] : [z, -x] };

// ---- Lecture d'un tracé : « S e3 @a:e » ----
export function trace(txt) {
  const n = [], ap = [], par = new Map(); let x = 0, y = 0, z = 0; const pile = [];
  const pose = (esc) => { const k = x + ',' + y + ',' + z; if (par.has(k)) return par.get(k); const c = { x, y, z, esc: esc || null, or: {} }; par.set(k, c); n.push(c); return c };
  let cur = pose();
  for (const t of txt.trim().split(/\s+/)) {
    let m;
    if ((m = /^([eswn])([+\-_]?)(\d+)$/.exec(t))) {
      const [dx, , dz] = DIR[m[1]];
      for (let i = 0; i < +m[3]; i++) {
        x += dx; z += dz;
        if (m[2] === '+') { cur = pose(m[1]); y++ } else if (m[2] === '-') { y--; cur = pose(OPP[m[1]]) } else if (m[2] === '') cur = pose();
      }
    } else if ((m = /^@(\w+):([eswn])$/.exec(t))) cur.or[m[2]] = m[1];
    else if (t === 'S') cur.depart = true;
    else if ((m = /^X:([eswn])$/.exec(t))) cur.sortie = m[1];
    else if ((m = /^o:(\w+)=(\d+)$/.exec(t))) cur.plaque = [m[1], +m[2]];
    else if (t === '(') pile.push([x, y, z, cur]);
    else if (t === ')') [x, y, z, cur] = pile.pop();
    else if ((m = /^([|T])(\d+)$/.exec(t))) ap.push({ t: m[1] === '|' ? 'colonne' : 'tour', x, y: y - EP, z, l: +m[2] });
    else if ((m = /^H:([eswn])$/.exec(t))) ap.push({ t: 'poignee', x, y, z, c: m[1] });
    else throw Error('tracé illisible : ' + t);
  }
  return { n, ap };
}

// Boîtes opaques d'un élément d'architecture (mêmes données pour le moteur et l'affichage)
export function boites(a) {
  const { x, y, z } = a, l = a.l || 1, b = (r, y0, y1) => [x - r, y0, z - r, x + r, y1, z + r];
  switch (a.t) {
    case 'colonne': return [b(.24, y - l, y)];
    case 'tour': return [b(.46, y - l, y)];
    case 'socle': return [[x - (a.r || 1), y - l, z - (a.r || 1), x + (a.r || 1), y, z + (a.r || 1)]];
    case 'bloc': return [b(.5, y, y + l)];
    case 'tourelle': return [b(.46, y, y + l), b(.36, y + l, y + l + .7)];
    case 'dome': { const r = a.r || .5; return [b(r * .8, y, y + r * .9)] }
    case 'cypres': return [b(.2, y, y + l)];
    case 'arbre': return [b(.1, y, y + l * .5), b(.42, y + l * .45, y + l)];
    case 'statue': return [b(.22, y, y + (a.l || 1.6))];
    case 'obelisque': return [b(.2, y, y + l)];
    case 'pyramide': return [b((a.r || 1) * .6, y, y + (a.r || 1) * .8)];
    case 'pavillon': return [b(.4, y, y + 1.15), b(.3, y + 1.15, y + 1.6)];
    case 'roc': return [b((a.r || 1) * .72, y - l * .6, y), b((a.r || 1) * .4, y - l, y - l * .6)];
    case 'palmier': return [b(.08, y, y + l), b(.4, y + l - .15, y + l + .2)];
    case 'vasque': return [b(.3, y, y + .3)];
    default: return []; // poignée, fleurs, eau, bannières : jamais opaques pour les règles
  }
}

const vis = (t, S, axe) => t[axe] === undefined ? S : t[axe];
// ---- Construction d'un niveau ----
export function batir(def) {
  const N = { def, noeuds: [], corps: [], groupes: {}, seuils: [], depart: -1, sortie: -1, plaques: {} };
  for (const [id, g] of Object.entries(def.g || {})) N.groupes[id] = { id, n: 4, s0: 0, libre: true, ...g };
  N.ids = Object.keys(N.groupes);
  const noms = {};
  for (const p of def.p) {
    const { n, ap } = trace(p.t); const c = { id: p.id, g: p.g || null, r: p.r ? [p.r[0], p.r[1]] : null, sens: p.sens || 1, d: p.d || null, n: [], ap, T: [0, 0, 0] };
    for (const a of p.a || []) { const [t, x, y, z, o] = a; ap.push({ t, x, y, z, ...(typeof o === 'object' ? o : o === undefined ? {} : { l: o }) }) }
    const k = N.corps.length; N.corps.push(c);
    for (const q of n) { const i = N.noeuds.length; N.noeuds.push({ ...q, i, c: k }); c.n.push(i); if (q.depart) N.depart = i; if (q.sortie) N.sortie = i; if (q.plaque) N.plaques[i] = q.plaque;
      for (const co in q.or) { const s = { nom: p.id + '.' + q.or[co], i, co }; if (noms[s.nom]) throw Error('seuil en double ' + s.nom); noms[s.nom] = s; N.seuils.push(s) } }
    if (p.col) { // placé par une illusion : [seuil voulu, vue, k, mon seuil, état du groupe]
      const [cible, v, k2, moi, st, stC] = p.col, A = noms[cible], B = noms[p.id + '.' + moi]; if (!A || !B) throw Error('collage inconnu ' + cible + ' / ' + moi);
      const e1 = etat0(N), e2 = etat0(N); if (stC !== undefined) e1.g[N.corps[N.noeuds[A.i].c].g] = stC; if (st !== undefined) e2.g[c.g] = st;
      const P = port(N, e1, A.i, A.co), Q = port(N, e2, B.i, B.co), d = VUES[v];
      if (Q.c !== OPP[P.c]) throw Error(`${cible} et ${p.id}.${moi} ne se font pas face (${P.c}/${Q.c})`);
      c.T = [0, 1, 2].map(j => P.p[j] + k2 * d[j] - Q.p[j]);
    } else c.T = p.at || [0, 0, 0];
  }
  if (def.a) { const c = { id: '_', g: null, n: [], ap: [], T: [0, 0, 0], r: null, d: null }; for (const [t, x, y, z, o] of def.a) c.ap.push({ t, x, y, z, ...(typeof o === 'object' ? o : o === undefined ? {} : { l: o }) }); N.corps.push(c) }
  if (!def.partiel && (N.depart < 0 || N.sortie < 0)) throw Error('départ ou sortie absent');
  // Boîtes opaques, en repère local
  for (const c of N.corps) {
    c.b = [];
    for (const i of c.n) { const q = N.noeuds[i];
      if (!q.esc) c.b.push([q.x - .5, q.y - EP, q.z - .5, q.x + .5, q.y, q.z + .5]);
      else { const [dx, , dz] = DIR[q.esc]; for (let s = 0; s < 4; s++) { const a = -.5 + s / 4, m = a + .125, X = q.x + dx * m, Z = q.z + dz * m, rx = dx ? .125 : .5, rz = dz ? .125 : .5; c.b.push([X - rx, q.y - EP + s / 4, Z - rz, X + rx, q.y + (s + 1) / 4 - .02, Z + rz]) } } }
    for (const i of c.n) { const q = N.noeuds[i]; if (q.sortie) { const [dx, , dz] = DIR[q.sortie], X = q.x - dx * .4, Z = q.z - dz * .4, rx = dx ? .1 : .46, rz = dz ? .1 : .46; c.b.push([X - rx, q.y, Z - rz, X + rx, q.y + 1.5, Z + rz]) } } // la porte se dresse au fond de sa dalle
    for (const a of c.ap) c.b.push(...boites(a));
  }
  N.vue0 = def.v || 0;
  return N;
}
export const etat0 = N => ({ v: N.vue0 || 0, n: N.depart, g: Object.fromEntries(N.ids.map(i => [i, N.groupes[i].s0])) });
export const cle = (N, e) => e.v + '|' + e.n + '|' + N.ids.map(i => e.g[i]).join('');

// Position d'un point local d'un corps, pour un état (entier) de son groupe
export function place(c, s, x, y, z) {
  if (c.r) { const [a, b] = rot(x - c.r[0], z - c.r[1], s * c.sens); x = a + c.r[0]; z = b + c.r[1] }
  if (c.d) { x += c.d[0] * s; y += c.d[1] * s; z += c.d[2] * s }
  return [x + c.T[0], y + c.T[1], z + c.T[2]];
}
const quart = (c, s) => c.r ? s * c.sens : 0;
export function pos(N, e, i) { const q = N.noeuds[i], c = N.corps[q.c]; return place(c, c.g ? e.g[c.g] : 0, q.x, q.y, q.z) }
export function cote(N, e, i, co) { const c = N.corps[N.noeuds[i].c]; return tourneCote(co, quart(c, c.g ? e.g[c.g] : 0)) }
// Port d'un nœud : position monde du milieu du bord, et côté monde
export function port(N, e, i, co) {
  const q = N.noeuds[i], p = pos(N, e, i), c = cote(N, e, i, co), D = DIR[c];
  return { p: [p[0] + D[0] / 2, p[1] + (q.esc === co ? 1 : 0), p[2] + D[2] / 2], c };
}
const portsDe = q => q.esc ? [q.esc, OPP[q.esc]] : COTES.split('');

export function solides(N, e) {
  const S = [];
  for (const c of N.corps) { const s = c.g ? e.g[c.g] : 0;
    for (const b of c.b) { const A = place(c, s, b[0], b[1], b[2]), B = place(c, s, b[3], b[4], b[5]); S.push([Math.min(A[0], B[0]), A[1], Math.min(A[2], B[2]), Math.max(A[0], B[0]), B[1], Math.max(A[2], B[2])]) } }
  return S;
}
// Le rayon parti de p vers la caméra rencontre-t-il une boîte ?
export function cache(S, p, d) {
  for (const b of S) { let t0 = .012, t1 = 1e9;
    for (let j = 0; j < 3 && t0 < t1; j++) { const o = p[j], a = b[j] + 1e-4, c = b[j + 3] - 1e-4; if (!d[j]) { if (o <= a || o >= c) t1 = -1 } else { let u = (a - o) / d[j], v = (c - o) / d[j]; if (u > v) [u, v] = [v, u]; if (u > t0) t0 = u; if (v < t1) t1 = v } }
    if (t0 < t1) return b }
  return null;
}
// Un bord est visible si toute la bande de dalle qui le longe l'est
export function bordVisible(N, e, S, i, co, v) {
  const q = N.noeuds[i], P = port(N, e, i, co), D = DIR[P.c], L = [D[2], 0, D[0]], haut = q.esc === co, pente = q.esc ? (haut ? -1 : 1) : 0;
  for (const r of [.06, .3]) for (const t of [-.4, -.2, 0, .2, .4]) if (cache(S, [P.p[0] - D[0] * r + L[0] * t, P.p[1] + (pente ? Math.max(0, pente * r) + .02 : 0) + .002, P.p[2] - D[2] * r + L[2] * t], VUES[v])) return false;
  return true;
}
const cleP = (p, c) => Math.round(p[0] * 2) + ',' + Math.round(p[1] * 2) + ',' + Math.round(p[2] * 2) + c;

// Liens physiques d'une configuration (indépendants de la vue)
export function liensPhysiques(N, e) {
  const m = new Map(), L = N.noeuds.map(() => []);
  for (const q of N.noeuds) for (const co of portsDe(q)) { const P = port(N, e, q.i, co); m.set(cleP(P.p, P.c), [q.i, co]) }
  for (const q of N.noeuds) for (const co of portsDe(q)) { const P = port(N, e, q.i, co), r = m.get(cleP(P.p, OPP[P.c])); if (r && r[0] !== q.i) L[q.i].push({ a: r[0], co, co2: r[1], k: 0 }) }
  return L;
}
// Décalage k tel que B = A + k·d, sinon null
export function decalage(A, B, d) { const j = 1, k = (B[j] - A[j]) / d[j]; if (Math.abs(k - Math.round(k)) > 1e-6) return null; for (let i = 0; i < 3; i++) if (Math.abs(B[i] - A[i] - k * d[i]) > 1e-6) return null; return Math.round(k) }
// Liens d'illusion pour une vue. Rend aussi les refus, avec leur raison, pour l'affichage et les contrôles.
export function liensIllusion(N, e, v, S = solides(N, e)) {
  const L = [], refus = [], P = N.seuils.map(s => port(N, e, s.i, s.co));
  for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) {
    if (P[a].c !== OPP[P[b].c]) continue; const k = decalage(P[a].p, P[b].p, VUES[v]); if (!k) continue;
    if (bordVisible(N, e, S, N.seuils[a].i, N.seuils[a].co, v) && bordVisible(N, e, S, N.seuils[b].i, N.seuils[b].co, v)) L.push({ a, b, k }); else refus.push({ a, b, k });
  }
  return { L, refus };
}
// Graphe complet pour un état : physique + perspective
export function graphe(N, e, memo) {
  const kg = N.ids.map(i => e.g[i]).join(''), kk = kg + '/' + e.v; if (memo && memo.has(kk)) return memo.get(kk);
  let ph = memo && memo.get('p' + kg), so = memo && memo.get('s' + kg); if (!ph) { ph = liensPhysiques(N, e); so = solides(N, e); if (memo) { memo.set('p' + kg, ph); memo.set('s' + kg, so) } }
  const G = ph.map(l => l.slice()); const { L } = liensIllusion(N, e, e.v, so);
  for (const { a, b, k } of L) { const A = N.seuils[a], B = N.seuils[b]; if (A.i === B.i || G[A.i].some(q => q.a === B.i)) continue; G[A.i].push({ a: B.i, co: A.co, co2: B.co, k, s: [a, b] }); G[B.i].push({ a: A.i, co: B.co, co2: A.co, k: -k, s: [a, b] }) }
  if (memo) memo.set(kk, G); return G;
}
// Plus court chemin. On ne traverse une plaque que si c'est la destination ou s'il n'y a pas d'autre route.
export function chemin(N, e, but, memo) {
  const G = graphe(N, e, memo), n = N.noeuds.length, D = Array(n).fill(1e9), de = Array(n).fill(null), fait = Array(n).fill(false); D[e.n] = 0;
  for (;;) { let u = -1; for (let i = 0; i < n; i++) if (!fait[i] && D[i] < 1e9 && (u < 0 || D[i] < D[u])) u = i; if (u < 0 || u === but) break; fait[u] = true;
    for (const l of G[u]) { const c = D[u] + 1 + (l.k ? .2 : 0) + (N.plaques[l.a] && l.a !== but ? 1000 : 0); if (c < D[l.a]) { D[l.a] = c; de[l.a] = [u, l] } } }
  if (D[but] >= 1e9) return null; const r = []; for (let i = but; i !== e.n; i = de[i][0]) r.unshift({ de: de[i][0], ...de[i][1] }); return r;
}
// Arriver sur un nœud : une plaque règle son groupe
export function arrive(N, e, i) { e = { ...e, n: i, g: { ...e.g } }; const p = N.plaques[i]; if (p) e.g[p[0]] = p[1]; return e }
// Coups permis sur un mécanisme
export function coups(N, id) { const g = N.groupes[id]; return g.libre ? [...Array(g.n).keys()] : [] }
export const regler = (e, id, s) => ({ ...e, g: { ...e.g, [id]: s } });
export const tourner = (e, v) => ({ ...e, v: (v % 8 + 8) % 8 });
export const gagne = (N, e) => e.n === N.sortie;
