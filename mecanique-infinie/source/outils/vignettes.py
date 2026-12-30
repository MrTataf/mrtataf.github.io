# python3 outils/vignettes.py : dessine vignettes.webp (toutes les pièces) à partir des vrais modèles
import base64, io, json, os, subprocess
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = '/tmp/planche'; os.makedirs(T, exist_ok=True)
subprocess.run(['npx', 'esbuild', R + '/src/planche.js', '--bundle', '--outfile=' + T + '/p.js', '--log-level=error'], cwd=R, check=True)
open(T + '/index.html', 'w').write('<body style="margin:0;background:#3a2012"><canvas style="width:360px;height:360px;display:block"></canvas><script src="p.js"></script>')
K = subprocess.run(['node', '-e', "import('" + R + "/src/pieces.js').then(m=>console.log(JSON.stringify([...Object.keys(m.PIECES),'bois','laiton','verre','acier'])))"], capture_output=True, text=True).stdout
K = json.loads(K); P = Image.new('RGB', (6 * 180, 5 * 180), '#3a2012')
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 360, 'height': 360}); g.on('pageerror', lambda e: print('ERR', e)); g.goto('file://' + T + '/index.html')
    for i, k in enumerate(K):
        g.evaluate('k=>vignette(k)', k); P.paste(Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((180, 180), Image.LANCZOS), (i % 6 * 180, i // 6 * 180))
    b.close()
P.save(R + '/../vignettes.webp', quality=82); print(len(K), os.path.getsize(R + '/../vignettes.webp') // 1024, 'Ko')
