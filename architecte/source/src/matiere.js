// Lumière d'atelier : une lampe chaude, un ciel de fenêtre, le rebond bleu du papier, une ombre portée et une ombre de contact lue sur une carte de hauteurs.
import { ShaderMaterial, Vector3, Vector4, Color, Matrix4, DoubleSide, FrontSide, WebGLRenderTarget, DepthTexture, LessEqualCompare, UnsignedIntType, DepthFormat, LinearFilter, NearestFilter, LinearMipmapLinearFilter, HalfFloatType, UnsignedByteType, OrthographicCamera, Scene, Mesh, PlaneGeometry, MeshBasicMaterial, RGBAFormat } from 'three';
const C = h => new Color(h);
export const U = { temps: { value: 0 }, vent: { value: 1 }, soleil: { value: new Vector3(-.5, .78, .38).normalize() }, cSol: { value: C(0xffe2b8).multiplyScalar(2.6) }, cHaut: { value: C(0xbfd6f2).multiplyScalar(.62) }, cBas: { value: C(0x3f6fb5).multiplyScalar(.34) }, cCote: { value: C(0xe8c9a4).multiplyScalar(.36) }, ombre: { value: null }, mOmbre: { value: new Matrix4() }, haut: { value: null }, mHaut: { value: new Vector4(0, 0, 1, 1) }, pousse: { value: 9 }, centre: { value: new Vector3() }, oeil: { value: new Vector3(0, 1, 0) }, lampes: { value: [...Array(4)].map(() => new Vector4(0, -99, 0, 0)) }, cLampe: { value: C(0xffa44a).multiplyScalar(3) }, nuit: { value: 0 }, pas: { value: 1 / 2048 }, plan: { value: null }, eauC: { value: C(0x2f8fb0) }, papier: { value: C(0x17509a) }, trait: { value: C(0xd8ecff) } };
export const HMAX = 8;
const vert = `attribute vec3 teinte, fil; attribute float mat; uniform float temps, vent, pousse, geant; uniform vec3 centre; uniform mat4 mOmbre; varying vec3 vC, vN, vP, vG; varying float vM; varying vec4 vO;
void main(){ vC=teinte; vG=fil; vM=mat; vec4 w=modelMatrix*vec4(position,1.);
 if(mat>7.5&&mat<8.5){ float s=(sin(temps*1.4+w.x*1.9+w.z*1.3)*.016+sin(temps*3.1+w.y*5.+w.x*3.)*.006)*vent*smoothstep(.2,1.4,position.y+.6); w.x+=s; w.z+=s*.6; }
 if(pousse<8.&&w.y>-1.){ float d=length(w.xz-centre.xz)*.16; float k=clamp(pousse-d,0.,1.); float b=1.+2.7*pow(k-1.,3.)+1.7*pow(k-1.,2.); w.y=mix(-1.05,w.y,b); }
 vN=normalize(mat3(modelMatrix)*normal); vP=w.xyz; vO=mOmbre*vec4(w.xyz+vN*.03,1.); gl_Position=projectionMatrix*viewMatrix*w; }`;
const frag = `precision highp float; precision highp sampler2DShadow;
uniform sampler2DShadow ombre; uniform sampler2D haut, plan; uniform vec4 mHaut, lampes[4]; uniform vec3 soleil, cSol, cHaut, cBas, cCote, oeil, cLampe, surC, eauC, papier, trait; uniform float temps, pas, sur, alpha, nuit, lueur, fant;
varying vec3 vC, vN, vP, vG; varying float vM; varying vec4 vO;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float br(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float omb(){ vec3 q=vO.xyz; if(q.x<.002||q.x>.998||q.y<.002||q.y>.998||q.z>1.) return 1.; q.z-=.0011; float s=0.; float r=pas*2.1; for(int i=0;i<8;i++){ float a=float(i)*2.399+h1(gl_FragCoord.xy)*.7; float d=r*sqrt((float(i)+.5)/8.)*1.35; s+=texture(ombre,q+vec3(cos(a)*d,sin(a)*d,0.)); } return s/8.; }
float occ(vec3 n){ float o=0.; vec2 b=(vP.xz-mHaut.xy)*mHaut.zw; for(int i=0;i<3;i++){ float L=float(i)+1.6; float e=.09*exp2(float(i)); float h=textureLod(haut,b+n.xz*e*1.2*mHaut.zw,L).r*${HMAX}.-1.3; o+=clamp((h-vP.y-.03)/(e*2.6+.12),0.,1.)*(.55-.1*float(i)); } return clamp(1.-o*.78,.12,1.); }
vec3 env(vec3 r,float g){ float y=r.y; vec3 c=mix(cBas*1.6,cHaut*1.5,smoothstep(-.35,.5,y)); float w=.05+g*.5; float f=smoothstep(w,-w*.4,abs(r.x*.72+r.z*.35+.42)-.2)*smoothstep(-w,w,y-.12)*smoothstep(w,-w*.4,y-.86); c+=cSol*f*.95; float l=smoothstep(w,-w*.4,abs(r.z*.8-r.x*.3-.45)-.07)*smoothstep(-w,w,y+.05); c+=cHaut*l*1.7; return c; }
void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; int M=int(vM+.5); vec3 al=vC; float ru=.8, me=0., tr=0.;
 vec3 v=oeil; float fw=clamp(1.4-length(fwidth(vP.xz)+fwidth(vP.yy))*14.,0.,1.);
 if(M==1){ float a=br(vec2(vG.x*1.1,(vG.y+vG.z)*9.)); float r=abs(fract((vG.y*1.3+vG.z*2.1)*3.4+a*.9+br(vec2(vG.x*.7,vG.z*2.))*1.6)-.5)*2.; float p=br(vec2(vG.x*5.,(vG.y-vG.z)*70.)); al*=mix(vec3(.74,.66,.58),vec3(1.12,1.1,1.05),smoothstep(.1,.9,r))*(.9+.2*p*fw); ru=.55; }
 if(M==2){ float y=vP.y*6.; float k=floor(y), f=fract(y); float a=mod(k,2.); float g=br(vec2((vP.x+vP.z)*(a>.5?2.:26.),k*3.7+vP.y*8.)); al*=mix(.70,1.08,a)*(.88+.24*g); al*=1.-.5*smoothstep(.42,.5,abs(f-.5))*fw; ru=.62; }
 if(M==3){ float g=br(vP.xz*46.)*.55+br(vP.xz*17.)*.3+br(vP.xz*3.1)*.4; al*=.62+.62*g; n=normalize(n+vec3(br(vP.xz*60.)-.5,0.,br(vP.zx*60.+7.)-.5)*.55*fw); ru=1.; }
 if(M==4){ float g=br(vP.xz*5.+vP.y*7.)*.5+br(vG.xy*27.+vG.z*9.)*.5; al*=.8+.36*g; ru=.85; }
 if(M==5){ me=1.; float g=br(vec2(vG.x*3.,(vG.y+vG.z)*90.)); ru=.27+.13*g*fw; al*=.93+.1*g; }
 if(M==8){ float g=br(vP.xz*31.+vP.y*23.); al*=.66+.62*g; ru=1.; n=normalize(n+vec3(g-.5,br(vP.yx*40.)-.5,br(vP.zy*37.)-.5)*.8); }
 if(M==9){ ru=.42; } if(M==11){ float g=sin((vG.x*55.+atan(n.y,n.z)*1.)); al*=.8+.25*g; ru=1.; }
 float s=omb(), ao=occ(n); vec3 cs=cSol; if(M==10) cs=mix(cSol,vec3(dot(cSol,vec3(.33))),.75);
 if(M==10){ float t=0.; if(vG.x>0.&&vG.x<1.&&vG.y>0.&&vG.y<1.) t=texture2D(plan,vG.xy).r; vec2 w=fwidth(vP.xz); vec2 a=abs(fract(vP.xz-.5)-.5)/w, b=abs(fract(vP.xz/5.-.5)-.5)*5./w; float l=max((1.-smoothstep(.4,1.3,min(a.x,a.y)))*.075,(1.-smoothstep(.7,1.7,min(b.x,b.y)))*.15); al=mix(papier,trait,max(l,t*.92)); ru=.95; float g=br(vP.xz*90.)*.5+br(vP.xz*31.)*.5; al*=(.94+.12*g)*.72; }
 vec3 am=n.y>0.?mix(cCote,cHaut,n.y*n.y):mix(cCote,cBas,n.y*n.y); am*=mix(.82,1.18,.5+.5*dot(n.xz,vec2(-.6,.8)));
 vec3 aoC=mix(vec3(.30,.24,.34),vec3(1.),ao); float nl=dot(n,soleil); if(M==8||M==3) nl=nl*.75+.22; if(M==9) nl=nl*.85+.12; float di=max(nl,0.)*s*mix(.6,1.,ao);
 vec3 li=am*aoC+cs*di;
 for(int i=0;i<4;i++){ vec4 q=lampes[i]; if(q.w>0.){ vec3 d=q.xyz-vP; float r2=dot(d,d); li+=cLampe*q.w*max(dot(n,d/sqrt(r2))*.7+.3,0.)/(1.+r2*5.)*mix(.4,1.,ao); } }
 vec3 h=normalize(soleil+v); float nh=max(dot(n,h),0.), a2=ru*ru*ru*ru, dn=nh*nh*(a2-1.)+1., D=a2/(3.14*dn*dn+1e-4), nv=max(dot(n,v),.02), fr=pow(1.-nv,5.);
 vec3 F0=mix(vec3(.04),al,me), F=F0+(1.-F0)*fr*(1.-ru*.7); vec3 r=reflect(-v,n);
 vec3 ev=env(r,ru); if(me>.5) ev=mix(ev,vec3(dot(ev,vec3(.36,.4,.24))),.8);
 vec3 c=al*(1.-me)*li + F*D*.25*cSol*max(nl,0.)*s + F*ev*mix(1.,.55,ru)*mix(.35,1.,ao)*(me>.5?1.25:(1.-ru*.75));
 if(me>.5) c+=al*li*.42;
 if(M==6){ vec2 p=vP.xz; float a=br(p*2.3+temps*.22), b=br(p*3.7-temps*.27+a); vec3 m=normalize(vec3((a-.5)*.22,1.,(b-.5)*.22)); if(n.y<.5) m=n; vec3 rr=reflect(-v,m); float f=.05+.95*pow(1.-max(dot(m,v),0.),4.); vec3 bed=eauC*mix(.35,1.,ao); float ca=smoothstep(.46,.54,a*.5+b*.5)*(1.-smoothstep(.54,.62,a*.5+b*.5)); c=bed*(am*1.1+cSol*.42*mix(.45,1.,s))*(1.+ca*.55)+env(rr,.12)*f*.5+cSol*pow(max(dot(rr,soleil),0.),220.)*2.*s; float rive=textureLod(haut,(p-mHaut.xy)*mHaut.zw,1.4).r*${HMAX}.-1.3; c+=vec3(.55,.62,.62)*smoothstep(.12,.42,rive-vP.y+.08*sin(temps*1.2+a*8.))*.2*step(.5,n.y); }
 if(M==7) c=al*(1.6+.18*sin(temps*2.3+vP.x*4.)+nuit*2.2)*(.35+lueur);
 c=mix(c,surC*(.55+.6*max(nl,0.)+.4*am.g),sur);
 if(fant>.5){ float e=pow(1.-abs(dot(n,v)),1.6); float g=step(.5,fract((vP.x+vP.y+vP.z)*9.)); c=surC*(.75+1.4*e+.18*g); }
 gl_FragColor=vec4(c,alpha*(fant>.5?.5+.45*pow(1.-abs(dot(n,v)),1.5):1.)); }`;
export function matiere(o = {}) { return new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, side: o.double ? DoubleSide : FrontSide, transparent: !!(o.fant || o.alpha), depthWrite: !o.fant, uniforms: { ...U, sur: { value: 0 }, surC: { value: new Color(1, 1, 1) }, alpha: { value: o.alpha || 1 }, lueur: { value: 1 }, fant: { value: o.fant ? 1 : 0 }, geant: { value: 1 } } }) }
export const matHaut = new ShaderMaterial({ uniforms: U, vertexShader: vert.replace('varying vec4 vO;', 'varying vec4 vO;'), fragmentShader: `precision highp float; varying vec3 vP; varying float vM; void main(){ gl_FragColor=vec4(vec3(clamp((vP.y+1.3)/${HMAX}.,0.,1.)),1.); }`, side: DoubleSide });
export const matOmbre = new ShaderMaterial({ uniforms: U, vertexShader: vert, fragmentShader: `void main(){ gl_FragColor=vec4(1.); }`, side: DoubleSide, colorWrite: false });
matHaut.uniforms = { ...U, geant: { value: 1 } }; matOmbre.uniforms = { ...U, geant: { value: 1 } };
export function cibleOmbre(n) { const d = new DepthTexture(n, n, UnsignedIntType); d.format = DepthFormat; d.compareFunction = LessEqualCompare; d.minFilter = d.magFilter = LinearFilter; U.ombre.value = d; U.pas.value = 1 / n; return new WebGLRenderTarget(n, n, { depthTexture: d, minFilter: NearestFilter, magFilter: NearestFilter }) }
export function cibleHaut() { const t = new WebGLRenderTarget(256, 256, { minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, type: UnsignedByteType }); U.haut.value = t.texture; return t }
// Finition : flou de maquette en haut et en bas, halo des lumières, tonalité, vignette.
const plein = `varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`;
export class Finition {
  constructor(r) { this.r = r; this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new Scene(); this.q = new Mesh(new PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc.add(this.q); this.t = null;
    this.flou = new ShaderMaterial({ vertexShader: plein, fragmentShader: `precision highp float; varying vec2 u; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,u).rgb*.2; for(int i=1;i<5;i++){ float k=float(i)*1.7; float w=.4*exp(-float(i*i)*.11)*.42; c+=(texture2D(t,u+d*k).rgb+texture2D(t,u-d*k).rgb)*w; } gl_FragColor=vec4(min(c,vec3(12.)),1.); }`, uniforms: { t: { value: null }, d: { value: [0, 0] } }, depthTest: false, depthWrite: false });
    this.fin = new ShaderMaterial({ vertexShader: plein, fragmentShader: `precision highp float; varying vec2 u; uniform sampler2D t, f; uniform float flou, foyer, sombre, asp, halo; float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      vec3 ton(vec3 x){ x*=.92; return clamp((x*(2.35*x+.05))/(x*(2.25*x+.6)+.14),0.,1.); }
      void main(){ vec4 A=texture2D(t,u); vec3 a=A.rgb/max(A.a,.001), b=texture2D(f,u).rgb; float q=flou*smoothstep(.2,.5,abs(u.y-foyer)); vec3 c=mix(a,b,q); c+=max(b-.85,0.)*halo; c=ton(c); vec2 k=(u-.5)*vec2(min(asp,1.)*1.05+.1,1.); c*=1.-dot(k,k)*.85*(.6+sombre); c=pow(c,vec3(1./2.2)); c+=(h1(gl_FragCoord.xy)-.5)/170.; gl_FragColor=vec4(c*A.a,A.a); }`, uniforms: { t: { value: null }, f: { value: null }, flou: { value: 1 }, foyer: { value: .5 }, sombre: { value: 0 }, asp: { value: 1 }, halo: { value: .35 } }, depthTest: false, depthWrite: false }) }
  taille(w, h, ech) { for (const c of [this.t, this.a, this.b]) c && c.dispose(); const o = { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter }; this.t = new WebGLRenderTarget(w, h, { ...o, samples: ech }); const k = 4; this.a = new WebGLRenderTarget(Math.max(2, w / k | 0), Math.max(2, h / k | 0), { ...o, depthBuffer: false }); this.b = this.a.clone(); this.fin.uniforms.asp.value = w / h }
  passe(m, vers) { this.q.material = m; this.r.setRenderTarget(vers); this.r.render(this.sc, this.cam) }
  rends(scene, cam, sortie = null) { const r = this.r; r.setRenderTarget(this.t); r.clear(); r.render(scene, cam); const f = this.flou.uniforms, w = 1 / this.a.width, h = 1 / this.a.height; f.t.value = this.t.texture; f.d.value = [w, 0]; this.passe(this.flou, this.a); f.t.value = this.a.texture; f.d.value = [0, h]; this.passe(this.flou, this.b); f.t.value = this.b.texture; f.d.value = [w * 1.6, 0]; this.passe(this.flou, this.a); f.t.value = this.a.texture; f.d.value = [0, h * 1.6]; this.passe(this.flou, this.b); this.fin.uniforms.t.value = this.t.texture; this.fin.uniforms.f.value = this.b.texture; this.passe(this.fin, sortie) }
}
