/* Contenu de l'appli : guides, réglages, dépannage, extensions.
   Dans les écrans dessinés (e:), l'étoile * marque l'élément à choisir. */

const WIKI='https://kodi.wiki/view/';

const GUIDES=[
{id:'firetv',n:'Fire TV',i:'cle',c:'bleu',d:'Clé Fire TV Stick, Cube',
 alerte:{t:'Vérifie ton modèle d’abord',x:'Trois clés récentes ne peuvent pas installer Kodi : la Fire TV Stick 4K Select, la Stick HD de 2026 et la Stick 4K de 2026 (3e génération). Amazon y a remplacé Android par Vega OS.'},
 s:[
 {t:'Débloque les options cachées',d:'Paramètres, puis Ma Fire TV, puis À propos. Va sur le nom de ton appareil et appuie 7 fois sur OK. « Options pour développeurs » apparaît alors dans Ma Fire TV.',e:{m:'menu',t:'À propos',i:['*Fire TV Stick','Réseau','Vérifier les mises à jour']},a:'Rien ne se passe et l’option n’existe pas ? Ta clé est sûrement sous Vega OS.'},
 {t:'Installe Downloader',d:'Depuis l’accueil, ouvre la loupe, cherche « Downloader » et installe l’appli orange. Elle est gratuite.',e:{m:'champ',t:'Rechercher',u:'Downloader'}},
 {t:'Autorise Downloader',d:'Paramètres, Ma Fire TV, Options pour développeurs, Installer des applis inconnues. Active Downloader.',e:{m:'menu',t:'Installer des applis inconnues',i:['*Downloader|Activé','Silk Browser|Désactivé']}},
 {t:'Va sur le site de Kodi',d:'Ouvre Downloader, tape cette adresse dans le champ, puis valide avec Go.',e:{m:'champ',t:'Downloader',u:'kodi.tv/download/android'},code:'kodi.tv/download/android'},
 {t:'Choisis ARMV7A (32-bit)',d:'C’est la version à prendre sur Fire TV. Le téléchargement démarre tout seul.',e:{m:'menu',t:'Android',i:['Google Play','*ARMV7A (32BIT)','ARMV8A (64BIT)']},a:'Si l’installation est refusée, recommence avec l’autre version.'},
 {t:'Installe, puis fais le ménage',d:'Appuie sur Installer, puis sur Terminé. Downloader propose de supprimer le fichier : dis oui, il ne sert plus.',e:{m:'boite',t:'Kodi',x:'Installer cette application ?',b:['Annuler','*Installer']}},
 {t:'Mets Kodi en premier',d:'Dans tes applis, place-toi sur Kodi, appuie sur la touche Menu (les trois traits) et choisis de le déplacer vers l’avant.',e:{m:'applis',i:['*Kodi','Musique','Photos','Vidéos']}}
 ]},
{id:'androidtv',n:'Android TV',i:'box',c:'vert',d:'Google TV, Shield, box, Freebox…',
 s:[
 {t:'Ouvre le Play Store',d:'Sur l’accueil de ta télé ou de ta box, va dans Applications, puis Google Play Store.',e:{m:'applis',i:['*Play Store','Photos','Musique','Réglages']}},
 {t:'Cherche Kodi',d:'Prends bien celui publié par « Kodi Foundation ». Les autres sont des copies.',e:{m:'menu',t:'Résultats',i:['*Kodi|Kodi Foundation','Télécommande pour Kodi','Autre lecteur']}},
 {t:'Installe et ouvre',d:'Kodi se mettra ensuite à jour tout seul par le Play Store.',e:{m:'boite',t:'Kodi',x:'Kodi Foundation',b:['*Installer','Plus d’infos']}},
 {t:'Autorise l’accès aux fichiers',d:'Au premier lancement, Kodi demande l’accès à tes fichiers. Accepte, sinon il ne verra pas tes vidéos.',e:{m:'boite',t:'Autorisation',x:'Autoriser Kodi à accéder aux fichiers ?',b:['Refuser','*Autoriser']}}
 ],lien:['Kodi sur Google Play','https://play.google.com/store/apps/details?id=org.xbmc.kodi']},
{id:'android',n:'Téléphone Android',i:'tel',c:'vert',d:'Téléphone et tablette',
 s:[
 {t:'Installe Kodi',d:'Dans le Play Store, cherche Kodi et prends celui de « Kodi Foundation ».',e:{m:'menu',t:'Play Store',i:['*Kodi|Kodi Foundation','Autre lecteur']}},
 {t:'Autorise l’accès aux fichiers',d:'Au premier lancement, accepte. Sans ça, Kodi ne trouve pas tes vidéos.',e:{m:'boite',t:'Autorisation',x:'Autoriser Kodi à accéder aux fichiers ?',b:['Refuser','*Autoriser']}},
 {t:'Tourne ton téléphone',d:'Kodi est pensé pour la télé : il s’utilise à l’horizontale.',e:{m:'applis',i:['*Kodi','Appareil photo','Musique','Galerie']}}
 ],lien:['Kodi sur Google Play','https://play.google.com/store/apps/details?id=org.xbmc.kodi']},
{id:'windows',n:'Windows',i:'pc',c:'cyan',d:'PC et mini-PC',
 s:[
 {t:'Télécharge Kodi',d:'Sur la page officielle, prends « Installer (64BIT) ». La version du Microsoft Store marche aussi.',e:{m:'menu',t:'Windows',i:['*Installer (64BIT)','Installer (32BIT)','Microsoft Store']}},
 {t:'Lance l’installation',d:'Ouvre le fichier téléchargé et clique sur Next jusqu’au bout. Les choix proposés conviennent.',e:{m:'boite',t:'Kodi Setup',x:'Welcome to Kodi Setup',b:['*Next','Cancel']}},
 {t:'Autorise le réseau',d:'Si Windows pose la question, autorise Kodi sur les réseaux privés. C’est utile pour la télécommande et ton NAS.',e:{m:'boite',t:'Pare-feu Windows',x:'Autoriser Kodi sur les réseaux privés ?',b:['*Autoriser','Annuler']}}
 ],lien:['Page de téléchargement','https://kodi.tv/download/windows']},
{id:'mac',n:'Mac',i:'pc',c:'gris',d:'macOS',
 s:[
 {t:'Télécharge Kodi',d:'Mac avec puce Apple (M1 et après) : prends ARM64. Mac Intel : prends 64BIT.',e:{m:'menu',t:'macOS',i:['*Installer (ARM64)','Installer (64BIT)']}},
 {t:'Glisse-le dans Applications',d:'Ouvre le fichier .dmg et fais glisser Kodi dans le dossier Applications.',e:{m:'applis',i:['*Kodi','Applications']}},
 {t:'Si ton Mac bloque l’ouverture',d:'Réglages Système, Confidentialité et sécurité, descends, puis « Ouvrir quand même ».',e:{m:'boite',t:'Confidentialité et sécurité',x:'L’ouverture de Kodi a été bloquée.',b:['*Ouvrir quand même']}}
 ],lien:['Page de téléchargement','https://kodi.tv/download/macos']},
{id:'linux',n:'Linux',i:'pc',c:'jaune',d:'Debian, Ubuntu, Fedora…',
 s:[
 {t:'Avec Flatpak (toutes distributions)',d:'C’est le plus simple pour avoir une version récente.',e:{m:'cmd',c:'flatpak install flathub tv.kodi.Kodi'},code:'flatpak install flathub tv.kodi.Kodi'},
 {t:'Ou avec les paquets Debian',d:'Sur Debian et ses dérivés. La version dépend de ta distribution.',e:{m:'cmd',c:'sudo apt update\nsudo apt install kodi'},code:'sudo apt update && sudo apt install kodi',a:'L’ancien dépôt PPA pour Ubuntu n’est plus entretenu : évite-le.'}
 ],lien:['Guide officiel Linux',WIKI+'HOW-TO:Install_Kodi_for_Linux']},
{id:'raspberry',n:'Raspberry Pi',i:'puce',c:'magenta',d:'Avec LibreELEC',
 s:[
 {t:'Prépare la carte microSD',d:'Sur ton ordi, installe Raspberry Pi Imager et mets ta carte dans le lecteur. Elle sera entièrement effacée.',e:{m:'boite',t:'Raspberry Pi Imager',x:'Choisis ton modèle de Pi, puis le système.',b:['*Choisir l’OS']}},
 {t:'Choisis LibreELEC',d:'Dans la liste des systèmes, ouvre la catégorie Media player, puis LibreELEC. C’est un mini-système qui démarre droit sur Kodi.',e:{m:'menu',t:'Media player OS',i:['*LibreELEC','OSMC']}},
 {t:'Écris, branche, allume',d:'Lance l’écriture, mets la carte dans le Pi et branche-le à la télé. Kodi démarre tout seul.',e:{m:'applis',i:['*Kodi','LibreELEC']}},
 {t:'Suis l’assistant',d:'Il te demande le nom de l’appareil et le Wi-Fi. La télécommande de ta télé marche souvent directement, par le câble HDMI.',e:{m:'menu',t:'LibreELEC',i:['Nom de l’appareil','*Wi-Fi','Partage de fichiers']}}
 ],lien:['Site de LibreELEC','https://libreelec.tv']},
{id:'xbox',n:'Xbox',i:'manette',c:'vert',d:'One, Series S et X',
 s:[
 {t:'Ouvre le Microsoft Store',d:'Depuis l’accueil de ta Xbox, va dans Store et lance une recherche.',e:{m:'applis',i:['*Store','Mes jeux','Réglages','Photos']}},
 {t:'Cherche Kodi et installe-le',d:'L’appli est gratuite. Tu la retrouves ensuite dans Mes jeux et applications.',e:{m:'champ',t:'Rechercher',u:'Kodi'}},
 {t:'Tes vidéos',d:'Sur Xbox, passe plutôt par un partage réseau ou un NAS : l’accès aux disques USB est limité.',e:{m:'menu',t:'Vidéos',i:['*Réseau Windows (SMB)','Disque local']}}
 ]},
{id:'lg',n:'TV LG',i:'tele',c:'rouge',d:'webOS 4 et plus · délicat',
 alerte:{t:'Plus technique que les autres',x:'Kodi n’est pas dans la boutique LG. Il faut un ordinateur et le mode développeur. Une petite box Android TV est souvent plus simple.'},
 s:[
 {t:'Crée un compte développeur LG',d:'C’est gratuit, sur le site webOS TV Developer.',e:{m:'champ',t:'Navigateur',u:'webostv.developer.lge.com'},code:'webostv.developer.lge.com'},
 {t:'Active le mode développeur',d:'Sur la télé, installe l’appli « Developer Mode » depuis la boutique LG, connecte-toi et active le mode.',e:{m:'menu',t:'Developer Mode',i:['*Dev Mode Status|ON','Key Server|ON']}},
 {t:'Installe Kodi depuis ton ordi',d:'Installe « Dev Manager » sur ton ordi, ajoute ta télé, clique sur Install et choisis le fichier .ipk de Kodi.',e:{m:'boite',t:'Dev Manager',x:'org.xbmc.kodi.ipk',b:['*Install']}}
 ],lien:['Guide officiel LG',WIKI+'HOW-TO:Install_Kodi_for_webOS']},
{id:'apple',n:'iPhone et Apple TV',i:'tel',c:'gris',d:'iOS, tvOS · délicat',
 alerte:{t:'Pas sur l’App Store',x:'Il faut signer Kodi soi-même depuis un ordinateur. Avec un compte Apple gratuit, l’appli s’arrête au bout de 7 jours et il faut recommencer.'},
 s:[
 {t:'Vérifie ton appareil',d:'Côté Apple TV, il faut un modèle HD ou 4K. Les plus anciens ne sont pas compatibles.',e:{m:'menu',t:'Apple TV',i:['*Apple TV HD|Oui','*Apple TV 4K|Oui','2e et 3e génération|Non']}},
 {t:'Suis le guide officiel',d:'La marche à suivre change souvent avec les versions d’iOS. Le wiki de Kodi est tenu à jour.',e:{m:'champ',t:'Navigateur',u:'kodi.wiki/view/iOS'}}
 ],lien:['Guide officiel Apple TV',WIKI+'TvOS']},
{id:'samsung',n:'TV Samsung',i:'tele',c:'rouge',d:'Pas possible en direct',
 alerte:{t:'Kodi n’existe pas sur Samsung',x:'Les télés Samsung tournent sous Tizen et il n’y a pas de version de Kodi. Méfie-toi des sites qui prétendent le contraire.'},
 s:[
 {t:'La solution : une box sur le HDMI',d:'Branche une box ou une clé Google TV derrière la télé. Kodi s’y installe en deux minutes depuis le Play Store.',e:{m:'menu',t:'Source',i:['Télévision','*HDMI 1|Box Google TV','HDMI 2']}}
 ],suite:'androidtv'}
];

/* v = position dans la liste des choix, ou 0/1 pour un interrupteur */
const THEMES=[['debut','Pour bien démarrer'],['image','Image et son'],['st','Sous-titres'],['biblio','Tes films et séries'],['reseau','Réseau et télécommande'],['confort','Confort']];
const REGLAGES=[
{id:'langue',t:'Mettre Kodi en français',th:'debut',en:1,q:'Au départ, tous les menus sont en anglais. C’est la première chose à changer.',g:[{set:'locale.language',v:1,v2:'French'}]},
{id:'clavier',t:'Passer le clavier en AZERTY',th:'debut',q:'Pour taper plus vite dans les recherches.',g:[{set:'locale.keyboardlayouts',v:2}]},
{id:'region',t:'Mettre l’heure et la date à la française',th:'debut',q:'Heure sur 24 h, dates dans le bon sens, degrés Celsius.',g:[{set:'locale.country',v:2}]},
{id:'maj',t:'Garder les extensions à jour',th:'debut',q:'La plupart des pannes d’extensions viennent d’une vieille version.',g:[{set:'general.addonupdates',v:0}]},
{id:'meteo',t:'Afficher la météo',th:'debut',q:'Elle apparaît ensuite en haut à droite de l’accueil. Il faut d’abord avoir installé une extension météo.',g:[{inst:'multi'},{set:'weather.addon',v:1}],note:'Entre ensuite ta ville dans « Paramètres », juste en dessous.'},

{id:'fluide',t:'Supprimer les saccades de l’image',th:'image',q:'La télé s’adapte à la cadence du film. C’est LE réglage qui change tout sur les travellings.',g:[{set:'videoplayer.adjustrefreshrate',v:2}],note:'Un écran noir d’une seconde au début du film est normal.'},
{id:'passthrough',t:'Envoyer le Dolby à ton ampli',th:'image',q:'Pour une barre de son ou un ampli : le son part tel quel, sans être transformé.',g:[{set:'audiooutput.passthrough',v:1},{set:'audiooutput.ac3passthrough',v:1}],note:'Plus aucun son après ça ? Ton matériel ne le gère pas : désactive-le.'},
{id:'canaux',t:'Régler le nombre d’enceintes',th:'image',q:'Avec les enceintes de la télé, garde 2.0. Sinon tu risques de perdre les voix.',g:[{set:'audiooutput.channels',v:0}]},
{id:'zoom',t:'Corriger des menus coupés au bord',th:'image',q:'Certaines télés rognent l’image. On réduit un peu l’affichage de Kodi.',g:[{set:'lookandfeel.skinzoom',v:13}],note:'Regarde aussi dans les réglages de ta télé : le format d’image « Plein écran » ou « Just Scan » règle souvent le problème.'},
{id:'hdr',t:'Écran noir : couper l’accélération',th:'image',q:'Sur box Android, si tu as le son sans l’image. À remettre ensuite si ça ne change rien.',g:[{set:'videoplayer.usemediacodecsurface',v:0}]},
{id:'sons',t:'Couper les bips des menus',th:'image',q:'Pour naviguer en silence.',g:[{set:'audiooutput.guisoundmode',v:2}]},

{id:'opensub',t:'Télécharger les sous-titres',th:'st',q:'Kodi va les chercher pour toi pendant le film, avec OpenSubtitles.',g:[{inst:'opensub'},{set:'subtitles.languages',v:0},{set:'subtitles.movie',v:1}],note:'Il faut un compte gratuit sur opensubtitles.com, à saisir dans les réglages de l’extension.'},
{id:'stlangue',t:'Choisir la langue des sous-titres',th:'st',q:'Kodi prendra le français dès qu’il est disponible.',g:[{set:'locale.subtitlelanguage',v:3}]},
{id:'sttaille',t:'Agrandir les sous-titres',th:'st',q:'Le réglage est caché : il faut passer au niveau Expert. La démo te montre où.',g:[{set:'subtitles.fontsize',v:20}]},
{id:'audiolangue',t:'Lancer les films en français',th:'st',q:'Quand un fichier contient plusieurs langues, Kodi choisira la tienne.',g:[{set:'locale.audiolanguage',v:3}]},

{id:'source',t:'Ajouter ton dossier de films',th:'biblio',q:'Kodi lit tes fichiers et va chercher affiches, résumés et acteurs.',g:[{pick:[['home','videos'],['videos','fichiers'],['fichiers','ajout'],['source','parcourir'],['browse','smb'],['dossiers','films'],['dossier','ok'],['source','ok'],['contenu','categorie'],['pop','films'],['contenu','ok']]}],note:'Pour des séries, fais pareil avec un autre dossier et choisis « Séries ».',outil:'noms'},
{id:'majbiblio',t:'Voir les nouveaux films tout seul',th:'biblio',q:'Kodi vérifie tes dossiers à chaque démarrage.',g:[{set:'videolibrary.updateonstartup',v:1}]},
{id:'sagas',t:'Regrouper les sagas',th:'biblio',q:'Tous les films d’une même série rangés sous une seule affiche.',g:[{set:'videolibrary.groupmoviesets',v:1}]},
{id:'suppr',t:'Pouvoir supprimer des fichiers',th:'biblio',q:'Pour effacer un film depuis le canapé. L’effacement est définitif.',g:[{set:'filelists.allowfiledeletion',v:1}]},

{id:'telecommande',t:'Piloter Kodi depuis ton téléphone',th:'reseau',q:'Choisis un mot de passe, puis active le contrôle. Ton téléphone devient la télécommande.',g:[{set:'services.webserverpassword'},{set:'services.webserver',v:1}],outil:'telecommande'},
{id:'applis',t:'Autoriser les applis télécommande',th:'reseau',q:'Nécessaire pour Kore ou Yatse, les applis télécommande pour Kodi.',g:[{set:'services.esallinterfaces',v:1}]},
{id:'cache',t:'Réduire les coupures de lecture',th:'reseau',q:'On garde plus de vidéo d’avance en mémoire. 64 Mo convient à la plupart des box.',g:[{set:'filecache.memorysize',v:5}],note:'Sur une clé avec peu de mémoire, ne monte pas plus haut : Kodi pourrait planter.'},
{id:'smb',t:'Voir un vieux NAS ou un vieux PC',th:'reseau',q:'Certains anciens appareils ne parlent que SMBv1. À n’utiliser que chez toi : ce protocole est peu sûr.',g:[{set:'smb.minprotocol',v:1}]},
{id:'upnp',t:'Partager avec d’autres appareils',th:'reseau',q:'Tes autres appareils de la maison voient Kodi, et l’inverse.',g:[{set:'services.upnp',v:1}]},

{id:'suivant',t:'Enchaîner les épisodes',th:'confort',q:'L’épisode suivant démarre tout seul.',g:[{set:'videoplayer.autoplaynextitem',v:2}]},
{id:'veille',t:'Retarder l’économiseur d’écran',th:'confort',q:'Trois minutes, c’est court quand tu cherches un film.',g:[{set:'screensaver.time',v:9}]},
{id:'sauvegarde',t:'Sauvegarder tous tes réglages',th:'confort',q:'L’extension Backup copie toute ta configuration. Pratique avant de changer de box.',g:[{inst:'backup'}]},
{id:'journalon',t:'Activer le mode débogage',th:'confort',q:'Pour comprendre une panne. Reproduis le souci, puis analyse le journal ici.',g:[{set:'debug.showloginfo',v:1}],note:'Pense à le couper après : il affiche du texte à l’écran.',outil:'journal'}
];
const DEPART=['langue','clavier','region','fluide','source','telecommande'];

/* Extensions vérifiées dans le dépôt officiel de Kodi (décembre 2026) */
const EXTENSIONS=[
{id:'arte',n:'Arte +7',c:'video',d:'Films, séries et documentaires d’Arte'},
{id:'francetv',n:'france.tv',c:'video',d:'Direct et replay de France Télévisions'},
{id:'youtube',n:'YouTube',c:'video',d:'Demande de créer ses propres clés Google, gratuites'},
{id:'twitch',n:'Twitch',c:'video',d:'Directs et rediffusions'},
{id:'dailymotion',n:'DailyMotion.com',c:'video',d:'Vidéos et directs'},
{id:'vimeo',n:'Vimeo',c:'video',d:'Courts métrages et créations'},
{id:'rts',n:'RTS Play TV',c:'video',d:'Le replay de la télé suisse romande'},
{id:'ted',n:'TED Talks',c:'video',d:'Conférences, souvent sous-titrées en français'},
{id:'nasa',n:'Nasa',c:'video',d:'Vidéos et directs de l’espace'},
{id:'redbull',n:'Red Bull TV',c:'video',d:'Sports extrêmes, gratuit'},
{id:'composite',n:'Composite',c:'video',d:'Pour lire ton serveur Plex'},
{id:'radiofrance',n:'RadioFrance — Lives and Podcasts',c:'audio',d:'France Inter, France Culture, FIP…'},
{id:'radioplayer',n:'Radioplayer France',c:'audio',d:'Les radios françaises réunies'},
{id:'radiobrowser',n:'radio-browser.info',c:'audio',d:'Des milliers de radios du monde entier'},
{id:'podcasts',n:'RSS Podcasts',c:'audio',d:'Tes podcasts préférés'},
{id:'arteconcert',n:'Arte Concert',c:'audio',d:'Concerts en entier'},
{id:'soundcloud',n:'SoundCloud',c:'audio',d:'Musique et mix'},
{id:'mixcloud',n:'Mixcloud',c:'audio',d:'Mix et émissions'},
{id:'backup',n:'Backup',c:'prog',d:'Sauvegarde et restaure ta configuration'},
{id:'loguploader',n:'Kodi Logfile Uploader',c:'prog',d:'Envoie ton journal pour demander de l’aide'},
{id:'logviewer',n:'Log Viewer for Kodi',c:'prog',d:'Lis le journal directement sur la télé'},
{id:'speed',n:'Speed Tester',c:'prog',d:'Teste ta connexion depuis Kodi'},
{id:'keymap',n:'Keymap Editor',c:'prog',d:'Change les touches de ta télécommande'},
{id:'trakt',n:'Trakt',c:'serv',d:'Garde le fil de ce que tu as vu'},
{id:'upnext',n:'Up Next',c:'serv',d:'Propose l’épisode suivant'},
{id:'opensub',n:'OpenSubtitles.com',c:'st',d:'Sous-titres dans toutes les langues'},
{id:'autosubs',n:'AutoSubs',c:'serv',d:'Cherche les sous-titres automatiquement'},
{id:'multi',n:'Multi Weather',c:'met',d:'Météo détaillée'},
{id:'openmeteo',n:'Open-Meteo',c:'met',d:'Météo sans inscription'}
];
const CATS={video:['Extensions Vidéos','Video add-ons','Vidéo'],audio:['Extensions Musique','Music add-ons','Musique et radio'],prog:['Extensions Programmes','Program add-ons','Outils'],serv:['Services','Services','Services'],st:['Sous-titres','Subtitles','Sous-titres'],met:['Météo','Weather','Météo']};

/* Dépannage : q = question, r = réponses [texte, suite], sinon solution */
const PANNES=[
{id:'coupures',t:'Ça coupe ou ça charge sans arrêt',i:'charge',n:{
 a:{q:'D’où vient la vidéo ?',r:[['D’Internet','net'],['D’un NAS ou d’un PC','nas'],['D’une clé USB ou d’un disque','usb']]},
 net:{q:'Avec un partage de connexion ou un câble, c’est mieux ?',r:[['Oui','wifi'],['Non, pareil','cache']]},
 nas:{q:'Ton appareil est en Wi-Fi ?',r:[['Oui','wifi'],['Non, en câble','cache']]},
 usb:{s:'Le disque est trop lent ou mal alimenté',d:['Essaie un autre port USB, de préférence USB 3.','Un disque dur sans prise a parfois besoin d’un hub alimenté.','Copie le film sur la mémoire interne : s’il passe bien, c’est le disque.']},
 wifi:{s:'C’est ton Wi-Fi',d:['Passe sur le Wi-Fi 5 GHz si ta box le propose.','Rapproche l’appareil, ou utilise un câble ou un boîtier CPL.','Un film 4K demande souvent plus de 50 Mb/s en continu.'],reg:['cache']},
 cache:{s:'Donne plus de mémoire tampon à Kodi',d:['Augmente la mise en cache avec le réglage ci-dessous.','Redémarre complètement Kodi.','Si une seule extension coupe, le souci vient de son serveur : attends ou mets-la à jour.'],reg:['cache']}}},
{id:'son',t:'Je n’ai pas de son',i:'son',n:{
 a:{q:'Les bips des menus s’entendent ?',r:[['Oui, mais pas les films','film'],['Non, rien du tout','rien']]},
 film:{q:'Tu as un ampli ou une barre de son ?',r:[['Oui','ampli'],['Non, juste la télé','tele']]},
 ampli:{s:'Ton ampli ne lit pas ce format',d:['Désactive le mode laisser-passer (Passthrough) et réessaie.','Si le son revient, réactive-le et coche seulement ce que ton ampli gère : AC-3 passe presque partout.'],reg:['passthrough']},
 tele:{s:'Kodi envoie trop de canaux',d:['Mets le nombre de canaux sur 2.0.','Vérifie que le mode laisser-passer est bien coupé.','Pendant le film, ouvre les réglages audio et essaie une autre piste.'],reg:['canaux']},
 rien:{s:'Kodi parle à la mauvaise sortie',d:['Dans Système, Audio, change le périphérique de sortie.','Choisis celui qui contient HDMI.','Vérifie le volume de Kodi avec les touches + et −.'],k:'audiooutput.audiodevice'}}},
{id:'noir',t:'Écran noir, mais j’ai le son',i:'tele',n:{
 a:{q:'Ça arrive avec toutes les vidéos ?',r:[['Oui, toutes','tout'],['Seulement certaines','cert'],['Juste une seconde au début','seconde']]},
 tout:{s:'L’accélération vidéo pose problème',d:['Coupe MediaCodec (Surface) avec le réglage ci-dessous.','Teste une vidéo. Pas mieux ? Remets-le.','Mets à jour le système de ta box.'],reg:['hdr']},
 cert:{s:'Ton appareil ne lit pas ce format',d:['Les vidéos 4K, HDR, Dolby Vision ou AV1 demandent une box récente.','Pendant la lecture, la touche O du clavier affiche le format exact.','Essaie une version 1080p du même fichier.']},
 seconde:{s:'C’est normal',d:['Ta télé change de cadence pour coller au film.','Si ça te gêne, remets l’ajustement du taux de rafraîchissement sur « Non ».'],k:'videoplayer.adjustrefreshrate'}}},
{id:'affiches',t:'Mes films n’apparaissent pas',i:'film',n:{
 a:{q:'Tu les vois dans Vidéos, Fichiers ?',r:[['Oui, mais pas dans Films','contenu'],['Non, nulle part','source'],['Il en manque quelques-uns','noms']]},
 contenu:{s:'Kodi ne sait pas que ce sont des films',d:['Va sur ton dossier dans Vidéos, Fichiers.','Fais un appui long (ou touche C), puis « Choisir le contenu ».','Mets la catégorie sur Films et valide.'],reg:['source']},
 source:{s:'Il faut ajouter ton dossier',d:['Suis la démo ci-dessous.','Sur Android, vérifie que Kodi a le droit d’accéder aux fichiers.'],reg:['source']},
 noms:{s:'Les noms de fichiers sont mal reconnus',d:['Kodi a besoin du titre et de l’année.','Utilise l’outil pour obtenir le bon nom, renomme, puis actualise la médiathèque.'],outil:'noms'}}},
{id:'extension',t:'Une extension ne marche plus',i:'puzzle',n:{
 a:{q:'Que se passe-t-il ?',r:[['Un message d’erreur s’affiche','err'],['Elle refuse de s’installer','inst'],['Elle est vide','vide']]},
 err:{s:'Mets-la à jour, puis lis le journal',d:['Mes extensions, choisis-la, puis Mettre à jour.','Toujours l’erreur ? Donne ton journal à l’outil d’analyse, il te dira ce qui bloque.'],outil:'journal'},
 inst:{s:'Il manque une pièce, ou elle est trop vieille',d:['Vérifie que Kodi est bien en version 21.','Redémarre Kodi et attends deux minutes que le dépôt se mette à jour.','Les extensions faites avant 2021 ne marchent plus : elles utilisaient Python 2.']},
 vide:{s:'Le service a changé ou bloque ton pays',d:['Mets l’extension à jour et réessaie.','Vérifie la date et l’heure de ton appareil : si elles sont fausses, les connexions sécurisées échouent.','Certains contenus sont réservés à la France.'],reg:['maj']}}},
{id:'plante',t:'Kodi se ferme ou ne démarre plus',i:'alerte',n:{
 a:{q:'Ça a commencé quand ?',r:[['Après avoir installé quelque chose','ext'],['Après une mise à jour','maj'],['Sans raison','rien']]},
 ext:{s:'La dernière extension est en cause',d:['Si Kodi s’ouvre encore, désinstalle-la vite dans Mes extensions.','Sinon, sur Android : Paramètres de l’appareil, Applications, Kodi, Vider le cache. Pas « Effacer les données », qui supprime tous tes réglages.']},
 maj:{s:'Redémarre tout, puis réinstalle par-dessus',d:['Débranche l’appareil 30 secondes.','Réinstalle Kodi par-dessus, sans désinstaller : tes réglages restent.']},
 rien:{s:'Vérifie la place libre',d:['Sous 500 Mo libres, Kodi devient instable.','Vide le cache de Kodi dans les paramètres de l’appareil.','Si ça continue, analyse le journal.'],outil:'journal'}}},
{id:'st',t:'Problème de sous-titres',i:'st',n:{
 a:{q:'Lequel ?',r:[['Il n’y en a pas','rien'],['Ils sont décalés','dec'],['Trop petits','petit'],['Des signes bizarres à la place des accents','acc']]},
 rien:{s:'Installe un service de sous-titres',d:['Suis la démo ci-dessous.','Pendant le film, appuie sur OK, puis l’icône sous-titres, puis Télécharger.'],reg:['opensub']},
 dec:{s:'Décale-les pendant le film',d:['Appuie sur OK, puis l’icône sous-titres, puis « Décalage des sous-titres ».','Texte trop tôt : va vers le plus. Trop tard : vers le moins.','Un décalage qui grandit vient d’un mauvais fichier : télécharges-en un autre.']},
 petit:{s:'Agrandis le texte',d:['Le réglage est au niveau Expert, la démo t’y emmène.'],reg:['sttaille']},
 acc:{s:'Change le jeu de caractères',d:['Choisis « Europe occidentale (ISO) » ou « (Windows) ».','Relance la vidéo.'],k:'subtitles.charset'}}},
{id:'reseau',t:'Kodi ne voit pas mon NAS ou mon PC',i:'reseau',n:{
 a:{q:'Kodi demande un mot de passe ?',r:[['Oui, et il le refuse','mdp'],['Non, il ne trouve rien','rien']]},
 mdp:{s:'Utilise un vrai compte du NAS ou du PC',d:['Sur Windows, c’est ton compte Microsoft ou local avec son mot de passe, pas le code PIN.','Sur un NAS, crée un compte « kodi » avec un accès en lecture.']},
 rien:{s:'Donne-lui l’adresse directement',d:['Au moment de choisir le dossier, prends « Ajouter un emplacement réseau… ».','Protocole SMB, puis l’adresse IP du NAS et le nom du dossier partagé.','Appareil très ancien ? Autorise SMBv1.'],reg:['smb']}}},
{id:'refus',t:'L’installation est bloquée',i:'cle',n:{
 a:{q:'Sur quel appareil ?',r:[['Fire TV','fire'],['Box ou télé Android','and'],['TV Samsung ou LG','tv']]},
 fire:{q:'Tu vois « Options pour développeurs » ?',r:[['Oui','auto'],['Non','vega']]},
 auto:{s:'Downloader n’est pas autorisé',d:['Options pour développeurs, Installer des applis inconnues, active Downloader.','« Application non installée » ? Essaie l’autre version, 32-bit ou 64-bit.'],guide:'firetv'},
 vega:{s:'Ta clé est peut-être incompatible',d:['Va dans À propos et appuie 7 fois sur le nom de l’appareil.','Toujours rien ? C’est sûrement une clé sous Vega OS, qui ne peut pas installer Kodi.'],guide:'firetv'},
 and:{s:'Passe par le Play Store',d:['C’est plus simple qu’un fichier APK et les mises à jour sont automatiques.','Kodi introuvable ? Ta box n’est pas certifiée Google : prends le fichier 32-bit sur kodi.tv.'],guide:'androidtv'},
 tv:{s:'Ces télés n’acceptent pas Kodi facilement',d:['Samsung : impossible. LG : possible mais technique.','Une petite box Google TV sur le HDMI règle la question.'],guide:'androidtv'}}},
{id:'bords',t:'L’image dépasse ou les bords sont coupés',i:'cadre',n:{
 a:{q:'C’est pareil avec tes autres applis ?',r:[['Oui','tv'],['Non, juste Kodi','kodi']]},
 tv:{s:'C’est un réglage de ta télé',d:['Menu de la télé, Image, Format.','Choisis « Plein écran », « 1:1 », « Just Scan » ou « Adapter à l’écran » selon la marque.']},
 kodi:{s:'Ajuste Kodi',d:['Réduis le zoom de l’habillage avec la démo.','Pour un réglage au pixel près, utilise la calibration vidéo.'],reg:['zoom'],k:'videoscreen.guicalibration'}}},
{id:'tel',t:'Mon téléphone ne trouve pas Kodi',i:'tel',n:{
 a:{q:'Les deux sont sur le même Wi-Fi ?',r:[['Oui','oui'],['Non ou je ne sais pas','non']]},
 non:{s:'Mets-les sur le même réseau',d:['Coupe la 4G/5G du téléphone le temps du test.','Évite le Wi-Fi « invité », qui isole les appareils.']},
 oui:{s:'Active le contrôle dans Kodi',d:['Active le contrôle via HTTP avec la démo.','Trouve l’adresse IP dans Paramètres, Infos sur le système.','Entre-la dans l’outil Télécommande.'],reg:['telecommande','applis'],outil:'telecommande'}}}
];

const TOUCHES=[
['Pendant le film',[['Espace','Pause ou lecture'],['X','Arrêter'],['← →','Reculer ou avancer de 10 s, puis plus vite'],['↑ ↓','Avancer ou reculer de 10 min'],['T','Sous-titres oui / non'],['L','Sous-titre suivant'],['A','Décaler le son'],['O','Voir le format et les débits'],['1 2 3 4 Entrée','Aller à 12 min 34 s']]],
['Partout',[['Entrée','Valider'],['Retour arrière','Revenir'],['Échap','Menu précédent'],['C','Menu contextuel (l’appui long)'],['I','Fiche du film'],['Tab','Revenir au film en plein écran'],['+ −','Volume'],['F8','Couper le son'],['\\','Fenêtre ou plein écran'],['Ctrl S','Capture d’écran']]]
];
const DOSSIERS=[
['Android et Fire TV','Android/data/org.xbmc.kodi/files/.kodi'],
['Windows','%APPDATA%\\Kodi'],
['Mac','~/Library/Application Support/Kodi'],
['Linux','~/.kodi'],
['Linux (Flatpak)','~/.var/app/tv.kodi.Kodi/data'],
['LibreELEC','/storage/.kodi']
];
const JOURNAUX=[
['Android et Fire TV','Android/data/org.xbmc.kodi/files/.kodi/temp/kodi.log'],
['Windows','%APPDATA%\\Kodi\\kodi.log'],
['Mac','~/Library/Logs/kodi.log'],
['Linux','~/.kodi/temp/kodi.log'],
['LibreELEC','/storage/.kodi/temp/kodi.log']
];

/* Analyse du journal : [motif, gravité, titre, conseil] */
const MOTIFS=[
[/No space left on device|disk full|database or disk is full/i,3,'Plus de place sur l’appareil','Libère au moins 500 Mo, puis redémarre Kodi.'],
[/database disk image is malformed|file is not a database/i,3,'Base de données abîmée','Un fichier du dossier userdata/Database est corrompu. Sauvegarde, supprime le fichier .db cité dans la ligne et redémarre : Kodi le recrée. Tu devras ré-analyser tes films.'],
[/Missing parentheses in call to|No module named '?(urllib2|urlparse|HTMLParser|ConfigParser|StringIO)/i,3,'Extension trop vieille','Elle est écrite pour Kodi 18 ou avant. Désinstalle-la, elle ne marchera pas sur Kodi 21.'],
[/No module named|ModuleNotFoundError|ImportError/i,2,'Il manque un module à une extension','Désinstalle l’extension puis réinstalle-la depuis le dépôt officiel : les modules reviendront avec.'],
[/CERTIFICATE_VERIFY_FAILED|SSL (peer )?certificate|certificate (has expired|verify)/i,2,'Connexion sécurisée refusée','Vérifie d’abord la date et l’heure de l’appareil. C’est la cause la plus fréquente.'],
[/Could ?n.t resolve host|getaddrinfo failed|Name or service not known|Temporary failure in name resolution|No address associated/i,2,'Adresse introuvable','L’appareil n’a pas Internet, ou le site n’existe plus. Teste une autre extension pour savoir.'],
[/\b(401|403)\b.*(Forbidden|Unauthori|denied)|(HTTP|code|error|returned)[^\n]{0,30}\b(401|403)\b/i,2,'Accès refusé par le site','Le service demande un compte, une clé, ou bloque ton pays. Vérifie tes identifiants dans l’extension.'],
[/(HTTP|code|error|returned)[^\n]{0,30}\b404\b|404 (Client Error|Not Found)/i,1,'Page disparue','Le site a changé. Mets l’extension à jour.'],
[/(HTTP|code|error|returned)[^\n]{0,30}\b(500|502|503|504)\b/i,1,'Le site d’en face est en panne','Rien à faire de ton côté : réessaie plus tard.'],
[/timed? ?out|Timeout was reached/i,2,'Connexion trop lente','Le serveur ou ton réseau met trop de temps à répondre. Essaie en câble ou relance la box.'],
[/(smb|cifs)[^\n]*(denied|LOGON_FAILURE|not permitted)|NT_STATUS_(ACCESS_DENIED|LOGON_FAILURE)/i,2,'Ton NAS ou PC refuse l’accès','Mauvais nom ou mot de passe. Sur Windows, utilise le mot de passe du compte, pas le code PIN.'],
[/(smb|nfs)[^\n]*(unable to|failed|not found|unreachable)|NT_STATUS_/i,2,'Partage réseau injoignable','Vérifie que le NAS ou le PC est allumé, et que son adresse IP n’a pas changé.'],
[/(MediaCodec|amc)[^\n]*(fail|error|exception)/i,2,'Décodage vidéo impossible','Ta box ne gère pas ce format. Essaie de couper MediaCodec (Surface).'],
[/(ActiveAE|AESink|AudioTrack)[^\n]*(fail|error|unable|no )/i,2,'Souci avec la sortie son','Vérifie le périphérique audio et coupe le mode laisser-passer.'],
[/(dependenc|requires)[^\n]*(not (be )?(found|available|satisfied)|missing|version)/i,2,'Dépendance manquante','Mets Kodi à jour, puis réinstalle l’extension depuis le dépôt officiel.'],
[/Permission denied|EACCES|not permitted/i,2,'Kodi n’a pas le droit d’accéder à un fichier','Sur Android : Applications, Kodi, Autorisations, puis autorise les fichiers.'],
[/PythonToCppException|Traceback \(most recent/i,2,'Une extension a planté','Mets-la à jour. Si ça continue, désactive-la.']
];
