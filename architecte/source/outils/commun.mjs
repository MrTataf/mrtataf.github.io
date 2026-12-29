import { simuler, preparer, refus, etoiles, T, sols, DX, DZ, Carte, envol } from '../src/moteur.js';
export const deRef = n => n.ref.map(([t, x, y, z, r, o]) => ({ t, x, y, z, r, ...o }));
// inventaire : { planche2: 1 } ou { accordeon: { n: 1, k: 'a' } }
export const inventaire = n => Object.entries(n.inv).map(([t, v]) => typeof v === 'number' ? { t, nb: v } : { t, ...v, nb: v.nb || 1 });
const modele = ({ nb, ...m }) => m;
export function controle(niv, L) { const pos = []; for (const p of [...L]) pos.push(p); let err = null; for (let i = 0; i < pos.length; i++) { const e = refus(niv, pos[i], [...niv.fixe, ...pos.filter((_, j) => j !== i)]); if (e) err = `${pos[i].t} en ${pos[i].x},${pos[i].y},${pos[i].z} : ${e}` } const v = envol(niv, pos); if (!err && v.length) err = v[0].t + ' sans appui'; const c = {}; for (const p of pos) c[p.t] = (c[p.t] || 0) + 1; for (const { t, nb } of inventaire(niv)) if ((c[t] || 0) > nb) err = t + ' en trop'; for (const t in c) if (!(t in niv.inv)) err = t + ' absent du stock'; return err }
// Chercheur : part de ce que les personnages ont atteint et n'essaie que des pièces utiles à cet endroit.
export function chercher(niv, { temps = 20000, prof = 9, stop = null, tout = false } = {}) {
  const t0 = Date.now(), vus = new Set(), SOL = [], inv = inventaire(niv), k = p => [p.t, p.x, p.y, p.z, p.r].join(); let nb = 0, epuise = true;
  const file = [[]]; for (let q = 0; q < file.length; q++) {
    if (Date.now() - t0 > temps) { epuise = false; break } const L = file[q]; nb++; const S = simuler(niv, L);
    if (S.fin.ok) { if (!envol(niv, L).length) { SOL.push({ L, e: etoiles(niv, S) }); if (stop && stop(SOL)) break } if (!tout) continue } if (L.length >= prof) continue;
    const att = new Map(); for (const a of S.A) for (const c of a.c) { att.set([c.x0, c.h0, c.z0].join(), [c.x0, c.h0, c.z0]); att.set([c.x1, c.h1, c.z1].join(), [c.x1, c.h1, c.z1]) } const X = [...att.values()], P = [...niv.fixe, ...L], C = new Carte(niv, P); const cand = [];
    const reste = inv.filter(m => L.filter(p => p.t === m.t).length < m.nb);
    for (const m of reste) { const mo = modele(m), D = T[m.t], vuP = new Set(), aj = p => { const c = k(p); if (vuP.has(c)) return; vuP.add(c); if (!refus(niv, p, P, C)) cand.push(p) };
      if (D.g === 'dessus') { for (const [x, y, z] of X) if (Number.isInteger(y)) for (const r of ['panneau', 'echelle'].includes(m.t) ? [0, 1, 2, 3] : [0]) aj({ ...mo, x, y, z, r }); if (D.w) for (const p of niv.fixe) if (p.t === 'bouton') aj({ ...mo, x: p.x, y: p.y, z: p.z, r: 0 }); else if (p.t === 'poulie') for (const u of sols(p, p.s || 0)) aj({ ...mo, x: u.x, y: u.c, z: u.z, r: 0 }) }
      else if (D.g === 'volume') { for (const p of L) for (const u of sols(p)) for (const b of [u.b]) { if (D.mur) for (const r of [0, 1, 2, 3]) aj({ ...mo, x: u.x, y: b, z: u.z, r }); else for (let yy = Math.max(0, niv.terrain.t(u.x, u.z)); yy <= b - D.h; yy += D.h) aj({ ...mo, x: u.x, y: yy, z: u.z, r: 0 }) } for (const [x, y, z] of X) for (let d = 0; d < 4; d++) for (const yy of [y - D.h, Math.floor(y)]) if (!D.mur) aj({ ...mo, x: x + DX[d], y: yy, z: z + DZ[d], r: 0 }) }
      else for (const [x, , z] of X) for (const u of C.C.get(x + ',' + z) || []) for (let d = 0; d < 4; d++) { const h = u.q[d]; if (h === null) continue; const nx = x + DX[d], nz = z + DZ[d]; if (m.t === 'plateforme') aj({ ...mo, x: nx, y: h, z: nz, r: 0 }); else if (m.t === 'tournant') { for (let a = 0; a < 4; a++) { aj({ ...mo, x: nx + DX[d], y: h, z: nz + DZ[d], r: a }) } } else if (m.t === 'poulie') { for (const r of [0, 1, 2, 3]) for (const yy of [h, h - (m.h || 3)]) for (const s of [0, 2]) aj({ ...mo, x: nx - DX[r] * s, y: yy, z: nz - DZ[r] * s, r }) } else { aj({ ...mo, x: nx, y: h, z: nz, r: d }); const n = mo.n || D.n, l = D.monte || 0, r2 = (d + 2) & 3; aj({ ...mo, x: nx + DX[d] * (n - 1), y: h - l, z: nz + DZ[d] * (n - 1), r: r2 }) } } }
    for (const p of cand) { const N = [...L, p], c = N.map(k).sort().join(';'); if (vus.has(c)) continue; vus.add(c); file.push(N) }
  } return { SOL, nb, epuise };
}
export { preparer, simuler, etoiles, refus };
