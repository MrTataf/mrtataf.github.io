// Synergies nommées. `faut` : chaque ligne est un choix (une seule suffit), toutes les lignes sont nécessaires. `id:2` = niveau 2 au moins.
// Les autres synergies n'ont pas de nom : elles naissent des réactions entre améliorations.
const a = (am, k) => { const [i, n] = k.split(':'); return (am[i] || 0) >= +(n || 1) };
export const complete = (s, am, rel = []) => s.faut.every(L => L.some(k => k[0] === '@' ? rel.includes(k.slice(1)) : a(am, k)));
export const SYN = [
  { id: 'orage', faut: [['dedouble', 'couvee', 'mitose', 'averse', 'echo'], ['arc', 'filtendu'], ['chaine', 'conduc']], st: s => { s.sauts += 1; s.arcD += .5 }, on: { reseau(M, n, x, y) { M.revele('orage', x, y) } } },
  { id: 'apocalypse', faut: [['poudriere'], ['fragment'], ['souffle', 'meche', 'etincelle']], st: s => { s.boomBoom = 1.3 }, on: { boom(M, n, x, y, R, prof) { if (prof >= 3 && prof < 90) M.revele('apocalypse', x, y) } } },
  { id: 'accretion', faut: [['trounoir'], ['satellite'], ['aimant', 'empreinte', 'fronde']], st: s => { s.trouNova = 5; s.sat += 2 }, on: { boom(M, n, x, y, R, prof) { if (R > 1.9 && prof === 2 && M.c.trou >= 14) M.revele('accretion', x, y) } } },
  { id: 'avalanche', faut: [['dedouble:2', 'averse', 'mitose', 'couvee:2'], ['tremplin', 'heritage']], st: s => { s.trampTous = 1; s.tramp += 1; s.billesMax += 80 }, on: { pas(M) { if (M.tick % 24 === 0 && M.B.length >= 20) M.revele('avalanche', M.B[0].x, M.B[0].y) } } },
  { id: 'titan', faut: [['plomb:2', '@couronne'], ['elan', 'gomme:2'], ['plomb']], st: s => { s.acier *= 2; s.taille *= 1.15 }, on: { impact(M, n, b, e) { if (e.hpm > 2 && e.hp <= 0) M.revele('titan', e.x, e.y) } } },
  { id: 'fantome', faut: [['faille', '@quantique'], ['foret', 'comete'], ['arc', 'accu', 'chaine']], on: { faille(M, n, b) { M.revele('fantome', b.x, b.y); const v = []; for (let k = 0; k < 5; k++) { const e = M.proche(b.x, b.y + 2, 6, v); if (!e) break; v.push(e.i); M.arc(b.x, b.y, e, M.st.sauts, 2) } } } },
  { id: 'supernova', faut: [['comete'], ['poudriere', 'meche', 'etincelle', 'souffle:2']], st: s => { s.cometeBoom = 1 } },
  { id: 'dynamo', faut: [['accu'], ['gomme', 'poles']], st: s => { s.murCharge = 1 } }
];
