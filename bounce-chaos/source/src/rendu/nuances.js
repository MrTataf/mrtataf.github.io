// Shaders. Repère du plateau : x vers la droite, y vers le bas, z vers l'œil. La lumière vient d'en haut à gauche.
const OUTILS = `
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float br(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*br(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
const vec3 LU=vec3(-.46,-.68,.57);
vec3 studio(vec3 r,vec3 teinte){ float a=-r.y; vec3 c=mix(vec3(.05,.035,.06),vec3(.55,.5,.5),smoothstep(-.35,.75,a)); c+=vec3(1.5,1.4,1.25)*smoothstep(.55,.72,a)*smoothstep(.98,.8,a)*smoothstep(.75,.2,abs(r.x+.15)); c+=vec3(.5,.62,.9)*smoothstep(.5,.95,r.x)*.7; c+=vec3(.9,.45,.2)*smoothstep(-.4,-.95,a)*.55; return c*teinte; }
`;
const LAMPES = `uniform vec4 uL[8]; uniform vec3 uLc[8]; uniform int uNl;
vec3 lampes(vec2 p,vec3 n,float mat){ vec3 s=vec3(0); for(int i=0;i<8;i++){ if(i>=uNl) break; vec2 d=uL[i].xy-p; float q=length(d),k=max(0.,1.-q/uL[i].z); k*=k; vec3 l=normalize(vec3(d,.9)); float f=mix(1.,max(0.,dot(n,l)),mat); s+=uLc[i]*k*f*uL[i].w; } return s/(1.+.55*max(s.r,max(s.g,s.b))); }`;
const VUE = `uniform vec4 uV; vec4 proj(vec2 p){ vec2 q=(p-uV.xy)*uV.zw; return vec4(q.x,-q.y,0.,1.); }`;
export const PLEIN = `in vec2 aQ; out vec2 u; void main(){ u=aQ*.5+.5; gl_Position=vec4(aQ,0.,1.); }`;

// ---- décor peint une seule fois par monde et par taille d'écran
export const FOND = `in vec2 u; out vec4 o; uniform vec4 uR; uniform int uM; ${OUTILS}
float anneau(vec2 p,float R,float w){ return smoothstep(w,w*.35,abs(length(p)-R)); }
vec2 cel(vec2 p,out vec2 id){ vec2 g=floor(p),f=fract(p); float a=9.,b=9.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 q=vec2(i,j),w=q+vec2(h1(g+q),h1(g+q+31.7))-f; float d=dot(w,w); if(d<a){ b=a; a=d; id=g+q; } else if(d<b) b=d; } return sqrt(vec2(a,b)); }
void main(){ vec2 p=uR.xy+vec2(u.x,1.-u.y)*uR.zw, c=p-vec2(5.,7.8); float R=length(c),an=atan(c.y,c.x); vec3 k; bool dans=p.x>0.&&p.x<10.;
 if(uM==0){ // L'Atelier : marqueterie de noyer incrustée de laiton
  float sec=floor(an/6.28318*12.+.5),za=an-sec*6.28318/12.; vec2 g; float ton=0.; float bois; if(R<4.55){ float cs=cos(sec*.5236),sn=sin(sec*.5236); g=vec2(c.x*cs+c.y*sn,-c.x*sn+c.y*cs); ton=(mod(sec,2.)<.5?.0:.35)+(R<2.75?.22:0.); if(R<1.5){ g=c.yx; ton=.12; } } else { float l=floor(p.y/1.15); g=vec2(p.x+h1(vec2(l,3.))*9.,p.y*1.); ton=h1(vec2(l,floor((p.x+h1(vec2(l,9.))*5.)/3.6)))*.5-.12; }
  float ve=fb(vec2(g.x*.55,g.y*7.)+fb(g*.8)*1.4); bois=.5+.5*sin((g.y*5.+ve*5.)*2.); k=mix(vec3(.105,.045,.032),vec3(.30,.145,.075),bois*.36+ve*.42+ton*.42); k*=.75+.25*br(g*vec2(4.,60.));
  float lt=0.; lt=max(lt,anneau(c,4.55,.055)); lt=max(lt,anneau(c,2.75,.035)); lt=max(lt,anneau(c,1.5,.045)); if(R>2.75&&R<4.55) lt=max(lt,smoothstep(.022,.008,abs(abs(za)-.2618)*R)); float mn=an/6.28318*60.; if(R>4.62&&R<4.86) lt=max(lt,smoothstep(.09,.04,abs(fract(mn+.5)-.5))*(mod(floor(mn+.5),5.)<.5?1.:step(4.72,R)));
  float br2=abs(p.x-5.)-4.72; if(R>4.95) lt=max(lt,smoothstep(.03,.012,abs(br2)));
  vec3 lai=vec3(.86,.58,.24)*(.42+.75*pow(.5+.5*sin(an*3.+R*1.3+p.y*.4),2.)); k=mix(k*(1.-.35*smoothstep(.12,.0,abs(R-4.55))),lai,lt*.8);
 } else if(uM==1){ // Les Mines de cristal
  vec2 q=p*.62+vec2(fb(p*.5),fb(p*.5+7.))*1.1,id,id2; vec2 d=cel(q,id); float f=h1(id); vec2 di=normalize(vec2(h1(id+3.)-.5,h1(id+5.)-.5)); float pl=dot(fract(q)-.5,di)*.5+.5; k=mix(vec3(.03,.035,.10),vec3(.10,.10,.27),pl*.75+f*.35); k+=vec3(.10,.02,.18)*smoothstep(.55,.9,fb(p*.45+3.)); float ar=smoothstep(.05,.0,d.y-d.x); k=mix(k,vec3(.16,.2,.45),ar*.55);
  vec2 e=cel(q*2.3+11.,id2); float g2=step(.86,h1(id2+2.)); k+=vec3(.03,.30,.40)*g2*smoothstep(.55,.0,e.x)*(.35+.4*f); float ve=smoothstep(.035,.0,abs(fb(p*.55+20.)-.5)); k+=vec3(.03,.36,.46)*ve*.5*smoothstep(.35,.7,fb(p*1.3)); k*=.72+.5*smoothstep(9.,1.,R);
 } else { // Le Cœur du Chaos : obsidienne gravée et nébuleuse
  float n=fb(p*.42+fb(p*.35)*2.2),m=fb(p*.8+9.); k=mix(vec3(.035,.012,.05),vec3(.30,.05,.12),smoothstep(.42,.85,n)); k+=vec3(.42,.16,.04)*pow(smoothstep(.5,.95,m*n*2.2),2.)*.7; k+=vec3(.02,.05,.13)*smoothstep(.6,.25,n); float st=h1(floor(p*17.)); vec2 sf=fract(p*17.)-.5; k+=vec3(1.,.85,.7)*step(.972,st)*smoothstep(.22,.0,length(sf))*(st-.965)*24.;
  float g=0.; for(int i=0;i<4;i++){ float ra=1.7+float(i)*1.05; g=max(g,anneau(c,ra,.03)); float t=an/6.28318*(24.+float(i)*12.)+float(i)*.3; if(abs(R-ra-.16)<.1) g=max(g,smoothstep(.16,.08,abs(fract(t)-.5))*.8); } k=mix(k*(1.-.25*smoothstep(.1,.0,abs(fract((R-1.7)/1.05+.5)-.5))),vec3(.85,.42,.20),g*.38);
 }
 float vi=smoothstep(0.,2.2,min(p.x,10.-p.x)); k*=dans?.62+.38*vi:.0; k*=mix(1.,.55,smoothstep(6.,11.,abs(p.y-7.))); if(!dans){ float x=p.x<0.?-p.x:p.x-10.; k=vec3(.05,.032,.04)*(1.-.4*x)+vec3(.10,.06,.03)*smoothstep(.05,.0,abs(x-.62)); }
 k*=1.+.22*dot(normalize(c+1e-4),vec2(-.5,-.8))*smoothstep(0.,8.,R); o=vec4(k*(uM==0?1.6:1.3)+(h1(gl_FragCoord.xy)-.5)*.008,1.); }`;
export const FOND2 = `in vec2 u; out vec4 o; uniform sampler2D tF; uniform vec4 uR,uZ; uniform float uCh,uT; ${OUTILS}${LAMPES}
void main(){ vec2 p=uZ.xy+vec2(u.x,1.-u.y)*uZ.zw; vec2 q=(p-uR.xy)/uR.zw; vec3 k=texture(tF,vec2(q.x,1.-q.y)).rgb; float l=dot(k,vec3(.4)); vec3 e=lampes(p,vec3(0,0,1),0.); k=k*(1.+e*3.2)+e*l*1.6+e*.055; float r=length(p-vec2(5.,8.)); k*=1.+uCh*.35*sin(r*2.2-uT*5.)*smoothstep(8.,0.,r); o=vec4(k,1.); }`;

// ---- objets : une boîte arrondie, un relief calculé, une matière
const FORME = `float sd(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float dent(vec2 p,float R,float n,float h){ float a=atan(p.y,p.x),r=length(p); float t=sin(a*n); return r-R-h*smoothstep(-.35,.35,t)*1.; }`;
export const OBJ_V = `in vec2 aQ; in vec4 A,B,C,D; out vec2 q,w; flat out vec4 fA,fB,fC,fD; ${VUE} uniform vec2 uO; uniform float uMg; void main(){ vec2 e=A.zw+B.z+uMg+(B.w>14.5&&B.w<15.5?.1:0.); q=aQ*e; w=A.xy+uO+vec2(q.x*B.x-q.y*B.y,q.x*B.y+q.y*B.x); fA=A; fB=B; fC=C; fD=D; gl_Position=proj(w); }`;
export const OMB_F = `in vec2 q,w; flat in vec4 fA,fB,fC,fD; out vec4 o; ${FORME} void main(){ float d=fB.w>14.5&&fB.w<15.5?dent(q,fB.z*.84,floor(fD.w+.5),fB.z*.16):sd(q,fA.zw,fB.z); float a=smoothstep(.2,-.12,d); o=vec4(0.,0.,0.,a*.55*fD.z); }`;
export const OBJ_F = `in vec2 q,w; flat in vec4 fA,fB,fC,fD; out vec4 o; uniform float uT,uCh,uPx,uSym,uDoux; ${OUTILS}${LAMPES}${FORME}
float S(vec2 p){ return fB.w>14.5&&fB.w<15.5?dent(p,fB.z*.84,floor(fD.w+.5),fB.z*.16):sd(p,fA.zw,fB.z); }
vec3 metal(vec3 n,vec3 t){ vec3 r=reflect(vec3(0,0,-1),n); vec3 c=studio(r,t)*1.05+t*.13; float s=pow(max(0.,dot(n,normalize(LU+vec3(0,0,1)))),60.); return c+s*vec3(1.2,1.1,1.); }
void main(){ float m=fB.w,d=S(q); if(d>.0+uPx) discard; vec2 e=vec2(.012,0.); vec2 g=vec2(S(q+e.xy)-S(q-e.xy),S(q+e.yx)-S(q-e.yx)); g/=max(1e-4,length(g)); vec2 gw=vec2(g.x*fB.x-g.y*fB.y,g.x*fB.y+g.y*fB.x); float R=fB.z,al=smoothstep(uPx,-uPx*.6,d),ep=min(fA.z,fA.w)+R,k=clamp(-d/ep,0.,1.); vec3 b=fC.rgb,c; vec3 n; float vie=fC.a; float t=uT;
 // dôme lisse et jonc métallique du bord
 float jo=min(.055,ep*.3),kj=clamp(-d/jo,0.,1.); vec3 nj=normalize(vec3(gw*(1.-2.*kj)*.95,.55)); float kd=clamp((-d-jo)/(ep-jo),0.,1.); float in_=cos(kd*1.5708); vec3 nd=normalize(vec3(gw*in_*.92,.42+kd)); bool bord=-d<jo; vec3 lt=vec3(.92,.64,.30);
 float ang=atan(q.y,q.x)/6.28318+.5; float part=(fA.z+fA.w<.01)?fract(ang+.75):(q.x*step(fA.w,fA.z)+q.y*step(fA.z,fA.w+1e-5))/max(.02,2.*(max(fA.z,fA.w)+R))+.5; bool perdu=fD.w>1.5&&part>vie+.001; n=nd;
 if(m<.5){ // porcelaine émaillée
  vec3 r=reflect(vec3(0,0,-1),nd); float df=.45+.75*max(0.,dot(nd,LU)); c=b*df+studio(r,vec3(1.))*.16*(.3+in_)+pow(max(0.,dot(nd,normalize(LU+vec3(0,0,1)))),90.)*.9; c+=b*.35*pow(kd,3.); if(bord){ n=nj; c=metal(nj,lt)*(perdu?.25:1.); }
 } else if(m<1.5){ // acier riveté
  n=nd; float ra=.9+.1*br(vec2(q.x*50.,q.y*3.)); c=metal(normalize(mix(nd,vec3(0,0,1),.35)),b)*ra; if(bord){ n=nj; c=metal(nj,perdu?vec3(.2,.16,.16):vec3(1.1,.93,.7)); } float rv=length(q); if(fA.z+fA.w<.01&&rv<R*.3) c=metal(normalize(vec3(q/(R*.3),.8)),b*1.2); float cr=smoothstep(.09,.0,abs(br(q*9.+fD.z*9.)-.5))*(1.-vie); c*=1.-.85*cr;
 } else if(m<2.5){ // cible rouge : rubis taillé, cœur vivant
  float a6=atan(q.y,q.x),fa=floor(a6/6.28318*8.+.5)*.7854; vec2 fd=vec2(cos(fa),sin(fa)); vec3 nf=normalize(vec3(mix(gw,fd,.75)*(kd<.45?.85:.12),.6)); n=nf; float pu=.5+.5*sin(t*4.+fD.z*6.); vec3 r=reflect(vec3(0,0,-1),nf); c=b*(.40+.55*max(0.,dot(nf,LU)))+studio(r,vec3(1.,.75,.8))*.42; float co=smoothstep(.62,.0,length(q)/max(.01,ep)*1.1); c+=vec3(1.7,.42,.30)*co*(.75+.65*pu)*mix(1.,.75,uDoux); c+=vec3(1.2,.95,.85)*pow(co,4.)*(.4+.5*pu); if(bord){ n=nj; c=metal(nj,perdu?vec3(.22,.1,.1):vec3(1.25,.86,.42)); }
  if(uSym>.5){ float cx=min(max(abs(q.x)*.35,abs(q.y)),max(abs(q.y)*.35,abs(q.x))); c=mix(c,vec3(1),smoothstep(.09,.06,cx/ep*1.)*step(length(q)/ep,.6)); }
 } else if(m<3.5){ // baril explosif
  float bd=step(.0,sin((q.x+q.y)*3.14159/(ep*.42))); c=mix(vec3(.16,.09,.07),b,bd); c=c*(.5+.7*max(0.,dot(nd,LU)))+studio(reflect(vec3(0,0,-1),nd),vec3(1.))*.18; float co=smoothstep(.5,.2,length(q)/ep); c=mix(c,vec3(1.8,.75,.12)*(.8+.4*sin(t*9.+fD.z*9.)),co); if(bord){ n=nj; c=metal(nj,vec3(.8,.5,.3)); }
 } else if(m<4.5){ // cristal
  float fx=floor(q.x*5.+q.y*3.+fD.z*7.),h=h1(vec2(fx,fD.z)); vec2 dr=normalize(vec2(h-.5,h1(vec2(fx,2.))-.5)); n=normalize(vec3(gw*.55*in_+dr*.55,.65)); vec3 r=reflect(vec3(0,0,-1),n); c=b*(.28+.5*max(0.,dot(n,LU)))+studio(r,mix(vec3(1.),b,.4)*1.1)*.75+b*pow(1.-k,2.)*.7; c+=b*.25*sin(t*1.5+fD.z*20.); al*=.94;
 } else if(m<5.5){ // bobine
  float sp=length(q)/ep; vec3 nc=normalize(vec3(gw*sin(sp*28.)*.8,.6)); c=metal(nc,vec3(1.,.50,.26)); float co=smoothstep(.42,.3,sp); float ec=br(vec2(atan(q.y,q.x)*3.,t*11.+fD.z*9.)); c=mix(c,b*(1.+1.3*ec),co); n=nc;
 } else if(m<6.5){ // aimant
  c=(q.x<0.?vec3(.86,.12,.16):vec3(.25,.35,.95))*(.45+.8*max(0.,dot(nd,LU)))+studio(reflect(vec3(0,0,-1),nd),vec3(1.))*.22; float r1=length(q)/ep; if(r1<.42) c=vec3(.05,.03,.08)+vec3(.6,.3,1.3)*smoothstep(.42,.2,r1)*(.5+.5*sin(t*5.)); if(bord){ n=nj; c=metal(nj,perdu?vec3(.2):vec3(.95)); }
 } else if(m<7.5){ // doubleur
  float s2=length(vec2(abs(q.x)-ep*.36,q.y))/ep; n=nd; c=b*(.5+.6*max(0.,dot(nd,LU)))+studio(reflect(vec3(0,0,-1),nd),vec3(1.))*.3; c=mix(c,vec3(1.5,1.35,1.1),smoothstep(.27,.22,s2)); if(bord){ n=nj; c=metal(nj,lt*1.2); }
 } else if(m<8.5){ // cage et ses billes prisonnières
  float s3=length(q-vec2(cos(t*1.3+fD.z),sin(t*1.9))*ep*.18)/(ep*.42); c=vec3(.05,.05,.09); al*=.96; if(s3<1.){ vec3 nb=vec3((q-vec2(cos(t*1.3+fD.z),sin(t*1.9))*ep*.18)/(ep*.42),sqrt(1.-s3*s3)); c=vec3(.25,.75,.95)*(.4+.6*max(0.,dot(nb,LU)))+studio(reflect(vec3(0,0,-1),nb),vec3(1.))*.6; } float ba=abs(fract(q.x/ep*2.+.5)-.5); if(ba<.11) c=metal(normalize(vec3((fract(q.x/ep*2.+.5)-.5)*8.,0.,.6)),lt); if(abs(q.y)<ep*.07) c=metal(normalize(vec3(0.,q.y/ep*10.,.6)),lt); if(bord||-d<jo*1.7){ n=nj; c=metal(nj,perdu?lt*.3:lt); }
 } else if(m<9.5){ // plaque de laiton
  float bo=.85+.15*br(vec2(q.x*4.,q.y*70.)); n=normalize(mix(nd,vec3(0,0,1),.45)); c=metal(n,b)*bo; vec2 lg=fA.z>fA.w?vec2(1,0):vec2(0,1); float rv=length(q-lg*sign(dot(q,lg))*max(fA.z,fA.w)*.85); if(rv<.05) c=metal(normalize(vec3((q-lg*sign(dot(q,lg))*max(fA.z,fA.w)*.85)/.05,.7)),b*1.3); if(bord){ n=nj; c=metal(nj,perdu?b*.25:b*1.25); } float cr=smoothstep(.08,.0,abs(br(q*8.+fD.z*9.)-.5))*(1.-vie); c*=1.-.8*cr;
 } else if(m<10.5){ // barre fixe
  n=normalize(vec3(gw*in_*.95,.35+kd)); c=metal(n,b); 
 } else if(m<11.5){ // champignon
  float r1=length(q)/ep; if(r1>.68){ float z=(r1-.68)/.32; n=normalize(vec3(gw*(z*2.-1.),.6)); c=metal(n,vec3(1.,1.,1.08)); } else { n=normalize(vec3(gw*r1*1.1,.7)); c=b*(.35+.55*max(0.,dot(n,LU)))+studio(reflect(vec3(0,0,-1),n),vec3(1.))*.28+b*smoothstep(.68,.5,r1)*(.35+.15*sin(t*3.)+fD.x*1.6); c+=vec3(1.)*smoothstep(.06,.03,abs(r1-.4))*(.45+fD.x); }
 } else if(m<12.5){ // ressort
  float z=abs(fract(q.x*7.)-.5); n=nd; c=metal(normalize(vec3((fract(q.x*7.)-.5)*1.6,gw.y*.4,.6)),b)+b*.25*smoothstep(.3,.5,z); if(q.y<-fB.z*.35) c=b*(.7+.5*max(0.,dot(nd,LU)))+.15;
 } else if(m<13.5){ // levier
  n=nd; float r1=length(q)/ep; c=vec3(.93,.88,.76)*(.5+.7*max(0.,dot(nd,LU)))+studio(reflect(vec3(0,0,-1),nd),vec3(1.))*.2; float cl=min(length(q-vec2(0.,-ep*.18))-ep*.2,max(abs(q.x)-ep*.09,abs(q.y-ep*.18)-ep*.34)); c=mix(c,b,smoothstep(.015,.0,cl)); c+=b*.5*(.5+.5*sin(t*5.))*smoothstep(1.,.7,r1)*smoothstep(.55,.8,r1); if(bord){ n=nj; c=metal(nj,lt*1.2); }
 } else if(m<14.5){ // portail
  float r1=length(q)/ep,a=atan(q.y,q.x); float sw=fb(vec2(a*1.6+r1*5.-t*2.2,r1*4.-t*1.5)); sw=.5+.5*sin(a*3.+r1*9.-t*6.+sw*4.); c=mix(vec3(.01,.01,.05),b*1.6,sw*smoothstep(.05,.85,r1)); c+=b*1.8*smoothstep(.16,.0,abs(r1-.86)); c+=vec3(1.)*smoothstep(.05,.0,abs(r1-.86))*.8; if(uL[0].w<-1.) c*=.5;
 } else if(m<15.5){ // engrenage de décor
  float r1=length(q)/fB.z; float bv=smoothstep(.0,.05,-d); n=normalize(vec3(gw*(1.-bv)*.9,.6)); float cs=br(vec2(r1*60.,2.)); c=metal(n,b)*(.8+.2*cs); if(r1<.62&&r1>.24){ float a=atan(q.y,q.x),s5=abs(fract(a/6.28318*5.)-.5); if(s5>.13) { al=0.; } else if(s5>.10) c*=1.5; } if(r1<.11) c*=.3; if(al<.01) discard;
 } else if(m<16.5){ // masque du Gardien
  float r1=length(q)/ep; n=nd; c=metal(normalize(mix(nd,vec3(0,0,1),.3)),vec3(.95,.66,.34)); vec2 y=vec2(abs(q.x)-ep*.36,q.y+ep*.12); float oe=length(y*vec2(1.,1.5+.6*sin(t*.7)))/ep; if(oe<.24) c=vec3(1.7,.35,.18)*smoothstep(.24,.05,oe)+vec3(.08,.01,.02); float bo=abs(q.y-ep*.5+abs(q.x)*.25); if(abs(q.x)<ep*.46&&bo<ep*.12) c=mix(vec3(.05,.02,.03),metal(vec3(0,0,1),vec3(1.)),step(.32,abs(fract(q.x/ep*5.)-.5))*.7); if(bord) c=metal(nj,lt*1.2);
 } else if(m<17.5){ // tube de chaos
  float y=1.-(q.y/(fA.w+R)*.5+.5),x=q.x/ep; n=normalize(vec3(x,0.,.5)); float ni=uCh+.006*sin(q.x*30.+t*7.); float nz=fb(vec2(q.x*5.,q.y*2.+t*3.5)); vec3 pl=b*(.75+1.1*nz); c=y<ni?pl*(1.-x*x*.45):vec3(.035,.025,.04); c+=b*2.*smoothstep(.02,.0,abs(y-ni))*step(.004,uCh); c+=vec3(.75,.8,.95)*pow(max(0.,1.-abs(x+.5)*3.4),2.)*.33; float gr=1.; vec4 s4=abs(vec4(.15,.35,.58,.80)-y); if(min(min(s4.x,s4.y),min(s4.z,s4.w))<.0035) c=metal(normalize(vec3(x*.6,0,.6)),lt*1.3); if(-d<.03) c=metal(nj,lt)*.8;
 } else { // laiton nu : lanceur, panier
  n=normalize(vec3(gw*in_*.95,.35+kd)); c=metal(n,b); }
 c+=lampes(w,n,.8)*(b*.75+.18); c=mix(c,vec3(1.9,1.8,1.6),clamp(fD.x,0.,1.)*.75*(m>10.5&&m<11.5?.2:1.)); c+=vec3(.25,.75,1.4)*fD.y*(.35+.65*br(q*14.+t*20.))*1.1; al*=clamp(fD.z>0.?1.:1.,0.,1.); o=vec4(c*al,al); }`;

// ---- billes de verre : elles déforment vraiment le décor derrière elles
export const BIL_V = `in vec2 aQ; in vec4 A,B,C,D; out vec2 q,w; flat out vec4 fA,fB,fC,fD; ${VUE} void main(){ q=aQ*1.06; w=A.xy+q*A.z; fA=A; fB=B; fC=C; fD=D; gl_Position=proj(w); }`;
export const BIL_F = `in vec2 q,w; flat in vec4 fA,fB,fC,fD; out vec4 o; uniform sampler2D tF; uniform vec4 uR; uniform float uT,uPx; ${OUTILS}${LAMPES}
void main(){ float r=length(q); if(r>1.) discard; float al=smoothstep(1.,1.-uPx/fA.z*1.6,r); vec3 n=vec3(q,sqrt(max(0.,1.-r*r))); vec2 p=fA.xy-q*fA.z*(1.1+r*r*1.6); vec2 u=(p-uR.xy)/uR.zw; vec3 f=texture(tF,vec2(u.x,1.-u.y)).rgb; vec3 b=fC.rgb; float en=fC.a;
 vec3 c=f*1.9*(1.-.35*r*r)+b*.10; float cs=cos(fA.w),sn=sin(fA.w); vec3 m=vec3(n.x*cs-n.y*sn,n.x*sn+n.y*cs,n.z*.75); // ruban de couleur pris dans le verre
 float tw=m.y*3.+sin(m.x*4.+m.z*2.)*.75; float ru=smoothstep(.62,.12,abs(tw)); float ru2=smoothstep(.35,.05,abs(tw-1.25)); c=mix(c,b*(.75+.5*m.z),ru*.78); c=mix(c,vec3(1.)*(.65+.4*m.z),ru2*.6);
 if(en>.01){ float a=atan(q.y,q.x),z=fb(vec2(a*2.,r*3.-uT*2.5)+fB.z); c+=b*en*(smoothstep(.9,.0,r)*.9+z*.9); c+=vec3(1.)*en*pow(max(0.,1.-r*1.5),2.)*.9; }
 vec3 rf=reflect(vec3(0,0,-1),n); float fr=.05+.95*pow(1.-n.z,3.2); c=mix(c,studio(rf,vec3(1.1)),fr*.85); c+=vec3(1.25)*pow(max(0.,dot(n,normalize(LU+vec3(0,0,1)))),130.)*1.6; vec2 fe=q-vec2(-.36,-.46); c+=vec3(.95)*smoothstep(.17,.12,length(vec2(fe.x*.8+fe.y*.55,(fe.y*.8-fe.x*.55)*1.9)))*.75;
 float ca=smoothstep(.95,.55,length(q-vec2(.34,.42))+.35); c+=mix(vec3(1.),b,.55)*ca*.42*step(r,.94); c+=lampes(w,n,.7)*.7; c*=1.-.45*smoothstep(.86,1.,r); if(fD.x>.01) c+=vec3(1.6,1.5,1.3)*fD.x; o=vec4(c*al,al); }`;

// ---- lumières, traînées, éclairs, boules de feu : mélange additif ou opaque selon D.x
export const EFF_V = `in vec2 aQ; in vec4 A,B,C,D; out vec2 q; flat out vec4 fB,fC,fD; flat out float ra; ${VUE} void main(){ vec2 a=A.zw; float l=max(1e-5,length(a)); vec2 n=vec2(-a.y,a.x)/l*B.x; q=aQ; fB=B; fC=C; fD=D; ra=l/max(1e-5,B.x); gl_Position=proj(A.xy+a*aQ.x+n*aQ.y); }`;
export const EFF_F = `in vec2 q; flat in vec4 fB,fC,fD; flat in float ra; out vec4 o; uniform float uT; ${OUTILS}
void main(){ float k=fB.y,t=fB.z,s=fB.w,r=length(q),a=0.; vec3 c=fC.rgb; float co=fD.x;
 if(k<.5){ a=max(0.,1.-r); a=a*a*(.4+.6*a); } else if(k<1.5){ float w=fD.y; a=smoothstep(1.-w*2.,1.-w,r)*smoothstep(1.,1.-w*.6,r); a+=.10*smoothstep(1.,.2,1.-r)*step(r,1.); }
 else if(k<2.5){ float x=max(0.,abs(q.x)*ra-(ra-1.)); float d=length(vec2(x,q.y)); a=pow(max(0.,1.-d),1.4)*mix(1.,.5+.5*q.x,fD.y); c=mix(c,vec3(1.),pow(max(0.,1.-abs(q.y)*1.4),4.)*fD.z); }
 else if(k<3.5){ float x=max(0.,abs(q.x)*ra-(ra-1.)); float d=length(vec2(x,q.y)); float g=max(0.,1.-d); a=g*g*.55; float n=smoothstep(.2,.07,d); c=mix(c,vec3(1.7),n); a+=n; }
 else if(k<4.5){ float g=max(0.,1.-r); a=g*g*.5+max(0.,1.-abs(q.x)*16.)*max(0.,1.-abs(q.y))+max(0.,1.-abs(q.y)*16.)*max(0.,1.-abs(q.x)); }
 else if(k<5.5){ float an=atan(q.y,q.x); vec2 pp=q*(1.7+s)+s*17.; float n=fb(pp*1.5-vec2(0.,t*1.4)); float R=.38+.62*sqrt(t); float e=smoothstep(R,R-.55,r+(n-.5)*1.05); float ch=clamp(e*1.6-t*1.5+(n-.35)*.9,0.,1.); vec3 f=mix(vec3(.10,.04,.05),vec3(.95,.20,.04),smoothstep(.02,.35,ch)); f=mix(f,vec3(1.35,.62,.12),smoothstep(.34,.68,ch)); f=mix(f,vec3(1.5,1.32,.95),smoothstep(.66,1.,ch)); f=mix(f,f.ggr*vec3(.55,.7,1.5)*1.1,fD.y); a=e*smoothstep(1.,.45,t); c=f; co=mix(.95,.55,ch); }
 else if(k<6.5){ vec2 p=q; float d=max(abs(p.x)*.9+p.y*.5,-p.y+abs(p.x)*.2); a=step(d,.72)*step(r,1.); float fa=step(0.,p.x+p.y*.3+sin(s*9.)*.3); c*=.55+.75*fa; c+=.5*step(.93,fract(s*7.+uT*2.)); }
 else if(k<7.5){ float n=fb(q*1.6+s*9.); a=smoothstep(1.,.1,r+n*.45)*.6; }
 else if(k<8.5){ float an=atan(q.y,q.x); float ac=smoothstep(.34,.44,r)*smoothstep(1.,.42,r); float sp=fb(vec2(an*1.9+log(r+.02)*4.+uT*3.5,r*6.-uT*2.)); sp*=.6+.8*pow(.5+.5*cos(an-uT*1.2),2.); vec3 g=mix(vec3(.45,.12,.95),vec3(1.9,1.15,.55),smoothstep(.3,.75,sp*smoothstep(1.,.35,r)*1.7)); float tr=smoothstep(.37,.33,r); float ph=smoothstep(.045,.0,abs(r-.375)); vec3 cc=g*ac*sp*2.3+vec3(1.9,1.6,1.3)*ph; o=vec4(cc*fC.a,max(tr,ac*.55*sp)*fC.a); return; }
 else if(k<9.5){ a=smoothstep(1.,.72,r); c=mix(c,vec3(1.),smoothstep(.6,.2,length(q+vec2(.2,.25)))*.7); }
 else { float an=atan(q.y,q.x); float l=abs(fract(r*3.2+t*1.6+.04*sin(an*6.))-.5); a=smoothstep(.12,.0,l)*smoothstep(1.,.45,r)*smoothstep(.05,.25,r); a+=.18*max(0.,1.-r); }
 a*=fC.a; if(a<.003) discard; o=vec4(c*a,min(1.,a)*co); }`;

// ---- éclat lumineux, distorsions (trous noirs, ondes de choc) et étalonnage
export const BAS = `in vec2 u; out vec4 o; uniform sampler2D tA; uniform vec2 uP; uniform float uS; void main(){ vec3 c=vec3(0); float w=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ float k=(i==0?2.:1.)*(j==0?2.:1.); vec3 s=texture(tA,u+vec2(i,j)*uP).rgb; if(uS>.5){ float m=max(s.r,max(s.g,s.b)); s*=smoothstep(.72,1.45,m); s=min(s,vec3(3.)); } c+=s*k; w+=k; } o=vec4(c/w,1.); }`;
export const HAUT = `in vec2 u; out vec4 o; uniform sampler2D tA; uniform vec2 uP; uniform float uS; void main(){ vec3 c=vec3(0); for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) c+=texture(tA,u+vec2(i,j)*uP).rgb*(i==0?2.:1.)*(j==0?2.:1.); o=vec4(c/16.*uS,1.); }`;
export const FINAL = `in vec2 u; out vec4 o; uniform sampler2D tA,tB; uniform vec4 uOn[6]; uniform vec4 uTr[2]; uniform vec2 uAs; uniform float uCh,uBl,uT,uVg; ${OUTILS}
void main(){ vec2 p=u,k=vec2(0); for(int i=0;i<6;i++){ if(uOn[i].w<=0.) continue; vec2 d=(p-uOn[i].xy)*uAs; float r=length(d),w=.07; float f=smoothstep(w,0.,abs(r-uOn[i].z))*uOn[i].w; k-=normalize(d+1e-6)/uAs*f*.028; } for(int i=0;i<2;i++){ if(uTr[i].w<=0.) continue; vec2 d=(p-uTr[i].xy)*uAs; float r=length(d),R=uTr[i].z; float f=smoothstep(R*2.4,R*.2,r)*uTr[i].w; float a=f*1.5; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*d; k+=(e*(1.+f*.45)-d)/uAs; } p+=k;
 float ab=.0005*uCh+length(k)*.12; vec2 dv=(u-.5)*ab*2.; vec3 c=vec3(texture(tA,p+dv).r,texture(tA,p).g,texture(tA,p-dv).b); c+=texture(tB,p).rgb*uBl; float m=max(c.r,max(c.g,c.b)); c+=max(0.,m-1.)*vec3(.22); c=c/(1.+max(vec3(0.),c-.72)*.62); vec2 v=u-.5; c*=1.-dot(v,v)*uVg; c=pow(max(c,0.),vec3(.96)); c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.08+.08*uCh); o=vec4(c+(h1(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012,1.); }`;
