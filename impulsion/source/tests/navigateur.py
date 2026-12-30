# python3 tests/navigateur.py : joue chaque niveau dans un vrai Chrome au format téléphone et compare avec le moteur hors navigateur.
import json,re,sys,os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); P=json.loads(re.search(r'PREUVES = (\{.*\});',open(R+'/src/preuves.js').read(),re.S)[1])
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8123/impulsion/?essai'
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
EMP="()=>{let h=2166136261;for(const f of J.m().images)for(const v of new Uint32Array(f.buffer))h=Math.imul(h^v,16777619);return(h>>>0).toString(36)}"
with sync_playwright() as p:
    b=p.chromium.launch(args=A); c=b.new_context(viewport={'width':400,'height':860},has_touch=True,is_mobile=True,locale='fr-FR'); g=c.new_page(); err=[]
    g.on('pageerror',lambda e:err.append(e.stack[:400])); g.on('console',lambda m:m.type=='error' and 'manifest' not in m.text and '404' not in m.text and err.append(m.text[:300])); g.goto(URL); g.wait_for_function('window.J&&J.etat().ecran=="accueil"'); ko=0
    for id,r in P.items():
        g.evaluate("([i,a,p])=>{J.S.opt.calme=1;J.S.opt.vit=1;J.jouer(i);J.tir({a,p});J.lancer()}",[id,r['ref'][0],r['ref'][1]])
        g.evaluate("()=>{const d=performance.now();J.m().tout();console.info(Math.round(performance.now()-d))}"); e=g.evaluate(EMP); f=g.evaluate("J.etat().m"); ok=e==r['empreinte'] and f['fini']['gagne']; ko+=not ok
        print(id,'identique' if e==r['empreinte'] else 'DIFFERENT','gagne' if f['fini']['gagne'] else 'PERDU')
    print('erreurs',err); b.close(); sys.exit(1 if ko or err else 0)
