// Sinus, cosinus et arc tangente faits uniquement d'opérations exactes (+ - * /).
// Math.sin et compagnie ne donnent pas les mêmes derniers chiffres selon les navigateurs : avec ces versions,
// une même machine donne le même résultat sur tous les appareils. Le moteur physique est branché dessus à la construction.
const PI = Math.PI, DP = PI * 2, H = PI / 2;
export function sinus(x) {
  x -= Math.round(x / DP) * DP;
  if (x > H) x = PI - x; else if (x < -H) x = -PI - x;
  const y = x * x;
  return x * (1 - y / 6 * (1 - y / 20 * (1 - y / 42 * (1 - y / 72 * (1 - y / 110 * (1 - y / 156 * (1 - y / 210 * (1 - y / 272))))))));
}
export const cosinus = x => sinus(x + H);
function at(x) { // 0 <= x <= 1
  let k = 0; if (x > 0.4142135623730951) { x = (x - 1) / (x + 1); k = PI / 4 }
  let r = 0; const y = x * x; for (let n = 25; n >= 1; n -= 2) r = 1 / n - y * r;
  return k + x * r;
}
export function arctan2(y, x) {
  if (x === 0 && y === 0) return 0;
  const a = Math.abs(x), b = Math.abs(y); let r = a >= b ? at(b / a) : H - at(a / b);
  if (x < 0) r = PI - r; return y < 0 ? -r : r;
}
