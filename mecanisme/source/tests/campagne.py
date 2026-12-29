"""python3 tests/campagne.py http://localhost:8200/mecanisme/ : joue les boîtes au doigt (souris) dans un vrai navigateur, ferme et rouvre la page en route, vérifie la reprise exacte."""
import sys, json
from playwright.sync_api import sync_playwright
U = sys.argv[1] + '?sanssw'; W, H = (int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else '390x844').split('x')); PH = sys.argv[3] if len(sys.argv) > 3 else None; DEP = int(sys.argv[4]) if len(sys.argv) > 4 else 0; err = []; n = [0]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); c = b.new_context(viewport={'width': W, 'height': H}, locale='fr-FR'); g = c.new_page(); g.on('pageerror', lambda e: (err.append(str(e)), print('ERREUR', e, (e.stack or '')[:600])))
    def va(): g.goto(U); g.wait_for_function('window.MECA&&MECA.mode==="accueil"', timeout=90000); g.wait_for_timeout(400); g.evaluate("MECA.geler(true);MECA.S.o.musique=0")
    def passe(s=3): g.evaluate("s=>{for(let i=0;i<s*20;i++)MECA.avance(.05);MECA.dessine()}", s)
    def photo(t):
        if PH: n[0] += 1; g.evaluate("MECA.dessine()"); g.screenshot(path=f'{PH}/{n[0]:02}-{t}.png')
    def glisse(L):
        g.mouse.move(*L[0]); g.mouse.down()
        for q in L[1:]: g.mouse.move(*q); g.evaluate("MECA.avance(.016)")
        g.mouse.up(); passe(.5)
    def geste(x):
        k = x[1]; dans = g.evaluate("k=>MECA.P.def.pieces[k]?.dans||null", k)
        if x[0] == 'unit' or dans:
            it = dans or x[1]
            if g.evaluate("MECA.dans?.k") != it: g.click(f'#sac button[aria-label="{it}"]'); passe(1.2)
        elif g.evaluate("!!MECA.dans"): g.click('#bferme'); passe(.5)
        if x[0] == 'unit':
            r = g.locator(f'#sac button[aria-label="{x[2]}"]').bounding_box(); g.mouse.move(r['x'] + 39, r['y'] + 39); g.mouse.down(); g.mouse.move(W / 2, H * .6, steps=4); g.mouse.move(W / 2, H * .45, steps=3); g.mouse.up(); passe(1); return
        if not dans:
            v = g.evaluate("x=>{const P=MECA.P,d=P.def;return x[0]==='pose'?d.places[x[2]].vue:d.pieces[x[1]]?.vue||P.suivante()?.vue||(P.def.solution.find(s=>s.g.some(q=>q.join()===x.join()))||{}).vue}", x)
            v = None if x[0] == 'prend' and g.evaluate("/T$|^tiroir$/.test(MECA.C.vue)") else v
            if v: g.evaluate("v=>MECA.focus(v==='large'&&Object.keys(MECA.P.a).some(k=>(MECA.P.def.actes[k].tension||0)>1)?'fin':v)", v); passe(2.5)
        if x[0] == 'pose':
            r = g.locator(f'#sac button[aria-label="{k}"]').bounding_box(); a = g.evaluate("l=>{const w=MECA.m.places[l].n.getWorldPosition(new MECA.T.Vector3);return MECA.ecr(w,MECA.R.cam)}", x[2]); g.mouse.move(r['x'] + 39, r['y'] + 39); g.mouse.down(); g.mouse.move(W / 2, H * .6, steps=4); g.mouse.move(a[0], a[1] + 28, steps=5); g.mouse.up(); passe(1); return
        if x[0] == 'prend':
            q = g.evaluate("k=>MECA.essai.point(k)", k); assert q, f'{k} introuvable à l’écran'; g.mouse.click(*q); passe(1); return
        al = {'gA': 'n1', 'gB': 'n2'}.get(k, k); but = x[2]; ap = g.evaluate("k=>!!MECA.P.def.pieces[k].appuie", k)
        for essai in range(14):
            q = g.evaluate("([k,d])=>MECA.essai.point(k,d)", [al, bool(dans)]); assert q, f'{k} introuvable à l’écran'
            if ap: g.mouse.move(*q); g.mouse.down(); passe(.4); g.mouse.up(); passe(1); return
            if g.evaluate("k=>!!MECA.P.def.pieces[k].ample", k):
                g.mouse.move(*q); g.mouse.down(); z = g.evaluate("([k,p])=>MECA.essai.chemin(k,p,MECA.P.val(k)+.6)", [al, q]); [g.mouse.move(*w) for w in z]
                for _ in range(260):
                    r = g.evaluate("()=>{MECA.avance(.016);return MECA.P.a.eclos||MECA.P.a.lanterne||MECA.P.a.longuevue?null:MECA.essai.suis(.16)}")
                    if not r: break
                    g.mouse.move(*r)
                g.mouse.up(); passe(.5); assert g.evaluate("([k,b])=>MECA.P.egal(k,b)", [k, but]), g.evaluate("k=>k+' '+MECA.P.val(k)", k); return
            glisse(g.evaluate("([k,p,b,d])=>{const P=MECA.P;const v=P.val(k),mx=P.def.pieces[k].max;if(mx>7)b=Math.min(b,v+5.2);return MECA.essai.chemin(k,p,b,d)}", [al, q, but, bool(dans)]))
            if g.evaluate("([k,b])=>MECA.P.egal(k,b)||Object.keys(MECA.P.a).length!==(window.na||0)&&!MECA.P.libre(k)", [k, but]): passe(.4); return
        raise AssertionError(f'{k} : but non atteint, {g.evaluate("k=>MECA.P.val(k)", k)} au lieu de {but}')
    va(); photo('accueil'); g.click('#menu .grand'); passe(.5); photo('lettre'); g.click('#lettre .pr'); passe(3); t = 0
    if DEP: g.evaluate("d=>{const S=MECA.S;S.b.b1={f:1};if(d>1)S.b.b2={f:1};MECA.joue('b'+(d+1))}", DEP); passe(3)
    for i, bo in enumerate(['b1', 'b2', 'b3'][DEP:]):
        assert g.evaluate("MECA.B") == bo; photo(bo)
        for x in g.evaluate("MECA.P.def.secretG"): geste(x)
        g.wait_for_timeout(700); photo(bo + '-secret'); g.click('#lettre button'); passe(.5)
        for _ in range(14):
            s = g.evaluate("(()=>{const s=MECA.P.suivante();return s?{id:s.id}:null})()")
            if not s: break
            L = g.evaluate("(()=>{const P=MECA.P;return P.gestesDe(P.suivante())})()")
            for x in L:
                if x[0] == 'va' and g.evaluate('x=>MECA.P.egal(x[1],x[2])', x): continue
                geste(x); t += 1
            passe(6); photo(f'{bo}-{s["id"]}'); print(bo, s['id'], 'ok', flush=True)
            if s['id'] in ('serrure', 'tiges', 'curseur', 'carre'):
                av = g.evaluate("JSON.stringify([MECA.P.v,MECA.P.o,MECA.P.a])"); g.wait_for_timeout(350); va(); g.click('#menu .grand'); passe(2); ap = g.evaluate("JSON.stringify([MECA.P.v,MECA.P.o,MECA.P.a])"); assert av == ap, 'reprise différente'; print('   page fermée puis rouverte : état identique')
        assert g.evaluate("MECA.P.finie"); g.wait_for_timeout(2900); passe(1); photo(bo + '-fin'); g.click('#lettre .pr'); g.wait_for_timeout(300); passe(3)
    photo('atelier'); print(t, 'gestes réels, 3 boîtes finies, erreurs :', err); b.close(); sys.exit(bool(err))
