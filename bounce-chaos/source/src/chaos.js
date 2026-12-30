// CHAOS ENGINE : la jauge et ses cinq paliers. Toutes les règles tiennent ici.
export const SEUILS = [15, 35, 58, 80, 100];            // jauge à atteindre pour chaque palier (0 à 100)
export const GAINS = { impact: .5, detruit: 1.6, boom: 1.2, arc: .35, capte: 3 };
export const MULT = [1, 1.5, 2, 3, 4, 6];                // points multipliés selon le palier
export const DUREE = 1200;                               // Chaos absolu : 5 secondes
export const RESTE = .7;                                 // part de la jauge gardée d'un tir à l'autre
// palier 3 : les compteurs des améliorations avancent une fois et demie plus vite
// palier 4 : tous les dégâts sont augmentés de 1
// palier 5 : chaque famille possédée déclenche son effet, deux fois par seconde
export const palierDe = j => { let p = 0; while (p < 5 && j >= SEUILS[p]) p++; return p };
export function gagner(M, k) {
  if (M.absolu || M.fini) return; M.jauge = Math.min(100, M.jauge + GAINS[k] * M.st.chaos); const p = palierDe(M.jauge);
  if (p > M.palier) { M.palier = p; M.emet('palier', { p }); if (p === 5) { M.absolu = Math.round(DUREE * M.st.absolu); M.nAbs++; M.emet('absolu', {}); M.appel('absolu') } }
}
// Une impulsion toutes les 120 images de calcul pendant le Chaos absolu
export function absolu(M) {
  M.absolu--; M.jauge = 100 * M.absolu / (DUREE * M.st.absolu); if (M.absolu <= 0) { M.absolu = 0; M.jauge = 0; M.palier = 0; M.emet('calme', {}); return }
  if (M.absolu % 120 !== 60) return; const F = M.familles, k = Math.floor(M.absolu / 120), v = M.ciblesVives();
  if (F.multi || !Object.keys(F).length) M.pluie(F.multi ? 3 + F.multi : 2);
  if (F.feu && v.length) { const e = v[M.al.e(v.length)]; M.exploser(e.x, e.y, 1.1, 1 + F.feu, 1) }
  if (F.volt && v.length) for (let i = 0; i < Math.min(3, F.volt); i++) { const e = v[M.al.e(v.length)]; M.arc(e.x, 0, e, 2 + M.st.sauts, 1, 1) }
  if (F.aimant) M.champ(1.5 + M.al.n() * 7, 4 + M.al.n() * 8);
  if (F.cosmos && k % 4 === 2 && !M.trous.length) M.trouNoir(2.5 + M.al.n() * 5, 5 + M.al.n() * 6, 420);
  if (F.physique) for (const b of M.B) { b.furie = 130 }
}
