# python3 tests/navigateur.py : joue tout le jeu dans un vrai Chrome au format téléphone (serveur sur le port 8123 à la racine du dépôt)
import sys,json
from playwright.sync_api import sync_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8123/orchestre-du-chaos/?essai'; SEUL=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else range(1,16)
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']; ko=0
def verif(nom,ok,plus=''):
    global ko; ko+=not ok; print('ok ' if ok else 'KO ',nom,plus,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=A); c=b.new_context(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,locale='fr-FR'); g=c.new_page(); err=[]
    g.on('pageerror',lambda e:err.append((e.stack or str(e))[:500])); g.on('console',lambda m:m.type=='error' and '404' not in m.text and err.append(m.text[:300])); g.goto(URL); g.wait_for_function('window.J&&J.etat().ecran=="accueil"'); g.evaluate("J.app.S.opt.effets=.35;J.app.reglerScene();J.sc.qualite('bas');J.app.tailler()")
    for i in SEUL:
        g.evaluate(f"J.niveau(J.NIVEAUX[{i-1}])"); g.wait_for_timeout(200); g.tap('#bgo'); g.wait_for_function("['pose','fete'].includes(J.etat().etat)",timeout=90000); rate=g.evaluate("J.etat().etat=='pose' && !(J.app.S.n[%d])"%i)
        g.evaluate("J.solution()"); g.tap('#bgo'); g.wait_for_function("['pose','fete'].includes(J.etat().etat)",timeout=90000); e=g.evaluate("[J.etat().etat,J.app.S.n[%d]]"%i); m=g.evaluate("Math.max(...J.etat().res.res.map(r=>Math.abs(r.d??9)))*1000"); verif(f'niveau {i}',rate and e[0]=='fete' and e[1]&3==3,f'écart max {m:.2f} ms'); g.wait_for_timeout(900); verif('  bravo affiché',g.is_visible('#boite h2'))
    verif('aucune erreur',not err,err); b.close(); sys.exit(1 if ko else 0)
