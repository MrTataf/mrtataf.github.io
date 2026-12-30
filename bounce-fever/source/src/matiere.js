// Une seule matière pour tout le relief : la couleur, le métal, la rugosité et la lumière propre sont portés par les sommets.
import * as THREE from 'three'; import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const T = Math.PI * 2;
export function matiere(instance) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1 });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 aMat; varying vec3 vMat; varying vec2 vEt; varying vec3 vMonde;${instance ? 'attribute vec2 aEtat;' : 'uniform vec2 uEtat;'}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvMat=aMat; vEt=${instance ? 'aEtat' : 'uEtat'}; vMonde=position;`);
    if (!instance) s.uniforms.uEtat = m.userData.etat = m.userData.etat || { value: new THREE.Vector2() };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMat; varying vec2 vEt; varying vec3 vMonde; float ha(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+1.),f.x),f.y);}')
      .replace('#include <color_fragment>', `#include <color_fragment>\nif(vMat.x<-.5 && vMat.x>-1.5){ vec2 q=vMonde.xy; float g=no(vec2(q.x*9.+no(q*vec2(1.2,.35))*5.,q.y*.45)); float f=no(vec2(q.x*70.,q.y*1.6)); diffuseColor.rgb*=.74+.34*g+.1*f; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vMat.y;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=max(vMat.x,0.);')
      .replace('#include <emissivemap_fragment>', `if(vMat.x<-1.5){ vec3 n=normalize(vNormal); vec3 L=normalize(vec3(-.45,.72,.55)); vec3 b=diffuseColor.rgb; float d=clamp(-dot(n.xy,L.xy)*.5+.5,0.,1.); vec3 clair=b*1.5+vec3(.10); vec3 g=mix(b*(vMat.x<-2.5?.86:.42),clair,smoothstep(vMat.x<-2.5?.5:.38,1.,d)); g+=b*.55*pow(n.z,6.); float fr=pow(1.-n.z,2.6); g=mix(g,vec3(1.)*(.35+.65*smoothstep(-.6,.9,n.y)),fr*.42); vec2 h=n.xy-vec2(-.34,.40); h=vec2(h.x*.8+h.y*.6,h.y*.8-h.x*.6); g+=vec3(1.)*smoothstep(.17,.09,length(h*vec2(.62,1.5))); g+=vec3(1.)*smoothstep(.09,.03,length(n.xy-vec2(.42,-.46)))*.55; totalEmissiveRadiance+=g*.92+b*(vEt.x*1.1+vEt.y*1.4); diffuseColor.rgb*=.08; roughnessFactor=.35; }
totalEmissiveRadiance+=diffuseColor.rgb*(vMat.z+vEt.x*.8+vEt.y*1.3)+vec3(1.,.95,.85)*vEt.y*.28;`).replace('#include <tonemapping_fragment>', 'vec3 tn=gl_FragColor.rgb*.94; float mn=min(tn.r,min(tn.g,tn.b)); float of=mn<.08?mn-6.25*mn*mn:.04; tn-=of; float pk=max(tn.r,max(tn.g,tn.b)); if(pk>.76){ float np=1.-.0576/(pk-.52); tn*=np/pk; float gg=1.-1./(.15*(pk-np)+1.); tn=mix(tn,vec3(np),gg); } gl_FragColor.rgb=pow(max(tn,0.),vec3(.4545));').replace('#include <colorspace_fragment>', '');
  }; m.customProgramCacheKey = () => 'mat' + !!instance; return m;
}
const c = new THREE.Color();
export function pre(g, coul, metal = 0, rug = .3, lum = 0) { if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); if (g.attributes.uv1) g.deleteAttribute('uv1'); const n = g.attributes.position.count, a = new Float32Array(n * 3), b = new Float32Array(n * 3); c.set(coul); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; b[i * 3] = metal; b[i * 3 + 1] = rug; b[i * 3 + 2] = lum } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(b, 3)); return g }
export const uni = L => mergeGeometries(L, false);
export const tour = (P, n = 28) => new THREE.LatheGeometry(P.map(p => new THREE.Vector2(...p)), n).rotateX(Math.PI / 2);
export const boite = (l, h, p, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(l, h, p).translate(x, y, z);
export const boule = (r, x = 0, y = 0, z = 0, n = 20) => new THREE.SphereGeometry(r, n, Math.round(n * .7)).translate(x, y, z);
export const anneau = (R, r, x = 0, y = 0, z = 0, a = T, n = 32) => new THREE.TorusGeometry(R, r, 8, n, a).translate(x, y, z);
export const extr = (f, p, z = 0, b = .015) => new THREE.ExtrudeGeometry(f, { depth: p, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, z);
export const etoile = (n, R, r, a0 = Math.PI / 2) => { const s = new THREE.Shape(); for (let i = 0; i < n * 2; i++) { const a = a0 + Math.PI * i / n, q = i % 2 ? r : R; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q) } s.closePath(); return s };
export const poly = P => { const s = new THREE.Shape(); P.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p)); s.closePath(); return s };
export const trait = (P, w, p, z) => uni(P.slice(1).map((b, i) => { const a = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return new THREE.BoxGeometry(L + w * .8, w, p).rotateZ(Math.atan2(b[1] - a[1], b[0] - a[0])).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z).toNonIndexed() }));
export const gelule = (r, L) => new THREE.CapsuleGeometry(r, L, 6, 16).rotateZ(Math.PI / 2);
export function environnement(rendu, k1 = '#ffe2c0', k2 = '#7fb6ff') {
  const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), new THREE.ShaderMaterial({ side: 1, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){vec3 c=mix(vec3(.10,.07,.12),vec3(.55,.62,.78),smoothstep(-.5,1.,p.y))+vec3(.30,.27,.25)*smoothstep(.3,1.,p.z);gl_FragColor=vec4(c,1.);}' })));
  const pan = (x, y, z, l, h, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(l, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) }; pan(-6, 9, 8, 7, 5, k1, 9); pan(8, 5, 7, 2.5, 9, k2, 5); pan(0, -8, 6, 10, 2, k1, 1.6); pan(3, 11, 2, 6, 3, '#ffffff', 5); pan(-9, 0, 3, 1.5, 9, k2, 4); pan(0, 4.4, 12, 16, 2.2, '#ffffff', 2.6); pan(0, -3.6, 12, 16, 1.4, k1, 1.7);
  const g = new THREE.PMREMGenerator(rendu), t = g.fromScene(s, .02).texture; g.dispose(); return t;
}
