"""python3 outils/vitrine.py http://localhost:8200/architecte/ : vignette et petit film pour la page des jeux."""
import sys, os, base64, subprocess, tempfile
from playwright.sync_api import sync_playwright
J = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../jeux/'); d = tempfile.mkdtemp()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 600, 'height': 750}); g.goto(sys.argv[1] + '?sanssw'); g.wait_for_function('window.ARCHITECTE'); g.evaluate("ARCHITECTE.geler(true)")
    g.evaluate("""()=>{ const A=ARCHITECTE,V=A.vue,n=A.NIVEAUX.find(n=>n.id==='1-9'),niv=A.preparer(n),L=A.pose(n.ref2); V.utile=[.05,.05]; V.taille(600,750,1); V.charge(niv,1,{ref:L}); V.construit(L,true); V.lit(A.simuler(niv,L)); window.T=0; for(;T<1.2;T+=1/24){V.a(T,1/24);V.avance(1/24)} V.b.v=V.c.v=V.vMin*.92; V.b.y-=.2; V.c.az=V.b.az=V.b.az-.25; window.img=()=>{ T+=1/24; if(T<V.dureeT) V.a(T,1/24); else if(!V.finT){V.a(V.dureeT,1/24);V.finit();V.confettis(.5,4.4,.5,40)} V.b.az+=.0022; V.avance(1/24); V.rend(); return V.r.domElement.toDataURL('image/jpeg',.93) } }""")
    for i in range(276): open(f'{d}/{i:04}.jpg', 'wb').write(base64.b64decode(g.evaluate('img()').split(',')[1]))
    b.close()
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-r', '24', '-i', f'{d}/%04d.jpg', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '27', '-preset', 'slow', '-movflags', '+faststart', J + 'architecte.mp4'], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{d}/0150.jpg', '-q:v', '5', J + 'architecte-film.jpg'], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', J + '../architecte/partage.jpg', '-vf', 'scale=800:420', '-q:v', '5', J + 'architecte.jpg'], check=True)
