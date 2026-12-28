// Décor 3D de Grande Marée : mer, granit, foule, bateaux, goéland.
import * as T from './three.js';
const {DX,DZ,route,cap,allure,departs}=self.G;
export const PAR=12,HS=.62; // personnes par rang, hauteur d'une marche
const C=h=>new T.Color(h),V3=(x,y,z)=>new T.Vector3(x,y,z),TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const MONDES=[
 {nom:'L’aube',haut:'#5f9bb5',bas:'#f8d6b0',sol:'#ffcf98',si:3.1,el:27,az:-58,pierre:'#e3dacb',prof:'#256678',clair:'#7fcabf',brume:[1,34],amb:.95},
 {nom:'Plein midi',haut:'#1f7fc4',bas:'#cfeef4',sol:'#fff4e0',si:3.3,el:56,az:-40,pierre:'#e9e5db',prof:'#0a6a92',clair:'#4fd6c8',brume:[3,55],amb:.8},
 {nom:'La brume',haut:'#9fb6ba',bas:'#dfe7e4',sol:'#fffaf0',si:1.7,el:48,az:-50,pierre:'#b3b5af',prof:'#54807f',clair:'#a9ccc3',brume:[-3,17],amb:1},
 {nom:'Le couchant',haut:'#5b4a8c',bas:'#ffb183',sol:'#ffb27c',si:3,el:24,az:-62,pierre:'#e6cfc6',prof:'#35426f',clair:'#8fa3cf',brume:[1,38],amb:.75},
 {nom:'L’orage',haut:'#1c2930',bas:'#7b8f92',sol:'#cfe3e6',si:1.6,el:52,az:-44,pierre:'#87949a',prof:'#17363f',clair:'#5d9490',brume:[0,26],amb:.7,pluie:1,lum:.5},
 {nom:'La nuit',haut:'#060b20',bas:'#2a4a7c',sol:'#cfdcff',si:2.1,el:44,az:-52,pierre:'#a9adb8',prof:'#0a1a3c',clair:'#2f6a96',brume:[2,42],amb:.75,lum:1,etoiles:1}];
export const CIRES=['#f9c414','#e5402f'];
const BRUIT=`
float h21(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.17;}`;
let R,sc,cam,U={t:{value:0},eau:{value:0},menace:{value:-9},nuit:{value:0},ecl:{value:0}},soleil,hemi,ciel,mer,merTex,monde,grp,foule,lueurs,goeland,pluie,phare,pmrem,W=MONDES[0],L=null;
let qual=1;const rc=new T.Raycaster();
const std=(o)=>new T.MeshStandardMaterial({roughness:.75,metalness:0,...o});

/* ---------- outils de géométrie ---------- */
function teinte(g,c,ex){g=g.index?g.toNonIndexed():g;const n=g.attributes.position.count,a=new Float32Array(n*3);c=C(c);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');for(const k in ex||{})g.setAttribute(k,new T.BufferAttribute(new Float32Array(n).fill(ex[k]),1));return g}
const boite=(w,h,d,x,y,z,c,ex)=>teinte(new T.BoxGeometry(w,h,d).translate(x,y,z),c,ex);
const fusion=a=>T.mergeGeometries(a);

/* ---------- personnages ---------- */
function geoCire(){const a=[];const P=(g,c,p,m)=>a.push(teinte(g,c,{part:p,cm:m}));
  P(new T.LatheGeometry([[.0,.1],[.098,.1],[.1,.125],[.078,.2],[.056,.275],[.03,.3]].map(q=>new T.Vector2(...q)),9),'#fff',0,1);
  P(new T.SphereGeometry(.066,9,7).scale(1,1.08,1.06).translate(0,.335,.006),'#fff',0,1);
  P(new T.ConeGeometry(.034,.07,6).rotateX(.9).translate(0,.385,.05),'#fff',0,1);
  P(new T.SphereGeometry(.047,8,6).translate(0,.33,-.034),'#e9b796',0,0);
  P(new T.BoxGeometry(.012,.1,.004).translate(0,.2,-.079),'#2c3b46',0,0);
  for(const s of[-1,1]){P(new T.SphereGeometry(.0075,5,4).scale(1,1.3,.7).translate(s*.017,.336,-.079),'#1a1512',0,0);P(new T.CylinderGeometry(.026,.026,.07,6).translate(s*.038,.085,0),'#22384a',1+(s>0?1:0),0);P(new T.CylinderGeometry(.03,.033,.06,6).translate(s*.038,.03,-.004),'#16222c',1+(s>0?1:0),0);
    P(new T.CylinderGeometry(.021,.027,.13,6).translate(s*.083,.2,0),'#e8e8e8',3+(s>0?1:0),1)}
  P(new T.ConeGeometry(.19,.1,8,1,true).translate(0,.56,0),'#fff',5,2);P(new T.CylinderGeometry(.006,.006,.3,4).translate(0,.44,0),'#20303a',5,0);
  P(new T.TorusGeometry(.105,.034,6,12).rotateX(Math.PI/2).translate(0,.19,0),'#ffffff',6,3);
  return fusion(a)}
const V_CIRE={decl:`attribute float part;attribute float cm;attribute vec4 aS;attribute vec3 aC;
vec3 rx(vec3 p,float y,float a){p.y-=y;float c=cos(a),s=sin(a);return vec3(p.x,p.y*c-p.z*s+y,p.y*s+p.z*c);}`,
 pos:`vec3 transformed=position;float sw=sin(aS.x);
if(part>.5&&part<1.5)transformed=rx(transformed,.12,sw*aS.y*.75);else if(part>1.5&&part<2.5)transformed=rx(transformed,.12,-sw*aS.y*.75);
else if(part>2.5&&part<3.5)transformed=rx(transformed,.255,mix(-sw*aS.y*.6,2.7+sw*.3,aS.z));else if(part>3.5&&part<4.5)transformed=rx(transformed,.255,mix(sw*aS.y*.6,2.7-sw*.3,aS.z));
else if(part>4.5&&part<5.5)transformed=mix(vec3(0.,.3,0.),transformed,max(aS.w,0.));else if(part>5.5)transformed=mix(vec3(0.,.19,0.),transformed,max(-aS.w,0.));
transformed.y+=abs(cos(aS.x))*.022*aS.y;transformed.x+=sw*.012*aS.y*transformed.y*4.;`};
function creeFoule(max){const g=geoCire(),aS=new T.InstancedBufferAttribute(new Float32Array(max*4),4),aC=new T.InstancedBufferAttribute(new Float32Array(max*3),3);aS.setUsage(T.DynamicDrawUsage);aC.setUsage(T.DynamicDrawUsage);g.setAttribute('aS',aS);g.setAttribute('aC',aC);
  const m=std({roughness:.42,vertexColors:true});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+V_CIRE.decl).replace('#include <begin_vertex>',V_CIRE.pos).replace('#include <color_vertex>',`vec3 cc=color.rgb;if(cm>.5&&cm<1.5)cc*=aC;else if(cm>1.5&&cm<2.5)cc=mix(vec3(.75,.05,.04),vec3(.95,.92,.85),step(.0,sin(atan(position.x,position.z)*4.+.01)));else if(cm>2.5)cc=mix(vec3(.8,.07,.04),vec3(.95),step(0.,sin(atan(position.x,position.z)*4.)));vColor=vec4(cc,1.);`)};
  m.vertexColors=true;const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});d.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+V_CIRE.decl).replace('#include <begin_vertex>',V_CIRE.pos)};
  const im=new T.InstancedMesh(g,m,max);im.customDepthMaterial=d;im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;im.instanceMatrix.setUsage(T.DynamicDrawUsage);im.count=0;im.aS=aS;im.aC=aC;return im}
let halo;function texHalo(){if(halo)return halo;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.15,'rgba(255,240,200,.75)');g.addColorStop(.45,'rgba(255,210,130,.2)');g.addColorStop(1,'rgba(255,200,110,0)');x.fillStyle=g;x.fillRect(0,0,64,64);halo=new T.CanvasTexture(c);halo.colorSpace=T.SRGBColorSpace;return halo}

/* ---------- ciel ---------- */
function creeCiel(){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{haut:{value:C('#fff')},bas:{value:C('#fff')},sol:{value:C('#fff')},dir:{value:V3(0,1,0)},t:U.t,et:{value:0},ecl:U.ecl,nu:{value:.5}},
  vertexShader:`varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 d;uniform vec3 haut,bas,sol,dir;uniform float t,et,ecl,nu;${BRUIT}
  void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(bas,haut,pow(smoothstep(0.,.75,h),.62));float s=max(dot(n,dir),0.);c+=sol*(pow(s,6.)*.22+pow(s,60.)*.35+smoothstep(.9985,.9992,s)*2.5);
  if(h>.015){vec2 p=n.xz/(h+.14);float f=fb(p*.75+t*.008)*.65+fb(p*1.9-t*.012)*.35;float k=smoothstep(1.-nu,1.35-nu,f+.18)*smoothstep(.015,.16,h);c=mix(c,mix(bas,vec3(1.),.35)*(.75+.35*pow(s,3.))+sol*pow(s,4.)*.3,k*.7);
   if(et>0.){vec2 q=n.xz/(n.y+.4)*70.;vec2 i=floor(q);float r=h21(i);c+=step(.975,r)*smoothstep(.35,.0,length(fract(q)-.5))*(.6+.4*sin(t*2.+r*90.))*et*(1.-k);}}
  c+=ecl*vec3(.5,.6,.7);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`});const s=new T.Mesh(new T.SphereGeometry(150,40,24),m);s.renderOrder=-5;return s}

/* ---------- mer ---------- */
const TX=8,MG=5;
function creeMer(){merTex=new T.DataTexture(new Uint8Array(4),1,1);const m=std({roughness:.18,transparent:true});m.envMapIntensity=.9;
  m.userData.u={prof:{value:C('#000')},clair:{value:C('#000')},bas:{value:C('#000')},tex:{value:merTex},box:{value:new T.Vector4(0,0,1,1)},houle:{value:1}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u,{t:U.t});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform vec3 prof,clair,bas;uniform sampler2D tex;uniform vec4 box;uniform float t,houle;float gE=0.;'+BRUIT+`
    float ond(vec2 p){return fb(p*.55+vec2(t*.13,t*.07))+.45*fb(p*1.7-vec2(t*.21,-t*.12))+.16*vn(p*6.+t*.8);}`)
    .replace('#include <color_fragment>',`vec2 p=vW.xz;vec2 uv=(p-box.xy)/box.zw;vec4 q=all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))?texture2D(tex,uv):vec4(1.,0.,0.,1.);float ds=q.r*4.;
    float w0=fb(p*1.3+t*.12),w1=fb(p*3.1-t*.18);float d2=ds+(w0-.5)*.5;
    vec3 c=mix(clair,prof,smoothstep(0.,2.6,d2));c=mix(c,prof*1.35,(w0-.45)*.5);
    float e=smoothstep(.2,.05,d2+(w1-.5)*.18);float a=fract(d2*.95-t*.16);e=max(e,smoothstep(.12,.0,abs(a-.5)-(.03*(1.-d2*.45)))*step(d2,1.9)*(1.-d2/1.9)*smoothstep(.38,.6,w1)*.75);
    float cr=smoothstep(.66,.8,fb(p*vec2(.5,1.1)+vec2(t*.1,t*.16)))*smoothstep(.5,.75,w1)*.55*houle;e=max(e,cr*smoothstep(1.,2.5,ds));gE=clamp(e,0.,1.);
    diffuseColor.rgb=mix(c,vec3(.96,.98,.97),gE);diffuseColor.a=mix(1.,mix(.66,.9,gE),q.g);`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.8,gE);')
    .replace('#include <normal_fragment_maps>',`{float e2=.05;float lo=1./(1.+max(0.,length(vViewPosition)-26.)*.07);float n0=ond(p);vec3 nn=normalize(vec3((n0-ond(p+vec2(e2,0.)))*(.5+.5*houle)*lo,e2*2.6,(n0-ond(p+vec2(0.,e2)))*(.5+.5*houle)*lo));normal=normalize((viewMatrix*vec4(nn,0.)).xyz);}`)};
  const g=new T.PlaneGeometry(320,320).rotateX(-Math.PI/2);const o=new T.Mesh(g,m);o.receiveShadow=true;return o}
function carteEau(niv){const w=(L.w+MG*2)*TX,h=(L.h+MG*2)*TX,D=new Uint8Array(w*h*4),sol=[],sub=[];
  for(let z=0;z<L.h;z++)for(let x=0;x<L.w;x++){const g=L.g[z*L.w+x];if(g>niv)sol.push([x,z]);else if(g)sub.push([x,z])}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)/TX-MG-.5,z=(j+.5)/TX-MG-.5;let d=16;for(const[a,b]of sol){const u=Math.max(Math.abs(x-a)-.5,0),v=Math.max(Math.abs(z-b)-.5,0),q=u*u+v*v;if(q<d)d=q}let s=0;for(const[a,b]of sub)if(Math.abs(x-a)<.5&&Math.abs(z-b)<.5)s=1;D.set([Math.min(255,Math.sqrt(d)/4*255),s*255,0,255],(j*w+i)*4)}
  merTex.dispose();merTex=new T.DataTexture(D,w,h);merTex.magFilter=merTex.minFilter=T.LinearFilter;merTex.needsUpdate=true;const u=mer.material.userData.u;u.tex.value=merTex;u.box.value.set(-MG-.5,-MG-.5,L.w+MG*2,L.h+MG*2)}

/* ---------- granit ---------- */
function matPierre(){const m=std({roughness:.86,vertexColors:true,color:W.pierre});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uE:U.eau,uM:U.menace});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vN=normalize(mat3(modelMatrix)*normal);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN;uniform float uE,uM;float gR=0.;'+BRUIT)
  .replace('#include <color_fragment>',`#include <color_fragment>
  vec3 A=abs(vN);vec2 q=A.y>.6?vW.xz:(A.x>A.z?vW.zy:vW.xy);float nb=fb(q*2.3+vW.y*.7),nf=vn(q*46.),ng=vn(q*19.);
  float j=1.;if(A.y>.6){vec2 g=abs(fract(vW.xz)-.5);float e=.5-max(g.x,g.y);float fw=fwidth(vW.x)+fwidth(vW.z)+.004;j=1.-.34*(1.-smoothstep(.006,.012+fw,e));diffuseColor.rgb*=.95+.09*h21(floor(vW.xz+.5)+3.);}
  else{float r=floor((vW.y+.001)/.62);float fy=fract((vW.y+.001)/.62);float x=q.x*.8+.3+mod(r,2.)*.5;float fx=fract(x);float fw=fwidth(q.x)+fwidth(vW.y)+.004;float e=min(min(fy,1.-fy)*.62,min(fx,1.-fx)*1.25);j=1.-.3*(1.-smoothstep(.003,.01+fw,e));diffuseColor.rgb*=.92+.13*h21(vec2(floor(x),r));}
  diffuseColor.rgb*=j*(.84+.3*nb)*(.94+.1*nf);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.72,.76),smoothstep(.72,.86,ng)*.6);
  float hu=vW.y-uE;float al=smoothstep(.42,.04,hu+(nb-.5)*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.085,.05)+diffuseColor.rgb*.18,al*.85);gR=al;
  if(uM>-1.){float w=smoothstep(uM+.03,uM-.02,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.36,.5,.52)+vec3(.0,.035,.03)*smoothstep(.5,.62,nb),w*(1.-al*.5));gR=max(gR,w*.8);}`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.28,gR);')};return m}
function geoBlocs(w,h,g,fond=-2.6){const P=[],N=[],K=[],cel=[];const Hh=(x,z)=>x<0||z<0||x>=w||z>=h?0:g[z*w+x];const B=.045;
  const quad=(a,b,c,d,n,k,ci)=>{const f=[a,b,c,a,c,d],kk=[k[0],k[1],k[2],k[0],k[2],k[3]];f.forEach((p,i)=>{P.push(...p);N.push(...n);K.push(kk[i],kk[i],kk[i])});cel.push(ci,ci)};
  for(let z=0;z<h;z++)for(let x=0;x<w;x++){const H=Hh(x,z);if(!H)continue;const ci=z*w+x,y=H*HS,n=[Hh(x,z-1),Hh(x+1,z),Hh(x,z+1),Hh(x-1,z)],e=n.map(q=>q<H?B:0);
    const x0=x-.5,x1=x+.5,z0=z-.5,z1=z+.5,a0=x0+e[3],a1=x1-e[1],c0=z0+e[0],c1=z1-e[2];
    const ao=(dx,dz)=>{const a=Hh(x+dx,z)>H,b=Hh(x,z+dz)>H,c=Hh(x+dx,z+dz)>H;return a&&b?.5:1-(a+b)*.24-(c?.16:0)};
    // dessus en 4 morceaux pour une ombre douce dans les angles
    const mx=x,mz=z,co=(dx,dz)=>ao(dx,dz),ed=i=>n[i]>H?.72:1;const nn=[0,1,0];
    quad([a0,y,c0],[a0,y,mz],[mx,y,mz],[mx,y,c0],nn,[co(-1,-1),ed(3),1,ed(0)],ci);quad([mx,y,c0],[mx,y,mz],[a1,y,mz],[a1,y,c0],nn,[ed(0),1,ed(1),co(1,-1)],ci);
    quad([a0,y,mz],[a0,y,c1],[mx,y,c1],[mx,y,mz],nn,[ed(3),co(-1,1),ed(2),1],ci);quad([mx,y,mz],[mx,y,c1],[a1,y,c1],[a1,y,mz],nn,[1,ed(2),co(1,1),ed(1)],ci);
    const S=[[[x1,z0],[x0,z0],[a1,c0],[a0,c0],[0,-1]],[[x1,z1],[x1,z0],[a1,c1],[a1,c0],[1,0]],[[x0,z1],[x1,z1],[a0,c1],[a1,c1],[0,1]],[[x0,z0],[x0,z1],[a0,c0],[a0,c1],[-1,0]]];
    for(let i=0;i<4;i++){if(n[i]>=H)continue;const[o0,o1,i0,i1,d]=S[i],yb=n[i]?n[i]*HS:fond,k=.72;
      quad([o0[0],y-B,o0[1]],[o1[0],y-B,o1[1]],[i1[0],y,i1[1]],[i0[0],y,i0[1]],[d[0]*k,k,d[1]*k],[1.18,1.18,1.18,1.18],ci);
      const ym=Math.max(yb,y-1.1);quad([o0[0],ym,o0[1]],[o1[0],ym,o1[1]],[o1[0],y-B,o1[1]],[o0[0],y-B,o0[1]],[d[0],0,d[1]],n[i]?[.6,.6,1,1]:[.85,.85,1,1],ci);
      if(ym>yb)quad([o0[0],yb,o0[1]],[o1[0],yb,o1[1]],[o1[0],ym,o1[1]],[o0[0],ym,o0[1]],[d[0],0,d[1]],[.55,.55,.85,.85],ci)}}
  if(!P.length)quad([0,-9,0],[0,-9,0],[0,-9,0],[0,-9,0],[0,1,0],[1,1,1,1],0);const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('color',new T.Float32BufferAttribute(K,3));G.userData.cel=cel;return G}

/* ---------- panneaux ---------- */
const pict={f:x=>{x.beginPath();x.moveTo(128,44);x.lineTo(196,120);x.lineTo(152,120);x.lineTo(152,208);x.lineTo(104,208);x.lineTo(104,120);x.lineTo(60,120);x.closePath();x.fill()},
 e:x=>{x.lineWidth=17;x.beginPath();x.moveTo(92,48);x.lineTo(92,208);x.moveTo(164,48);x.lineTo(164,208);for(const y of[76,110,144,178]){x.moveTo(92,y);x.lineTo(164,y)}x.stroke()},
 s:x=>{x.lineWidth=22;x.beginPath();x.arc(118,168,62,Math.PI*1.02,Math.PI*1.86);x.stroke();x.beginPath();x.moveTo(200,176);x.lineTo(146,150);x.lineTo(200,104);x.closePath();x.fill();x.fillRect(40,184,44,18);x.fillRect(166,184,50,18)},
 p:x=>{x.fillRect(114,118,28,90);x.lineWidth=28;x.beginPath();x.moveTo(128,146);x.lineTo(128,122);x.quadraticCurveTo(128,100,98,100);x.lineTo(84,100);x.moveTo(128,122);x.quadraticCurveTo(128,100,158,100);x.lineTo(172,100);x.stroke();for(const s of[-1,1]){x.beginPath();x.moveTo(128+s*94,100);x.lineTo(128+s*48,60);x.lineTo(128+s*48,140);x.closePath();x.fill()}},
 u:x=>{x.beginPath();x.arc(128,130,80,Math.PI,0);x.quadraticCurveTo(188,112,168,130);x.quadraticCurveTo(148,112,128,130);x.quadraticCurveTo(108,112,88,130);x.quadraticCurveTo(68,112,48,130);x.fill();x.lineWidth=13;x.beginPath();x.moveTo(128,120);x.lineTo(128,188);x.arc(112,188,16,0,Math.PI*.95);x.stroke()}};
export function dessine(k,c,fond=true){c.width=c.height=256;const x=c.getContext('2d');if(fond){x.fillStyle='#fdfdf8';x.beginPath();x.arc(128,128,128,0,TAU);x.fill();x.fillStyle='#0d4fa3';x.beginPath();x.arc(128,128,115,0,TAU);x.fill();const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=g;x.fill()}x.fillStyle=x.strokeStyle='#fdfdf8';x.lineJoin=x.lineCap='round';pict[k](x);return c}
const texP={};function matPanneau(k){if(!texP[k]){const t=new T.CanvasTexture(dessine(k,document.createElement('canvas')));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.center.set(.5,.5);texP[k]=[std({color:'#cfd6da',roughness:.4,metalness:.6}),std({map:t,roughness:.3,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.22}),std({color:'#456'})]}return texP[k]}
const gPan=new T.CylinderGeometry(.4,.42,.05,36).rotateY(Math.PI/2); // haut du dessin vers le sens 0
let panneaux={},fantome,cible;
function meshPanneau(k){const m=new T.Mesh(gPan,matPanneau(k));m.receiveShadow=true;m.castShadow=true;return m}
export function poser(c,s){enlever(c,true);const m=meshPanneau(s.k),x=c%L.w,z=c/L.w|0;m.position.set(x,L.g[c]*HS+.02,z);m.userData={k:s.k,ry:s.k==='f'?-s.d*Math.PI/2:0,app:0,x,z};m.rotation.y=m.userData.ry+Math.PI/2*0;grp.add(m);panneaux[c]=m;m.scale.setScalar(.01);vole(x,L.g[c]*HS,z);eclat(x,L.g[c]*HS+.05,z)}
export function tourner(c,s){const m=panneaux[c];if(!m)return;m.userData.ry-=((m.userData.d1=1),Math.PI/2);m.userData.but=-s.d*Math.PI/2;eclat(c%L.w,L.g[c]*HS+.05,c/L.w|0)}
export function enlever(c,vite){const m=panneaux[c];if(!m)return;delete panneaux[c];if(vite){grp.remove(m)}else{m.userData.part=1}if(!vite)meurent.push(m)}
let meurent=[];
export function indice(c,k,d){if(fantome){grp.remove(fantome);fantome=null}if(c==null)return;fantome=new T.Group();const m=new T.Mesh(gPan,matPanneau(k).map(a=>{a=a.clone();a.transparent=true;a.opacity=.6;return a}));if(k==='f')m.rotation.y=-d*Math.PI/2;fantome.add(m);const r=new T.Mesh(new T.RingGeometry(.44,.5,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#ffd21f',transparent:true,depthWrite:false}));r.position.y=.04;fantome.add(r);fantome.position.set(c%L.w,L.g[c]*HS+.03,c/L.w|0);fantome.userData.r=r;grp.add(fantome)}
export function viser(c){if(c==null||!L){if(cible)cible.visible=false;return}if(!cible.parent)grp.add(cible);cible.visible=true;cible.position.set(c%L.w,L.g[c]*HS+.02,c/L.w|0)}

/* ---------- portes, bateaux, dalle, grille ---------- */
function mPorte(q){const g=new T.Group(),c=CIRES[q[3]],p='#e9e4d8',a=[boite(.98,.1,.98,0,.99,0,c),boite(.84,.06,.84,0,1.06,0,c),boite(1.0,.03,1.0,0,.93,0,'#33434e'),boite(.14,.95,.9,-.4,.47,0,p),boite(.14,.95,.9,.4,.47,0,p),boite(.9,.95,.12,0,.47,.4,p),boite(.7,.2,.12,0,.83,-.39,p),boite(.1,.8,.14,-.29,.4,-.4,c),boite(.1,.8,.14,.29,.4,-.4,c),boite(.68,.09,.15,0,.77,-.4,c)];
  const m=new T.Mesh(fusion(a),std({vertexColors:true,roughness:.8}));m.castShadow=m.receiveShadow=true;g.add(m);
  const i=new T.Mesh(new T.PlaneGeometry(.62,.76).rotateY(Math.PI).translate(0,.38,.1),new T.MeshBasicMaterial({color:'#2b1c0b'}));g.add(i);
  const l=new T.Sprite(new T.SpriteMaterial({map:texHalo(),blending:T.AdditiveBlending,depthWrite:false,color:'#ffc873',opacity:.35+(W.lum||0)*.6}));l.scale.setScalar(1.1+(W.lum||0));l.position.set(0,.6,-.55);g.add(l);
  const am=new T.Mesh(new T.SphereGeometry(.05,8,6).translate(0,.9,-.5),new T.MeshBasicMaterial({color:'#ffe9b0'}));g.add(am);
  g.position.set(q[0],L.g[q[1]*L.w+q[0]]*HS,q[1]);g.rotation.y=-q[2]*Math.PI/2;return g}
function coque(c){const n=15,P=[],K=[],col=C(c),bl=C('#f6f3ea'),so=C('#1b2b38');const prof=u=>{const w=.36*Math.pow(1-Math.pow(clamp((u-.42)/.58),2.4),.75)*(u<.1?.86+u*1.4:1);return w};
  const an=[];for(let i=0;i<=n;i++){const u=i/n,z=.62-u*1.42,w=prof(u),s=.2+.2*Math.pow(clamp((u-.45)/.55),2)+.04*(1-u);an.push([[w*.55,-.16],[w*.86,.0],[w,.1],[w*1.03,s-.05],[w*1.05,s],[w*.94,s],[w*.92,.12]].map(([x,y])=>[x,y,z]))}
  const cl=[so,col,col,bl,bl,bl];const tri=(a,b,c,k)=>{P.push(...a,...b,...c);for(let i=0;i<3;i++)K.push(k.r,k.g,k.b)};
  for(let i=0;i<n;i++)for(let j=0;j<6;j++)for(const s of[1,-1]){const m=q=>[q[0]*s,q[1],q[2]],a=m(an[i][j]),b=m(an[i+1][j]),c2=m(an[i+1][j+1]),d=m(an[i][j+1]);s>0?(tri(a,b,c2,cl[j]),tri(a,c2,d,cl[j])):(tri(a,c2,b,cl[j]),tri(a,d,c2,cl[j]))}
  const bo=C('#a9794a');for(let i=0;i<n;i++){const a=an[i][6],b=an[i+1][6];tri([-a[0],.12,a[2]],[a[0],.12,a[2]],[b[0],.12,b[2]],bo);tri([-a[0],.12,a[2]],[b[0],.12,b[2]],[-b[0],.12,b[2]],bo)}
  const f=an[0];for(let j=0;j<4;j++){const a=f[j],b=f[j+1],k=cl[j];tri([-a[0],a[1],a[2]],[a[0],a[1],a[2]],[b[0],b[1],b[2]],k);tri([-a[0],a[1],a[2]],[b[0],b[1],b[2]],[-b[0],b[1],b[2]],k)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.computeVertexNormals();return g}
function mBateau(b){const g=new T.Group(),c=CIRES[b[2]],bl='#f6f3ea',ve='#23414f';
  const a=[coque(c),boite(.36,.3,.32,0,.27,-.18,bl),boite(.42,.045,.4,0,.44,-.18,c),boite(.3,.11,.01,0,.33,-.345,ve),boite(.01,.11,.2,.183,.33,-.18,ve),boite(.01,.11,.2,-.183,.33,-.18,ve),teinte(new T.CylinderGeometry(.012,.018,.7,6).translate(0,.8,-.1),'#e8dcc0'),teinte(new T.CylinderGeometry(.01,.01,.5,5).rotateX(1.1).translate(0,.72,.15),'#e8dcc0'),teinte(new T.CylinderGeometry(.04,.05,.13,8).translate(.1,.53,-.1),'#1b2b38'),
   teinte(new T.TorusGeometry(.055,.02,6,12).rotateY(Math.PI/2).translate(.2,.23,-.18),'#e5402f')];
  const m=new T.Mesh(fusion(a.map(q=>q.index?q.toNonIndexed():q)),std({vertexColors:true,roughness:.38,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;g.add(m);
  const fl=new T.Mesh(new T.PlaneGeometry(.22,.14,6,1).translate(.11,0,0),std({color:c,side:T.DoubleSide}));fl.position.set(0,1.08,-.1);g.add(fl);
  const l=new T.Sprite(new T.SpriteMaterial({map:texHalo(),blending:T.AdditiveBlending,depthWrite:false,color:'#ffd28a',opacity:.25+(W.lum||0)*.75}));l.scale.setScalar(.7+(W.lum||0)*1.1);l.position.set(0,.98,-.1);g.add(l);
  g.scale.setScalar(1.12);g.userData={b,x:b[0]+DX[b[4]]*.2,z:b[1]+DZ[b[4]]*.2,fl,ry:-b[4]*Math.PI/2,part:0,pop:0};return g}
let ecueils=new Set(),bateaux=[],portes=[],dalle,grilles=[],ouvre=0;

/* ---------- décor lointain ---------- */
function decor(){const g=new T.Group(),rn=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(L.graine||77+L.w*31+L.h*7+L.g.reduce((a,b)=>a*3+b&65535,1)),mp=matPierre();const cx=(L.w-1)/2,cz=(L.h-1)/2,ra=Math.hypot(L.w,L.h)/2;ecueils=new Set();const ecueil=(x,z)=>ecueils.add(x+','+z);
  // îlots géants de granit taillé
  for(let i=0;i<15;i++){const a=i/15*TAU+rn()*.3,r=ra+9+rn()*18,w=2+Math.floor(rn()*3),h=2+Math.floor(rn()*3),k=[];const lo=r<ra+13;for(let j=0;j<w*h;j++)k.push(rn()<.22?0:1+Math.floor(rn()*rn()*(lo?4:r>ra+17?13:7)));const m=new T.Mesh(geoBlocs(w,h,k),mp);m.position.set(Math.round(cx+Math.cos(a)*r),0,Math.round(cz+Math.sin(a)*r));k.forEach((v,j)=>v&&ecueil(m.position.x+j%w,m.position.z+(j/w|0)));m.castShadow=lo;m.receiveShadow=true;g.add(m)}
  // phare
  phare=new T.Group();const px=L.graine?cx-2:cx-ra*.55-4.5,pz=L.graine?cz-13:cz-ra-8;const ro=new T.Mesh(geoBlocs(4,4,[0,1,2,0,1,3,3,1,2,3,3,2,0,1,2,1]),mp);ro.position.set(px-1.5,0,pz-1.5);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)ecueil(Math.round(px)+i,Math.round(pz)+j);g.add(ro);
  const pr=[];for(let i=0;i<6;i++)pr.push(teinte(new T.CylinderGeometry(.62-.06*(i+1),.62-.06*i,.95,20).translate(0,3*HS+.47+i*.95,0),i%2?'#d63a2c':'#f4f0e6'));pr.push(teinte(new T.CylinderGeometry(.44,.36,.14,20).translate(0,7.63,0),'#22333f'),teinte(new T.CylinderGeometry(.2,.2,.5,10).translate(0,7.95,0),'#fff0bd'),teinte(new T.ConeGeometry(.33,.35,16).translate(0,8.37,0),'#d63a2c'));
  const tm=new T.Mesh(fusion(pr),std({vertexColors:true,roughness:.6}));phare.add(tm);phare.position.set(px,0,pz);
  const fx=new T.Group();fx.position.y=7.95;const op=W.lum?.2:.0;if(op){for(const s of[0,1]){const k=new T.Mesh(new T.ConeGeometry(2.6,30,24,1,true).translate(0,-15,0).rotateX(Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{o:{value:op}},vertexShader:'varying float v;varying vec3 n,e;void main(){v=length(position)/30.;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'varying float v;varying vec3 n,e;uniform float o;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6);gl_FragColor=vec4(1.,.88,.62,1.)*o*f*pow(1.-clamp(v,0.,1.),1.4);}'}));k.rotation.y=s*Math.PI;fx.add(k)}}
  const hl=new T.Sprite(new T.SpriteMaterial({map:texHalo(),blending:T.AdditiveBlending,depthWrite:false,fog:false,color:'#ffe2a0',opacity:W.lum?1:.4}));hl.scale.setScalar(W.lum?4:1.6);fx.add(hl);phare.userData.fx=fx;phare.add(fx);g.add(phare);
  return g}

/* ---------- goéland ---------- */
function creeGoeland(){const g=new T.Group();const co=new T.Mesh(fusion([teinte(new T.SphereGeometry(.1,10,8).scale(.75,.7,1.9),'#fdfcf7'),teinte(new T.SphereGeometry(.062,8,6).translate(0,.05,-.19),'#fdfcf7'),teinte(new T.ConeGeometry(.02,.08,5).rotateX(-Math.PI/2).translate(0,.04,-.275),'#f2a51c'),teinte(new T.ConeGeometry(.06,.16,5).rotateX(Math.PI/2).scale(1,.3,1).translate(0,.0,.22),'#e8e9e6')]),std({vertexColors:true}));g.add(co);
  const aile=s=>{const q=new T.Group(),sh=(pts,c)=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));G.computeVertexNormals();return new T.Mesh(G,std({color:c,side:T.DoubleSide}))};
    q.add(sh([[0,0,-.09],[s*.3,.0,-.12],[s*.27,0,.07],[0,0,-.09],[s*.27,0,.07],[0,0,.1]],'#c9d2d6'));const b=new T.Group();b.position.set(s*.285,0,-.02);b.add(sh([[0,0,-.1],[s*.24,0,-.0],[0,0,.09]],'#dfe5e7'),sh([[s*.17,.001,-.03],[s*.33,.001,.05],[s*.14,.001,.03]],'#26323a'));q.add(b);q.userData.b=b;return q};
  const a=aile(1),b=aile(-1);g.add(a,b);g.userData={a,b,but:null,p:0};g.scale.setScalar(1.5);g.traverse(o=>o.castShadow=true);return g}
export function vole(x,y,z){goeland.userData.but=V3(x,y+.25,z);goeland.userData.p=1}
let eclats=[];function eclat(x,y,z){const m=new T.Mesh(new T.RingGeometry(.4,.46,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#fff6cf',transparent:true,depthWrite:false}));m.position.set(x,y,z);m.userData.v=0;grp.add(m);eclats.push(m)}
/* gerbes d'eau */
let gou;const NG=420,gp=new Float32Array(NG*3).fill(-99),gv=new Float32Array(NG*3);let gi=0;
function creeGouttes(){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(gp,3).setUsage(T.DynamicDrawUsage));gou=new T.Points(g,new T.PointsMaterial({color:'#f4fbfa',size:.24,transparent:true,opacity:.9,depthWrite:false,map:texHalo()}));gou.frustumCulled=false;return gou}
export function gerbe(x,z,n=16,f=1){for(let i=0;i<n;i++){const k=gi++%NG,a=Math.random()*TAU,r=Math.random();gp.set([x+Math.cos(a)*.2,U.eau.value,z+Math.sin(a)*.2],k*3);gv.set([Math.cos(a)*r*1.1*f,(1.4+Math.random()*1.8)*f,Math.sin(a)*r*1.1*f],k*3)}}

/* ---------- mise en route ---------- */
let sw=1,sh=1,marge=[0,0],vue={yaw:.42,pit:.92,zoom:1,cx:0,cz:0,cy:0,dist:20},but={...vue},cine=null;
export function init(canvas){R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  sc=new T.Scene();cam=new T.PerspectiveCamera(30,1,.5,400);pmrem=new T.PMREMGenerator(R);
  ciel=creeCiel();sc.add(ciel);mer=creeMer();sc.add(mer);soleil=new T.DirectionalLight('#fff',3);soleil.castShadow=true;soleil.shadow.mapSize.set(2048,2048);soleil.shadow.bias=-.0006;soleil.shadow.normalBias=.025;sc.add(soleil,soleil.target);hemi=new T.HemisphereLight('#fff','#888',.6);sc.add(hemi);
  foule=creeFoule(1500);sc.add(foule);const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(new Float32Array(1500*3),3).setUsage(T.DynamicDrawUsage));lueurs=new T.Points(lg,new T.PointsMaterial({map:texHalo(),size:2.1,color:'#ffb14a',transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));lueurs.frustumCulled=false;sc.add(lueurs);
  goeland=creeGoeland();sc.add(goeland);sc.add(creeGouttes());
  const pn=700,pa=new Float32Array(pn*6);for(let i=0;i<pn;i++){const x=(Math.random()-.5)*26,y=Math.random()*14,z=(Math.random()-.5)*26;pa.set([x,y,z,x+.05,y+.55,z+.02],i*6)}const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pa,3));pluie=new T.LineSegments(pg,new T.LineBasicMaterial({color:'#d5e6e8',transparent:true,opacity:.28,depthWrite:false}));pluie.frustumCulled=false;sc.add(pluie);
  cible=new T.Mesh(new T.RingGeometry(.42,.48,4,1,Math.PI/4).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#ffd21f',transparent:true,opacity:.9,depthWrite:false}));cible.visible=false;
  taille();return{R,sc,cam}}
export function taille(){sw=innerWidth;sh=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,2)*qual);R.setSize(sw,sh,false);cam.aspect=sw/sh;cam.updateProjectionMatrix();if(L)cadre()}
export function qualite(q){qual=q;taille();if(q<.7&&soleil.shadow.mapSize.x>1024){soleil.shadow.mapSize.set(1024,1024);soleil.shadow.map?.dispose();soleil.shadow.map=null}}
let mondeNo=-1;
function ambiance(m){if(m===mondeNo)return;mondeNo=m;W=MONDES[m];const e=W.el*Math.PI/180,a=W.az*Math.PI/180,d=V3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)*.62).normalize();
  soleil.color.set(W.sol);soleil.intensity=W.si;soleil.userData.d=d;hemi.color.set(W.haut).lerp(C('#ffffff'),.45);hemi.groundColor.set(W.prof).lerp(C(W.pierre),.45);hemi.intensity=W.amb;
  const u=ciel.material.uniforms;u.haut.value.set(W.haut);u.bas.value.set(W.bas);u.sol.value.set(W.sol);u.dir.value.copy(d);u.et.value=W.etoiles||0;u.nu.value=W.pluie?.75:.5;
  const f=C(W.bas).lerp(C(W.haut),.12);sc.fog=new T.Fog(f,10,60);const mu=mer.material.userData.u;mu.prof.value.set(W.prof);mu.clair.value.set(W.clair);mu.houle.value=W.pluie?1.6:1;
  const s2=new T.Scene();s2.add(ciel);const rt=pmrem.fromScene(s2,0,1,400);sc.add(ciel);sc.environment?.dispose?.();sc.environment=rt.texture;sc.environmentIntensity=W.lum===1?.8:.55;pluie.visible=!!W.pluie;lueurs.visible=!!W.lum;lueurs.material.opacity=.4*(W.lum||0);U.nuit.value=W.lum||0}
let objs;const libere=g=>g.traverse(o=>{if(o.geometry&&o.geometry!==gPan&&o!==cible&&!o.isSprite)o.geometry.dispose()});
function plateau(){
  const st=new T.Mesh(geoBlocs(L.w,L.h,L.g),matPierre());st.castShadow=st.receiveShadow=true;objs.add(st);grp.userData.st=st;
  bateaux=L.b.map(b=>{const g=mBateau(b);objs.add(g);return g});portes=L.d.map(q=>{const g=mPorte(q);objs.add(g);return g});
  dalle=null;grilles=[];ouvre=0;if(L.p){dalle=new T.Mesh(fusion([teinte(new T.CylinderGeometry(.43,.45,.07,8),'#c98a2c'),teinte(new T.CylinderGeometry(.33,.33,.02,8).translate(0,.04,0),'#f0b84a')]),std({vertexColors:true,metalness:.55,roughness:.35}));dalle.rotation.y=Math.PI/8;dalle.position.set(L.p[0],L.g[L.p[1]*L.w+L.p[0]]*HS+.035,L.p[1]);dalle.receiveShadow=true;objs.add(dalle);}
    for(const q of L.q||[]){const a=[];for(let i=-2;i<=2;i++){a.push(boite(.05,1.05,.05,i*.2,.52,0,'#d99a35'),boite(.05,1.05,.05,0,.52,i*.2,'#d99a35'))}for(const y of[.3,.75])a.push(boite(.94,.05,.06,0,y,0,'#2a363e'),boite(.06,.05,.94,0,y,0,'#2a363e'));const k=new T.Mesh(fusion(a),std({vertexColors:true,metalness:.4,roughness:.45}));k.castShadow=true;k.position.set(q[0],L.g[q[1]*L.w+q[0]]*HS,q[1]);k.userData.y=k.position.y;objs.add(k);grilles.push(k)}
}
// éditeur : redessine le plateau sans toucher à la caméra
export function refais(){grp.remove(objs);libere(objs);objs=new T.Group();grp.add(objs);plateau();carteEau(0);U.menace.value=L.m?L.m[1]*HS:-9}
function quadrillage(){const P=[];for(let x=0;x<=L.w;x++)P.push(x-.5,.05,-.5,x-.5,.05,L.h-.5);for(let z=0;z<=L.h;z++)P.push(-.5,.05,z-.5,L.w-.5,.05,z-.5);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));grp.add(new T.LineSegments(g,new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.42,depthWrite:false})))}
// y : hauteur gardée pendant tout un trait, sinon les blocs qui montent passent sous le doigt
export function viseCase(px,py,y){const c=vise(px,py);if(y==null&&c!=null)return c;const o=rc.ray.origin,d=rc.ray.direction,t=((y||0)-o.y)/d.y;if(!(t>0))return null;const x=Math.round(o.x+d.x*t),z=Math.round(o.z+d.z*t);return x<0||z<0||x>=L.w||z>=L.h?null:z*L.w+x}
export function charger(niv,m,opt={}){if(grp){sc.remove(grp);libere(grp)}
  L=niv;ambiance(m);grp=new T.Group();sc.add(grp);panneaux={};meurent=[];eclats=[];fantome=null;U.eau.value=0;eauBut=0;U.menace.value=L.m?L.m[1]*HS:-9;viser(null);
  objs=new T.Group();grp.add(objs);plateau();if(L.edit)quadrillage();
  grp.add(decor());carteEau(0);
  const cx=(L.w-1)/2,cz=(L.h-1)/2,ra=Math.hypot(L.w,L.h)/2+1.6;soleil.target.position.set(cx,0,cz);soleil.position.copy(soleil.userData.d).multiplyScalar(30).add(soleil.target.position);Object.assign(soleil.shadow.camera,{left:-ra-1,right:ra+1,top:ra+2,bottom:-ra-1,near:4,far:60});soleil.shadow.camera.updateProjectionMatrix();
  goeland.position.set(cx,5,cz+6);cine=null;but.yaw=opt.yaw??.42;but.pit=opt.pit??.98;but.zoom=1;but.dx=but.dz=0;cadre();Object.assign(vue,but,{yaw:but.yaw-.7,pit:.45,dist:but.dist*1.35})}
export function marges(h,b){marge=[h,b];if(L)cadre()}
const tmp=V3(0,0,0);
function placeCam(v){const cp=Math.cos(v.pit),sp=Math.sin(v.pit);cam.position.set(v.cx+Math.sin(v.yaw)*cp*v.dist,v.cy+sp*v.dist,v.cz+Math.cos(v.yaw)*cp*v.dist);cam.lookAt(v.cx,v.cy,v.cz);cam.updateMatrixWorld()}
function cadre(){// recule juste assez pour que tout le plateau tienne entre les bandeaux
  const mh=Math.max(...L.g)*HS,pts=[];for(let z=0;z<L.h;z++)for(let x=0;x<L.w;x++){const g=L.g[z*L.w+x];const b=L.b.some(q=>q[0]===x&&q[1]===z),p=L.d.some(q=>q[0]===x&&q[1]===z);if(!g&&!b&&!L.edit)continue;for(const[a,c]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])pts.push([x+a*(b?1.3:1),g*HS+(p?1.1:b?1.1:.1),z+c*(b?1.3:1)],[x+a,0,z+c])}
  const v={...but,cx:(L.w-1)/2,cz:(L.h-1)/2,cy:mh*.4};let lo=5,hi=90;const haut=1-2*marge[0]/sh,bas=-1+2*marge[1]/sh;
  for(let i=0;i<22;i++){v.dist=(lo+hi)/2;let mx=0,ma=-9,mi=9,mxx=-9,mnx=9;for(let k=0;k<4;k++){placeCam(v);mxx=ma=-9;mnx=mi=9;for(const p of pts){tmp.set(...p).project(cam);mxx=Math.max(mxx,tmp.x);mnx=Math.min(mnx,tmp.x);ma=Math.max(ma,tmp.y);mi=Math.min(mi,tmp.y)}
      // recentre
      const ey=(ma+mi)/2-(haut+bas)/2,ex=(mxx+mnx)/2,f=Math.tan(cam.fov*Math.PI/360)*v.dist;const dv=ey*f/Math.sin(v.pit),dh=ex*f*cam.aspect;v.cx+=Math.cos(v.yaw)*dh-Math.sin(v.yaw)*dv;v.cz+=-Math.sin(v.yaw)*dh-Math.cos(v.yaw)*dv}
    if((ma-mi)>(haut-bas)*.97||(mxx-mnx)>1.9)lo=v.dist;else hi=v.dist}
  but.cx=v.cx;but.cz=v.cz;but.cy=v.cy;but.dist=hi;placeCam(vue)}
export function pivote(dx,dy){but.yaw-=dx*.006;but.pit=clamp(but.pit+dy*.004,.42,1.4);const z=but.zoom;cadre();but.zoom=z}
export function zoome(k){but.zoom=clamp(but.zoom*k,.45,1.25)}
export function cinema(o){cine=o;if(o)cine.t=0}
export function vise(px,py){rc.setFromCamera(new T.Vector2(px/sw*2-1,1-py/sh*2),cam);const h=rc.intersectObject(grp.userData.st)[0];
  // un appui juste à côté compte aussi
  if(!h||h.point.y<U.eau.value-.02)return null;return h.object.geometry.userData.cel[h.faceIndex]}
export function ecran(x,y,z){tmp.set(x,y,z).project(cam);return[(tmp.x+1)/2*sw,(1-tmp.y)/2*sh]}
let eauBut=0;export function maree(n){eauBut=n?n*HS+.1:0;carteEau(n)}
export function reculeMer(){if(eauBut||U.eau.value){eauBut=0;carteEau(0)}}
export function ouvrir(o){ouvre=o?1:0}
export function appareille(){const R=L.b.map((b,i)=>route(L,i,(x,z)=>ecueils.has(x+','+z))),T=departs(L,R);bateaux.forEach((b,i)=>Object.assign(b.userData,{part:.001,route:R[i],delai:T[i]}))}
export function revient(){bateaux.forEach(b=>b.userData.part=0)}
export function saute(i){bateaux[i].userData.pop=1}
export const bateauPos=i=>bateaux[i].position;
export const eclair=()=>U.ecl.value=1;

/* ---------- foule ---------- */
const al=[];for(let i=0;i<4096;i++){const a=(i*.754877666)%1,b=(i*.569840296)%1;const h=k=>{const v=Math.sin(i*k+k)*43758.5453;return v-Math.floor(v)};al.push([(h(12.9898)-.5)*.68,(h(78.233)-.5)*.68,(i%PAR+h(39.425))/PAR,.86+((i*.4142)%1)*.26,Math.sin(i*91.7)])}
const O={x:0,y:0,z:0,amp:1,up:0,it:0,dd:0,off:1};
function surSeg(s,tau,fin){const p=clamp((tau-s.t0)/s.dur),y0=s.h0*HS,y1=fin===1?U.eau.value-.12:fin===2?U.eau.value+.16:s.h*HS;O.amp=1;O.up=0;O.it=0;O.off=1;let u=p,y=y0;
  if(s.k===.5){}
  else if(s.k===1){const e=.52;if(p<e){u=p/e*.55}else{const q=(p-e)/(1-e);u=.55+q*.45;y=y0+Math.sin(q*Math.PI*.5)*.0-(y0-y1)*q*q+.12*Math.sin(Math.min(1,q*2)*Math.PI);O.up=1;O.amp=.4}}
  else if(s.k===2){if(p<.22){u=p/.22*.34}else if(p<.86){const q=(p-.22)/.64;u=.34+.06*q;y=lerp(y0,y1,q);O.up=.9;O.amp=1.3}else{u=lerp(.4,1,(p-.86)/.14);y=y1}O.off=1}
  else if(s.k===3){const q=clamp((p-.12)/.8);u=p<.12?p*.8:lerp(.096,1,q);y=lerp(y0,y1,q)+Math.sin(q*Math.PI)*.75;O.up=Math.sin(q*Math.PI)>.1?1:0;O.amp=.3}
  else if(s.k===4){const q=clamp((p-.08)/.9);u=p;const n=Math.max(1,s.dur);y=p<.08?y0:lerp(y0,y1,Math.max(0,(q*n-1)/Math.max(1,n-1)))+Math.sin(Math.min(1,q*n)*Math.PI*.5)*.18*(1-q)+.1*Math.sin(q*Math.PI);if(n===1)y=lerp(y0,y1,q);O.it=ss(0,.1,p)*(1-ss(.93,1,p));O.up=O.it*.5;O.amp=.12}
  else{O.amp=.15}
  O.x=s.x0+(s.x-s.x0)*u;O.z=s.z0+(s.z-s.z0)*u;O.y=y}
const cC=CIRES.map(C);let nb=0;
function met(x,y,z,ry,s,ph,amp,up,it,c,v,pen=0){const M=foule.instanceMatrix.array,i=nb*16,co=Math.cos(ry)*s,si=Math.sin(ry)*s,cp=Math.cos(pen),sp=Math.sin(pen);M[i]=co;M[i+1]=0;M[i+2]=-si;M[i+3]=0;M[i+4]=si*sp;M[i+5]=s*cp;M[i+6]=co*sp;M[i+7]=0;M[i+8]=si*cp;M[i+9]=-s*sp;M[i+10]=co*cp;M[i+11]=0;M[i+12]=x;M[i+13]=y;M[i+14]=z;M[i+15]=1;
  foule.aS.array.set([ph,amp,up,it],nb*4);const k=cC[c];foule.aC.array.set([k.r*v,k.g*v,k.b*v],nb*3);if(W.lum){lueurs.geometry.attributes.position.array.set([x,y+.45*s,z],nb*3)}nb++}
let gerbes=new Set();
export function dessineFoule(S,t,par=PAR){nb=0;const now=U.t.value;if(S)for(const r of S.rangs){for(let j=0;j<par;j++){const q=al[(r.n*par+j)&4095],tau=t-q[2]*.96;if(tau<r.ne)continue;let s=r,fin=r.fin;if(tau<r.t0&&r.pk&&r.pk.k){s=r.pk;fin=0;if(tau<s.t0&&s.t0>r.ne)tau<s.t0}
      const f=r.t0+r.dur,ph=(tau*2.1+q[4])*Math.PI;let c=r.c;
      if(r.fin===1&&tau>=f){const e=tau-f,cl=n=>n;if(e>15)continue;const k=r.n*par+j;if(!gerbes.has(k)){gerbes.add(k);if(j%2===0)gerbe(r.x+q[0],r.z+q[1],7,.8)}
        const a=q[4]*3+r.n,dr=Math.min(e*.07,.9)*1.1;const x=r.x+q[0]+(r.noye?Math.cos(a)*dr:DX[r.dd]*.12+Math.cos(a)*dr*.6),z=r.z+q[1]+(r.noye?Math.sin(a)*dr:DZ[r.dd]*.12+Math.sin(a)*dr*.6);const sc2=q[3]*(1-ss(12.5,15,e));met(x,U.eau.value-.17+Math.sin(now*2.4+a)*.03+(e<1?-.12*Math.sin(e*Math.PI):0),z,a+now*.3,sc2,now*6+a,.3,1,-ss(0,.6,e),c,q[4]*.05+.98,Math.sin(now*2+a)*.12);continue}
      if(r.fin===2&&tau>=f)continue;
      surSeg(s,tau,fin);let yaw=-s.d*Math.PI/2;const pd=s===r&&r.pk?r.pk.d:null;if(pd!=null&&pd!==s.d){const k=ss(0,.3,(tau-s.t0));let a=-pd*Math.PI/2,b=yaw;while(b-a>Math.PI)b-=TAU;while(a-b>Math.PI)b+=TAU;yaw=lerp(a,b,k)}
      let of=O.off;if(fin===2)of*=1-.6*clamp((tau-r.t0)/r.dur);met(O.x+q[0]*of,O.y,O.z+q[1]*of,yaw+q[4]*.12,q[3]*(fin===2?1-.5*ss(.7,1,(tau-r.t0)/r.dur):1),ph,O.amp,O.up,O.it,c,.94+q[4]*.07,O.it?Math.sin(now*3+q[4]*9)*.1:0)}}
  // à bord
  if(S)bateaux.forEach((b,i)=>{const n=Math.min(12,Math.ceil(S.sauves[i]*par/14)),p=b.position,ry=b.rotation.y;for(let k=0;k<n;k++){const lx=((k%3)-1)*.17+al[k][0]*.08,lz=k<9?.12+Math.floor(k/3)*.17:-.5+(k-9)*.02,x=lx*1.12,z=lz*1.12;met(p.x+x*Math.cos(ry)+z*Math.sin(ry),p.y+.13,p.z-x*Math.sin(ry)+z*Math.cos(ry),ry+al[k][4]*.8,.78,now*7+k,.1,b.userData.part?1:(Math.sin(now*1.3+k*2)>.6?1:0),0,L.b[i][2],1)}});
  foule.count=nb;const mj=(a,n)=>{a.clearUpdateRanges();a.addUpdateRange(0,n);a.needsUpdate=true};mj(foule.instanceMatrix,nb*16);mj(foule.aS,nb*4);mj(foule.aC,nb*3);if(W.lum){lueurs.geometry.setDrawRange(0,nb);lueurs.geometry.attributes.position.needsUpdate=true}}
export function videGerbes(){gerbes.clear()}

/* ---------- chaque image ---------- */
export function rendre(dt){U.t.value+=dt;const t=U.t.value,k=1-Math.exp(-dt*4.5);
  if(cine){cine.t+=dt;const c=cine;vue.yaw+=dt*(c.tour??.05);for(const q of['pit','cx','cz','cy','dist'])if(c[q]!=null)vue[q]+=(c[q]-vue[q])*(1-Math.exp(-dt*(c.v||1)));placeCam(vue)}
  else{for(const q of['yaw','pit','cx','cz','cy'])vue[q]+=(but[q]-vue[q])*k;vue.dist+=(but.dist*but.zoom-vue.dist)*k;placeCam(vue)}
  if(sc.fog){sc.fog.near=vue.dist+(L?Math.hypot(L.w,L.h)*.42:0)+W.brume[0];sc.fog.far=sc.fog.near+W.brume[1]}ciel.position.copy(cam.position);mer.position.x=cam.position.x;mer.position.z=cam.position.z;U.eau.value+=(eauBut-U.eau.value)*(1-Math.exp(-dt*1.6));mer.position.y=U.eau.value;
  if(W.pluie){const p=pluie.geometry.attributes.position.array;pluie.position.set(vue.cx,0,vue.cz);for(let i=0;i<p.length;i+=6){p[i+1]-=dt*17;p[i+4]-=dt*17;if(p[i+1]<0){p[i+1]+=14;p[i+4]+=14}}pluie.geometry.attributes.position.needsUpdate=true}
  U.ecl.value*=Math.exp(-dt*7);R.toneMappingExposure=1+U.ecl.value*1.2;
  bateaux.forEach((b,i)=>{const u=b.userData,d=u.b[4];if(u.part)u.part+=dt;const a=u.part&&u.route?allure(u.part-u.delai):0,[bx,bz,by]=a?cap(u.route,a,d):[u.x,u.z,u.ry];u.pop*=Math.exp(-dt*9);b.position.set(bx,U.eau.value-.02+Math.sin(t*1.5+i*2)*.035-u.pop*.05,bz);b.rotation.set(Math.sin(t*1.1+i)*.035-Math.min(a,.6)*.1,by,Math.sin(t*1.4+i*3)*.05);const f=u.fl.geometry.attributes.position;for(let j=0;j<f.count;j++)f.setZ(j,Math.sin(t*7-f.getX(j)*16)*f.getX(j)*.18);f.needsUpdate=true;if(a&&Math.random()<dt*22)gerbe(bx+Math.sin(by)*.7,bz+Math.cos(by)*.7,2,.45)});
  grilles.forEach(g=>g.position.y+=((g.userData.y-ouvre*1.15)-g.position.y)*(1-Math.exp(-dt*3.5)));if(dalle)dalle.position.y+=((L.g[L.p[1]*L.w+L.p[0]]*HS+.035-ouvre*.045)-dalle.position.y)*k;
  for(const c in panneaux){const m=panneaux[c],u=m.userData;u.app=Math.min(1,u.app+dt*4);const q=u.app,b=1+2.2*Math.pow(q-1,3)+1.2*Math.pow(q-1,2);m.scale.setScalar(Math.max(.01,b));let a=(u.but??u.ry)-m.rotation.y;a=((a+Math.PI)%TAU+TAU)%TAU-Math.PI;m.rotation.y+=a*(1-Math.exp(-dt*14))}
  meurent=meurent.filter(m=>{m.scale.multiplyScalar(Math.exp(-dt*14));if(m.scale.x<.03){grp.remove(m);return false}return true});
  eclats=eclats.filter(m=>{m.userData.v+=dt*2.4;const v=m.userData.v;m.scale.setScalar(1+v*.9);m.material.opacity=(1-v)*.9;if(v>=1){grp.remove(m);m.geometry.dispose();return false}return true});
  if(fantome){const p=(t*.9)%1;fantome.userData.r.scale.setScalar(1+p*.5);fantome.userData.r.material.opacity=1-p;fantome.children[0].position.y=.05+Math.sin(t*4)*.03}
  if(phare)phare.userData.fx.rotation.y=t*.45;
  // goéland
  {const g=goeland,u=g.userData,cx=(L?L.w-1:0)/2,cz=(L?L.h-1:0)/2,ra=(L?Math.max(L.w,L.h):6)*.62;let c;if(u.but){c=u.but;if(g.position.distanceTo(c)<.35){u.but=null}}else{const a=t*.42;c=V3(cx+Math.cos(a)*ra,3.6+Math.sin(t*.7)*.4,cz+Math.sin(a)*ra)}
   const vd=c.clone().sub(g.position),l=vd.length(),v=u.but?13:Math.min(3.4,l*1.4);if(l>.01){vd.multiplyScalar(Math.min(1,v*dt/l));g.position.add(vd);const y=Math.atan2(-vd.x,-vd.z);let a=y-g.rotation.y;a=((a+Math.PI)%TAU+TAU)%TAU-Math.PI;g.rotation.y+=a*(1-Math.exp(-dt*6));g.rotation.z=clamp(a*.8,-.6,.6)}
   const b=u.but||l>3?Math.sin(t*19)*.7:Math.sin(t*5.5)*.22*(Math.sin(t*.8)>.0?1:.25)+.12;u.a.rotation.z=b;u.b.rotation.z=-b;u.a.userData.b.rotation.z=b*.6-.12;u.b.userData.b.rotation.z=-b*.6+.12}
  let act=false;for(let i=0;i<NG;i++){if(gp[i*3+1]<-50)continue;act=true;gv[i*3+1]-=dt*7;for(let j=0;j<3;j++)gp[i*3+j]+=gv[i*3+j]*dt;if(gp[i*3+1]<U.eau.value-.05)gp[i*3+1]=-99}if(act)gou.geometry.attributes.position.needsUpdate=true;
  R.render(sc,cam)}
export const vueActuelle=()=>vue;
