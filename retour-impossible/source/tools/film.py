"""Petit film de la page des jeux : courtes scènes hors campagne, image par image. Demande `npx vite preview --port 4173` et /tmp/demo.json."""
import json,os,shutil,subprocess
from playwright.sync_api import sync_playwright
D=json.load(open('/tmp/demo.json')); O='/tmp/film'; shutil.rmtree(O,ignore_errors=True); os.makedirs(O); n=0
#  (démo, coups joués d'avance, images d'installation, images entre deux coups, images de fin)
S=[(1,0,20,4,14),(7,4,6,4,10),(9,5,6,4,10),(10,0,16,4,16)]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':600,'height':750}); g.goto('http://localhost:4173/?atelier'); g.wait_for_function('window.app'); g.wait_for_timeout(500)
    g.evaluate("()=>{app.tick=()=>{};app.victory=()=>{};document.getElementById('ui').style.opacity=0}")
    def shot(k):
        global n
        for _ in range(k): g.evaluate("()=>{app.stage.tick(.05)}"); g.screenshot(path=f'{O}/{n:04d}.jpg',type='jpeg',quality=95); n+=1
    for d,pre,a,e,z in S:
        m=D[d-1]['moves']; g.evaluate("([r,w])=>{app.start({v:1,id:'m-x',name:' ',world:w,rows:r},'shared');app.stage.inset={top:40,bottom:40};app.stage.frame()}",[D[d-1]['rows'],d])
        if pre:
            g.evaluate("m=>{const s=app.stage,r=s.r.render;s.r.render=()=>{};for(let i=0;i<40;i++)s.tick(.05);for(const d of m){app.go(d);for(let i=0;i<10;i++)s.tick(.05)}s.r.render=r}",m[:pre])
        shot(a)
        for x in m[pre:]:
            g.evaluate("d=>{const s=app.stage;app.go(d)}",x); shot(e)
            while g.evaluate("app.stage.busy"): shot(1)
        shot(z)
    b.close()
print(n,'images',n/20,'s')
subprocess.run(f"ffmpeg -y -v error -framerate 20 -i {O}/%04d.jpg -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 27 -preset veryslow -movflags +faststart /tmp/retour-impossible.mp4",shell=True,check=True)
