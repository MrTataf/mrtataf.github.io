// Solveur exhaustif : cherche la solution demandant le moins d'actions, avec n acteurs (n-1 ÉCHOS + le joueur).
import { compiler, debut, copie, cle, avance, essai, verifie, DX, DY } from './moteur.js';
export function resous(L, echos, { max = 3e6, T = L.t } = {}) {
  const C = compiler(L), n = echos + 1, d0 = debut(C, n);
  const vus = new Map([[cle(C, d0), 0]]); let couche = [{ s: d0, m: 0, p: null, a: null }], best = null, nb = 1;
  for (let t = 0; t < T && couche.length; t++) {
    const suiv = new Map();
    for (const nd of couche) {
      if (best && nd.m >= best.m) continue;
      const ch = []; for (let q = 0; q < n; q++) { const l = [4]; if (nd.s.viv >> q & 1) for (let d = 0; d < 4; d++) if (essai(C, nd.s, q, d)) l.push(d); ch.push(l) }
      const ac = Array(n).fill(0);
      (function rec(q, m) {
        if (q === n) {
          const s = avance(C, copie(nd.s), ac); if (s.fin < 0) return; const mm = nd.m + m;
          if (s.fin === 1) { if (!best || mm < best.m) best = { s, m: mm, p: nd, a: ac.slice() }; return }
          const k = cle(C, s), v = vus.get(k); if (v !== undefined && v <= mm) return;
          if (v === undefined) nb++; vus.set(k, mm); suiv.set(k, { s, m: mm, p: nd, a: ac.slice() }); return;
        }
        for (const x of ch[q]) { ac[q] = x; rec(q + 1, m + (x < 4 ? 1 : 0)) }
      })(0, 0);
      if (nb > max) return { depasse: true, nb, ...(best && chemin(best, n)) };
    }
    couche = [...suiv.values()];
  }
  return best ? { nb, ...chemin(best, n) } : { nb, non: true };
}
function chemin(b, n) { const l = []; for (let x = b; x.a; x = x.p) l.push(x.a); l.reverse(); return { actions: b.m, pas: l.length, boucles: Array.from({ length: n }, (_, q) => l.map(a => a[q])) } }
const perms = l => l.length < 2 ? [l] : l.flatMap((x, i) => perms([...l.slice(0, i), ...l.slice(i + 1)]).map(r => [x, ...r]));
/** Remet les boucles dans un ordre jouable, de préférence « naturel » : chaque ÉCHO refait exactement le trajet vu à l'enregistrement. */
export function ordonne(L, b) {
  const net = r => { let n = r.length; while (n > 1 && r[n - 1] === 4) n--; return r.slice(0, n) };
  let ok = null;
  for (const p of perms(b.slice(0, -1).map(net))) { const bs = [...p, b.at(-1)], v = verifie(L, bs); if (!v.ok) continue; const nat = naturel(L, bs); if (nat) return { boucles: bs, naturel: true, v }; ok ||= { boucles: bs, naturel: false, v } }
  return ok;
}
export function naturel(L, bs) {
  const C = compiler(L), n = bs.length, f = debut(C, n), fin = bs.map(() => []), T = bs.at(-1).length;
  for (let t = 0; t < T; t++) { avance(C, f, bs.map(r => r[t] ?? 4)); for (let q = 0; q < n; q++) fin[q].push(f.a[q]) }
  for (let k = 0; k < n - 1; k++) { const s = debut(C, k + 1); for (let t = 0; t < Math.min(T, bs[k].length); t++) { avance(C, s, bs.slice(0, k + 1).map(r => r[t] ?? 4)); if (s.a[k] !== fin[k][t]) return false } }
  return true;
}
/** Traduit un plan lisible (« va en x,y », « attends n ») en actions, en jouant la partie. Étapes : [x,y] | nombre (attendre) | 'hdbg' (pas bruts). */
export function plan(L, boucles) {
  const out = [];
  for (const et of boucles) {
    const C = compiler(L), n = out.length + 1, s = debut(C, n), rec = [], j = n - 1;
    const pas = a => { if (s.fin) return; avance(C, s, [...out.map(r => r[s.t] ?? 4), a]); rec.push(a); return s.fin };
    for (const e of et) {
      if (typeof e === 'number') for (let i = 0; i < e; i++) pas(4);
      else if (typeof e === 'string') for (const c of e) pas('hdbg'.indexOf(c));
      else { let g = 0; const but = e[1] * C.W + e[0]; while (s.a[j] !== but && !s.fin && g++ < 80) { const d = route(C, s, j, but); pas(d) } if (s.a[j] !== but && !s.fin) throw Error(L.id + ' : étape ' + e + ' hors d’atteinte, boucle ' + n) }
      if (s.fin) break;
    }
    out.push(rec);
  }
  return out;
}
/** Premier pas du plus court chemin actuel vers la case but (4 si aucun). Sans pousser de caisse, sauf adjacente au but. */
export function route(C, s, q, but, strict) {
  const de = s.a[q]; if (de === but) return 4; const v = new Map([[de, -1]]), f = [de], z = { ...s, a: s.a.slice() };
  while (f.length) { const i = f.shift(); z.a[q] = i; for (let d = 0; d < 4; d++) { const r = essai(C, z, q, d); if (r !== 1 && r !== 2) continue; const w = i + DX[d] + DY[d] * C.W; if (r === 2 && w !== but) continue; const w2 = C.jumeau[w] ?? w; if (v.has(w) || v.has(w2)) continue; const p = v.get(i) < 0 ? d : v.get(i); v.set(w2, p); if (w === but || w2 === but) return p; f.push(w2) } }
  return strict ? -1 : 4;
}

/** Même recherche, limitée aux solutions « naturelles » : ce qu'un ÉCHO fait à l'enregistrement est exactement ce qu'il refera. */
export function resousNaturel(L, echos, { max = 1e6, T = L.t } = {}) {
  const C = compiler(L), n = echos + 1, ini = Array.from({ length: n }, (_, k) => debut(C, k + 1));
  const K = l => l.map(s => cle(C, s) + '/' + s.a).join('|'), vus = new Map([[K(ini), 0]]); let couche = [{ s: ini, m: 0, a: null }], best = null, nb = 1;
  for (let t = 0; t < T && couche.length; t++) {
    const suiv = new Map();
    for (const nd of couche) {
      if (best && nd.m >= best.m) continue;
      const ch = nd.s.map((s, q) => { const l = [4]; if (nd.s[n - 1].viv >> q & 1) for (let d = 0; d < 4; d++) if (essai(C, s, q, d)) l.push(d); return l }), ac = Array(n).fill(0), z = Array(n);
      (function rec(q, m) {
        if (q === n) {
          const f = z[n - 1]; for (let k = 0; k < n - 1; k++) for (let i = 0; i <= k; i++) if (z[k].a[i] !== f.a[i]) return;
          const mm = nd.m + m; if (f.fin === 1) { if (!best || mm < best.m) best = { m: mm, p: nd, a: ac.slice() }; return }
          const k = K(z), v = vus.get(k); if (v !== undefined && v <= mm) return; if (v === undefined) nb++; vus.set(k, mm); suiv.set(k, { s: z.slice(), m: mm, p: nd, a: ac.slice() }); return;
        }
        for (const x of ch[q]) { ac[q] = x; const s = avance(C, copie(nd.s[q]), ac); if (s.fin < 0 || s.fin === 1 && q < n - 1) continue; z[q] = s; rec(q + 1, m + (x < 4 ? 1 : 0)) }
      })(0, 0);
      if (nb > max) return { depasse: true, nb, ...(best && chemin(best, n)) };
    }
    couche = [...suiv.values()];
  }
  return best ? { nb, ...chemin(best, n) } : { nb, non: true };
}
