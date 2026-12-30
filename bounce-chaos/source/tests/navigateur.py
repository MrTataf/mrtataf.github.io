# python3 tests/navigateur.py : joue dans un vrai Chrome (serveur sur le port 8123 à la racine du dépôt). Captures dans /tmp/n-*.png
import sys, time, base64
from playwright.sync_api import sync_playwright
ERR = []
def page(b, w=390, h=844, d=2):
    c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=d, has_touch=True, is_mobile=w < 600, locale='fr-FR'); g = c.new_page()
    g.on('pageerror', lambda e: ERR.append(str(e))); g.on('console', lambda m: ERR.append(m.text) if m.type == 'error' else None); g.goto('http://localhost:8123/bounce-chaos/'); g.wait_for_function('window.BC'); return g
def cap(g, n): g.screenshot(path=f'/tmp/n-{n}.png')
if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        g = page(b, d=1); time.sleep(6); cap(g, 'accueil')
        g.click('#menu .gros'); time.sleep(.8); cap(g, 'lanceurs'); g.click('.carte >> nth=0'); time.sleep(3); g.touchscreen.tap(290, 330); time.sleep(.6); cap(g, 'visee')
        a = g.evaluate('BC.V.a'); assert a > 50, a; g.click('#btir'); time.sleep(2.5); cap(g, 'vol')
        assert g.evaluate('BC.V.M.tirs') == 1
        # on termine le tableau avec le même moteur, sans attendre
        g.evaluate('''()=>{const V=BC.V;while(V.M.vol)V.M.tic();BC.J.evenements(V.M);V.M.reserve=30;let k=0;while(!V.M.fini&&k++<60){V.M.tirer((k*577)%2400-1200);while(V.M.vol)V.M.tic()}BC.J.evenements(V.M)}'''); time.sleep(3); cap(g, 'choix')
        assert g.locator('.carte').count() == 3; g.click('.carte >> nth=1'); time.sleep(2.5); assert g.evaluate('BC.S.partie.i') == 1; cap(g, 'tableau2')
        # reprise après fermeture
        g.reload(); g.wait_for_function('window.BC'); time.sleep(1); assert g.evaluate('Object.keys(BC.S.partie.am).length') == 1
        for et, n in [('carte', "Object.assign(p,{etape:'choix',i:3,or:60});BC.P.avancer(p)"), ('marchand', "p.shop=BC.P.etal(p);p.etape='marchand'"), ('coffre', "p.shop=BC.P.reliques(p,2,'c');p.etape='coffre'"), ('cristal', "p.shop=BC.P.transformer(p);p.etape='cristal'"), ('atelier', "p.etape='atelier'"), ('perdu', "p.etape='perdu';p.stats.max=84;p.score=128400;p.syn=['orage','titan'];p.am={arc:2,plomb:3,dedouble:1,trounoir:1}")]:
            g.evaluate('()=>{const p=BC.S.partie;' + n + ';BC.J.jouer()}'); time.sleep(.9); cap(g, et)
        g.evaluate('BC.J.accueil()'); g.click('text=Collection'); time.sleep(.6); cap(g, 'collection'); g.click('text=Règles'); time.sleep(.3); g.evaluate('BC.J.accueil()'); g.click('text=Réglages'); time.sleep(.5); cap(g, 'reglages'); g.evaluate('BC.J.accueil()')
        g.click('text=Laboratoire'); time.sleep(.8); cap(g, 'labo'); code = g.evaluate('BC.Labo.coder(BC.S.labo)'); assert g.evaluate('c=>JSON.stringify(BC.Labo.decoder(c))===JSON.stringify(BC.S.labo)', code); assert g.evaluate("BC.Labo.decoder('BC1.zzz')") is None
        g.click('#feuille .gros'); time.sleep(1.5); g.click('#btir'); time.sleep(4); cap(g, 'labo-vol'); g.evaluate('()=>{const M=BC.V.M;while(M.vol)M.tic()}'); time.sleep(2); g.click('#bdroit'); time.sleep(3); cap(g, 'relecture'); g.click('[aria-label="Vidéo"]'); time.sleep(.6); cap(g, 'studio')
        print('IPS', g.evaluate('window.IPS')); print('erreurs', ERR); b.close(); sys.exit(1 if ERR else 0)
