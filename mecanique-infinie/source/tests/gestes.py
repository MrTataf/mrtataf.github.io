# python3 tests/gestes.py : glisser une pièce, tirer un rail, relier deux anneaux, comme avec un doigt
from navigateur import *
XY = "([x,y,z])=>{const c=MI.sc.cam,v=c.position.clone().set(x,y,z).project(c);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]}"
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = page(b, 900, 700); g.evaluate("MI.sc.qualite('eco')"); g.click('#menu >> text=Bac à sable'); time.sleep(1.5); g.click('#bcons'); time.sleep(6)
    def tire(a, d, n=8):
        g.mouse.move(*a); g.mouse.down()
        for i in range(1, n + 1): g.mouse.move(a[0] + d[0] * i / n, a[1] + d[1] * i / n); time.sleep(.12)
        g.mouse.up(); time.sleep(.6)
    pos = "(()=>{const q=MI.m.pieces.find(p=>p.t==='ressort');return [q.x,q.z]})()"; a = g.evaluate(pos); s = g.evaluate(XY, [a[0], .5, a[1]]); g.mouse.click(*s); time.sleep(.5); print('choisi', g.evaluate('MI.E.sel')); tire(s, (70, 60)); z = g.evaluate(pos); print('moteur', a, '->', z); assert a != z
    v = g.evaluate("(()=>{const r=MI.m.rails[0],v=MI.m.voies.get('r'+r.id),i=Math.round(v.n*.45)*3;return [v.C[i],v.C[i+1]-.1,v.C[i+2]]})()"); s = g.evaluate(XY, v); g.mouse.click(*s); time.sleep(.5); print('choisi', g.evaluate('MI.E.sel')); tire(s, (60, 60)); print('via', g.evaluate('JSON.stringify(MI.m.rails[0].via)')); assert g.evaluate('MI.m.rails[0].via.length') == 1; cap(g, 'g1')
    g.click('#sel [aria-label=poubelle]'); time.sleep(.6); assert g.evaluate('MI.m.rails.length') == 0; cap(g, 'g2'); g.click('#ports .s'); time.sleep(.3); g.click('#ports .e'); time.sleep(.8); assert g.evaluate('MI.m.rails.length') == 1; cap(g, 'g3'); n = g.evaluate('MI.m.toutes().length'); assert n == 5; print('erreurs', ERR); b.close(); sys.exit(1 if ERR else 0)
