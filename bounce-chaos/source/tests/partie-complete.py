# python3 tests/partie-complete.py : une partie entière par les vrais écrans, de Jouer à la victoire (les tirs sont accélérés et le joueur a 60 billes)
import random
from navigateur import *
random.seed(3)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = page(b, d=1); g.click('#menu .gros'); g.click('.carte >> nth=0'); vus = []
    for _ in range(80):
        time.sleep(.35); e = g.evaluate('BC.S.partie.etape'); f = g.evaluate("!document.querySelector('#feuille').hidden"); vus.append((g.evaluate('BC.S.partie.i'), e))
        if e == 'victoire': break
        assert e != 'perdu', vus
        if not f: g.evaluate('''()=>{const V=BC.V,M=V.M;if(!M||M.fini)return;M.reserve=60;let k=0;while(!M.fini&&k++<90){for(let i=0;i<37;i++)M.tic();M.tirer((k*577)%2600-1300);while(M.vol)M.tic();if(M.reserve<3)M.reserve=9}BC.J.evenements(M)}'''); time.sleep(1.2); continue
        if len(vus) % 9 == 5: g.reload(); g.wait_for_function('window.BC'); time.sleep(.6); g.click('#menu .gros'); time.sleep(.5); continue
        L = g.locator('#feuille .carte:not([disabled])'); n = L.count(); (L.nth(random.randrange(n)) if n and e != 'cristal' and not (e == 'marchand' and random.random() < .5) else g.locator('#feuille .gros')).click()
    cap(g, 'victoire'); print(vus[-1], sorted({x[1] for x in vus}), g.evaluate('[BC.S.st.victoires,BC.S.st.parties,JSON.stringify(BC.S.partie.am)]'), ERR); b.close(); assert vus[-1][1] == 'victoire' and not ERR
