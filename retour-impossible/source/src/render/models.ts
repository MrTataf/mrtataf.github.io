import * as THREE from 'three';
import { compact, solo, ball, box, chevron, cyl, glyph, mat, mesh, octa, plane, torus } from './geo';
import { beltTex, glowTex, numTex, shaftTex } from './textures';
import { CHAN, TELE, Theme } from './themes';
import { O, T } from '../engine/types';

/** Un mécanisme visible : v rejoint to, et upd dessine l'état intermédiaire. */
export interface Mech { g: THREE.Group; v: number; to: number; speed: number; upd?: (v: number, t: number, dt: number) => void; live?: boolean; num?: (n: number) => void }
const PI = Math.PI, dark = () => mat('#2c2d36', { r: .45, m: .5 }), steel = () => mat('#8d919c', { r: .35, m: .75 }), gold = () => mat('#f2c14e', { r: .28, m: .75 });
export const halo = (c: string, s: number, o = .6) => { const x = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o })); x.scale.setScalar(s); return x };
const lampMat = (c: string) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .25, roughness: .4 });
const frame = (g: THREE.Group, m: THREE.Material, s = .9, w = .07, h = .05, y = 0) => { for (const [x, z, a] of [[0, -1, 0], [0, 1, 0], [-1, 0, 1], [1, 0, 1]]) { const b = mesh(box(a ? w : s, h, a ? s : w, .02), m, x * (s - w) / 2, y, z * (s - w) / 2, false); g.add(b) } };

export function pit(g: THREE.Group, th: Theme, deep = .85) {
  const c1 = new THREE.Color(th.rock).lerp(new THREE.Color(th.floor), .3), k = new THREE.Color('#05060a');
  const geo = new THREE.BoxGeometry(.94, deep, .94); geo.scale(-1, 1, 1); const p = geo.attributes.position, col: number[] = []; for (let i = 0; i < p.count; i++) { const c = k.clone().lerp(c1, p.getY(i) > 0 ? 1 : 0); col.push(c.r, c.g, c.b) } geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  // sans couvercle
  const idx = Array.from(geo.index!.array); geo.setIndex([...idx.slice(0, 12), ...idx.slice(18)]);
  g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true }))).children.at(-1)!.position.y = -deep / 2 - .005;
}

export function crate(kind: number, th: Theme): THREE.Group {
  const g = new THREE.Group(), metal = th.pattern === 'metal' || th.pattern === 'circuit' || th.pattern === 'inlay';
  if (kind === O.CRATE) {
    const w = metal ? mat(th.pattern === 'circuit' ? '#e08a3c' : '#a9793f', { r: .5, m: .15 }) : mat(th.light ? '#b9793f' : '#c98a4b', { r: .75 }), e = metal ? mat('#5d4630', { r: .4, m: .5 }) : mat('#7d4e28', { r: .7 });
    g.add(mesh(box(.7, .64, .7, .04), w, 0, .35, 0));
    for (const x of [-.33, .33]) for (const z of [-.33, .33]) g.add(mesh(box(.13, .7, .13, .03), e, x, .36, z));
    for (const y of [.07, .65]) for (const [x, z, a] of [[0, -.33, 0], [0, .33, 0], [-.33, 0, 1], [.33, 0, 1]]) g.add(mesh(box(a ? .12 : .62, .11, a ? .62 : .12, .03), e, x, y, z));
    const d = mesh(box(.78, .05, .1, .02), e, 0, .685, 0); d.rotation.y = PI / 4; g.add(d);
    for (const x of [-.33, .33]) for (const z of [-.33, .33]) g.add(mesh(ball(.035, 8), gold(), x, .715, z, false));
  } else if (kind === O.MAGNET) {
    g.add(mesh(box(.74, .6, .74, .1), mat('#3b4258', { r: .35, m: .6 }), 0, .32, 0)); for (const y of [.16, .46]) { g.add(mesh(box(.79, .07, .79, .08), mat('#d98a4a', { r: .3, m: .8 }), 0, y, 0)) }
    const u = mesh(torus(.17, .062, PI, 20), mat('#ff4a5a', { r: .35, e: .35 }), 0, .66, -.03); u.rotation.x = -PI / 2; g.add(u);
    for (const x of [-.17, .17]) { const l = mesh(box(.124, .1, .1, .03), mat('#ff4a5a', { r: .35, e: .35 }), x, .66, .02), t = mesh(box(.124, .11, .09, .03), mat('#f5f7ff', { r: .3, e: .2 }), x, .66, .11); g.add(l, t) }
  } else {
    g.add(mesh(box(.78, .2, .78, .06), mat('#4a4f63', { r: .4, m: .5 }), 0, .12, 0)); frame(g, gold(), .8, .06, .05, .21);
    const m = mesh(box(.86, .46, .07, .02), mat('#eaf6ff', { r: .03, m: 1 }), 0, .46, 0), f = mesh(box(.92, .52, .045, .02), gold(), 0, .46, 0); m.rotation.y = f.rotation.y = kind === O.MIRROR_A ? PI / 4 : -PI / 4; g.add(m, f);
  }
  return compact(g, 'o' + kind);
}

/** Construit le mécanisme d'une case. Renvoie null si la case n'est que du décor. */
export function mech(t: number, a: number, b: number, th: Theme): Mech | null {
  const g = new THREE.Group(), M: Mech = { g, v: 0, to: 0, speed: 9 }, c = CHAN[a] ?? '#fff';
  switch (t) {
    case T.PLATE: {
      g.add(mesh(box(.86, .06, .86, .05), dark(), 0, .015, 0, false)); const l = lampMat(c), p = new THREE.Group(); p.add(mesh(box(.68, .1, .68, .06), mat('#e9e4da', { r: .5 }), 0, 0, 0)); const s = mesh(glyph(a, .23), l, 0, .053, 0, false); p.add(s); frame(g, l, .84, .05, .05, .04); g.add(p);
      const h = halo(c, 1.5, 0); h.position.y = .15; g.add(h); M.speed = 16; M.upd = v => { p.position.y = .085 - v * .075; l.emissiveIntensity = .3 + v * 1.7; h.material.opacity = v * .4 }; break;
    }
    case T.LEVER: case T.TIMER: {
      const l = lampMat(c); g.add(mesh(box(.72, .16, .72, .05), dark(), 0, .08, 0), mesh(box(.54, .22, .54, .06), mat('#d7d2c8', { r: .5 }), 0, .24, 0));
      if (t === T.LEVER) {
        const s = new THREE.Group(); s.position.y = .33; s.add(mesh(cyl(.035, .045, .36, 10), steel(), 0, .16, 0), mesh(ball(.105, 16), l, 0, .37, 0)); g.add(s); const f = mesh(glyph(a, .12), l, 0, .11, .31, false); f.rotation.x = PI / 2; f.position.set(0, .24, .275); g.add(f);
        const h = halo(c, 1.1, 0); h.position.y = .6; g.add(h); M.upd = v => { s.rotation.z = .62 - v * 1.24; l.emissiveIntensity = .15 + v * 1.8; h.material.opacity = v * .5 };
      } else {
        const d = mesh(cyl(.25, .27, .1, 24), l, 0, .4, 0), gl = new THREE.Group(); gl.position.y = .62; for (const s of [-1, 1]) { const k = mesh(new THREE.ConeGeometry(.13, .19, 14), mat('#fff3d0', { r: .1, o: .75 }), 0, s * .09, 0, false); k.rotation.x = s > 0 ? PI : 0; gl.add(k) } g.add(d, gl);
        const n = new THREE.Sprite(new THREE.SpriteMaterial({ map: numTex(b), transparent: true, depthTest: false })); n.scale.setScalar(.52); n.position.y = 1.02; n.renderOrder = 9; g.add(n); const f = mesh(glyph(a, .12), l, 0, .24, .275, false); f.rotation.x = PI / 2; g.add(f);
        M.num = k => { n.material.map = numTex(k || b); n.material.opacity = k ? 1 : .55; M.to = k ? 1 : 0; gl.userData.r = (gl.userData.r ?? 0) + PI }; M.upd = (v, _t, dt) => { l.emissiveIntensity = .15 + v * 1.7; gl.rotation.z += ((gl.userData.r ?? 0) - gl.rotation.z) * Math.min(1, dt * 9) }; M.live = true;
      } break;
    }
    case T.INVERTER: {
      g.add(mesh(cyl(.32, .38, .18, 8), dark(), 0, .09, 0), mesh(cyl(.2, .27, .14, 8), steel(), 0, .24, 0)); const o = new THREE.Group(); o.position.y = .6;
      const half = (s: number, m: THREE.Material) => { const x = mesh(new THREE.SphereGeometry(.21, 20, 10, 0, PI * 2, 0, PI / 2), m); x.rotation.x = s > 0 ? 0 : PI; return x }; o.add(half(1, mat('#ffffff', { r: .25, e: .35 })), half(-1, mat('#15131a', { r: .25 }))); const r = mesh(torus(.29, .025), gold()); r.rotation.x = PI / 2; o.add(r); g.add(o); M.speed = 7; M.live = true;
      M.upd = (v, t2) => { o.rotation.z = v * PI; o.rotation.y = t2 * .8; o.position.y = .6 + Math.sin(t2 * 2) * .025 }; break;
    }
    case T.DOOR: case T.RISER: {
      const l = lampMat(c); frame(g, l, .94, .055, .04, .012); g.add(mesh(box(.84, .02, .84, .01), dark(), 0, -.012, 0, false)); const s = new THREE.Group();
      if (t === T.DOOR) { s.add(mesh(box(.8, .64, .8, .07), mat('#3a3d4a', { r: .35, m: .6 }), 0, 0, 0)); for (const x of [-.27, .27]) s.add(mesh(box(.09, .66, .82, .02), l, x, 0, 0)); s.add(mesh(box(.42, .66, .42, .05), mat('#23252e', { r: .4, m: .4 }), 0, .005, 0)) }
      else { s.add(mesh(box(.86, .64, .86, .05), new THREE.MeshStandardMaterial({ color: new THREE.Color(th.wall).lerp(new THREE.Color('#ffffff'), .22), roughness: .8 }), 0, 0, 0)); s.add(mesh(box(.88, .08, .88, .03), l, 0, .2, 0)) }
      const y = mesh(glyph(a, t === T.DOOR ? .16 : .26), l, 0, .338, 0, false); s.add(y); if (t === T.DOOR) { const f = mesh(glyph(a, .13), l, 0, .02, .412, false); f.rotation.x = PI / 2; s.add(f) }
      g.add(s); M.upd = v => { s.position.y = .33 - v * .655; l.emissiveIntensity = .55 - v * .3; }; break;
    }
    case T.BRIDGE: {
      pit(g, th); const l = lampMat(c); frame(g, l, .96, .055, .05, .0); const s = new THREE.Group(); for (let i = 0; i < 4; i++) s.add(mesh(box(.86, .09, .19, .03), mat('#caa06a', { r: .7 }), 0, 0, -.32 + i * .213)); const y1 = mesh(glyph(a, .2), l, 0, .05, 0, false); s.add(y1); g.add(s);
      const hol = mesh(glyph(a, .22), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .5, depthWrite: false }), 0, .03, 0, false); g.add(solo(hol));
      M.upd = (v, t2) => { s.position.y = -.05 - (1 - v) * .75; s.scale.set(1, 1, .3 + v * .7); s.visible = v > .02; (hol.material as THREE.MeshBasicMaterial).opacity = (1 - v) * (.42 + Math.sin(t2 * 3) * .12); hol.visible = v < .98; l.emissiveIntensity = .3 + v * .8 }; M.live = true; break;
    }
    case T.KEY: {
      const k = new THREE.Group(); const r = mesh(torus(.13, .042), gold(), 0, .17, 0); k.add(r, mesh(cyl(.035, .035, .34, 10), gold(), 0, -.12, 0), mesh(box(.12, .05, .05, .01), gold(), .06, -.26, 0), mesh(box(.09, .05, .05, .01), gold(), .05, -.17, 0)); k.rotation.z = -.45; const h = halo('#ffd166', 1.3, .5); g.add(k, h); h.position.y = .45; M.live = true; M.speed = 6;
      M.upd = (v, t2) => { k.position.y = .46 + Math.sin(t2 * 2.2) * .05 + v * .8; k.rotation.y = t2 * 1.6 + v * 9; const s = Math.max(.001, 1 - v); k.scale.setScalar(s); h.material.opacity = .5 * s; g.visible = v < .99 }; break;
    }
    case T.LOCK: {
      const s = new THREE.Group(); s.add(mesh(box(.84, .66, .84, .07), mat('#4d3a24', { r: .5, m: .3 }), 0, 0, 0)); for (const y of [-.22, .22]) s.add(mesh(box(.88, .09, .88, .03), gold(), 0, y, 0)); const p = mesh(cyl(.17, .17, .04, 24), gold(), 0, .345, 0), hole = mesh(cyl(.055, .055, .05, 14), dark(), 0, .35, -.03), h2 = mesh(box(.05, .05, .14, .01), dark(), 0, .35, .05); s.add(p, hole, h2); const f = p.clone(); f.rotation.x = PI / 2; f.position.set(0, 0, .43); const fh = mesh(cyl(.05, .05, .05, 14), dark(), 0, .03, .435), fl = mesh(box(.045, .13, .05, .01), dark(), 0, -.05, .435); fh.rotation.x = PI / 2; s.add(f, fh, fl); g.add(s); M.speed = 5;
      M.upd = v => { s.position.y = .34 - v * .72; s.visible = v < .99 }; break;
    }
    case T.TELE: {
      const k = TELE[(a - 1) % TELE.length], r = mat(k, { e: .7 }); g.add(mesh(cyl(.43, .45, .05, 32), dark(), 0, .02, 0, false)); const r1 = mesh(torus(.37, .032), r, 0, .055, 0, false); r1.rotation.x = PI / 2; g.add(r1); const ar = new THREE.Group(); for (let i = 0; i < 3; i++) { const x = mesh(torus(.24 - i * .06, .02, PI * 1.2, 20), r, 0, .05, 0, false); x.rotation.set(PI / 2, 0, i * 2.1); ar.add(x) } g.add(ar);
      for (let i = 0; i < a; i++) g.add(mesh(ball(.035, 8), r, (i - (a - 1) / 2) * .12, .06, .44, false)); const h = halo(k, 1.5, .4); h.position.y = .2; g.add(h); M.live = true; M.upd = (_v, t2) => { ar.rotation.y = -t2 * 1.7; h.material.opacity = .32 + Math.sin(t2 * 2.5) * .1 }; break;
    }
    case T.ECHO: {
      const r = mat('#8dffdc', { e: .9 }); g.add(mesh(cyl(.44, .46, .05, 32), mat('#2b3a55', { r: .4, m: .3 }), 0, .02, 0, false)); const rs: THREE.Mesh[] = []; for (let i = 0; i < 3; i++) { const x = mesh(torus(.36 - i * .11, .022, PI * 1.72, 32), r, 0, .055, 0, false); x.rotation.set(PI / 2, 0, i * 1.3); rs.push(x); g.add(solo(x)) } const h = halo('#8dffdc', 1.7, .3); h.position.y = .2; g.add(h); M.live = true; M.upd = (v, t2) => { rs.forEach((x, i) => { x.rotation.z = (i & 1 ? 1 : -1) * t2 * (.5 + v * 2.4) + i }); h.material.opacity = .25 + v * .5 }; break;
    }
    case T.LASER: {
      g.add(mesh(box(.8, .5, .8, .08), mat('#4a4f63', { r: .35, m: .6 }), 0, .26, 0)); const n = new THREE.Group(); n.position.y = .32; n.rotation.y = -a * PI / 2; const q = mesh(cyl(.16, .2, .18, 18), gold(), 0, 0, -.4), e = mesh(ball(.11, 14), mat('#fff2c0', { e: 2 }), 0, 0, -.45, false); q.rotation.x = PI / 2; n.add(q, e); g.add(n); const o = mesh(octa(.17), mat('#ffe9a8', { e: 1 }), 0, .6, 0, false); g.add(solo(o)); const h = halo('#ffe9a8', 1.2, .5); h.position.y = .55; g.add(h); M.live = true; M.upd = (_v, t2) => { o.rotation.y = t2 }; break;
    }
    case T.RECV: {
      const l = lampMat(c); g.add(mesh(box(.78, .24, .78, .06), dark(), 0, .12, 0)); const o = mesh(octa(.25), l, 0, .52, 0); o.scale.y = 1.15; g.add(solo(o)); for (let i = 0; i < 4; i++) { const x = mesh(box(.07, .34, .07, .02), steel(), Math.cos(i * PI / 2 + PI / 4) * .4, .35, Math.sin(i * PI / 2 + PI / 4) * .4); g.add(x) } const s = mesh(glyph(a, .13), l, 0, .245, .28, false); g.add(s); const h = halo(c, 1.9, 0); h.position.y = .5; g.add(h); M.live = true; M.upd = (v, t2, dt) => { l.emissiveIntensity = .12 + v * 2; o.rotation.y += dt * (.3 + v * 3); h.material.opacity = v * .6; void t2 }; break;
    }
    case T.PIVOT: {
      g.add(mesh(cyl(.36, .42, .16, 28), dark(), 0, .08, 0), mesh(cyl(.3, .3, .05, 28), gold(), 0, .18, 0)); const m = new THREE.Group(); m.add(mesh(box(.84, .5, .06, .02), mat('#eaf6ff', { r: .03, m: 1 }), 0, .46, 0), mesh(box(.9, .56, .035, .02), gold(), 0, .46, 0)); g.add(m); M.speed = 10; M.upd = v => { m.rotation.y = PI / 4 - v * PI / 2 }; break;
    }
    case T.ONEWAY: {
      const l = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd98a', emissiveIntensity: .8 }), n = new THREE.Group(); n.rotation.y = -a * PI / 2; g.add(mesh(box(.86, .04, .86, .03), dark(), 0, .012, 0, false), n); const q = [0, 1].map(i => { const x = mesh(chevron(.52), l, 0, .04, .22 - i * .36, false); n.add(solo(x)); return x }); M.live = true; M.upd = (_v, t2) => { q.forEach((x, i) => { x.position.z = .22 - i * .36 - ((t2 * .5) % 1) * .06; x.scale.setScalar(.92 + Math.sin(t2 * 4 - i * 1.4) * .08) }) }; break;
    }
    case T.CONV: {
      const tx = beltTex().clone(); tx.needsUpdate = true; const n = new THREE.Group(); n.rotation.y = -a * PI / 2; g.add(n); const be = mesh(plane(.72, .98), new THREE.MeshStandardMaterial({ map: tx, roughness: .6, color: b ? CHAN[b - 1] : '#ffffff' }), 0, .035, 0, false); be.rotation.x = -PI / 2; (be.material as THREE.Material).userData.map = tx; n.add(solo(be)); const rail = b ? lampMat(CHAN[b - 1]) : steel(); for (const x of [-.42, .42]) n.add(mesh(box(.1, .13, .99, .03), rail, x, .04, 0)); if (b) for (const x of [-.42, .42]) { const s = mesh(glyph(b - 1, .05), mat('#ffffff', { e: .5 }), x, .11, 0, false); n.add(s) } M.live = true; M.speed = 5;
      M.upd = (v, _t, dt) => { const f = 1 - v * 2; be.scale.y = Math.abs(f) < .1 ? .1 : f; tx.offset.y -= dt * 1.1 }; break;
    }
    case T.EXIT: {
      const st = mat(th.light ? '#fffaf0' : '#f4ead2', { r: .5 }); g.add(mesh(cyl(.45, .48, .08, 36), st, 0, .03, 0, false)); const r = mesh(torus(.37, .035), gold(), 0, .085, 0, false); r.rotation.x = PI / 2; g.add(r); const d = mesh(new THREE.CircleGeometry(.34, 32), new THREE.MeshBasicMaterial({ color: '#f7b93e' }), 0, .078, 0, false); d.rotation.x = -PI / 2; g.add(d);
      // arche
      for (const x of [-.4, .4]) g.add(mesh(box(.13, .86, .16, .03), st, x, .47, -.33), mesh(box(.18, .1, .21, .03), gold(), x, .08, -.33)); const ar = mesh(torus(.4, .075, PI, 24), st, 0, .88, -.33); g.add(ar, mesh(octa(.1), mat('#ffd35c', { e: 1.2 }), 0, 1.29, -.3));
      const cm = new THREE.MeshBasicMaterial({ map: shaftTex(), color: '#ffe7a0', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: .5 }); const sh = new THREE.Mesh(new THREE.CylinderGeometry(.44, .34, 1.9, 28, 1, true), cm); sh.position.y = 1.02; g.add(solo(sh)); const h = halo('#ffe39a', 2.3, .5); h.position.y = .25; g.add(h);
      M.live = true; M.upd = (v, t2) => { cm.opacity = .34 + Math.sin(t2 * 1.8) * .07 + v * .5; h.material.opacity = .4 + Math.sin(t2 * 1.8) * .1 + v * .5; sh.scale.set(1 + v * .5, 1 + v, 1 + v * .5) }; break;
    }
    case T.RUNE: {
      const o = mesh(octa(.15), mat('#c58bff', { r: .1, e: .9 }), 0, .4, 0), h = halo('#c58bff', 1.2, .6); h.position.y = .4; g.add(solo(o), h); M.live = true; M.speed = 5; M.upd = (v, t2) => { o.rotation.y = t2 * 1.5; o.position.y = .42 + Math.sin(t2 * 2) * .06 + v; o.scale.set(1 - v, 1.5 * (1 - v), 1 - v); h.material.opacity = .6 * (1 - v); g.visible = v < .99 }; break;
    }
    default: return null;
  }
  compact(g, `m${t},${a},${b}`); M.upd?.(0, 0, 0); return M;
}
