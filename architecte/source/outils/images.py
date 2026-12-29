"""python3 outils/images.py http://localhost:8200/architecte/ : photographie les niveaux, l'icône et l'image de partage depuis le vrai jeu."""
import sys, os, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../')
def im(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 512, 'height': 512}); g.goto(sys.argv[1] + '?sanssw'); g.wait_for_function('window.ARCHITECTE'); g.evaluate("ARCHITECTE.geler(true)")
    L = g.evaluate("ARCHITECTE.NIVEAUX.map(n=>ARCHITECTE.vue.photoNiveau(ARCHITECTE.preparer(n),+n.id[0],ARCHITECTE.pose(n.ref)))"); f = Image.new('RGBA', (1200, 960))
    for i, u in enumerate(L): f.paste(im(u), (i % 5 * 240, i // 5 * 240))
    f.save(S + 'niveaux.webp', quality=82, method=6)
    ICO = """([w,h,x,y,z,v,az,el,id,ref,T])=>{ const A=ARCHITECTE,V=A.vue,n=A.NIVEAUX.find(n=>n.id===id),niv=A.preparer(n),L=A.pose(n[ref]); document.querySelectorAll('.ecran').forEach(e=>e.hidden=true); V.qualite(2); V.utile=[0,0]; V.taille(w,h,2); V.charge(niv,+id[0],{ref:L}); V.construit(L,true); V.lit(A.simuler(niv,L)); for(let s=0;s<T;s+=1/30){V.a(s,1/30);V.avance(1/30)} Object.assign(V.c,{x,y,z,v,az,el}); Object.assign(V.b,V.c); V.bouge=3; V.rend(); return V.r.domElement.toDataURL() }"""
    ic = im(g.evaluate(ICO, [512, 512, 3.55, 1.72, 1.35, 3.0, .75, .5, '1-1', 'ref2', 2.55])).convert('RGB').resize((512, 512), Image.LANCZOS); ic.save(S + 'icon-512.png'); ic.resize((192, 192), Image.LANCZOS).save(S + 'icon-192.png')
    im(g.evaluate(ICO, [512, 512, 3.6, 1.72, 1.35, 4.0, .75, .5, '1-1', 'ref2', 2.55])).convert('RGB').resize((512, 512), Image.LANCZOS).save(S + 'icon-maskable.png')
    g.set_viewport_size({'width': 1200, 'height': 630}); im(g.evaluate(ICO, [1200, 630, 5.9, .6, 4.6, 8.6, .6, .55, '1-10', 'ref', 11.2])).convert('RGB').resize((1200, 630), Image.LANCZOS).save(S + 'fond-partage.png')
    g.set_content(f"<style>body{{margin:0;width:1200px;height:630px;background:url(data:image/png;base64,{base64.b64encode(open(S+'fond-partage.png','rb').read()).decode()})}}svg{{position:absolute;left:60px;top:44px;width:640px;overflow:visible;filter:drop-shadow(0 6px 0 #0006)}}</style>" + g.evaluate("''") + os.popen(f"node -e \"import('{S}source/src/icones.js').then(m=>console.log(m.logo('ARCHITECTE')))\"").read()); g.wait_for_timeout(300); g.screenshot(path=S + 'partage.jpg', type='jpeg', quality=86); os.remove(S + 'fond-partage.png'); b.close()
