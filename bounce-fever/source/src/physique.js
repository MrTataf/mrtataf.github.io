// Physique 2D des billes. Uniquement + - * / et racine carrée : le même tir donne le même résultat sur tous les appareils.
// Ne jamais utiliser Math.sin, Math.cos ou Math.atan2 ici ni dans partie.js.
export const PAS = 1 / 240, G = 10.5, RB = .2, VMAX = 27;
const PI = 3.141592653589793, DP = 6.283185307179586;
export function sin(x) { x -= DP * Math.floor((x + PI) / DP); if (x > PI / 2) x = PI - x; else if (x < -PI / 2) x = -PI - x; const q = x * x; return x * (1 - q / 6 * (1 - q / 20 * (1 - q / 42 * (1 - q / 72 * (1 - q / 110 * (1 - q / 156)))))) }
export const cos = x => sin(x + PI / 2);

// Résultat du dernier test de contact (évite de créer des objets)
export const K = { t: 0, nx: 0, ny: 0, dedans: 0 };

// Bille en mouvement contre un disque : instant exact du contact pendant le pas.
function disque(px, py, vx, vy, cx, cy, R, dt, sx, sy) {
  const dx = px - cx, dy = py - cy, c = dx * dx + dy * dy - R * R;
  if (c <= 0) { const d = Math.sqrt(dx * dx + dy * dy) || 1e-9; K.t = 0; K.nx = d < 1e-8 ? 0 : dx / d; K.ny = d < 1e-8 ? 1 : dy / d; K.dedans = R - d; return (vx - sx) * K.nx + (vy - sy) * K.ny < 0 || K.dedans > 1e-7 }
  const b = dx * vx + dy * vy; if (b >= 0) return false; const a = vx * vx + vy * vy, q = b * b - a * c; if (q < 0) return false;
  const t = (-b - Math.sqrt(q)) / a; if (t > dt) return false; K.t = t; K.nx = (dx + vx * t) / R; K.ny = (dy + vy * t) / R; K.dedans = 0; return true;
}
// Bille contre une barre arrondie (a → b).
function barre(px, py, vx, vy, ax, ay, bx, by, R, dt, sx, sy) {
  let ux = bx - ax, uy = by - ay; const L = Math.sqrt(ux * ux + uy * uy) || 1e-9; ux /= L; uy /= L;
  const s = (px - ax) * -uy + (py - ay) * ux, c = s >= 0 ? 1 : -1, nx = -uy * c, ny = ux * c, d = s * c, q0 = (px - ax) * ux + (py - ay) * uy;
  if (d < R) { if (q0 >= 0 && q0 <= L) { K.t = 0; K.nx = nx; K.ny = ny; K.dedans = R - d; return (vx - sx) * nx + (vy - sy) * ny < 0 || K.dedans > 1e-7 } }
  else { const vn = vx * nx + vy * ny; if (vn < 0) { const t = (d - R) / -vn; if (t <= dt) { const q = q0 + (vx * ux + vy * uy) * t; if (q >= 0 && q <= L) { K.t = t; K.nx = nx; K.ny = ny; K.dedans = 0; return true } } } }
  return q0 < L / 2 ? disque(px, py, vx, vy, ax, ay, R, dt, sx, sy) : disque(px, py, vx, vy, bx, by, R, dt, sx, sy);
}
// w : [ax, ay, bx, by, mx, my, rayon englobant] à partir de l'indice o
export const contact = (b, w, o, rond, r, dt, sx, sy) => rond ? disque(b.x, b.y, b.vx, b.vy, w[o], w[o + 1], r + b.r, dt, sx, sy) : barre(b.x, b.y, b.vx, b.vy, w[o], w[o + 1], w[o + 2], w[o + 3], r + b.r, dt, sx, sy);

// Rebond : restitution, frottement et mise en rotation d'une sphère pleine. (sx, sy) = vitesse de la surface touchée. Renvoie la vitesse d'impact.
export function rebond(b, nx, ny, e, mu, sx, sy, elan) {
  const rx = b.vx - sx, ry = b.vy - sy, vn = rx * nx + ry * ny; if (vn >= 0) return 0;
  const tx = -ny, ty = nx; let j = -vn * (1 + (vn > -.45 ? 0 : e)); if (elan && j + vn < elan) j = elan - vn;
  const vt = rx * tx + ry * ty - b.w * b.r; let f = -vt * 2 / 7; const m = mu * j; f = f > m ? m : f < -m ? -m : f;
  b.vx += j * nx + f * tx; b.vy += j * ny + f * ty; b.w -= f * 2.5 / b.r; return -vn;
}
// Choc entre deux billes (masse proportionnelle au volume)
export function choc(a, b, e = .92) {
  const dx = b.x - a.x, dy = b.y - a.y, R = a.r + b.r, d2 = dx * dx + dy * dy; if (d2 >= R * R || d2 < 1e-12) return 0;
  const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ma = a.r * a.r * a.r, mb = b.r * b.r * b.r, m = ma + mb, p = R - d; a.x -= nx * p * mb / m; a.y -= ny * p * mb / m; b.x += nx * p * ma / m; b.y += ny * p * ma / m;
  const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (vn >= 0) return 0; const j = -(1 + e) * vn * ma * mb / m; a.vx -= j / ma * nx; a.vy -= j / ma * ny; b.vx += j / mb * nx; b.vy += j / mb * ny; return -vn;
}
