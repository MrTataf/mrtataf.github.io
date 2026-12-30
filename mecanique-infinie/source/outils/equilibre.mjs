// Joue l'atelier comme un joueur pressé : achète dès que possible, sans réfléchir. Sert à régler les prix. node outils/equilibre.mjs
import { depart } from '../src/monde.js'; import { PIECES, prixPiece, prixNiveau } from '../src/pieces.js'; import { TECHS, possible, hautMax, taille, prixBille, commande, suivre, constater } from '../src/progres.js';
const A = { cr: 20, techs: [], nc: 0 }, m = depart(); A.cmd = commande(A, m); const J = []; let t = 0, tour = 0; const dit = x => J.push((t / 60).toFixed(1).padStart(6) + ' min  ' + x + '   ' + Math.round(m.mesure(60).gain) + '/min');
while (t < 60 * 240 && A.techs.length < TECHS.length) {
  m.avancer(240 * 5); t += 5; for (const e of m.ev) if (e.t === 'cycle') { A.cr += e.v; suivre(A.cmd, e, m) } m.ev = []; if (constater(A.cmd, m)) { A.cr += A.cmd.g; A.nc++; A.dk = A.cmd.k; A.cmd = commande(A, m) }
  const lifts = m.pieces.filter(p => PIECES[p.t].cat === 'lift'), sat = [...m.lifts.values()].some(q => m.etat(q) === 2), T = TECHS.filter(q => !A.techs.includes(q.id) && (!q.r || A.techs.includes(q.r))).sort((a, b) => a.prix - b.prix)[0];
  if (T && A.cr >= T.prix) { A.cr -= T.prix; A.techs.push(T.id); m.taille = taille(A); dit('invention ' + T.id) }
  const pb = prixBille(A, m); if (!sat && A.cr >= pb && (pb < (T?.prix || 1e9) * .25)) { A.cr -= pb; m.ajouter('verre', ['rouge', 'bleu', 'vert', 'ambre'][m.toutes().length % 4]) }
  if (sat) { const p = lifts.find(p => (p.n || 1) < 3 && A.cr >= prixNiveau(p)); if (p) { A.cr -= prixNiveau(p); p.n = (p.n || 1) + 1; m.energie(); dit('niveau ' + p.n) } }
  if (m.ratio < 1) { const k = ['vapeur', 'eau', 'ressort'].find(k => possible(A, k) && A.cr >= PIECES[k].prix); if (k) { for (let x = -m.taille; x < m.taille; x++) { const q = m.poser(k, x, m.taille - 1, 0); if (q.piece) { A.cr -= PIECES[k].prix; dit(k); break } } } }
  if (++tour % 6 === 0) { const l = lifts[0], h = l.h; if (h < hautMax(A) && A.cr > 40) { if (m.bouger(l, { h: h + 1 }).ok) { A.cr -= 18; dit('hauteur ' + (h + 1)) } } const N = Object.keys(PIECES).filter(k => PIECES[k].chute != null && !['aiguille', 'trieur', 'jonction', 'sas', 'tour', 'boucle'].includes(k) && possible(A, k) && m.pieces.filter(p => p.t === k).length < 2 && A.cr >= prixPiece({ t: k })); if (N.length) { const k = N[tour % N.length], r = m.rails[tour % m.rails.length], q = m.inserer(k, r, m.voies.get('r' + r.id).len * .5); if (q.piece) { A.cr -= prixPiece({ t: k }); dit('pose ' + k) } } }
}
console.log(J.join('\n')); console.log('commandes', A.nc, 'billes', m.toutes().length, 'repêchées', m.perdues, 'cycles', m.cycles);
