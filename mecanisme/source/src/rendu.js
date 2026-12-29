// Image : scène en haute dynamique, occlusion ambiante, flou d'arrière-plan, halo, loupe de l'Œil, puis objets tenus en main par-dessus.
import * as T from 'three';
const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const passe = (fs, u) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false });
export const QUAL = [{ dpr: 1.25, ms: 0, ao: 0, om: 1024 }, { dpr: 1.5, ms: 4, ao: 1, om: 1536 }, { dpr: 2, ms: 4, ao: 1, om: 2048 }, { dpr: 3, ms: 4, ao: 2, om: 3072 }];
export class Rendu {
  constructor(canvas, q) {
    const R = this.R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false, preserveDrawingBuffer: false }); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.3; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false; R.autoClear = false; R.info.autoReset = false;
    this.scene = new T.Scene; this.cam = new T.PerspectiveCamera(38, 1, .12, 60); this.main = new T.Scene; this.camM = new T.PerspectiveCamera(28, 1, .1, 20); this.camM.position.z = 5;
    this.q = q; this.adapt = 1; this.flou = 1; this.voile = 0; this.fondu = 0; this.L = new T.Vector4(0, 0, 0, 0);
    this.sc = new T.Scene; this.oc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.sc.add(this.quad);
    this.pAO = passe(`precision highp float; varying vec2 vUv; uniform sampler2D d; uniform mat4 pi; uniform vec2 px; uniform float ech, rayon; uniform int nb;
      vec3 V(vec2 u){ vec2 tr=vec2(textureSize(d,0)); u=(floor(u*tr+.01)+.5)/tr; float z=textureLod(d,u,0.).r; vec4 q=pi*vec4(u*2.-1.,z*2.-1.,1.); return q.xyz/q.w; }
      void main(){ float z0=textureLod(d,vUv,0.).r; if(z0>.99999){ gl_FragColor=vec4(1.); return; } vec3 p=V(vUv); vec3 a=V(vUv+vec2(px.x,0.))-p, a2=p-V(vUv-vec2(px.x,0.)), b=V(vUv+vec2(0.,px.y))-p, b2=p-V(vUv-vec2(0.,px.y)); if(abs(a2.z)<abs(a.z)) a=a2; if(abs(b2.z)<abs(b.z)) b=b2; vec3 n=normalize(cross(a,b));
      float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283; float o=0.; float R=min(rayon*ech/-p.z,.16); for(int i=0;i<16;i++){ if(i>=nb) break; float k=(float(i)+.6)/float(nb); float t=r+float(i)*2.399; vec2 e=vec2(cos(t),sin(t))*R*k; e.y*=px.y/px.x; vec3 v=V(vUv+e)-p; float l=dot(v,v); o+=max(0.,dot(v,n)-.012*-p.z*.3)/(l+.004)*smoothstep(rayon*rayon*2.2,0.,l)*.17; } gl_FragColor=vec4(clamp(1.-o*2.6*6./float(nb)*1.35,0.,1.)); }`, { d: null, pi: new T.Matrix4, px: new T.Vector2, ech: 1, rayon: .34, nb: 9 });
    this.pBas = passe(`varying vec2 vUv; uniform sampler2D s; uniform vec2 px; void main(){ vec3 c=texture2D(s,vUv).rgb*.25; for(int i=0;i<4;i++){ vec2 e=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.); c+=texture2D(s,vUv+e*px).rgb*.125; c+=texture2D(s,vUv+vec2(e.x*(i<2?1.6:0.),e.y*(i<2?0.:1.6))*px).rgb*.0625; } gl_FragColor=vec4(min(c,vec3(40.)),1.); }`, { s: null, px: new T.Vector2 });
    this.pHaut = passe(`varying vec2 vUv; uniform sampler2D s,t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++) c+=texture2D(s,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.; gl_FragColor=vec4(mix(texture2D(t,vUv).rgb,c,k),1.); }`, { s: null, t: null, px: new T.Vector2, k: .5 });
    this.pFin = passe(`precision highp float; varying vec2 vUv; uniform sampler2D s,b0,b1,b2,ao,d,halo; uniform vec4 L; uniform vec2 res; uniform float pres,loin,foc,flou,voile,fondu,ton,avecAO,t; uniform vec3 teinte;
      float lz(float z){ return pres*loin/(loin-z*(loin-pres)); }
      #include <common>
      void main(){ vec2 u=vUv; vec2 f=gl_FragCoord.xy-L.xy; float dl=length(f), dans=L.z>1.?smoothstep(L.z+1.,L.z-1.,dl):0.; float ab=0.; if(dans>0.){ float k=dl/L.z; u=(L.xy+f*mix(.74,.92,k*k*k))/res; ab=k*k*.0035; }
      vec3 c=ab>0.?vec3(texture2D(s,u+f/L.z*ab).r,texture2D(s,u).g,texture2D(s,u-f/L.z*ab).b):texture2D(s,u).rgb; float z=lz(texture2D(d,u).r);
      if(avecAO>.5){ vec2 p=1.6/res; float o=0.,w=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 q=u+vec2(x,y)*p*1.5; float k=1./(1.+60.*abs(lz(texture2D(d,q).r)-z)); o+=texture2D(ao,q).r*k; w+=k; } o/=w; float lu=dot(c,vec3(.3,.5,.2)); c*=mix(mix(vec3(.30,.20,.15),vec3(1.),o),vec3(1.),smoothstep(1.2,4.,lu)); }
      float co=clamp((z-foc)/foc*1.5-.12,0.,1.)*flou; co=max(co,voile); vec3 g0=texture2D(b0,u).rgb,g1=texture2D(b1,u).rgb,g2=texture2D(b2,u).rgb; c=mix(c,g0,smoothstep(0.,.25,co)); c=mix(c,g1,smoothstep(.2,.55,co)); c=mix(c,g2,smoothstep(.55,1.,co));
      vec3 h=texture2D(halo,u).rgb; c=mix(c,h,.085); c+=max(h-1.1,0.)*.05; if(dans>0.){ vec3 T=L.w<.5?vec3(1.):L.w<1.5?vec3(1.06,.84,.56):L.w<2.5?vec3(.80,.72,1.12):vec3(.66,1.02,.82); vec3 m=vec3(dot(c,vec3(.3,.55,.15))); c=mix(c,mix(c,m,.55)*T*mix(1.,.62,step(.5,L.w)),dans); c*=1.-.55*smoothstep(.86,1.,dl/L.z)*dans; c+=vec3(1.,.95,.85)*.10*smoothstep(.55,.0,length((f-vec2(-.42,.46)*L.z)/L.z*vec2(1.,1.9)))*dans; }
      vec2 q=vUv-.5; q.x*=min(1.,res.x/res.y*1.25); c*=1.-dot(q,q)*1.15; c*=teinte*(1.-voile*.62)*(1.-fondu);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float gr=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor.rgb+=gr*.014; }`, { s: null, b0: null, b1: null, b2: null, ao: null, d: null, halo: null, L: this.L, res: new T.Vector2, pres: .12, loin: 60, foc: 6, flou: 1, voile: 0, fondu: 0, ton: 1, avecAO: 1, t: 0, teinte: new T.Vector3(1, 1, 1) }); this.pFin.toneMapped = true;
    this.pre = passe('varying vec2 vUv; uniform sampler2D s; void main(){ gl_FragColor=texture2D(s,vUv); }', { s: null });
  }
  rt(w, h, o = {}) { return new T.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), { type: T.HalfFloatType, depthBuffer: false, ...o }) }
  taille(w, h, dpr) { this.w = w; this.h = h; const Q = QUAL[this.q]; this.dpr = dpr || Math.max(.7, Math.min(Q.dpr, window.devicePixelRatio || 1) * this.adapt); this.R.setPixelRatio(this.dpr); this.R.setSize(w, h, false); const W = Math.round(w * this.dpr), H = Math.round(h * this.dpr); this.W = W; this.H = H; for (const r of this.rts || []) r.dispose();
    const dt = new T.DepthTexture(W, H, T.UnsignedIntType); this.A = this.rt(W, H, { depthBuffer: true, samples: Q.ms, depthTexture: dt }); this.D = [2, 4, 8, 16, 32].map(k => this.rt(W / k, H / k)); this.U = [2, 4, 8, 16].map(k => this.rt(W / k, H / k)); this.O = this.rt(W / 2, H / 2, { type: T.UnsignedByteType }); this.rts = [this.A, ...this.D, ...this.U, this.O]; this.cam.aspect = this.camM.aspect = w / h; this.cam.updateProjectionMatrix(); this.camM.updateProjectionMatrix() }
  p(m, cible) { this.quad.material = m; this.R.setRenderTarget(cible); this.R.render(this.sc, this.oc) }
  rend(t, foc) {
    const R = this.R, A = this.A; R.info.reset(); R.setRenderTarget(A); R.clear(); R.render(this.scene, this.cam); let s = A.texture; const u = this.pFin.uniforms;
    for (const d of this.D) { this.pBas.uniforms.s.value = s; this.pBas.uniforms.px.value.set(1 / d.width, 1 / d.height).multiplyScalar(.9); this.p(this.pBas, d); s = d.texture }
    for (let i = 3; i >= 0; i--) { const d = this.U[i]; this.pHaut.uniforms.s.value = s; this.pHaut.uniforms.t.value = this.D[i].texture; this.pHaut.uniforms.px.value.set(1 / d.width, 1 / d.height); this.pHaut.uniforms.k.value = .62; this.p(this.pHaut, d); s = d.texture }
    const ao = QUAL[this.q].ao; if (ao) { const a = this.pAO.uniforms; a.d.value = A.depthTexture; a.pi.value.copy(this.cam.projectionMatrixInverse); a.px.value.set(1 / this.O.width, 1 / this.O.height); a.ech.value = this.cam.projectionMatrix.elements[0] * .5; a.nb.value = ao > 1 ? 15 : 9; this.p(this.pAO, this.O) }
    u.s.value = A.texture; u.d.value = A.depthTexture; u.b0.value = this.D[0].texture; u.b1.value = this.U[1].texture; u.b2.value = this.U[2].texture; u.halo.value = this.U[0].texture; u.ao.value = this.O.texture; u.avecAO.value = ao ? 1 : 0; u.res.value.set(this.W, this.H); u.foc.value = foc; u.flou.value = this.flou; u.voile.value = this.voile; u.fondu.value = this.fondu; u.t.value = t % 10;
    this.p(this.pFin, null); if (this.main.children.length) { R.clearDepth(); R.render(this.main, this.camM) }
  }
}
