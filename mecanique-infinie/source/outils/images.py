# python3 outils/images.py [icones|clip] : icônes, image de partage, vidéo de la page des jeux (serveur sur le port 8123)
import base64, io, os, subprocess, sys, time
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = '/tmp/planche'; os.makedirs(T + '/f', exist_ok=True); quoi = sys.argv[1] if len(sys.argv) > 1 else 'icones'
subprocess.run(['npx', 'esbuild', R + '/src/planche.js', '--bundle', '--outfile=' + T + '/p.js', '--log-level=error'], cwd=R, check=True); open(T + '/index.html', 'w').write('<body style="margin:0"><canvas></canvas><script src="p.js"></script>')
im = lambda u: base64.b64decode(u.split(',')[1])
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 600, 'height': 750}); g.on('pageerror', lambda e: print('ERR', e)); g.goto('file://' + T + '/index.html')
    if quoi == 'icones':
        i = Image.open(io.BytesIO(im(g.evaluate('icone(2.05)')))).convert('RGB'); i.resize((512, 512), 1).save(R + '/../icon-512.png', optimize=True); i.resize((192, 192), 1).save(R + '/../icon-192.png', optimize=True); g.reload(); Image.open(io.BytesIO(im(g.evaluate('icone(2.7)')))).convert('RGB').resize((512, 512), 1).save(R + '/../icon-maskable.png', optimize=True)
        g = b.new_page(viewport={'width': 1200, 'height': 630}, locale='fr-FR'); g.goto('http://localhost:8123/mecanique-infinie/'); g.wait_for_function('window.MI'); g.evaluate("()=>{MI.E.film=true;MI.sc.qualite('cine');for(const q of ['#menu','#signe'])document.querySelector(q).style.display='none';const a=document.querySelector('#accueil');a.style.cssText='align-items:flex-start;justify-content:center;padding:0 0 0 60px;background:linear-gradient(90deg,rgba(14,6,3,.75),transparent 60%)';document.querySelector('h1').style.cssText='flex-direction:column;font-size:74px;animation:none';document.querySelector('#ombre').style.opacity=.5;MI.m.avancer(9000);const c=MI.sc;c.cadrer(MI.m);c.but.d*=.8;c.but.th=.75;c.but.ph=1.25;c.sauter();c.cam.setViewOffset(1200,630,-290,10,1200,630);const f=c.placer.bind(c);c.placer=d=>{f(d);c.cam.setViewOffset(1200,630,-290,10,1200,630)};c.temps+=9;c.rendre(0,MI.m)}"); g.wait_for_timeout(2600); g.evaluate('MI.sc.rendre(0,MI.m)'); g.screenshot(path=R + '/../partage.jpg', type='jpeg', quality=88)
        J = Image.open(R + '/../partage.jpg'); J.resize((800, 420), 1).save(R + '/../../jeux/mecanique-infinie.jpg', quality=86)
    else:
        F, N = 24, 254; P = [[0, {'th': .75, 'k': .78, 'ph': 1.24, 'auto': .2}], [4, {'mode': 'suivre', 'd': 2.7, 'ph': 1.1, 'th': 2.2, 'n': 0}], [7.5, {'th': 1.7, 'k': .8, 'ph': 1.2, 'auto': .22}]]
        for i in range(N): open(f'{T}/f/{i:04d}.jpg', 'wb').write(im(g.evaluate('([i,F,P])=>clip(i,F,P)', [i, F, P])))
        D = R + '/../../jeux/mecanique-infinie'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(F), '-i', T + '/f/%04d.jpg', '-c:v', 'libx264', '-crf', '31', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', D + '.mp4'], check=True); Image.open(T + '/f/0000.jpg').save(D + '-film.jpg', quality=84); print(os.path.getsize(D + '.mp4') // 1024, 'Ko')
    b.close()
