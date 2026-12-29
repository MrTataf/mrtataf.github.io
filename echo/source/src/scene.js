// ÉCHO — rendu 3D. Lit l'état du moteur, ne le modifie jamais.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { K, hauteur, rayons, DX, DY } from './moteur.js';

export const MONDES = [ // haut et bas du ciel, pierre, accent, second accent, lumière
  { ciel: ['#1c3350', '#070b18'], pierre: '#54657e', ac: '#5fe0ff', ac2: '#ffd08a', lum: '#cfe6ff', deco: 'anneaux' },
  { ciel: ['#4a2a4e', '#120a1e'], pierre: '#6b5a78', ac: '#ff9ad5', ac2: '#8fd8ff', lum: '#ffe0ee', deco: 'pendules' },
  { ciel: ['#5a3d22', '#160d0a'], pierre: '#8a715a', ac: '#ffb45a', ac2: '#79e6d0', lum: '#ffe3bd', deco: 'ruines' },
  { ciel: ['#0f4a4c', '#04141b'], pierre: '#4b7276', ac: '#59ffd2', ac2: '#c7a2ff', lum: '#d2fff4', deco: 'eclats' },
  { ciel: ['#5b1f31', '#16060f'], pierre: '#7d525d', ac: '#ff6f7f', ac2: '#8be0ff', lum: '#ffd6d6', deco: 'inverse' },
  { ciel: ['#39434d', '#0b0e13'], pierre: '#87929c', ac: '#dfefff', ac2: '#9c8cff', lum: '#ffffff', deco: 'monolithes' },
  { ciel: ['#2f2470', '#0a0722'], pierre: '#5f58a0', ac: '#a38bff', ac2: '#ffd35f', lum: '#ddd6ff', deco: 'double' },
  { ciel: ['#17523a', '#05140f'], pierre: '#4f7a62', ac: '#9dff8a', ac2: '#ffa3c7', lum: '#e4ffd9', deco: 'pendules' },
  { ciel: ['#4c2114', '#120605'], pierre: '#6e4a40', ac: '#ff8246', ac2: '#ffe08a', lum: '#ffcfae', deco: 'chute' },
  { ciel: ['#b39a72', '#2c2140'], pierre: '#b9ab94', ac: '#fff1c4', ac2: '#78dfff', lum: '#fff4dc', deco: 'origine' },
];
export const COUL_ECHO = { normal: ['#4fd2ff', '#ff7bd0', '#ffc53d', '#6dffab', '#b392ff'], dalton: ['#56b4e9', '#e69f00', '#f0e442', '#ffffff', '#cc79a7'] };
export const COUL_CANAL = { a: '#ffb52e', b: '#2fe3c9', c: '#ff5a86', d: '#a583ff', f: '#b5f03c', g: '#ff8a3c', h: '#e8f2ff' };
export const TENUES = {
  veilleur: { cape: '#f1ead9', tete: '#1a2030', lueur: '#ffd98a', echarpe: '#ff8f4d', halo: 5.2 },
  cendre: { cape: '#59606c', tete: '#0e1116', lueur: '#ff6a5a', echarpe: '#c62f3b', halo: 5.2 },
  lagune: { cape: '#1f6f86', tete: '#07222b', lueur: '#8dffe6', echarpe: '#eafff8', halo: 4 },
  corail: { cape: '#ff8d7a', tete: '#3b1220', lueur: '#fff0a8', echarpe: '#7a2bd0', halo: 6.2832 },
  onyx: { cape: '#15171d', tete: '#000000', lueur: '#ffffff', echarpe: '#ffffff', halo: 3.1416 },
  aurore: { cape: '#7d5cff', tete: '#150b3a', lueur: '#6dffcf', echarpe: '#6dffcf', halo: 6.2832 },
  dore: { cape: '#e3a727', tete: '#3a2305', lueur: '#fff6d1', echarpe: '#7c1230', halo: 6.2832 },
  origine: { cape: '#ffffff', tete: '#ffffff', lueur: '#ffcf6a', echarpe: '#ffe9b0', halo: 6.2832 },
};
const HU = .66, V = (x, y, z) => new T.Vector3(x, y, z), col = c => new T.Color(c), lerp = (a, b, t) => a + (b - a) * t, amorti = (a, b, k, dt) => lerp(b, a, Math.exp(-k * dt));
const doux = t => t * t * (3 - 2 * t);

// ——— petites textures dessinées
function toile(n, f, rep) { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; return t }
const poly = (g, x, y, r, n, a = -Math.PI / 2) => { g.beginPath(); for (let i = 0; i < n; i++) g.lineTo(x + r * Math.cos(a + i * 2 * Math.PI / n), y + r * Math.sin(a + i * 2 * Math.PI / n)); g.closePath() };
/** Symbole d'un circuit ou d'un ÉCHO, reconnaissable sans la couleur. */
export function symbole(g, q, x, y, r) {
  g.beginPath();
  if (q === 'a' || q === 1) g.arc(x, y, r * .8, 0, 7); else if (q === 'b' || q === 2) poly(g, x, y + r * .1, r, 3); else if (q === 'c' || q === 3) poly(g, x, y, r, 4, Math.PI / 4); else if (q === 'd' || q === 4) poly(g, x, y, r, 4);
  else if (q === 'f' || q === 5) { const a = r * .32; g.rect(x - a, y - r * .9, 2 * a, r * 1.8); g.rect(x - r * .9, y - a, r * 1.8, 2 * a) } else if (q === 'g') poly(g, x, y, r, 6); else for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? r * .45 : r; g.lineTo(x + R * Math.cos(a), y + R * Math.sin(a)) }
}
const cache = {}, texte = (cle, f, n = 128) => cache[cle] ||= toile(n, f);
const tSymb = q => texte('s' + q, (g, n) => { g.fillStyle = '#fff'; symbole(g, q, n / 2, n / 2, n * .36); g.fill() });
const tNum = q => texte('n' + q, (g, n) => { g.fillStyle = '#fff'; g.font = `700 ${n * .72}px Jura, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, n / 2, n * .54) });
const tEcho = q => texte('e' + q, (g, n) => { g.strokeStyle = '#fff'; g.lineWidth = n * .07; symbole(g, q, n / 2, n / 2, n * .42); g.stroke(); g.fillStyle = '#fff'; g.font = `700 ${n * .38}px Jura, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, n / 2, n * (q === 2 ? .6 : .53)) });
const tRond = () => texte('rond', (g, n) => { const d = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); d.addColorStop(0, 'rgba(255,255,255,1)'); d.addColorStop(.35, 'rgba(255,255,255,.35)'); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = d; g.fillRect(0, 0, n, n) });
const tOmbre = () => texte('ombre', (g, n) => { const d = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); d.addColorStop(0, 'rgba(0,0,0,.75)'); d.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = d; g.fillRect(0, 0, n, n) });
const tDalle = v => texte('dalle' + v, (g, n) => {
  g.fillStyle = '#b9b9b9'; g.fillRect(0, 0, n, n); let s = v * 97 + 5; const h = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${h() < .5 ? '0,0,0' : '255,255,255'},${h() * .07})`; g.fillRect(h() * n, h() * n, 1 + h() * 3, 1 + h() * 3) }
  g.strokeStyle = 'rgba(0,0,0,.42)'; g.lineWidth = 3; g.strokeRect(17, 17, n - 34, n - 34); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; g.strokeRect(19.5, 19.5, n - 38, n - 38);
  if (v === 1) { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 2; for (const r of [28, 44]) { g.beginPath(); g.arc(n / 2, n / 2, r, h() * 6, h() * 6 + 4); g.stroke() } }
  if (v === 2) { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(17, n * .6); g.lineTo(n * .4, n * .6); g.lineTo(n * .6, n * .4); g.lineTo(n - 17, n * .4); g.stroke(); g.beginPath(); g.arc(n * .4, n * .6, 4, 0, 7); g.stroke() }
  if (v === 9) { g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { let x = n / 2 + (h() - .5) * 30, y = n / 2 + (h() - .5) * 30, a = k * 1.05 + h() * .5; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 6; i++) { a += (h() - .5) * 1.1; x += Math.cos(a) * 18; y += Math.sin(a) * 18; g.lineTo(x, y) } g.stroke() } }
}, 192);
const tChevron = () => cache.chev ||= toile(128, (g, n) => { g.strokeStyle = '#fff'; g.lineWidth = 13; g.lineJoin = 'round'; for (const y of [.1, .6]) { g.beginPath(); g.moveTo(n * .22, n * (y + .3)); g.lineTo(n / 2, n * (y + .06)); g.lineTo(n * .78, n * (y + .3)); g.stroke() } }, true);

// ——— nuanceurs
const BRUIT = `float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,s=.5;for(int i=0;i<4;i++){a+=s*br(p);p=p*2.03+7.1;s*=.5;}return a;}`;
const add = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
const nuance = (frag, u, o = {}) => new T.ShaderMaterial({ uniforms: { t: TEMPS, ...u }, vertexShader: o.vert || `varying vec2 u;varying vec3 n,v,w;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*p;}`, fragmentShader: `uniform float t;varying vec2 u;varying vec3 n,v,w;${BRUIT}${frag}`, ...add, ...o.m });
const TEMPS = { value: 0 };
const mFantome = c => nuance(`uniform vec3 c;uniform float o;void main(){float f=pow(max(0.,1.-abs(dot(normalize(n),normalize(v)))),1.6);float s=.75+.25*sin(w.y*70.-t*7.);gl_FragColor=vec4(c*(f*1.9+.38)*s,(f*.85+.34)*o);}`, { c: { value: col(c) }, o: { value: 1 } }, { m: { blending: T.NormalBlending, depthWrite: true } });
const mPuits = (c, f = 1, bas = 0) => nuance(`uniform vec3 c;uniform float f;void main(){float a=${bas ? 'smoothstep(0.,.5,u.y)*pow(max(0.,1.-u.y),.8)' : 'pow(max(0.,1.-u.y),1.7)'}*(.55+.45*fb(vec2(u.x*14.,u.y*2.-t*.12)));float b=pow(abs(dot(normalize(n),normalize(v))),1.5);gl_FragColor=vec4(c*a*b*f,1.);}`, { c: { value: col(c) }, f: { value: f } }, { m: { side: T.DoubleSide } });

export class Scene {
  constructor(cv, op = {}) {
    this.op = op; this.R = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.photo });
    this.R.shadowMap.enabled = true; this.R.shadowMap.type = T.PCFShadowMap; this.R.info.autoReset = true;
    cv.addEventListener('webglcontextlost', e => e.preventDefault());
    this.S = new T.Scene(); this.cam = new T.PerspectiveCamera(22, 1, 1, 160); this.yaw = .5; this.pit = .86; this.yaw0 = .5; this.pit0 = .86; this.dist = 22; this.centre = V(0, 0, 0); this.zoom = 1; this.secousse = 0; this.disto = 0; this.eclat = 0;
    const pm = new T.PMREMGenerator(this.R); this.S.environment = pm.fromScene(new RoomEnvironment(), .04).texture; this.S.environmentIntensity = .28;
    this.hemi = new T.HemisphereLight('#fff', '#000', 1.1); this.sol = new T.DirectionalLight('#fff', 2.6); this.sol.position.set(-6, 12, 5); this.sol.castShadow = true; this.sol.shadow.bias = -.0006; this.sol.shadow.normalBias = .03; this.sol.shadow.radius = 5;
    this.lj = new T.PointLight('#fff', .7, 3.6, 1.6); this.ls = new T.PointLight('#fff', 7, 6, 1.7);
    this.S.add(this.hemi, this.sol, this.sol.target, this.lj, this.ls);
    this.fond = new T.Group(); this.niv = new T.Group(); this.vie = new T.Group(); this.S.add(this.fond, this.niv, this.vie);
    this.ciel(); this.poussiere(); this.fx(); this.post(); this.qualite(op.qualite ?? 2); this.pal = COUL_ECHO.normal; this.tenue = 'veilleur'; this.acteurs = []; this.marges = [120, 0, 170, 0];
    this.monde(0);
  }
  qualite(q) { this.q = q; this.R.setPixelRatio(Math.min(devicePixelRatio || 1, [1, 1.5, 2][q])); this.sol.castShadow = q > 0; const m = q === 2 ? 2048 : 1024; this.sol.shadow.mapSize.set(m, m); this.sol.shadow.map?.dispose(); this.sol.shadow.map = null; this.taille() }
  taille() {
    const c = this.R.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; this.w = w; this.h = h; this.R.setSize(w, h, false); this.cam.aspect = w / h;
    const pw = this.R.domElement.width, ph = this.R.domElement.height; if (this.rt) { for (const r of [this.rt, ...this.rb]) r.dispose() }
    this.rt = new T.WebGLRenderTarget(pw, ph, { type: T.HalfFloatType, samples: this.q > 1 ? 4 : this.q ? 2 : 0 });
    const b = (d) => new T.WebGLRenderTarget(Math.max(2, pw / d | 0), Math.max(2, ph / d | 0), { type: T.HalfFloatType, depthBuffer: false }); this.rb = [b(4), b(4), b(12), b(12)]; this.cadre();
  }
  // ——— ciel et décor lointain
  ciel() {
    this.uc = { a: { value: col('#123') }, b: { value: col('#000') }, c: { value: col('#5ef') }, k: { value: 1 } };
    const m = nuance(`uniform vec3 a,b,c;uniform float k;varying vec2 q;void main(){vec2 p=q;float y=p.y*.5+.5;vec3 o=mix(b,a,smoothstep(.0,1.,y+.12*sin(p.x*2.)));float d=length(p*vec2(.85,1.)-vec2(.12,.28));o+=c*.16*exp(-d*2.4);float f=fb(p*vec2(1.6,2.6)+vec2(t*.012,-t*.008));o*=.72+.62*f;o+=a*.35*smoothstep(.55,.9,fb(p*3.+f*2.-t*.01));float r=abs(length(p-vec2(.1,.22))-.62);o+=c*.05*smoothstep(.012,.0,r);float r2=abs(length(p-vec2(.1,.22))-.86);o+=c*.03*smoothstep(.006,.0,r2);gl_FragColor=vec4(o*k,1.);}`, this.uc, { vert: 'varying vec2 q;varying vec2 u;varying vec3 n,v,w;void main(){q=position.xy;u=uv;n=v=w=vec3(0.);gl_Position=vec4(position.xy,.9999,1.);}', m: { blending: T.NoBlending, depthTest: false, transparent: false } });
    const q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = -10; this.S.add(q);
  }
  monde(i) {
    if (this.im === i) return; this.im = i; const M = this.M = MONDES[i]; this.uc.a.value.set(M.ciel[0]); this.uc.b.value.set(M.ciel[1]); this.uc.c.value.set(M.ac);
    this.hemi.color.set(M.lum); this.hemi.groundColor.set(M.ciel[0]); this.sol.color.set(M.lum); this.lj.color.set('#ffdca0'); this.ls.color.set(M.ac); this.hemi.intensity = i === 9 ? 1.1 : .8;
    this.fond.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); this.fond.clear(); this.deco(M);
  }
  deco(M) {
    let s = 11 + this.im * 7; const h = () => (s = (s * 16807) % 2147483647) / 2147483647, G = this.fond, ombre = col(M.ciel[0]).lerp(col(M.ciel[1]), .45), mat = (k = .5) => new T.MeshBasicMaterial({ color: ombre.clone().lerp(col(M.ciel[0]), k).multiplyScalar(this.im === 9 ? .8 : 1.1) }), lueur = (o = .5) => new T.MeshBasicMaterial({ color: col(M.ac).multiplyScalar(o), ...add });
    const pose = (m, x, y, z, vr = 0, vy = 0) => { m.position.set(x, y, z); m.userData = { vr, vy, y0: y, ph: h() * 6 }; G.add(m); return m };
    const anneau = (r, x, y, z, ep = .35, arc = 5) => { const a = pose(new T.Mesh(new T.TorusGeometry(r, ep, 6, 90, arc), mat(.7)), x, y, z, (h() - .5) * .06); a.rotation.set(h() * 1.2 - .6, h() * 1.2 - .6, h() * 6); const b = new T.Mesh(new T.TorusGeometry(r * .93, .035, 4, 90, arc * .9), lueur(.75)); a.add(b); return a };
    const bloc = (x, y, z, l, H, p, rot = 0) => { const m = pose(new T.Mesh(new T.BoxGeometry(l, H, p), mat(h() * .7)), x, y, z, 0, .25 + h() * .3); m.rotation.y = rot + h(); m.rotation.z = (h() - .5) * .15; const e = new T.Mesh(new T.BoxGeometry(.05, H * .55, .05), lueur(.6)); e.position.set(l / 2, 0, p / 2); m.add(e); return m };
    const n = M.deco;
    if (n === 'anneaux' || n === 'double') { anneau(13, -5, -7, -22); anneau(7, 11, -4, -16, .25, 4); if (n === 'double') anneau(13, 6, -9, -26, .35, 4.4) }
    if (n === 'pendules') for (let i = 0; i < 6; i++) { const x = -14 + i * 5.6, L = 9 + h() * 8, p = pose(new T.Group(), x, 9, -12 - h() * 12); p.userData.bal = .16 + h() * .1; p.userData.per = .35 + i * .09; const t = new T.Mesh(new T.BoxGeometry(.08, L, .08), mat(.8)); t.position.y = -L / 2; const d = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, .3, 40), mat(.6)); d.rotation.x = Math.PI / 2; d.position.y = -L; const r = new T.Mesh(new T.TorusGeometry(1.05, .04, 4, 50), lueur(.9)); r.position.set(0, -L, .2); p.add(t, d, r) }
    if (n === 'ruines' || n === 'chute') for (let i = 0; i < 13; i++) { const b = bloc(-17 + h() * 34, -7 - h() * 9, -8 - h() * 20, 1.6 + h() * 2, 6 + h() * 14, 1.6 + h() * 2); if (n === 'chute') { b.rotation.z = (h() - .5) * 1.2; b.rotation.x = (h() - .5) } }
    if (n === 'monolithes') for (let i = 0; i < 9; i++) bloc(-16 + i * 4, -8 - h() * 3, -14 - h() * 12, 2.2, 13 + h() * 9, 1);
    if (n === 'eclats') for (let i = 0; i < 26; i++) { const m = pose(new T.Mesh(new T.TetrahedronGeometry(.6 + h() * 2.1), mat(h())), -16 + h() * 32, -12 + h() * 15, -6 - h() * 20, (h() - .5) * .2, .4); m.rotation.set(h() * 6, h() * 6, 0) }
    if (n === 'inverse') { for (let i = 0; i < 9; i++) { bloc(-15 + i * 3.8, -11, -12 - h() * 10, 1.8, 9 + h() * 6, 1.8); bloc(-15 + i * 3.8 + 1, 9 + h() * 2, -16 - h() * 8, 1.8, 7 + h() * 5, 1.8) } }
    if (n === 'origine') { for (let i = 0; i < 4; i++) anneau(7 + i * 4.2, 1, -6, -20 - i, .22, 6.2832); }
  }
  poussiere() {
    const n = 260, p = new Float32Array(n * 3), g = new Float32Array(n); for (let i = 0; i < n; i++) { p.set([(Math.random() - .5) * 24, Math.random() * 14 - 6, (Math.random() - .5) * 20], i * 3); g[i] = Math.random() }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(p, 3)); G.setAttribute('g', new T.BufferAttribute(g, 1));
    this.up = { c: { value: col('#fff') }, e: { value: 1 }, t: TEMPS, sens: { value: 1 } }; const m = new T.ShaderMaterial({ uniforms: this.up, ...add, vertexShader: 'attribute float g;uniform float t,e,sens;varying float a;void main(){vec3 p=position;p.y=mod(p.y+6.+sens*t*(.08+g*.22),14.)-6.;p.x+=sin(t*.3+g*40.)*.5;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=e*(1.2+g*g*5.)*26./-q.z;a=(.25+.75*abs(sin(t*(.4+g)+g*30.)))*smoothstep(-6.,-3.,p.y)*smoothstep(8.,5.,p.y);}', fragmentShader: 'uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*smoothstep(.5,.0,d)*.8,1.);}' });
    const P = new T.Points(G, m); P.frustumCulled = false; this.S.add(P);
  }
  fx() { // réserve de particules
    const n = this.np = 700, G = this.gp = new T.BufferGeometry(); this.pp = new Float32Array(n * 3).fill(-99); this.pc = new Float32Array(n * 4); this.ps = new Float32Array(n); this.pv = Array.from({ length: n }, () => ({ l: 0 })); this.ip = 0;
    G.setAttribute('position', new T.BufferAttribute(this.pp, 3)); G.setAttribute('c', new T.BufferAttribute(this.pc, 4)); G.setAttribute('s', new T.BufferAttribute(this.ps, 1));
    const m = new T.ShaderMaterial({ uniforms: { e: this.up.e }, ...add, vertexShader: 'attribute vec4 c;attribute float s;uniform float e;varying vec4 k;void main(){k=c;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=s*e*420./-q.z;}', fragmentShader: 'varying vec4 k;void main(){vec2 p=abs(gl_PointCoord-.5);float d=max(p.x,p.y);float a=smoothstep(.5,.34,d)*.55+smoothstep(.5,.0,length(p))*.8;gl_FragColor=vec4(k.rgb*a*k.a,1.);}' });
    const P = new T.Points(G, m); P.frustumCulled = false; P.renderOrder = 5; this.S.add(P);
    this.ondes = Array.from({ length: 8 }, () => { const o = new T.Mesh(new T.RingGeometry(.94, 1, 64), new T.MeshBasicMaterial({ ...add, color: '#fff', side: T.DoubleSide })); o.rotation.x = -Math.PI / 2; o.visible = false; o.userData.l = 0; this.S.add(o); return o }); this.io = 0;
  }
  grain(x, y, z, c, o = {}) { const i = this.ip = (this.ip + 1) % this.np, p = this.pv[i], C = c.isColor ? c : col(c); p.l = p.L = o.l || .8; p.x = o.vx || 0; p.y = o.vy || 0; p.z = o.vz || 0; p.g = o.g || 0; p.f = o.f || 0; p.s = o.s || .08; p.but = o.but; p.x0 = x; p.y0 = y; p.z0 = z; this.pp.set([x, y, z], i * 3); this.pc.set([C.r, C.g, C.b, 1], i * 4); this.ps[i] = p.s }
  gerbe(p, c, n = 24, o = {}) { if (this.calme) n = n / 3 | 0; const v = o.v || 1.6; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, u = Math.random() * (o.haut ?? 1), r = v * (.4 + Math.random() * .8); this.grain(p.x + Math.cos(a) * (o.r || .1), p.y + (o.y ?? .3) + Math.random() * (o.h || .2), p.z + Math.sin(a) * (o.r || .1), c, { vx: Math.cos(a) * r, vz: Math.sin(a) * r, vy: u * v * 1.4, g: o.g ?? 2.5, f: 1.5, l: (o.l || .7) * (.6 + Math.random() * .7), s: (o.s || .07) * (.5 + Math.random()) }) } }
  onde(p, c, r = 1.3, l = .6) { const o = this.ondes[this.io = (this.io + 1) % 8]; o.position.set(p.x, p.y + .04, p.z); o.material.color.set(c); o.visible = true; o.userData = { l, L: l, r } }
  // ——— post-traitement maison : halo, grain, vignettage et distorsion temporelle
  post() {
    const q = new T.PlaneGeometry(2, 2), vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', M = (f, un) => new T.ShaderMaterial({ uniforms: un, vertexShader: vs, fragmentShader: f, depthTest: false, depthWrite: false });
    this.pq = new T.Mesh(q); this.pq.frustumCulled = false; this.pS = new T.Scene(); this.pS.add(this.pq); this.pC = new T.OrthographicCamera();
    this.mB = M('uniform sampler2D a;uniform vec2 p;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i-(i/2)*2)*2.-1.,float(i/2)*2.-1.)*p;vec3 k=clamp(texture2D(a,u+o).rgb,vec3(0.),vec3(6.));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float l=max(k.r,max(k.g,k.b));c+=k*smoothstep(.75,1.7,l);}gl_FragColor=vec4(c*.25,1.);}', { a: { value: null }, p: { value: new T.Vector2() } });
    this.mF = M('uniform sampler2D a;uniform vec2 d;varying vec2 u;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+d*1.38).rgb+texture2D(a,u-d*1.38).rgb)*.316;c+=(texture2D(a,u+d*3.23).rgb+texture2D(a,u-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { a: { value: null }, d: { value: new T.Vector2() } });
    this.uf = { a: { value: null }, b: { value: null }, c: { value: null }, d: { value: 0 }, e: { value: 0 }, m: { value: new T.Vector2(.5, .5) }, k: { value: col('#fff') }, t: TEMPS, as: { value: 1 }, g: { value: 0 } };
    this.mP = M(`uniform sampler2D a,b,c;uniform float d,e,t,as,g;uniform vec2 m;uniform vec3 k;varying vec2 u;${BRUIT}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 p=u,q=p-m;q.x*=as;float r=length(q);float w=d*(.045*sin(r*34.-t*26.)*exp(-r*1.6)+.10*r*(1.-r));vec2 dir=q/(r+1e-4);dir.x/=as;p-=dir*w;float ban=step(.93-.10*d,h2(vec2(floor(p.y*46.),floor(t*24.))))*d;p.x+=ban*(h2(vec2(floor(p.y*46.),t))-.5)*.07;float s=.0011+.011*d;vec2 o=(p-.5)*s;vec3 x=vec3(texture2D(a,p+o).r,texture2D(a,p).g,texture2D(a,p-o).b);vec3 bl=texture2D(b,p).rgb*.75+texture2D(c,p).rgb*.95;x+=bl;float l=dot(x,vec3(.3,.55,.15));x=mix(x,l*(k*.9+.35),d*.62);x+=k*d*.5*smoothstep(.05,.0,abs(r-fract(t*1.4)*1.3));x+=k*e;x=mix(x,vec3(l)*.55,g*.55);float v=smoothstep(1.25,.35,length((u-.5)*vec2(1.05,1.15)));x*=.62+.38*v;x=aces(x*1.02);x=mix(x*12.92,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));x+=(h2(u*917.+fract(t))-.5)*.022;gl_FragColor=vec4(x,1.);}`, this.uf);
  }
  passe(m, but) { this.pq.material = m; this.R.setRenderTarget(but); this.R.render(this.pS, this.pC) }
  rend() {
    const R = this.R, [a, b, c, d] = this.rb; R.setRenderTarget(this.rt); R.clear(); R.render(this.S, this.cam);
    this.mB.uniforms.a.value = this.rt.texture; this.mB.uniforms.p.value.set(1 / a.width, 1 / a.height); this.passe(this.mB, a);
    const flou = (s, t2, w, h, k) => { this.mF.uniforms.a.value = s.texture; this.mF.uniforms.d.value.set(k / w, 0); this.passe(this.mF, t2); this.mF.uniforms.a.value = t2.texture; this.mF.uniforms.d.value.set(0, k / h); this.passe(this.mF, s) };
    flou(a, b, a.width, a.height, 1); this.mF.uniforms.a.value = a.texture; this.mF.uniforms.d.value.set(1 / a.width, 0); this.passe(this.mF, c); flou(c, d, c.width, c.height, 1); if (this.q) flou(c, d, c.width, c.height, 2);
    const u = this.uf; u.a.value = this.rt.texture; u.b.value = a.texture; u.c.value = c.texture; u.d.value = this.calme ? 0 : this.disto; u.e.value = this.eclat * (this.calme ? .4 : 1); u.as.value = this.w / this.h; this.passe(this.mP, null);
  }
  // ——— construction d'une salle
  pos(i, y = 0) { return V(i % this.C.W - (this.C.W - 1) / 2, y, (i / this.C.W | 0) - (this.C.H - 1) / 2) }
  vide() { for (const g of [this.niv, this.vie]) { g.traverse(o => { if (o.geometry && !o.geometry.commun) o.geometry.dispose(); if (o.material && !o.material.commun) o.material.dispose() }); g.clear() } this.acteurs = []; this.lignes = null }
  charge(C, monde, op = {}) {
    this.monde(monde); this.vide(); this.C = C; this.grille = op.grille; const M = this.M, N = this.niv, pierre = col(M.pierre), O = this.O = { ouv: [], pl: [], cs: [], gd: [], cri: [], pq: [], lev: [], mir: [], ord: [], duo: [], frag: [], faisc: [], fos: [] };
    this.geoC ||= this.commun(); const g = this.geoC, W = C.W, H = C.H, tm = {}; let gr = 5; const h = () => (gr = (gr * 16807) % 2147483647) / 2147483647;
    const i10 = monde === 9, std = (o) => new T.MeshStandardMaterial({ roughness: .5, metalness: .25, ...o }), basic = (c, o = {}) => new T.MeshBasicMaterial({ color: col(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, ...o });
    const mesh = (geo, mat, i, y = 0, om = true) => { const m = new T.Mesh(geo, mat); m.position.copy(this.pos(i, y)); m.castShadow = m.receiveShadow = om; N.add(m); return m };
    const decal = (tex, c, i, y, t = .6, p = N, b = 1.5) => { const m = new T.Mesh(g.plan, basic(c, { map: tex, blending: T.AdditiveBlending })); m.material.color.multiplyScalar(b); m.scale.setScalar(t); m.rotation.x = -Math.PI / 2; if (p === N) m.position.copy(this.pos(i, y)); else m.position.y = y; p.add(m); return m };
    // sols, murs et piliers en instances
    const sols = [[], [], []], murs = [], pil = [];
    for (let i = 0; i < C.n; i++) {
      const k = C.k[i], y = C.h[i] * HU; if (k === K.vide) continue;
      if (![K.porte, K.pont, K.asc, K.fosse, K.fragile].includes(k)) sols[h() < .62 ? 0 : h() < .5 ? 1 : 2].push([i, y]);
      if (k === K.mur) murs.push([i, y]);
      if (k !== K.pont) pil.push([i, k === K.fosse ? -HU : k === K.fragile ? -.12 : y]);
    }
    const inst = (geo, mat, l, f) => { if (!l.length) return; const m = new T.InstancedMesh(geo, mat, l.length), q = new T.Object3D(), c = new T.Color(); l.forEach((e, j) => { q.position.copy(this.pos(e[0], e[1])); q.scale.set(1, 1, 1); q.rotation.set(0, 0, 0); f?.(q, e, c); q.updateMatrix(); m.setMatrixAt(j, q.matrix); m.setColorAt(j, c) }); m.castShadow = m.receiveShadow = true; N.add(m); return m };
    sols.forEach((l, v) => inst(g.dalle, std({ map: tDalle(v) }), l, (q, e, c) => { q.position.y -= .14; q.rotation.y = (h() * 4 | 0) * Math.PI / 2; c.copy(pierre).multiplyScalar(1.05 + h() * .32) }));
    inst(g.mur, std({ map: tDalle(0), roughness: .38, metalness: .4 }), murs, (q, e, c) => { q.position.y += .21 + h() * .03; c.copy(pierre).multiplyScalar(.62 + h() * .16) });
    if (murs.length) { const l = inst(g.lisere, new T.MeshBasicMaterial({ color: '#fff' }), murs, (q, e, c) => { q.position.y += .512; c.set(M.ac).multiplyScalar(i10 ? .9 : .42) }); l.castShadow = false }
    const mp = nuance('uniform vec3 c,b;void main(){float l=.35+.65*max(0.,n.x*.7+n.y*.4+.25);float y=u.y;gl_FragColor=vec4(mix(b,c*l,y*y),smoothstep(0.,.75,y));}', { c: { value: pierre.clone().multiplyScalar(.5) }, b: { value: col(M.ciel[1]) } }, { vert: 'varying vec2 u;varying vec3 n,v,w;void main(){u=vec2(0.,position.y+1.);vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=w=vec3(0.);gl_Position=projectionMatrix*p;}', m: { blending: T.NormalBlending, depthWrite: true } });
    const pi = inst(g.pilier, mp, pil, (q, e) => { q.position.y -= .27; q.scale.y = 1.2 + h() * 3.4 }); if (pi) { pi.castShadow = pi.receiveShadow = false; pi.renderOrder = -1 }
    // éléments
    for (let i = 0; i < C.n; i++) {
      const k = C.k[i], o = C.def[i], y = C.h[i] * HU, cc = COUL_CANAL[o.c?.[0]] || M.ac;
      if (k === K.sortie) { const G = new T.Group(); G.position.copy(this.pos(i, y)); N.add(G); const s = this.O.sortie = { G, i }; s.p = new T.Mesh(g.cone, mPuits(M.ac, 1.5)); s.p.position.y = 1.9; s.a = new T.Mesh(g.anneau, new T.MeshBasicMaterial({ color: col(M.ac).multiplyScalar(1.6) })); s.a.rotation.x = -Math.PI / 2; s.a.position.y = .03; s.b = new T.Mesh(g.anneau, new T.MeshBasicMaterial({ color: col(M.ac).multiplyScalar(1.2) })); s.b.rotation.x = -Math.PI / 2; s.b.scale.setScalar(.66); s.d = new T.Mesh(g.disque, nuance('uniform vec3 c;uniform float o;void main(){vec2 p=u-.5;float r=length(p)*2.,a=atan(p.y,p.x);float s=.5+.5*sin(a*3.+r*9.-t*2.4);gl_FragColor=vec4(c*(s*.7+.4)*smoothstep(1.,.2,r)*o,1.);}', { c: { value: col(M.ac) }, o: { value: 1 } })); s.d.rotation.x = -Math.PI / 2; s.d.position.y = .02; G.add(s.p, s.a, s.b, s.d) }
      if (k === K.porte) { const G = new T.Group(); G.position.copy(this.pos(i, y)); N.add(G); const m = new T.Mesh(g.porte, std({ color: col(cc).lerp(pierre, .72).multiplyScalar(.75), metalness: .55, roughness: .3, emissive: col(cc), emissiveIntensity: .06 })); m.castShadow = m.receiveShadow = true; const b = new T.Mesh(g.bandeau, new T.MeshBasicMaterial({ color: col(cc).multiplyScalar(1.5) })); b.position.y = .17; m.add(b); (o.c || '').split('').forEach((c, j, l) => decal(tSymb(c), COUL_CANAL[c], 0, .302, l.length > 1 ? .4 : .55, m).position.x = (j - (l.length - 1) / 2) * .4); G.add(m); const e = { m, k, i, b, inv: o.inv }; if (o.ry) e.ry = this.cadran(G, .33, M.ac2, o.ry, k), m.add(e.ry.g), e.ry.g.position.y = .306; O.ouv[C.bit[i]] = e }
      if (k === K.pont) { const u = { c: { value: col(o.c ? cc : M.ac2) }, o: { value: 0 } }; const m = new T.Mesh(g.plan, nuance('uniform vec3 c;uniform float o;void main(){vec2 p=abs(u-.5);float b=smoothstep(.43,.49,max(p.x,p.y));vec2 q=u*5.+vec2(0.,floor(mod(u.x*5.,2.))*.5);vec2 f=abs(fract(q)-.5);float x=smoothstep(.36,.5,max(f.x,f.y));float a=(x*.55+.28+.2*sin(u.y*9.-t*5.))*o+b*(.35+o*1.2);gl_FragColor=vec4(c*a,1.);}', u, { m: { side: T.DoubleSide } })); m.rotation.x = -Math.PI / 2; m.scale.setScalar(.97); m.position.copy(this.pos(i, y - .01)); N.add(m); const e = { m, k, i, u }; if (o.ry) { e.ry = this.cadran(N, .2, M.ac2, o.ry, k); e.ry.g.position.copy(this.pos(i, y + .01)) } O.ouv[C.bit[i]] = e }
      if (k === K.asc) { const m = mesh(g.dalle, std({ color: col(cc).lerp(pierre, .7), map: tDalle(1), emissive: col(cc), emissiveIntensity: .1 }), i, -.14); const l = new T.Mesh(g.lisere, new T.MeshBasicMaterial({ color: col(cc).multiplyScalar(1.3) })); l.position.y = .15; m.add(l); decal(tSymb(o.c[0]), cc, 0, .155, .42, m); const c = new T.Mesh(g.pilier, std({ color: pierre.clone().multiplyScalar(.5), metalness: .6 })); c.scale.set(.6, 1.4, .6); c.position.y = -.13; m.add(c); O.ouv[C.bit[i]] = { m, k, i } }
      if (k === K.fleche) { const t = tChevron().clone(); t.needsUpdate = true; const m = decal(t, o.c ? cc : M.ac2, i, y + .012, .86, N, 1.25); if (o.c) decal(tSymb(o.c), cc, i, y + .015, .2).position.add(V(.36, 0, .36)); O.fl = [...(O.fl || []), { m, t, d: o.d, b: C.bit[i], a: -o.d * Math.PI / 2 }]; m.rotation.z = -o.d * Math.PI / 2 }
      if (k === K.tele) { const c = { x: '#c58bff', y: '#6bf0c0' }[o.p || 'x'] || '#8fd0ff'; const m = new T.Mesh(g.disque, nuance('uniform vec3 c;void main(){vec2 p=u-.5;float r=length(p)*2.,a=atan(p.y,p.x);float s=smoothstep(.2,1.,sin(a*2.-r*11.+t*4.)*.5+.5);gl_FragColor=vec4(c*(s*1.3+.15)*smoothstep(1.,.82,r)*(r*.6+.5),1.);}', { c: { value: col(c) } })); m.rotation.x = -Math.PI / 2; m.position.copy(this.pos(i, y + .02)); m.scale.setScalar(1.12); N.add(m); const p = mesh(g.cone, mPuits(c, .8), i, y + .75, false); p.scale.set(.8, .4, .8); mesh(g.anneau, new T.MeshBasicMaterial({ color: col(c).multiplyScalar(1.4) }), i, y + .02, false).rotation.x = -Math.PI / 2; if ((o.p || 'x') === 'y') decal(tNum('Y'), c, i, y + .03, .3) }
      if (k === K.laser || k === K.recep) { const m = mesh(g.emet, std({ color: col('#20242e'), metalness: .7, roughness: .3 }), i, y + .28); const c = k === K.laser ? '#ff4d4d' : cc; if (k === K.laser) { const l = new T.Mesh(g.bille, new T.MeshBasicMaterial({ color: col(c).multiplyScalar(2.4) })); l.position.set(DX[o.d] * .3, .02, DY[o.d] * .3); m.add(l) } else { decal(tSymb(o.c), cc, 0, .29, .5, m); O.rec = [...(O.rec || []), { m, i, l: new T.Mesh(g.lisere2, new T.MeshBasicMaterial({ color: col(c) })) }]; O.rec.at(-1).l.position.y = .1; m.add(O.rec.at(-1).l) } }
      if (k === K.miroir) { mesh(g.socle, std({ color: col('#2a3040'), metalness: .6 }), i, y + .06); const m = mesh(g.glace, std({ color: '#dff2ff', metalness: 1, roughness: .04, emissive: col(M.ac), emissiveIntensity: .16 }), i, y + .36); O.mir[C.bit[i]] = { m, a: null } }
      if (k === K.present || k === K.passe) { const p = k === K.passe, c = p ? '#6ad4ff' : '#ffd98a'; const m = new T.Mesh(g.voile, nuance(`uniform vec3 c;void main(){float y=u.y;float s=${p ? 'step(.45,fract(y*9.-t*.7))*(.6+.4*h2(vec2(floor(u.x*12.),floor(t*9.))))' : '.45+.55*fb(vec2(u.x*7.,y*3.-t*.7))'};gl_FragColor=vec4(c*s*pow(max(0.,1.-y),1.1)*.62,1.);}`, { c: { value: col(c) } }, { m: { side: T.DoubleSide } })); m.position.copy(this.pos(i, y + .5)); N.add(m); decal(texte(p ? 'pp' : 'pn', (G, n) => { G.strokeStyle = G.fillStyle = '#fff'; G.lineWidth = 7; const f = (x, a) => { G.globalAlpha = a; G.beginPath(); G.arc(x, 40, 13, 0, 7); G.moveTo(x - 24, 100); G.quadraticCurveTo(x, 34, x + 24, 100); G.closePath(); p ? G.stroke() : G.fill() }; if (p) { f(46, .5); f(64, .75); f(84, 1) } else f(64, 1) }), c, i, y + .015, .8) }
      if (k === K.silence) { const m = new T.Mesh(g.plan, nuance('void main(){vec2 p=w.xz;float f=fb(p*2.2+vec2(t*.15,-t*.1)),e=max(abs(u.x-.5),abs(u.y-.5));float a=.80*smoothstep(.5,.40,e);gl_FragColor=vec4(vec3(.05,.03,.10)+vec3(.45,.3,.85)*smoothstep(.55,.75,f)*.55,a);}', {}, { m: { blending: T.NormalBlending } })); m.rotation.x = -Math.PI / 2; m.position.copy(this.pos(i, y + .012)); N.add(m); decal(texte('sil', (G, n) => { G.strokeStyle = '#fff'; G.lineWidth = 8; G.beginPath(); G.arc(64, 64, 30, 0, 7); G.moveTo(40, 88); G.lineTo(88, 40); G.stroke() }), '#9c84ff', i, y + .02, .5, N, .8) }
      if (k === K.fragile) { const m = mesh(g.dalle2, std({ map: tDalle(9), color: pierre.clone().multiplyScalar(1.7), roughness: .8 }), i, y - .06); O.frag[C.bit[i]] = { m, v: 0 } }
      if (k === K.fosse) { const l = mesh(g.lisere, new T.MeshBasicMaterial({ color: col(M.ac2).multiplyScalar(.9) }), i, .005, false); O.fos[C.bit[i]] = { l } }
      if (k === K.plaque || k === K.levier || k === K.ordre || k === K.duo) {
        const G = new T.Group(); G.position.copy(this.pos(i, y)); N.add(G); const b = new T.Mesh(g.bague, std({ color: '#232836', metalness: .7, roughness: .35 })); b.receiveShadow = true; b.position.y = .02; const m = new T.Mesh(k === K.levier ? g.carre : g.pastille, std({ color: col(cc).multiplyScalar(.55), emissive: col(cc), emissiveIntensity: .25, roughness: .35 })); m.position.y = .06; m.castShadow = true; G.add(b, m); const e = { G, m, i, c: col(cc), k };
        decal(k === K.ordre ? tNum(o.i) : tSymb(o.c), '#fff', 0, .055, k === K.ordre ? .5 : .36, m, 1.3);
        if (k === K.duo) { const a = new T.Mesh(g.anneau, new T.MeshBasicMaterial({ color: col(cc).multiplyScalar(1.3) })); a.rotation.x = -Math.PI / 2; a.scale.setScalar(1.12); a.position.y = .05; G.add(a); e.an = a }
        if (k === K.levier) { const a = decal(texte('lev', (n2) => { n2.strokeStyle = '#fff'; n2.lineWidth = 9; n2.beginPath(); n2.arc(64, 64, 50, .4, 2.6); n2.moveTo(114, 64); n2.stroke(); n2.beginPath(); n2.arc(64, 64, 50, 3.54, 5.74); n2.stroke() }), cc, 0, .054, .72, m); e.tour = a }
        if (o.n) for (let q = 0; q < o.n; q++) { const a = q / o.n * 6.283, d = new T.Mesh(g.bille, new T.MeshBasicMaterial({ color: col(cc).multiplyScalar(.5) })); d.scale.setScalar(.55); d.position.set(Math.cos(a) * .42, .05, Math.sin(a) * .42); G.add(d); (e.pts ||= []).push(d) }
        if (o.tps) { e.min = new T.Mesh(g.anneauP.clone(), new T.MeshBasicMaterial({ color: col('#fff').multiplyScalar(1.4), side: T.DoubleSide })); e.min.rotation.x = -Math.PI / 2; e.min.position.y = .07; G.add(e.min); e.b = C.bit[i]; e.tps = o.tps; decal(texte('chr', (x) => { x.strokeStyle = '#fff'; x.lineWidth = 6; for (let q = 0; q < 12; q++) { const a = q * Math.PI / 6; x.beginPath(); x.moveTo(64 + 46 * Math.cos(a), 64 + 46 * Math.sin(a)); x.lineTo(64 + 58 * Math.cos(a), 64 + 58 * Math.sin(a)); x.stroke() } }), '#fff', 0, .056, .78, m, .8) }
        O.pq.push(e);
      }
    }
    if (op.grille) { const m = new T.InstancedMesh(g.lisere, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .13, depthWrite: false }), C.n), q = new T.Object3D(); for (let i = 0; i < C.n; i++) { q.position.copy(this.pos(i, -.03)); q.updateMatrix(); m.setMatrixAt(i, q.matrix) } N.add(m) }
    // câbles : relient chaque commande à ce qu'elle ouvre
    O.cab = []; for (let i = 0; i < C.n; i++) { const o = C.def[i]; if (!o?.c || ![K.plaque, K.levier, K.ordre, K.duo, K.recep].includes(C.k[i])) continue; for (const j of [...C.ouvrants, ...C.lasers]) if (C.def[j].c?.includes(o.c)) this.cable(i, j, o.c) }
    for (const p of C.plats) if (p.c) for (let i = 0; i < C.n; i++) if (C.def[i]?.c && C.k[i] === K.plaque && (1 << 'abcdfgh'.indexOf(C.def[i].c)) & p.c) this.cable(i, p.ch[0], C.def[i].c);
    C.cristaux.forEach((i, b) => { const m = mesh(g.cristal, std({ color: M.ac2, emissive: col(M.ac2), emissiveIntensity: .9, roughness: .1, metalness: .1 }), i, C.h[i] * HU + .5); m.receiveShadow = false; const l = new T.Sprite(new T.SpriteMaterial({ map: tRond(), color: col(M.ac2).multiplyScalar(.55), ...add })); l.scale.setScalar(1.1); m.add(l); O.cri[b] = { m, v: 1, y: m.position.y } });
    C.caisses.forEach((i, b) => { const G = new T.Group(), m = new T.Mesh(g.caisse, std({ color: pierre.clone().lerp(col(M.ac2), .22), metalness: .45, roughness: .4 })); m.castShadow = m.receiveShadow = true; m.position.y = .33; G.add(m); const e = new T.LineSegments(g.aretes, new T.LineBasicMaterial({ color: col(M.ac2).multiplyScalar(.9) })); e.position.y = .33; G.add(e); for (const s of [0, 1]) { const x = new T.Mesh(g.plan, new T.MeshBasicMaterial({ map: tDalle(1), color: pierre.clone().multiplyScalar(.9), transparent: true, opacity: .4 })); x.visible = false; m.add(x) } this.vie.add(G); O.cs[b] = { G, p: null } });
    C.plats.forEach((p, b) => { const G = new T.Group(), m = new T.Mesh(g.dalle, std({ map: tDalle(1), color: pierre.clone().lerp(col(M.ac), .3), emissive: col(M.ac), emissiveIntensity: .06 })); m.position.y = -.14; m.castShadow = m.receiveShadow = true; const l = new T.Mesh(g.lisere, new T.MeshBasicMaterial({ color: col(M.ac).multiplyScalar(1.4) })); l.position.y = .01; G.add(m, l); this.vie.add(G); O.pl[b] = { G }; p.ch.forEach((c, j) => { const d = new T.Mesh(g.bille, new T.MeshBasicMaterial({ color: col(M.ac).multiplyScalar(.55) })); d.scale.setScalar(.6); d.position.copy(this.pos(c, -.2)); N.add(d) }) });
    C.gardes.forEach((q, b) => { const G = new T.Group(), m = new T.Mesh(g.garde, std({ color: '#0d0a10', metalness: .8, roughness: .2, emissive: col('#ff2a3d'), emissiveIntensity: .05 })); m.castShadow = true; m.position.y = .45; const oe = new T.Mesh(g.bille, new T.MeshBasicMaterial({ color: col('#ff3b4e').multiplyScalar(2.4) })); oe.position.set(0, .47, .24); const a = new T.Mesh(g.anneau, new T.MeshBasicMaterial({ color: col('#ff3b4e').multiplyScalar(1.7) })); a.position.y = .45; const l = decal(tRond(), '#ff2a3d', 0, .02, 1.5, G, .7); G.add(m, oe, a); this.vie.add(G); O.gd[b] = { G, a, oe } });
    // les rayons lumineux qui tombent du plafond
    if (this.q) for (let q = 0; q < 3; q++) { const m = new T.Mesh(g.cone, mPuits(M.lum, .11, 1)); m.scale.set(3 + h() * 2, 3.2, 3 + h() * 2); m.position.set((h() - .5) * W, 4.2, (h() - .5) * H); m.rotation.z = .25; N.add(m) }
    const e = Math.max(W, H) * .75 + 1, sc = this.sol.shadow.camera; sc.left = sc.bottom = -e; sc.right = sc.top = e; sc.near = 1; sc.far = 40; sc.updateProjectionMatrix();
    if (O.sortie) this.ls.position.copy(this.pos(O.sortie.i, 1)); else this.ls.position.set(0, -50, 0);
    this.cadre(); this.nAct = -1; if (!op.sans) this.etat(op.s, op.s, 0, true);
  }
  commun() {
    const r = (w, h, d, b = .04, s = 2) => new RoundedBoxGeometry(w, h, d, s, b), cadre = (l, e) => { const f = new T.Shape(); const a = l / 2, b = a - e; f.moveTo(-a, -a); f.lineTo(a, -a); f.lineTo(a, a); f.lineTo(-a, a); f.closePath(); const t = new T.Path(); t.moveTo(-b, -b); t.lineTo(-b, b); t.lineTo(b, b); t.lineTo(b, -b); t.closePath(); f.holes.push(t); return new T.ShapeGeometry(f).rotateX(-Math.PI / 2) };
    const cap = new T.LatheGeometry([[.001, 0], [.245, 0], [.262, .02], [.236, .1], [.24, .14], [.192, .32], [.158, .44], [.166, .5], [.1, .57], [.001, .58]].map(p => new T.Vector2(...p)), 22), cg = new T.LatheGeometry([[.165, -.1], [.19, 0], [.186, .1], [.15, .2], [.085, .3], [.03, .4], [.001, .43]].map(p => new T.Vector2(...p)), 24, .95, 6.283 - 1.9); { const a = cg.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i); if (y > .1) a.setZ(i, a.getZ(i) - (y - .1) * (y - .1) * 1.9) } cg.computeVertexNormals() }
    const c = new T.CylinderGeometry(.3, .42, 3.8, 28, 1, true), pil = new T.BoxGeometry(.92, 1, .92).translate(0, -.5, 0);
    const g = { dalle: r(.95, .28, .95), dalle2: r(.92, .12, .92, .03), mur: r(.93, .54, .93, .05), porte: r(.9, .6, .9, .05), bandeau: new T.BoxGeometry(.912, .05, .912), lisere: cadre(.86, .035), lisere2: new T.BoxGeometry(.84, .05, .84), pilier: pil, plan: new T.PlaneGeometry(1, 1), cone: c, anneau: new T.TorusGeometry(.36, .02, 6, 48), anneauP: new T.RingGeometry(.4, .46, 40, 1), disque: new T.CircleGeometry(.4, 40), emet: r(.8, .56, .8, .08), bille: new T.SphereGeometry(.09, 12, 10), socle: new T.CylinderGeometry(.3, .36, .12, 24), glace: r(.86, .56, .06, .02), voile: new T.CylinderGeometry(.44, .44, 1, 4, 1, true).rotateY(Math.PI / 4), bague: new T.CylinderGeometry(.42, .45, .06, 36), pastille: new T.CylinderGeometry(.33, .35, .1, 32), carre: r(.6, .1, .6, .04), cristal: new T.OctahedronGeometry(.2).scale(1, 1.5, 1), caisse: r(.76, .66, .76, .06), garde: new T.IcosahedronGeometry(.25, 1), cape: cap, tete: new T.SphereGeometry(.158, 20, 14), capuche: cg, visiere: new T.CapsuleGeometry(.024, .13, 4, 8).rotateZ(Math.PI / 2) };
    g.aretes = new T.EdgesGeometry(new T.BoxGeometry(.775, .675, .775)); for (const k in g) g[k].commun = true; return g;
  }
  cadran(p, r, c, ry, k) { const g = new T.Group(), l = []; for (let i = 0; i < ry[0]; i++) { const a = i / ry[0] * 6.283, m = new T.Mesh(this.geoC.bille, new T.MeshBasicMaterial({ color: '#fff' })); m.scale.setScalar(.5); m.position.set(Math.sin(a) * r, 0, -Math.cos(a) * r); m.userData.on = i < ry[1]; g.add(m); l.push(m) } p.add(g); return { g, l, ry, c: col(c) } }
  cable(i, j, c) {
    const W = this.C.W, a = [i % W, i / W | 0], b = [j % W, j / W | 0], pts = []; let [x, y] = a; pts.push([x, y]); const vert = Math.abs(b[1] - y) >= 1; const dec = ('abcdfgh'.indexOf(c) - 2) * .07;
    if (vert) { const my = b[1] - Math.sign(b[1] - y) * .5; pts.push([x, my], [b[0], my]) } pts.push(b);
    const v = [], ep = .022; const P = pts.map(([x, y]) => [x - (W - 1) / 2 + dec, y - (this.C.H - 1) / 2 + dec]);
    for (let q = 0; q < P.length - 1; q++) { const [x1, z1] = P[q], [x2, z2] = P[q + 1], hx = Math.abs(x2 - x1) > Math.abs(z2 - z1); if (hx ? x1 === x2 : z1 === z2) continue; const s = hx ? Math.sign(x2 - x1) : Math.sign(z2 - z1), A = hx ? [x1 - ep * s, z1 - ep, x2 + ep * s, z1 + ep] : [x1 - ep, z1 - ep * s, x1 + ep, z2 + ep * s]; const [l, t, r, d] = [Math.min(A[0], A[2]), Math.min(A[1], A[3]), Math.max(A[0], A[2]), Math.max(A[1], A[3])]; v.push(l, 0, t, l, 0, d, r, 0, t, r, 0, t, l, 0, d, r, 0, d) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: COUL_CANAL[c], transparent: true, opacity: .3, depthWrite: false })); m.position.y = .008; this.niv.add(m); this.O.cab.push({ m, bit: 1 << 'abcdfgh'.indexOf(c), c: col(COUL_CANAL[c]) });
  }
  // ——— personnages
  perso(gen) { // 0 : le joueur
    const g = this.geoC, G = new T.Group(), t = TENUES[this.tenue], A = { G, gen, cible: 0, ang: 0, pas: 0, vu: 1, x: 0, z: 0, y: 0, buter: 0, pts: [] }; let m, c;
    const sp = !gen && this.spectre; if (gen || sp) { c = gen ? this.pal[gen - 1] : '#ffffff'; m = mFantome(c); m.commun = false }
    const corps = new T.Group(); A.corps = corps; G.add(corps); const st = (o) => new T.MeshStandardMaterial({ roughness: .62, metalness: .05, ...o });
    const cape = new T.Mesh(g.cape, m || st({ color: col(t.cape).multiplyScalar(.6) })), tete = new T.Mesh(g.tete, m || st({ color: t.tete, roughness: .25 })), cap = new T.Mesh(g.capuche, m || st({ color: col(t.cape).multiplyScalar(.6), side: T.DoubleSide })), vis = new T.Mesh(g.visiere, new T.MeshBasicMaterial({ color: col(gen ? c : t.lueur).multiplyScalar(gen ? 1.6 : 2.6) })), halo = new T.Mesh(new T.TorusGeometry(.3, .015, 6, 48, gen ? 5.2 : t.halo), new T.MeshBasicMaterial({ color: col(gen ? c : t.lueur).multiplyScalar(gen ? 1.2 : 1.35) }));
    const col2 = new T.Mesh(new T.TorusGeometry(.125, .05, 8, 24), m || st({ color: t.echarpe, emissive: t.echarpe, emissiveIntensity: .25 })); col2.rotation.x = Math.PI / 2; col2.position.y = .53; col2.castShadow = !gen; corps.add(col2);
    tete.position.y = .67; cap.position.y = .66; vis.position.set(0, .685, .148); halo.position.set(0, .74, -.17); A.halo = halo; for (const q of [cape, tete, cap]) q.castShadow = !gen; corps.add(cape, tete, cap, vis, halo); A.mats = [m, vis.material, halo.material].filter(Boolean);
    const n = 9, eg = new T.BufferGeometry(); eg.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); eg.setAttribute('uv', new T.BufferAttribute(new Float32Array(Array.from({ length: n * 2 }, (_, i) => [(i >> 1) / (n - 1), i & 1]).flat()), 2)); eg.setIndex(Array.from({ length: n - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat());
    A.ech = new T.Mesh(eg, nuance('uniform vec3 c;uniform float o;void main(){gl_FragColor=vec4(c,(1.-u.x)*o);}', { c: { value: col(gen ? c : t.echarpe).multiplyScalar(gen ? 1.5 : 1.15) }, o: { value: gen ? .75 : 1 } }, { m: { side: T.DoubleSide, blending: T.NormalBlending } })); A.ech.frustumCulled = false; A.pts = Array.from({ length: n }, () => V(0, -90, 0)); this.vie.add(A.ech);
    const o = new T.Mesh(g.plan, new T.MeshBasicMaterial({ map: tOmbre(), transparent: true, depthWrite: false, opacity: gen ? .4 : .8 })); o.rotation.x = -Math.PI / 2; o.position.y = .012; o.scale.setScalar(.85); G.add(o);
    if (gen) { const s = new T.Sprite(new T.SpriteMaterial({ map: tEcho(gen), color: col(c).multiplyScalar(1.25), transparent: true, depthTest: false, depthWrite: false })); s.scale.setScalar(.34); s.position.y = 1.42; s.renderOrder = 6; G.add(s); A.num = s; const r = new T.Mesh(g.anneau, new T.MeshBasicMaterial({ color: col(c).multiplyScalar(1.1), transparent: true })); r.rotation.x = -Math.PI / 2; r.position.y = .03; r.scale.setScalar(.85); G.add(r); A.mats.push(r.material) }
    this.vie.add(G); return A;
  }
  habille(t) { this.tenue = t; this.nAct = -1 }
  acteurs_(s) { const cle = s.n + (s.j >= 0 ? 'j' : '') + this.tenue + this.pal[0]; if (this.nAct === cle) return; this.nAct = cle; for (const a of this.acteurs) { for (const o of [a.G, a.ech]) { o.removeFromParent(); o.traverse(q => { if (q.geometry && !q.geometry.commun) q.geometry.dispose(); q.material?.dispose() }) } } this.acteurs = Array.from({ length: s.n }, (_, q) => this.perso(q === s.j ? 0 : q + 1)) }
  /** Affiche le passage de l'état p à l'état s, avancement a (0 à 1). */
  etat(p, s, a, net) {
    if (!s) return; const C = this.C, O = this.O; this.acteurs_(s); const e = doux(a); this.sE = a > .5 ? s : p; const f = this.sE;
    this.acteurs.forEach((A, q) => {
      const i0 = p.a[q] ?? s.a[q], i1 = s.a[q], P0 = this.pos(i0, hauteur(C, p, i0) * HU), P1 = this.pos(i1, hauteur(C, s, i1) * HU), loin = Math.abs(P0.x - P1.x) + Math.abs(P0.z - P1.z) > 1.6; A.tp = loin ? Math.abs(a - .5) * 2 : 1; const u = loin ? (a < .5 ? 0 : 1) : e; const r = net ? 1 : 0; A.x = lerp(P0.x, P1.x, u); A.z = lerp(P0.z, P1.z, u); A.y = lerp(P0.y, P1.y, u); A.vit = i0 !== i1 && !loin ? 1 : 0; A.av = a;
      if (A.vit) A.cible = Math.atan2(P1.x - P0.x, P1.z - P0.z) + (this.arriere ? Math.PI : 0); A.viv = f.viv >> q & 1;
    });
    O.cs.forEach((c, b) => { c.p0 = p.cs[b]; }); // caisses : appariées par proximité
    const reste = s.cs.slice(); p.cs.forEach((i0, b) => { const c = O.cs[b]; if (!c) return; let k = reste.indexOf(i0); if (k < 0) k = reste.findIndex(v => Math.abs(v % C.W - i0 % C.W) + Math.abs((v / C.W | 0) - (i0 / C.W | 0)) === 1); if (k < 0) { c.but = null; return } const i1 = reste[k]; reste[k] = -9; const A = this.pos(i0, hauteur(C, p, i0) * HU), B = this.pos(i1, hauteur(C, s, i1) * HU); c.but = A.lerp(B, e) });
    for (let b = Math.max(p.cs.length, 0); b < O.cs.length; b++) O.cs[b].but = null;
    O.cs.forEach(c => { c.G.visible = !!c.but || c.chute > 0; if (c.but) { c.G.position.copy(c.but); c.chute = 0 } });
    O.pl.forEach((o, b) => { const A = this.pos(C.plats[b].ch[p.pl[b]]), B = this.pos(C.plats[b].ch[s.pl[b]]); o.G.position.copy(A.lerp(B, e)) });
    O.gd.forEach((o, b) => { const A = this.pos(p.gp[b]), B = this.pos(s.gp[b]); if (A.distanceTo(B) > .1) o.ang = Math.atan2(B.x - A.x, B.z - A.z); else o.ang = Math.atan2(DX[s.gd[b]], DY[s.gd[b]]); o.G.position.copy(A.lerp(B, e)) });
    O.fos.forEach((o, b) => { const on = f.comb >> b & 1; if (on && !o.m) { o.m = new T.Mesh(this.geoC.caisse, new T.MeshStandardMaterial({ color: col(this.M.pierre).multiplyScalar(.8), roughness: .5 })); o.m.scale.set(1.2, .9, 1.2); o.m.receiveShadow = true; o.m.position.copy(this.pos(C.fosses[b], -.31)); this.niv.add(o.m) } if (o.m) o.m.visible = !!on; o.l.visible = !on });
    this.tps = lerp(p.t, s.t, a); if (net) this.net = true;
  }
  tourne(q, d) { const A = this.acteurs[q]; if (A) A.cible = Math.atan2(DX[d], DY[d]) }
  ev(l, s) { // effets visuels des événements du moteur
    const M = this.M, ac = this.acteurs, P = i => this.pos(i, hauteur(this.C, s, i) * HU);
    for (const e of l) {
      if (e.e === 'bute') { const A = ac[e.q]; if (A) { A.cible = Math.atan2(DX[e.d], DY[e.d]); A.buter = 1; A.bd = e.d } }
      if (e.e === 'cristal') { this.gerbe(P(e.i), M.ac2, 34, { v: 2, y: .5 }); this.onde(P(e.i), M.ac2) }
      if (e.e === 'levier' || e.e === 'ordre' || e.e === 'duo') { const c = COUL_CANAL[this.C.def[e.i].c]; this.onde(P(e.i), c, 1); this.gerbe(P(e.i), c, 10, { v: 1, y: .08 }) }
      if (e.e === 'faux') this.onde(P(e.i), '#ff3040', 1.4);
      if (e.e === 'accord') for (const i of e.l) { this.onde(P(i), '#fff', 2.2, .9); this.gerbe(P(i), COUL_CANAL[this.C.def[i].c], 26, { v: 1.8 }) }
      if (e.e === 'tele') { this.gerbe(P(e.de), '#c58bff', 18, { v: 1.2, g: -1 }); this.gerbe(P(e.i), '#c58bff', 18, { v: 1.2, g: -1 }); this.onde(P(e.i), '#c58bff') }
      if (e.e === 'casse') { this.gerbe(P(e.i), M.pierre, 22, { v: .9, haut: .3, y: -.05, g: 7, s: .12, r: .3 }); const o = this.O.frag[this.C.bit[e.i]]; if (o) o.v = .01 }
      if (e.e === 'comble') { this.gerbe(P(e.i), M.ac2, 20, { v: 1.2, y: 0 }); this.secousse = .5 }
      if (e.e === 'pousse') { const p = P(e.de); this.gerbe(p, M.pierre, 6, { v: .7, haut: .3, y: 0, s: .06 }) }
      if (e.e === 'efface') { const c = e.pq === 'garde' ? '#ff4356' : e.q === s.j ? '#ffe0a0' : this.pal[e.q]; this.gerbe(P(e.i), c, 46, { v: 1.8, h: .7, g: e.pq === 'silence' ? -.6 : 1.5, l: 1.1 }); this.onde(P(e.i), c, 1.6); if (e.pq === 'garde') this.secousse = 1 }
      if (e.e === 'gagne') { const p = P(e.i); for (let i = 0; i < 5; i++) this.onde(p, i % 2 ? '#fff' : M.ac, 1.5 + i * 1.5, .7 + i * .22); this.gerbe(p, M.ac, 80, { v: 2.8, h: 1, g: -.5, l: 1.5 }); this.gerbe(p, '#fff', 40, { v: 1.6, h: 1, g: -1, l: 1.6 }) }
    }
  }
  /** Fragmentation du personnage, qui se recompose au départ. */
  fragmente(q, vers) { const A = this.acteurs[q]; if (!A) return; const t = TENUES[this.tenue], c = [col(t.cape), col(t.lueur), col(t.echarpe), col(this.M.ac)], b = this.pos(vers); const n = this.calme ? 20 : 130; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, h = Math.random() * .85, r = .24 * (1 - h * .6); this.grain(A.x + Math.cos(a) * r, A.y + h, A.z + Math.sin(a) * r, c[i & 3], { vx: Math.cos(a) * 3, vz: Math.sin(a) * 3, vy: 1 + Math.random() * 3, f: 3, l: .75 + Math.random() * .25, s: .05 + Math.random() * .1, but: [b.x + Math.cos(a) * r, h, b.z + Math.sin(a) * r] }) } this.onde(V(A.x, A.y, A.z), '#fff', 3, .7) }
  /** Traces au sol des ÉCHOS enregistrés : trajs = [{gen, pts:[index], t:[..]}] */
  traces(trajs) {
    this.lignes?.removeFromParent(); this.lignes?.traverse(o => { if (o.geometry && !o.geometry.commun) o.geometry.dispose(); o.material?.dispose() }); const G = this.lignes = new T.Group(); this.vie.add(G);
    for (const { gen, pts, y } of trajs || []) {
      const c = this.pal[gen - 1], dec = (gen - 2) * .075, v = [], ep = .03, P = pts.map((i, k) => this.pos(i, (y?.[k] || 0) * HU + .03).add(V(dec, 0, dec)));
      for (let k = 1; k < P.length; k++) { const a = P[k - 1], b = P[k], d = Math.abs(a.x - b.x) + Math.abs(a.z - b.z); if (d < .1 || d > 1.5) continue; const hx = Math.abs(a.x - b.x) > .5, x1 = Math.min(a.x, b.x) - ep, x2 = Math.max(a.x, b.x) + ep, z1 = Math.min(a.z, b.z) - ep, z2 = Math.max(a.z, b.z) + ep, Y = Math.max(a.y, b.y); v.push(x1, Y, z1, x1, Y, z2, x2, Y, z1, x2, Y, z1, x1, Y, z2, x2, Y, z2) }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); G.add(new T.Mesh(g, new T.MeshBasicMaterial({ color: col(c).multiplyScalar(1.1), transparent: true, opacity: .55, depthWrite: false })));
      let n = 0; for (let k = 1; k <= P.length; k++) { if (k < P.length && pts[k] === pts[k - 1]) { n++; continue } if (n > 1 || k === P.length) { const d = new T.Mesh(this.geoC.disque, new T.MeshBasicMaterial({ color: col(c).multiplyScalar(1.1), transparent: true, opacity: k === P.length ? .75 : .45, depthWrite: false })); d.rotation.x = -Math.PI / 2; d.position.copy(P[k - 1]); d.scale.setScalar(k === P.length ? .42 : .24); G.add(d) } n = 0 }
    }
  }
  // ——— caméra
  cadre() {
    if (!this.C) { return } const [h, d, b, g] = this.marges, W = this.w, H = this.h, uw = Math.max(80, W - g - d), uh = Math.max(80, H - h - b), c = this.cam, pts = [];
    for (let i = 0; i < this.C.n; i++) if (this.C.k[i] || this.grille) for (const [x, z] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) { const p = this.pos(i); pts.push(V(p.x + x, -.2, p.z + z), V(p.x + x, .9, p.z + z)) }
    for (const p of this.C.plats) for (const i of p.ch) pts.push(this.pos(i)); if (!pts.length) return;
    const dir = V(Math.sin(this.yaw0) * Math.cos(this.pit0), Math.sin(this.pit0), Math.cos(this.yaw0) * Math.cos(this.pit0)), dr = V(Math.cos(this.yaw0), 0, -Math.sin(this.yaw0)), ht = V().crossVectors(dir, dr); let ct = V(0, 0, 0), D = 20; const tan = Math.tan(c.fov * Math.PI / 360);
    for (let it = 0; it < 6; it++) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of pts) { const q = p.clone().sub(ct), z = D - q.dot(dir), x = q.dot(dr) / (z * tan * c.aspect), y = q.dot(ht) / (z * tan); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } const k = Math.max((x1 - x0) / 2 * W / uw, (y1 - y0) / 2 * H / uh) * 1.04; ct.add(dr.clone().multiplyScalar((x0 + x1) / 2 * D * tan * c.aspect)).add(ht.clone().multiplyScalar((y0 + y1) / 2 * D * tan)); D *= k; D = Math.max(D, 13) }
    this.dist = D; const dx = (g - d) / 2 / (W / 2), dy = (b - h) / 2 / (H / 2); this.dec = [dx, dy]; this.centre = ct; this.dr = dr; this.ht = ht;
  }
  camera(dt) {
    const t = TEMPS.value, c = this.cam, k = this.calme ? 0 : 1; this.yaw = amorti(this.yaw, this.yaw0 + k * Math.sin(t * .13) * .025, 3, dt); this.pit = amorti(this.pit, this.pit0 + k * Math.sin(t * .17) * .012, 3, dt); this.d2 = amorti(this.d2 ?? this.dist * 1.5, this.dist * this.zoom, 3.2, dt); this.c2 = (this.c2 || this.centre.clone()).lerp(this.vise || this.centre, 1 - Math.exp(-4 * dt)); this.secousse = amorti(this.secousse, 0, 6, dt);
    const s = this.secousse * k * .07, d = this.d2; c.position.set(this.c2.x + Math.sin(this.yaw) * Math.cos(this.pit) * d + (Math.random() - .5) * s, this.c2.y + Math.sin(this.pit) * d + (Math.random() - .5) * s, this.c2.z + Math.cos(this.yaw) * Math.cos(this.pit) * d); c.lookAt(this.c2);
    c.updateProjectionMatrix(); const [x, y] = this.dec || [0, 0]; c.projectionMatrix.elements[8] = -x; c.projectionMatrix.elements[9] = -y; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    this.sol.position.set(this.centre.x - 6, 13, this.centre.z + 4); this.sol.target.position.copy(this.centre); this.fond.position.set(this.c2.x, 0, this.c2.z); this.fond.rotation.y = this.yaw;
    this.up.e.value = this.R.getPixelRatio() * this.h / 900;
  }
  ecran(i, y = 0) { const p = (i.isVector3 ? i.clone() : this.pos(i, y)).project(this.cam); return [(p.x + 1) / 2 * this.w, (1 - p.y) / 2 * this.h] }
  touche(px, py) { const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(px / this.w * 2 - 1, 1 - py / this.h * 2), this.cam); r.ray.direction.copy(V(px / this.w * 2 - 1, 1 - py / this.h * 2, .5).unproject(this.cam).sub(this.cam.position).normalize()); r.ray.origin.copy(this.cam.position); for (const h of [HU, 0]) { const p = V(), pl = new T.Plane(V(0, 1, 0), -h); if (!r.ray.intersectPlane(pl, p)) continue; const x = Math.round(p.x + (this.C.W - 1) / 2), y = Math.round(p.z + (this.C.H - 1) / 2); if (x < 0 || y < 0 || x >= this.C.W || y >= this.C.H) continue; const i = y * this.C.W + x; if (h && !(this.sE && hauteur(this.C, this.sE, i) >= 1)) continue; return i } return -1 }
  dirEcran(dx, dy) { let b = 0, m = -2; const o = this.ecran(V(0, 0, 0)); for (let d = 0; d < 4; d++) { const [x, y] = this.ecran(V(DX[d], 0, DY[d])), a = x - o[0], c = y - o[1], v = (a * dx + c * dy) / Math.hypot(a, c) / Math.hypot(dx, dy); if (v > m) { m = v; b = d } } return b }
  // ——— une image
  image(dt) {
    dt = Math.min(dt, .1); TEMPS.value += dt; const t = TEMPS.value, O = this.O, C = this.C, s = this.sE, vite = this.net ? 1e3 : this.arriere ? 40 : 15; this.net = false;
    for (const m of this.fond.children) { const u = m.userData; if (this.calme) break; m.rotation.z += (u.vr || 0) * dt; if (u.vy) m.position.y = u.y0 + Math.sin(t * u.vy + u.ph) * .5; if (u.bal) m.rotation.z = Math.sin(t * u.per * 2 + u.ph) * u.bal }
    if (C && s) {
      this.acteurs.forEach((A, q) => {
        A.vu = amorti(A.vu, A.viv === 0 || A.cache ? 0 : 1, 14, dt); const da = Math.atan2(Math.sin(A.cible - A.ang), Math.cos(A.cible - A.ang)); A.ang += da * (1 - Math.exp(-18 * dt)); A.buter = amorti(A.buter, 0, 9, dt); const bu = A.buter > .02 ? Math.sin(Math.min(1, A.buter) * Math.PI) * .13 : 0; A.marche = amorti(A.marche || 0, A.vit, 12, dt);
        const ph = A.av * Math.PI, sa = A.vit ? Math.sin(ph) * .07 : 0, bx = bu ? DX[A.bd] * bu : 0, bz = bu ? DY[A.bd] * bu : 0, e = this.acteurs.length > 1 ? this.ecart(q) : [0, 0]; A.ex = amorti(A.ex || 0, e[0], 10, dt); A.ez = amorti(A.ez || 0, e[1], 10, dt); A.G.position.set(A.x + bx + A.ex, A.y, A.z + bz + A.ez); A.G.visible = A.vu > .02;
        const res = 1 + Math.sin(t * 2.2 + q) * .012, z = A.vu * (A.tp ?? 1); A.corps.scale.set(z * (1.2 - sa * .5), Math.max(.01, z) * (1.2 * res + sa * .6), z * (1.2 - sa * .5)); A.corps.position.y = sa + Math.sin(t * 2 + q * 2) * .012; A.corps.rotation.set(A.marche * .2, A.ang, Math.sin(ph) * A.marche * .06); A.halo.rotation.z = t * (A.gen ? -1.1 : .7); if (A.num) A.num.material.opacity = A.vu;
        const S = A.pts, c = Math.cos(A.ang), n = Math.sin(A.ang), base = V(A.G.position.x - n * .1, A.y + .53 * 1.2 * z + sa, A.G.position.z - c * .1); if (S[0].y < -50 || S[0].distanceTo(base) > 1.2) S.forEach((p, i) => p.set(base.x - n * i * .06, base.y - i * .05, base.z - c * i * .06)); S[0].copy(base);
        const L = A.gen ? .11 : .1; for (let i = 1; i < S.length; i++) { const p = S[i]; p.y -= dt * .55; p.x += (-n * .25 + Math.sin(t * 3 + i * .8 + q) * .12) * dt; p.z += (-c * .25 + Math.cos(t * 2.6 + i * .7) * .1) * dt; const d = p.clone().sub(S[i - 1]), l = d.length() || 1; p.copy(S[i - 1]).addScaledVector(d, Math.min(1, L / l)); p.y = Math.max(p.y, A.y + .06) }
        const at = A.ech.geometry.attributes.position; S.forEach((p, i) => { const l = .07 * (1 - i / S.length * .5) * A.vu; at.setXYZ(i * 2, p.x, p.y + l, p.z); at.setXYZ(i * 2 + 1, p.x, p.y - l, p.z) }); at.needsUpdate = true; A.ech.visible = A.vu > .1;
        if (A.gen) A.mats[0].uniforms.o.value = A.vu; if (!A.gen) this.lj.position.set(A.x, A.y + 1, A.z + .2);
      });
      O.ouv.forEach((o, b) => { if (!o) return; const on = s.ouv >> b & 1; o.v = amorti(o.v ?? on, on, vite * .8, dt); if (o.k === K.porte) { const g = C.h[o.i] * HU; o.m.position.y = lerp(.3, -.312, o.v); o.m.material.emissiveIntensity = .06 + (1 - o.v) * .1 } if (o.k === K.pont) o.u.o.value = o.v; if (o.k === K.asc) o.m.position.y = -.14 + (this.arriere || this.net ? o.v : doux(Math.min(1, Math.max(0, o.v)))) * HU; if (o.ry) { const r = o.ry, k = ((this.tps || 0) + (r.ry[2] || 0)) % r.ry[0]; r.l.forEach((m, i) => { const ici = Math.floor(k + .02) % r.ry[0] === i; m.material.color.copy(r.c).multiplyScalar(ici ? 2.6 : m.userData.on ? .9 : .12); m.scale.setScalar(ici ? .85 : m.userData.on ? .55 : .35) }) } });
      for (const f of O.fl || []) { const r = f.b >= 0 && s.ouv >> f.b & 1; const but = -f.d * Math.PI / 2 - (r ? Math.PI : 0); f.a = amorti(f.a, but, 12, dt); f.m.rotation.z = f.a; f.t.offset.y -= dt * .7 }
      for (const o of O.pq) { const c = C.def[o.i].c, bit = 1 << 'abcdfgh'.indexOf(c), on = o.k === K.ordre ? s.ord[C.ordL.indexOf(c)] >= C.def[o.i].i : o.k === K.duo ? s.ver & bit || s.duo[C.duoL.indexOf(o.i)] <= 2 : o.k === K.levier ? s.lev & bit : 0; let p = s.cs.includes(o.i) ? 1 : 0; for (let q = 0; q < s.n; q++) if (s.viv >> q & 1 && s.a[q] === o.i) p++; const v = (o.k === K.plaque ? (C.def[o.i].tps ? s.tim[o.b] > 0 : p >= (C.def[o.i].n || 1)) : on) ? 1 : 0; o.p = amorti(o.p || 0, p ? 1 : 0, vite, dt); o.v = amorti(o.v || 0, v, vite, dt); o.m.position.y = .06 - o.p * .045; o.m.material.emissiveIntensity = .22 + o.v * 1.5; if (o.tour) o.tour.rotation.z = amorti(o.tour.rotation.z, s.lev & bit ? 1.57 : 0, 12, dt); if (o.an) o.an.scale.setScalar(1.12 + Math.sin(t * 3) * .04); o.pts?.forEach((d, i) => d.material.color.copy(o.c).multiplyScalar(i < p ? 2.4 : .3)); if (o.min) { const r = s.tim[o.b] / o.tps; o.min.geometry.setDrawRange(0, Math.round(40 * r) * 6); o.min.visible = r > 0 } }
      O.cri.forEach((o, b) => { const v = s.cri >> b & 1; o.v = amorti(o.v, v, 16, dt); o.m.scale.setScalar(Math.max(.001, o.v)); o.m.rotation.y = t * 1.3 + b; o.m.position.y = o.y + Math.sin(t * 2 + b) * .06; o.m.visible = o.v > .02 });
      O.mir.forEach((o, b) => { const but = s.mir >> b & 1 ? -Math.PI / 4 : Math.PI / 4; o.a = o.a === null ? but : amorti(o.a, but, 14, dt); o.m.rotation.y = o.a });
      O.frag.forEach((o, b) => { const on = s.cas >> b & 1; o.v = on ? Math.min(3, (o.v || 0) + dt * 2) : 0; o.m.visible = !on || o.v < 1.2; o.m.position.y = C.h[C.fragiles[b]] * HU - .06 - o.v * o.v * 2.4; o.m.rotation.set(o.v * .7, 0, o.v * .5) });
      O.gd.forEach(o => { const d = Math.atan2(Math.sin(o.ang - o.G.rotation.y), Math.cos(o.ang - o.G.rotation.y)); o.G.rotation.y += d * (1 - Math.exp(-14 * dt)); o.a.rotation.set(t * 2, t * 1.3, 0) });
      for (const o of O.cab) { const on = s.can & o.bit; o.v = amorti(o.v || 0, on ? 1 : 0, 12, dt); o.m.material.opacity = .22 + o.v * .7; o.m.material.color.copy(o.c).multiplyScalar(.7 + o.v * 1.4) }
      const S = O.sortie; if (S) { const ok = !s.cri, v = this.vs = amorti(this.vs ?? 1, ok ? 1 : .16, 6, dt); S.a.scale.setScalar(1 + Math.sin(t * 2) * .03); S.b.position.y = .06 + (.5 + .5 * Math.sin(t * 1.4)) * .3 * v; S.p.material.uniforms.f.value = 1.5 * v; S.d.material.uniforms.o.value = v; S.a.material.color.set(this.M.ac).multiplyScalar(.3 + 1.4 * v); S.b.visible = ok; this.ls.intensity = 7 * v }
      if (C.lasers.length) this.faisceaux(C, s, dt); for (const r of O.rec || []) { const on = s.can & (1 << 'abcdfgh'.indexOf(C.def[r.i].c)); r.v = amorti(r.v || 0, on ? 1 : 0, 12, dt); r.l.material.color.set(COUL_CANAL[C.def[r.i].c]).multiplyScalar(.2 + r.v * 2) }
    }
    for (let i = 0; i < this.np; i++) { const p = this.pv[i]; if (p.l <= 0) continue; p.l -= dt; const j = i * 3; if (p.l <= 0) { this.pp[j + 1] = -99; continue } const u = 1 - p.l / p.L, f = Math.exp(-p.f * dt); if (p.but && u > .35) { const k = doux((u - .35) / .65); if (!p.fx) { p.fx = [this.pp[j], this.pp[j + 1], this.pp[j + 2]] } for (let q = 0; q < 3; q++) this.pp[j + q] = lerp(p.fx[q], p.but[q], k) } else { p.fx = null; p.x *= f; p.z *= f; p.y = p.y * f - p.g * dt; this.pp[j] += p.x * dt; this.pp[j + 1] += p.y * dt; this.pp[j + 2] += p.z * dt } this.pc[i * 4 + 3] = p.but ? 1 : Math.min(1, p.l / p.L * 1.8); this.ps[i] = p.s * (p.but ? 1 : .4 + .6 * p.l / p.L) }
    for (const k of ['position', 'c', 's']) this.gp.attributes[k].needsUpdate = true;
    for (const o of this.ondes) { const u = o.userData; if (u.l <= 0) { o.visible = false; continue } u.l -= dt; const k = 1 - Math.max(0, u.l) / u.L; o.scale.setScalar(.15 + u.r * (1 - (1 - k) ** 3)); o.material.opacity = (1 - k) ** 1.5 }
    this.up.c.value.set(this.M.ac); this.eclat = amorti(this.eclat, 0, 5, dt); this.camera(dt); this.rend();
  }
  ecart(q) { const s = this.sE; if (!(s.viv >> q & 1)) return [0, 0]; let n = 0, r = 0; for (let o = 0; o < s.n; o++) if (s.viv >> o & 1 && s.a[o] === s.a[q]) { if (o < q) r++; n++ } if (n < 2) return [0, 0]; const a = r / n * 6.283 + .6; return [Math.cos(a) * .19, Math.sin(a) * .19] }
  faisceaux(C, s, dt) {
    const L = rayons(C, s), O = this.O, t = TEMPS.value; let k = 0; const seg = (a, b) => { let m = O.faisc[k]; if (!m) { m = O.faisc[k] = new T.Mesh(this.gf ||= Object.assign(new T.CylinderGeometry(1, 1, 1, 8, 1, true), { commun: true }), new T.MeshBasicMaterial({ color: col('#ff5b4d').multiplyScalar(2.6), ...add })); const h = new T.Mesh(this.gf, new T.MeshBasicMaterial({ color: col('#ff3b2f').multiplyScalar(.35), ...add })); h.scale.set(3.6, 1, 3.6); m.add(h); this.vie.add(m) } k++; const d = b.clone().sub(a); m.visible = true; m.position.copy(a).addScaledVector(d, .5); m.scale.set(.017 + .004 * Math.sin(t * 30), d.length(), .017 + .004 * Math.sin(t * 30)); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()) };
    for (const r of L) { if (r.coupe) continue; let a = this.pos(r.pts[0], .36); for (let i = 1; i < r.pts.length; i++) { const fin = i === r.pts.length - 1, c = r.pts[i]; if (fin || C.k[c] === K.miroir) { const b = this.pos(c, .36); if (fin && r.fin < 0) { const o = this.pos(r.pts[i - 1], .36), v = b.clone().sub(o); const mur = C.k[c] === K.mur || C.k[c] === K.porte || C.k[c] === K.laser; b.sub(v.multiplyScalar(mur ? .46 : C.k[c] ? .15 : 0)); if (Math.random() < dt * 40) this.grain(b.x, b.y, b.z, '#ff7a5a', { vx: (Math.random() - .5) * 2, vy: Math.random() * 1.6, vz: (Math.random() - .5) * 2, g: 4, l: .35, s: .045 }) } seg(a, b); a = b } } }
    for (; k < O.faisc.length; k++) O.faisc[k].visible = false;
  }
}
