import * as THREE from 'three';
import { compact, solo, ball, box, cyl, mat, mesh, torus } from './geo';
import { glowTex } from './textures';

export interface Look { id: string; cloak: string; trim: string; eye: string; hat: 'none' | 'leaf' | 'crown' | 'horns' | 'halo' | 'antenna' | 'hatch' | 'moon'; metal?: boolean }
export const LOOKS: (Look & { stars: number })[] = [
  { id: 'oko', stars: 0, cloak: '#d3332b', trim: '#f6d58a', eye: '#ffe9a6', hat: 'none' },
  { id: 'mousse', stars: 8, cloak: '#4f8f55', trim: '#d9e88a', eye: '#eaffb0', hat: 'leaf' },
  { id: 'givre', stars: 18, cloak: '#dcecf7', trim: '#4aa3d8', eye: '#7fe7ff', hat: 'horns' },
  { id: 'rouille', stars: 28, cloak: '#b8683a', trim: '#5b5f66', eye: '#ffb45c', hat: 'antenna', metal: true },
  { id: 'nuit', stars: 40, cloak: '#2b3566', trim: '#c5cbff', eye: '#cfd6ff', hat: 'moon' },
  { id: 'braise', stars: 52, cloak: '#2a2427', trim: '#ff7a2e', eye: '#ff9a4a', hat: 'hatch' },
  { id: 'porcelaine', stars: 66, cloak: '#f7f3ea', trim: '#d9a441', eye: '#ffd36e', hat: 'halo' },
  { id: 'royal', stars: 80, cloak: '#d8a531', trim: '#fff3c9', eye: '#ffffff', hat: 'crown', metal: true },
];

/** Oko : petit moine à remontoir. Sa clé tourne quand il avance, et à l'envers quand on annule. */
export class Hero {
  g = new THREE.Group(); body = new THREE.Group(); key = new THREE.Group(); eye!: THREE.Mesh; glow!: THREE.Sprite; feet: THREE.Mesh[] = []; tail: THREE.Mesh[] = [];
  face = Math.PI * 0; yaw = 0; wind = 0; hop = 0; squash = 0; blink = 2; look = 0; private tp: THREE.Vector3[] = []; private last = new THREE.Vector3();
  constructor(l: Look, ghost = false) {
    const m = (c: string, o = {}) => ghost ? mat('#8dffdc', { r: .3, e: .55, o: .42 }) : mat(c, o), sh = !ghost, cl = m(l.cloak, l.metal ? { r: .32, m: .7 } : { r: .8 }), tr = m(l.trim, l.metal ? { r: .3, m: .8 } : { r: .45, m: .25 }), dk = ghost ? mat('#0b2b2a', { o: .6 }) : mat('#17141c', { r: .4 });
    const lathe = (p: number[][]) => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(q[0], q[1])), 24);
    this.body.add(mesh(lathe([[0, .07], [.235, .07], [.262, .1], [.25, .2], [.215, .33], [.17, .43], [.1, .47], [0, .48]]), cl, 0, 0, 0, sh));
    this.body.add(mesh(torus(.248, .022), tr, 0, .115, 0, sh)).children[1].rotation.x = Math.PI / 2;
    const head = new THREE.Group(); head.position.set(0, .56, 0); head.rotation.x = -.5; head.scale.setScalar(1.16); this.body.add(head); const hood = mesh(new THREE.SphereGeometry(.225, 32, 24), cl, 0, 0, 0, sh); hood.scale.set(1, .98, 1); head.add(hood);
    const tip = mesh(new THREE.ConeGeometry(.12, .2, 16), cl, 0, .15, -.13, sh); tip.rotation.x = -.8; head.add(tip);
    const face = mesh(ball(.182, 40), dk, 0, -.01, .062, false); face.scale.set(1, .94, 1); head.add(face);
    const rim = mesh(torus(.168, .024, Math.PI * 2, 40), tr, 0, -.005, .125, sh); rim.scale.y = .95; head.add(rim);
    this.eye = mesh(ball(.092, 32), ghost ? mat('#eafff8', { e: 1.2 }) : mat(l.eye, { e: 1.5 }), 0, 0, .2, false); this.eye.scale.set(1, 1.12, .55); head.add(solo(this.eye)); const pu = mesh(ball(.038, 12), dk, 0, 0, .085, false); pu.scale.z = .5; this.eye.add(pu);
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: ghost ? '#8dffdc' : l.eye, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .4, transparent: true })); this.glow.scale.setScalar(.6); this.glow.position.set(0, 0, .27); head.add(this.glow);
    for (const x of [-.095, .095]) { const f = mesh(ball(.07, 12), dk, x, .05, .04, sh); f.scale.set(1, .75, 1.35); this.feet.push(solo(f)); this.g.add(f) }
    const a = mesh(cyl(.022, .022, .14, 10), tr, 0, 0, -.07, sh); a.rotation.x = Math.PI / 2; this.key.add(a);
    for (const x of [-.065, .065]) this.key.add(mesh(torus(.055, .02, Math.PI * 2, 16), tr, x, 0, -.15, sh));
    this.key.position.set(0, .33, -.2); this.body.add(this.key);
    const h = l.hat, hat = new THREE.Group(); hat.position.set(0, .2, -.03); hat.rotation.x = .3; head.add(hat);
    if (!ghost) {
      if (h === 'leaf') for (const s of [-1, 1]) { const x = mesh(ball(.09, 12), mat('#9ccc4e', { r: .6 }), s * .08, .09, 0); x.scale.set(1, .22, .5); x.rotation.z = s * .5; hat.add(x) }
      if (h === 'crown') { hat.add(mesh(new THREE.CylinderGeometry(.13, .115, .09, 5, 1, true), new THREE.MeshStandardMaterial({ color: l.trim, metalness: .8, roughness: .25, side: 2 }), 0, .06, 0)); for (let i = 0; i < 5; i++) hat.add(mesh(ball(.028, 8), mat('#ff4f6d', { e: .5 }), Math.sin(i * 1.2566) * .13, .13, Math.cos(i * 1.2566) * .13)) }
      if (h === 'horns') for (const s of [-1, 1]) { const x = mesh(new THREE.ConeGeometry(.045, .2, 6), mat('#9fe6ff', { r: .15, e: .25 }), s * .13, .05, .02); x.rotation.z = -s * .45; hat.add(x) }
      if (h === 'halo') { const x = mesh(torus(.17, .018), mat('#ffd36e', { e: 1.2 }), 0, .17, 0, false); x.rotation.x = Math.PI / 2; hat.add(x) }
      if (h === 'antenna') { hat.add(mesh(cyl(.012, .012, .2, 6), tr, 0, .1, 0), mesh(ball(.04, 10), mat('#ff9a3c', { e: 1.4 }), 0, .21, 0)) }
      if (h === 'hatch') for (let i = 0; i < 3; i++) { const x = mesh(new THREE.ConeGeometry(.04 - i * .006, .15 - i * .03, 5), mat('#ff7a2e', { e: .9 }), 0, .06 - i * .05, .04 - i * .1); x.rotation.x = -i * .5; hat.add(x) }
      if (h === 'moon') { const x = mesh(torus(.085, .024, Math.PI * 1.25, 20), mat('#f1ecc8', { e: .7 }), 0, .15, 0); x.rotation.z = -.6; hat.add(x) }
    }
    compact(this.body); this.g.add(this.body);
    for (let i = 0; i < 6; i++) { const t = mesh(box(.12 - i * .012, .03, .1, .012), tr, 0, 0, 0, sh); this.tail.push(t); this.tp.push(new THREE.Vector3()) }
  }
  attach(s: THREE.Object3D) { s.add(this.g, ...this.tail) }
  detach() { this.g.removeFromParent(); this.tail.forEach(t => t.removeFromParent()) }
  show(v: boolean) { this.g.visible = v; this.tail.forEach(t => t.visible = v) }
  /** Regarde dans la direction d : 0 haut, 1 droite, 2 bas, 3 gauche. */
  turn(d: number) { this.face = [Math.PI, Math.PI / 2, 0, -Math.PI / 2][d] }
  tick(t: number, dt: number) {
    let a = this.face - this.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); this.yaw += a * Math.min(1, dt * 18); this.g.rotation.y = this.yaw;
    this.squash *= Math.exp(-dt * 9); const br = Math.sin(t * 2.4) * .012, q = this.squash;
    this.body.scale.set(1 + q * .35 - br * .5, 1 - q * .5 + br, 1 + q * .35 - br * .5); this.body.position.y = this.hop;
    this.feet.forEach((f, i) => { f.position.y = .05 + this.hop * .75; f.position.z = .04 + (this.hop > .01 ? Math.sin(this.hop * 14 + i * 3) * .06 : 0) });
    this.wind *= Math.exp(-dt * 2.6); this.key.rotation.z += (this.wind * 9 + .25) * dt;
    this.blink -= dt; if (this.blink < 0) this.blink = 2 + Math.random() * 3.5; const b = this.blink < .12 ? .12 : 1; this.eye.scale.y = 1.12 * b; this.glow.material.opacity = .32 * b + Math.sin(t * 3) * .05;
    this.eye.position.x = Math.sin(t * .7) * .018;
    // écharpe : une chaîne qui suit avec retard
    const back = new THREE.Vector3(0, .42 + this.hop, -.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw).add(this.g.position), dir = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    if (this.last.distanceToSquared(this.g.position) > 4) this.tp.forEach((p, i) => p.copy(back).addScaledVector(dir, i * .08)); this.last.copy(this.g.position);
    this.tp.forEach((p, i) => { const prev = i ? this.tp[i - 1] : back, want = prev.clone().addScaledVector(dir, i ? .085 : 0); want.y -= i ? .035 : 0; want.x += Math.sin(t * 3.4 - i * .8) * .012 * i; p.lerp(want, i ? 1 - Math.exp(-dt * 16) : 1); p.y = Math.max(p.y, this.g.position.y + .04); const m = this.tail[i]; m.position.copy(p); m.lookAt(prev.x, prev.y, prev.z + 1e-4) });
  }
}
