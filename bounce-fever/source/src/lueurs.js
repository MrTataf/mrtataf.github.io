// Réserves de petits rectangles dessinés en un seul appel : halos, ondes, étincelles, papiers découpés. Aucune création d'objet pendant le jeu.
import * as THREE from 'three';
export class Lueurs {
  constructor(max, additif, ordre) {
    this.max = max; this.n = 0; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const k of ['aP', 'aC', 'aT']) { this[k] = new Float32Array(max * 4); const a = new THREE.InstancedBufferAttribute(this[k], 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a) }
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: !additif, blending: additif ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: 'attribute vec4 aP,aC,aT; varying vec2 u; varying vec4 c; varying float k; void main(){ u=position.xy; c=aC; k=aT.x; float s=sin(aT.y),q=cos(aT.y); vec2 p=position.xy*vec2(aT.z,aT.w)*aP.w; gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+vec3(p.x*q-p.y*s,p.x*s+p.y*q,0.),1.); }',
      fragmentShader: `varying vec2 u; varying vec4 c; varying float k; void main(){ float d=length(u),a; if(k<.5){ a=max(0.,1.-d); a=a*a*(.45+.55*a);} else if(k<1.5){ a=smoothstep(.72,.9,d)*smoothstep(1.,.93,d); a+=smoothstep(1.,.3,d)*.12*step(d,1.);} else if(k<2.5){ float s=max(0.,1.-d); a=s*s*.5+max(0.,1.-abs(u.x)*14.)*max(0.,1.-abs(u.y))+max(0.,1.-abs(u.y)*14.)*max(0.,1.-abs(u.x)); } else if(k<3.5){ a=step(max(abs(u.x),abs(u.y)),1.); } else if(k<4.5){ a=smoothstep(1.,.92,length(u*vec2(1.,.55+.45*(1.-u.y)))); } else { a=smoothstep(1.,.15,d)*step(d,1.); } if(a<.004) discard; gl_FragColor=vec4(c.rgb,c.a*a); }` });
    this.m = new THREE.Mesh(g, m); this.m.frustumCulled = false; this.m.renderOrder = ordre; this.g = g;
  }
  zero() { this.n = 0 }
  // type : 0 halo, 1 onde, 2 étoile, 3 papier, 4 pétale, 5 ombre
  met(type, x, y, z, s, r, g, b, a, rot = 0, lx = 1, ly = 1) { if (this.n >= this.max || a <= .003) return; const o = this.n++ * 4; const P = this.aP, C = this.aC, T = this.aT; P[o] = x; P[o + 1] = y; P[o + 2] = z; P[o + 3] = s; C[o] = r; C[o + 1] = g; C[o + 2] = b; C[o + 3] = a; T[o] = type; T[o + 1] = rot; T[o + 2] = lx; T[o + 3] = ly }
  envoie() { this.g.instanceCount = this.n; for (const k of ['aP', 'aC', 'aT']) { const a = this.g.attributes[k]; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true } }
}
export class Particules {
  constructor(max) { this.L = Array.from({ length: max }, () => ({ v: 0 })); this.i = 0 }
  jette(p) { const q = this.L[this.i = (this.i + 1) % this.L.length]; q.g = 0; q.fr = 0; q.rot = 0; q.vr = 0; q.z = .5; q.type = 0; q.flip = 0; q.add = true; q.a = 1; Object.assign(q, p); q.v = q.d = p.d }
  avance(dt, add, nor) { for (const q of this.L) { if (q.v <= 0) continue; q.v -= dt; if (q.v <= 0) continue; const f = Math.exp(-q.fr * dt); q.vx *= f; q.vy = q.vy * f - q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.rot += q.vr * dt; const u = q.v / q.d, s = q.s * (q.type === 1 ? 1 + (1 - u) * q.gr : q.add ? .35 + .65 * u : 1); (q.add ? add : nor).met(q.type, q.x, q.y, q.z, s, q.r, q.gg, q.b, q.a * (q.add ? u : Math.min(1, u * 4)), q.rot, q.flip ? Math.cos(q.rot * 2.3) : q.lx || 1, q.ly || 1) } }
}
