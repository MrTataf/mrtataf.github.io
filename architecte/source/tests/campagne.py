"""Joue toute la campagne dans le vrai jeu, au doigt : python3 tests/campagne.py http://localhost:8200/architecte/ [niveau]
Chaque pièce de référence est réellement glissée depuis sa case jusqu'à son emplacement, tournée si besoin, puis l'expédition est lancée."""
import sys, json
from playwright.sync_api import sync_playwright
URL = sys.argv[1]; SEUL = sys.argv[2] if len(sys.argv) > 2 else None
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, locale='fr-FR'); g = c.new_page(); err = []; g.on('pageerror', lambda e: err.append(str(e)))
    g.goto(URL + '?sanssw'); g.wait_for_function('window.ARCHITECTE'); g.evaluate("ARCHITECTE.vue.qualite(0); ARCHITECTE.S.o.reduit=1"); cdp = c.new_cdp_session(g); mal = 0
    def doigt(t, x, y): cdp.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [] if t == 'touchEnd' else [{'x': x, 'y': y}]})
    ids = [n for n in g.evaluate("ARCHITECTE.NIVEAUX.map(n=>n.id)") if not SEUL or n == SEUL]
    for i in ids:
        g.evaluate("async i=>{ const A=ARCHITECTE; delete A.S.n[i]; await A.jouerNiveau(i); A.geler(true); const v=A.vue; for(let k=0;k<200;k++) v.avance(.05); v.placeCam() }", i); note = ''
        for k in range(g.evaluate("ARCHITECTE.P.n.ref.length")):
            r = g.evaluate("""k=>{ const A=ARCHITECTE,P=A.P,q=A.pose(P.n.ref)[k],s=P.stock.find(s=>s.t===q.t); s.el.scrollIntoView({inline:'center'}); const b=s.el.getBoundingClientRect(), L=P.candidats(s), S=p=>P.cases(p), m=L.find(p=>S(p)===S(q)&&p.r===q.r)||L.find(p=>S(p)===S(q)); if(!m) return null; A.vue.placeCam(); const e=A.vue.ecran(...m.c); window.CIBLE=q; return {x:b.x+b.width/2,y:b.y+b.height/2,cx:e[0],cy:e[1]+74} }""", k)
            if not r: note += f' pièce {k} introuvable'; break
            doigt('touchStart', r['x'], r['y']); g.wait_for_timeout(20)
            for u in range(1, 9): doigt('touchMove', r['x'] + (r['cx'] - r['x']) * u / 8, r['y'] + (r['cy'] - r['y']) * u / 8); g.wait_for_timeout(12)
            doigt('touchEnd', 0, 0); g.wait_for_timeout(30)
            ok = "()=>{ const P=ARCHITECTE.P,q=CIBLE; return P.L.some(p=>p.t===q.t&&P.cases(p)===P.cases(q)&&(p.r===q.r||!['rampe','escalier','accordeon','panneau','jambe','vermoulu','echelle'].includes(p.t))) }"
            for n in range(9):
                if g.evaluate(ok): break
                if n == 8 or g.evaluate("ARCHITECTE.P.sel===null||document.querySelector('#ptourne').hidden"):
                    if g.evaluate("()=>{ const P=ARCHITECTE.P; const p=P.L.at(-1); if(!p) return true; P.selection(p); return document.querySelector('#ptourne').hidden }"): break
                g.evaluate("document.querySelector('#ptourne').click()"); note += '↻'
            if not g.evaluate(ok): note += f" pièce {k} mal posée " + json.dumps(g.evaluate("[ARCHITECTE.P.L.at(-1),CIBLE]"))
        r = g.evaluate("""()=>{ const A=ARCHITECTE,P=A.P; document.querySelector('#bgo').click(); let n=0,saut=0; const pos=A.vue.persos.map(q=>q.g.position.clone()); while(!P.fini&&n<60*200){ P.image(1/60); if(P.fini) break; A.vue.avance(1/60); A.vue.persos.forEach((q,i)=>{ const d=q.g.position.distanceTo(pos[i]); if(q.g.visible&&n>2) saut=Math.max(saut,d); pos[i].copy(q.g.position) }); n++ } return {ok:P.R&&P.R.fin.ok,fini:P.fini,s:n/60,saut,e:A.S.n[P.id].e,msg:document.querySelector('#msg').textContent} }"""); bon = r['ok'] and r['fini'] and r['saut'] < .2; mal += not bon
        print(i.ljust(5), 'OK' if bon else '!!', f"{r['s']:.0f} s, étoiles {''.join(map(str, r['e'] or []))}, plus grand pas {r['saut']:.2f}", note, '' if bon else r)
    print('erreurs', err); print(f'{len(ids) - mal}/{len(ids)} niveaux joués au doigt jusqu’au bout'); b.close(); sys.exit(1 if mal or err else 0)
