"""Photos du banc d'essai : python3 tests/photo.py nom '{"h":18,"a":.3}' [nom2 ...]"""
import sys, json, base64, time, os
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)) + '/../src/'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files']); g = b.new_page(viewport={'width': 800, 'height': 1000}); n = [0]
    def m(x):
        if n[0] < 6 and 'GPU stall' not in x.text: print(x.type, x.text[:1500]); n[0] += 1
    g.on('console', m); g.on('pageerror', lambda e: print('ERR', str(e)[:800])); g.goto('file://' + D + 'labo.html'); g.wait_for_function('window.pret', timeout=120000)
    for i in range(1, len(sys.argv), 2):
        t = time.time(); u = g.evaluate('o=>photo(o)', json.loads(sys.argv[i + 1])); open(f'/tmp/{sys.argv[i]}.png', 'wb').write(base64.b64decode(u.split(',')[1])); print(sys.argv[i], round(time.time() - t, 1), 's', g.evaluate('info()'))
    b.close()
