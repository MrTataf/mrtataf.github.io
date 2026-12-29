"""Joue toute la campagne dans le vrai jeu, dans un vrai navigateur : python3 tests/campagne.py http://localhost:8123/perspective/
Vérifie que chaque niveau se termine, au nombre de gestes prévu, et que le voyageur ne saute jamais à l'écran."""
import sys
from playwright.sync_api import sync_playwright
JS = """i => { const { P, vue, joue } = PERSPECTIVE; joue(i); const pas = 1/60, r = { i, t: 0, saut: 0, ill: 0 }; P.introT = 2.99; P.temps(.02); vue.cadre(); let der = vue.ecran(vue.perso.g.position), az = P.az, n0 = null;
 for (let k = 0; k < 60*240 && !P.fini; k++) { if (!P.occupe() && !P.camAnim) P.joue(); const l = P.pas && P.pas.l.k; P.temps(pas); vue.cadre(); const e = vue.ecran(vue.perso.g.position); if (P.az === az && !P.anims.length) { const d = Math.hypot(e[0]-der[0], e[1]-der[1]) * vue.u; if (d > r.saut) r.saut = d } const n = P.pas && P.pas.l.k ? P.pas : null; if (n && n !== n0) r.ill++; n0 = n; der = e; az = P.az; r.t += pas }
 r.fini = P.fini; r.gestes = P.gestes; return r }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    g = b.new_page(viewport={'width': 390, 'height': 844}); err = []; g.on('pageerror', lambda e: err.append(str(e))); g.goto(sys.argv[1]); g.wait_for_timeout(2500)
    import json, urllib.request, re, os
    s = open(os.path.join(os.path.dirname(__file__), '../src/solutions.js')).read(); ref = {k: int(v) for k, v in re.findall(r'"(\d+-\d+)":\{"gestes":(\d+)', s)}; n = len(ref); mal = 0
    for i in range(n):
        r = g.evaluate(JS, i); k = f'{i//10+1}-{i%10+1}'; ok = r['fini'] and r['gestes'] <= ref[k] and r['saut'] < .16; mal += not ok; print(k, 'OK ' if ok else '!! ', f"{r['t']:.0f}s gestes {r['gestes']}/{ref[k]} illusions {r['ill']} plus grand pas à l'écran {r['saut']:.3f} case")
    print('erreurs', err); print(f'{n-mal}/{n} niveaux joués jusqu’au bout'); b.close(); sys.exit(mal or bool(err))
