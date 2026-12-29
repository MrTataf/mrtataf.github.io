"""Vignettes des mondes, icônes et image de partage : de vraies captures du jeu. Lancer `npx vite preview --port 4173` avant."""
import sys,io;sys.path.insert(0,'/tmp')
from playwright.sync_api import sync_playwright
from PIL import Image
L=['1-2','2-2','3-2','4-2','5-2','6-2','7-2','8-3','9-3','10-3']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def snap(w,h,js,wait=60,sc=1):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=sc); pg=c.new_page(); pg.goto('http://localhost:4173/?atelier'); pg.wait_for_function('window.app'); pg.wait_for_timeout(400); out=[]
        for j in (js if isinstance(js,list) else [js]):
            pg.evaluate(j); pg.evaluate("n=>{for(let i=0;i<n;i++)app.stage.tick(.05)}",wait); pg.evaluate("document.getElementById('ui').style.display='none'"); pg.wait_for_timeout(250); out.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'))
        c.close(); return out
    J=["()=>{const a=app;a.start(a.levels().find(x=>x.id==='%s'),'mine');a.stage.inset={top:%d,bottom:%d};a.stage.frame();a.stage.frame=()=>{};%s}"%(i,-40,-120,'') for i in L]
    for k,j in enumerate(J): snap(720,420,j)[0].save(f'public/mondes/{k+1}.webp',quality=82,method=6)
    hero="()=>{const a=app;a.stage.inset={top:0,bottom:0};a.stage.setLook&&a.looks();a.stage.inset={top:0,bottom:0};const s=a.stage;s.cam.fov=24;s.frame();const f=s.frame;s.camBase.multiplyScalar(%s);s.camBase.y*=.5;s.cam.setViewOffset(512,512,0,-46,512,512);s.hero.turn(2)}"
    ic=snap(512,512,hero%'.5')[0]; ic.save('public/icon-512.png'); ic.resize((192,192),3).save('public/icon-192.png'); snap(512,512,hero%'.66')[0].save('public/icon-maskable.png')
    b.close()
