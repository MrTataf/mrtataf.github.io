# python3 tests/navigateur.py : joue dans un vrai Chrome (serveur sur le port 8123 à la racine du dépôt). Captures dans /tmp/n-*.png
import sys, time
from playwright.sync_api import sync_playwright
ERR = []
def page(b, w=390, h=844, d=1):
    c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=d, has_touch=True, is_mobile=w < 600, locale='fr-FR'); g = c.new_page()
    g.on('pageerror', lambda e: ERR.append(str(e))); g.on('console', lambda m: ERR.append(m.text) if m.type == 'error' and '404' not in m.text else None); g.goto('http://localhost:8123/mecanique-infinie/'); g.wait_for_function('window.MI', timeout=60000); return g
def cap(g, n): g.screenshot(path=f'/tmp/n-{n}.png')
if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        g = page(b); g.evaluate("MI.sc.qualite('eco')"); time.sleep(4); cap(g, 'accueil'); g.click('#menu .gros >> nth=0'); time.sleep(3); cap(g, 'atelier')
        # l'atelier tourne et paie : on avance avec le même moteur, sans attendre
        g.evaluate('()=>{for(let i=0;i<40;i++){MI.m.avancer(240)}}'); time.sleep(2); assert g.evaluate('MI.A.cr') > 22, g.evaluate('MI.A.cr'); assert g.evaluate('MI.m.cycles') >= 2; cap(g, 'cycles'); assert 'fini' in g.get_attribute('#cmd', 'class'); g.click('#cmd', force=True); assert g.evaluate('MI.A.nc') == 1
        g.evaluate('MI.A.cr=9000'); g.click('#bbille'); assert g.evaluate('MI.m.toutes().length') == 2
        g.click('#brec'); time.sleep(.5); cap(g, 'inventions')
        for k in ['Rail de laiton', 'Pales et lames', 'Table plus grande', 'Ascenseurs plus hauts', 'Aiguillages', 'Entonnoir']: g.click(f'.inv button:has-text("{k}") >> nth=0')
        g.click('#fferme'); g.click('#bcons'); time.sleep(1.5); cap(g, 'chantier'); g.click('.pc:has-text("Carillon")'); time.sleep(1.5); assert g.evaluate('MI.m.pieces.length') == 3 and g.evaluate('MI.m.rails.length') == 2; cap(g, 'carillon')
        g.click('#sel [aria-label="Hauteur +"]'); time.sleep(.5)
        id = g.evaluate("MI.m.pieces.find(p=>p.t==='godets').id"); g.evaluate("i=>{MI.E.sel={p:i};MI.apres()}", id); g.click('#sel [aria-label="Hauteur +"]'); g.click('#sel [aria-label="Hauteur +"]'); time.sleep(.5); assert g.evaluate("MI.m.pieces.find(p=>p.t==='godets').h") >= 4, 'hauteur'
        g.click('#onglets >> text=Circulation'); g.click('.pc:has-text("Aiguillage")'); time.sleep(1.5); cap(g, 'aiguillage'); n = g.evaluate('MI.m.rails.length'); g.click('#sel >> text=Relier'); time.sleep(1.5); cap(g, 'relie'); print('rails', n, '->', g.evaluate('MI.m.rails.length'), g.evaluate("MI.m.libres('s').length"))
        g.click('#onglets >> text=Mécanismes'); g.click('.pc:has-text("Cascade")'); time.sleep(1); g.click('#bann'); time.sleep(.6); g.click('#bref'); time.sleep(.8); g.click('#bfini'); g.evaluate('()=>{for(let i=0;i<12;i++)MI.m.ajouter("verre",["rouge","bleu","vert","ambre"][i%4],i%5);MI.m.avancer(240*60)}'); time.sleep(2.5); cap(g, 'machine'); g.click('#btab'); time.sleep(.7); cap(g, 'tableau'); g.click('#fcorps >> text=Voir le flux'); time.sleep(1.5); cap(g, 'flux')
        nb = g.evaluate('MI.m.toutes().length'); g.click('#bmenu'); time.sleep(1); g.reload(); g.wait_for_function('window.MI'); g.evaluate("MI.sc.qualite('eco')"); g.click('#menu .gros >> nth=0'); time.sleep(1.5); assert g.evaluate('MI.m.toutes().length') == nb; cap(g, 'reprise')
        g.click('#boeil'); time.sleep(1.5); cap(g, 'contemple')
        for k in ['Suivre', 'Sur la bille', 'Détails', 'Nuit']: g.evaluate("k=>[...document.querySelectorAll('#cbar button')].find(b=>b.textContent===k).click()", k); time.sleep(1.8); cap(g, 'c-' + k.replace(' ', '')[:6])
        g.keyboard.press('Escape'); g.click('#bmenu'); g.click('#menu >> text=Bac à sable'); time.sleep(1.5); g.click('#bopt'); time.sleep(.5); cap(g, 'options'); g.click('#fcorps >> text=Le Bijou'); g.click('#fferme'); time.sleep(2); cap(g, 'bac'); print('erreurs', ERR)
        q = page(b, 844, 390); q.evaluate("MI.sc.qualite('eco')"); time.sleep(2); cap(q, 'paysage'); q.click('#menu .gros >> nth=0'); time.sleep(1); q.click('#bcons'); time.sleep(1.5); cap(q, 'paysage2'); b.close(); sys.exit(1 if ERR else 0)
