'use strict';
/* Qui passe ? */
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
const API = (LOCAL ? '' : 'https://wnslwzysltikdmxxqmop.supabase.co') + '/rest/v1/rpc/';
const CLE = 'sb_publishable_b_wloQIHDCDBTA2A9OcyAQ_OUZ92kP6'; // clé publique, faite pour être visible
const BASE = location.origin + location.pathname.replace(/index\.html$/, '');
const COUL = ['#2B5FA8', '#A83E24', '#1B7354', '#7A4A9E', '#865600', '#AD2F67', '#0F6F82', '#4B5A68'];
const NOMC = ['bleu', 'brique', 'vert', 'violet', 'ocre', 'framboise', 'turquoise', 'ardoise'];
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOMENTS = ['Matin', 'Midi', 'Après-midi', 'Soir'];
const QUAND = ['le matin', 'le midi', "l'après-midi", 'le soir'];
const QUOI = ['Visite', 'Courses', 'Repas', 'Rendez-vous', 'Coup de fil'];
const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installee = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

const $ = s => document.querySelector(s), app = $('#app'), volet = $('#volet');
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const DEMO = new URLSearchParams(location.search).has('exemple'), memoire = {}; // l'exemple n'écrit rien sur le téléphone
const lire = (k, d = null) => { if (DEMO) return memoire[k] ?? d; try { return JSON.parse(localStorage.getItem('qp_' + k)) ?? d; } catch { return d; } };
const ecrire = (k, v) => { if (DEMO) { memoire[k] = v; return; } try { v === null ? localStorage.removeItem('qp_' + k) : localStorage.setItem('qp_' + k, JSON.stringify(v)); } catch { } };

/* ---- icônes ---- */
const I = (d, t = 24) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ic = {
  gauche: I('<path d="M15 5l-7 7 7 7"/>'), droite: I('<path d="M9 5l7 7-7 7"/>'), plus: I('<path d="M12 5v14M5 12h14"/>'), croix: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  reglages: I('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>'),
  accueil: I('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), agenda: I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>'),
  liste: I('<path d="M4 7l1.5 1.5L8 5.5M4 16l1.5 1.5L8 14.5M12 7h8M12 16h8"/>'), famille: I('<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.200 3.200 0 010 6.200M17.500 14.500c2.200.7 3.500 2.500 3.500 5.500"/>'),
  coche: I('<path d="M5 12.500l4.500 4.500L19 7.500"/>', 20), tel: I('<path d="M6 3h3l1.500 5-2 1.500a12 12 0 006 6l1.500-2 5 1.500v3c0 1.500-1 2-2 2C11 20 4 13 4 5c0-1 .5-2 2-2z"/>'), bas: I('<path d="M6 9l6 6 6-6"/>', 20),
  partage: I('<path d="M12 15V4M8 7.500L12 4l4 3.500M6 12v7h12v-7"/>'),
};

/* ---- dates (toujours à l'heure du téléphone) ---- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j, 12); };
const auj = () => iso(new Date());
const plus = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const ecart = (a, b) => Math.round((dt(a) - dt(b)) / 864e5);
const n1 = n => n === 1 ? '1er' : n;
const jourDit = s => { const e = ecart(s, auj()), d = dt(s); return e === 0 ? "aujourd'hui" : e === 1 ? 'demain' : e === -1 ? 'hier' : `${JOURS[d.getDay()]} ${n1(d.getDate())}${Math.abs(e) > 20 ? ' ' + MOIS[d.getMonth()] : ''}`; };
const heure = h => { const [a, b] = h.split(':'); return +a + '\u00a0h' + (b === '00' ? '' : '\u00a0' + b); };
const Maj = t => t.charAt(0).toUpperCase() + t.slice(1);
const ilya = s => { const d = new Date(s), m = (Date.now() - d) / 6e4; return m < 2 ? "à l'instant" : m < 60 ? `il y a ${Math.floor(m)} min` : `${jourDit(iso(d))} à ${heure(d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'))}`; };

/* ---- état ---- */
let comptes = lire('comptes', []), actif = Math.min(lire('actif', 0), Math.max(0, comptes.length - 1));
let E = null, P = {}, onglet = 'accueil', jourVu = auj(), sem = 0, horsLigne = false, invite = null, installer = null;
const jeton = () => comptes[actif]?.jeton, cache = () => 'etat_' + (jeton() || '').slice(0, 8);

const ERR = { vide: 'Il manque un texte.', pris: "Quelqu'un vient de le prendre.", disparu: "Ce passage n'existe plus.", plein: 'La liste est pleine.', trop: 'Trop de demandes. Réessaie plus tard.', code: "Ce lien ou ce code n'est plus valable.", droit: "Seul un organisateur peut le faire.", photo: "Cette photo n'est pas lisible.", date: 'Cette date est trop loin.', reseau: 'Pas de connexion internet.', acces: "Tu n'as plus accès à cette famille.", ferme: 'Les inscriptions sont fermées pour le moment.', exemple: "C'est un exemple : crée ta famille pour utiliser cette partie." };
async function rpc(f, a = {}) {
  if (DEMO) return Exemple.rpc(f, a);
  let r;
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 15000);
  try { r = await fetch(API + 'qp_' + f, { method: 'POST', headers: { 'content-type': 'application/json', apikey: CLE }, body: JSON.stringify(a), signal: stop.signal }); }
  catch { throw Error('reseau'); } finally { clearTimeout(t); }
  if (r.status === 204) return null;
  const j = await r.json().catch(() => null);
  if (!r.ok) throw Error(j?.message in ERR ? j.message : 'autre');
  return j;
}
const direErreur = e => toast(ERR[e.message] || "Ça n'a pas marché. Réessaie.");
let tt; function toast(m) { const t = $('#toast'); if (volet.open) volet.append(t); else document.body.append(t); t.textContent = m; t.classList.add('vu'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('vu'), 3200); }

function charger() { E = jeton() ? lire(cache()) : null; P = jeton() ? lire('ph_' + jeton().slice(0, 8), {}) : {}; }
async function sync(force) {
  const j = jeton(); if (!j) return;
  try {
    const e = await rpc('etat', { jeton: j, vu: force ? 0 : E?.v || 0 });
    if (j !== jeton()) return;
    const avant = horsLigne; horsLigne = false;
    if (e) {
      E = e; ecrire(cache(), e);
      const c = comptes[actif];
      if (c.nom !== e.nom || c.moi !== e.moi) {
        c.nom = e.nom; c.moi = e.moi;
        comptes = comptes.filter(x => x === c || x.moi !== e.moi); actif = comptes.indexOf(c); // jamais deux fois la même famille
        ecrire('comptes', comptes); ecrire('actif', actif);
      }
      const pv = e.pv + '/' + e.membres.map(m => m.id.slice(0, 4) + m.pv).join();
      if (P.pv !== pv) { const p = await rpc('photos', { jeton: j }); if (j !== jeton()) return; P = { ...p, pv }; ecrire('ph_' + j.slice(0, 8), P); }
    }
    if (e || avant) rendre();
  } catch (x) {
    if (x.message === 'acces' && j === jeton()) { ecrire(cache(), null); ecrire('ph_' + j.slice(0, 8), null); comptes.splice(actif, 1); actif = 0; ecrire('comptes', comptes); ecrire('actif', 0); charger(); fermer(); rendre(); direErreur(x); sync(true); }
    else if (!horsLigne) { horsLigne = true; rendre(); }
  }
}
let file = Promise.resolve();
const agir = (f, a, ok) => (file = file.then(() => agir1(f, a, ok))); // une action après l'autre
async function agir1(f, a, ok) {
  try { await rpc(f, { jeton: jeton(), ...a }); await sync(); if (ok) toast(ok); return true; }
  catch (e) { direErreur(e); if (['pris', 'disparu', 'acces'].includes(e.message)) sync(true); return false; }
}
function entrer(j, nom) { comptes.push({ jeton: j, nom }); actif = comptes.length - 1; ecrire('comptes', comptes); ecrire('actif', actif); E = null; P = {}; onglet = 'accueil'; infos = {}; bonjour(true); navigator.storage?.persist?.().catch(() => { }); }

/* ---- petits morceaux ---- */
const membre = id => E.membres.find(m => m.id === id);
const moi = () => membre(E.moi);
const av = (m, ph = P) => !m ? '<span class="av vide">?</span>' : ph.membres?.[m.id] ? `<img class="av" src="${esc(ph.membres[m.id])}" alt="">` : `<span class="av" style="--c:${COUL[m.coul]}" aria-hidden="true">${esc([...m.nom][0].toUpperCase())}</span>`;
const avProche = () => P.proche ? `<img class="av" src="${esc(P.proche)}" alt="">` : `<span class="av" aria-hidden="true">${esc([...E.nom][0].toUpperCase())}</span>`;
const aLieu = (p, j) => p.hb ? j >= p.j && ecart(j, p.j) % 7 === 0 && (!p.fin || j <= p.fin) && !p.sauf.includes(j) : p.j === j;
const duJour = (j, L = E.passages) => L.filter(p => aLieu(p, j)).sort((a, b) => a.mo - b.mo || (a.h || '99').localeCompare(b.h || '99'));
const verbe = p => p.q === 'Coup de fil' ? 'appelle' : 'passe';
const moment = p => p.h ? 'à ' + heure(p.h) : QUAND[p.mo];
const detail = p => [['Visite', 'Coup de fil'].includes(p.q) ? '' : p.q, p.n].filter(Boolean).join(' : ');
function lignePassage(p, j) {
  const m = p.m && membre(p.m), t = m ? `${esc(m.id === E.moi ? 'Tu' : m.nom)} ${m.id === E.moi ? (verbe(p) === 'passe' ? 'passes' : 'appelles') : verbe(p)} ${moment(p)}` : `On cherche quelqu'un ${moment(p)}`;
  const d = m ? detail(p) : [p.q, p.n].filter(Boolean).join(' : ');
  return `<button class="ligne" data-a="passage" data-id="${p.id}" data-j="${j}">${av(m)}<span><b>${t}</b>${d ? `<small>${esc(d)}</small>` : ''}</span></button>`;
}
const dateHtml = j => { const d = dt(j); return `<div class="date ${d.getDay() ? '' : 'dim'}"><div class="n">${d.getDate()}</div><div class="j">${Maj(JOURS[d.getDay()])}</div><div class="r">${[0, 1, -1].includes(ecart(j, auj())) ? Maj(jourDit(j)) : '&nbsp;'}</div></div>`; };
const moisHtml = j => { const d = dt(j); return Maj(MOIS[d.getMonth()]) + ' ' + d.getFullYear(); };

/* ---- vues ---- */
function rendre() {
  if (ecranCle) return;
  const garde = {}; app.querySelectorAll('input[id],textarea[id]').forEach(i => garde[i.id] = i.value);
  const f = document.activeElement?.id;
  if (!comptes.length || invite) { if (!app.querySelector('.accueil,.formulaire')) invite ? vueInvite() : vueEntree(); return; }
  if (!E) { app.innerHTML = `<main class="page"><p class="rien">${horsLigne ? 'Pas de connexion internet.</p><button class="b" data-a="resync">Réessayer</button>' : 'Ouverture…</p>'}</main>`; return; }
  const V = { accueil: vueAccueil, planning: vuePlanning, liste: vueListe, famille: vueFamille }[onglet];
  app.innerHTML = `<main class="page">${DEMO ? `<div class="essai"><b>Famille d'exemple</b><span><a class="b petit clair" href="?exemple#ecran=exemple">Voir son écran</a><a class="b petit" href="./?creer">Créer la mienne</a></span></div>` : ''}${horsLigne ? '<p class="hors">Pas de connexion. Affichage de la dernière version reçue.</p>' : ''}${bandeau()}${V()}</main>
  <nav class="bas"><div>${[['accueil', 'Accueil'], ['planning', 'Planning', 'agenda'], ['liste', 'Liste'], ['famille', 'Famille']].map(([k, t, i]) => `<button data-a="onglet" data-k="${k}" ${k === onglet ? 'aria-current="page"' : ''}>${ic[i || k]}${t}</button>`).join('')}</div></nav>`;
  for (const k in garde) { const i = document.getElementById(k); if (i) i.value = garde[k]; }
  if (f && !volet.open) document.getElementById(f)?.focus({ preventScroll: true });
}
let infos = {};
function bandeau() {
  const rep = (infos.avis || []).filter(a => a.r && !a.lu).length;
  return (infos.annonce && lire('annonce', 0) !== infos.annonce_id ? `<div class="annonce"><p>${esc(infos.annonce)}</p><button class="rond" data-a="annonce-vue" aria-label="Masquer">${ic.croix}</button></div>` : '') + (rep ? `<button class="annonce ligne" data-a="avis"><span><b>Tu as une réponse à ton message</b></span>${ic.droite}</button>` : '');
}
function feuille(j) {
  const L = duJour(j), futur = j >= auj();
  return `<div class="feuille" id="feuille">${dateHtml(j)}<div class="passages">${L.map(p => lignePassage(p, j)).join('') || `<p class="rien">${futur ? "Personne n'est prévu." : "Personne n'était prévu."}</p>`}</div>
  ${futur ? `<button class="b large ${L.length ? 'clair' : ''}" data-a="ajouter" data-j="${j}">${L.some(p => p.m === E.moi) ? 'Ajouter un passage' : j === auj() ? "Je passe aujourd'hui" : 'Je passe ce jour-là'}</button>` : ''}</div>`;
}
function vueAccueil() {
  const a = auj(), lundi = plus(a, -((dt(jourVu).getDay() + 6) % 7) + ecart(jourVu, a)), N = E.nouvelles;
  const cherche = []; for (let i = 0; i < 14; i++) { const j = plus(a, i); duJour(j).filter(p => !p.m).forEach(p => cherche.push([p, j])); }
  const etapes = [[E.membres.length > 1, 'inviter', 'Inviter la famille'], [E.passages.length > 0, 'ajouter', 'Noter la première visite'], [lire('ecran_vu_' + E.code), 'ecran', `Installer l'écran chez ${esc(E.nom)}`]];
  return `<header class="haut"><button class="qui" data-a="${comptes.length > 1 ? 'comptes' : 'proche'}">${avProche()}<span>Chez ${esc(E.nom)}</span>${comptes.length > 1 ? ic.bas : ''}</button><button class="rond" data-a="reglages" aria-label="Réglages">${ic.reglages}</button></header>
  <div class="bloc"><div class="reliure"><button data-a="tourner" data-n="-1" aria-label="Jour précédent">${ic.gauche}</button><span>${moisHtml(jourVu)}</span><button data-a="tourner" data-n="1" aria-label="Jour suivant">${ic.droite}</button></div>${feuille(jourVu)}</div>
  <div class="semaine">${[0, 1, 2, 3, 4, 5, 6].map(i => { const j = plus(lundi, i), d = dt(j), L = duJour(j), M = [...new Set(L.map(p => p.m))].slice(0, 2); return `<button data-a="jour" data-j="${j}" aria-pressed="${j === jourVu}" class="${d.getDay() ? '' : 'dim'}" aria-label="${JOURS[d.getDay()]} ${d.getDate()}, ${L.length ? L.map(p => p.m ? membre(p.m).nom : 'à prendre').join(', ') : 'personne'}">${JOURS[d.getDay()].slice(0, 3)}<b>${d.getDate()}</b><span class="pts">${M.map(m => av(m && membre(m))).join('')}</span></button>`; }).join('')}</div>
  ${cherche.length ? `<div class="cherche"><h2>On cherche quelqu'un</h2>${cherche.slice(0, 3).map(([p, j]) => `<div class="ligne"><span><b>${Maj(jourDit(j))}, ${moment(p)}</b><small>${esc([p.q, p.n].filter(Boolean).join(' : '))}</small></span><button class="b petit" data-a="prendre" data-id="${p.id}" data-j="${j}">Je m'en occupe</button></div>`).join('')}</div>` : ''}
  ${!DEMO && !lire('demarre_' + E.code) && etapes.some(e => !e[0]) ? `<div class="demarrer"><div class="tete"><h2>Pour démarrer</h2><button class="rond" data-a="demarre" aria-label="Masquer">${ic.croix}</button></div>${etapes.map(([ok, k, t]) => ok ? `<div class="ligne fait">${t}</div>` : `<button class="ligne" data-a="${k}" data-j="${a}"><span>${t}</span>${ic.droite}</button>`).join('')}</div>` : ''}
  <section><div class="tete"><h2>Nouvelles</h2><button class="b petit" data-a="nouvelle">Donner des nouvelles</button></div>
  ${N.slice(0, 4).map(nouvelle).join('') || `<p class="rien">Rien pour l'instant.</p>`}${N.length > 4 ? '<button class="lien" data-a="nouvelles">Tout voir</button>' : ''}</section>`;
}
const nouvelle = n => `<div class="nouvelle">${n.p ? avProche() : av(membre(n.m) || { id: '', nom: n.a, coul: 7 })}<div><b>${esc(n.a)}</b> <span class="ton ${n.t}">${n.p ? 'Je vais bien' : n.t === 'bien' ? 'Tout va bien' : 'À savoir'}</span>${n.x ? `<p>${esc(n.x)}</p>` : ''}<div class="q">${ilya(n.d)}</div></div>${n.m === E.moi || moi().orga ? `<button class="rond" data-a="nouvelle-oter" data-id="${n.id}" aria-label="Supprimer cette nouvelle">${ic.croix}</button>` : ''}</div>`;

function vuePlanning() {
  const a = auj(), lundi = plus(a, -((dt(a).getDay() + 6) % 7) + sem * 7), d1 = dt(lundi), d2 = dt(plus(lundi, 6));
  const titre = sem === 0 ? 'Cette semaine' : sem === 1 ? 'La semaine prochaine' : `${n1(d1.getDate())}${d1.getMonth() !== d2.getMonth() ? ' ' + MOIS[d1.getMonth()] : ''} au ${d2.getDate()} ${MOIS[d2.getMonth()]}`;
  return `<div class="navsem"><button class="rond" data-a="sem" data-n="-1" aria-label="Semaine précédente" ${sem <= -4 ? 'disabled' : ''}>${ic.gauche}</button><h1>${titre}</h1><button class="rond" data-a="sem" data-n="1" aria-label="Semaine suivante" ${sem >= 52 ? 'disabled' : ''}>${ic.droite}</button></div>
  <div>${[0, 1, 2, 3, 4, 5, 6].map(i => { const j = plus(lundi, i), d = dt(j), L = duJour(j), fini = j < a; return `<div class="jour ${d.getDay() ? '' : 'dim'} ${j === a ? 'auj' : ''} ${fini ? 'passe' : ''}"><div class="d"><b>${d.getDate()}</b>${JOURS[d.getDay()].slice(0, 3)}</div><div>${L.map(p => lignePassage(p, j)).join('')}${fini ? (L.length ? '' : '<div class="plus">Personne</div>') : `<button class="plus" data-a="ajouter" data-j="${j}">${ic.plus}Ajouter</button>`}</div></div>`; }).join('')}</div>
  ${sem ? '<button class="lien" data-a="sem0">Revenir à cette semaine</button>' : ''}`;
}
function vueListe() {
  const bloc = (g, t, ph, vide) => { const L = E.taches.filter(x => x.g === g).sort((x, y) => !!x.fait - !!y.fait); return `<section><h2>${t}</h2><form class="ajout" data-f="tache" data-g="${g}"><input class="champ" id="t-${g}" maxlength="120" placeholder="${ph}" aria-label="${ph}" autocomplete="off" enterkeyhint="done"><button class="b" aria-label="Ajouter">${ic.plus}</button></form>
  ${L.length ? `<div class="liste" style="margin-top:12px">${L.map(x => { const p = x.pris && membre(x.pris), q = x.par && membre(x.par); return `<div class="item ${x.fait ? 'fait' : ''}"><button class="coche" role="checkbox" aria-checked="${!!x.fait}" aria-label="${esc(x.x)}" data-a="cocher" data-id="${x.id}" data-fait="${x.fait ? 1 : ''}"><i>${x.fait ? ic.coche : ''}</i></button><div class="x"><span>${esc(x.x)}</span>${x.fait ? (q ? `<small>Fait par ${q.id === E.moi ? 'toi' : esc(q.nom)}</small>` : '') : p ? `<small>${p.id === E.moi ? "Tu t'en occupes" : esc(p.nom) + " s'en occupe"}</small>` : ''}</div>${!x.fait && g === 'faire' ? (!p ? `<button class="b petit clair" data-a="tache" data-k="prendre" data-id="${x.id}">Je m'en occupe</button>` : p.id === E.moi ? `<button class="lien" data-a="tache" data-k="rendre" data-id="${x.id}">Laisser</button>` : '') : ''}<button class="rond" data-a="tache" data-k="oter" data-id="${x.id}" aria-label="Supprimer ${esc(x.x)}">${ic.croix}</button></div>`; }).join('')}</div>` : `<p class="rien">${vide}</p>`}</section>`; };
  return bloc('course', 'Courses', 'Ajouter un article', 'Rien à acheter.') + bloc('faire', 'À faire', 'Ajouter une chose à faire', 'Rien à faire.');
}
const telHref = t => 'tel:' + t.replace(/[^0-9+]/g, '');
function vueFamille() {
  const m = E.mots.find(x => x.m === E.moi);
  return `<section style="margin-top:8px"><div class="tete"><h2>Autour de ${esc(E.nom)}</h2><button class="b petit" data-a="inviter">Inviter</button></div>
  <div class="liste">${E.membres.map(x => `<div class="item"><button class="ligne" data-a="membre" data-id="${x.id}">${av(x)}<span><b>${esc(x.nom)}${x.id === E.moi ? ' (toi)' : ''}</b>${x.orga ? '<small>Organise</small>' : ''}</span></button>${x.tel && x.id !== E.moi ? `<a class="rond" href="${telHref(x.tel)}" aria-label="Appeler ${esc(x.nom)}">${ic.tel}</a>` : ''}</div>`).join('')}</div></section>
  <section><h2>L'écran chez ${esc(E.nom)}</h2><p style="margin:6px 0 12px">Une vieille tablette suffit : elle affiche qui vient et vos petits mots.</p><button class="b clair" data-a="ecran">Installer l'écran</button>
  <form data-f="mot"><label class="l" for="mot">Ton petit mot affiché dessus</label><div class="ajout" style="margin:0"><input class="champ" id="mot" maxlength="140" autocomplete="off" placeholder="Gros bisous, à samedi" value="${esc(m?.x || '')}"><button class="b" aria-label="Afficher le mot">${ic.coche}</button></div></form><p class="note" style="margin-top:8px">Il reste affiché 7 jours.</p></section>
  <section><div class="tete"><h2>Numéros utiles</h2><button class="b petit clair" data-a="contact">Ajouter</button></div>${E.contacts.length ? `<div class="liste">${E.contacts.map(c => `<div class="item"><a class="ligne" style="text-decoration:none" href="${telHref(c.tel)}">${ic.tel}<span><b>${esc(c.nom)}</b>${c.role ? `<small>${esc(c.role)}</small>` : ''}<small>${esc(c.tel)}</small></span></a><button class="rond" data-a="contact-oter" data-id="${c.id}" aria-label="Supprimer ${esc(c.nom)}">${ic.croix}</button></div>`).join('')}</div>` : '<p class="rien">Le voisin, la pharmacie, le plombier…</p>'}</section>`;
}

/* ---- entrée ---- */
const exemple = () => { const j = auj(); return `<div class="bloc" aria-label="Exemple"><div class="reliure" style="justify-content:center">${moisHtml(j)}</div><div class="feuille">${dateHtml(j)}<div class="passages"><div class="ligne"><img class="av" src="${visageUrl(0)}" alt=""><span><b>Julie passe à 15 h</b><small>Courses : penser au café</small></span></div><div class="ligne"><img class="av" src="${visageUrl(1)}" alt=""><span><b>Marc appelle le soir</b></span></div></div></div></div>`; };
function vueEntree() {
  document.body.className = '';
  app.innerHTML = `<main class="page accueil"><div class="marque">Qui passe ?</div>${exemple()}
  <h1>Qui passe voir Mamie aujourd'hui ?</h1><p>Toute la famille voit le même planning, et votre proche sait qui vient.</p>
  <div class="actions"><button class="b" data-a="creer">Créer ma famille</button><a class="b clair" href="?exemple">Essayer avec un exemple</a><button class="lien" data-a="code">J'ai un lien ou un code</button></div><p class="note">Gratuit, sans publicité, sans adresse e-mail.</p>
  <section><h2>Chacun prend un jour</h2><p>Visite, courses, repas ou coup de fil. Un empêchement ? La place se libère et la famille est prévenue.</p></section>
  <section><h2>Tout le monde a des nouvelles</h2><p>« Tout va bien », en deux appuis après la visite.</p></section>
  <section><h2>Un écran très lisible chez votre proche</h2><p>Sur une vieille tablette : qui vient, quand, et vos petits mots. Un bouton « Je vais bien » vous rassure.</p></section>
  <p class="pied"><a href="confidentialite.html">Vie privée et mentions</a></p></main>`;
}
function vueCreer() {
  app.innerHTML = `<main class="page formulaire"><button class="rond" data-a="retour" aria-label="Retour" style="margin-left:-12px">${ic.gauche}</button><h1>Créer ma famille</h1><form data-f="creer"><label class="l" for="c-proche">Comment appelez-vous votre proche ?</label><input class="champ" id="c-proche" maxlength="30" required placeholder="Mamie Jeanne" autocomplete="off"><label class="l" for="c-nom">Ton prénom</label><input class="champ" id="c-nom" maxlength="24" required autocomplete="given-name"><button class="b large">Créer la famille</button></form></main>`;
  $('#c-proche').focus();
}
async function vueInvite() {
  app.innerHTML = '<main class="page formulaire"><p class="rien">Ouverture…</p></main>';
  try {
    const r = await rpc('invitation', { lecode: invite });
    app.innerHTML = `<main class="page formulaire"><h1>Rejoins la famille autour de ${esc(r.nom)}</h1><p>Visites, courses, nouvelles : toute la famille au même endroit.</p><form data-f="rejoindre"><label class="l" for="r-nom">Ton prénom</label><input class="champ" id="r-nom" maxlength="24" required autocomplete="given-name"><button class="b large">Rejoindre la famille</button></form><p style="margin-top:16px"><button class="lien" data-a="invite-non">${comptes.length ? 'Pas maintenant' : 'J\'ai déjà un accès : utiliser mon code'}</button></p></main>`;
  } catch (e) { app.innerHTML = `<main class="page formulaire"><h1>${e.message === 'reseau' ? 'Pas de connexion internet' : "Ce lien n'est plus valable"}</h1><p>${e.message === 'reseau' ? '' : 'Demande un nouveau lien à ta famille.'}</p><button class="b" data-a="${e.message === 'reseau' ? 'recharger' : 'invite-fin'}">${e.message === 'reseau' ? 'Réessayer' : 'Continuer'}</button></main>`; }
}

/* ---- volet ---- */
function ouvrir(titre, html) { const bulle = $('#toast'); bulle.classList.remove('vu'); bulle.remove(); volet.innerHTML = `<div class="v"><div class="tete"><h2 id="vt">${titre}</h2><button class="rond" data-a="fermer" aria-label="Fermer">${ic.croix}</button></div>${html}</div>`; volet.append(bulle); if (!volet.open) volet.showModal(); volet.scrollTop = 0; }
function fermer() { if (volet.open) volet.close(); }
volet.addEventListener('close', () => document.body.append($('#toast')));
volet.addEventListener('click', e => { if (e.target === volet) fermer(); });
const confirmer = (titre, texte, bouton, fn, douce) => { ouvrir(titre, `<p>${texte}</p><div class="actions"><button class="b ${douce ? '' : 'danger'}" id="oui">${bouton}</button><button class="b clair" data-a="fermer">Annuler</button></div>`); $('#oui').onclick = async e => { e.target.disabled = true; if (await fn() !== false) fermer(); else e.target.disabled = false; }; };
const radio = (n, v, l, on, x = '') => `<label><input type="radio" name="${n}" value="${esc(v)}" ${on ? 'checked' : ''}><span class="o">${x}${esc(l)}</span></label>`;

function voletPassage(j, p) {
  const h = new Date().getHours(), mo = p ? p.mo : j === auj() ? (h < 12 ? 0 : h < 14 ? 1 : h < 18 ? 2 : 3) : 2, autre = p && !QUOI.includes(p.q), qui = p ? p.m : E.moi;
  ouvrir(p ? 'Modifier' : 'Ajouter au planning', `<form data-f="passage" data-id="${p?.id || ''}" data-hb="${p?.hb ? 1 : ''}">
  ${p?.hb ? '<p class="note">Le changement vaut pour toutes les semaines.</p>' : `<label class="l" for="p-j">Jour</label><input class="champ" type="date" id="p-j" required value="${j}" min="${plus(auj(), -35)}" max="${plus(auj(), 390)}">`}
  <fieldset><legend>Moment</legend><div class="choix">${MOMENTS.map((t, i) => radio('mo', i, t, i === mo)).join('')}</div></fieldset>
  <fieldset><legend>Quoi</legend><div class="choix">${QUOI.map(t => radio('q', t, t, p ? p.q === t : t === 'Visite')).join('')}${radio('q', '', 'Autre', autre)}</div><input class="champ" id="p-q" maxlength="40" placeholder="Précise" aria-label="Précise" style="margin-top:10px" value="${autre ? esc(p.q) : ''}" ${autre ? '' : 'hidden'}></fieldset>
  <fieldset><legend>Qui</legend><div class="choix">${E.membres.map(m => radio('qui', m.id, m.id === E.moi ? 'Moi' : m.nom, m.id === qui, av(m))).join('')}${radio('qui', '', "On cherche quelqu'un", !qui)}</div></fieldset>
  <label class="l" for="p-h">Heure précise (facultatif)</label><input class="champ" type="time" id="p-h" value="${p?.h || ''}">
  <label class="l" for="p-n">Note (facultatif)</label><input class="champ" id="p-n" maxlength="200" value="${esc(p?.n || '')}" autocomplete="off">
  ${p ? '' : '<label class="bascule" style="margin-top:14px">Toutes les semaines<input type="checkbox" id="p-hb"></label>'}
  <div class="actions"><button class="b">${p ? 'Enregistrer' : 'Ajouter au planning'}</button></div></form>`);
}
function voletDetail(p, j) {
  const m = p.m && membre(p.m), mien = p.m === E.moi, futur = j >= auj();
  ouvrir(`${Maj(jourDit(j))}, ${moment(p)}`, `<div class="ligne" style="pointer-events:none">${av(m)}<span><b>${m ? esc(m.nom) : "On cherche quelqu'un"}</b><small>${esc(p.q)}${p.hb ? ', toutes les semaines' : ''}</small></span></div>${p.n ? `<p>${esc(p.n)}</p>` : ''}
  <div class="actions">${!m && futur ? `<button class="b" data-a="prendre" data-id="${p.id}" data-j="${j}">Je m'en occupe</button>` : ''}${m && futur ? `<button class="b" data-a="liberer" data-id="${p.id}" data-j="${j}">${mien ? 'Je ne peux plus' : esc(m.nom) + ' ne peut plus'}</button>` : ''}
  <button class="b clair" data-a="modifier" data-id="${p.id}" data-j="${j}">Modifier</button><button class="lien" data-a="supprimer" data-id="${p.id}" data-j="${j}">Supprimer</button></div>`);
}
function voletNouvelle() {
  ouvrir('Donner des nouvelles', `<form data-f="nouvelle"><fieldset><div class="choix">${radio('ton', 'bien', 'Tout va bien', true)}${radio('ton', 'savoir', 'À savoir', false)}</div></fieldset><label class="l" for="n-x">Un mot pour la famille</label><textarea id="n-x" maxlength="400" placeholder="On a fait des crêpes."></textarea><p class="note" style="margin-top:8px">Pas d'informations médicales ici.</p><div class="actions"><button class="b">Envoyer à la famille</button></div></form>`);
}
async function partager(titre, texte, lien) {
  if (DEMO) return direErreur(Error('exemple'));
  if (navigator.share) { try { await navigator.share({ title: titre, text: texte, url: lien }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copier(lien);
}
async function copier(t) { if (DEMO) return direErreur(Error('exemple')); try { await navigator.clipboard.writeText(t); toast('Copié'); } catch { toast('Appuie longuement sur le texte pour le copier.'); } }
let aPartager = null;
const blocLien = (lien, titre, texte) => { aPartager = [titre, texte, lien]; return `<p class="cle" style="font-size:1rem">${esc(lien)}</p><div class="actions"><button class="b" data-a="partager">${ic.partage}Envoyer le lien</button><button class="b clair" data-a="copier">Copier le lien</button></div>`; };
function voletEcran() {
  ecrire('ecran_vu_' + E.code, 1);
  ouvrir(`L'écran chez ${esc(E.nom)}`, `<p>Ouvre ce lien sur la tablette, puis laisse-la branchée et bien en vue. Dans ses réglages, choisis une mise en veille longue.</p>${blocLien(BASE + '#ecran=' + E.ecran, "L'écran chez " + E.nom, 'À ouvrir sur la tablette :')}<p style="margin-top:10px"><a class="lien" href="${DEMO ? '?exemple' : ''}#ecran=${E.ecran}" ${DEMO ? '' : 'target="_blank" rel="noopener"'}>Voir à quoi ça ressemble</a></p>${E.membres.some(m => m.tel) ? '' : '<p>Ajoute ton numéro dans les réglages pour avoir un bouton d\'appel dessus.</p>'}<p class="note" style="margin-top:14px">Ce n'est pas une téléalarme : en cas d'urgence, appeler le 15 ou le 112.</p>`);
}
function voletMembre(m) {
  const orga = moi().orga, soi = m.id === E.moi;
  if (soi) return voletReglages();
  ouvrir(esc(m.nom), `<div class="actions" style="margin-top:6px">${m.tel ? `<a class="b" href="${telHref(m.tel)}">${ic.tel}Appeler</a>` : '<p>Pas de numéro renseigné.</p>'}${orga ? `<button class="b clair" data-a="lien-perso" data-id="${m.id}">Lui rendre son accès</button>${m.orga ? '' : `<button class="b clair" data-a="orga" data-id="${m.id}">Nommer organisateur</button>`}<button class="lien" data-a="retirer" data-id="${m.id}">Retirer de la famille</button>` : ''}</div>`);
}
const notifOk = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
let abonne = false;
async function voletReglages() {
  const m = moi(); try { abonne = notifOk() && Notification.permission === 'granted' && lire('push', '') === E.moi && !!(await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()); } catch { abonne = false; }
  ouvrir('Réglages', `<form data-f="profil"><div style="display:flex;align-items:center;gap:14px"><span style="--t:0">${av(m).replace('class="av"', 'class="av" id="monav"')}</span><label class="b petit clair">Changer ma photo<input type="file" accept="image/*" data-photo="" hidden></label>${P.membres?.[m.id] ? '<button type="button" class="lien" data-a="photo-oter">Enlever</button>' : ''}</div>${grilleVisages('')}
  <label class="l" for="s-nom">Prénom</label><input class="champ" id="s-nom" maxlength="24" required value="${esc(m.nom)}"><label class="l" for="s-tel">Téléphone</label><input class="champ" id="s-tel" type="tel" maxlength="20" autocomplete="tel" value="${esc(m.tel || '')}"><p class="note" style="margin-top:6px">Visible par la famille, et sur l'écran de ${esc(E.nom)}.</p>
  <fieldset><legend>Couleur</legend><div class="choix">${COUL.map((c, i) => `<label class="teinte"><input type="radio" name="coul" value="${i}" ${i === m.coul ? 'checked' : ''} aria-label="${NOMC[i]}"><span class="o" style="--c:${c}"></span></label>`).join('')}</div></fieldset>
  <div class="actions"><button class="b">Enregistrer</button></div></form>
  <section><h2>Notifications</h2>${notifOk() ? `<label class="bascule">Me prévenir sur ce téléphone<input type="checkbox" id="s-push" ${abonne ? 'checked' : ''}></label><label class="bascule">Aussi les nouvelles et les places libres<input type="checkbox" id="s-tout" ${E.notif_tout ? 'checked' : ''}></label>` : `<p>${iOS && !installee ? "Sur iPhone, installe d'abord l'application sur l'écran d'accueil." : 'Ce navigateur ne les propose pas.'}</p>`}</section>
  <section><h2>Ce téléphone</h2><div class="actions" style="margin-top:10px">${installee ? '' : '<button class="b clair" data-a="installer">Installer l\'application</button>'}<button class="b clair" data-a="autre-tel">Ajouter un autre appareil</button><button class="b clair" data-a="secours">Obtenir mon code de secours</button></div></section>
  <section><h2>La famille</h2><div class="actions" style="margin-top:10px"><button class="b clair" data-a="proche">Nom et photo de ${esc(E.nom)}</button><button class="b clair" data-a="code">Ajouter une autre famille</button>${m.orga ? '<button class="b clair" data-a="liens-neufs">Changer les liens</button>' : ''}<button class="lien" data-a="quitter">Quitter la famille</button>${m.orga ? '<button class="lien" data-a="effacer">Tout effacer</button>' : ''}</div></section>
  <section ${'annonce_id' in infos || navigator.share ? '' : 'hidden'}><h2>L'application</h2><div class="actions" style="margin-top:10px">${'annonce_id' in infos ? '<button class="b clair" data-a="avis">Donner ton avis</button>' : ''}${navigator.share ? '<button class="b clair" data-a="recommander">Recommander à une autre famille</button>' : ''}</div></section>
  <p class="pied"><a href="confidentialite.html">Vie privée et mentions</a></p>`);
}
async function voletInstaller() {
  if (installer) { installer.prompt(); await installer.userChoice; installer = null; return; }
  if (iOS) {
    // sur iPhone, l'appli installée ne voit pas les données de Safari : on glisse un accès à usage unique dans l'adresse
    try { const k = await rpc('lien_perso', { jeton: jeton(), qui: E.moi }); history.replaceState(null, '', '#moi=' + k); } catch (e) { return direErreur(e); }
    return ouvrir("Installer l'application", `<ol style="padding-left:22px;display:grid;gap:10px"><li>Dans Safari, appuie sur le bouton de partage.</li><li>Choisis « Sur l'écran d'accueil ».</li><li>Ouvre « Qui passe ? » depuis l'icône.</li></ol><p class="note" style="margin-top:14px">Si l'application te demande un code, prends ton code de secours dans les réglages.</p>`);
  }
  ouvrir("Installer l'application", "<p>Dans le menu du navigateur, choisis « Ajouter à l'écran d'accueil ».</p>");
}
function voletCode() {
  ouvrir(comptes.length ? 'Ajouter une autre famille' : "J'ai un lien ou un code", `<form data-f="code"><label class="l" for="k">Colle ton lien ou ton code de secours</label><input class="champ" id="k" required autocomplete="off" autocapitalize="none" spellcheck="false"><div class="actions"><button class="b">Continuer</button>${comptes.length ? '<button type="button" class="b clair" data-a="creer">Créer une nouvelle famille</button>' : ''}</div></form>`);
}
async function voletCle(t) {
  t = t.trim(); const m = t.match(/#(i|moi|ecran)=([\w-]+)/);
  if (m?.[1] === 'ecran') { location.hash = '#ecran=' + m[2]; location.reload(); return; }
  if (m?.[1] === 'i' || (!m && t.replace(/\W/g, '').length === 12)) { invite = m ? m[2] : t; fermer(); app.innerHTML = ''; return vueInvite(); }
  const r = await rpc('revenir', { cle: m ? m[2] : t }); entrer(r.jeton, ''); fermer(); rendre(); await sync(true);
}
function vignette(f) { return new Promise((ok, ko) => { const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { const s = Math.min(i.naturalWidth, i.naturalHeight), c = document.createElement('canvas'); c.width = c.height = 360; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 360, 360); x.drawImage(i, (i.naturalWidth - s) / 2, (i.naturalHeight - s) / 2.4, s, s, 0, 0, 360, 360); URL.revokeObjectURL(u); let q = .82, d = c.toDataURL('image/jpeg', q); while (d.length > 88000 && q > .3) d = c.toDataURL('image/jpeg', q -= .12); ok(d); }; i.onerror = () => ko(Error('photo')); i.src = u; }); }

/* ---- notifications ---- */
const oct = s => Uint8Array.from(atob((s + '==='.slice((s.length + 3) % 4)).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function push(on) {
  const reg = await navigator.serviceWorker.ready; let s = await reg.pushManager.getSubscription();
  if (!on) { if (s) await rpc('push_oter', { jeton: jeton(), adresse: s.endpoint }); ecrire('push', null); return toast('Notifications coupées'); }
  if (await Notification.requestPermission() !== 'granted') { toast('Les notifications sont bloquées dans les réglages du téléphone.'); return false; }
  if (!E.vapid) { toast('Pas encore disponible.'); return false; }
  const cle = oct(E.vapid);
  // l'adresse d'abonnement est liée à la clé : on repart de zéro si elle a changé
  if (s && String(new Uint8Array(s.options.applicationServerKey || [])) !== String(cle)) { await s.unsubscribe(); s = null; }
  s ||= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: cle });
  const k = s.toJSON(); await rpc('push_ajouter', { jeton: jeton(), adresse: k.endpoint, cle1: k.keys.p256dh, cle2: k.keys.auth }); ecrire('push', E.moi); toast('Notifications activées');
}

/* ---- actions ---- */
const trouver = id => E.passages.find(p => p.id === id);
const A = {
  avis: voletAvis, 'annonce-vue'() { ecrire('annonce', infos.annonce_id); rendre(); }, recommander() { partager('Qui passe ?', "Pour s'organiser en famille autour d'un proche :", BASE); },
  async visage(d) { try { const i = await visageJpeg(+d.i), du = d.c === 'proche'; if (await agir('photo', { image: i, du_proche: du }, 'Visage choisi')) du ? A.proche() : voletReglages(); } catch (e) { direErreur(e); } },
  fermer, creer() { fermer(); vueCreer(); }, retour() { app.innerHTML = ''; rendre(); }, code: voletCode, recharger: () => location.reload(), resync: () => sync(true),
  'invite-non'() { invite = null; app.innerHTML = ''; const n = !comptes.length; rendre(); if (n) voletCode(); }, 'invite-fin'() { invite = null; app.innerHTML = ''; rendre(); },
  onglet(d) { onglet = d.k; if (d.k === 'accueil') jourVu = auj(); sem = 0; rendre(); scrollTo(0, 0); },
  jour(d) { tourner(d.j); }, tourner(d) { tourner(plus(jourVu, +d.n)); },
  sem(d) { sem += +d.n; rendre(); }, sem0() { sem = 0; rendre(); },
  passage(d) { const p = trouver(d.id); if (p) voletDetail(p, d.j); }, ajouter(d) { voletPassage(d.j || auj()); }, modifier(d) { const p = trouver(d.id); if (p) voletPassage(d.j, p); },
  async prendre(d) { if (await agir('passage_prendre', { pid: d.id, lejour: d.j }, 'Merci, tu es au planning')) fermer(); },
  async liberer(d) { if (await agir('passage_liberer', { pid: d.id, lejour: d.j }, 'La place est libre')) fermer(); },
  supprimer(d) {
    const p = trouver(d.id); if (!p) return;
    const f = t => agir('passage_supprimer', { pid: d.id, lejour: d.j, toutes: t }, 'Supprimé');
    if (!p.hb) return confirmer('Supprimer ce passage ?', `${esc(p.q)}, ${jourDit(d.j)}.`, 'Supprimer', () => f(false));
    ouvrir('Supprimer', `<div class="actions" style="margin-top:6px"><button class="b danger" id="s1">Seulement ${jourDit(d.j)}</button><button class="b danger" id="s2">Ce jour et toutes les semaines suivantes</button><button class="b clair" data-a="fermer">Annuler</button></div>`);
    $('#s1').onclick = async () => await f(false) && fermer(); $('#s2').onclick = async () => await f(true) && fermer();
  },
  demarre() { ecrire('demarre_' + E.code, 1); rendre(); }, nouvelle: voletNouvelle, nouvelles() { ouvrir('Nouvelles', E.nouvelles.map(nouvelle).join('')); },
  'nouvelle-oter'(d) { confirmer('Supprimer cette nouvelle ?', 'Elle disparaît pour toute la famille.', 'Supprimer', () => agir('nouvelle_oter', { nid: d.id }, 'Supprimée')); },
  cocher(d) { agir('tache_etat', { tid: d.id, action: d.fait ? 'refaire' : 'fait' }); }, tache(d) { agir('tache_etat', { tid: d.id, action: d.k }); },
  inviter() { ouvrir('Inviter la famille', `<p>Envoie ce lien à tes proches, par exemple dans le groupe WhatsApp de la famille.</p>${blocLien(BASE + '#i=' + E.code, 'Qui passe ?', `On s'organise autour de ${E.nom} ici :`)}`); },
  ecran: voletEcran, partager() { partager(...aPartager); }, copier() { copier(aPartager[2]); }, membre(d) { voletMembre(membre(d.id)); }, reglages: voletReglages, installer: voletInstaller,
  comptes() { ouvrir('Mes familles', `<div>${comptes.map((c, i) => `<button class="ligne" data-a="compte" data-i="${i}"><span><b>Chez ${esc(c.nom || '…')}</b></span>${i === actif ? ic.coche : ''}</button>`).join('')}</div><div class="actions"><button class="b clair" data-a="proche">Nom et photo de ${esc(E.nom)}</button></div>`); },
  compte(d) { infos = {}; dernierBonjour = 0; actif = +d.i; ecrire('actif', actif); charger(); fermer(); rendre(); sync(true); bonjour(true); },
  proche() { ouvrir(esc(E.nom), `<div style="display:flex;align-items:center;gap:14px"><span>${avProche()}</span><label class="b petit clair">Choisir une photo<input type="file" accept="image/*" data-photo="proche" hidden></label></div>${grilleVisages('proche')}${moi().orga ? `<form data-f="renommer"><label class="l" for="x-nom">Nom</label><input class="champ" id="x-nom" maxlength="30" required value="${esc(E.nom)}"><div class="actions"><button class="b">Enregistrer</button></div></form>` : ''}`); },
  async 'photo-oter'() { if (await agir('photo', { image: null, du_proche: false }, 'Photo enlevée')) voletReglages(); },
  contact() { ouvrir('Ajouter un numéro', '<form data-f="contact"><label class="l" for="k-n">Nom</label><input class="champ" id="k-n" maxlength="40" required autocomplete="off"><label class="l" for="k-t">Téléphone</label><input class="champ" id="k-t" type="tel" maxlength="20" required autocomplete="off"><label class="l" for="k-r">Précision (facultatif)</label><input class="champ" id="k-r" maxlength="40" placeholder="A un double des clés" autocomplete="off"><div class="actions"><button class="b">Ajouter</button></div></form>'); },
  'contact-oter'(d) { const c = E.contacts.find(x => x.id === d.id); confirmer(`Supprimer ${esc(c.nom)} ?`, 'Le numéro disparaît pour toute la famille.', 'Supprimer', () => agir('contact_oter', { cid: d.id }, 'Supprimé')); },
  async 'lien-perso'(d) { try { const k = await rpc('lien_perso', { jeton: jeton(), qui: d.id }), m = membre(d.id); ouvrir(`L'accès de ${esc(m.nom)}`, `<p>À envoyer à ${esc(m.nom)} seulement. Le lien marche une fois, pendant 24 heures.</p>${blocLien(BASE + '#moi=' + k, 'Qui passe ?', 'Ton accès personnel :')}`); } catch (e) { direErreur(e); } },
  async 'autre-tel'() { try { const k = await rpc('lien_perso', { jeton: jeton(), qui: E.moi }); ouvrir('Ajouter un autre appareil', `<p>Ouvre ce lien sur ton autre appareil. Il marche une fois, pendant 24 heures.</p>${blocLien(BASE + '#moi=' + k, 'Qui passe ?', 'Mon accès :')}`); } catch (e) { direErreur(e); } },
  secours() { confirmer('Mon code de secours', "Il te rend ton accès si tu perds ton téléphone. Un nouveau code remplace l'ancien.", 'Afficher mon code', async () => { try { const k = (await rpc('code_secours', { jeton: jeton() })).replace(/(.{4})(?=.)/g, '$1-'); aPartager = [0, 0, k]; ouvrir('Mon code de secours', `<p class="cle">${k}</p><p>Note-le sur un papier.</p><div class="actions"><button class="b" data-a="copier">Copier le code</button></div>`); } catch (e) { direErreur(e); } return false; }, true); },
  orga(d) { const m = membre(d.id); confirmer(`Nommer ${esc(m.nom)} organisateur ?`, 'Il ou elle pourra retirer des membres et tout effacer.', 'Nommer', () => agir('membre_orga', { qui: d.id }, "C'est fait"), true); },
  retirer(d) { const m = membre(d.id); confirmer(`Retirer ${esc(m.nom)} ?`, "Ses prochains passages seront à prendre. Les liens d'invitation et de l'écran changent : il faudra rouvrir l'écran avec le nouveau lien.", 'Retirer', () => agir('membre_oter', { qui: d.id }, `${m.nom} ne fait plus partie de la famille`)); },
  'liens-neufs'() { confirmer('Changer les liens ?', "L'ancien lien d'invitation et celui de l'écran ne marcheront plus. Il faudra rouvrir l'écran avec le nouveau.", 'Changer les liens', () => agir('liens_neufs', {}, 'Liens changés')); },
  quitter() { const seul = E.membres.length === 1; confirmer('Quitter la famille ?', seul ? 'Il n\'y a que toi ici : tout sera effacé définitivement.' : 'Tes prochains passages seront à prendre.', 'Quitter', async () => { try { await rpc('membre_oter', { jeton: jeton(), qui: E.moi }); await sync(true); } catch (e) { direErreur(e); return false; } }); },
  effacer() { confirmer('Tout effacer ?', `Planning, nouvelles et listes autour de ${esc(E.nom)} seront effacés pour tout le monde, définitivement.`, 'Tout effacer', async () => { try { await rpc('tout_effacer', { jeton: jeton() }); await sync(true); } catch (e) { direErreur(e); return false; } }); },
};
function tourner(j) {
  if (j === jourVu || ecart(j, auj()) < -35 || ecart(j, auj()) > 390) return;
  const avant = $('#feuille')?.cloneNode(true), sens = j > jourVu; jourVu = j; rendre();
  if (!avant || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (sens) { avant.id = ''; avant.classList.add('arrache'); avant.setAttribute('aria-hidden', 'true'); avant.inert = true; $('.bloc').append(avant); avant.addEventListener('animationend', () => avant.remove()); } else $('#feuille').classList.add('repose');
}
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && A[b.dataset.a]) A[b.dataset.a](b.dataset); });
let x0 = null; app.addEventListener('touchstart', e => { x0 = e.target.closest('#feuille') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
app.addEventListener('touchend', e => { if (!x0) return; const dx = e.changedTouches[0].clientX - x0[0], dy = e.changedTouches[0].clientY - x0[1]; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) tourner(plus(jourVu, dx < 0 ? 1 : -1)); x0 = null; });

/* ---- fréquentation (compteurs sans identité), avis, pannes ---- */
const source = () => { try { return JSON.parse(localStorage.getItem('qp_de'))?.s || 'direct'; } catch { return 'direct'; } };
const appareil = () => (/iPhone|iPad/.test(navigator.userAgent) || iOS ? 'iPhone ou iPad' : /Android/.test(navigator.userAgent) ? 'Android' : 'Ordinateur') + (installee ? ', installée' : '');
const envoyer = (f, a) => LOCAL && !window.__test ? Promise.resolve() : fetch(API + 'qp_' + f, { method: 'POST', headers: { 'content-type': 'application/json', apikey: CLE }, body: JSON.stringify(a) }).catch(() => { });
function signaler(cle) { try { const k = 'qp_vu_' + cle; if (localStorage.getItem(k) === auj()) return; localStorage.setItem(k, auj()); envoyer('signal', { lacle: cle, lasource: source() }); } catch { } }
let nbPannes = 0; const panne = (m, o) => { if (nbPannes++ < 3 && !DEMO) envoyer('panne', { lemessage: String(m).slice(0, 200) || 'inconnue', lou: String(o || '').replace(/^.*\//, '').slice(0, 80), lappareil: appareil() }); };
addEventListener('error', e => { if (e.message) panne(e.message, `${e.filename}:${e.lineno}`); });
addEventListener('unhandledrejection', e => { if (e.reason?.stack) panne(e.reason.message, (e.reason.stack.match(/[\w-]+\.js:\d+/) || [])[0]); });
let dernierBonjour = 0;
async function bonjour(force) {
  if (!jeton() || (!force && Date.now() - dernierBonjour < 18e5)) return; dernierBonjour = Date.now();
  const j = jeton(); try { const r = await rpc('bonjour', { jeton: j, posee: installee }); if (j === jeton() && r) { infos = r; if (E) rendre(); } } catch { }
}
function voletAvis() {
  const L = infos.avis || [], nouv = L.some(a => a.r && !a.lu);
  ouvrir('Donner ton avis', `<form data-f="avis"><fieldset><div class="choix">${radio('genre', 'idee', 'Une idée', true)}${radio('genre', 'souci', 'Un souci', false)}${radio('genre', 'merci', 'Un merci', false)}</div></fieldset><label class="l" for="a-x">Ton message</label><textarea id="a-x" maxlength="1000" required></textarea><div class="actions"><button class="b">Envoyer</button></div></form>${L.length ? `<section><h2>Tes messages</h2>${L.map(a => `<div class="nouvelle"><div><p>${esc(a.x)}</p>${a.r ? `<p class="reponse"><b>Réponse</b><br>${esc(a.r)}</p>` : ''}<div class="q">${ilya(a.d)}${a.e === 'fini' ? ', traité' : ''}</div></div></div>`).join('')}</section>` : ''}`);
  if (nouv) rpc('avis_lu', { jeton: jeton() }).then(() => { L.forEach(a => a.lu = !!a.r || a.lu); rendre(); }).catch(() => { });
}
const grilleVisages = cible => `<details class="visages"><summary>Choisir un visage dessiné</summary><div>${VISAGES.map((v, i) => `<button type="button" data-a="visage" data-i="${i}" data-c="${cible}" aria-label="Visage ${i + 1}"><img src="${visageUrl(i)}" alt=""></button>`).join('')}</div></details>`;

const val = i => $('#' + i)?.value.trim() || '', coche = n => volet.querySelector(`[name=${n}]:checked`)?.value;
const F = {
  async avis() { if (await agir('avis_ecrire', { legenre: coche('genre'), letexte: val('a-x'), lappareil: appareil() }, 'Merci, message envoyé')) { fermer(); bonjour(true); } },
  async creer() { const nom = val('c-proche'); const r = await rpc('ouvrir', { proche: nom, prenom: val('c-nom'), lasource: source() }).catch(e => { if (e.message !== 'autre') throw e; return rpc('creer', { proche: nom, prenom: val('c-nom') }); }); entrer(r.jeton, nom); app.innerHTML = ''; await sync(true); },
  async rejoindre() { const r = await rpc('rejoindre', { lecode: invite, prenom: val('r-nom') }); invite = null; entrer(r.jeton, ''); app.innerHTML = ''; await sync(true); },
  code: () => voletCle($('#k').value),
  async passage(f) { const q = coche('q') || val('p-q'); if (!q) return $('#p-q').focus(); const j = f.dataset.hb ? auj() : val('p-j'); if (await agir('passage_ecrire', { pid: f.dataset.id || null, qui: coche('qui') || null, lejour: j, lemoment: +coche('mo'), lheure: val('p-h') || null, lequoi: q, lanote: val('p-n'), toutes: !!$('#p-hb')?.checked }, f.dataset.id ? 'Enregistré' : 'Ajouté au planning')) { fermer(); if (!f.dataset.hb && onglet === 'accueil') { jourVu = j; rendre(); } } },
  async nouvelle() { if (coche('ton') === 'savoir' && !val('n-x')) { toast('Écris ce que la famille doit savoir.'); return $('#n-x').focus(); } if (await agir('nouvelle', { leton: coche('ton'), letexte: val('n-x') }, 'Envoyé à la famille')) fermer(); },
  async tache(f) { const i = f.querySelector('input'), t = i.value.trim(); if (!t) return; i.value = ''; if (!await agir('tache', { legenre: f.dataset.g, letexte: t })) { const n = $('#' + i.id); if (n) n.value = t; } },
  async mot() { await agir('mot', { letexte: val('mot') }, val('mot') ? 'Affiché sur son écran' : 'Mot retiré'); },
  async contact() { if (await agir('contact', { lenom: val('k-n'), letel: val('k-t'), lerole: val('k-r') }, 'Numéro ajouté')) fermer(); },
  async renommer() { if (await agir('renommer', { proche: val('x-nom') }, 'Enregistré')) fermer(); },
  async profil() { if (await agir('profil', { prenom: val('s-nom'), letel: val('s-tel'), coul: +coche('coul'), toutes: E.notif_tout }, 'Enregistré')) fermer(); },
};
document.addEventListener('submit', async e => { e.preventDefault(); const f = e.target, b = f.querySelector('button:not([type=button])'); if (b.disabled) return; b.disabled = true; try { await F[f.dataset.f](f); } catch (x) { direErreur(x); } finally { b.disabled = false; } });
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.name === 'q') { const i = $('#p-q'); i.hidden = !!t.value; if (!t.value) i.focus(); }
  if ('photo' in t.dataset && t.files[0]) { try { const du = t.dataset.photo === 'proche'; toast('Envoi de la photo…'); if (await agir('photo', { image: await vignette(t.files[0]), du_proche: du }, 'Photo enregistrée')) du ? A.proche() : voletReglages(); } catch (x) { direErreur(x); } }
  if (t.id === 's-push') { t.disabled = true; try { if (await push(t.checked) === false) t.checked = !t.checked; } catch (x) { t.checked = !t.checked; direErreur(x); } t.disabled = false; }
  if (t.id === 's-tout') { const m = moi(); if (!await agir('profil', { prenom: m.nom, letel: m.tel, coul: m.coul, toutes: t.checked })) t.checked = !t.checked; }
});

/* ---- écran du proche ---- */
let ecranCle = null, S = null, SP = {}, dernier = 0, dit = 0, annonce = '', veille = null;
const FIN = [12, 14, 18, 24];
function suite() { // prochains passages, sans ceux dont le moment est passé
  const out = [], h = new Date().getHours() + new Date().getMinutes() / 60;
  for (let i = 0; i < 22 && out.length < 3; i++) { const j = plus(auj(), i); duJour(j, S.passages).forEach(p => { const fin = p.h ? +p.h.slice(0, 2) + +p.h.slice(3) / 60 + 1.5 : FIN[p.mo]; if (i || h < fin) out.push([p, j]); }); } return out;
}
const quandDit = (p, j) => { const e = ecart(j, auj()), d = dt(j), b = e === 0 ? '' : e === 1 ? 'demain' : JOURS[d.getDay()] + (e > 6 ? ' ' + n1(d.getDate()) : ''); if (p.h) return (b || "aujourd'hui") + ' à ' + heure(p.h); return b ? b + [' matin', ' midi', ' après-midi', ' soir'][p.mo] : ['ce matin', 'ce midi', 'cet après-midi', 'ce soir'][p.mo]; };
let vuEcran = '', jourEcran = '';
function rendreEcran() {
  const d = new Date(), h = d.getHours(); document.body.className = h >= 22 || h < 6 ? 'nuit' : '';
  if (!S) { app.innerHTML = '<div class="ecran"><p class="vient">Ouverture…</p></div>'; return; }
  const M = id => S.membres.find(m => m.id === id), L = suite(), [a, b] = L, m = a && M(a[0].m), tels = S.membres.filter(x => x.tel).slice(0, 6), panne = Date.now() - dernier > 6e5;
  const html = `<div class="ecran">${DEMO ? '<a class="b petit clair retour" href="?exemple">Quitter l\'exemple d\'écran</a>' : ''}<div class="temps"><span>${Maj(JOURS[d.getDay()])} ${n1(d.getDate())} ${MOIS[d.getMonth()]}</span><span class="heure">${h} h ${String(d.getMinutes()).padStart(2, '0')}</span></div>
  ${panne ? `<p class="panne">Pas de connexion internet${dernier ? ` depuis ${heure(new Date(dernier).getHours() + ':' + String(new Date(dernier).getMinutes()).padStart(2, '0'))}` : ''}.</p>` : ''}
  <div class="gauche">${a ? `<div class="vient">${av(m, SP)}<p><strong>${esc(m.nom)} ${verbe(a[0])}</strong>${quandDit(...a)}${['Visite', 'Coup de fil'].includes(a[0].q) ? '' : `<br>${esc(a[0].q)}`}</p></div>` : `<div class="vient"><p><strong>Bonjour ${esc(S.nom)}</strong>Pas de visite notée pour l'instant.</p></div>`}
  ${b ? `<p class="apres">Ensuite, ${esc(M(b[0].m).nom)} ${verbe(b[0])} ${quandDit(...b)}.</p>` : ''}
  ${S.mots.length ? `<div class="motsg">${S.mots.slice(0, 3).map(x => `<div class="motg">${av(M(x.m), SP)}<div><small>${esc(M(x.m).nom)}</small>${esc(x.x)}</div></div>`).join('')}</div>` : ''}</div>
  <div class="touches"><button class="b vert" id="bien">${Date.now() - dit < 6e4 ? annonce : 'Je vais bien'}</button>${tels.length ? `<div class="appels">${tels.map(x => `<a class="b clair" href="${telHref(x.tel)}">${av(x, SP)}Appeler ${esc(x.nom)}</a>`).join('')}</div>` : ''}</div></div>`;
  if (html === vuEcran) return; vuEcran = html; app.innerHTML = html;
  $('#bien').onclick = async () => { if (Date.now() - dit < 5000) return; dit = Date.now(); annonce = 'Envoi…'; rendreEcran(); try { await rpc('ecran_bonjour', { cle: ecranCle }); annonce = 'La famille est prévenue'; } catch { annonce = "Pas envoyé, réessayer"; } dit = Date.now(); rendreEcran(); eveil(); };
}
async function syncEcran() {
  try {
    const e = await rpc('ecran', { cle: ecranCle, vu: S?.v || 0 }); dernier = Date.now(); if (jourEcran !== auj()) { jourEcran = auj(); rpc('ecran_la', { cle: ecranCle }).catch(() => { jourEcran = ''; }); }
    if (e) { S = e; ecrire('ecran_etat', e); document.title = 'Chez ' + e.nom; if (SP.pvs !== e.pvs || SP.cle !== ecranCle) { SP = { ...await rpc('ecran_photos', { cle: ecranCle }), pvs: e.pvs, cle: ecranCle }; ecrire('ecran_ph', SP); } }
  } catch (x) { if (x.message === 'acces') { ecrire('ecran', null); app.innerHTML = "<div class='ecran'><div class='vient'><p><strong>Ce lien a changé</strong>La famille doit envoyer le nouveau lien de l'écran.</p></div></div>"; clearInterval(hz); clearInterval(hz2); return; } }
  rendreEcran();
}
async function eveil() { try { if (!veille || veille.released) veille = await navigator.wakeLock?.request('screen'); } catch { } }
let hz, hz2;
function demarrerEcran(k) {
  ecranCle = k; $('#manifeste')?.remove();
  if (!comptes.length) ecrire('ecran', k);
  const c = lire('ecran_etat'); if (c && lire('ecran_ph', {}).cle === k) { S = c; SP = lire('ecran_ph', {}); }
  rendreEcran(); syncEcran(); eveil(); hz = setInterval(syncEcran, 45000); hz2 = setInterval(rendreEcran, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { syncEcran(); eveil(); } }); document.addEventListener('click', eveil);
}

/* ---- départ ---- */
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; });
async function depart() {
  const q = new URLSearchParams(location.search);
  if (DEMO) { signaler('exemple'); comptes = [{ jeton: 'exemple', nom: '' }]; }
  else if (q.has('de')) { try { localStorage.setItem('qp_de', JSON.stringify({ s: q.get('de').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 20) })); } catch { } }
  const h = location.hash.match(/^#(i|moi|ecran)=([\w-]+)/);
  if (h?.[1] === 'ecran' || (!h && !comptes.length && lire('ecran'))) return demarrerEcran(h ? h[2] : lire('ecran'));
  if (iOS) $('#manifeste').href = 'manifest-ios.json';
  charger();
  if (location.search && !DEMO) history.replaceState(null, '', BASE + location.hash);
  if (!DEMO && !comptes.length && !h) signaler('visite');
  if (h?.[1] === 'i') { invite = h[2]; history.replaceState(null, '', BASE); if (comptes.length && lire(cache())?.code === invite) invite = null; }
  if (h?.[1] === 'moi') {
    history.replaceState(null, '', BASE);
    if (!(installee && comptes.length)) { try { const r = await rpc('revenir', { cle: h[2] }); entrer(r.jeton, ''); } catch (e) { rendre(); direErreur(e); } }
  }
  if (q.has('creer') && !h) vueCreer(); else rendre();
  sync(true); bonjour();
  if (DEMO) Exemple.animer(m => sync().then(() => toast(m)));
  setInterval(() => { if (!document.hidden) sync(); }, 20000);
  let jAuj = auj(); document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (jAuj !== auj()) { jAuj = auj(); jourVu = jAuj; rendre(); } sync(); bonjour(); } });
  addEventListener('online', () => sync());
}
addEventListener('hashchange', () => { if (/^#(i|moi|ecran)=/.test(location.hash) && !(iOS && volet.open)) location.reload(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
depart();
