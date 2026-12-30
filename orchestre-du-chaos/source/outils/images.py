# icônes, image de partage et vignette (serveur sur le port 8123)
import os
from playwright.sync_api import sync_playwright
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S=os.path.dirname(R)
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=A); g=b.new_page(viewport={'width':512,'height':512}); g.goto('file://'+R+'/outils/icone.html'); g.screenshot(path=S+'/icon-512.png'); i=Image.open(S+'/icon-512.png').convert('RGB'); i.save(S+'/icon-512.png',optimize=True); i.resize((192,192),3).save(S+'/icon-192.png',optimize=True); m=Image.new('RGB',(512,512),'#5a0918'); m.paste(i.resize((512,512),3)); m.save(S+'/icon-maskable.png',optimize=True)
    for n,w,h,q in (('partage',1200,630,88),('vignette',800,420,86)):
        g=b.new_page(viewport={'width':w,'height':h},locale='fr-FR'); g.goto('http://localhost:8123/orchestre-du-chaos/?essai'); g.wait_for_function('window.J&&J.etat().ecran=="accueil"'); g.add_style_tag(content='#menu,#signe{display:none!important}#accueil{background:linear-gradient(90deg,#12080de0,#12080d00 60%)!important;padding:0!important;justify-content:center!important;align-items:flex-start!important}#logo{padding:0 0 0 3%!important}#logo svg{width:47vw!important}'); g.evaluate("J.app.montrer;Object.defineProperty(J.sc,'marge',{value:[10,20,10,%d],writable:false})"%int(w*.5)); g.wait_for_timeout(1000)
        g.evaluate("(()=>{const o=J.sc.cadrer.bind(J.sc);J.sc.cadrer=(x,y,l,h,d)=>o(0,14.6,9.6,8.6,0)})()"); g.wait_for_timeout(6000); f='/tmp/'+n+'.png'; g.screenshot(path=f); Image.open(f).convert('RGB').save(S+'/partage.jpg' if n=='partage' else os.path.join(os.path.dirname(S),'jeux','orchestre-du-chaos.jpg'),quality=q)
    b.close()
