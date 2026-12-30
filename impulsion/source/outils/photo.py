import sys,json,subprocess,os
from playwright.sync_api import sync_playwright
# photo.py id t [ref|cristal|defi] [x,y,v] ...
r=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
subprocess.run(['node','-e',"import('esbuild').then(async e=>{const {planck}=await import('%s/outils/planck.mjs');await e.build({entryPoints:['%s/src/index-essai.js'],bundle:true,outfile:'/tmp/essai.js',plugins:[planck],logLevel:'error'})})"%(r,r)],check=True,cwd=r)
open('/tmp/essai.html','w').write('<body style="margin:0"><canvas style="display:block;width:100vw;height:100vh"></canvas><script src="essai.js"></script>')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':450,'height':860}); g.on('console',lambda m:print('C',m.text[:300])); g.on('pageerror',lambda e:print('ERR',e)); g.goto('file:///tmp/essai.html')
    for i,a in enumerate(sys.argv[1:]):
        q=a.split(':'); z=[float(v) for v in q[3].split(',')] if len(q)>3 else None
        print(a,g.evaluate('([a,b,c,d])=>montre(a,b,c,d)',[q[0],float(q[1]),q[2] if len(q)>2 else 'ref',z])); g.screenshot(path=f'/tmp/ph{i}.png')
    b.close()
