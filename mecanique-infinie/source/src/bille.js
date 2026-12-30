// Billes : verre réfracté avec motifs intérieurs calculés dans l'épaisseur, acier, gomme, lueur. Un seul dessin pour toutes.
import * as T from 'three'; import { RB } from './voies.js'; import { HEX } from './formes.js';
const VS = `attribute vec3 aC;attribute vec2 aT;varying vec3 vN,vP,vC;varying vec2 vT;varying mat3 vR;
void main(){mat3 m=mat3(instanceMatrix);vN=normalize(m*normal);vR=m;vec4 p=instanceMatrix*vec4(position,1.);vP=p.xyz;vC=aC*aC*.35+aC*.65;vT=aT;gl_Position=projectionMatrix*viewMatrix*p;}`;
const FS = `precision highp float;uniform samplerCube uE;uniform vec3 uS;uniform float uI,uK,uNuit;varying vec3 vN,vP,vC;varying vec2 vT;varying mat3 vR;
float hs(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.71)))*43758.5453);}
vec3 env(vec3 d,float l){return textureLod(uE,vec3(-d.x,d.yz),l).rgb*uI;}
// motif intérieur : couleur et densité au point q (repère de la bille)
vec4 motif(vec3 q,vec3 c){float r=length(q);
 if(vT.y<.5){float a=q.y*2.6;vec2 p=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;float e=smoothstep(.72,.5,r);float l=smoothstep(.11,.03,abs(p.x))*e;float l2=smoothstep(.09,.02,abs(p.y))*e*smoothstep(.62,.4,r);return vec4(mix(c*1.25+.05,vec3(1.,.96,.88),smoothstep(.0,.05,p.x)),l*.95)+vec4(vec3(1.,.8,.45)*l2,l2*.5);}
 if(vT.y<1.5){float a=atan(q.z,q.x)+q.y*3.4,s=sin(a*3.);float l=smoothstep(.55,.95,s)*smoothstep(.93,.8,r)*smoothstep(.45,.62,r);float k=smoothstep(.2,.1,length(q.xz))*step(r,.85);return vec4(mix(vec3(1.,.97,.9),c*1.5,step(0.,sin(a))),l)+vec4(c*k,k*.7);}
 if(vT.y<2.5){vec3 g=q*3.4+7.,i=floor(g),f=fract(g)-.5;float h=hs(i);float b=smoothstep(.30,.24,length(f)/(0.5+h*.7))*step(.45,h)*step(r,.88);return vec4(vec3(1.,1.,1.)*(.6+.6*smoothstep(-.2,.3,f.y)),b*.55)+vec4(c*.5,.05);}
 if(vT.y<3.5){float a=atan(q.z,q.x)+length(q.xz)*5.;float d=exp(-abs(q.y)*9.)*(.5+.5*sin(a*2.))*smoothstep(.95,.3,r);vec3 g=q*8.+3.,f=fract(g)-.5;float st=step(.86,hs(floor(g)))*smoothstep(.26,.1,length(f))*step(r,.9);return vec4(mix(c*1.8,vec3(1.,.85,.6),exp(-r*4.))*d*1.3+st*2.,d*.45+st);}
 float n=sin(q.x*5.+sin(q.y*4.+q.z*3.)*1.6)*.5+.5;return vec4(mix(c*1.1,vec3(1.,.98,.95),n),.34*smoothstep(1.,.7,r));}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float nv=max(dot(N,V),0.),F=.04+.96*pow(1.-nv,5.);vec3 R=reflect(-V,N),H=normalize(V+uS);float sp=pow(max(dot(N,H),0.),420.)*9.*(1.-uNuit*.8),oc=.45+.55*smoothstep(-1.,.25,N.y);vec3 o;
 if(vT.x<.5){vec3 d=refract(-V,N,1./1.48),P=N;float L=-2.*dot(P,d);mat3 M=transpose(vR);vec3 p=M*P,e=M*d;vec3 ab=(1.-pow(vC,vec3(.8)))*.95+.02;vec3 acc=vec3(0.);float tr=1.;int n=int(uK);float h=L/uK;
  float j=hs(vec3(gl_FragCoord.xy,1.))*.16+.42;for(int i=0;i<20;i++){if(i>=n)break;vec3 q=p+e*h*(float(i)+j);vec4 m=motif(q,vC);float a=1.-pow(1.-clamp(m.a,0.,.98),h*7.);vec3 li=vec3(.3,.28,.26)*uI+vec3(1.,.9,.76)*(1.-uNuit*.75)*(.3+.3*dot(normalize(vR*q+N*.001),uS));acc+=tr*a*m.rgb*li;tr*=1.-a;}
  vec3 Q=P+d*L,X=refract(d,-Q,1.48);if(dot(X,X)<.1)X=reflect(d,-Q);vec3 bg=(env(X,1.6)*1.6+vec3(.09,.08,.07)*uI)*exp(-ab*L*.95);float ca=pow(max(dot(-Q,uS),0.),6.);bg+=(vC+.06)*ca*4.5*(1.-uNuit*.7);o=(acc+tr*bg)*(oc*.6+.4);o=mix(o,env(R,.6)*1.35,F)+sp;}
 else if(vT.x<1.5){float b=.5+.5*sin(dot(transpose(vR)*N,vec3(0.,1.,0.))*60.);vec3 q=transpose(vR)*N;float an=smoothstep(.035,.02,abs(q.y));o=(env(R,.8+b*.25)*1.25+.12*uI)*mix(vC,vec3(1.),F)*mix(1.,.35,an)*oc+sp*.7;}
 else if(vT.x<2.5){vec3 q=transpose(vR)*N;float s=smoothstep(.02,.05,abs(abs(q.y)-.28)-.09);vec3 al=mix(vec3(.97,.94,.9),vC,s);float df=max(dot(N,uS),0.)*(1.-uNuit*.8);o=al*(env(N,4.5)*.8+vec3(1.,.87,.7)*df*1.3)*oc+env(R,3.5)*F*.6+sp*.03;}
 else{vec3 q=transpose(vR)*N;float w=.5+.5*sin(q.x*6.+sin(q.y*7.)*2.+q.z*4.);o=vC*(.55+1.1*pow(nv,1.6)+w*.5)*(.8+uNuit*.5)+env(R,.6)*F*1.2+sp*.5;}
 gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export class Billes {
  constructor(max = 700) {
    this.max = max; const g = new T.SphereGeometry(RB, 36, 24); this.c = new T.InstancedBufferAttribute(new Float32Array(max * 3), 3); this.t = new T.InstancedBufferAttribute(new Float32Array(max * 2), 2); g.setAttribute('aC', this.c); g.setAttribute('aT', this.t); g.computeVertexNormals();
    this.mat = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uE: { value: null }, uS: { value: new T.Vector3(.5, .8, .3).normalize() }, uI: { value: 1 }, uK: { value: 10 }, uNuit: { value: 0 } } });
    this.o = new T.InstancedMesh(g, this.mat, max); this.o.castShadow = true; this.o.frustumCulled = false; this.o.count = 0; this.M = new T.Matrix4(); this.p = new T.Vector3(); this.q = new T.Quaternion(); this.un = new T.Vector3(1, 1, 1); this.coul = Object.fromEntries(Object.entries(HEX).map(([k, v]) => [k, new T.Color(v)]));
  }
  maj(L, cache) { let n = 0; for (const b of L) { if (n >= this.max) break; if (b === cache) continue; this.p.set(b.x, b.y, b.z); this.q.set(b.qx, b.qy, b.qz, b.qw); this.M.compose(this.p, this.q, this.un); this.o.setMatrixAt(n, this.M); const c = b.g === 'verre' ? this.coul[b.c] : b.g === 'acier' ? this.coul.acier : b.g === 'gomme' ? this.coul[b.c] : this.coul.lueur; this.c.setXYZ(n, c.r, c.g, c.b); this.t.setXY(n, b.g === 'verre' ? 0 : b.g === 'acier' ? 1 : b.g === 'gomme' ? 2 : 3, b.m); n++ } this.o.count = n; this.o.instanceMatrix.needsUpdate = this.c.needsUpdate = this.t.needsUpdate = true }
}
