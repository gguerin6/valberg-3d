import*as T from'three';
// Ciel : cumulus en volume et nappes d'altocumulus, calculés morceau par morceau dans une carte du ciel, et ombres qu'ils portent au sol.
// La carte est une projection stéréographique (zénith au centre, horizon au bord) : R lumière du soleil, V lumière du ciel (racines carrées), A opacité des cumulus ; B opacité des altocumulus.
// Repère des nuages : mètres du jeu + dérive du vent (DRI) ; un nuage y est fixe, sa carte sert donc tant que la caméra reste à peu près au même endroit.
const N3=64,NC=2048,NT=8,NO=640,U=v=>({value:v});
export const LO=30000,HB=2950,HM=3150; // côté de la carte des ombres, base des cumulus, hauteur de référence
export const CI={a:U(null),b:U(null),oa:U(new T.Vector4(0,0,1,1)),ob:U(new T.Vector4(0,0,1,1)),ci:U(new T.Vector2(0,0)),om:U(null),po:U(new T.Vector3(0,0,LO))};
// lecture de la carte dans une direction v, recalée selon le déplacement de la caméra et du vent depuis son calcul
export const LIRE=`uniform sampler2D ca,cb;uniform vec4 oa,ob;uniform vec2 ci;
vec4 nua1(sampler2D t,vec4 o,vec3 v){vec3 w=normalize(vec3(v.x*o.z+o.x*v.y,o.w*v.y,v.z*o.z+o.y*v.y));return texture2D(t,.5+.5*w.xz/(1.+w.y));}
vec4 nuaC(vec3 v,out float al){vec4 q=nua1(ca,oa,v),h=vec4(0.,0.,2150.,2150.);al=nua1(ca,oa+h,v).b;if(ci.x>0.){q=mix(q,nua1(cb,ob,v),ci.x);al=mix(al,nua1(cb,ob+h,v).b,ci.x);}q.rg*=q.rg;q.r*=1.8;al*=ci.y;return q*ci.y;}`;
const BRUIT=`varying vec2 v;uniform float z;
uvec3 pcg(uvec3 q){q=q*1664525u+1013904223u;q.x+=q.y*q.z;q.y+=q.z*q.x;q.z+=q.x*q.y;q^=q>>16u;q.x+=q.y*q.z;q.y+=q.z*q.x;q.z+=q.x*q.y;return q;}
vec3 ha(ivec3 i,int k){ivec3 j=((i%k)+k)%k;return vec3(pcg(uvec3(j)+uint(k*57+11)))/4294967295.;}
float wor(vec3 p,int k){p*=float(k);vec3 i=floor(p),f=p-i;float d=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 o=vec3(float(a),float(b),float(c)),q=ha(ivec3(i+o),k)+o-f;d=min(d,dot(q,q));}return 1.-min(sqrt(d),1.);}
float per(vec3 p,int k){p*=float(k);vec3 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);float r=0.;for(int n=0;n<8;n++){vec3 o=vec3(float(n&1),float((n>>1)&1),float(n>>2)),g=normalize(ha(ivec3(i+o),k)*2.-1.+1e-4),w=mix(1.-u,u,o);r+=w.x*w.y*w.z*dot(g,f-o);}return r;}
void main(){vec3 p=vec3(v,z);float a=wor(p,4),b=wor(p,8),c=wor(p,16),d=wor(p,32);gl_FragColor=vec4(clamp((per(p,4)+.5*per(p,8)+.25*per(p,16))*.75+.5,0.,1.),a*.625+b*.25+c*.125,b*.625+c*.25+d*.125,1.);}`;
const CHAMP=`varying vec2 v;uniform sampler3D b3;uniform vec3 so;uniform vec4 og,pr;
const float LC=4200.,HB=${HB}.,EX=.040;
vec4 al(vec2 p){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099));q+=dot(q,q.wzxy+33.33);return fract((q.xxyz+q.yzzw)*q.zywx);}
vec4 br(vec3 p){return textureLod(b3,p,0.);}
struct Nu{vec2 c,o;float R,T,H,g,a;};
// densité en un point : dôme aplati à base nette, bosselé et effiloché par le bruit
float den(vec3 p,Nu n,bool fin){vec2 d=p.xz-n.c;float y=p.y-n.H,h=y/n.T;if(h<-.02||h>1.9)return 0.;
 vec2 q=vec2(d.x*n.o.x+d.y*n.o.y,(d.y*n.o.x-d.x*n.o.y)*n.a)/n.R;float r=length(q),f=1.-sqrt(r*r+max(h,0.)*max(h,0.));if(f<-1.05)return 0.;
 vec3 w=vec3(d.x,y*1.25,d.y),u=w/(2.15*n.R);f+=(br(u+n.g).g-.48)*2.1+(br(u*.55+n.g*1.7).r-.5)*.9-2.*smoothstep(1.,1.38,length(d)/n.R);if(f<-.38)return 0.;
 if(fin){float e=br(w/520.+n.g*.3).b;f+=(e-.48)*.75*(1.-.5*clamp(f*1.6,0.,1.));}return smoothstep(.02,.55,f)*smoothstep(-.02,.16,h);}
// nuage n° k d'une case de 4,2 km : un principal, puis de petits lambeaux autour
bool quel(vec2 i,int k,out Nu n){n=Nu(vec2(0.),vec2(1.,0.),1.,1.,0.,0.,1.);vec4 a=al(i+17.3),b=al(i*1.7+91.7);if(a.x>pr.x)return false;float s=b.w*6.2832;n.c=(i+.5+(a.yz-.5)*.28)*LC-og.xy;n.R=mix(380.,1010.,b.x*b.x)*pr.y;n.a=mix(1.35,2.3,b.y);n.T=n.R*mix(.34,.56,a.w);n.H=HB+(b.z-.5)*140.;n.g=b.w;n.o=vec2(cos(s),sin(s));
 if(k==0)return true;vec4 h=al(i*3.1+float(k)*7.77+3.);if(h.w>.74)return false;float R=n.R*mix(.14,.34,h.z*h.z)+45.,t=h.x*6.2832;n.c+=vec2(cos(t),sin(t))*min(n.R*mix(1.,1.7,h.y),1480.-1.4*R);n.R=R;n.T=R*mix(.34,.6,h.y);n.H+=(h.z-.4)*160.;n.g=fract(h.w*13.7+b.w);n.a=mix(1.3,2.6,h.x);t=n.g*6.2832;n.o=vec2(cos(t),sin(t));return true;}
// tranche d'un rayon dans le cylindre du nuage
bool coupe(vec3 O,vec3 V,Nu n,out float t0,out float t1){t0=t1=0.;vec2 c=O.xz-n.c;float Rb=n.R*1.4,a=max(dot(V.xz,V.xz),1e-6),b=dot(V.xz,c),D=b*b-a*(dot(c,c)-Rb*Rb);if(D<=0.)return false;D=sqrt(D);t0=max((-b-D)/a,(n.H-O.y)/V.y);t1=min((-b+D)/a,(n.H+n.T*1.8-O.y)/V.y);return t1>t0&&t0>0.;}
float hg(float g,float c){return(1.-g*g)/pow(1.+g*g-2.*g*c,1.5);}
#ifdef OMBRE
void main(){vec3 V=so,O=vec3((v.x-.5)*${LO}.-V.x/V.y*${HM-HB+180}.,HB-180.,(v.y-.5)*${LO}.-V.z/V.y*${HM-HB+180}.);float t=0.,tf=1380./V.y,s=0.;
#else
void main(){vec2 e=v*2.-1.;float r2=dot(e,e);gl_FragColor=vec4(0.);if(r2>.985)return;vec3 V=vec3(2.*e.x,1.-r2,2.*e.y)/(1.+r2),O=vec3(0.,og.z,0.);float t=(HB-180.-O.y)/V.y,tf=min((HB+1200.-O.y)/V.y,70000.),J=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+pr.w),cg=dot(V,so),S=0.,G=0.,Tr=1.;
 float ph=.55+.45*min(hg(.6,cg)*.5+hg(-.2,cg)*.5,2.2);
#endif
 vec2 P=(og.xy+O.xz+V.xz*t)/LC,i=floor(P),sg=sign(V.xz),iv=LC/max(abs(V.xz),vec2(1e-5)),tm=t+(max(sg,0.)-sg*fract(P))*iv;
 for(int m=0;m<10&&t<tf;m++){for(int k=0;k<4;k++){Nu n;float t0,t1;if(!quel(i,k,n)){if(k==0)break;continue;}if(!coupe(O,V,n,t0,t1))continue;
#ifdef OMBRE
   float d=(t1-t0)/14.;for(int q=0;q<14;q++)s+=den(O+V*(t0+d*(float(q)+.5)),n,false)*d;
#else
   float d=(t1-t0)/34.;for(int q=0;q<34;q++){vec3 p=O+V*(t0+d*(float(q)+J));float D=den(p,n,true);if(D<.01)continue;
    float ta=0.,l=0.,z=18.;for(int u=0;u<5;u++){l+=z*.5;ta+=den(p+so*l,n,u<2)*z;l+=z*.5;z*=1.76;}ta*=EX;
    float su=(exp(-ta)*ph*.62+.42*exp(-ta*.30)*(.75+.25*ph)+.20*exp(-ta*.08))*(1.-.35*exp(-D*2.5-ta*1.2)),am=(.38+.62*clamp((p.y-n.H)/n.T,0.,1.))*(.62+.38*exp(-D*1.5)),A=Tr*(1.-exp(-D*EX*d));S+=A*su;G+=A*am;Tr-=A;if(Tr<.01)break;}
#endif
  }
#ifndef OMBRE
  if(Tr<.01)break;
#endif
  if(tm.x<tm.y){t=tm.x;i.x+=sg.x;tm.x+=iv.x;}else{t=tm.y;i.y+=sg.y;tm.y+=iv.y;}}
#ifdef OMBRE
 vec2 b=abs(v-.5);gl_FragColor=vec4((1.-exp(-s*EX*.45))*smoothstep(.499,.46,max(b.x,b.y)));}
#else
 // altocumulus : une nappe de flocons vers 5 300 m, serrés au milieu, épars au bord ; le reste du ciel est net
 float B=0.;if(pr.z>0.&&V.y>.05){vec2 p=og.xy+V.xz*((5300.-O.y)/V.y);vec3 z=vec3(p.x,0.,p.y);float lo=br(z/46000.+vec3(.21,.15,.21)).r*.74+br(z/5200.+vec3(0.,.55,0.)).r*.26,ma=smoothstep(.595-.02*pr.z,.675-.02*pr.z,lo);
  if(ma>.002){vec3 q=z+vec3(br(z/2600.+vec3(0.,.3,0.)).r-.5,0.,br(z/2600.+vec3(0.,.7,0.)).r-.5)*90.;float k=br(q/1500.+vec3(0.,.2,0.)).b*.82+br(q/520.+vec3(0.,.6,0.)).b*.18,th=mix(.72,.30,ma),A=smoothstep(th,th+.55,k)*smoothstep(0.,.25,ma)*.80*smoothstep(.06,.22,V.y);B=A;}}
 gl_FragColor=vec4(sqrt(min(S/1.8,1.)),sqrt(min(G,1.)),B,1.-Tr);}
#endif`;
export function nuees(ren){
 const q=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.Camera();q.frustumCulled=false;qs.add(q);
 const mk=(u,f,d)=>new T.ShaderMaterial({uniforms:u,defines:d||{},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:f,depthTest:false,depthWrite:false,toneMapped:false,fog:false}),opt={depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
 const run=(m,o,l)=>{const a=ren.getRenderTarget(),p=ren.patient,c=ren.autoClear,s=ren.shadowMap.autoUpdate;ren.patient=false;ren.autoClear=false;ren.shadowMap.autoUpdate=false;q.material=m;ren.setRenderTarget(o,l);ren.render(qs,qc);ren.setRenderTarget(a);ren.patient=p;ren.autoClear=c;ren.shadowMap.autoUpdate=s};
 const b3=new T.WebGL3DRenderTarget(N3,N3,N3,opt);b3.texture.wrapS=b3.texture.wrapT=b3.texture.wrapR=T.RepeatWrapping;{const m=mk({z:U(0)},BRUIT);for(let i=0;i<N3;i++){m.uniforms.z.value=(i+.5)/N3;run(m,b3,i)}m.dispose()}
 const u={b3:U(b3.texture),so:U(new T.Vector3(0,1,0)),og:U(new T.Vector4()),pr:U(new T.Vector4(.4,1,1,0))},mN=mk(u,CHAMP),uo={...u,so:U(new T.Vector3(0,1,0))},mO=mk(uo,CHAMP,{OMBRE:1});for(const m of[mN,mO]){q.material=m;ren.compile(qs,qc)}
 const rt=()=>new T.WebGLRenderTarget(NC,NC,opt),om=new T.WebGLRenderTarget(NO,NO,{...opt,format:T.RedFormat}),c=NC/NT,PC=[];
 // morceaux utiles, de l'horizon vers le zénith ; les coins hors du disque sont vides
 for(let j=0;j<NT;j++)for(let i=0;i<NT;i++){const d=k=>Math.max(0,Math.abs(k+.5-NT/2)-.5)*2/NT;if(Math.hypot(d(i),d(j))<1)PC.push([i,j])}
 let A={t:rt()},B={t:rt()},ph=0,k=0,att=0;const C={x:1e9,z:0};
 const morceau=(X,i)=>{const[a,b]=PC[i];X.t.scissorTest=true;X.t.scissor.set(a*c,b*c,c,c);run(mN,X.t)};
 const cale=(X,p,D,l,s)=>{X.x=p.x+D.x;X.z=p.z+D.y;X.y=Math.min(p.y,HM-450);X.l=(X.l||new T.Vector3()).copy(l);X.c=s.c;X.al=s.al;u.og.value.set(X.x,X.z,X.y,0);u.so.value.copy(l);u.pr.value.set(s.pr,s.tl,s.al,0)};
 const ombre=X=>{uo.so.value.copy(X.l);if(uo.so.value.y<.12)uo.so.value.setY(.12).normalize();CI.po.value.set(X.x,X.z,LO);run(mO,om)};
 const pose=(o,X,p,D)=>o.value.set(p.x+D.x-X.x,p.z+D.y-X.z,HM-Math.min(p.y,HM-450),HM-X.y);
 return{CI,m:{mN,mO,u,uo},
  // dt, position de la caméra, dérive, direction de la lumière, couvert (0 à 1), part d'altocumulus
  maj(dt,p,D,l,cv,al=1){const s={c:cv,al,pr:Math.min(.97,.31+1.2*cv),tl:1};
   const saut=C.x>1e8||Math.hypot(p.x+D.x-C.x,p.z+D.y-C.z)>1500,ec=A.l?A.l.dot(l):-1;C.x=p.x+D.x;C.z=p.z+D.y;
   if(!A.l||ec<.9988||saut||Math.abs(A.c-cv)>.5){cale(A,p,D,l,s);for(let i=0;i<PC.length;i++)morceau(A,i);ombre(A);ph=0;k=0;att=0;CI.ci.value.set(0,1)}
   else if(ph===0){if((att-=dt)<0||ec<.99995||Math.abs(A.c-cv)>.02){cale(B,p,D,l,s);k=0;ph=1}}
   else if(ph===1){u.og.value.set(B.x,B.z,B.y,0);const n=Math.max(1,Math.min(6,Math.ceil(dt*60)))*(Math.abs(A.c-cv)>.02?3:1);for(let i=0;i<n&&k<PC.length;i++)morceau(B,k++);if(k>=PC.length){ph=2;CI.ci.value.x=0}}
   else{const m=CI.ci.value.x+dt/(Math.abs(B.c-cv)>.02?.5:1.6);if(m>=1){[A,B]=[B,A];ombre(A);CI.ci.value.x=0;ph=0;att=6}else CI.ci.value.x=m}
   CI.a.value=A.t.texture;CI.b.value=B.t.texture;CI.om.value=om.texture;pose(CI.oa,A,p,D);if(ph===2)pose(CI.ob,B,p,D)}}}
