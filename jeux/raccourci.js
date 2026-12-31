// Page « raccourci » commune à tous les jeux. Chaque jeu a un petit raccourci.html dans son dossier (obligatoire : un jeu s'installe depuis sa propre adresse).
// Nouveau jeu : copier le raccourci.html d'un autre jeu, changer nom, couleurs, police et icône.
(() => {
  const $ = i => document.getElementById(i), ua = navigator.userAgent, app = () => matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches || navigator.standalone;
  if (app()) return location.replace('./');
  const nom = document.documentElement.dataset.nom, bouton = $('b'), mot = $('m');
  const ios = /iP(hone|ad|od)/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1);
  // navigateurs intégrés aux réseaux sociaux : ils ne savent pas créer de raccourci
  const integre = /musical_ly|Bytedance|BytedanceWebview|TikTok|trill|Instagram|FBAN|FBAV|Snapchat|; wv\)/i.test(ua);
  const dire = t => { mot.innerHTML = t; mot.hidden = false };
  const main = () => dire(ios ? 'Touche <b>Partager</b>, puis <b>Sur l’écran d’accueil</b>' : 'Ouvre le menu <b>⋮</b> du navigateur, puis <b>Ajouter à l’écran d’accueil</b>');
  const fini = () => { bouton.hidden = true; dire('C’est fait !') };
  let demande = window.demande || null, attente;
  const pret = e => { clearTimeout(attente); demande = e; mot.hidden = true; bouton.hidden = false; bouton.disabled = false };
  window.surDemande = pret; window.surAjout = fini;
  if (integre) return dire('Touche <b>⋯</b> en haut, puis <b>Ouvrir dans le navigateur</b>');
  if (ios) return main();
  if (demande) pret(demande);
  else attente = setTimeout(main, 3500); // déjà installé, ou navigateur sans installation directe
  bouton.onclick = async () => {
    if (!demande) return;
    const d = demande; demande = null; bouton.disabled = true;
    d.prompt(); const { outcome } = await d.userChoice;
    if (outcome === 'accepted') { bouton.hidden = true; dire('L’icône arrive sur ton écran d’accueil') } else { bouton.hidden = true; main() }
  };
})();
