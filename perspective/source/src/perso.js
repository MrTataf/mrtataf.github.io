// Iris, le voyageur : une cape, un capuchon, et à la place du visage un seul disque d'or.
import { Group, Mesh, BufferGeometry, BufferAttribute, Vector3, GreaterDepth, CustomBlending, SrcAlphaFactor, OneMinusSrcAlphaFactor, ShaderMaterial, CircleGeometry, DoubleSide } from 'three';
import { Geo, mel, hex } from './geo.js';
import { matiere } from './matiere.js';
export const CAPES = [ // [cape, doublure/ourlet, écharpe], étoiles nécessaires
  [0x2f3f73, 0xe9b64c, 0xe2553d, 0], [0xb23a3a, 0xf3d9a0, 0x2f3f73, 9], [0x2f7f6d, 0xf0c060, 0xf0907a, 18], [0xf4ecdc, 0xd9a441, 0x5f86ad, 30], [0x3a2a52, 0x9fe0dc, 0xb58ae0, 45], [0xd99a2e, 0xfff2cf, 0x7a2f3c, 60], [0x1c1c26, 0xffd98a, 0xffd98a, 80]];
const NU = 22, NV = 9, NE = 9;
export class Perso {
  constructor() {
    this.g = new Group(); this.corps = new Group(); this.g.add(this.corps); this.mat = matiere({ double: true }); this.dir = 0; this.cap = 0; this.t = 0; this.marche = 0; this.phase = 0; this.pose = 'attente'; this.tp = 0; this.v = new Vector3(); this.pp = new Vector3(); this.fil = [...Array(NE)].map(() => new Vector3()); this.mesh = [];
    this.fant = new ShaderMaterial({ vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,.34);}', uniforms: { c: { value: new Vector3(1, .95, .8) } }, blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneMinusSrcAlphaFactor, depthFunc: GreaterDepth, depthWrite: false, side: DoubleSide });
    this.sol = new Mesh(new CircleGeometry(.27, 24).rotateX(-Math.PI / 2), new ShaderMaterial({ vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float a;void main(){float r=length(u);gl_FragColor=vec4(.12,.08,.2,a*(1.-smoothstep(.25,1.,r)));}', uniforms: { a: { value: .42 } }, transparent: true, depthWrite: false })); this.sol.position.y = .012; this.sol.renderOrder = 3; this.g.add(this.sol);
    this.cape(0);
  }
  cape(k) {
    const [c, o, e] = CAPES[k].map(hex); this.coul = c; for (const m of this.mesh) { m.parent.remove(m); m.geometry.dispose() } this.mesh = [];
    const mk = (geo, p = this.corps) => { const m = new Mesh(geo, this.mat); m.renderOrder = 5; p.add(m); const f = new Mesh(geo, this.fant); f.renderOrder = 4; m.add(f); this.mesh.push(m); return m };
    // capuchon : une goutte penchée vers l'arrière
    const h = new Geo(), dc = mel(c, [0, 0, 0], .15); h.tourne(0, 0, 0, [[.1, -.08], [.145, -.03], [.158, .05], [.15, .12], [.118, .19], [.075, .245], [.035, .29], [.004, .33]], 18, c, { m: 6 }); h.tourne(0, 0, 0, [[.13, -.085], [.152, -.06], [.13, -.035]], 18, o, { m: 1 });
    const q = h.p; for (let i = 0; i < q.length; i += 3) { const y = q[i + 1]; if (y > .1) q[i] -= (y - .1) * (y - .1) * 2.6 } // la pointe file en arrière
    const f = new Geo(); f.a(.128, .035, 0, 3, () => { f.a(0, 0, 0, 0, () => { const S = 20, d = (r, z, col, m) => { for (let i = 0; i < S; i++) { const a = i / S * 6.2832, b = (i + 1) / S * 6.2832; f.tri([0, 0, z], [Math.cos(a) * r, Math.sin(a) * r * 1.05, z - .02], [Math.cos(b) * r, Math.sin(b) * r * 1.05, z - .02], col, m, [0, 0, 1], [0, 0, 1], [0, 0, 1]) } }; d(.108, .034, [.09, .07, .13], 5) }) });
    this.tete = new Group(); this.corps.add(this.tete); mk(h.fini([]), this.tete); mk(f.fini([]), this.tete);
    const oe = new Geo(); oe.a(0, 0, 0, 3, () => { const S = 20; for (let i = 0; i < S; i++) { const a = i / S * 6.2832, b = (i + 1) / S * 6.2832; oe.tri([0, 0, .012], [Math.cos(a) * .05, Math.sin(a) * .05, 0], [Math.cos(b) * .05, Math.sin(b) * .05, 0], [1, .84, .45], 4, [0, 0, 1], [0, 0, 1], [0, 0, 1]) } }); this.oeil = mk(oe.fini([]), this.tete); this.oeil.position.set(.168, .035, 0);
    // jambes
    const j = () => { const g = new Geo(); g.tourne(0, -.17, 0, [[.03, .02], [.028, .17]], 8, [.16, .13, .2], { m: 6 }); g.masse(.018, -.15, 0, .04, [.16, .13, .2], 6, () => .5, .6); return mk(g.fini([])) }; this.j1 = j(); this.j2 = j(); this.j1.position.set(0, .18, .055); this.j2.position.set(0, .18, -.055);
    // cape souple
    const n = NU * NV, geo = new BufferGeometry(), pos = new Float32Array(n * 3), te = new Float32Array(n * 3), ao = new Float32Array(n), ma = new Float32Array(n).fill(6), ix = []; for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) { const i = v * NU + u; const k = v >= NV - 1 ? o : v === NV - 2 ? mel(c, o, .15) : mel(mel(c, [1, 1, 1], .08), dc, v / NV); te.set(k, i * 3); ao[i] = 1 - .35 * v / NV; if (v < NV - 1) { const a = i, b = v * NU + (u + 1) % NU; ix.push(a, b, b + NU, a, b + NU, a + NU) } }
    geo.setIndex(ix); geo.setAttribute('position', new BufferAttribute(pos, 3)); geo.setAttribute('normal', new BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('teinte', new BufferAttribute(te, 3)); geo.setAttribute('ao', new BufferAttribute(ao, 1)); geo.setAttribute('mat', new BufferAttribute(ma, 1)); this.tissu = mk(geo); this.tissu.frustumCulled = false; this.tissu.children[0].frustumCulled = false;
    // écharpe : un ruban en repère monde
    const e2 = new BufferGeometry(), m = NE * 2, tc = new Float32Array(m * 3), xi = []; for (let i = 0; i < m; i++) tc.set(mel(e, [1, 1, 1], i / m * .15), i * 3); for (let i = 0; i < NE - 1; i++) xi.push(i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2); e2.setIndex(xi); e2.setAttribute('position', new BufferAttribute(new Float32Array(m * 3), 3)); e2.setAttribute('normal', new BufferAttribute(new Float32Array(m * 3), 3)); e2.setAttribute('teinte', new BufferAttribute(tc, 3)); e2.setAttribute('ao', new BufferAttribute(new Float32Array(m).fill(1), 1)); e2.setAttribute('mat', new BufferAttribute(new Float32Array(m).fill(6), 1)); this.ruban = mk(e2, this.g); this.ruban.frustumCulled = false; this.ruban.children[0].frustumCulled = false;
    const col = new Geo(); col.tourne(0, .46, 0, [[.1, 0], [.125, .025], [.12, .06], [.09, .08]], 16, e, { m: 6 }); mk(col.fini([]));
  }
  // d : pas de temps. vit : vitesse de marche (cases/s). pente : -1, 0, 1
  anime(d, vit, pente = 0, vent = 1) {
    this.t += d; this.tp += d; const T = this.t; this.marche += ((vit > .1 ? 1 : 0) - this.marche) * Math.min(1, d * 10); const m = this.marche; this.phase += d * (vit > .1 ? 11 * Math.max(.8, vit / 3) : 0);
    let da = this.cap - this.dir; while (da > Math.PI) da -= 6.28318; while (da < -Math.PI) da += 6.28318; this.dir += da * Math.min(1, d * 11); this.corps.rotation.y = -this.dir;
    const s = Math.sin(this.phase), P = this.pose, a = this.tp; let y = Math.abs(Math.cos(this.phase)) * .032 * m + Math.sin(T * 1.8) * .006 * (1 - m), inc = .1 * m + pente * .1 * m, tx = 0, ty = Math.sin(T * .5) * .16 * (1 - m), evase = 0, leve = 0, saut = 0;
    if (P === 'contemple') { const k = Math.min(1, a / .9); y -= .1 * k; tx = .28 * k; ty *= .4 } // assis, il lève la tête vers le décor
    if (P === 'decouvre') { const k = Math.sin(Math.min(1, a / .9) * Math.PI); y += .07 * k; tx = .38 * k; evase = .5 * k; if (a > .9) this.pose = 'attente' }
    if (P === 'agit') { const k = Math.sin(Math.min(1, a / .6) * Math.PI); inc += .32 * k; if (a > .6) this.pose = 'attente' }
    if (P === 'non') { const k = Math.min(1, a / .7); ty = Math.sin(k * 15) * .4 * (1 - k); if (a > .7) this.pose = 'attente' }
    if (P === 'victoire') { const k = Math.min(1, a / 1.3), e = k * k * (3 - 2 * k); saut = e * .16; evase = .55 * e; tx = .32 * e; this.corps.rotation.y = -this.dir - e * 6.2832 }
    this.corps.position.y = y + saut; this.corps.rotation.z = -inc; this.tete.position.set(.012 + inc * .02, .57, 0); this.tete.rotation.set(0, ty, tx + inc * .5);
    this.j1.rotation.z = s * .75 * m; this.j2.rotation.z = -s * .75 * m; this.j1.position.y = .18 + Math.max(0, -Math.cos(this.phase)) * .05 * m; this.j2.position.y = .18 + Math.max(0, Math.cos(this.phase)) * .05 * m;
    const cil = (T % 4.3) < .13 ? .12 : 1; this.oeil.scale.set(1, cil, 1);
    // tissu
    const A = this.tissu.geometry.attributes.position, N = this.tissu.geometry.attributes.normal; for (let v = 0; v < NV; v++) { const k = v / (NV - 1); for (let u = 0; u < NU; u++) { const b = u / NU * 6.28318, cb = Math.cos(b), sb = Math.sin(b), pli = Math.sin(b * 7) * .012 * k + Math.sin(b * 3 + T * 2.1) * .012 * k * vent, r = .072 + .135 * Math.pow(k, .8) + pli + evase * k * k * .12, ar = cb < 0 ? -cb : 0;
      let x = cb * r - ar * k * k * (.05 + .1 * m), z = sb * r + Math.sin(T * 1.6 + k * 2.4) * .012 * k * vent, yy = .53 - .42 * k + ar * k * k * (.03 * m + .02 * Math.sin(T * 3 + b)) + Math.sin(b * 7 + 1) * .006 * k; const swing = s * .02 * m * k; x += swing * sb; const i = v * NU + u; A.setXYZ(i, x, yy, z); N.setXYZ(i, cb, .32, sb) } } A.needsUpdate = N.needsUpdate = true;
    // écharpe
    this.g.updateMatrixWorld(); const w = this.g.position, F = this.fil, D = this.dir, bx = -Math.cos(D), bz = -Math.sin(D); const o = new Vector3(bx * .1, .5 + y + saut, bz * .1); const dx = w.x - this.pp.x, dy = w.y - this.pp.y, dz = w.z - this.pp.z; this.pp.copy(w); const sautMonde = Math.hypot(dx, dy, dz) > .6;
    F[0].copy(o); for (let i = 1; i < NE; i++) { const q = F[i]; if (!sautMonde) { const k = Math.min(1, i / 3); q.x -= dx * k * .9; q.y -= dy * k * .9; q.z -= dz * k * .9 } q.x += (bx * .5 + Math.sin(T * 2.3 + i * .7) * .35 * vent) * d; q.z += (bz * .5 + Math.cos(T * 1.9 + i * .8) * .35 * vent) * d; q.y -= (.62 - .5 * m) * d; const p = F[i - 1], vx = q.x - p.x, vy = q.y - p.y, vz = q.z - p.z, l = Math.hypot(vx, vy, vz) || 1, L = .062; q.set(p.x + vx / l * L, p.y + vy / l * L, p.z + vz / l * L); if (q.y < .06) q.y = .06; const rr = Math.hypot(q.x, q.z), rm = .14 + (.5 - q.y) * .2; if (rr < rm && q.y < .5) { const e = rm / (rr || 1); q.x *= e; q.z *= e } }
    const R = this.ruban.geometry.attributes.position, RN = this.ruban.geometry.attributes.normal; for (let i = 0; i < NE; i++) { const q = F[i], w2 = .034 * (1 - i / NE * .35); R.setXYZ(i * 2, q.x + bz * w2, q.y + w2 * .5, q.z - bx * w2); R.setXYZ(i * 2 + 1, q.x - bz * w2, q.y - w2 * .5, q.z + bx * w2); RN.setXYZ(i * 2, 0, 1, 0); RN.setXYZ(i * 2 + 1, bx, .3, bz) } R.needsUpdate = RN.needsUpdate = true;
  }
  prend(p) { if (this.pose !== p) { this.pose = p; this.tp = 0 } }
}
