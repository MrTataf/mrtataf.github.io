// Une seule matière peinte à la main pour tout le monde : grain, neige, pluie, saisons, vent, lumière des lanternes.
import * as T from 'three';
import { H, N, DEMI, sol } from './ile.js';
import { bruit, clamp } from './alea.js';
export const NM = 512; // masque du sol : chemin, terre labourée, ombre de contact, sans herbe
const v3 = (r, g, b) => ({ value: new T.Color(r, g, b) }), u = v => ({ value: v });
function detail() { const n = 256, d = new Uint8Array(n * n * 4), P = []; for (let i = 0; i < 90; i++) P.push([bruit(i * 3.3, 1.7) * n, bruit(i * 7.1, 9.2) * n]); // tuile sans couture
  const tb = (x, y, f) => { const a = x / n * f, b = y / n * f, s = (i, j) => bruit(((i % f + f) % f) + 37 * f, ((j % f + f) % f) + 11), i = Math.floor(a), j = Math.floor(b), p = a - i, q = b - j, e = p * p * (3 - 2 * p), g = q * q * (3 - 2 * q); return (s(i, j) * (1 - e) + s(i + 1, j) * e) * (1 - g) + (s(i, j + 1) * (1 - e) + s(i + 1, j + 1) * e) * g };
  for (let y = 0; y < n; y++)for (let x = 0; x < n; x++) { const k = (y * n + x) * 4; d[k] = 255 * (tb(x, y, 4) * .45 + tb(x, y, 9) * .3 + tb(x, y, 21) * .25); d[k + 1] = 255 * (tb(x, y, 64) * .6 + tb(x, y, 128) * .4); let a = 1e9, b = 1e9; for (const [px, py] of P) { let dx = Math.abs(x - px), dy = Math.abs(y - py); dx = Math.min(dx, n - dx); dy = Math.min(dy, n - dy); const q = dx * dx + dy * dy; if (q < a) { b = a; a = q } else if (q < b) b = q } d[k + 2] = 255 * clamp((Math.sqrt(b) - Math.sqrt(a)) / 9); d[k + 3] = 255 * tb(x, y, 14) } const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t }
// deux rameaux dessinés : feuilles rondes, aiguilles
function rameaux() { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); const f = (a, b, r, l, w, g) => { x.save(); x.translate(a, b); x.rotate(r); x.fillStyle = `rgb(${g},${g},${g})`; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(w, l * .4, 0, l); x.quadraticCurveTo(-w, l * .4, 0, 0); x.fill(); x.strokeStyle = 'rgba(70,70,70,.5)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, l * .9); x.stroke(); x.restore() }; const L = [[128, 8, 0, 92], [118, 40, 1.0, 84], [138, 44, -1.05, 86], [122, 84, .75, 92], [134, 90, -.7, 90], [128, 60, .2, 84], [120, 128, 1.15, 84], [136, 134, -1.1, 84], [126, 140, .45, 96], [131, 146, -.4, 96], [128, 160, .05, 90], [112, 20, 1.5, 78], [144, 24, -1.5, 78]]; L.forEach(([a, b, r, l], i) => f(a, b, r, l, l * .48, 165 + (i * 37 % 90))); x.fillStyle = 'rgb(150,140,130)'; x.fillRect(381, 0, 6, 225); for (let i = 0; i < 44; i++) { const y = 6 + i * 5, l = 74 * (1 - i / 62) + 12; for (const s of [-1, 1]) f(384, y, -s * (.95 - i * .006), l, 7, 165 + (i * 53 % 90)) } f(384, 218, 0, 36, 8, 220); const t = new T.CanvasTexture(c); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; return t }
const haut = () => { const h = new Uint16Array(N * N); for (let i = 0; i < h.length; i++)h[i] = T.DataUtils.toHalfFloat(H[i]); const t = new T.DataTexture(h, N, N, T.RedFormat, T.HalfFloatType); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return t };
export const masque = new Uint8Array(NM * NM * 4), lumi = new Uint8Array(256 * 256 * 4);
const tx = (d, n) => { const t = new T.DataTexture(d, n, n); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return t };
export const U = { uT: u(0), uVent: u(.5), uNeige: u(0), uMouille: u(0), uAut: u(0), uChute: u(0), uFleur: u(0), uFruit: u(0), uPrin: u(0), uFen: u(0), uNuit: u(0), uSolDir: u(new T.Vector3(.5, .7, .4)), uSolCol: v3(1, .9, .7), uCielH: v3(.3, .5, .8), uCielB: v3(.8, .85, .9), uHerbeA: v3(.2, .35, .08), uHerbeB: v3(.4, .45, .12), uDet: u(detail()), uRam: u(rameaux()), uHaut: u(haut()), uMasque: u(tx(masque, NM)), uLum: u(tx(lumi, 256)), uNuage: u(0), uOmbNu: u(.35), uEclair: u(0), uCroix: u(0), uPre: u(1), uBerbe: u(1), uGel: u(0) };
export const GLSL = `
uniform float uT,uVent,uNeige,uMouille,uAut,uChute,uFleur,uFruit,uPrin,uFen,uNuit,uOmbNu,uNuage,uEclair,uGel,uPre,uBerbe; uniform vec3 uSolDir,uSolCol,uCielH,uCielB,uHerbeA,uHerbeB; uniform sampler2D uRam,uDet,uHaut,uMasque,uLum;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
vec2 uvSol(vec2 p){ return (p/${DEMI.toFixed(2)}+1.)*.5*${((N - 1) / N).toFixed(6)}+${(.5 / N).toFixed(6)}; }
vec2 uvMas(vec2 p){ return (p/${DEMI.toFixed(2)}+1.)*.5; }
float haut(vec2 p){ return texture2D(uHaut,uvSol(p)).r; }
float ombNuage(vec3 w){ vec2 p=(w.xz-uSolDir.xz*w.y)*.035+vec2(uT*.006,uT*.002); return 1.-uOmbNu*smoothstep(.42,.62,texture2D(uDet,p).r); }
vec3 lampes(vec3 w){ float h=w.y-haut(w.xz); return texture2D(uLum,uvMas(w.xz)).rgb*exp(-max(0.,h-.1)*max(0.,h-.1)*1.5)*uNuit; }
`;
const VDEC = `attribute vec4 aM; attribute float aE; varying vec4 vM; varying vec3 vW; varying float vAl; varying float vBr; varying vec2 vT; uniform float uEtape; ` + GLSL;
const VENT = `
  vec4 pm=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   pm=instanceMatrix*pm;
  #endif
  vec3 wp=(modelMatrix*pm).xyz;`;
const corps = (o) => `${o.feuillage ? 'vT=uv;' : ''}
  vM=aM; vBr=0.; float cache=0.;
  #ifdef USE_INSTANCING
   vec3 orig=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
  #else
   vec3 orig=modelMatrix[3].xyz;
  #endif
  float al=fract(sin(dot(orig.xz,vec2(12.98,78.23)))*4375.54); vAl=al; float w2=aM.w>.98?.42:fract(aM.w+al);
  ${o.chantier ? `float re=uEtape-aE; if(re<0.) cache=1.; else { float q=clamp(re*7.,0.,1.); q=1.-(1.-q)*(1.-q); transformed.y+=(1.-q)*1.1; }` : ''}
  ${o.feuillage ? `if(aM.x>2.5&&aM.x<3.5&&w2<uChute) cache=1.; if(aM.x>4.5&&aM.x<5.5&&w2>uFleur) cache=1.; if(aM.x>5.5&&w2>uFruit) cache=1.;` : ''}
  ${o.pousse ? 'transformed.y*=aP.x; transformed.xz*=mix(.55,1.,aP.x); if(aP.x<.02) cache=1.;' : ''}
  ${o.pre || o.herbe ? `{ vec4 q=texture2D(uMasque,uvMas(orig.xz)); if(q.a+q.r*.9+q.g>.42) cache=1.; ${o.pre ? 'if(al>uPre) cache=1.;' : 'transformed.y*=uBerbe*(1.-.62*uNeige)*(1.-q.b*.4); vBr=position.y*9.;'} }` : ''}
  if(cache>.5) transformed=vec3(0.,-50.,0.);
  ${o.vent ? `{ ${VENT} float g=aM.y*uVent; vec2 q=wp.xz*.22-uT*vec2(.13,.07); float raf=texture2D(uDet,q).r-.42; float fr=sin(uT*(3.1+al*1.7)+wp.x*5.+wp.z*4.+wp.y*6.+aM.w*20.); vec3 dep=vec3(raf*1.1+fr*.10,-abs(raf)*.25+fr*.05,raf*.6+fr*.08)*g*${(+o.vent).toFixed(3)}; 
   #ifdef USE_INSTANCING
    transformed+=(transpose(mat3(instanceMatrix))*dep)/max(.0001,dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz));
   #else
    transformed+=dep;
   #endif
  }` : ''}`;
export function matiere(o = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: !o.sol, roughness: o.rug ?? .86, metalness: o.metal ?? 0, side: o.double ? T.DoubleSide : T.FrontSide }); m.uEtape = { value: 9 }; m.opt = o;
  m.customProgramCacheKey = () => 'mdp' + JSON.stringify(o);
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, { uEtape: m.uEtape });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + (o.pousse ? 'attribute vec2 aP; varying float vP;' : '') + VDEC.replace(o.sol ? 'attribute vec4 aM; attribute float aE;' : '~', '')).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.sol ? 'vM=vec4(0.,0.,1.,0.); vAl=0.; vBr=0.;' : corps(o)) + (o.pousse ? 'vP=aP.y;' : '')).replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 pw=vec4(transformed,1.);
      #ifdef USE_INSTANCING
       pw=instanceMatrix*pw;
      #endif
      vW=(modelMatrix*pw).xyz; }`);
    if (o.haut) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);');
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vM; varying vec3 vW; varying float vAl; varying float vBr; varying vec2 vT;' + (o.pousse ? 'varying float vP;' : '') + GLSL + (o.sol ? SOLF : ''));
    f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      ${o.feuillage ? 'if(vT.x>=0.){ vec4 ra=texture2D(uRam,vT,-.7); if(ra.a<.42) discard; diffuseColor.rgb*=.35+ra.r*.95; }' : ''}
      vec3 nW=inverseTransformDirection(normal,viewMatrix); float hs=vW.y-haut(vW.xz); float mouille=uMouille;
      ${o.sol ? 'float bos=0.; peindre(diffuseColor.rgb,roughnessFactor,bos,nW,mouille);' : `
      ${o.grain === 0 ? 'float bos=0.;' : `vec3 aN=abs(nW); vec2 du=aN.y>aN.x&&aN.y>aN.z?vW.xz:(aN.x>aN.z?vW.zy:vW.xy); vec4 d1=texture2D(uDet,du*.55),d2=texture2D(uDet,du*2.1+vM.w); float bos=d1.g*.5+d2.r*.7; diffuseColor.rgb*=(.74+.34*d1.r+.30*d2.r)*(.93+.14*d2.g);`}
      ${o.feuillage ? `if(vM.x>2.5&&vM.x<4.5){ float a=fract(vM.w*7.3+vAl); if(vM.x<3.5){ vec3 au=mix(vec3(.62,.13,.02),vec3(.72,.42,.03),smoothstep(.15,.8,fract(vAl*5.7+a*.35))); diffuseColor.rgb=mix(diffuseColor.rgb,au*(.55+.6*a)*(.5+diffuseColor.g*1.6),uAut*smoothstep(0.,.35,uAut*1.35-a*.35)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.35,1.32,.8)+vec3(.02,.03,0.),uPrin*.7);} diffuseColor.rgb*=.8+.4*a; }` : ''}
      ${o.pousse ? 'diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.32,.05),vec3(.10,.24,.04),vM.w),(1.-vP)*step(vM.x,.5));' : ''}
      ${o.herbe ? 'vec4 g0=texture2D(uDet,vW.xz*.11),g1=texture2D(uDet,vW.xz*.47); diffuseColor.rgb=mix(uHerbeA,uHerbeB,smoothstep(.34,.66,g0.r*.6+g1.r*.4)+vBr*.35)*(.55+.75*vBr)*(.85+.3*vAl);' : 'diffuseColor.rgb*=mix(.62,1.,smoothstep(-.02,.22,hs));'}`}
      ${o.grain === 0 ? '' : `{ vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition); vec3 r1=cross(dpy,normal),r2=cross(normal,dpx); float dt=dot(dpx,r1); vec3 g=sign(dt)*(dFdx(bos)*r1+dFdy(bos)*r2); float fo=${(o.bosse ?? .022).toFixed(3)}; normal=normalize(abs(dt)*normal-g*fo); }`}
      if(vM.x<.5||vM.x>2.5){ float ne=smoothstep(.2,.62,nW.y+(texture2D(uDet,vW.xz*.6).r-.5)*.7+(uNeige-1.)*.9)*smoothstep(0.,.25,uNeige)*vM.z; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.95)*(.92+.1*texture2D(uDet,vW.xz*3.).g),ne); roughnessFactor=mix(roughnessFactor,.72,ne); mouille*=1.-ne; }
      { float m=mouille*(${o.sol ? '1.' : '.35+.65*smoothstep(.2,.8,nW.y)'}); diffuseColor.rgb*=1.-.34*m; roughnessFactor=mix(roughnessFactor,.34,m*.8); }
      ${o.grain === 0 ? '' : 'if(vM.x>.5&&vM.x<1.5) roughnessFactor=.16;'}`);
    f = f.replace('#include <emissivemap_fragment>', '').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      float on=ombNuage(vW); reflectedLight.directDiffuse*=on; reflectedLight.directSpecular*=on;
      ${o.feuillage || o.herbe ? `reflectedLight.directDiffuse+=diffuseColor.rgb*uSolCol*on*pow(max(0.,dot(normalize(vW-cameraPosition),uSolDir)),4.)*${o.herbe ? '.12' : '.30'};` : ''}
      totalEmissiveRadiance+=diffuseColor.rgb*lampes(vW)*1.45;
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.7,.8,1.)*uEclair*(.5+.5*nW.y);
      if(vM.x>.5&&vM.x<1.5){ float a=fract(vM.w+vAl); float al2=smoothstep(a-.06,a+.02,uFen); vec3 c=mix(vec3(1.,.34,.055),vec3(1.,.50,.13),fract(a*9.)); totalEmissiveRadiance+=c*al2*(1.25+.15*sin(uT*2.3+a*40.)*fract(a*5.)); }
      if(vM.x>1.5&&vM.x<2.5) totalEmissiveRadiance+=vec3(1.,.42,.09)*uNuit*(3.6+.8*sin(uT*9.+vAl*50.)*sin(uT*5.3+vAl*20.));`);
    s.fragmentShader = f;
  };
  // ombre portée : mêmes déplacements de sommets
  const d = new T.MeshDepthMaterial({ side: T.DoubleSide }); d.customProgramCacheKey = () => 'mdpo' + JSON.stringify(o); d.onBeforeCompile = s => { Object.assign(s.uniforms, U, { uEtape: m.uEtape }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + (o.pousse ? 'attribute vec2 aP;' : '') + VDEC).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.sol ? '' : corps(o))); if (o.feuillage) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vT; uniform sampler2D uRam;').replace('#include <map_fragment>', 'if(vT.x>=0.&&texture2D(uRam,vT).a<.4) discard;') }; m.ombre = d; return m
}
// Sol : herbe, terre, chemins pavés, sable, roche en strates
const SOLF = `
void peindre(inout vec3 c,inout float ru,inout float bo,vec3 n,inout float mo){ vec2 p=vW.xz; float y=vW.y; vec4 d0=texture2D(uDet,p*.11),d1=texture2D(uDet,p*.47),d2=texture2D(uDet,p*1.9); float rai=smoothstep(.88,.62,n.y); if(rai>.01){ vec2 pc=vec2(abs(n.x)>abs(n.z)?p.y:p.x,y); d1=mix(d1,texture2D(uDet,pc*.47),rai); d2=mix(d2,texture2D(uDet,pc*1.9),rai); } vec4 q=texture2D(uMasque,uvMas(p));
 float a=d0.r*.6+d1.r*.4; vec3 he=mix(uHerbeA,uHerbeB,smoothstep(.34,.66,a)); he*=.72+.5*d2.r; he=mix(he,vec3(.24,.17,.085),smoothstep(.60,.74,d1.a*.6+d0.b*.12+d2.r*.3)*.55);
 vec3 sa=mix(vec3(.62,.47,.28),vec3(.74,.60,.38),d2.r)*(.85+.25*d2.g); float ks=smoothstep(.20,.09,y+(d1.r-.5)*.16); c=mix(he,sa,ks);
 float st=sin((y+d1.r*.22)*21.+d0.r*6.)*.5+.5; vec3 ro=mix(vec3(.23,.20,.175),vec3(.44,.39,.33),st*.55+d2.r*.45); ro=mix(ro,uHerbeA*.8,smoothstep(.55,.75,d1.r+n.y*.25)*.5); float kr=smoothstep(.80,.64,n.y+(d2.r-.5)*.18)*smoothstep(.5,1.,y+(d1.r-.5)*.3); c=mix(c,mix(vec3(.25,.17,.095),vec3(.40,.29,.17),d2.r)*(.7+.5*d1.a),smoothstep(.80,.58,n.y+(d2.r-.5)*.3)*(1.-kr)); c=mix(c,ro,kr);
 ru=mix(.95,.8,kr); bo=d2.r*.6+d1.g*.6+kr*st*.35;
 float la=q.g; if(la>.01){ float s=sin(p.x*0.+vW.z*0.+d1.r*2.); vec3 te=mix(vec3(.15,.085,.045),vec3(.26,.16,.085),d2.r); c=mix(c,te,smoothstep(.25,.6,la+(d2.r-.5)*.3)); bo+=la*d2.g; }
 float ch=smoothstep(.30,.62,q.r+(d2.r-.5)*.42+(d1.r-.5)*.25); if(ch>.001){ vec4 pv=texture2D(uDet,p*.62); float jo=smoothstep(.10,.42,pv.b); vec3 te=mix(vec3(.30,.215,.135),vec3(.42,.32,.21),d2.r); float pa=smoothstep(.55,.85,q.r+(d1.a-.5)*.35); vec3 pi=mix(vec3(.36,.32,.275),vec3(.56,.51,.44),fract(d0.a*3.+pv.a*2.))*(.75+.4*d2.r); vec3 cc=mix(te,mix(te*.62,pi,jo),pa); c=mix(c,cc,ch); bo=mix(bo,d2.g*.5+jo*pa*1.6,ch); ru=mix(ru,.82,ch); }
 float sb=smoothstep(.10,-.05,y); c=mix(c,c*vec3(.55,.62,.60),sb*.8); mo=max(mo,sb); c*=1.-.62*q.b; }
`;
// Peinture du masque et de la lumière, sur le processeur
const lieu = x => (x / DEMI + 1) / 2;
export function tache(x, z, r, canal, force = 1, doux = .5) { const n = NM, cx = lieu(x) * n, cz = lieu(z) * n, k = r / (2 * DEMI) * n, a = Math.max(0, Math.floor(cx - k)), b = Math.min(n - 1, Math.ceil(cx + k)), c = Math.max(0, Math.floor(cz - k)), d = Math.min(n - 1, Math.ceil(cz + k)); for (let j = c; j <= d; j++)for (let i = a; i <= b; i++) { const q = Math.hypot(i - cx + .5, j - cz + .5) / k; if (q >= 1) continue; const v = 255 * force * (q < doux ? 1 : 1 - (q - doux) / (1 - doux)), o = (j * n + i) * 4 + canal; if (v > masque[o]) masque[o] = v } }
export function rectangle(x, z, w, d, ry, canal, force = 1, bord = .12) { const n = NM, r = Math.hypot(w, d) / 2 + bord, k = n / (2 * DEMI), cx = lieu(x) * n, cz = lieu(z) * n, a = Math.max(0, Math.floor(cx - r * k)), b = Math.min(n - 1, Math.ceil(cx + r * k)), c = Math.max(0, Math.floor(cz - r * k)), e = Math.min(n - 1, Math.ceil(cz + r * k)), co = Math.cos(ry), si = Math.sin(ry); for (let j = c; j <= e; j++)for (let i = a; i <= b; i++) { const X = (i + .5 - cx) / k, Z = (j + .5 - cz) / k, lx = Math.abs(X * co - Z * si) - w / 2, lz = Math.abs(X * si + Z * co) - d / 2, q = Math.hypot(Math.max(lx, 0), Math.max(lz, 0)); if (q >= bord) continue; const v = 255 * force * (1 - q / bord), o = (j * n + i) * 4 + canal; if (v > masque[o]) masque[o] = v } }
export function halo(x, z, r, c) { const n = 256, cx = lieu(x) * n, cz = lieu(z) * n, k = r / (2 * DEMI) * n; for (let j = Math.max(0, Math.floor(cz - k)); j <= Math.min(n - 1, cz + k); j++)for (let i = Math.max(0, Math.floor(cx - k)); i <= Math.min(n - 1, cx + k); i++) { const q = Math.hypot(i - cx + .5, j - cz + .5) / k; if (q >= 1) continue; const v = (1 - q) ** 2 / (1 + 5 * q * q), o = (j * n + i) * 4; for (let e = 0; e < 3; e++)lumi[o + e] = Math.min(255, lumi[o + e] + 255 * c[e] * v) } }
