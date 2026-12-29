// node outils/voir.mjs 1-3 [1-4 ...] : dessine le plan, les trajectoires et le résultat d'un niveau dans /tmp/plan.png
import { moteurNode } from './planck.mjs'; import { writeFileSync } from 'node:fs'; import { execSync } from 'node:child_process';
const M = await moteurNode(); const { NIVEAUX, prepare } = await import('../src/niveaux.js'); prepare(M);
const ids = process.argv.slice(2), sel = NIVEAUX.filter(n => !ids.length || ids.includes(n.id) || ids.includes(n.id.split('-')[0])); const S = 34; let X = 0, Y = 0, out = '', H = 0;
for (const n of sel) {
  const w = n.w || 10, h = n.h || 13; if (X + w * S > 1500) { X = 0; Y += H + 40; H = 0 } H = Math.max(H, h * S);
  const m = M.niveauMachine(n, n.sol); m.tout(); const e = M.noter(n, n.sol, m); let g = `<rect width="${w * S}" height="${h * S}" fill="#e8f0f0"/>`; const y = v => (h - v) * S;
  for (const z of n.zones || []) g += `<rect x="${z[0] * S}" y="${y(z[3])}" width="${(z[2] - z[0]) * S}" height="${(z[3] - z[1]) * S}" fill="#cfe3d8"/>`; const forme = (f, c, o = 1) => f.c ? `<circle cx="${f.c[0] * S}" cy="${y(f.c[1])}" r="${f.c[2] * S}" fill="${c}" opacity="${o}"/>` : `<polygon points="${f.v.map(q => q[0] * S + ',' + y(q[1])).join(' ')}" fill="${c}" opacity="${o}"/>`;
  m.pieces.forEach((p, i) => { for (const f of M.formesMonde(p)) g += forme(f, i >= n.fixe.length ? '#e0a800' : M.T[p.t].but ? '#b3e' : p.t === 'etoile' ? '#0b0' : M.T[p.t].cat === 'bille' ? '#d33' : '#557'); if (p.e || p.r || p.q) g += `<text x="${p.x * S + 8}" y="${y(p.y)}" font-size="12" fill="#06f">${p.e ? 'e:' + p.e : ''}${p.r ? ' r:' + p.r : ''}</text>` });
  const col = ['#d33', '#06c', '#080', '#a0a', '#f80']; let ci = 0; m.parties.forEach((P, k) => { if (!M.T[m.pieces[P.i].t].mobile || M.T[m.pieces[P.i].t].cat !== 'bille') return; const c = col[ci++ % 5]; g += `<polyline fill="none" stroke="${c}" stroke-width="1.5" points="${m.images.filter((_, j) => j % 2 === 0).map(f => f[k * 3]).map((v, j) => [v, m.images[j * 2][k * 3 + 1]]).filter(q => q[0] > -9).map(q => (q[0] * S).toFixed(1) + ',' + y(q[1]).toFixed(1)).join(' ')}"/>` });
  m.ev.filter(q => q.n !== 'choc' && q.n !== 'domino').forEach(q => { g += `<text x="${q.x * S}" y="${y(q.y) - 8}" font-size="9">${q.n} ${q.t.toFixed(1)}</text>` });
  out += `<g transform="translate(${X},${Y + 24})"><text y="-8" font-size="15" font-weight="bold" fill="${m.fini.gagne ? '#080' : '#d00'}">${n.id} ${m.fini.gagne ? 'GAGNE' : 'RATE'} e=${e} ${(m.gagneA || m.t).toFixed(1)}s ${m.ev.length}ev</text>${g}</g>`; X += w * S + 20;
  if (process.env.EV) console.log(n.id, m.ev.map(q => q.n + ':' + m.pieces[q.i].t + '@' + q.t.toFixed(2)).join(' '));
}
const W = 1500, HT = Y + H + 30; writeFileSync('/tmp/plan.html', `<body style="margin:0"><svg width="${W}" height="${HT}" font-family="sans-serif">${out}</svg>`);
execSync(`google-chrome --headless --no-sandbox --disable-gpu --hide-scrollbars --screenshot=/tmp/plan.png --window-size=${W},${HT} /tmp/plan.html 2>/dev/null`);
