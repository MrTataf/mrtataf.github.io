"""python3 outils/labo.py sortie.png boite vue w h '{"v":{},"o":{}}' … : photographie un modèle dans un état donné."""
import sys, json, base64, subprocess, os
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
subprocess.run(['npx', 'esbuild', 'src/labo.js', '--bundle', '--outfile=/tmp/labo/labo.js', '--log-level=error'], cwd=R, check=True)
open('/tmp/labo/index.html', 'w').write('<body style="margin:0"><canvas></canvas><script src="labo.js"></script>')
J = json.loads(sys.argv[1])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files']); g = b.new_page(viewport={'width': 1000, 'height': 1000}); g.on('console', lambda m: print('>', m.text[:900]) if m.type in ('error', 'warning') and 'GPU stall' not in m.text else None); g.on('pageerror', lambda e: print('ERREUR', e, e.stack[:600])); g.goto('file:///tmp/labo/index.html')
    for j in J:
        r = g.evaluate("([n,v,vue,w,h,o])=>{ const x=labo(n,v,vue,w,h,o); return [x,document.querySelector('canvas').toDataURL('image/png')] }", [j['b'], j.get('v', {}), j['vue'], j.get('w', 540), j.get('h', 720), j.get('o', {})]); print(j['f'], r[0]); open(j['f'], 'wb').write(base64.b64decode(r[1].split(',')[1]))
    b.close()
