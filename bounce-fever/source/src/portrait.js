// Portraits des compagnons pour l'interface : mêmes figurines que dans le tableau, photographiées une fois.
import * as THREE from 'three'; import { Perso } from './persos.js'; import { environnement } from './matiere.js';
export class Portrait {
  constructor(rendu) { this.r = rendu; this.m = {} }
  image(nom, humeur = 'repos') {
    const k = nom + humeur; if (this.m[k]) return this.m[k]; const N = 380, r = this.r, s = new THREE.Scene(); s.environment = this.env || (this.env = environnement(r)); s.add(new THREE.HemisphereLight('#dfeaff', '#3a2a4a', 1)); const d = new THREE.DirectionalLight('#fff0d8', 2.2); d.position.set(-3, 6, 8); s.add(d); const p = new Perso(nom); p.cl = 99; p.t = 1.3; p.y0 = 0; s.add(p.g); p.reagir(humeur, 99); for (let i = 0; i < 60; i++) p.anime(1 / 60, 0, 0); const c = new THREE.PerspectiveCamera(24, 1, .1, 50), h = nom === 'spark' ? .6 : nom === 'nova' ? .52 : .42; c.position.set(.5, h + .35, nom === 'spark' ? 4 : 3.7); c.lookAt(0, h + (humeur === 'joie' ? .25 : 0), 0);
    const t = new THREE.WebGLRenderTarget(N, N, { samples: 4 }), a = r.getClearAlpha(); r.setClearAlpha(0); r.setRenderTarget(t); r.clear(); r.render(s, c); const px = new Uint8Array(N * N * 4); r.readRenderTargetPixels(t, 0, 0, N, N, px); r.setRenderTarget(null); r.setClearAlpha(a); t.dispose(); const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), im = g.createImageData(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = (y * N + x) * 4, i = ((N - 1 - y) * N + x) * 4, q = px[i + 3]; for (let j = 0; j < 3; j++) im.data[o + j] = px[i + j]; im.data[o + 3] = q } g.putImageData(im, 0, 0); return this.m[k] = cv;
  }
  dessine(c, nom, humeur) { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(this.image(nom, humeur), 0, 0, c.width, c.height) }
}
