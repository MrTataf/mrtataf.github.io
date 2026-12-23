'use strict';
/* Famille d'exemple : tout se passe sur le téléphone, rien n'est envoyé */
const Exemple = (() => {
  const j = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const h = n => new Date(Date.now() - n * 36e5).toISOString();
  let k = 100; const id = () => 'ex' + ++k;
  const M = [['ju', 'Julie', 0, 0], ['ma', 'Marc', 1, 1], ['so', 'Sophie', 4, 4], ['ka', 'Karim', 3, 3], ['ro', 'Rose', 5, 5]];
  const p = (m, jour, mo, q, n = null, hh = null, hb = false) => ({ id: id(), m, j: j(jour), mo, h: hh, q, n, hb, fin: null, sauf: [] });
  const soir = new Date().getHours() >= 17;
  const S = {
    v: 1, moi: 'ju', nom: 'Mamie Jeanne', code: 'exemple', ecran: 'exemple', pv: 1, notif_tout: true, vapid: null,
    membres: M.map(([i, nom, coul]) => ({ id: i, nom, coul, tel: i === 'so' ? null : '01 99 00 00 0' + coul, orga: i === 'ju', pv: 1 })),
    passages: [p('ju', 0, soir ? 3 : 2, 'Courses', 'penser au café', soir ? '20:30' : '17:30'), p('ka', 0, 3, 'Coup de fil', null, soir ? '21:30' : null), p('ma', 1, 1, 'Repas', "j'apporte une quiche"), p(null, 2, 2, 'Rendez-vous', "l'accompagner chez le coiffeur", '14:30'), p('so', 3, 0, 'Visite'), p('ro', 4, 2, 'Visite', 'partie de belote'), p('ma', -6, 0, 'Courses', null, null, true), p('ka', -9, 3, 'Coup de fil', null, null, true), p('ju', -1, 2, 'Visite'), p('so', -2, 1, 'Repas')],
    nouvelles: [{ id: id(), m: null, a: 'Mamie Jeanne', p: true, t: 'bien', x: null, d: h(2) }, { id: id(), m: 'ju', a: 'Julie', p: false, t: 'bien', x: 'On a fait des crêpes. Elle a gagné aux cartes, comme toujours.', d: h(21) }, { id: id(), m: 'so', a: 'Sophie', p: false, t: 'savoir', x: "L'ampoule du couloir est grillée, attention le soir.", d: h(45) }, { id: id(), m: 'ka', a: 'Karim', p: false, t: 'bien', x: 'Une demi-heure au téléphone, elle a plein de projets pour le jardin.', d: h(70) }],
    taches: [['course', 'Café moulu'], ['course', 'Piles pour la télécommande'], ['course', 'Mots fléchés'], ['faire', "Changer l'ampoule du couloir", 'ma'], ['faire', 'Trier les photos de vacances']].map(([g, x, pris = null]) => ({ id: id(), g, x, pris, fait: null, par: null })),
    mots: [{ id: id(), m: 'ro', x: 'Mamie, je ramène le jeu de cartes !', d: h(5) }, { id: id(), m: 'ma', x: 'Bonne journée, à demain midi', d: h(8) }],
    contacts: [{ id: id(), nom: 'Mme Le Gall', tel: '01 99 00 11 22', role: 'Voisine, a un double des clés' }, { id: id(), nom: 'Plombier', tel: '01 99 00 33 44', role: null }],
  };
  const ph = { proche: visageUrl(10), membres: Object.fromEntries(M.map(([i, , , v]) => [i, visageUrl(v)])) };
  const P = i => { const x = S.passages.find(y => y.id === i); if (!x) throw Error('disparu'); return x; }, T = i => S.taches.find(y => y.id === i);
  const seul = (x, jour) => { if (!x.hb) return x; x.sauf.push(jour); const n = { ...x, id: id(), j: jour, hb: false, sauf: [] }; S.passages.push(n); return n; };
  const F = {
    etat: a => a.vu === S.v ? null : structuredClone(S), photos: () => ({ ...ph }), ecran: a => a.vu === S.v ? null : { ...structuredClone(S), pvs: 1, passages: S.passages.filter(x => x.m) }, ecran_photos: () => ({ ...ph }),
    passage_ecrire(a) { const o = { m: a.qui, mo: a.lemoment, h: a.lheure, q: a.lequoi, n: a.lanote || null }; if (a.pid) { const x = P(a.pid); Object.assign(x, o); if (!x.hb) x.j = a.lejour; } else S.passages.push({ id: id(), j: a.lejour, hb: a.toutes, fin: null, sauf: [], ...o }); },
    passage_prendre(a) { seul(P(a.pid), a.lejour).m = S.moi; }, passage_liberer(a) { seul(P(a.pid), a.lejour).m = null; },
    passage_supprimer(a) { const x = P(a.pid); if (x.hb && !a.toutes) x.sauf.push(a.lejour); else if (x.hb && a.lejour > x.j) { const d = new Date(a.lejour + 'T12:00'); d.setDate(d.getDate() - 1); x.fin = d.toISOString().slice(0, 10); } else S.passages = S.passages.filter(y => y !== x); },
    nouvelle(a) { S.nouvelles.unshift({ id: id(), m: S.moi, a: S.membres[0].nom, p: false, t: a.leton, x: a.letexte || null, d: h(0) }); }, nouvelle_oter(a) { S.nouvelles = S.nouvelles.filter(x => x.id !== a.nid); },
    tache(a) { S.taches.push({ id: id(), g: a.legenre, x: a.letexte, pris: null, fait: null, par: null }); },
    tache_etat(a) { const x = T(a.tid); if (a.action === 'oter') S.taches = S.taches.filter(y => y !== x); else Object.assign(x, { fait: { fait: h(0), par: S.moi }, refaire: { fait: null, par: null }, prendre: { pris: S.moi }, rendre: { pris: null } }[a.action]); },
    mot(a) { S.mots = S.mots.filter(x => x.m !== S.moi); if (a.letexte) S.mots.unshift({ id: id(), m: S.moi, x: a.letexte, d: h(0) }); },
    contact(a) { S.contacts.push({ id: id(), nom: a.lenom, tel: a.letel, role: a.lerole || null }); }, contact_oter(a) { S.contacts = S.contacts.filter(x => x.id !== a.cid); },
    profil(a) { Object.assign(S.membres[0], { nom: a.prenom, tel: a.letel || null, coul: a.coul }); S.notif_tout = a.toutes; }, renommer(a) { S.nom = a.proche; },
    photo(a) { if (a.du_proche) { ph.proche = a.image; S.pv++; } else { ph.membres[S.moi] = a.image; S.membres[0].pv++; } },
    ecran_bonjour() { }, ecran_la() { }, bonjour: () => ({ annonce: null, annonce_id: 0, avis: [] }),
  };
  return {
    rpc: async (f, a) => { if (!F[f]) throw Error('exemple'); const r = F[f](a); if (r === undefined) S.v++; return r ?? null; },
    animer(fait) { setTimeout(() => { S.nouvelles.unshift({ id: id(), m: 'ka', a: 'Karim', p: false, t: 'bien', x: "Je viens de l'avoir, elle est en pleine forme.", d: h(0) }); S.v++; fait('Karim vient de donner des nouvelles'); }, 14000); },
  };
})();
