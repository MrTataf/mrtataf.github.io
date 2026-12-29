import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng } from '../generator/generator';

const gm = new Map<string, THREE.BufferGeometry>(), mm = new Map<string, THREE.MeshStandardMaterial>();
/** Formes et matières partagées : jamais libérées. */
export const shared = new Set<unknown>();
const geo = (k: string, f: () => THREE.BufferGeometry) => { let g = gm.get(k); if (!g) { gm.set(k, g = f()); shared.add(g) } return g };
export const box = (w: number, h: number, d: number, r = .04) => geo(`b${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)));
export const cyl = (a: number, b: number, h: number, n = 20) => geo(`c${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n));
export const ball = (r: number, n = 18) => geo(`s${r},${n}`, () => new THREE.SphereGeometry(r, n, Math.max(6, n * .7 | 0)));
export const torus = (r: number, t: number, a = Math.PI * 2, n = 28) => geo(`t${r},${t},${a},${n}`, () => new THREE.TorusGeometry(r, t, 8, n, a));
export const plane = (w: number, h: number) => geo(`p${w},${h}`, () => new THREE.PlaneGeometry(w, h));
export const octa = (r: number, d = 0) => geo(`o${r},${d}`, () => new THREE.OctahedronGeometry(r, d));
/** Symbole de la couleur c, à plat : rond, triangle, carré, losange. */
export const glyph = (c: number, r: number) => geo(`g${c},${r}`, () => { const g = c === 0 ? new THREE.RingGeometry(r * .42, r * .86, 28) : c === 1 ? new THREE.CircleGeometry(r * 1.08, 3, Math.PI / 2) : c === 2 ? new THREE.CircleGeometry(r * 1.05, 4, Math.PI / 4) : new THREE.RingGeometry(r * .5, r * 1.12, 4); return g.rotateX(-Math.PI / 2) });
export const chevron = (s: number) => geo('v' + s, () => { const h = new THREE.Shape(); h.moveTo(-.5 * s, -.28 * s); h.lineTo(0, .22 * s); h.lineTo(.5 * s, -.28 * s); h.lineTo(.5 * s, .02 * s); h.lineTo(0, .52 * s); h.lineTo(-.5 * s, .02 * s); h.closePath(); return new THREE.ShapeGeometry(h).rotateX(-Math.PI / 2) });
export interface MO { r?: number; m?: number; e?: number; o?: number }
export function mat(color: string | number, { r = .55, m = 0, e = 0, o = 1 }: MO = {}) {
  const k = [color, r, m, e, o].join(); let x = mm.get(k);
  if (!x) { x = new THREE.MeshStandardMaterial({ color, roughness: r, metalness: m, transparent: o < 1, opacity: o }); if (e) { x.emissive = new THREE.Color(color); x.emissiveIntensity = e } mm.set(k, x); shared.add(x) }
  return x;
}
export function mesh(g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, shadow = true) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; return o }

/** Accumulateur de décor fixe : tout finit dans un seul maillage. */
export class Batch {
  parts: THREE.BufferGeometry[] = [];
  constructor(private rnd = rng(3)) { }
  add(src: THREE.BufferGeometry, m: THREE.Matrix4, top: THREE.Color, bottom: THREE.Color, delay = 0, quad = -1) {
    let g = src.clone(); if (!g.index) { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]) }
    g.applyMatrix4(m); g.computeBoundingBox(); const p = g.attributes.position, b = g.boundingBox!, n = p.count, col = new Float32Array(n * 3), dl = new Float32Array(n).fill(delay), uv = new Float32Array(n * 2), old = g.attributes.uv, c = new THREE.Color();
    const q0 = quad < 0 ? this.rnd() * 4 | 0 : quad, nr = g.attributes.normal;
    for (let i = 0; i < n; i++) { const q = nr.getY(i) > .5 ? q0 : 0; c.copy(bottom).lerp(top, (p.getY(i) - b.min.y) / (b.max.y - b.min.y || 1)); col.set([c.r, c.g, c.b], i * 3); uv[i * 2] = ((old?.getX(i) ?? 0) * .98 + .01 + (q & 1)) / 2; uv[i * 2 + 1] = ((old?.getY(i) ?? 0) * .98 + .01 + (q >> 1)) / 2 }
    const o = new THREE.BufferGeometry(); o.setIndex(g.index); o.setAttribute('position', p); o.setAttribute('normal', g.attributes.normal); o.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); o.setAttribute('color', new THREE.BufferAttribute(col, 3)); o.setAttribute('aDelay', new THREE.BufferAttribute(dl, 1)); this.parts.push(o);
  }
  build(m: THREE.Material) { if (!this.parts.length) return null; const g = mergeGeometries(this.parts)!; this.parts.forEach(p => p.dispose()); this.parts = []; const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o }
}
export const at = (x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

/** Fusionne les pièces d'un groupe qui partagent une matière. Même image, beaucoup moins d'ordres de dessin.
 *  Les pièces animées une par une portent userData.solo ; les sous-groupes animés sont traités à part. */
const fused = new Map<string, THREE.BufferGeometry>();
/** Avec une clé, la forme fusionnée est gardée : la salle suivante s'ouvre sans refaire le travail. */
export function compact<T extends THREE.Object3D>(g: T, key = ''): T {
  let sub = 0;
  const by = new Map<string, THREE.Mesh[]>();
  for (const c of g.children) { const m = c as THREE.Mesh; if (!m.isMesh) { if (!(c as THREE.Sprite).isSprite) compact(c, key && key + '/' + sub++); continue } if (m.userData.solo || m.children.length) continue; const x = m.material as THREE.Material, k = x.uuid + +m.castShadow + +m.receiveShadow + m.renderOrder; by.set(k, [...(by.get(k) ?? []), m]) }
  let nth = 0;
  for (const l of by.values()) {
    if (l.length < 2) continue; const kk = key && `${key}#${nth++}:${l.length}`; let geom = kk ? fused.get(kk) : undefined;
    const parts = geom ? [] : l.map(m => { m.updateMatrix(); const s = m.geometry, o = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'uv']) o.setAttribute(a, s.attributes[a].clone()); o.setIndex(s.index ? Array.from(s.index.array) : Array.from({ length: s.attributes.position.count }, (_, i) => i)); o.applyMatrix4(m.matrix); if (m.matrix.determinant() < 0) { const ix = o.index!; for (let i = 0; i < ix.count; i += 3) { const t = ix.getX(i); ix.setX(i, ix.getX(i + 2)); ix.setX(i + 2, t) } } return o });
    if (!geom) { geom = mergeGeometries(parts)!; if (kk) { fused.set(kk, geom); shared.add(geom) } }
    const o = new THREE.Mesh(geom, l[0].material); o.castShadow = l[0].castShadow; o.receiveShadow = l[0].receiveShadow; o.renderOrder = l[0].renderOrder; parts.forEach(p => p.dispose());
    for (const m of l) { m.removeFromParent(); if (!shared.has(m.geometry)) m.geometry.dispose() } g.add(o);
  }
  return g;
}
export const solo = <T extends THREE.Object3D>(o: T): T => { o.userData.solo = 1; return o };
