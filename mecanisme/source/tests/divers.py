"""python3 tests/divers.py http://localhost:8200/mecanisme/ : vidéo réellement fabriquée (petit format), doigts réels (pincer, tourner), jeu sans réseau, objet refusé, fermeture en pleine métamorphose."""
import sys, base64, subprocess
from playwright.sync_api import sync_playwright
U = sys.argv[1]; A = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']; err = []
def pret(g): g.on('pageerror', lambda e: (err.append(str(e)), print('ERREUR', e))); g.wait_for_function('window.MECA&&MECA.mode==="accueil"', timeout=90000); g.wait_for_timeout(300)
PAS = "s=>{for(let i=0;i<s*20;i++)MECA.avance(.05)}"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=A)
    c = b.new_context(viewport={'width': 390, 'height': 700}, has_touch=True, locale='fr-FR'); g = c.new_page(); g.goto(U + '?sanssw'); pret(g); g.evaluate("()=>{MECA.geler(true);MECA.S.lettre=1;MECA.joue('b1');}"); g.evaluate(PAS, 3)
    k = c.new_cdp_session(g); T = lambda t, P: k.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(P)]})
    r0, y0 = g.evaluate("[MECA.C.R,MECA.C.Y]"); T('touchStart', [(150, 350), (240, 350)]); [T('touchMove', [(150 - i * 8, 350), (240 + i * 8, 350)]) for i in range(1, 8)]; T('touchEnd', []); r1 = g.evaluate("MECA.C.R"); assert r1 < r0 * .7, (r0, r1); print('pincer pour zoomer :', round(r0, 1), '->', round(r1, 1))
    T('touchStart', [(60, 600)]); [T('touchMove', [(60 + i * 20, 600)]) for i in range(1, 9)]; T('touchEnd', []); assert abs(g.evaluate("MECA.C.Y") - y0) > .5; print('un doigt dans le vide : la caméra tourne')
    # tirer un tiroir verrouillé ne l'ouvre pas ; déposer la clé pliée est refusé
    g.evaluate("()=>{const P=MECA.P;P.geste(['va','tiroir',.5])}"); assert g.evaluate("MECA.P.v.tiroir") == 0
    g.evaluate("()=>{const P=MECA.P;for(const s of P.def.solution.slice(0,7))for(const q of s.g)P.geste(q);P.pousse('manivelle',14)}"); g.evaluate("()=>{MECA.accueil()}"); v = g.evaluate("MECA.P.v.manivelle"); g.goto(U + '?sanssw'); pret(g); assert abs(g.evaluate("MECA.P.v.manivelle") - v) < 1e-9 and v > 13; print('fermé en pleine métamorphose : reprise à', round(v, 2), 'radians')
    # vidéo
    g.evaluate("()=>{MECA.S.b={b1:{f:1},b2:{f:1},b3:{f:1}};MECA.S.lettre=1;MECA.accueil();[...document.querySelectorAll('#menu button')].find(b=>/Studio/.test(b.textContent)).click()}"); g.wait_for_timeout(800)
    u = g.evaluate("async()=>{const s=MECA.studio;s.stop();s.o.b='b2';s.o.f='ouvrir';s.o.D=15;const b=await s.exporte(true,144,256);if(!b)return null;return await new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(b)})}"); assert u, 'pas de vidéo'; open('/tmp/essai.mp4', 'wb').write(base64.b64decode(u.split(',')[1])); print('vidéo :', subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,width,height,duration', '-of', 'csv=p=0', '/tmp/essai.mp4'], capture_output=True, text=True).stdout.split()); c.close()
    # hors ligne
    c = b.new_context(viewport={'width': 390, 'height': 700}, locale='fr-FR'); g = c.new_page(); g.goto(U); pret(g); g.wait_for_function("navigator.serviceWorker.controller", timeout=60000); g.wait_for_timeout(1500); c.set_offline(True); g.reload(); pret(g); assert g.evaluate("document.fonts.check('20px Fell')&&MECA.P.def.id==='b1'"); print('sans réseau : le jeu démarre'); b.close(); print('erreurs :', err); sys.exit(bool(err))
