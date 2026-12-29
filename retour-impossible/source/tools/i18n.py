# Source unique des textes : une ligne par clé, une colonne par langue -> src/i18n/<langue>.ts
import json,io
L=['fr','en','es','de','it','pt']
R='''
play|Jouer|Play|Jugar|Spielen|Gioca|Jogar
cont|Continuer|Continue|Continuar|Weiter|Continua|Continuar
daily|Défi du jour|Daily puzzle|Reto del día|Tagesrätsel|Sfida del giorno|Desafio do dia
worlds|Mondes|Worlds|Mundos|Welten|Mondi|Mundos
trophies|Trophées|Trophies|Trofeos|Trophäen|Trofei|Troféus
looks|Personnages|Characters|Personajes|Figuren|Personaggi|Personagens
editor|Éditeur|Editor|Editor|Editor|Editor|Editor
settings|Réglages|Settings|Ajustes|Einstellungen|Impostazioni|Ajustes
others|Autres jeux|Other games|Otros juegos|Weitere Spiele|Altri giochi|Outros jogos
pause|Pause|Paused|Pausa|Pause|Pausa|Pausa
resume|Reprendre|Resume|Reanudar|Fortsetzen|Riprendi|Retomar
restart|Recommencer|Restart|Reiniciar|Neu starten|Ricomincia|Recomeçar
undo|Annuler|Undo|Deshacer|Zurück|Annulla|Desfazer
redo|Rétablir|Redo|Rehacer|Wiederholen|Ripristina|Refazer
hint|Indice|Hint|Pista|Tipp|Indizio|Dica
quit|Quitter|Leave|Salir|Verlassen|Esci|Sair
quitQ|Quitter la salle ?|Leave this room?|¿Salir de la sala?|Raum verlassen?|Uscire dalla stanza?|Sair da sala?
quitP|Ta partie est gardée.|Your game is saved.|Tu partida queda guardada.|Dein Spiel wird gespeichert.|La partita resta salvata.|Seu jogo fica salvo.
stay|Rester|Stay|Quedarme|Bleiben|Resta|Ficar
next|Suivant|Next|Siguiente|Weiter|Avanti|Próximo
replay|Rejouer|Replay|Repetir|Nochmal|Rigioca|Repetir
back|Retour|Back|Atrás|Zurück|Indietro|Voltar
close|Fermer|Close|Cerrar|Schließen|Chiudi|Fechar
win1|Sorti !|You're out!|¡Fuera!|Entkommen!|Uscito!|Escapou!
win2|Bien vu !|Well spotted!|¡Bien visto!|Gut gesehen!|Ben visto!|Boa sacada!
win3|Impossible ? Non.|Impossible? No.|¿Imposible? No.|Unmöglich? Nein.|Impossibile? No.|Impossível? Não.
moves|déplacements|moves|movimientos|Züge|mosse|movimentos
record|record|best|récord|Rekord|record|recorde
newRec|nouveau record|new best|nuevo récord|neuer Rekord|nuovo record|novo recorde
perfect|optimal|optimal|óptimo|optimal|ottimale|ótimo
music|Musique|Music|Música|Musik|Musica|Música
sfx|Bruitages|Sounds|Efectos|Geräusche|Suoni|Efeitos
vib|Vibrations|Vibration|Vibración|Vibration|Vibrazione|Vibração
pad|Flèches à l’écran|On-screen arrows|Flechas en pantalla|Pfeile auf dem Bildschirm|Frecce a schermo|Setas na tela
calm|Animations rapides|Fast animations|Animaciones rápidas|Schnelle Animationen|Animazioni veloci|Animações rápidas
lang|Langue|Language|Idioma|Sprache|Lingua|Idioma
wipe|Effacer ma progression|Erase my progress|Borrar mi progreso|Fortschritt löschen|Cancella i progressi|Apagar meu progresso
wipeQ|Tout effacer ?|Erase everything?|¿Borrar todo?|Alles löschen?|Cancellare tutto?|Apagar tudo?
wipeP|Étoiles, trophées et personnages seront perdus. Tes salles sont gardées.|Stars, trophies and characters will be lost. Your rooms are kept.|Perderás estrellas, trofeos y personajes. Tus salas se conservan.|Sterne, Trophäen und Figuren gehen verloren. Deine Räume bleiben.|Perderai stelle, trofei e personaggi. Le tue stanze restano.|Estrelas, troféus e personagens serão perdidos. Suas salas ficam.
erase|Effacer|Erase|Borrar|Löschen|Cancella|Apagar
cancel|Annuler|Cancel|Cancelar|Abbrechen|Annulla|Cancelar
progress|Progression|Progress|Progreso|Fortschritt|Progressi|Progresso
rooms|salles|rooms|salas|Räume|stanze|salas
streak|jours de suite|days in a row|días seguidos|Tage in Folge|giorni di fila|dias seguidos
undos|retours en arrière|steps back|pasos atrás|Schritte zurück|passi indietro|passos atrás
hours|temps de jeu|play time|tiempo de juego|Spielzeit|tempo di gioco|tempo de jogo
hints|indices|hints|pistas|Tipps|indizi|dicas
choose|Choisir|Choose|Elegir|Wählen|Scegli|Escolher
chosen|Choisi|Chosen|Elegido|Gewählt|Scelto|Escolhido
wait|Une salle se construit…|A room is being built…|Construyendo una sala…|Ein Raum entsteht…|Si costruisce una stanza…|Uma sala está sendo construída…
fail|La salle du jour n’a pas pu être construite.|Today's room could not be built.|No se pudo construir la sala de hoy.|Der heutige Raum konnte nicht gebaut werden.|Non è stato possibile costruire la stanza di oggi.|Não foi possível construir a sala de hoje.
secret|Salle secrète ouverte !|Secret room unlocked!|¡Sala secreta abierta!|Geheimraum geöffnet!|Stanza segreta aperta!|Sala secreta aberta!
newLook|Nouveau personnage !|New character!|¡Nuevo personaje!|Neue Figur!|Nuovo personaggio!|Novo personagem!
trophy|Trophée :|Trophy:|Trofeo:|Trophäe:|Trofeo:|Troféu:
dead|D’ici, plus d’issue. Reviens en arrière.|No way out from here. Step back.|Desde aquí no hay salida. Retrocede.|Von hier führt kein Weg hinaus. Geh zurück.|Da qui non si esce. Torna indietro.|Daqui não há saída. Volte atrás.
unsure|Cette situation est trop vaste pour être calculée.|This position is too vast to compute.|Esta situación es demasiado amplia para calcularla.|Diese Lage ist zu groß zum Berechnen.|Questa situazione è troppo vasta da calcolare.|Esta situação é ampla demais para calcular.
offline|Pas de connexion|No connection|Sin conexión|Keine Verbindung|Nessuna connessione|Sem conexão
h.push|Une caisse n’est pas à sa place.|A crate is not where it should be.|Una caja no está en su sitio.|Eine Kiste steht nicht richtig.|Una cassa non è al suo posto.|Uma caixa não está no lugar certo.
h.pull|L’aimant suit quand tu t’éloignes.|The magnet follows when you walk away.|El imán te sigue cuando te alejas.|Der Magnet folgt, wenn du weggehst.|Il magnete ti segue quando ti allontani.|O ímã segue quando você se afasta.
h.lever|Un levier peut tout changer.|A lever could change everything.|Una palanca puede cambiarlo todo.|Ein Hebel kann alles ändern.|Una leva può cambiare tutto.|Uma alavanca pode mudar tudo.
h.timer|Le sablier compte tes pas.|The hourglass counts your steps.|El reloj de arena cuenta tus pasos.|Die Sanduhr zählt deine Schritte.|La clessidra conta i tuoi passi.|A ampulheta conta seus passos.
h.inv|Et si tout était à l’envers ?|What if everything were reversed?|¿Y si todo fuera al revés?|Und wenn alles umgekehrt wäre?|E se tutto fosse al contrario?|E se tudo fosse ao contrário?
h.pivot|La lumière attend un autre angle.|The light needs another angle.|La luz necesita otro ángulo.|Das Licht braucht einen anderen Winkel.|La luce vuole un altro angolo.|A luz precisa de outro ângulo.
h.key|Il te faut une clé.|You need a key.|Necesitas una llave.|Du brauchst einen Schlüssel.|Ti serve una chiave.|Você precisa de uma chave.
h.lock|Ta clé ouvre une serrure.|Your key opens a lock.|Tu llave abre una cerradura.|Dein Schlüssel öffnet ein Schloss.|La tua chiave apre una serratura.|Sua chave abre uma fechadura.
h.tele|Passe par un téléporteur.|Take a teleporter.|Usa un teletransportador.|Nimm einen Teleporter.|Usa un teletrasporto.|Use um teletransportador.
h.plate|Une dalle a besoin de poids.|A plate needs weight.|Una losa necesita peso.|Eine Platte braucht Gewicht.|Una lastra ha bisogno di peso.|Uma placa precisa de peso.
h.echo|Ton écho refera tes pas.|Your echo will repeat your steps.|Tu eco repetirá tus pasos.|Dein Echo wiederholt deine Schritte.|La tua eco ripeterà i tuoi passi.|Seu eco repetirá seus passos.
h.exit|La voie est libre.|The way is clear.|El camino está libre.|Der Weg ist frei.|La via è libera.|O caminho está livre.
w1|Le Réveil|The Awakening|El Despertar|Das Erwachen|Il Risveglio|O Despertar
w2|Les Ruines oubliées|The Forgotten Ruins|Las Ruinas olvidadas|Die vergessenen Ruinen|Le Rovine dimenticate|As Ruínas esquecidas
w3|Le Temple fragile|The Fragile Temple|El Templo frágil|Der brüchige Tempel|Il Tempio fragile|O Templo frágil
w4|Les Profondeurs glacées|The Frozen Depths|Las Profundidades heladas|Die eisigen Tiefen|Le Profondità ghiacciate|As Profundezas geladas
w5|L’Usine abandonnée|The Abandoned Factory|La Fábrica abandonada|Die verlassene Fabrik|La Fabbrica abbandonata|A Fábrica abandonada
w6|Le Labyrinthe quantique|The Quantum Maze|El Laberinto cuántico|Das Quantenlabyrinth|Il Labirinto quantico|O Labirinto quântico
w7|La Chambre des miroirs|The Mirror Chamber|La Cámara de los espejos|Die Spiegelkammer|La Camera degli specchi|A Câmara dos espelhos
w8|Le Monde inversé|The Inverted World|El Mundo invertido|Die verkehrte Welt|Il Mondo capovolto|O Mundo invertido
w9|Les Échos du passé|Echoes of the Past|Los Ecos del pasado|Echos der Vergangenheit|Gli Echi del passato|Os Ecos do passado
w10|Le Retour impossible|The Impossible Return|El Regreso imposible|Die unmögliche Rückkehr|Il Ritorno impossibile|O Retorno impossível
secrets|Salle secrète|Secret room|Sala secreta|Geheimraum|Stanza segreta|Sala secreta
t.first|Premier pas|First step|Primer paso|Erster Schritt|Primo passo|Primeiro passo
t.first.d|Sortir d’une salle|Leave one room|Salir de una sala|Einen Raum verlassen|Uscire da una stanza|Sair de uma sala
t.ten|Habitué des lieux|Regular visitor|Asiduo|Stammgast|Habitué|Frequentador
t.ten.d|Sortir de 10 salles|Leave 10 rooms|Salir de 10 salas|10 Räume verlassen|Uscire da 10 stanze|Sair de 10 salas
t.all|Retour possible|Possible return|Regreso posible|Mögliche Rückkehr|Ritorno possibile|Retorno possível
t.all.d|Sortir des 30 salles|Leave all 30 rooms|Salir de las 30 salas|Alle 30 Räume verlassen|Uscire da tutte le 30 stanze|Sair das 30 salas
t.s30|Astronome|Stargazer|Astrónomo|Sterngucker|Astronomo|Astrônomo
t.s30.d|Gagner 30 étoiles|Earn 30 stars|Ganar 30 estrellas|30 Sterne sammeln|Ottenere 30 stelle|Ganhar 30 estrelas
t.s90|Voûte céleste|Starry vault|Bóveda celeste|Sternengewölbe|Volta celeste|Abóbada celeste
t.s90.d|Gagner 90 étoiles|Earn 90 stars|Ganar 90 estrellas|90 Sterne sammeln|Ottenere 90 stelle|Ganhar 90 estrelas
t.clean|Sans regret|No regrets|Sin arrepentirse|Ohne Reue|Senza rimpianti|Sem arrependimento
t.clean.d|Trois étoiles sans annuler, dès le monde 4|Three stars without undo, from world 4|Tres estrellas sin deshacer, desde el mundo 4|Drei Sterne ohne Zurück, ab Welt 4|Tre stelle senza annullare, dal mondo 4|Três estrelas sem desfazer, a partir do mundo 4
t.undo|Reculer pour mieux sauter|Run-up|Tomar impulso|Anlauf nehmen|Prendere la rincorsa|Tomar impulso
t.undo.d|Annuler 200 déplacements|Undo 200 moves|Deshacer 200 movimientos|200 Züge zurücknehmen|Annullare 200 mosse|Desfazer 200 movimentos
t.echo|Déjà vu|Déjà vu|Déjà vu|Déjà-vu|Déjà vu|Déjà vu
t.echo.d|Finir une salle avec ton écho|Finish a room with your echo|Terminar una sala con tu eco|Einen Raum mit deinem Echo schaffen|Finire una stanza con la tua eco|Terminar uma sala com seu eco
t.rune|Passe-muraille|Through the walls|Atraviesamuros|Durch die Wand|Passamuro|Atravessa-paredes
t.rune.d|Trouver les 3 cristaux cachés|Find the 3 hidden crystals|Encontrar los 3 cristales ocultos|Die 3 versteckten Kristalle finden|Trovare i 3 cristalli nascosti|Encontrar os 3 cristais escondidos
t.week|Rendez-vous|Appointment|Cita diaria|Verabredung|Appuntamento|Encontro marcado
t.week.d|7 défis du jour de suite|7 daily puzzles in a row|7 retos diarios seguidos|7 Tagesrätsel in Folge|7 sfide di fila|7 desafios seguidos
t.walk|Mille pas en arrière|A thousand steps|Mil pasos|Tausend Schritte|Mille passi|Mil passos
t.walk.d|Faire 1000 déplacements|Make 1000 moves|Hacer 1000 movimientos|1000 Züge machen|Fare 1000 mosse|Fazer 1000 movimentos
t.made|Architecte|Architect|Arquitecto|Architekt|Architetto|Arquiteto
t.made.d|Créer une salle vérifiée|Build a verified room|Crear una sala verificada|Einen geprüften Raum bauen|Creare una stanza verificata|Criar uma sala verificada
new|Nouvelle salle|New room|Nueva sala|Neuer Raum|Nuova stanza|Nova sala
import|Importer|Import|Importar|Importieren|Importa|Importar
importP|Colle ici une salle exportée.|Paste an exported room here.|Pega aquí una sala exportada.|Füge hier einen exportierten Raum ein.|Incolla qui una stanza esportata.|Cole aqui uma sala exportada.
badJson|Cette salle est illisible.|This room can't be read.|Esta sala no se puede leer.|Dieser Raum ist nicht lesbar.|Questa stanza non è leggibile.|Não é possível ler esta sala.
copied|Copié !|Copied!|¡Copiado!|Kopiert!|Copiato!|Copiado!
copy|Copier|Copy|Copiar|Kopieren|Copia|Copiar
share|Lien à partager|Link to share|Enlace para compartir|Link zum Teilen|Link da condividere|Link para compartilhar
dup|Dupliquer|Duplicate|Duplicar|Duplizieren|Duplica|Duplicar
del|Supprimer|Delete|Eliminar|Löschen|Elimina|Excluir
delQ|Supprimer cette salle ?|Delete this room?|¿Eliminar esta sala?|Diesen Raum löschen?|Eliminare questa stanza?|Excluir esta sala?
test|Tester|Test|Probar|Testen|Prova|Testar
verify|Vérifier|Verify|Verificar|Prüfen|Verifica|Verificar
checking|Recherche d’une solution…|Looking for a solution…|Buscando una solución…|Suche nach einer Lösung…|Cerco una soluzione…|Procurando uma solução…
ok|Salle réalisable|Room can be solved|Sala resoluble|Raum ist lösbar|Stanza risolvibile|Sala solucionável
okP|Minimum prouvé :|Proven minimum:|Mínimo demostrado:|Bewiesenes Minimum:|Minimo dimostrato:|Mínimo comprovado:
ko|Aucune sortie possible|No way out|Sin salida posible|Kein Ausweg|Nessuna uscita possibile|Nenhuma saída possível
koP|Toutes les situations ont été essayées.|Every position was tried.|Se han probado todas las situaciones.|Alle Lagen wurden geprüft.|Tutte le situazioni sono state provate.|Todas as situações foram testadas.
maybe|Trop vaste pour conclure|Too vast to decide|Demasiado amplia para decidir|Zu groß für ein Urteil|Troppo vasta per decidere|Ampla demais para decidir
maybeP|Ni la sortie ni le minimum ne sont prouvés. La salle n’est pas validée.|Neither the exit nor the minimum is proven. The room is not validated.|Ni la salida ni el mínimo están demostrados. La sala no está validada.|Weder Ausweg noch Minimum sind bewiesen. Der Raum ist nicht bestätigt.|Né l’uscita né il minimo sono dimostrati. La stanza non è convalidata.|Nem a saída nem o mínimo foram comprovados. A sala não está validada.
seeSol|Voir la solution|Watch the solution|Ver la solución|Lösung ansehen|Vedi la soluzione|Ver a solução
diff|Difficulté|Difficulty|Dificultad|Schwierigkeit|Difficoltà|Dificuldade
name|Nom|Name|Nombre|Name|Nome|Nome
width|Largeur|Width|Ancho|Breite|Larghezza|Largura
height|Hauteur|Height|Alto|Höhe|Altezza|Altura
two|Deux étoiles|Two stars|Dos estrellas|Zwei Sterne|Due stelle|Duas estrelas
mood|Ambiance|Mood|Ambiente|Stimmung|Atmosfera|Ambiente
unver|À vérifier|Not verified|Sin verificar|Ungeprüft|Da verificare|A verificar
untitled|Sans nom|Untitled|Sin nombre|Ohne Namen|Senza nome|Sem nome
e.noStart|Il manque le personnage.|The character is missing.|Falta el personaje.|Die Figur fehlt.|Manca il personaggio.|Falta o personagem.
e.noExit|Il manque la sortie.|The exit is missing.|Falta la salida.|Der Ausgang fehlt.|Manca l’uscita.|Falta a saída.
e.pair|Chaque téléporteur doit avoir sa paire.|Each teleporter needs its twin.|Cada teletransportador necesita su par.|Jeder Teleporter braucht sein Gegenstück.|Ogni teletrasporto deve avere il suo gemello.|Cada teletransportador precisa do seu par.
p.hand|Modifier une case|Edit a tile|Editar una casilla|Feld bearbeiten|Modifica una casella|Editar uma casa
p..|Sol|Floor|Suelo|Boden|Pavimento|Piso
p.#|Mur|Wall|Muro|Mauer|Muro|Parede
p._|Vide|Void|Vacío|Leere|Vuoto|Vazio
p.@|Départ|Start|Inicio|Start|Partenza|Início
p.E|Sortie|Exit|Salida|Ausgang|Uscita|Saída
p.+b|Caisse|Crate|Caja|Kiste|Cassa|Caixa
p.+m|Aimant|Magnet|Imán|Magnet|Magnete|Ímã
p.+/|Caisse miroir|Mirror crate|Caja espejo|Spiegelkiste|Cassa specchio|Caixa espelho
p.~|Trou|Pit|Foso|Loch|Buca|Buraco
p.*|Glace|Ice|Hielo|Eis|Ghiaccio|Gelo
p.f|Dalle fragile|Fragile tile|Losa frágil|Brüchige Platte|Lastra fragile|Piso frágil
p.%|Passage secret|Secret passage|Pasaje secreto|Geheimgang|Passaggio segreto|Passagem secreta
p.P|Plaque|Pressure plate|Placa|Druckplatte|Piastra|Placa
p.L|Levier|Lever|Palanca|Hebel|Leva|Alavanca
p.T|Sablier|Hourglass|Reloj de arena|Sanduhr|Clessidra|Ampulheta
p.I|Inverseur|Inverter|Inversor|Umkehrer|Invertitore|Inversor
p.D|Porte|Door|Puerta|Tür|Porta|Porta
p.B|Pont|Bridge|Puente|Brücke|Ponte|Ponte
p.W|Mur mobile|Moving wall|Muro móvil|Bewegliche Mauer|Muro mobile|Parede móvel
p.K|Clé|Key|Llave|Schlüssel|Chiave|Chave
p.X|Serrure|Lock|Cerradura|Schloss|Serratura|Fechadura
p.>|Sens unique|One way|Sentido único|Einbahn|Senso unico|Mão única
p.c|Tapis roulant|Conveyor|Cinta transportadora|Förderband|Nastro trasportatore|Esteira
p.t|Téléporteur|Teleporter|Teletransportador|Teleporter|Teletrasporto|Teletransportador
p.e|Dalle d’écho|Echo pad|Losa de eco|Echo-Platte|Lastra d’eco|Placa de eco
p.l|Émetteur de lumière|Light emitter|Emisor de luz|Lichtquelle|Emettitore di luce|Emissor de luz
p.R|Récepteur|Receiver|Receptor|Empfänger|Ricevitore|Receptor
p.M|Miroir pivotant|Turning mirror|Espejo giratorio|Drehspiegel|Specchio girevole|Espelho giratório
inv|Inversé|Reversed|Invertido|Umgekehrt|Invertito|Invertido
'''.strip().split('\n')
import sys
sys.path.insert(0,'tools')
try: from names import N
except Exception: N=''
rows=[r.split('|') for r in R+[x for x in N.strip().split('\n') if x]]
for r in rows: assert len(r)==7,r
for i,l in enumerate(L):
    out='/** Généré par tools/i18n.py — modifier là-bas. */\nexport default {\n'+''.join(f'  {json.dumps(r[0])}: {json.dumps(r[i+1],ensure_ascii=False)},\n' for r in rows)+'} as Record<string, string>;\n'
    open(f'src/i18n/{l}.ts','w').write(out)
print(len(rows),'textes')
