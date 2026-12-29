import * as THREE from 'three';
import { Ev, HEAD, Level, MODE, NONE, S, State, T, DX, DY } from '../engine/types';
import { Beam, beltDir, doorOpen, signals, traceLight } from '../engine/rules';
import { parseLevel } from '../engine/parse';
import { rng } from '../generator/generator';
import { compact, shared, Batch, at, ball, box, chevron, cyl, mat, mesh, octa, torus } from './geo';
import { Hero, Look, LOOKS } from './hero';
import { Mech, crate, halo, mech, pit } from './models';
import { CHAN, THEMES, Theme } from './themes';
import { tileTexture } from './textures';
import { Fx } from './fx';

type Seg = { from: THREE.Vector3; to: THREE.Vector3; t0: number; dur: number; kind: 'walk' | 'lin' | 'fall' | 'bump' | 'tele' };
interface Actor { o: THREE.Object3D; hero?: Hero; segs: Seg[]; cur: number }
interface Box { g: THREE.Group; kind: number; cell: number; act: Actor }
export type SoundName = 'step' | 'push' | 'slide' | 'use' | 'open' | 'close' | 'tele' | 'bump' | 'key' | 'rune' | 'break' | 'fall' | 'ghost' | 'win' | 'belt';
const WALK = .135, SLIDE = .075, BELT = .13, V = THREE.Vector3;

export class Stage {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(24, 1, .5, 120); sun = new THREE.DirectionalLight(); hemi = new THREE.HemisphereLight();
  world = new THREE.Group(); L!: Level; th: Theme = THEMES[0]; state!: State; mechs = new Map<number, Mech>(); boxes: Box[] = []; hero: Hero; ghost: Hero; fx = new Fx();
  private heroA!: Actor; private ghostA!: Actor; private T = 0; private later: { t: number; f: () => void }[] = []; /** effets du tour en cours : jetés dès qu'on annule */ private turn: { t: number; f: () => void }[] = []; private busyTo = 0; private sky: THREE.Mesh; private skyU: Record<string, THREE.IUniform>; private intro = { value: 9 }; private motes!: THREE.Points; private tex = new Map<string, THREE.Texture>(); private env = new Map<Theme, THREE.Texture>(); private pm: THREE.PMREMGenerator;
  private frag = new Map<number, THREE.Mesh[]>(); private secrets = new Map<number, THREE.Mesh>(); private fills = new Map<number, THREE.Object3D>(); private beams: THREE.InstancedMesh; private beamN = 0; private marks = new THREE.Group(); private float: THREE.Group = new THREE.Group(); private winT = -1; private grid: THREE.LineSegments | null = null; heroOn = true;
  inset: { top: number; bottom: number; right?: number } = { top: 90, bottom: 110 }; onSound: (s: SoundName, a?: number) => void = () => { }; ratio = 1; fast = 1; calm = false;
  private camBase = new V(); private camAim = new V(); private zoom = 1; private center = new V(); private slow = 0; private frames = 0;

  constructor(public canvas: HTMLCanvasElement, look: Look = LOOKS[0]) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); this.r.shadowMap.enabled = true; this.r.shadowMap.autoUpdate = false; this.r.shadowMap.type = THREE.PCFSoftShadowMap; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.02;
    this.pm = new THREE.PMREMGenerator(this.r); this.ratio = Math.min(devicePixelRatio || 1, 2);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(1024, 1024); this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .03; this.sun.shadow.radius = 4;
    this.skyU = { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() }, t: { value: 0 }, r: { value: 1 } };
    this.sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.skyU, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `varying vec2 u;uniform vec3 a,b,c;uniform float t,r;
      float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+3.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 p=vec2((u.x-.5)*r,u.y);float m=n(p*3.+vec2(t*.03,t*.02))*.6+n(p*7.-vec2(t*.04,0.))*.4;float d=length(vec2(p.x,(u.y-.42)*.8));
      vec3 k=mix(b,a,smoothstep(.05,1.05,d+.25*(m-.5)));k=mix(k,c,.42*smoothstep(.62,0.,length(vec2(p.x*1.1,u.y-.02))+.3*(m-.5)));k+=(m-.5)*.05;k*=1.-.32*smoothstep(.45,1.05,length(vec2(p.x*.8,u.y-.5)));gl_FragColor=vec4(k+(h(u*917.)-.5)*.012,1.);
      #include <colorspace_fragment>
      }` })); this.sky.frustumCulled = false; this.sky.renderOrder = -100;
    const bg = new THREE.BoxGeometry(1, 1, 1); this.beams = new THREE.InstancedMesh(bg, new THREE.MeshBasicMaterial({ color: '#fff0b8', transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false }), 600); this.beams.frustumCulled = false; this.beams.count = 0; this.beams.renderOrder = 4;
    this.scene.add(this.sky, this.world, this.sun, this.sun.target, this.hemi, this.fx.pts, this.beams, this.marks, this.float); this.scene.fog = new THREE.Fog('#000', 10, 40);
    this.hero = new Hero(look); this.ghost = new Hero(look, true); this.resize();
  }
  setLook(l: Look) { const p = this.L ? this.pos(this.state[S.P]) : this.hero.g.position.clone(), y = this.hero.face, v = this.hero.g.visible; this.hero.detach(); this.hero = new Hero(l); this.hero.g.position.copy(p); this.hero.yaw = this.hero.face = y; this.hero.attach(this.world); this.hero.show(v); this.heroA = { o: this.hero.g, hero: this.hero, segs: [], cur: 0 } }
  pos(i: number, y = 0) { return new V(i % this.L.w - (this.L.w - 1) / 2, y, (i / this.L.w | 0) - (this.L.h - 1) / 2) }
  get busy() { return this.T < this.busyTo }

  private environment(th: Theme) {
    let e = this.env.get(th); if (e) return e; const s = new THREE.Scene(), g = new THREE.SphereGeometry(5, 24, 16), p = g.attributes.position, c: number[] = [], A = new THREE.Color(th.amb).multiplyScalar(1.1), B = new THREE.Color(th.ground), C = new THREE.Color(th.sun).multiplyScalar(4.5), k = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 5; k.copy(B).lerp(A, Math.max(0, Math.min(1, y * 1.2 + .3))); const d = (p.getX(i) * .5 + p.getY(i) * .75 + p.getZ(i) * .35) / 5; if (d > .82) k.lerp(C, (d - .82) * 5); c.push(k.r, k.g, k.b) }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }))); e = this.pm.fromScene(s, .03).texture; this.env.set(th, e); return e;
  }
  private staticMat(o: THREE.MeshStandardMaterialParameters) {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, ...o }); m.onBeforeCompile = s => { s.uniforms.uI = this.intro; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aDelay;uniform float uI;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat q=clamp((uI-aDelay)*1.6,0.,1.);q=1.-pow(1.-q,3.);transformed.y-=(1.-q)*9.;') }; return m;
  }
  private clear() {
    for (const root of [this.world, this.float]) root.traverse(o => { const m = o as THREE.Mesh; if (!m.geometry || m.userData.keep) return; if (!shared.has(m.geometry)) m.geometry.dispose(); const x = m.material as THREE.Material; if (!shared.has(x) && ![...this.cm.values()].includes(x)) { (x.userData.map as THREE.Texture | undefined)?.dispose(); x.dispose() } }); this.world.clear(); this.marks.clear(); this.float.clear(); this.mechs.clear(); this.boxes = []; this.frag.clear(); this.secrets.clear(); this.fills.clear(); this.later = []; this.turn = []; this.fx.trails = []; this.winT = -1; this.grid = null;
  }

  load(L: Level, world: number, opt: { intro?: boolean; state?: State; grid?: boolean } = {}) {
    this.clear(); this.L = L; const th = this.th = THEMES[(world - 1) % THEMES.length], rnd = rng(L.n * 31 + world), C = (s: string) => new THREE.Color(s);
    this.skyU.a.value.set(th.sky[0]); this.skyU.b.value.set(th.sky[1]); this.skyU.c.value.set(th.sky[2]); (this.scene.fog as THREE.Fog).color.set(th.fog); this.scene.environment = this.environment(th); this.scene.environmentIntensity = .55;
    this.sun.color.set(th.sun); this.sun.intensity = th.sunI; this.hemi.color.set(th.amb); this.hemi.groundColor.set(th.ground); this.hemi.intensity = th.ambI;
    let tx = this.tex.get(th.pattern); if (!tx) this.tex.set(th.pattern, tx = tileTexture(th.pattern));
    const F = new Batch(rnd), W = new Batch(rnd), R = new Batch(rnd), D = new Batch(rnd), I = new Batch(rnd), f1 = C(th.floor), f2 = C(th.floor2), wa = C(th.wall), wt = C(th.wallTop), ro = C(th.rock), fg = C(th.fog), trim = C(th.trim), tile = box(.97, .4, .97, .045), k = new THREE.Color(), k2 = new THREE.Color();
    const solid = (x: number, y: number) => x >= 0 && y >= 0 && x < L.w && y < L.h && L.t[y * L.w + x] !== T.VOID, wall = (x: number, y: number) => solid(x, y) && (L.t[y * L.w + x] === T.WALL || L.t[y * L.w + x] === T.SECRET);
    this.hero.g.scale.setScalar(1); this.heroOn = L.init[S.P] !== NONE; const sp = this.heroOn ? L.init[S.P] : 0, sx = sp % L.w, sy = sp / L.w | 0;
    for (let i = 0; i < L.n; i++) {
      const t = L.t[i]; if (t === T.VOID) continue; const x = i % L.w, y = i / L.w | 0, p = this.pos(i), dl = Math.hypot(x - sx, y - sy) * .055 + rnd() * .05, j = (rnd() - .5) * .07, hole = t === T.PIT || t === T.BRIDGE || t === T.FRAGILE;
      k.copy((x + y) & 1 ? f1 : f2).offsetHSL(0, 0, j); k2.copy(k).lerp(ro, .65);
      if (t === T.WALL) {
        const h = .56 + rnd() * .1; k.copy(wt).offsetHSL(0, 0, j); k2.copy(wa).lerp(ro, .35); W.add(box(.985, 1, .985, .06), at(p.x, h - .5, p.z), k, k2, dl); this.decor(D, th, p, h, dl, rnd, trim, wt);
      } else if (t === T.ICE) I.add(tile, at(p.x, -.2, p.z), k.set('#6cc4ea').offsetHSL(0, 0, j * .7), k2.set('#1f6fb0'), dl);
      else if (hole) { if (t !== T.FRAGILE) { const g = new THREE.Group(); g.position.copy(p); if (t === T.PIT) { pit(g, th); this.world.add(g) } } } else if (t !== T.SECRET) F.add(tile, at(p.x, -.2, p.z), k, k2, dl);
      if (t === T.FRAGILE) {
        const g = new THREE.Group(); g.position.copy(p); pit(g, th); this.world.add(g); const m = this.crackMat(th, tx), s: THREE.Mesh[] = [], cut = .06 + rnd() * .1;
        for (const [ax, az, aw, ad] of [[-.25 + cut / 2, -.24, .44 + cut, .44], [.25 + cut / 2, -.26, .43 - cut, .4], [-.27, .23, .39, .44], [.2, .22, .5, .46]]) { const q = mesh(box(aw, .13, ad, .025), m, p.x + ax, -.065 + (rnd() - .5) * .02, p.z + az); q.rotation.y = (rnd() - .5) * .07; q.castShadow = false; q.userData.home = q.position.clone(); s.push(q); this.world.add(q) } this.frag.set(i, s);
      }
      if (t === T.SECRET) { F.add(tile, at(p.x, -.2, p.z), k, k2, dl); const m = mesh(box(.985, .6, .985, .06), mat('#' + wt.clone().lerp(wa, .55).getHexString(), { r: th.rough }), p.x, .3, p.z); m.add(mesh(box(.5, .012, .03, .005), mat(th.trim, { e: .5 }), 0, .302, .1, false)); m.children[0].rotation.y = .5; this.secrets.set(i, m); this.world.add(m) }
      // roche suspendue
      const edge = [0, 1, 2, 3].filter(d => !solid(x + DX[d], y + DY[d])).length, hh = (hole ? .9 : .5) + rnd() * .5 + (4 - edge) * .28;
      k.copy(ro).offsetHSL(0, 0, j); k2.copy(ro).lerp(fg, .8); R.add(cyl(.705, .44 + rnd() * .16, 1, 4), at(p.x, -.4 - hh / 2 - (hole ? .5 : 0), p.z, 1, hh, 1, Math.PI / 4 + (rnd() - .5) * .06), k, k2, dl);
      const M = mech(t, L.a[i], L.b[i], th); if (M) { M.g.position.copy(p); this.mechs.set(i, M); this.world.add(M.g) }
    }
    const own = (b: Batch, m: THREE.Material) => { const o = b.build(m); if (o) { o.userData.own = 1; this.world.add(o) } else m.dispose() };
    const emi = th.pattern === 'circuit' || th.pattern === 'inlay' ? { emissive: trim, emissiveMap: this.lines(th, tx), emissiveIntensity: .7 } : {};
    own(F, this.staticMat({ map: tx, bumpMap: tx, bumpScale: th.bump, roughness: th.rough, metalness: th.metal, ...emi })); own(W, this.staticMat({ map: tx, bumpMap: tx, bumpScale: th.bump, roughness: Math.min(1, th.rough + .1), metalness: th.metal, ...emi })); own(R, this.staticMat({ roughness: 1, flatShading: true })); own(D, this.staticMat({ roughness: .5, metalness: th.props === 'gear' || th.props === 'prism' ? .6 : .05 }));
    let it = this.tex.get('ice'); if (!it) this.tex.set('ice', it = tileTexture('ice')); own(I, this.staticMat({ map: it, roughness: .05, metalness: .25, envMapIntensity: 2.6 }));
    this.occlusion(wall, solid); if (opt.grid) this.addGrid();
    this.hero.attach(this.world); this.ghost.attach(this.world); this.heroA = { o: this.hero.g, hero: this.hero, segs: [], cur: 0 }; this.ghostA = { o: this.ghost.g, hero: this.ghost, segs: [], cur: 0 };
    this.backdrop(th, rnd); this.motesFor(th); this.frame(); this.hero.turn(2); this.hero.yaw = this.hero.face;
    this.sync(opt.state ?? L.init, true); this.busyTo = 0;
    if (opt.intro) { this.intro.value = 0; this.busyTo = this.T + .75; const m = [...this.mechs.values()].map(x => x.g), b = this.boxes.map(x => x.g), fr = [...this.frag.values()].flat(); for (const o of [...m, ...b, ...fr, ...this.secrets.values()]) { o.scale.setScalar(.001); const d = o.position.distanceTo(this.pos(sp)) * .055 + .35, t0 = this.T + d; const go = () => { const q = Math.min(1, (this.T - t0) / .28); o.scale.setScalar(Math.max(.001, 1 + 2.2 * (q - 1) ** 3 + 1.2 * (q - 1) ** 2)); if (q < 1) this.later.push({ t: 0, f: go }) }; this.later.push({ t: t0, f: go }) } this.hero.g.position.y = 4; this.heroA.segs = [{ from: this.hero.g.position.clone(), to: this.pos(sp), t0: this.T + .25, dur: .4, kind: 'fall' }] } else this.intro.value = 9;
  }
  private linesM = new Map<string, THREE.Texture>();
  private lines(th: Theme, tx: THREE.Texture) { let t = this.linesM.get(th.pattern); if (t) return t; const s = tx.image as HTMLCanvasElement, c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!; g.drawImage(s, 0, 0); const d = g.getImageData(0, 0, 512, 512); for (let i = 0; i < d.data.length; i += 4) { const v = d.data[i] > 247 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v } g.putImageData(d, 0, 0); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; this.linesM.set(th.pattern, t); return t }
  private cm = new Map<Theme, THREE.Material>();
  private crackMat(th: Theme, tx: THREE.Texture) { let m = this.cm.get(th); if (!m) this.cm.set(th, m = new THREE.MeshStandardMaterial({ color: new THREE.Color(th.floor).lerp(new THREE.Color('#ffffff'), .25), map: tx, roughness: .9 })); return m }
  private decor(D: Batch, th: Theme, p: THREE.Vector3, h: number, dl: number, r: () => number, trim: THREE.Color, wt: THREE.Color) {
    const a = r(), x = p.x + (r() - .5) * .45, z = p.z + (r() - .5) * .45, w = new THREE.Color('#ffffff'), c = wt.clone().lerp(w, .2), d = wt.clone().multiplyScalar(.6), y = r() * 6;
    if (th.props === 'ruin' && a < .5) { if (a < .25) D.add(box(.3, .24, .26, .03), at(x, h + .1, z, 1, 1, 1, y, .1), c, d, dl); else for (let i = 0; i < 4; i++) D.add(octa(.13, 1), at(x + (r() - .5) * .4, h + .02, z + (r() - .5) * .4, 1.2, .55 + r() * .6, 1.2, r() * 6), new THREE.Color('#8fce5a'), new THREE.Color('#2f6b3c'), dl) }
    if (th.props === 'arch' && a < .45) { D.add(cyl(.2, .23, .34, 10), at(p.x, h + .15, p.z), c, d, dl); D.add(box(.52, .09, .52, .02), at(p.x, h + .03, p.z), trim, d, dl); if (a < .2) D.add(ball(.13, 12), at(p.x, h + .42, p.z), trim, d, dl) }
    if (th.props === 'crystal' && a < .5) for (let i = 0; i < 3; i++) D.add(octa(.13), at(x + (r() - .5) * .3, h + .12, z + (r() - .5) * .3, .7, 1.8 + r() * 1.6, .7, r() * 6, (r() - .5) * .6, (r() - .5) * .6), new THREE.Color('#eaffff'), new THREE.Color('#5cc3e8'), dl);
    if (th.props === 'gear' && a < .5) { if (a < .28) { D.add(cyl(.3, .3, .1, 12), at(p.x, h + .05, p.z, 1, 1, 1, y), trim, d, dl); D.add(cyl(.13, .13, .17, 12), at(p.x, h + .06, p.z), c, d, dl); for (let i = 0; i < 8; i++) D.add(box(.12, .09, .1, .02), at(p.x + Math.cos(i * .785 + y) * .33, h + .05, p.z + Math.sin(i * .785 + y) * .33, 1, 1, 1, -i * .785 - y), trim, d, dl) } else D.add(cyl(.09, .09, .9, 10), at(p.x, h + .08, z, 1, 1, 1, 0, 0, Math.PI / 2), c, d, dl) }
    if (th.props === 'cube' && a < .45) for (let i = 0; i < 2; i++) { const s = .6 + r() * .6; D.add(box(.24, .24, .24, .02), at(x + i * .15 - .1, h + .1 * s, z - i * .18, s, s, s, y + i), i ? trim : c, d, dl) }
    if (th.props === 'prism' && a < .4) D.add(cyl(0, .3, .32, 4), at(p.x, h + .15, p.z, 1, 1, 1, Math.PI / 4), trim, trim.clone().multiplyScalar(.6), dl);
  }
  /** Ombre douce au pied des murs et au bord du vide : c'est elle qui donne le relief. */
  private occlusion(wall: (x: number, y: number) => boolean, solid: (x: number, y: number) => boolean) {
    const L = this.L, q = 24, c = document.createElement('canvas'); c.width = L.w * q; c.height = L.h * q; const g = c.getContext('2d')!;
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) { if (!solid(x, y) || wall(x, y)) continue; const X = x * q, Y = y * q, sh = (x0: number, y0: number, x1: number, y1: number, a: number) => { const k = g.createLinearGradient(x0, y0, x1, y1); k.addColorStop(0, `rgba(0,0,0,${a})`); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(X, Y, q, q) }; const s = q * .55; if (wall(x, y - 1)) sh(0, Y, 0, Y + s, .5); if (wall(x, y + 1)) sh(0, Y + q, 0, Y + q - s, .3); if (wall(x - 1, y)) sh(X, 0, X + s, 0, .42); if (wall(x + 1, y)) sh(X + q, 0, X + q - s, 0, .42) }
    const t = new THREE.CanvasTexture(c), m = new THREE.Mesh(new THREE.PlaneGeometry(L.w, L.h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.y = .006; m.renderOrder = 1; m.userData.own = 1; this.world.add(m); const M = m.material; M.userData.map = t; M.opacity = 0; const f = () => { M.opacity = Math.min(1, Math.max(0, this.intro.value - .6) * 2.5); if (M.opacity < 1) this.later.push({ t: 0, f }) }; f();
  }
  private addGrid() { const { w, h } = this.L, p: number[] = []; for (let x = 0; x <= w; x++) p.push(x - w / 2, .02, -h / 2, x - w / 2, .02, h / 2); for (let y = 0; y <= h; y++) p.push(-w / 2, .02, y - h / 2, w / 2, .02, y - h / 2); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); this.grid = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .22 })); this.grid.userData.own = 1; this.world.add(this.grid) }
  private backdrop(th: Theme, r: () => number) {
    const c1 = mat('#' + new THREE.Color(th.wallTop).lerp(new THREE.Color(th.fog), .3).getHexString(), { r: .9 }), c2 = mat('#' + new THREE.Color(th.rock).lerp(new THREE.Color(th.fog), .4).getHexString(), { r: 1 }), tr = mat(th.trim, { r: .5, e: .25 }), W = this.L.w / 2, H = this.L.h / 2;
    for (let i = 0; i < 11; i++) {
      const g = new THREE.Group(), s = .55 + r() * .75, sd = i & 1 ? 1 : -1; g.position.set(sd * (W * .7 + r() * 4), -6 - r() * 7, -H - 4 + (i + r()) / 11 * (2 * H + 9)); if (i > 7) g.position.set((r() - .5) * 2 * W, -8 - r() * 5, (i - 9) * 4 + (r() - .5) * 3); g.scale.setScalar(s);
      const n = (m: THREE.Mesh) => { m.castShadow = false; m.receiveShadow = false; g.add(m); return m };
      n(mesh(box(1.5, .3, 1.5, .05), c1)); const u = n(mesh(cyl(.95, .25, 1.2, 4), c2, 0, -.7, 0)); u.rotation.y = Math.PI / 4;
      if (th.props === 'ruin' || th.props === 'arch') { n(mesh(cyl(.17, .2, 1 + r(), 10), c1, -.3, .6, .1)); n(mesh(cyl(.17, .2, .5, 10), c1, .35, .4, -.2)); if (r() < .5) n(mesh(box(1.1, .2, .4, .03), c1, 0, 1.2, 0)) }
      if (th.props === 'gear') { const k = new THREE.Group(); k.add(mesh(torus(.7, .16, 6.3, 24), tr, 0, 0, 0, false)); for (let j = 0; j < 10; j++) k.add(mesh(box(.2, .2, .2, .02), tr, Math.cos(j * .628) * .92, Math.sin(j * .628) * .92, 0, false)); k.add(mesh(box(1.3, .14, .14, .02), c1, 0, 0, 0, false), mesh(box(.14, 1.3, .14, .02), c1, 0, 0, 0, false)); k.position.y = .7; k.rotation.x = -.7; k.userData.spin = (r() - .5) * 1.4; g.add(k) }
      if (th.props === 'crystal') for (let j = 0; j < 3; j++) { const x = n(mesh(octa(.3), mat('#9fe6ff', { r: .1, e: .15 }), (r() - .5) * .8, .5, (r() - .5) * .8)); x.scale.y = 2 + r() * 2; x.rotation.z = (r() - .5) * .6 }
      if (th.props === 'cube') { const x = n(mesh(box(.7, .7, .7, .04), r() < .4 ? tr : c1, 0, 1, 0)); x.rotation.set(r() * 3, r() * 3, 0); x.userData.spin = (r() - .5) }
      if (th.props === 'prism') { const x = n(mesh(octa(.6), tr, 0, 1, 0)); x.scale.y = 1.6; x.userData.spinY = r() - .5 }
      for (const c of g.children) if (c.userData.spin || c.userData.spinY) c.userData.solo = 1; compact(g); g.userData = { y: g.position.y, p: r() * 6 }; this.float.add(g);
    }
  }
  private motesFor(th: Theme) {
    const n = 70, p = new Float32Array(n * 3), W = this.L.w + 6, H = this.L.h + 6; for (let i = 0; i < n; i++) p.set([(Math.random() - .5) * W, Math.random() * 6 - 2.5, (Math.random() - .5) * H], i * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); this.motes = new THREE.Points(g, new THREE.PointsMaterial({ color: th.mote, size: .1, map: halo('#fff', 1).material.map, transparent: true, opacity: th.light ? .5 : .75, blending: THREE.AdditiveBlending, depthWrite: false })); this.motes.userData.own = 1; this.world.add(this.motes);
  }

  /** Cadre la salle entre les barres de l'interface, quel que soit l'écran. */
  frame() {
    if (!this.L) return; const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight, { w: gw, h: gh } = this.L; this.cam.clearViewOffset(); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    const el = w > h ? 1.02 : 1.16, dir = new V(0, Math.sin(el), Math.cos(el)), pts: THREE.Vector3[] = []; for (const x of [-gw / 2, gw / 2]) for (const z of [-gh / 2, gh / 2]) for (const y of [0, .7]) pts.push(new V(x, y, z));
    const top = this.inset.top, bot = this.inset.bottom, rt = this.inset.right ?? 0, aw = (w - 20 - rt) / w, ah = Math.max(.3, (h - top - bot) / h); let lo = 4, hi = 70, b = { x0: 0, x1: 0, y0: 0, y1: 0 };
    for (let i = 0; i < 22; i++) { const d = (lo + hi) / 2; this.cam.position.copy(dir).multiplyScalar(d); this.cam.lookAt(0, 0, 0); this.cam.updateMatrixWorld(); b = { x0: 9, x1: -9, y0: 9, y1: -9 }; for (const q of pts) { const v = q.clone().project(this.cam); b.x0 = Math.min(b.x0, v.x); b.x1 = Math.max(b.x1, v.x); b.y0 = Math.min(b.y0, v.y); b.y1 = Math.max(b.y1, v.y) } if ((b.x1 - b.x0) / 2 <= aw && (b.y1 - b.y0) / 2 <= ah) hi = d; else lo = d }
    const d = Math.max(hi, 11); this.camBase.copy(dir).multiplyScalar(d); this.camAim.set(0, 0, 0); const cy = -(b.y0 + b.y1) / 4 * h, want = top + (h - top - bot) / 2 - h / 2; this.cam.setViewOffset(w, h, rt / 2, cy - want, w, h);
    const f = this.scene.fog as THREE.Fog; f.near = d - 1; f.far = d + 17; const R = Math.max(gw, gh) / 2 + 1.2; this.sun.position.set(R * .55 + 3.2, 9, -R * .1 + 2.8).multiplyScalar(1.2); this.sun.target.position.set(0, 0, 0); const o = this.sun.shadow.camera; o.left = o.bottom = -R * 1.25; o.right = o.top = R * 1.25; o.near = 1; o.far = 30; o.updateProjectionMatrix(); this.skyU.r.value = w / h; this.fx.mat.uniforms.k.value = h * this.ratio * 2.3;
  }
  /** Après une perte de la carte graphique : reflets recalculés, salle remise en l'état. */
  revive() { this.env.clear(); this.pm = new THREE.PMREMGenerator(this.r); if (this.L) this.load(this.L, THEMES.indexOf(this.th) + 1, { state: this.state }) }
  resize() { const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; this.r.setPixelRatio(this.ratio); this.r.setSize(w, h, false); this.frame() }

  /** Remet l'image exactement sur un état (annuler, recommencer, éditeur). */
  sync(s: State, now = false) {
    const L = this.L, old = this.state; this.state = s; this.turn = []; if (now) this.later = this.later.filter(l => l.t === 0); this.busyTo = this.T; this.winT = -1; this.heroA.segs = []; this.ghostA.segs = [];
    const need: [number, number][] = []; for (let i = 0; i < L.n; i++) if (s[HEAD + i]) need.push([i, s[HEAD + i]]); const pool = this.boxes.slice(); this.boxes = [];
    for (const [c, k] of need) { let bi = -1, bd = 1e9; pool.forEach((b, i) => { if (b.kind === k) { const d = b.g.position.distanceTo(this.pos(c)); if (d < bd) { bd = d; bi = i } } }); let b: Box; if (bi >= 0) b = pool.splice(bi, 1)[0]; else { const g = crate(k, this.th); g.position.copy(this.pos(c)); this.world.add(g); b = { g, kind: k, cell: c, act: { o: g, segs: [], cur: 0 } } } b.cell = c; if (!b.g.parent) this.world.add(b.g); b.g.scale.setScalar(1); b.g.visible = true; b.g.rotation.x = b.g.rotation.z = 0; b.act.segs = now || bd > 6 ? [] : [{ from: b.g.position.clone(), to: this.pos(c), t0: this.T, dur: .12, kind: 'lin' }]; if (!b.act.segs.length) b.g.position.copy(this.pos(c)); this.boxes.push(b) }
    pool.forEach(b => b.g.removeFromParent());
    const hp = this.pos(this.heroOn ? s[S.P] : 0); if (now) this.hero.g.position.copy(hp); else this.heroA.segs = [{ from: this.hero.g.position.clone(), to: hp, t0: this.T, dur: .12, kind: 'lin' }]; this.hero.hop = 0; if (old && !now) { this.hero.wind = -3 }
    this.ghost.show(s[S.E] !== NONE); if (s[S.E] !== NONE) this.ghost.g.position.copy(this.pos(s[S.E]));
    for (const [i, f] of this.frag) { const gone = s[HEAD + L.n + i] > 0; f.forEach(q => { q.visible = !gone; q.position.copy(q.userData.home); q.rotation.x = q.rotation.z = 0 }) } for (const i of L.dynCells) { const t = L.t[i]; this.fill(i, t === T.PIT ? s[HEAD + L.n + i] === 1 : t === T.FRAGILE && s[HEAD + L.n + i] === 2) }
    this.targets(s, now);
  }
  private fill(i: number, on: boolean) { const f = this.fills.get(i); if (on && !f) { const g = crate(1, this.th); g.scale.set(1.2, 1, 1.2); g.position.copy(this.pos(i, -.72)); this.world.add(g); this.fills.set(i, g) } else if (!on && f) { f.removeFromParent(); this.fills.delete(i) } }
  /** Donne à chaque mécanisme la position que l'état lui impose. */
  private targets(s: State, now = false) {
    const L = this.L, sig = signals(L, s), lit = new Set<number>(), path: Beam[][] = []; traceLight(L, s, sig, c => lit.add(c), path); let up = 0, down = 0;
    for (const [i, m] of this.mechs) {
      const t = L.t[i], dyn = s[HEAD + L.n + i]; let v = 0;
      if (t === T.PLATE) v = s[S.P] === i || s[S.E] === i || s[HEAD + i] ? 1 : 0; else if (t === T.LEVER || t === T.KEY || t === T.LOCK || t === T.PIVOT) v = dyn; else if (t === T.TIMER) { m.num?.(dyn); v = dyn ? 1 : 0 } else if (t === T.DOOR || t === T.BRIDGE || t === T.RISER) v = doorOpen(L, s, i, sig) ? 1 : 0; else if (t === T.INVERTER) v = s[S.INV]; else if (t === T.RECV) v = lit.has(i) ? 1 : 0; else if (t === T.CONV) v = beltDir(L, i, sig) !== L.a[i] ? 1 : 0; else if (t === T.ECHO) v = s[S.MODE] === MODE.REC && s[S.PAD] === i ? 1 : 0; else if (t === T.RUNE) v = s[S.RUNE]; else if (t === T.EXIT) v = s[S.WON];
      if (v !== m.to && !now && (t === T.DOOR || t === T.BRIDGE || t === T.RISER)) { if (v) { up++; const src = L.inputs.filter(x => L.a[x] === L.a[i]); if (sig[L.a[i]]) src.forEach(x => this.fx.link(this.pos(x, .2), this.pos(i, .3), CHAN[L.a[i]])) } else down++ }
      m.to = v; if (now) { m.v = v; m.upd?.(v, this.T, 0) }
    }
    if (up) this.onSound('open'); else if (down) this.onSound('close');
    const M = new THREE.Matrix4(); let n = 0; for (const seg of path) for (const b of seg) { if (b.c < 0) continue; const p = this.pos(b.c, .42), first = b === seg[0], end = b === seg[seg.length - 1]; const half = (d: number, sgn: number) => { const dx = DX[d] * sgn, dz = DY[d] * sgn; for (const w of [.05, .13]) { M.makeScale(dx ? .52 : w, w, dz ? .52 : w); M.setPosition(p.x + dx * .25, p.y, p.z + dz * .25); this.beams.setMatrixAt(n++, M) } }; if (!first && n < 590) half(b.din, -1); if (!end && n < 590) half(b.dout, 1) } this.beamN = n; this.beams.count = n; this.beams.instanceMatrix.needsUpdate = true;
  }

  /** Joue les événements d'un tour. Chaque acteur a sa piste ; les tapis viennent après. */
  play(ev: Ev[], next: State) {
    const L = this.L, t0 = this.T, k = this.calm ? .6 : 1, prev = this.state; this.state = next; this.heroA.cur = this.ghostA.cur = 0; this.boxes.forEach(b => b.act.cur = 0); let end = 0, belt = false, last = 0; this.clearHint();
    const seg = (a: Actor, from: number, to: number, dur: number, kind: Seg['kind'], y = 0) => { a.segs.push({ from: this.pos(from), to: this.pos(to, y), t0: t0 + a.cur, dur, kind }); a.cur += dur; end = Math.max(end, a.cur); last = a.cur }, snd = (t: number, s: SoundName, a = 0) => this.turn.push({ t: t0 + t, f: () => this.onSound(s, a) }), when = (t: number, f: () => void) => this.turn.push({ t: t0 + t, f });
    let slid = false;
    for (const e of ev) {
      if (e.k === 'move') { const a = e.who ? this.ghostA : this.heroA, h = a.hero!; if (e.how === 'belt') { if (!belt) { belt = true; const m = end; this.heroA.cur = Math.max(this.heroA.cur, m); this.ghostA.cur = Math.max(this.ghostA.cur, m); this.boxes.forEach(b => b.act.cur = Math.max(b.act.cur, m)); snd(m, 'belt') } } else if (e.how === 'walk') { const d = e.d; when(a.cur, () => { h.turn(d); h.wind = 2.4; this.dust(this.pos(e.from), 3) }); if (!e.who) snd(a.cur, 'step', L.t[e.to]) } else if (!slid) { slid = true; snd(a.cur, 'slide') } seg(a, e.from, e.to, (e.how === 'walk' ? WALK : e.how === 'slide' ? SLIDE : BELT) * k, e.how === 'walk' ? 'walk' : 'lin') }
      else if (e.k === 'obj') { const b = this.boxes.find(q => q.cell === e.from); if (!b) continue; if (e.how === 'belt' && !belt) { belt = true; const m = end; this.heroA.cur = Math.max(this.heroA.cur, m); this.ghostA.cur = Math.max(this.ghostA.cur, m); this.boxes.forEach(q => q.act.cur = Math.max(q.act.cur, m)); snd(m, 'belt') } if (e.how === 'push' || e.how === 'pull') { snd(b.act.cur, 'push'); const p = this.pos(e.from); when(b.act.cur, () => this.dust(p, 5)) } seg(b.act, e.from, e.to, (e.how === 'slide' ? SLIDE : e.how === 'belt' ? BELT : WALK) * k, 'lin'); b.cell = e.to; if (e.fall) { b.cell = -1; seg(b.act, e.to, e.to, .22, 'fall', -.72); const c = e.to; when(b.act.cur, () => { b.g.removeFromParent(); this.fill(c, true); this.dust(this.pos(c), 14); this.onSound('fall') }) } }
      else if (e.k === 'tele') { const a = e.who === 2 ? this.boxes.find(q => q.cell === e.from)?.act : e.who ? this.ghostA : this.heroA; if (e.who === 2) { const b = this.boxes.find(q => q.cell === e.from); if (b) b.cell = e.to } if (!a) continue; snd(a.cur, 'tele'); const p = this.pos(e.from, .3), q = this.pos(e.to, .3); when(a.cur, () => this.fx.burst(p, '#9ff', 14, { ring: true, v: 1.4, g: -2 })); when(a.cur + .14, () => this.fx.burst(q, '#9ff', 14, { ring: true, v: 1.4, g: -2 })); seg(a, e.from, e.to, .28, 'tele') }
      else if (e.k === 'use') { const a = e.who ? this.ghostA : this.heroA, h = a.hero!, p = this.pos(e.c, .5); when(a.cur, () => { h.turn(e.d); h.wind = 2; h.squash = .4; this.onSound('use'); this.fx.burst(p, '#fff1c0', 10, { v: 1.2, size: .16 }) }); const at0 = this.pos(e.who ? prev[S.E] : prev[S.P]); a.segs.push({ from: at0, to: at0.clone().add(new V(DX[e.d] * .2, 0, DY[e.d] * .2)), t0: t0 + a.cur, dur: WALK, kind: 'bump' }); a.cur += WALK; end = Math.max(end, a.cur) }
      else if (e.k === 'break') { const c = e.c; when(Math.max(.05, last - .03), () => { const f = this.frag.get(c); if (!f) return; this.onSound('break'); this.dust(this.pos(c), 9); f.forEach((q, i) => { const s = this.T + i * .03, y0 = q.position.y; const go = () => { const t = this.T - s; if (t > 0) { q.position.y = y0 - t * t * 9; q.rotation.x += .03 * (i - 1.5); q.rotation.z += .02 * (i & 1 ? 1 : -1) } if (t < .6) this.turn.push({ t: 0, f: go }); else q.visible = false }; go() }) }) }
      else if (e.k === 'key') { snd(last, 'key'); const p = this.pos(e.c, .5); when(last, () => this.fx.burst(p, '#ffd166', 16)) }
      else if (e.k === 'unlock') { snd(0, 'open'); const p = this.pos(e.c, .5); when(0, () => this.fx.burst(p, '#ffd166', 12)) }
      else if (e.k === 'rune') { snd(last, 'rune'); const p = this.pos(e.c, .5); when(last, () => this.fx.burst(p, '#c58bff', 26, { life: 1.1 })) }
      else if (e.k === 'rec') snd(last, 'ghost');
      else if (e.k === 'ghost') { const c = e.c; when(last, () => { this.ghost.show(true); this.ghost.g.position.copy(this.pos(c)); this.ghost.turn(2); this.fx.burst(this.pos(c, .3), '#8dffdc', 22, { ring: true, v: 1.8, g: -1 }); this.onSound('ghost', 1) }) }
      else if (e.k === 'ghostEnd') { const p = this.pos(e.c, .4); when(last, () => { this.ghost.show(next[S.E] !== NONE); this.fx.burst(p, '#8dffdc', 14) }) }
      else if (e.k === 'win') { const c = e.c; when(last, () => { this.winT = this.T; const p = this.pos(c, .2); this.onSound('win'); this.fx.burst(p, '#ffe39a', 60, { v: 3.2, up: 6, life: 1.3, size: .3 }); this.fx.burst(p, this.th.trim, 30, { ring: true, v: 3.4, up: .6, life: .9 }) }) }
    }
    const first = Math.min(WALK * .8, end); when(first, () => { if (this.state === next && !belt) this.targets(next) }); when(end, () => { if (this.state === next) this.targets(next) }); this.busyTo = t0 + end * .92; return end;
  }
  bump(d: number) { const p = this.pos(this.state[S.P]); this.hero.turn(d); if (this.heroA.segs.length) return; this.heroA.segs = [{ from: p, to: p.clone().add(new V(DX[d] * .12, 0, DY[d] * .12)), t0: this.T, dur: .13, kind: 'bump' }]; this.onSound('bump') }
  private dust(p: THREE.Vector3, n: number) { this.fx.burst(p.clone().setY(.06), '#' + new THREE.Color(this.th.floor).multiplyScalar(.35).getHexString(), n, { v: .7, up: .5, size: .3, life: .5, g: .4 }) }

  clearHint() { this.marks.clear() }
  /** Indices 2 et 3 : anneau sur une case, flèche à suivre. */
  mark(c: number) { const g = new THREE.Group(), r = mesh(torus(.56, .045), mat('#fff6cf', { e: 1.6 }), 0, 0, 0, false); r.rotation.x = Math.PI / 2; g.add(r, halo('#fff0b0', 2.4, .55)); g.position.copy(this.pos(c, .75)); g.userData.bob = 1; this.marks.add(g) }
  arrows(cells: { c: number; d: number }[]) { cells.forEach(({ c, d }, i) => { const g = new THREE.Group(), m = mesh(chevron(.62), new THREE.MeshBasicMaterial({ color: '#fff6cf', transparent: true, opacity: .95, depthTest: false }), 0, 0, 0, false); m.renderOrder = 8; g.add(m); g.position.copy(this.pos(c, .16)).add(new V(DX[d] * .5, 0, DY[d] * .5)); g.rotation.y = -d * Math.PI / 2; g.userData.wave = i; this.marks.add(g) }) }

  private run(a: Actor) {
    const h = a.hero; while (a.segs.length) { const s = a.segs[0], q = (this.T - s.t0) / s.dur; if (q < 0) break; const e = Math.min(1, q);
      if (s.kind === 'walk') { a.o.position.lerpVectors(s.from, s.to, e < .5 ? 2 * e * e : 1 - 2 * (1 - e) ** 2); if (h) h.hop = Math.sin(e * Math.PI) * .13 } else if (s.kind === 'lin') a.o.position.lerpVectors(s.from, s.to, e); else if (s.kind === 'fall') { a.o.position.lerpVectors(s.from, s.to, e * e) } else if (s.kind === 'bump') a.o.position.lerpVectors(s.from, s.to, Math.sin(e * Math.PI)); else { a.o.position.copy(e < .5 ? s.from : s.to); a.o.scale.setScalar(Math.max(.01, Math.abs(1 - 2 * e))) }
      if (q < 1) return; a.segs.shift(); a.o.scale.setScalar(1); if (s.kind === 'bump') a.o.position.copy(s.from); if (h) { h.hop = 0; if (s.kind !== 'lin' || !a.segs.length) h.squash = s.kind === 'fall' ? 1 : .32; if (s.kind === 'fall') { this.dust(s.to, 12); this.onSound('step') } } }
  }
  tick(dt: number) {
    dt = Math.min(dt, .05); this.T += dt * this.fast; const t = this.T; this.intro.value += dt; this.skyU.t.value = t; this.sun.shadow.intensity = Math.min(1, Math.max(0, this.intro.value - .5) * 2.5);
    const due = this.later.filter(l => l.t <= t); if (due.length) { this.later = this.later.filter(l => l.t > t); due.sort((a, b) => a.t - b.t).forEach(l => l.f()) }
    const now = this.turn.filter(l => l.t <= t); if (now.length) { this.turn = this.turn.filter(l => l.t > t); const seen = this.state; now.sort((a, b) => a.t - b.t).forEach(l => { if (this.state === seen) l.f() }) }
    let moving = this.heroA.segs.length + this.ghostA.segs.length + this.turn.length > 0 || this.boxes.some(b => b.act.segs.length);
    this.run(this.heroA); if (this.ghost.g.visible) this.run(this.ghostA); for (const b of this.boxes) this.run(b.act);
    if (this.winT >= 0) { const q = Math.min(1, (t - this.winT) / 1.1); this.hero.hop = Math.sin(Math.min(1, q * 2.2) * Math.PI / 2) * .35 + q * q * 3.2; this.hero.face += dt * (4 + q * 16); const s = q > .7 ? Math.max(.01, 1 - (q - .7) * 3.3) : 1; this.hero.g.scale.setScalar(s); if (q >= 1) this.hero.show(false); if (Math.random() < .5) this.fx.burst(this.hero.g.position.clone().setY(.2), '#ffe39a', 2, { v: .8, up: 4, life: 1, g: 0 }) } else { this.hero.g.scale.x < 1 && !this.heroA.segs.length && this.hero.g.scale.setScalar(1); if (this.hero.g.visible !== this.heroOn) this.hero.show(this.heroOn) }
    this.hero.tick(t, dt); if (this.ghost.g.visible) this.ghost.tick(t + 1, dt);
    for (const m of this.mechs.values()) { const d = m.to - m.v; if (Math.abs(d) > .001) moving = true; if (Math.abs(d) > .001) m.v += d * Math.min(1, dt * m.speed); else { m.v = m.to; if (!m.live) { if (!(m as any).done) { m.upd?.(m.v, t, dt); (m as any).done = 1 } continue } } (m as any).done = 0; m.upd?.(m.v, t, dt) }
    for (const [i, m] of this.secrets) { const inn = this.state[S.P] === i; m.position.y += ((inn ? -.24 : .3) - m.position.y) * Math.min(1, dt * 12) }
    for (const g of this.float.children) { g.position.y = g.userData.y + Math.sin(t * .4 + g.userData.p) * .25; g.rotation.y += dt * .03; for (const c of g.children) { if (c.userData.spin) c.rotation.z += c.userData.spin * dt; if (c.userData.spinY) c.rotation.y += c.userData.spinY * dt } }
    if (this.motes) { this.motes.position.y = (t * .12) % 1; this.motes.position.x = Math.sin(t * .15) * .5; (this.motes.material as THREE.PointsMaterial).opacity = (.5 + .2 * Math.sin(t)) * Math.sin(((t * .12) % 1) * Math.PI) }
    (this.beams.material as THREE.MeshBasicMaterial).opacity = .42 + Math.sin(t * 9) * .06;
    for (const m of this.marks.children) { if (m.userData.bob) { m.position.y = .8 + Math.sin(t * 4) * .1; m.rotation.y = t } else { const q = Math.max(0, Math.sin(t * 4 - m.userData.wave * .7)); m.scale.setScalar(.8 + q * .3); ((m.children[0] as THREE.Mesh).material as THREE.Material).opacity = .5 + q * .5 } }
    this.fx.tick(dt);
    const hp = this.hero.g.position; this.center.lerp(new V(hp.x * .05, 0, hp.z * .05), 1 - Math.exp(-dt * 3)); const zt = this.winT >= 0 ? .9 : 1; this.zoom += (zt - this.zoom) * (1 - Math.exp(-dt * 2)); this.cam.position.copy(this.camBase).multiplyScalar(this.zoom).add(this.center).add(new V(Math.sin(t * .23) * .12, 0, 0)); this.cam.lookAt(this.center);
    // l'ombre suit chaque image pendant l'action, une image sur trois au repos
    this.r.shadowMap.needsUpdate = moving || this.intro.value < 2 || this.winT >= 0 || this.frames % 3 === 0; this.r.render(this.scene, this.cam);
    // sur un téléphone modeste, on baisse la finesse plutôt que la fluidité
    this.frames++; if (dt > .026) this.slow++; if (this.frames > 90) { if (this.slow > 50 && this.ratio > 1) { this.ratio = Math.max(1, this.ratio - .35); this.resize() } this.frames = this.slow = 0 }
  }
  /** Case visée par un doigt (éditeur). */
  pick(px: number, py: number) { const b = this.canvas.getBoundingClientRect(), r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2((px - b.left) / b.width * 2 - 1, 1 - (py - b.top) / b.height * 2), this.cam); const q = r.ray.intersectPlane(new THREE.Plane(new V(0, 1, 0), -.15), new V()); if (!q) return -1; const x = Math.floor(q.x + this.L.w / 2), y = Math.floor(q.z + this.L.h / 2); return x < 0 || y < 0 || x >= this.L.w || y >= this.L.h ? -1 : y * this.L.w + x }
  /** Vignettes de la palette : de vrais rendus, pas des icônes à part. */
  thumbs(tokens: string[], world: number, size = 112): Record<string, string> {
    const out: Record<string, string> = {}, keep = { r: this.ratio, L: this.L, s: this.state, i: this.inset, w: THEMES.indexOf(this.th) + 1 }, c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d')!; const cw = this.canvas.clientWidth, ch = this.canvas.clientHeight;
    for (const k of tokens) { const L = parseLevel({ rows: [k === 'E' || k === '@' ? '@ _ E' : k[0] === 't' ? `${k} _ @ E ${k}` : `${k} _ @ E`] }); this.load(L, world); this.hero.show(this.heroOn = k === '@'); this.float.visible = false; this.sky.visible = false; const x = k === 'E' ? 2 : 0, p = this.pos(x, .12); this.r.setPixelRatio(1); this.r.setSize(size, size, false); this.cam.clearViewOffset(); this.cam.aspect = 1; this.cam.position.set(p.x + .6, 6.4, p.z + 4.4); this.cam.lookAt(p.x, .1, p.z); this.cam.fov = 13; this.cam.updateProjectionMatrix(); this.r.setClearColor(0, 0); for (const m of this.mechs.values()) m.upd?.(m.v, .4, 0); this.r.shadowMap.needsUpdate = true; this.motes.visible = false; this.r.render(this.scene, this.cam); g.clearRect(0, 0, size, size); g.drawImage(this.canvas, 0, 0); out[k] = c.toDataURL('image/webp', .85) }
    this.cam.fov = 24; this.sky.visible = this.float.visible = true; this.ratio = keep.r; if (keep.L) this.load(keep.L, keep.w, { state: keep.s }); this.r.setPixelRatio(this.ratio); this.r.setSize(cw, ch, false); this.frame(); return out;
  }
}
