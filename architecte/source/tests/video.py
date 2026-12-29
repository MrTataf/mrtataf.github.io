"""Fabrique une vraie vidéo dans le navigateur : python3 tests/video.py http://localhost:8200/architecte/ 1-5 pont 15 1 /tmp/film.mp4"""
import sys, base64, time
from playwright.sync_api import sync_playwright
u, niv, fmt, D, rate, out = sys.argv[1:7]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 390, 'height': 844}); g.on('pageerror', lambda e: print('ERR', e)); g.on('console', lambda m: print(m.text[:300]) if m.type == 'error' and '404' not in m.text else None)
    g.goto(u + '?sanssw'); g.wait_for_function('window.ARCHITECTE'); g.evaluate("([k,f,D,r])=>{const A=ARCHITECTE;for(const n of A.NIVEAUX)A.S.n[n.id]={e:[1,1,1],sol:A.pose(n.ref)};A.vue.qualite(0);A.S.film={fmt:f,D:+D,rate:+r};A.ecranStudio(k)}", [niv, fmt, D, rate]); g.wait_for_timeout(1500); t = time.time(); g.click('#fcorps .grand'); g.wait_for_function('window.VIDEO', timeout=580000)
    print(round(time.time() - t), 's'); d = g.evaluate("async()=>{const a=new Uint8Array(await VIDEO.arrayBuffer());let s='';for(let i=0;i<a.length;i+=30000)s+=String.fromCharCode(...a.subarray(i,i+30000));return btoa(s)}"); open(out, 'wb').write(base64.b64decode(d)); g.wait_for_timeout(500); g.screenshot(path=out + '.png'); b.close()
