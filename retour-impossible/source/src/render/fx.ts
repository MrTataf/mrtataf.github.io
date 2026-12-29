import * as THREE from 'three';
import { glowTex } from './textures';
const N = 360;
/** Réserve unique de particules : jamais d'allocation pendant la partie. */
export class Fx {
  pts: THREE.Points; private p = new Float32Array(N * 3); private v = new Float32Array(N * 3); private c = new Float32Array(N * 3); private s = new Float32Array(N); private life = new Float32Array(N); private max = new Float32Array(N); private g = new Float32Array(N); private i = 0; private base = new Float32Array(N);
  trails: { a: THREE.Vector3; b: THREE.Vector3; t: number; c: THREE.Color }[] = [];
  mat: THREE.ShaderMaterial;
  constructor() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); g.setAttribute('size', new THREE.BufferAttribute(this.s, 1));
    this.mat = new THREE.ShaderMaterial({ uniforms: { map: { value: glowTex() }, k: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*k/-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform sampler2D map;varying vec3 c;void main(){gl_FragColor=vec4(c,1.)*texture2D(map,gl_PointCoord).a;}' });
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; this.pts.renderOrder = 5;
  }
  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, col: THREE.Color, size: number, life: number, grav = 0) { const i = this.i = (this.i + 1) % N, j = i * 3; this.p.set([x, y, z], j); this.v.set([vx, vy, vz], j); this.c.set([col.r, col.g, col.b], j); this.base[i] = size; this.life[i] = this.max[i] = life; this.g[i] = grav }
  burst(p: THREE.Vector3, color: string, n: number, o: { v?: number; up?: number; size?: number; life?: number; g?: number; ring?: boolean } = {}) { const c = new THREE.Color(color), { v = 1.4, up = 1.6, size = .18, life = .7, g = 4, ring } = o; for (let k = 0; k < n; k++) { const a = ring ? k / n * 6.283 : Math.random() * 6.283, q = ring ? v : v * (.3 + Math.random() * .7); this.spawn(p.x, p.y, p.z, Math.cos(a) * q, up * (ring ? .3 : Math.random()), Math.sin(a) * q, c, size * (.6 + Math.random() * .8), life * (.6 + Math.random() * .6), g) } }
  /** Étincelle qui voyage d'une commande à ce qu'elle ouvre. */
  link(a: THREE.Vector3, b: THREE.Vector3, color: string) { this.trails.push({ a: a.clone(), b: b.clone(), t: 0, c: new THREE.Color(color) }) }
  tick(dt: number) {
    for (const q of this.trails) { q.t += dt * 3; const k = Math.min(1, q.t), x = q.a.x + (q.b.x - q.a.x) * k, z = q.a.z + (q.b.z - q.a.z) * k, y = .15 + Math.sin(k * 3.14) * .9; for (let i = 0; i < 2; i++) this.spawn(x, y, z, (Math.random() - .5) * .3, .1, (Math.random() - .5) * .3, q.c, .26, .38) } this.trails = this.trails.filter(q => q.t < 1);
    for (let i = 0; i < N; i++) { if (this.life[i] <= 0) { this.s[i] = 0; continue } this.life[i] -= dt; const j = i * 3; this.v[j + 1] -= this.g[i] * dt; this.p[j] += this.v[j] * dt; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt; this.s[i] = this.base[i] * Math.max(0, this.life[i] / this.max[i]) }
    const a = this.pts.geometry.attributes; a.position.needsUpdate = a.color.needsUpdate = a.size.needsUpdate = true;
  }
}
