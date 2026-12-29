// Où regarder ? À chaque image enregistrée, l'endroit où la réaction est en train de se propager.
import { T, IMG } from './moteur.js';
export class Suivi {
  constructor(m) { this.m = m; this.x = []; this.y = []; this.h = -1; this.lent = 0; this.ie = 0 }
  // la machine continue de calculer pendant qu'on regarde : on complète au fur et à mesure
  completer() {
    const { m } = this, P = m.parties; for (let j = this.x.length; j < m.images.length; j++) {
      const f = m.images[j], g = m.images[Math.max(0, j - 4)], v = k => Math.hypot(f[k * 3] - g[k * 3], f[k * 3 + 1] - g[k * 3 + 1]) * IMG / Math.max(1, Math.min(4, j));
      while (this.ie < m.ev.length && m.ev[this.ie].t * IMG <= j) { const e = m.ev[this.ie++], k = P.findIndex(p => p.i === e.i); if (k >= 0 && !(e.n === 'etoile')) { this.h = k; this.lent = 0; this.fixe = [e.x, e.y] } }
      if (this.h >= 0) { const mob = P[this.h].b.isDynamic() && T[m.pieces[P[this.h].i].t].cat !== 'rouage'; if (!mob || v(this.h) < .3) this.lent++; else this.lent = 0; if (this.lent > 34) { let b = -1, bv = .5; P.forEach((p, k) => { if (f[k * 3] < -50 || !T[m.pieces[p.i].t].mobile) return; const q = v(k); if (q > bv) { bv = q; b = k } }); if (b >= 0) { this.h = b; this.lent = 0 } } }
      const k = this.h; let x = m.w / 2, y = m.h / 2; if (k >= 0 && f[k * 3] > -50) { const rel = ['pendule', 'marteau', 'cloche', 'gong'].includes(m.pieces[P[k].i].t); x = rel ? this.fixe[0] : f[k * 3]; y = rel ? this.fixe[1] : f[k * 3 + 1] } else if (this.x.length) { x = this.x[j - 1]; y = this.y[j - 1] } this.x.push(x); this.y.push(y);
    }
  }
  // moyenne sur les images qui viennent : la caméra anticipe
  a(f, avant = 22, apres = 6) { this.completer(); const n = this.x.length - 1; let x = 0, y = 0, w = 0; for (let j = Math.round(f) - apres; j <= f + avant; j += 4) { const i = Math.max(0, Math.min(n, j)); x += this.x[i]; y += this.y[i]; w++ } return [x / w, y / w] }
}
