// ÉCHO — moteur temporel. Aucune dépendance, aucun hasard, aucun lien avec l'affichage.
// Le temps avance par pas fixes ; à chaque pas chaque acteur joue une action : 0 haut, 1 droite, 2 bas, 3 gauche, 4 attendre.
export const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], ATTENDRE = 4, PAS = 0.22; // PAS : durée réelle d'un pas, en secondes
export const K = { vide: 0, mur: 1, sol: 2, sortie: 3, porte: 4, pont: 5, asc: 6, fleche: 7, tele: 8, laser: 9, recep: 10, miroir: 11, present: 12, passe: 13, silence: 14, fragile: 15, fosse: 16, plaque: 17, levier: 18, ordre: 19, duo: 20 };
const SIMPLE = { ' ': { k: 'vide' }, '#': { k: 'mur' }, '.': { k: 'sol' }, S: { k: 'sol', dep: 1 }, E: { k: 'sortie' }, o: { k: 'sol', caisse: 1 }, '*': { k: 'sol', cristal: 1 }, '~': { k: 'silence' }, ',': { k: 'fragile' }, _: { k: 'fosse' }, '^': { k: 'fleche', d: 0 }, '>': { k: 'fleche', d: 1 }, v: { k: 'fleche', d: 2 }, '<': { k: 'fleche', d: 3 }, '/': { k: 'miroir', m: 0 }, '\\': { k: 'miroir', m: 1 }, '1': { k: 'sol', h: 1 }, '=': { k: 'sol', h: .5 }, N: { k: 'present' }, P: { k: 'passe' } };
const CAN = 'abcdfgh';
export const canal = c => { let m = 0; for (const x of c || '') m |= 1 << CAN.indexOf(x); return m };

export function compiler(L) {
  const H = L.map.length, W = Math.max(...L.map.map(r => r.length)), n = W * H;
  const C = { L, W, H, n, T: L.t, k: new Uint8Array(n), d: new Uint8Array(n), h: new Float32Array(n), def: Array(n), bit: new Int8Array(n).fill(-1), dep: -1, caisses: [], cristaux: [], ouvrants: [], fragiles: [], fosses: [], miroirs: [], lasers: [], recep: [], plaques: [], minut: [], ordres: {}, duos: {}, tele: {}, plats: [], gardes: [], per: 1 };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = L.map[y][x] || ' ', i = y * W + x, u = CAN.indexOf(ch.toLowerCase());
    const o = L.d?.[ch] || SIMPLE[ch] || (u >= 0 ? (ch === CAN[u] ? { k: 'plaque', c: ch } : { k: 'porte', c: CAN[u] }) : null);
    if (!o) throw Error('case inconnue « ' + ch + ' » dans ' + L.id);
    C.k[i] = K[o.k]; C.def[i] = o; C.d[i] = o.d || 0; C.h[i] = o.h || 0;
    const met = l => { C.bit[i] = l.length; l.push(i) };
    if (o.dep) C.dep = i;
    if (o.caisse) C.caisses.push(i);
    if (o.cristal) C.cristaux.push(i);
    if (o.k === 'porte' || o.k === 'pont' || o.k === 'asc') { met(C.ouvrants); if (o.ry) C.per = ppcm(C.per, o.ry[0]) }
    if (o.k === 'fleche' && o.c) met(C.ouvrants);
    if (o.k === 'fragile') met(C.fragiles);
    if (o.k === 'fosse') met(C.fosses);
    if (o.k === 'miroir') met(C.miroirs);
    if (o.k === 'laser') C.lasers.push(i);
    if (o.k === 'recep') C.recep.push(i);
    if (o.k === 'plaque') { C.plaques.push(i); if (o.tps) met(C.minut) }
    if (o.k === 'ordre') (C.ordres[o.c] ||= [])[o.i - 1] = i;
    if (o.k === 'duo') (C.duos[o.c] ||= []).push(i);
    if (o.k === 'tele') (C.tele[o.p || 'x'] ||= []).push(i);
  }
  C.duoL = Object.values(C.duos).flat(); C.ordL = Object.keys(C.ordres);
  C.jumeau = {}; for (const p of Object.values(C.tele)) if (p.length === 2) { C.jumeau[p[0]] = p[1]; C.jumeau[p[1]] = p[0] }
  for (const p of L.mv || []) { const ch = p.p.map(([x, y]) => y * W + x), k = p.k || 2, b = p.b ?? 2; C.plats.push({ ch, k, b, c: canal(p.c), cyc: 2 * ((ch.length - 1) * k + b) }); if (!p.c) C.per = ppcm(C.per, C.plats.at(-1).cyc) }
  for (const g of L.gd || []) { C.gardes.push({ i: g.y * W + g.x, d: g.d, k: g.k || 1 }); C.per = ppcm(C.per, g.k || 1) }
  if (C.dep < 0) { if (!L.libre) throw Error('pas de départ : ' + L.id); C.dep = 0; C.sansDep = 1 }
  return C;
}
const pgcd = (a, b) => b ? pgcd(b, a % b) : a, ppcm = (a, b) => a * b / pgcd(a, b);
// Position d'une plateforme libre : simple fonction du temps (pause b aux deux bouts, une case tous les k pas).
function posPlat(p, t) { const n = p.ch.length - 1; let u = t % p.cyc; const demi = p.cyc / 2; const r = u >= demi; if (r) u -= demi; const a = Math.max(0, Math.min(n, Math.floor((u - p.b) / p.k) + 1)); const v = u < p.b ? 0 : a; return r ? n - v : v }

export function debut(C, n, joueur = true) {
  const s = { t: 0, n, j: joueur ? n - 1 : -1, a: new Int16Array(n).fill(C.dep), viv: (1 << n) - 1, cs: C.caisses.slice(), cri: (1 << C.cristaux.length) - 1, lev: 0, tim: C.minut.map(() => 0), ord: C.ordL.map(() => 0), duo: C.duoL.map(() => 9), ver: 0, cas: 0, comb: 0, mir: 0, ouv: 0, pl: C.plats.map(p => p.c ? 0 : posPlat(p, 0)), gp: C.gardes.map(g => g.i), gd: C.gardes.map(g => g.d), can: 0, fin: 0 };
  C.miroirs.forEach((i, b) => { if (C.def[i].m) s.mir |= 1 << b });
  signaux(C, s, null);
  return s;
}
export function copie(s) { return { t: s.t, n: s.n, j: s.j, a: s.a.slice(), viv: s.viv, cs: s.cs.slice(), cri: s.cri, lev: s.lev, tim: s.tim.slice(), ord: s.ord.slice(), duo: s.duo.slice(), ver: s.ver, cas: s.cas, comb: s.comb, mir: s.mir, ouv: s.ouv, pl: s.pl.slice(), gp: s.gp.slice(), gd: s.gd.slice(), can: s.can, fin: s.fin } }
export function cle(C, s) { const e = []; for (let i = 0; i < s.n; i++) if (i !== s.j) e.push(s.viv >> i & 1 ? s.a[i] : -1); e.sort((x, y) => x - y); return (s.t % C.per) + ':' + e + ':' + (s.j < 0 ? '' : s.a[s.j]) + ':' + s.cs.slice().sort((x, y) => x - y) + ':' + s.cri + ',' + s.lev + ',' + s.ver + ',' + s.cas + ',' + s.comb + ',' + s.mir + ',' + s.ouv + ':' + s.tim + ':' + s.ord + ':' + s.duo + ':' + s.pl + ':' + s.gp + ':' + s.gd }

export const hauteur = (C, s, i) => C.k[i] === K.asc ? (s.ouv >> C.bit[i] & 1) : C.h[i];
const surPlat = (C, s, i) => { for (let p = 0; p < C.plats.length; p++) if (C.plats[p].ch[s.pl[p]] === i) return true; return false };
const sensFleche = (C, s, i) => (C.d[i] + (C.bit[i] >= 0 && s.ouv >> C.bit[i] & 1 ? 2 : 0)) % 4;
// La case est-elle un sol praticable (hors caisses) ? q : 0 écho, 1 joueur, 2 caisse
function praticable(C, s, i, d, q) {
  switch (C.k[i]) {
    case K.mur: case K.laser: case K.recep: case K.miroir: return false;
    case K.vide: return surPlat(C, s, i);
    case K.porte: case K.pont: return !!(s.ouv >> C.bit[i] & 1);
    case K.fosse: return !!(s.comb >> C.bit[i] & 1) || q === 2;
    case K.fragile: return !(s.cas >> C.bit[i] & 1);
    case K.present: return q === 1;
    case K.passe: return q === 0;
    case K.fleche: return sensFleche(C, s, i) !== (d + 2) % 4;
    case K.tele: case K.sortie: return q !== 2;
  }
  return true;
}
const voisin = (C, i, d) => { const x = i % C.W + DX[d], y = (i / C.W | 0) + DY[d]; return x < 0 || y < 0 || x >= C.W || y >= C.H ? -1 : y * C.W + x };
// Résultat d'un pas dans la direction d : 0 bloqué, 1 marche, 2 pousse une caisse, 3 tourne un miroir
export function essai(C, s, q, d) {
  const de = s.a[q], v = voisin(C, de, d), moi = q === s.j ? 1 : 0;
  if (v < 0 || C.k[de] === K.fleche && sensFleche(C, s, de) === (d + 2) % 4) return 0; // sens unique : on n'y revient pas en arrière
  if (C.k[v] === K.miroir) return Math.abs(hauteur(C, s, de) - C.h[v]) <= .5 ? 3 : 0;
  if (!praticable(C, s, v, d, moi) || Math.abs(hauteur(C, s, de) - hauteur(C, s, v)) > .5) return 0;
  if (s.cs.includes(v)) {
    const w = voisin(C, v, d);
    if (w < 0 || s.cs.includes(w) || !praticable(C, s, w, d, 2) || hauteur(C, s, v) !== hauteur(C, s, w)) return 0;
    for (let o = 0; o < s.n; o++) if (s.viv >> o & 1 && s.a[o] === w) return 0;
    return 2;
  }
  return 1;
}
const occupe = (C, s, i) => { for (let o = 0; o < s.n; o++) if (s.viv >> o & 1 && s.a[o] === i) return true; return s.cs.includes(i) };
const poids = (s, i) => { let n = 0; for (let o = 0; o < s.n; o++) if (s.viv >> o & 1 && s.a[o] === i) n++; return n + (s.cs.includes(i) ? 1 : 0) };

function quitte(C, s, i, ev) { if (C.k[i] === K.fragile && !(s.cas >> C.bit[i] & 1) && !occupe(C, s, i)) { s.cas |= 1 << C.bit[i]; ev?.push({ e: 'casse', i }) } }
function arrive(C, s, i, q, ev) { // effets d'entrée sur une case (acteur ou caisse)
  const o = C.def[i];
  if (C.k[i] === K.levier) { s.lev ^= canal(o.c); ev?.push({ e: 'levier', i, q }) }
  if (C.k[i] === K.ordre) { const c = C.ordL.indexOf(o.c), n = C.ordres[o.c].length; if (s.ord[c] < n) { if (o.i === s.ord[c] + 1) { s.ord[c]++; ev?.push({ e: 'ordre', i, q, n: o.i }) } else if (o.i > s.ord[c] + 1 || s.ord[c] > 0 && o.i !== s.ord[c]) { s.ord[c] = o.i === 1 ? 1 : 0; ev?.push({ e: 'faux', i, q }) } } }
  if (C.k[i] === K.duo) { s.duo[C.duoL.indexOf(i)] = 0; ev?.push({ e: 'duo', i, q }) }
  if (q >= 0) { const c = C.cristaux.indexOf(i); if (c >= 0 && s.cri >> c & 1) { s.cri ^= 1 << c; ev?.push({ e: 'cristal', i, q }) } }
}
export function rayons(C, s) { // trajets des faisceaux : [{ de, pts:[index], fin }]
  return C.lasers.map(i0 => {
    const o = C.def[i0], pts = [i0]; let i = i0, d = o.d || 0, touche = -1;
    if (o.c && !((s.can & canal(o.c)) === canal(o.c)) !== !!o.inv) return { pts: [i0], fin: -1, coupe: 1 };
    for (let g = 0; g < 200; g++) {
      const v = voisin(C, i, d); if (v < 0) break; i = v; pts.push(i);
      const k = C.k[i];
      if (k === K.recep) { touche = i; break }
      if (k === K.miroir) { const m = s.mir >> C.bit[i] & 1; d = m ? [3, 2, 1, 0][d] : [1, 0, 3, 2][d]; continue }
      if (k === K.mur || k === K.laser || C.h[i] >= 1 || (k === K.porte && !(s.ouv >> C.bit[i] & 1)) || (k === K.asc && s.ouv >> C.bit[i] & 1)) break;
      if (occupe(C, s, i)) break;
    }
    return { pts, fin: touche };
  });
}
function signaux(C, s, ev) {
  let c = s.lev;
  for (const i of C.plaques) { const o = C.def[i]; let on = poids(s, i) >= (o.n || 1); if (o.tps) { const b = C.bit[i]; if (on) s.tim[b] = o.tps; else if (s.tim[b] > 0) { if (s.t > 0) s.tim[b]-- } on = s.tim[b] > 0 } if (on) c |= canal(o.c) }
  C.ordL.forEach((x, i) => { if (s.ord[i] === C.ordres[x].length) c |= canal(x) });
  if (C.duoL.length) { for (const x in C.duos) { const l = C.duos[x], w = C.def[l[0]].w || 0, m = canal(x); if (!(s.ver & m) && l.every(i => s.duo[C.duoL.indexOf(i)] <= w)) { s.ver |= m; ev?.push({ e: 'accord', i: l[0], l }) } } for (let i = 0; i < s.duo.length; i++) s.duo[i] = Math.min(9, s.duo[i] + 1) }
  c |= s.ver;
  if (C.lasers.length) { s.can = c | (s.can & canalRecep(C)); for (const r of rayons(C, s)) if (r.fin >= 0) c |= canal(C.def[r.fin].c) }
  const avant = s.can; s.can = c;
  if (ev && c !== avant) ev.push({ e: 'canal', on: c & ~avant, off: avant & ~c });
  for (let b = 0; b < C.ouvrants.length; b++) {
    const i = C.ouvrants[b], o = C.def[i]; let on = true;
    if (o.ry) on = (s.t + (o.ry[2] || 0)) % o.ry[0] < o.ry[1];
    if (o.c) { const m = canal(o.c); on = on && (o.ou ? !!(c & m) : (c & m) === m) }
    if (o.inv) on = !on;
    const est = !!(s.ouv >> b & 1);
    if (on === est) continue;
    if (!on && (C.k[i] === K.porte || C.k[i] === K.pont) && occupe(C, s, i)) continue; // une porte ne se referme jamais sur quelqu'un
    s.ouv ^= 1 << b; ev?.push({ e: on ? 'ouvre' : 'ferme', i });
  }
}
const canalRecep = C => C.cr ??= C.recep.reduce((m, i) => m | canal(C.def[i].c), 0);
function efface(C, s, q, ev, pq) { if (!(s.viv >> q & 1)) return; s.viv &= ~(1 << q); ev?.push({ e: 'efface', q, i: s.a[q], pq }); quitte(C, s, s.a[q], ev); if (q === s.j) s.fin = -1 }

/** Avance d'un pas. actes[q] : action de l'acteur q. ev : tableau où noter les événements (facultatif). s.fin : 1 gagné, -1 joueur effacé. */
export function avance(C, s, actes, ev) {
  const av = C.gardes.length ? s.a.slice() : null;
  for (let q = 0; q < s.n; q++) {
    const d = actes[q]; if (!(s.viv >> q & 1) || d === undefined || d > 3) continue;
    const r = essai(C, s, q, d), de = s.a[q];
    if (!r) { ev?.push({ e: 'bute', q, d, i: de }); continue }
    let v = voisin(C, de, d);
    if (r === 3) { s.mir ^= 1 << C.bit[v]; ev?.push({ e: 'miroir', i: v, q, d }); continue }
    if (r === 2) { const w = voisin(C, v, d), n = s.cs.indexOf(v); if (C.k[w] === K.fosse && !(s.comb >> C.bit[w] & 1)) { s.comb |= 1 << C.bit[w]; s.cs.splice(n, 1); ev?.push({ e: 'comble', i: w, de: v, q }) } else { s.cs[n] = w; arrive(C, s, w, -1, ev); ev?.push({ e: 'pousse', i: w, de: v, q }) } }
    s.a[q] = v; quitte(C, s, de, ev);
    if (C.k[v] === K.tele && C.jumeau[v] !== undefined) { const w = C.jumeau[v]; s.a[q] = w; ev?.push({ e: 'tele', q, de: v, i: w }); v = w }
    arrive(C, s, v, q, ev);
  }
  s.t++;
  C.plats.forEach((p, b) => {
    const a = s.pl[b]; let z = a;
    if (!p.c) z = posPlat(p, s.t); else if (s.t % p.k === 0) z = Math.max(0, Math.min(p.ch.length - 1, a + ((s.can & p.c) === p.c ? 1 : -1)));
    if (z === a) return; const de = p.ch[a], i = p.ch[z];
    for (let q = 0; q < s.n; q++) if (s.a[q] === de && s.viv >> q & 1) s.a[q] = i;
    const n = s.cs.indexOf(de); if (n >= 0) s.cs[n] = i;
    s.pl[b] = z; ev?.push({ e: 'plat', b, i, de });
  });
  C.gardes.forEach((g, b) => {
    if (s.t % g.k === 0) {
      const v = voisin(C, s.gp[b], s.gd[b]);
      if (v < 0 || s.cs.includes(v) || !praticable(C, s, v, s.gd[b], 2) || C.k[v] === K.fosse || C.h[v] !== C.h[s.gp[b]]) { s.gd[b] = (s.gd[b] + 2) % 4; ev?.push({ e: 'demitour', b }) }
      else { const de = s.gp[b]; for (let q = 0; q < s.n; q++) if (s.a[q] === de && av[q] === v) efface(C, s, q, ev, 'garde'); s.gp[b] = v }
    }
    for (let q = 0; q < s.n; q++) if (s.a[q] === s.gp[b]) efface(C, s, q, ev, 'garde');
  });
  for (let q = 0; q < s.n; q++) if (q !== s.j && C.k[s.a[q]] === K.silence) efface(C, s, q, ev, 'silence');
  signaux(C, s, ev);
  if (!s.fin && s.j >= 0 && C.L.fin === 'echo') { for (let q = 0; q < s.j; q++) if (s.viv >> q & 1 && C.k[s.a[q]] === K.sortie && !s.cri) { s.fin = 1; ev?.push({ e: 'gagne', i: s.a[q], q }) } }
  else if (!s.fin && s.j >= 0 && C.k[s.a[s.j]] === K.sortie && !s.cri) { s.fin = 1; ev?.push({ e: 'gagne', i: s.a[s.j] }) }
  return s;
}

/** Une partie : enregistre les boucles, crée les ÉCHOS, applique les règles de fin de boucle. */
export class Partie {
  constructor(L) { this.L = L; this.C = compiler(L); this.max = L.e; this.echos = []; this.relance() }
  relance() { this.s = debut(this.C, this.echos.length + 1); this.rec = []; this.etat = 'pret' }
  pas(acte, ev) { // renvoie 'joue' | 'gagne' | 'efface' | 'temps'
    if (this.etat === 'gagne') return 'gagne';
    this.etat = 'joue'; const t = this.s.t; this.rec.push(acte);
    avance(this.C, this.s, [...this.echos.map(e => e[t] ?? ATTENDRE), acte], ev);
    if (this.s.fin === 1) return this.etat = 'gagne';
    if (this.s.fin === -1) return this.etat = 'efface';
    if (this.s.t >= this.C.T) return this.etat = 'temps';
    return 'joue';
  }
  /** Fin de boucle, volontaire ou au chronomètre. Vrai si un nouvel ÉCHO est né. */
  boucle() { const naît = this.etat !== 'efface' && this.echos.length < this.max && this.rec.length > 0; if (naît) this.echos.push(this.rec.slice()); this.relance(); return naît }
  retire() { this.echos.pop(); this.relance() }
  zero() { this.echos = []; this.relance() }
  get actions() { return [...this.echos, this.rec].reduce((n, r) => n + r.filter(a => a < 4).length, 0) }
}
/** Rejoue une suite de boucles depuis zéro avec les vraies règles. Sert aux tests, aux démonstrations et au contrôle du serveur. */
export function verifie(L, boucles) {
  if (!Array.isArray(boucles) || !boucles.length || boucles.length > L.e + 1) return { ok: false };
  const p = new Partie(L); const traj = [];
  for (let b = 0; b < boucles.length; b++) {
    const r = boucles[b], tr = [p.s.a[p.s.j]]; if (!r.length || r.length > L.t) return { ok: false };
    let f = 'joue'; for (const a of r) { if (!(a >= 0 && a <= 4) || f !== 'joue') return { ok: false }; f = p.pas(a); tr.push(p.s.a[p.s.j]) }
    traj.push(tr);
    if (f === 'gagne') return { ok: b === boucles.length - 1, echos: p.echos.length, actions: p.actions, pas: boucles.reduce((n, x) => n + x.length, 0), traj };
    if (f === 'efface') return { ok: false };
    if (!p.boucle()) return { ok: false };
  }
  return { ok: false };
}
export const code = b => b.map(r => r.join('').replace(/(\d)\1{2,}/g, (m, c) => c + 'x' + m.length + '.')).join('|');
export const decode = t => t.split('|').map(r => [...r.replace(/(\d)x(\d+)\./g, (m, c, n) => c.repeat(Math.min(400, +n)))].map(Number));
