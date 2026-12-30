// Physique 2D. Uniquement + - * / et racine carrée : le même tir donne le même résultat sur tous les appareils.
// Ne jamais utiliser Math.sin, Math.cos, Math.atan2, Math.pow ou Math.hypot dans la simulation.
export const PAS = 1 / 240, G = 11, VMAX = 24;
const PI = 3.141592653589793, DP = 6.283185307179586;
export function sin(x) { x -= DP * Math.floor((x + PI) / DP); if (x > PI / 2) x = PI - x; else if (x < -PI / 2) x = -PI - x; const q = x * x; return x * (1 - q / 6 * (1 - q / 20 * (1 - q / 42 * (1 - q / 72 * (1 - q / 110 * (1 - q / 156)))))) }
export const cos = x => sin(x + PI / 2);

// Une seule forme pour tout : une boîte arrondie (hw, hh, rayon). Un disque est une boîte de taille nulle.
// Distance signée du point à la forme ; la normale sort dans N.
export const N = { x: 0, y: 0 };
export function distance(e, px, py) {
  const dx = px - e.x, dy = py - e.y, lx = dx * e.c + dy * e.s, ly = -dx * e.s + dy * e.c, ax = lx < 0 ? -lx : lx, ay = ly < 0 ? -ly : ly, qx = ax - e.hw, qy = ay - e.hh; let nx, ny, d;
  if (qx > 0 || qy > 0) { const ux = qx > 0 ? qx : 0, uy = qy > 0 ? qy : 0; d = Math.sqrt(ux * ux + uy * uy); nx = ux / d; ny = uy / d }
  else if (qx === 0 && qy === 0) { d = 0; nx = 0; ny = -1 } else if (qx > qy) { d = qx; nx = 1; ny = 0 } else { d = qy; nx = 0; ny = 1 }
  if (lx < 0) nx = -nx; if (ly < 0) ny = -ny; N.x = nx * e.c - ny * e.s; N.y = nx * e.s + ny * e.c; return d - e.rad;
}
// Rebond d'une sphère pleine : restitution, frottement, rotation. (sx, sy) = vitesse de la surface. Renvoie la vitesse d'impact.
export function rebond(b, nx, ny, e, mu, sx, sy, elan) {
  const rx = b.vx - sx, ry = b.vy - sy, vn = rx * nx + ry * ny; if (vn >= 0) return 0;
  const tx = -ny, ty = nx; let j = -vn * (1 + (vn > -.5 ? 0 : e)); if (elan && j + vn < elan) j = elan - vn;
  const vt = rx * tx + ry * ty - b.w * b.r; let f = -vt * 2 / 7; const m = mu * j; f = f > m ? m : f < -m ? -m : f;
  b.vx += j * nx + f * tx; b.vy += j * ny + f * ty; b.w -= f * 2.5 / b.r; return -vn;
}
// Choc entre deux billes, masse proportionnelle au volume.
export function choc(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, R = a.r + b.r, d2 = dx * dx + dy * dy; if (d2 >= R * R || d2 < 1e-12) return 0;
  const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ma = a.r * a.r * a.r, mb = b.r * b.r * b.r, m = ma + mb, p = R - d;
  a.x -= nx * p * mb / m; a.y -= ny * p * mb / m; b.x += nx * p * ma / m; b.y += ny * p * ma / m;
  const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (vn >= 0) return 0; const j = -1.9 * vn * ma * mb / m;
  a.vx -= j / ma * nx; a.vy -= j / ma * ny; b.vx += j / mb * nx; b.vy += j / mb * ny; return -vn;
}
export const borner = b => { const v2 = b.vx * b.vx + b.vy * b.vy; if (v2 > VMAX * VMAX) { const k = VMAX / Math.sqrt(v2); b.vx *= k; b.vy *= k } };
