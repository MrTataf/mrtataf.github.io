# Joue toute la campagne dans le vrai jeu (navigateur), en accéléré, avec les solutions de référence. Usage : python3 tests/campagne.py http://localhost:8123/echo/
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':390,'height':700}); err=[]
    pg.on('pageerror',lambda e:err.append(str(e))); pg.add_init_script("let v=0;window.requestAnimationFrame=f=>setTimeout(()=>f(v+=95),1)")
    pg.goto(sys.argv[1]+'index.html#test'); pg.wait_for_function('window.ECHO&&!document.querySelector("#accueil").hidden',timeout=60000)
    r=pg.evaluate("""async()=>{const E=ECHO;E.Sc.image=()=>{};E.E.r.qualite=0;E.Sc.qualite(0);const at=ms=>new Promise(r=>setTimeout(r,ms)),o=[];for(let i=1;i<11;i++)E.E.vu['r'+i]=1;
     const dec=t=>t.split('|').map(r=>[...r.replace(/(\\d)x(\\d+)\\./g,(m,c,n)=>c.repeat(+n))].map(Number));
     for(const L of E.NIVEAUX){await E.lance(L);const j=E.J;j.auto=dec(E.SOL[L.id].s);let g=0;while(!E.E.n[L.id]&&g++<4000){const n=j.P.echos.length;if(j.phase==='pret')document.querySelector('#bboucle').click();else if(j.phase==='joue'&&n<j.auto.length-1&&j.P.rec.length>=j.auto[n].length)document.querySelector('#bboucle').click();await at(2)}o.push(L.id+':'+(E.E.n[L.id]||'ECHEC'));}return o}""")
    print(' '.join(r)); print('erreurs :',err); ko=[x for x in r if 'ECHEC' in x]; print(len(r)-len(ko),'/',len(r)); b.close(); sys.exit(1 if ko or err else 0)
