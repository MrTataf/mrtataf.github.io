// Où regarder ? À chaque image : la bille principale tant qu'elle avance, sinon la dernière bille mise en mouvement, sinon le centre de la cascade.
import { IMG } from './moteur.js';
export class Suivi {
  constructor(m, bille = -1) { this.m = m; this.b = bille; this.x = []; this.y = []; this.h = 0; this.ie = 0; this.calme = 0 }
  completer() {
    const { m } = this, n = m.billes.length; for (let j = this.x.length; j < m.images.length; j++) {
      const f = m.images[j], g = m.images[Math.max(0, j - 4)], vis = k => f[k * 3] > -50, vit = k => vis(k) && g[k * 3] > -50 ? Math.hypot(f[k * 3] - g[k * 3], f[k * 3 + 1] - g[k * 3 + 1]) * IMG / 4 : 0;
      while (this.ie < m.ev.length && m.ev[this.ie].t * IMG <= j) { const e = m.ev[this.ie++]; if (e.n === 'libre' && this.b < 0) { const k = m.billes.findIndex(q => q.i === e.i); if (k > 0) this.prochain = k } if (e.n === 'libre' && m.niv.pieces[e.i].n > 1) this.foule = m.niv.pieces[e.i] }
      if (this.b >= 0) this.h = this.b; else { if (vit(this.h) < .7) this.calme++; else this.calme = 0; if (this.calme > 12 || !vis(this.h)) { let b = -1, bv = .7; for (let k = 0; k < n; k++) { const v = vit(k) + (k === this.prochain ? 3 : 0) + (k === 0 ? 1.5 : 0); if (v > bv) { bv = v; b = k } } if (b >= 0) { this.h = b; this.calme = 0 } } }
      let x, y, k = this.h; if (this.foule && this.b < 0) { let sx = 0, sy = 0, q = 0; for (let i = 1; i < n; i++) if (vis(i) && vit(i) > .4) { sx += f[i * 3]; sy += f[i * 3 + 1]; q++ } if (q > 2) { x = sx / q; y = sy / q } } if (x === undefined) { if (vis(k)) { x = f[k * 3]; y = f[k * 3 + 1] } else if (j) { x = this.x[j - 1]; y = this.y[j - 1] } else { x = 5; y = 8 } } this.x.push(x); this.y.push(Math.max(1, y));
    }
  }
  a(f, avant = 24, apres = 8) { this.completer(); const n = this.x.length - 1; let x = 0, y = 0, w = 0; for (let j = Math.round(f) - apres; j <= f + avant; j += 4) { const i = Math.max(0, Math.min(n, j)); x += this.x[i]; y += this.y[i]; w++ } return [x / w, y / w] }
}
// Instants où une bille frôle un but encore vide : c'est là qu'on retient son souffle, que ça passe ou non.
export function frissons(m, jusqua = m.images.length) {
  const R = []; m.niv.pieces.forEach((p, i) => { if (p.t !== 'but' || (p.n || 1) > 1) return; m.billes.forEach((q, j) => { if (p.c !== undefined && p.c !== q.c || j && p.c === undefined) return; let d = 9, a = -1; for (let k = 8; k < jusqua; k++) { const f = m.images[k]; if (f[j * 3] < -50) continue; const z = Math.hypot(f[j * 3] - p.x, f[j * 3 + 1] - p.y); if (z < 1.7) { if (z < d) { d = z; a = k } } else if (a >= 0) { R.push({ k: a, d, i, j }); d = 9; a = -1 } } if (a >= 0) R.push({ k: a, d, i, j }) }) }); return R.sort((a, b) => a.k - b.k);
}
