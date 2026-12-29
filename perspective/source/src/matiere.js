// Lumière : cube d'ambiance à six teintes, soleil et ombre portée, or, eau, brume de hauteur. Tout est peint dans l'espace affiché.
import { ShaderMaterial, Vector3, Color, Matrix4, DoubleSide, FrontSide } from 'three';
export const commun = { temps: { value: 0 }, ombre: { value: null }, matOmbre: { value: new Matrix4() }, soleil: { value: new Vector3(.5, .8, .3).normalize() }, coulSoleil: { value: new Color() }, amb: { value: [...Array(6)].map(() => new Color()) }, brume: { value: new Color() }, brumeY: { value: new Vector3(-4, -9, 1) }, oeil: { value: new Vector3() }, vent: { value: 1 }, ombreOui: { value: 1 }, pas: { value: 1 / 1024 }, joint: { value: .5 }, reflet: { value: new Color(1, .95, .85) } };
const vert = `
attribute vec3 teinte; attribute float mat; attribute float ao;
uniform float temps, vent; uniform mat4 matOmbre;
varying vec3 vC, vN, vP, vL; varying float vM, vA; varying vec4 vO;
void main(){ vec3 p=position; vM=mat; vA=ao; vC=teinte; vL=position;
 vec4 w=modelMatrix*vec4(p,1.);
 if(mat>1.5&&mat<2.5){ float s=sin(temps*1.3+w.x*1.7+w.z*1.3)*.018+sin(temps*2.9+w.y*4.+w.x*3.)*.007; w.x+=s*vent; w.z+=s*.7*vent; }
 if(mat>5.5&&mat<6.5){ float k=(1.-ao)*.0+clamp(-fract(position.y*.0),0.,1.); w.x+=sin(temps*2.+w.y*3.)*.02*vent; }
 vN=normalize(mat3(modelMatrix)*normal); vP=w.xyz; vO=matOmbre*vec4(w.xyz+vN*.035,1.); gl_Position=projectionMatrix*viewMatrix*w; }`;
const frag = `
precision highp float; precision highp sampler2DShadow;
uniform sampler2DShadow ombre; uniform vec3 soleil, coulSoleil, amb[6], brume, brumeY, oeil, reflet, lueurC; uniform float temps, ombreOui, pas, lueur, joint, voile, alpha;
varying vec3 vC, vN, vP, vL; varying float vM, vA; varying vec4 vO;
float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float bruit(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float omb(){ if(ombreOui<.5) return 1.; vec3 q=vO.xyz/vO.w; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.) return 1.; q.z-=.0012; float s=0.; float r=pas*1.6; s+=texture(ombre,q)*2.; s+=texture(ombre,q+vec3(r,r*.4,0)); s+=texture(ombre,q+vec3(-r*.4,r,0)); s+=texture(ombre,q+vec3(-r,-r*.4,0)); s+=texture(ombre,q+vec3(r*.4,-r,0)); return s/6.; }
void main(){
 vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 a=abs(n);
 vec2 uv=a.y>a.x&&a.y>a.z?vL.xz:(a.x>a.z?vL.zy:vL.xy);
 vec3 al=vC; float ao=mix(1.,vA,.95); int M=int(vM+.5);
 float gr=bruit(uv*7.)*.6+bruit(uv*23.)*.4;
 if(M==0){ al*=.955+.09*gr;
   if(a.y<.5&&joint>0.){ float rg=floor(uv.y*4.); vec2 b=vec2(uv.x*2.+mod(rg,2.)*.5,uv.y*4.); vec2 f=abs(fract(b)-.5); vec2 w=fwidth(b)*1.1; float l=max(smoothstep(.5-w.x-.012,.5-.006,f.x),smoothstep(.5-w.y-.02,.5-.01,f.y)); al*=1.-l*.13*joint*clamp(1.6-w.y*3.,0.,1.); al*=1.+(h2(floor(b))-.5)*.05*joint; } }
 if(M==7){ vec2 b=uv*9.; vec2 f=abs(fract(b)-.5); float l=smoothstep(.36,.47,max(f.x,f.y)); al=mix(al*(.82+.36*h2(floor(b))),al*1.25,l*.5); }
 if(M==2) al*=.86+.28*bruit(uv*11.);
 vec3 n2=n*n; vec3 amb_=n2.x*(n.x>0.?amb[0]:amb[1])+n2.y*(n.y>0.?amb[2]:amb[3])+n2.z*(n.z>0.?amb[4]:amb[5]);
 float nl=dot(n,soleil); if(M==2) nl=nl*.6+.35; float s=max(nl,0.); s*=omb();
 vec3 aoT=mix(vec3(.42,.36,.52),vec3(1.),ao); 
 vec3 c=al*(amb_*aoT+coulSoleil*s*mix(.75,1.,ao));
 vec3 v=oeil;
 if(M==1){ vec3 r=reflect(-v,n); float e=.5+.5*r.y; float b=smoothstep(.25,.95,e+.12*sin(r.x*5.+r.z*4.)); vec3 g=mix(al*vec3(.66,.52,.42),al*1.18,b); g+=vec3(1.,.9,.65)*pow(max(dot(r,soleil),0.),18.)*.8; c=g*(.55+.45*ao)*mix(.78,1.08,s); }
 if(M==3){ float w=bruit(vP.xz*3.+temps*.35)+bruit(vP.xz*5.-temps*.5); float k=smoothstep(.95,1.02,w)*(1.-smoothstep(1.04,1.2,w)); c=al*(.75+.3*s)+reflet*k*.5+reflet*.12; }
 if(M==4){ c=al*(1.+.12*sin(temps*1.7+vP.y*3.+vP.x)); }
 if(M==5){ c=al*(.75+.25*ao); }
 if(M==6){ c=al*(amb_*.9*aoT+coulSoleil*s*.8+.08); }
 if(M==0||M==7){ vec3 r=reflect(-v,n); c+=reflet*pow(max(dot(r,soleil),0.),24.)*.10*s; float fr=pow(1.-max(dot(n,v),0.),3.); c+=reflet*fr*.05; }
 c=mix(c,lueurC,lueur*.75);
 float f=smoothstep(brumeY.x,brumeY.y,vP.y)*brumeY.z; c=mix(c,brume,max(f,voile));
 gl_FragColor=vec4(c,alpha); }`;
export function matiere(o = {}) {
  const u = { ...commun, lueur: { value: 0 }, lueurC: { value: new Color(1, .86, .5) }, voile: { value: o.voile || 0 }, alpha: { value: o.alpha || 1 } };
  return new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: u, side: o.double ? DoubleSide : FrontSide, transparent: !!o.alpha });
}
