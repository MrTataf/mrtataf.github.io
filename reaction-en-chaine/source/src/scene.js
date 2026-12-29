// La scène : plateau, lumières, caméra, câbles, étincelles. Elle affiche une image enregistrée par le moteur, sans jamais agir sur lui.
import { THREE, mat, MONDES, perfore, lisse, decor, environnement, CABLES, alea } from './matieres.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { vue, canal } from './vues.js'; import { T, IMG, dents, formesMonde } from './moteur.js';
const FOV = 22, TAN = Math.tan(FOV / 2 * Math.PI / 180), mix = (a, b, k) => a + (b - a) * k;
export class Scene {
  constructor(canvas, { ombre = 2048, garder = false, alpha = false } = {}) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, powerPreference: 'high-performance', preserveDrawingBuffer: garder }); const r = this.r;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = ombre > 0; r.shadowMap.type = THREE.PCFShadowMap;
    this.s = new THREE.Scene(); this.s.environment = environnement(r); this.s.environmentIntensity = .62; this.cam = new THREE.PerspectiveCamera(FOV, 1, 1, 200);
    this.cle = new THREE.DirectionalLight('#ffe3b8', 3.1); this.cle.castShadow = true; this.cle.shadow.mapSize.set(ombre || 512, ombre || 512); this.cle.shadow.radius = 3.2; this.cle.shadow.bias = -.0006; this.cle.shadow.normalBias = .025; this.s.add(this.cle, this.cle.target);
    this.hemi = new THREE.HemisphereLight('#9fc4cf', '#6b4a33', .9); this.eclat = new THREE.PointLight('#ffd08a', 0, 9, 1.6); this.s.add(this.hemi, this.eclat);
    this.vues = new Map(); this.plateau = null; this.c = { x: 5, y: 6.5, v: 18, az: -.07, el: .13 }; this.ray = new THREE.Raycaster(); this.plan = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0); this.particules(); this.fils = new Map(); this.h = 0; this.temps = 0;
  }
  taille(w, h, pr) { this.W = w; this.H = h; this.r.setPixelRatio(pr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix() }
  // ---- plateau
  monter(n) {
    const m = this.monde = n.monde ?? 1, w = n.w || 10, h = n.h || 13, cle = JSON.stringify([m, w, h, n.zones]); if (cle === this.clePlateau) return; this.clePlateau = cle; this.w = w; this.h_ = h;
    if (this.plateau) { this.s.remove(this.plateau); this.plateau.traverse(o => o.geometry && o.geometry.dispose()) } const g = this.plateau = new THREE.Group(), D = MONDES[m];
    const B = (l, k, d, x, y, z, ma, r = .08) => { const geo = new RoundedBoxGeometry(l, k, d, 3, r), p = geo.attributes.position, no = geo.attributes.normal, u = geo.attributes.uv; for (let i = 0; i < p.count; i++) { let a = p.getX(i), b = p.getY(i); if (Math.abs(no.getY(i)) > .7) b = p.getZ(i); if (Math.abs(no.getX(i)) > .7) a = p.getZ(i); if (k > l) [a, b] = [b, a]; u.setXY(i, a * .1 + x * .3, b * .3 + y * .17) } const q = new THREE.Mesh(geo, ma); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; g.add(q); return q };
    const P = (x0, y0, x1, y1, z, ma, k) => { const geo = new THREE.PlaneGeometry(x1 - x0, y1 - y0), p = geo.attributes.position, u = geo.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, (p.getX(i) + (x0 + x1) / 2) * k, (p.getY(i) + (y0 + y1) / 2) * k); const q = new THREE.Mesh(geo, ma); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); q.receiveShadow = true; g.add(q) };
    P(0, 0, w, h, -.62, n.zones ? lisse(m) : perfore(m), n.zones ? .11 : 2);
    for (const [a, b, c, d] of n.zones || []) { const e = .3; const x0 = Math.max(0, a - e), y0 = Math.max(0, b - e), x1 = Math.min(w, c + e), y1 = Math.min(h, d + e); P(x0, y0, x1, y1, -.585, perfore(m), 2); for (const [l, k, x, y] of [[x1 - x0 + .1, .1, (x0 + x1) / 2, y0], [x1 - x0 + .1, .1, (x0 + x1) / 2, y1], [.1, y1 - y0 + .1, x0, (y0 + y1) / 2], [.1, y1 - y0 + .1, x1, (y0 + y1) / 2]]) B(l, k, .09, x, y, -.58, mat.cadre(m), .03); for (const x of [x0, x1]) for (const y of [y0, y1]) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .06, 18).rotateX(Math.PI / 2), mat.laiton()); v.position.set(x, y, -.52); v.castShadow = true; g.add(v) } }
    const e = .42; B(w + 2 * e, e, 1.36, w / 2, -e / 2, -.1, mat.cadre(m)); B(w + 2 * e, e, 1.36, w / 2, h + e / 2, -.1, mat.cadre(m)); for (const x of [-e / 2, w + e / 2]) B(e, h, 1.3, x, h / 2, -.1, mat.cadre(m));
    for (const x of [-.02, w + .02]) for (const y of [-.02, h + .02]) { const c = B(.86, .86, 1.42, x + (x < 1 ? -.2 : .2), y + (y < 1 ? -.2 : .2), -.1, mat.laiton(), .1); const v = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .08, 6).rotateX(Math.PI / 2), mat.sombre()); v.position.set(c.position.x, c.position.y, .64); v.castShadow = true; g.add(v) }
    const f = new THREE.Mesh(new THREE.PlaneGeometry(156, 59), decor(m)); f.position.set(w / 2, h / 2, -14); g.add(f);
    this.s.add(g); this.cle.color.set(D.cle); this.hemi.color.set(D.ciel); this.hemi.groundColor.set(D.sol);
    this.cle.position.set(w / 2 - 7, h + 8, 15); this.cle.target.position.set(w / 2, h / 2 - .5, 0); const c = this.cle.shadow.camera, q = Math.max(w, h) * .62 + 1; c.left = -q; c.right = q; c.top = q; c.bottom = -q; c.near = 1; c.far = 50; c.updateProjectionMatrix(); this.cle.target.updateMatrixWorld();
  }
  vider() { for (const [, v] of this.vues) this.retirer(v); this.vues.clear(); for (const [, f] of this.fils) this.s.remove(f.o); this.fils.clear(); this.m = null; this.effacerTrace() }
  retirer(v) { for (const k in v.parties) this.s.remove(v.parties[k]); if (v.statique) this.s.remove(v.statique) }
  // ---- relie la machine du moteur à ses vues ; estJoueur(piece) dit si la pièce se déplace
  machine(m, estJoueur) {
    this.m = m; const vus = new Set(), ph = dents(m.pieces); this.ph = ph;
    m.pieces.forEach((p, i) => { const sig = [p.t, p.l, p.s, p.e, p.r, p.q, p.n, p.c, p.d, p.tenue, estJoueur(p), this.monde, p.t.startsWith('domino') || p.t === 'grand' ? estJoueur(p) || Math.round(p.x * 1.9) % 5 : 0].join(); let v = this.vues.get(p); if (v && v.sig !== sig) { this.retirer(v); v = null } if (!v) { v = vue(p, { joueur: estJoueur(p), monde: this.monde }); v.sig = sig; for (const k in v.parties) this.s.add(v.parties[k]); if (v.statique) this.s.add(v.statique); this.vues.set(p, v) } v.i = i; vus.add(p); if (v.statique) v.statique.position.set(p.x, p.y, 0) });
    for (const [p, v] of this.vues) if (!vus.has(p)) { this.retirer(v); this.vues.delete(p) } this.index = m.parties.map(q => ({ v: this.vues.get(m.pieces[q.i]), k: q.k, i: q.i })); this.cabler(); this.saut = true;
  }
  cabler() {
    const P = this.m.pieces, vus = new Set(); for (const a of P) if (a.e) for (const b of P) if (b !== a && (b.r === a.e || b.tenue === a.e)) {
      const cle = [a.e, a.x, a.y, b.x, b.y].join('|'); vus.add(cle); if (this.fils.has(cle)) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), z = -.5, V3 = (x, y, q = z) => new THREE.Vector3(x, y, q), k = Math.min(.9, d * .16);
      const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(a.x, a.y, -.3), V3(a.x + dx * .08, a.y + dy * .08 - .1), V3(a.x + dx * .3, a.y + dy * .3 - k * .8), V3(a.x + dx * .5, a.y + dy * .5 - k), V3(a.x + dx * .7, a.y + dy * .7 - k * .8), V3(a.x + dx * .92, a.y + dy * .92 - .1), V3(b.x, b.y, -.3)]), Math.ceil(d * 7) + 10, .038, 7), ma = new THREE.MeshStandardMaterial({ color: CABLES[a.e], roughness: .45, emissive: CABLES[a.e], emissiveIntensity: .12 }), o = new THREE.Mesh(geo, ma); o.castShadow = o.receiveShadow = true; this.s.add(o); this.fils.set(cle, { o, c: a.e, ma });
    } for (const [k, f] of this.fils) if (!vus.has(k)) { this.s.remove(f.o); f.o.geometry.dispose(); this.fils.delete(k) }
  }
  // f : numéro d'image, avec décimales
  image(f) {
    const m = this.m; if (!m) return; const n = m.images.length - 1, a = Math.min(n, Math.floor(f)), b = Math.min(n, a + 1), k = f - a, A = m.images[a], B = m.images[b], E = m.etats[a]; this.f = Math.min(f, n); this.temps = f / IMG;
    this.index.forEach(({ v, k: cle, i }, j) => { const o = v.parties[cle], x = A[j * 3], X = B[j * 3]; if (!o) return; if (x < -50) { o.visible = false; return } o.visible = true; const loin = X < -50 || Math.abs(X - x) + Math.abs(B[j * 3 + 1] - A[j * 3 + 1]) > 1.2, q = loin ? 0 : k; o.position.set(mix(x, X, q), mix(A[j * 3 + 1], B[j * 3 + 1], q), 0); o.rotation.z = mix(A[j * 3 + 2], B[j * 3 + 2], q) + (this.ph[i] || 0) });
    const base = { t: this.temps, h: this.h, saut: this.saut }; for (const [p, v] of this.vues) if (v.maj) v.maj(E[v.i], { ...base, pos: q => { const j = this.index.findIndex(z => z.i === v.i && z.k === q); return [A[j * 3], A[j * 3 + 1]] } });
    for (const [, w] of this.fils) { const t = m.recus[w.c], on = t !== undefined && t <= this.temps && f > 0; w.ma.emissiveIntensity = mix(w.ma.emissiveIntensity, on ? 1.5 : .12, this.saut ? 1 : .15) } this.saut = false;
  }
  position(i, f) { const m = this.m, j = m.parties.findIndex(q => q.i === i), g = m.images[Math.max(0, Math.min(m.images.length - 1, Math.round(f)))]; return j < 0 || g[j * 3] < -50 ? null : [g[j * 3], g[j * 3 + 1]] }
  // ---- caméra. v = hauteur de monde visible sur toute la hauteur de l'écran
  placer() { const { x, y, v, az, el } = this.c, d = v / (2 * TAN); this.cam.position.set(x + d * Math.sin(az) * Math.cos(el), y + d * Math.sin(el), d * Math.cos(az) * Math.cos(el)); this.cam.lookAt(x, y, 0); this.cam.updateMatrixWorld() }
  // cadre le rectangle du monde (x0,y0,x1,y1) dans la zone d'écran {g,h,d,b} (marges en pixels)
  cadre([x0, y0, x1, y1], q = {}) { const { g = 0, h = 0, d = 0, b = 0 } = q, W = this.W - g - d, H = this.H - h - b, v = Math.max((y1 - y0) / H, (x1 - x0) / W) * this.H, u = v / this.H; return { x: (x0 + x1) / 2 - (g - d) / 2 * u, y: (y0 + y1) / 2 + (h - b) / 2 * u, v } }
  versMonde(px, py) { this.ray.setFromCamera({ x: px / this.W * 2 - 1, y: 1 - py / this.H * 2 }, this.cam); const o = new THREE.Vector3(); return this.ray.ray.intersectPlane(this.plan, o) ? [o.x, o.y] : [0, 0] }
  versEcran(x, y, z = 0) { const p = new THREE.Vector3(x, y, z).project(this.cam); return [(p.x + 1) / 2 * this.W, (1 - p.y) / 2 * this.H] }
  // ---- étincelles, poussière, feux d'artifice, confettis
  particules() {
    const N = this.N = 700, g = new THREE.BufferGeometry(); this.P = []; for (let i = 0; i < N; i++) this.P.push({ v: 0 }); this.ip = 0; this.al = alea(77);
    this.pp = new Float32Array(N * 3); this.pc = new Float32Array(N * 4); this.ps = new Float32Array(N); g.setAttribute('position', new THREE.BufferAttribute(this.pp, 3)); g.setAttribute('c', new THREE.BufferAttribute(this.pc, 4)); g.setAttribute('t', new THREE.BufferAttribute(this.ps, 1));
    this.pts = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { e: { value: 600 } }, vertexShader: 'attribute vec4 c;attribute float t;uniform float e;varying vec4 k;void main(){k=c;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=t*e/-p.z;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec4 k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(k.rgb*(1.+a*a*1.5),k.a*a);}' })); this.pts.frustumCulled = false; this.s.add(this.pts);
    this.cf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.17, .1), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .35, metalness: .3 }), 220); this.cf.frustumCulled = false; this.cf.count = 0; this.s.add(this.cf); this.CF = [];
  }
  jet(x, y, o = {}) { const { n = 10, k = '#ffd58a', v = 3, vie = .6, t = .12, g = 6, z = .3, haut = 0 } = o, c = new THREE.Color(k), r = this.al; for (let i = 0; i < n; i++) { const a = r() * 6.283, u = (.3 + r() * .7) * v, p = this.P[this.ip = (this.ip + 1) % this.N]; Object.assign(p, { x, y, z, vx: Math.cos(a) * u, vy: Math.sin(a) * u + haut, vz: (r() - .3) * u * .7, v: vie * (.5 + r() * .5), V: vie, r: c.r, g_: c.g, b: c.b, t: t * (.6 + r() * .8), g }) } }
  confettis(x, y, n = 150) { const r = this.al, K = ['#ffc21a', '#ef6f5a', '#58b4c9', '#8fc08a', '#fff4e0']; this.CF = []; for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (r() - .5) * 1.9, u = 5 + r() * 9; this.CF.push({ x, y, z: .4 + r(), vx: Math.cos(a) * u, vy: Math.sin(a) * u, vz: r() * 2.5, a: r() * 6, b: r() * 6, w: (r() - .5) * 14, v: 3 + r() }); this.cf.setColorAt(i, new THREE.Color(K[i % 5])) } this.cf.count = n; if (this.cf.instanceColor) this.cf.instanceColor.needsUpdate = true }
  avancer(dt) {
    this.h += dt; for (let i = 0; i < this.N; i++) { const p = this.P[i]; if (p.v > 0) { p.v -= dt; p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const a = Math.max(0, p.v / p.V); this.pp[i * 3] = p.x; this.pp[i * 3 + 1] = p.y; this.pp[i * 3 + 2] = p.z; this.pc[i * 4] = p.r; this.pc[i * 4 + 1] = p.g_; this.pc[i * 4 + 2] = p.b; this.pc[i * 4 + 3] = a; this.ps[i] = p.t } else this.ps[i] = 0 } for (const k of ['position', 'c', 't']) this.pts.geometry.attributes[k].needsUpdate = true; this.pts.material.uniforms.e.value = this.H * this.r.getPixelRatio() / (2 * TAN);
    if (this.cf.count) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), un = new THREE.Vector3(1, 1, 1), z = new THREE.Vector3(0, 0, 0), p = new THREE.Vector3(); let vif = 0; this.CF.forEach((c, i) => { c.v -= dt; c.vy -= 7 * dt; const f = Math.exp(-1.6 * dt); c.vx *= f; c.vy *= f; c.x += (c.vx + Math.sin(c.a * 2) * .6) * dt; c.y += c.vy * dt; c.z += c.vz * dt * .5; c.a += c.w * dt; c.b += c.w * .7 * dt; if (c.v > 0) vif = 1; e.set(c.a, c.b, c.a * .5); m.compose(p.set(c.x, c.y, c.z), q.setFromEuler(e), c.v > .4 ? un : c.v > 0 ? un.clone().multiplyScalar(c.v / .4) : z); this.cf.setMatrixAt(i, m) }); this.cf.instanceMatrix.needsUpdate = true; if (!vif) this.cf.count = 0 }
    this.eclat.intensity *= Math.exp(-dt * 2.4);
  }
  flash(x, y, k = '#ffd08a', i = 30) { this.eclat.position.set(x, y, 1.6); this.eclat.color.set(k); this.eclat.intensity = i }
  // effets liés aux événements du moteur entre deux instants
  effets(t0, t1) {
    const m = this.m; for (const s of m.sons) if (s.t > t0 && s.t <= t1 && s.v > 2.2 && (s.a === 'metal' || s.b === 'metal' || s.a === 'cloche' || s.b === 'cloche')) { const p = m.pieces[s.i >= 0 ? s.i : s.j]; if (p) { const q = this.position(s.i >= 0 && T[p.t].cat === 'bille' ? s.i : s.j >= 0 ? s.j : s.i, t1 * IMG); q && this.jet(q[0], q[1], { n: Math.min(12, s.v * 2 | 0), v: 1.5 + s.v * .25, vie: .35, t: .09 }) } }
    for (const e of m.ev) if (e.t > t0 && e.t <= t1) {
      const p = m.pieces[e.i]; if (e.n === 'ressort') this.jet(e.x, e.y + .3, { n: 12, k: '#fff0c0', v: 2.6, vie: .4, haut: 1 }); if (e.n === 'canon') { this.jet(e.x, e.y, { n: 26, k: '#ffb060', v: 4, vie: .5, t: .2 }); this.flash(e.x, e.y, '#ffb060', 22) } if (e.n === 'portail') this.jet(e.x, e.y, { n: 24, k: { a: '#5ad1ff', b: '#ffb03a', c: '#8dff7a' }[p.q || 'a'], v: 3, vie: .6, g: 0 }); if (e.n === 'etoile') { this.jet(e.x, e.y, { n: 30, k: '#ffd23c', v: 3.4, vie: .8, g: 2, t: .16 }); this.flash(e.x, e.y, '#ffd23c', 16) } if (e.n === 'bouton' || e.n === 'manette' || e.n === 'dring' || e.n === 'cadran') this.jet(e.x, e.y, { n: 9, k: canal(p) || '#fff', v: 2, vie: .5, g: 0 }); if (e.n === 'casse') this.jet(e.x, e.y, { n: 24, k: '#ffd98a', v: 2.4, vie: .7, t: .16 });
      if (e.n === 'but') { if (p.t === 'fusee') (this.tirs ||= []).push({ t: e.t + .8 + (e.i % 5) * .28, x: e.x + (e.i % 3 - 1) * 1.3, y: Math.min(this.h_ - 1.5, e.y + 8 + (e.i % 4)), k: ['#ff6a5a', '#ffd23c', '#5ad1ff', '#b07cff', '#8dff7a'][e.i % 5] }); this.flash(e.x, e.y, '#ffd08a', 40); this.jet(e.x, e.y, { n: 40, k: '#ffd58a', v: 4.6, vie: .9, t: .16, g: 3 }) }
    } if (this.tirs) { for (const q of this.tirs) if (q.t > t0 && q.t <= t1) { this.jet(q.x, q.y, { n: 90, k: q.k, v: 5.5, vie: 1.3, g: 2.4, t: .2 }); this.jet(q.x, q.y, { n: 30, k: '#fff', v: 2, vie: .8, g: 2 }); this.flash(q.x, q.y, q.k, 60) } if (t1 < t0) this.tirs = null }
  }
  // chemin de la dernière tentative
  trace(pts) { this.effacerTrace(); if (!pts.length) return; const o = new THREE.InstancedMesh(new THREE.SphereGeometry(.055, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .5, depthWrite: false }), pts.length), m = new THREE.Matrix4(); pts.forEach(([x, y], i) => { m.makeTranslation(x, y, .05); o.setMatrixAt(i, m) }); o.frustumCulled = false; this.tr = o; this.s.add(o) }
  effacerTrace() { if (this.tr) { this.s.remove(this.tr); this.tr = null } }
  rendre() { this.placer(); this.r.render(this.s, this.cam) }
}
// Vignettes des pièces, photographiées par le vrai rendu.
let ph; const vign = {};
export function vignette(p, joueur = true, monde = 1, T_ = 132) {
  const cle = JSON.stringify([p, joueur, monde, T_]); if (vign[cle]) return vign[cle];
  if (!ph) { ph = new Scene(document.createElement('canvas'), { ombre: 0, garder: true, alpha: true }); ph.s.background = null; ph.cle.position.set(-6, 9, 12) } ph.taille(T_, T_, 1); ph.monde = monde;
  const q = { a: 0, s: 1, ...p, x: 0, y: 0 }; if (!p.a && ['planche'].includes(p.t)) q.a = -18; if (p.tenue) q.tenue = 0; const F = formesMonde(q); let a = 9, b = 9, c = -9, d = -9; for (const f of F) for (const [x, y, r] of f.c ? [f.c] : f.v.map(z => [...z, 0])) { a = Math.min(a, x - r); b = Math.min(b, y - r); c = Math.max(c, x + r); d = Math.max(d, y + r) }
  const v = vue(q, { joueur, monde }), o = []; for (const k in v.parties) { const z = v.parties[k]; if (k === 'b0') z.position.set(-1.5, -(q.s > 0 ? 1.2 : 3), 0); if (k === 'b1') z.position.set(1.5, -(q.s > 0 ? 3 : 1.2), 0); if (T[p.t].tourne) z.rotation.z = q.a * Math.PI / 180; if (p.t === 'bascule') z.rotation.z = .3; if (p.t === 'marteau') z.rotation.z = -1.75; if (p.t === 'manette') k === 'b' && (z.rotation.z = .42); if (p.t === 'trappe') z.position.x = -.8; o.push(z) } if (v.statique && p.t !== 'porte') o.push(v.statique); ph.s.add(...o); if (v.maj) v.maj(0, { t: 0, h: 0, saut: 1, pos: k => [0, v.parties[k] ? v.parties[k].position.y : 0] });
  if (p.t === 'gong') b -= .1; ph.c = { x: (a + c) / 2, y: (b + d) / 2, v: Math.max(c - a, d - b, .75) * 1.22, az: -.3, el: .3 }; ph.rendre(); ph.s.remove(...o); return vign[cle] = ph.r.domElement.toDataURL('image/png');
}
