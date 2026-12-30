// Hasard à graine : la même graine donne toujours la même suite, sur tous les appareils.
export class Alea {
  constructor(g) { this.s = g >>> 0 }
  n() { this.s = (this.s + 0x6D2B79F5) >>> 0; let t = this.s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  e(k) { return Math.floor(this.n() * k) }
  entre(a, b) { return a + (b - a) * this.n() }
}
export const graine = (...L) => { let h = 2166136261; for (const c of L.join('|')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 };
