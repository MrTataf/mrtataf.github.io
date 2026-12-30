// « Une bille, une mélodie » : place chaque lame exactement là où la bille se trouvera à l'instant de la note.
// La bille n'est jamais guidée : on simule sa vraie chute, on pose la lame, on simule le rebond, et ainsi de suite, en revenant en arrière si ça bloque.
import { Monde, DT, G, ELAN, segPiece } from './moteur.js'; import { sinus, cosinus, arctan2 } from './calcul.js';
export function alea(g) { let s = (g * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296 } }
export const longueur = n => n < 0 ? 1.1 : Math.max(.85, Math.min(1.35, 1.3 - (n - 55) * .013));
const dps = (px, py, s) => { const dx = s[2] - s[0], dy = s[3] - s[1]; let u = ((px - s[0]) * dx + (py - s[1]) * dy) / (dx * dx + dy * dy); u = u < 0 ? 0 : u > 1 ? 1 : u; const x = px - s[0] - u * dx, y = py - s[1] - u * dy; return Math.sqrt(x * x + y * y) };
export function ecartSegs(a, b) { const c = (p, q, r, s, t, u) => (r - p) * (u - q) - (t - p) * (s - q); if (c(a[0], a[1], a[2], a[3], b[0], b[1]) * c(a[0], a[1], a[2], a[3], b[2], b[3]) < 0 && c(b[0], b[1], b[2], b[3], a[0], a[1]) * c(b[0], b[1], b[2], b[3], a[2], a[3]) < 0) return 0; return Math.min(dps(a[0], a[1], b), dps(a[2], a[3], b), dps(b[0], b[1], a), dps(b[2], b[3], a)) }
// notes : [{t, note, inst, piste}] triées. o : { x0, y0, vx0, xmin, xmax, ymin, graine, pieces, chemins, L, pref, marge }
export function cascade(notes, o) {
  const { x0 = 0, y0 = 0, vx0 = 0, vy0 = 0, xmin = -3.6, xmax = 3.6, ymin = -1e9, pieces = [], chemins = [], R = .2, essais = 60, noeuds = 3000, marge = .07, incl = .9, t0 = 0, depart = null } = o;
  for (let es = 0; es < essais; es++) {
    const rnd = alea((o.graine || 1) * 97 + es), w = new Monde({ R, pieces, vide: -1e9 }); w.lanceurs = []; w.n = Math.round(t0 / DT); const b = w.bille(x0, y0, vx0, vy0), chem = [], posees = [], segsP = pieces.filter(p => p.L).map(segPiece); let cpt = 0; const N = notes.length;
    const etat = () => [w.n, b.x, b.y, b.vx, b.vy, b.w], remet = s => { w.n = s[0]; w.t = s[0] * DT; b.x = s[1]; b.y = s[2]; b.vx = s[3]; b.vy = s[4]; b.w = s[5]; w.notes.length = 0; w.bruits.length = 0; w.touche.clear() };
    const va = k => {
      if (cpt++ > noeuds) return false; const base = chem.length, T = notes[k].t; let px, py, av; w.notes.length = 0; w.bruits.length = 0; w.touche.clear();
      while (w.n * DT < T) { px = b.x; py = b.y; av = etat(); w.pas(); if (w.n % 6 === 0) chem.push(b.x, b.y, w.n); if (w.notes.length || (w.bruits.length && !(o.permis && !k))) { chem.length = base; return false } if (b.y < ymin || b.x < xmin + .1 || b.x > xmax - .1) { if (!(o.permis && !k) || b.y < ymin) { chem.length = base; return false } } }
      const f = (w.n * DT - T) / DT, X = b.x + (px - b.x) * f, Y = b.y + (py - b.y) * f, vx = b.vx, vy = b.vy, V = Math.sqrt(vx * vx + vy * vy), dt = k + 1 < N ? notes[k + 1].t - T : .6, cand = [], saut = notes[k].saut, L = saut ? 1 :  o.L || longueur(notes[k].note) * .72, l = R + .08;
      for (let q = 0; q < 26; q++) {
        const a = (rnd() * 2 - 1) * incl + (vy > 1 ? Math.PI : 0), nx = -sinus(a), ny = cosinus(a), vn = vx * nx + vy * ny; if (vn > -1.6) continue; const J = saut ? saut - vn : -(1 + ELAN) * vn, ux = vx + J * nx, uy = vy + J * ny, xs = X + ux * dt, ys = Y + uy * dt - G * dt * dt / 2, vys = uy - G * dt, som = uy > 0 ? Y + uy * uy / G / 2 : Y; let s = rnd() * .8;
        if (xs < xmin + .55) s += 3 + (xmin + .55 - xs) * 4; if (xs > xmax - .55) s += 3 + (xs - xmax + .55) * 4; { const c = -(o.descente ?? .58) * G * dt; s += vys > c ? (vys - c) * 1.1 : (c - vys) * .25 } const dx = Math.abs(xs - X); if (dx < 1) s += (1 - dx) * 2.2; if (saut && uy < 3) s += 8; if (som > y0 - .1) s += 4; if (ys < ymin + .4) s += 6; else if (ymin > -1e8) { const cible = y0 - (y0 - ymin) * (k + 2) / (N + 1); if (ys < cible - .8) s += (cible - .8 - ys) * 1.5 } if (Math.abs(ny) < .75) s += 1; cand.push([s, a, nx, ny]) }
      cand.sort((p, q) => p[0] - q[0]); const S = etat(), apres = chem.length; let faits = 0;
      for (const [s, a, nx, ny] of cand) {
        if (s > 14 || faits > 6) break; const p = { t: 'lame', id: (o.pre || 'l') + k, x: X - nx * l, y: Y - ny * l, a: arctan2(sinus(a), cosinus(a)), L, inst: notes[k].inst, note: notes[k].note, piste: notes[k].piste || 0 }; if (saut) { p.t = 'ressort'; p.v = saut; delete p.inst; delete p.note } if (p.a > Math.PI / 2) p.a -= Math.PI; if (p.a < -Math.PI / 2) p.a += Math.PI; const g = segPiece(p);
        if (Math.min(g[0], g[2]) < xmin || Math.max(g[0], g[2]) > xmax || Math.min(g[1], g[3]) < ymin) continue; let ok = true; for (let i = segsP.length - 1; i >= 0 && ok; i--)if (Math.abs(segsP[i][1] - g[1]) < 3 && ecartSegs(segsP[i], g) < .16 + marge + .05) ok = false;
        const lim = w.n - .06 / DT; for (let i = chem.length - 3; i >= 0 && ok; i -= 3)if (chem[i + 2] < lim && Math.abs(chem[i + 1] - p.y) < 1.5 && dps(chem[i], chem[i + 1], g) < l + marge) ok = false; for (const c of chemins) for (let i = 0; i < c.length && ok; i += 3)if (dps(c[i], c[i + 1], g) < l + marge) ok = false; if (!ok) continue;
        faits++; const sg = w.poser(p); posees.push(p); segsP.push(g); remet(av); w.touche.clear(); let tn = null; for (let i = 0; i < 6 && tn === null; i++) { w.pas(); if (w.notes.length) tn = w.notes[0].t; else if (saut) { const z = w.bruits.find(z => z.k === 'ressort'); if (z) tn = T } }
        if (tn !== null && Math.abs(tn - T) < .003) { if (k + 1 === N) { let fin = true; if (o.sortie) { const m = w.notes.length; for (let i = 0; i < 1500 && b.y > ymin - 1; i++) { w.pas(); if (w.n % 6 === 0) chem.push(b.x, b.y, w.n); if (w.notes.length > m) { fin = false; break } } } if (fin) return true } else if (va(k + 1)) return true }
        w.oter(sg); posees.pop(); segsP.pop(); remet(S); chem.length = apres; if (cpt > noeuds) return false
      }
      chem.length = base; return false
    };
    if (va(0)) return { pieces: posees, chemin: chem, essai: es, noeuds: cpt }
  }
  return null
}
