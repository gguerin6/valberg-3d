import{UNSOL}from'./sols.js';import*as T from'three';import{NEI,sun,SKY,ETE,MOU}from'./gfx.js';import{qy,qe,qs}from'./zoneq.js';import{retouche}from'./maison.js';
// 1798 route des Launes (maison ouest) et sa voisine de l'est : lumière calculée hors ligne (soleil, ciel, rebonds), matières photographiées
const dec=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const TRA=`uniform sampler2D tr;uniform vec4 uT;vec4 trace(vec2 p,float D){if(uT.w<=0.||D>45.)return vec4(0.);float w=1.-smoothstep(.41,.485,max(abs(p.x-uT.y),abs(p.y-uT.z))*uT.x),l=clamp(log2(D*.055),0.,5.),e=uT.w/float(textureSize(tr,0).x)*max(1.,exp2(l));vec3 t=textureLod(tr,p*uT.x,l).rgb*w;
#define TQ(o) dot(textureLod(tr,(p+o)*uT.x,l).rg,vec2(1.,-1.))
 return vec4(vec2(TQ(vec2(e,0.))-TQ(vec2(-e,0.)),TQ(vec2(0.,e))-TQ(vec2(0.,-e)))/(2.*e)*w,t.r,t.b);}
`;
export function paire({J,im,mobile,noise,hAt,G,share,surf}){
 const arr=i=>{const S=mobile?512:1024,n=i.height/i.width,c=document.createElement('canvas');c.width=S;c.height=S*n;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(i,0,0,S,S*n);const t=new T.DataArrayTexture(new Uint8Array(g.getImageData(0,0,S,S*n).data.buffer),S,S,n);c.width=c.height=0;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=16;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null;t.onUpdate=null};return t};
 const tex=i=>{const t=new T.Texture(i);t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t};
 let FE=77;const U={feu:[],ma:share?share.ma:{value:arr(im.pc)},mn:share?share.mn:{value:arr(im.pn)},la:{value:tex(im.pa)},ls:{value:tex(im.ps)},lg:{value:tex(im.pg)},no:{value:noise},sunD:{value:sun},ete:ETE,mou:MOU};
 const COM=`precision highp float;precision highp sampler2DArray;uniform sampler2DArray ma,mn;uniform sampler2D la,ls,lg,no;uniform vec3 sunD;uniform float ete,mou;varying vec3 vP;
 #include <common>
 #include <fog_pars_fragment>
 ${SKY}
 const vec3 SUN=vec3(1.432,1.246,1.031);
 float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
 float fb(vec2 p){return vn(p)*.55+vn(p*2.13+7.7)*.29+vn(p*4.7+3.1)*.16;}
 vec3 refl(vec3 r){return r.y>0.?skyCol(r,sunD):mix(vec3(.40,.43,.50),vec3(.20,.21,.23),clamp(-r.y*1.6,0.,1.))*jrF(sunD);}
 vec3 ciel(vec3 a){return a*jrF(sunD)*(1.+.25*nuaF(sunD));}vec3 sol(vec3 a,float s){return SUN*soC(sunD)*mix(clamp(dot(a,vec3(.8))*1.3,0.,1.),s,omF(sunD,ete));}
 vec3 bend(vec3 n,vec2 g,vec2 t,float k){vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(t),uy=dFdy(t);float d=ux.x*uy.y-ux.y*uy.x;if(abs(d)<1e-12)return n;vec3 a=normalize((dx*uy.y-dy*ux.y)*sign(d)+1e-7),b=normalize((dy*ux.x-dx*uy.x)*sign(d)+1e-7);return normalize(n+(a*g.x+b*g.y)*k);}`;
 const VS=`attribute vec2 tu,lu;attribute vec4 co;varying vec3 vP;varying vec2 vT,vL;varying vec3 vC;varying float vM;
 #include <common>
 #include <fog_pars_vertex>
 void main(){vP=(modelMatrix*vec4(position,1.)).xyz;vT=tu;vL=lu;vC=co.rgb*co.rgb*(.35+.65*co.rgb);vM=co.a*255.;vec4 mvPosition=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
 }`;
 const mk=(fs,o={})=>new T.ShaderMaterial({uniforms:(({feu,...u})=>({...T.UniformsUtils.clone(T.UniformsLib.fog),...u}))(U),vertexShader:VS,fragmentShader:COM+fs,fog:true,side:T.DoubleSide,...o});
 const wall=mk(`varying vec2 vT,vL;varying vec3 vC;varying float vM;void main(){int M=int(vM+.5);vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,cameraPosition-vP)<0.)fn=-fn;vec3 V=normalize(cameraPosition-vP);float dd=distance(cameraPosition,vP);
  vec3 a=texture2D(la,vL).rgb;a=a*a*1.6*vec3(1.16,1.,.80);float s=texture2D(ls,vL).r;vec3 al=vC,n=fn;float gl=.03,ro=.9;
  float sc=M==0?1.2:M==1?1.3:M==2?2.5:M==3?.55:M==4||M==11?.50:M==15?3.:M==13?.8:1.5;int L=M<3?M:M==3?3:M==4||M==11?4:M==15?7:M==13?8:5;
  if(M==12&&ete>.5)discard;if(M==12){n=normalize(vec3(vT.x-1.,0.,vT.y-1.)+1e-5);float xz=clamp(length(vT-1.),0.,.999);n=normalize(vec3(vT.x-1.,sqrt(1.-xz*xz),vT.y-1.));vec3 g=texture(mn,vec3(vP.xz/1.3,10.)).rgb,g2=texture(mn,vec3(vP.zx/.37+.3,10.)).rgb;float b1=texture2D(no,vP.xz/.55).r,b2=texture2D(no,vP.xz/.16).g;{float k=1.-smoothstep(14.,40.,dd);if(k>0.){vec2 q=vP.xz+vP.y*vec2(.7,.4);float e=.02,h0=fb(q*4.3)+.35*fb(q*13.);vec2 d=vec2(fb((q+vec2(e,0.))*4.3)+.35*fb((q+vec2(e,0.))*13.)-h0,fb((q+vec2(0.,e))*4.3)+.35*fb((q+vec2(0.,e))*13.)-h0)/e;n=normalize(n-vec3(d.x,0.,d.y)*k*(.025+.17*smoothstep(.02,.35,1.-n.y)));}}n=normalize(n+vec3(g.g-.5,0.,.5-g.b)*1.3+vec3(g2.g-.5,0.,.5-g2.b)*.8);{float l=dot(a,vec3(.35,.45,.2));a=mix(vec3(l),a,.5)*1.04;}al=vec3(1.05,1.05,1.05)*(.93+.12*b1)*(.95+.08*b2);al=mix(al,vec3(.42,.36,.29),smoothstep(.70,.86,b1*.55+b2*.45)*.55);gl=.03;ro=.8;}
  else if(M==14){ // verre armé quadrillé des portes de garage
   vec2 g=vT/vec2(.021,.029);vec2 f=fract(g)-.5;float px=max(fwidth(g.x),fwidth(g.y)),k=1.-smoothstep(.3,1.1,px);vec3 tx=normalize(vec3(fn.z,0.,-fn.x));float st=texture2D(no,vec2(vT.x/.13,vT.y/2.3)).r,s2=texture2D(no,vec2(vT.x/.037,vT.y/1.1)).g,sa=texture2D(no,vT/.35).b;
   n=normalize(fn+(tx*f.x*.9+vec3(0.,f.y*1.1,0.))*k+tx*(st-.5)*.12);float jo=max(smoothstep(.36,.48,abs(f.x)),smoothstep(.36,.48,abs(f.y)))*k;
   al=vC*(.42+.62*st)*(.80+.40*s2);al*=1.-.24*jo;al+=vC*.35*smoothstep(.28,.40,f.y)*(1.-smoothstep(.40,.48,f.y))*k;al*=.85+.3*sa;gl=.20;ro=.25;}
  else if(M==17){if(ete>.5)al=vec3(.075,.115,.030)*(.7+.6*h2(floor(vP.xz*9.)));al*=.85+.3*texture2D(no,vP.xy/.3).r;}
  else if(M==16){ // tôle ondulée en polyester armé, salie par le bas
   float w1=texture2D(no,vec2(vT.x/.9,vT.y/2.7)).r,w2=texture2D(no,vec2(vT.x/.11,vT.y/2.1)).g,w3=texture2D(no,vT/.085).b,w4=texture2D(no,vT.yx/vec2(.031,.027)).r;float bas=1.-smoothstep(.45,1.25,vT.y-floor(vT.y/50.)*50.+0.);
   al*=mix(.56,1.12,smoothstep(-1.,1.,sin(vT.x*82.13)))*vec3(1.,.985,.94);al*=.90+.20*w1;al*=.93+.14*w3;al*=.90+.20*w4;al*=1.-.24*smoothstep(.50,.80,w2);al=mix(al,al*vec3(.62,.60,.42),bas*(.35+.65*w2)*.75);al=mix(al,vec3(.30,.33,.17),smoothstep(.55,.80,w1*.5+w3*.5)*bas*.45);gl=.06;ro=.55;vec2 tr=vec2(w3-.5,w4-.5)*.22;n=normalize(fn+vec3(tr.x,tr.y,0.));a+=SUN*.05*(1.-s);}
  else if(M<6||M==11||M==13||M==15){vec3 q=vec3(vT/sc,float(L)),t=texture(ma,q).rgb;t=t*t*2.5;vec3 g=texture(mn,q).rgb;al*=M==2?max(vec3(.42),1.02+(mix(vec3(dot(t,vec3(.3,.59,.11))),t,.35)*vec3(.99,1.,1.05)-1.05)*1.25):M==15?max(vec3(.45),1.04+(mix(vec3(dot(t,vec3(.3,.59,.11))),t,.35)*vec3(1.,1.01,1.05)-1.10)*1.15):M==13?mix(vec3(1.),t,.85):M==0?mix(vec3(1.),t,.95):M==1?mix(vec3(1.),t,.7):M==5?mix(vec3(1.),t,.75):M==4||M==11?mix(vec3(1.),t,.42):M==3?mix(vec3(1.),t,.8):t;ro=g.r;n=bend(fn,(g.gb*2.-1.)*vec2(1.,-1.),vT,(M==0?1.15:M==2?.85:M==1?.6:M==15?1.05:M==13?1.6:M==4||M==11?1.2:.8)*(1.-smoothstep(25.,90.,dd)));
   // patine : coulures, salissures, bas de mur
   vec2 w=vec2(abs(fn.x)>abs(fn.z)?vP.z+1010.:vP.x-1500.,vP.y-1550.);float d1=fb(w/vec2(2.4,1.3)),d2=fb(w/vec2(.13,1.7)),d3=fb(w/.55);
   if(M<3||M==5||M==15){al*=.90+.22*d1;al*=1.-.30*smoothstep(.42,.98,d2*.62+d3*.38)*(M==1?.45:1.);al=mix(al,al*vec3(.80,.76,.68),smoothstep(.55,.75,d3*.55+d1*.45)*.55);}
   else al*=.88+.24*d3;if(M==3){gl=.05;ro=.55;}
   
  if(M==11){float bas=1.-smoothstep(.0,1.35,vP.y-1550.85);float k=fb(vec2(w.x*62.,w.y*1.5))*.50+fb(vec2(w.x*11.,w.y*.7+5.))*.34+vn(vec2(w.x*2.3,w.y*.6))*.16;float us=smoothstep(.56-.14*bas,.70-.08*bas,k);al=mix(al,vec3(.56,.47,.36)*(.75+.5*d3),us*.72);al*=1.-.30*smoothstep(.55,.75,fb(vec2(w.x*47.+3.,w.y*.9)));}}
  else if(M==10){gl=.05;ro=.7;vec2 g=(texture(mn,vec3(vP.xz/2.1,5.)).gb*2.-1.);float r1=texture2D(no,vP.xz/5.3).r,r2=texture2D(no,vP.xz/1.1).g,rb=.5+.5*cos(vP.z*19.04);float sn=smoothstep(.40,.50,r1*.55+r2*.30+.22-rb*.16)*(1.-ete);al=mix(al*(.8+.3*r2),vec3(.84,.87,.92),sn);n=normalize(fn+vec3(g.x,0.,g.y)*.35*sn);ro=mix(ro,.95,sn);}
  else if(M==7){gl=.10;ro=.5;float r=texture2D(no,vP.xz/.9+vP.y*.7).r;al*=.86+.28*r;al=mix(al,vec3(.16,.085,.05),smoothstep(.66,.80,r*.6+texture2D(no,vP.xy/2.3).g*.4)*.45);}
  if(M==9&&vC.r>.45){vec2 q=vT/vec2(.055,.085);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;float r=length(f*vec2(1.,1.2)),k=1.-smoothstep(.3,1.,fwidth(q.x));al*=mix(1.,.74+.30*smoothstep(.36,.30,abs(r-.20)+.16),k);}
  float nd=max(dot(n,sunD),0.);vec3 c=al*(ciel(a)*(.72+.28*clamp(dot(n,fn),0.,1.)+.10*(n.y-fn.y))+sol(a,s)*nd);
  vec3 H=normalize(V+sunD);float F=pow(1.-max(dot(n,V),0.),5.);float ao=clamp(dot(a,vec3(.8)),.05,1.);if(M!=9)c+=refl(reflect(-V,n))*(gl+(1.-ro)*.5*F)*(1.-ro*.75)*ao*1.6+vec3(1.,.93,.82)*soC(sunD)*pow(max(dot(n,H),0.),mix(120.,14.,ro))*s*step(.001,nd)*(M==7?.55:M==3?.05:.03);
  if(M==14)c=mix(vec3(dot(c,vec3(.3,.59,.11)))*vec3(.98,1.,1.02),c,.35);
  gl_FragColor=vec4(c,1.);
  #include <fog_fragment>
 }`);
 const glass=mk(`varying vec2 vT,vL;varying vec3 vC;varying float vM;void main(){vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,cameraPosition-vP)<0.)fn=-fn;vec3 V=normalize(cameraPosition-vP);vec2 w=(texture2D(no,vP.xy/1.7).rg-.5)*.035;vec3 n=normalize(fn+vec3(w.x,w.y,0.));float F=.05+.95*pow(1.-max(dot(V,n),0.),5.);vec3 r=reflect(-V,n);
  // collines enneigées et ciel d'en face
  vec3 e=refl(r);float hz=.10+.10*texture2D(no,vec2(atan(r.x,r.z)*.6,.3)).r;e=mix(mix(vec3(.62,.68,.80),vec3(.10,.13,.12),smoothstep(.40,.70,texture2D(no,r.xy*.35+.2).g)),e,smoothstep(hz-.01,hz+.01,r.y));float al=clamp(F*1.25+.10,0.,1.);gl_FragColor=vec4(e*F*1.25/al+pow(max(dot(r,sunD),0.),1200.)*vec3(12.,11.,9.),al);
  #include <fog_fragment>
 }`,{transparent:true,depthWrite:false});
 const patine=mk(`varying vec2 vT,vL;varying vec3 vC;varying float vM;void main(){int M=int(vM+.5);vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));vec2 w=vec2(abs(fn.x)>abs(fn.z)?vP.z+1010.:vP.x-1500.,vP.y-1550.);float k=0.,fd=1.-smoothstep(60.,160.,distance(cameraPosition,vP));vec2 u=clamp(vT,0.,1.);float side=smoothstep(0.,.25,u.x)*(1.-smoothstep(.75,1.,u.x));
  float f1=fb(vec2(w.x*17.,w.y*.8)),n1=fb(w*1.9),n2=fb(w*6.+9.),n3=fb(w*23.);
  if(M==18)k=side*pow(u.y,1.25)*smoothstep(.22,.74,f1)*(.7+.3*n2);
  else if(M==19){float x=(u.x-.5)*2.,c=(texture2D(no,vec2(w.y/1.9,.37+floor(w.x*.1)*.13)).r-.5)*1.5+(texture2D(no,vec2(w.y/.37,.71)).g-.5)*.30;float px=max(fwidth(x),.004);k=(1.-smoothstep(px*.6,px*1.6+.004,abs(x-c)))*.75*smoothstep(0.,.12,u.y)*(1.-smoothstep(.85,1.,u.y))*smoothstep(.25,.5,n2);k*=min(1.,.012/px*1.6);}
  else if(M==20)k=pow(u.y,1.6)*smoothstep(.25,.75,f1*.6+n1*.4);
  else {float e=min(min(u.x,1.-u.x),min(u.y,1.-u.y));k=smoothstep(.30,.78,n1*.6+n2*.15+f1*.25+(smoothstep(0.,.28,e)-1.)*.45)*.95;}
  gl_FragColor=vec4(mix(vec3(1.),vC,clamp(k*fd,0.,1.)),1.);
 }`,{transparent:true,depthWrite:false,blending:T.MultiplyBlending,premultipliedAlpha:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const o=J.o,D=im.pp.d,ia=[],ig=[],id=[];let n=J.n,P=new Float32Array(n*12),TU=new Float32Array(n*8),LU=new Float32Array(n*8),co=new Uint8Array(n*16),fx=null;im.pp.d=null;
 {let b=0;const pl=()=>{const lo=b,hi=b+n;b+=2*n;return q=>D[lo+q]|D[hi+q]<<8},ps=Array.from({length:12},pl),ts=Array.from({length:8},pl),rs=Array.from({length:4},pl),cs=b,v=[0,0,0,0,0,0,0,0,0,0,0,0];
  for(let q=0;q<n;q++){for(let k=0;k<12;k++){v[k]=k<3?ps[k](q):ps[k](q)+v[k%3]&65535;P[q*12+k]=v[k]/(J.s||1000)-(J.f||32)+o[k%3]}for(let k=0;k<8;k++){v[k]=k<2?ts[k](q):ts[k](q)+v[k%2]&65535;TU[q*8+k]=v[k]/2000}
   const x=rs[0](q),y=rs[1](q),w=rs[2](q),h=rs[3](q),e=Math.min(.5,w/2),f=Math.min(.5,h/2),x0=(x+e)/J.aw,x1=(x+w-e)/J.aw,y0=(y+f)/J.ah,y1=(y+h-f)/J.ah;LU.set([x0,y0,x1,y0,x1,y1,x0,y1],q*8);
   for(let k=0;k<4;k++)for(let m=0;m<4;m++)co[q*16+k*4+m]=D[cs+m*n+q];const mm=D[cs+3*n+q],c=q*4;if(mm===13){const a=q*12,e=(i,j)=>Math.hypot(P[a+i*3]-P[a+j*3],P[a+i*3+1]-P[a+j*3+1],P[a+i*3+2]-P[a+j*3+2]),l=e(0,1),h=e(1,2),w=Math.min(l,h),k=Math.max(l,h);if(w<.03&&k>.05&&(FE=(FE*16807)%2147483647)/2147483647<(share?.35:.12)&&Math.hypot(P[a]-1497.7,P[a+2]+1006.4)>1.1)U.feu.push([(P[a]+P[a+6])/2,(P[a+1]+P[a+7])/2,(P[a+2]+P[a+8])/2])}}}
 // 1798 (maison ouest) : baies ouvertes ; fx : 1 = fausse vitre vue de loin, 2 = seulement quand l'intérieur est là
 if(!share){const r=retouche(P,TU,LU,co,n);({P,TU,LU,co,n}=r);fx=r.f}const L1=[[],[]],L2=[[],[]];for(let q=0;q<n;q++){const mm=co[q*16+3],c=q*4,f=fx?fx[q]:0;(f?(mm===8?L2:L1)[f-1]:mm>17?id:mm===8?ig:ia).push(c,c+1,c+2,c,c+2,c+3)}
 const A={position:new T.BufferAttribute(P,3),tu:new T.BufferAttribute(TU,2),lu:new T.BufferAttribute(LU,2),co:new T.BufferAttribute(co,4,true)};const vf=[[],[]];for(const[ix,m,k,f]of[[ia,wall,0],[id,patine,1],[ig,glass,2],[L1[0],wall,0,0],[L2[0],glass,2,0],[L1[1],wall,0,1]]){if(!ix.length)continue;const g=new T.BufferGeometry();for(const q in A)g.setAttribute(q,A[q]);g.setIndex(ix);const e=new T.Mesh(g,m);e.renderOrder=k;e.castShadow=!k;if(f!=null){vf[f].push(e);e.visible=!f}G.add(e)}U.vrai=v=>{for(const e of vf[0])e.visible=!v;for(const e of vf[1])e.visible=!!v};
 U.geo={P,co,n,fx};
 // place des Launes : sol d'un seul tenant, matières tracées sur la photo aérienne
 if(J.g.nx){const g=J.g,nx=g.nx,nz=g.nz,gp=new Float32Array(nx*nz*3),gl=new Float32Array(nx*nz*2),gi=new Uint32Array((nx-1)*(nz-1)*6);let k=0;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=g.x0+i*g.st,z=g.z0+j*g.st,q=j*nx+i,e=qe(x,z),r=e<1?surf(x,z):null,b=e<1?(r??hAt(x,z)+qs(x,z)):0;gp.set([x,(e<1?b*(1-e):0)+qy(x,z)*e+.015,z],q*3);gl.set([i/(nx-1),j/(nz-1)],q*2);if(i&&j)gi.set([q-nx-1,q-1,q-nx,q-nx,q-1,q],(k++)*6)}
  U.mk={value:tex(im.qm)};Object.assign(U,UNSOL(),{tr:NEI.tr,uT:NEI.uT});const sol=mk(`uniform sampler2D mk,tG;${TRA}varying vec2 vT,vL;varying vec3 vC;varying float vM;vec2 hh(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
 vec2 cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y)),h=hh(i+o);float d=length(o+h*.9-f);if(d<a){b=a;a=d;id=h.x;}else b=min(b,d);}return vec2(b-a,id);}
 vec3 lay(vec2 u,float l,out vec3 g){g=texture(mn,vec3(u,l)).rgb;vec3 t=texture(ma,vec3(u,l)).rgb;return t*t*2.5;}
 void main(){vec3 V=normalize(cameraPosition-vP);vec2 p=vP.xz;float vy=clamp(vL.y,.002,.998);vec3 L0=texture2D(lg,vL).rgb,m1=texture2D(mk,vec2(vL.x,vy*.5)).rgb,m2=texture2D(mk,vec2(vL.x,vy*.5+.5)).rgb;float s=L0.r;vec3 a=vec3(L0.g*L0.g,(L0.g*L0.g+L0.b*L0.b)*.5,L0.b*L0.b)*1.6*vec3(1.16,1.,.80);
  float D=distance(cameraPosition,vP),fw=1.-smoothstep(10.,45.,D),fm=1.-smoothstep(60.,190.,D);vec3 n0=texture2D(no,p/11.).rgb,n1=texture2D(no,p/3.1).rgb,n2=texture2D(no,p/.83).rgb,n3=texture2D(no,p/.21).rgb;
  vec3 g1,g2;vec3 t1=lay(p/1.45,6.,g1),t2=lay(p/2.3+.37,9.,g2);float rag=((n2.r-.5)*.5+(n3.g-.5)*.35)*fm;
  float noir=smoothstep(.40,.60,m1.r+rag*.25),pave=smoothstep(.4,.6,m2.b+rag*.2),pel=smoothstep(.35,.65,m2.g+rag*.5);
  vec3 sable=mix(vec3(1.),t1,.8*fm)*(.88+.24*n3.r);vec4 gt=texture2D(tG,p/1.5);vec3 n9=texture2D(no,p/29.).rgb;vec3 as=mix(vec3(.112,.108,.100),vec3(.158,.151,.139),clamp(n9.r*.7+n0.g*.4-.05,0.,1.))*mix(1.,.62+.76*gt.a,fm)*mix(1.,mix(.70,1.,smoothstep(.22,.50,gt.b)),fm)*1.04;as*=.94+.12*n1.g;
  vec2 wp=p+(n1.rg-.5)*.6+(n2.rg-.5)*.12;float ck=cell(wp/2.1).x;as*=1.-.55*(1.-smoothstep(0.,.02,ck))*smoothstep(.45,.6,n0.b*.6+n1.b*.4)*fw;as=mix(as,vec3(.60,.595,.575)*(.82+.3*gt.b),smoothstep(.45,.55,m1.g+rag*.025)*mix(.9,smoothstep(.12,.45,gt.b*.7+n2.g*.5),fw*.8));
  vec3 te=mix(vec3(.125,.095,.066),vec3(.170,.142,.092),smoothstep(.38,.62,n2.g*.6+n1.r*.4))*mix(vec3(1.),t2,.8)*(.75+.5*n3.g);vec2 cp=cell(p/.42+3.);vec3 pv=mix(vec3(.30,.255,.20),vec3(.20,.19,.175),cp.y)*(.85+.3*n3.r)*mix(.45,1.,smoothstep(.03,.12,cp.x));
  te=mix(te,mix(vec3(.070,.112,.040),vec3(.112,.135,.052),n1.g)*mix(vec3(1.),t2,.12)*(.62+.42*n2.r+.35*n3.g),ete);vec3 al=mix(mix(te,pv,pave),as,noir);float wet=smoothstep(.25,.75,m2.r)*noir;al*=1.-.38*wet;
  wet*=1.-ete;float nb=(m1.b+rag*.45*noir)*(1.-ete);float ne=smoothstep(.34,.66,nb),fo=smoothstep(.12,.45,nb)*(1.-ne)*noir;al=mix(al,mix(vec3(.30,.31,.33),vec3(.55,.57,.60),n2.g)*(.8+.4*n3.r),fo*.7);
  ne*=1.-pel*(1.-noir)*.9*smoothstep(.40,.62,n2.b*.6+n3.b*.4);
  vec3 sg=texture(mn,vec3(p/1.3,10.)).rgb,s2=texture(mn,vec3(p.yx/6.7+.3,10.)).rgb;float b1=n2.r,sale=noir*smoothstep(.35,.7,n1.g*.6+n2.b*.4);{float l=dot(a,vec3(.35,.45,.2));a=mix(a,mix(vec3(l),a,.42)*1.05,ne);}vec3 sna=mix(vec3(.90,.90,.905)*(.93+.12*b1),vec3(.62,.60,.57)*(.85+.3*n3.r),sale*.55);al=mix(al*mix(vec3(1.15,1.02,.92),vec3(1.45),noir),sna*1.12,ne);
  vec3 g=mix(g2,g1,noir);vec2 gg=mix((g.gb*2.-1.)*1.1+(n3.rg-.5)*.5,-(gt.rg-.5)*vec2(3.,-3.)*fw,noir*(1.-pave))*(1.-wet*.5);vec2 gs=((sg.gb*2.-1.)*.75+(s2.gb*2.-1.)*.9+(n2.rg-.5)*.7+(n1.gb-.5)*.8+(n3.rg-.5)*.2*fw)*(.35+.65*fm);vec4 tz=trace(p,D);gs=gs*(1.-.6*smoothstep(.003,.012,tz.z))+vec2(tz.x,-tz.y)*2.2;gg=mix(gg,gs,ne);al*=mix(vec3(1.),vec3(.72,.82,.94),smoothstep(.01,.10,tz.z)*ne);
  vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(fn.y<0.)fn=-fn;vec3 n=normalize(mix(vec3(0.,1.,0.),fn,.5)+vec3(gg.x,0.,-gg.y)*.5*mix(.55,1.,fm));float nd=max(dot(n,sunD),0.);al*=1.-.40*mou;wet=max(wet,mou*.8);vec3 c=al*(ciel(a)+sol(a,s)*nd);float F=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 H=normalize(V+sunD);c+=refl(reflect(-V,normalize(mix(n,vec3(0.,1.,0.),.75))))*F*wet*(1.-ne)*.15+vec3(1.,.93,.82)*soC(sunD)*pow(max(dot(n,H),0.),mix(18.,60.,wet))*s*mix(.03,.18,wet)*(1.-ne)*noir;
  gl_FragColor=vec4(c,1.);
  #include <fog_fragment>
 }`,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});
  const e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(gp,3));e.setAttribute('lu',new T.BufferAttribute(gl,2));e.setAttribute('tu',new T.BufferAttribute(gl,2));e.setAttribute('co',new T.BufferAttribute(new Uint8Array(nx*nz*4).fill(255),4,true));e.setIndex(new T.BufferAttribute(gi,1));G.add(new T.Mesh(e,sol));return U}
 // cour : enrobé fissuré, plaques humides, restes de neige
 const X=J.g.x,Z=J.g.z;U.geo.cour=(x,z)=>{if(x<=X[0]+1.2||x>=X.at(-1)-1.2||z<=Z[0]||z>=Z.at(-1)-1.2)return null;let i=1,j=1;while(X[i]<x)i++;while(Z[j]<z)j++;const s=(x-X[i-1])/(X[i]-X[i-1]),t=(z-Z[j-1])/(Z[j]-Z[j-1]),y=J.g.y,k=(j-1)*X.length+i-1,m=X.length;return(y[k]*(1-s)+y[k+1]*s)*(1-t)+(y[k+m]*(1-s)+y[k+m+1]*s)*t+.02};
 const nx=X.length,gp=[],gl=[],gi=[];Z.forEach((z,j)=>X.forEach((x,i)=>{const e=Math.min(1,(Z.at(-1)-z)/1.2,(x-X[0])/1.2,(X.at(-1)-x)/1.2),y=J.g.y[j*nx+i];gp.push(x,y+.02-(1-Math.max(0,e))*.12,z);gl.push((x-X[0])/(X.at(-1)-X[0]),(z-Z[0])/(Z.at(-1)-Z[0]));if(i&&j){const k=j*nx+i;gi.push(k-nx-1,k-1,k-nx,k-nx,k-1,k)}}));
 Object.assign(U,{tr:NEI.tr,uT:NEI.uT});const court=mk(`${TRA}varying vec2 vT,vL;varying vec3 vC;varying float vM;vec2 hh(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
 float crack(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y));float d=length(o+hh(i+o)*.9-f);if(d<a){b=a;a=d;}else b=min(b,d);}return b-a;}
 vec3 lay(vec2 u,float l,out vec3 g){g=texture(mn,vec3(u,l)).rgb;vec3 t=texture(ma,vec3(u,l)).rgb;return t*t*2.5;}
 void main(){vec3 V=normalize(cameraPosition-vP);vec2 p=vP.xz;float vy=clamp(vL.y,.004,.996);vec3 L0=texture2D(lg,vec2(vL.x,vy/3.)).rgb,m1=texture2D(lg,vec2(vL.x,(vy+1.)/3.)).rgb,m2=texture2D(lg,vec2(vL.x,(vy+2.)/3.)).rgb;float s=L0.r;vec3 a=vec3(L0.g*L0.g,(L0.g*L0.g+L0.b*L0.b)*.5,L0.b*L0.b)*1.6;
  vec3 n0=texture2D(no,p/11.).rgb,n1=texture2D(no,p/3.1).rgb,n2=texture2D(no,p/.83).rgb,n3=texture2D(no,p/.21).rgb;float fw=1.-smoothstep(10.,45.,distance(cameraPosition,vP));
  vec3 g1,g2,g3;vec3 t1=lay(p/1.45,6.,g1),t2=lay(p/2.3+.37,9.,g2);float rag=(n2.r-.5)*.5+(n3.g-.5)*.35;
  float clair=smoothstep(.42,.58,m1.r+rag*.35),fend=smoothstep(.40,.60,m1.g+rag*.3),grav=smoothstep(.15,.30,m2.b*step(m2.b,.62)+rag*.05),lig=smoothstep(.70,.85,m2.b),herbe=smoothstep(.35,.65,m2.r+rag*.5),neige=smoothstep(.42,.56,m1.b+rag*.30)*(1.-ete);
  // enrobé ancien : grain fin de gravillons, dalle claire et reprises sombres
  vec3 sable=mix(vec3(1.),t1,.75)*(.86+.28*n3.r);vec3 al=mix(vec3(.150,.138,.124)*(.8+.45*n1.g),vec3(.345,.322,.290)*(.88+.22*n1.r),clair)*sable;
  float bord=smoothstep(.02,.30,m1.r)*(1.-smoothstep(.55,.95,m1.r));al*=1.-.42*bord*smoothstep(.35,.6,n2.g);
  al=mix(al,al*vec3(.60,.55,.48),smoothstep(.60,.74,n0.g*.35+n1.b*.45+n2.b*.2)*.7);
  vec2 wp=p+(n1.rg-.5)*.6+(n2.rg-.5)*.12;float ck=crack(wp/.95),c2=crack(wp/.36+7.);float C=(1.-smoothstep(.01,.13,c2))*fend;al=mix(al,vec3(.30,.285,.262)*sable,fend*.75);al=mix(al,vec3(.075,.062,.05),C*fw*.8);
  float fine=(1.-smoothstep(.0,.018,ck))*smoothstep(.50,.62,n0.r*.6+n1.b*.4);al*=1.-.55*fine*fw*(1.-fend);
  {vec3 gq,t3=lay(p/.62+.2,6.,gq);al=mix(al,mix(vec3(.125,.108,.088),vec3(.24,.22,.19),smoothstep(.38,.62,n1.g*.5+n2.b*.5))*mix(vec3(1.),t3,1.35),grav);}
  float wet=smoothstep(.12,.5,m2.g*step(.02,m2.g))*(1.-herbe);float rouil=smoothstep(.62,.85,m2.g+rag*.3);al*=1.-.34*wet*(1.-rouil);al=mix(al,vec3(.27,.145,.062)*(.5+n3.r),rouil*.75*smoothstep(.35,.55,n2.b*.5+n3.b*.5));
  {float rt=smoothstep(-1007.0,-1006.5,p.y+.035*(p.x-1504.)+(n2.r-.5)*.3)*smoothstep(1498.4,1499.2,p.x)*(1.-smoothstep(.2,.5,m1.r));al=mix(al,mix(vec3(.135,.122,.104),vec3(.215,.196,.168),clamp(n1.r*.6+n2.g*.5-.05,0.,1.))*sable*vec3(.60,.61,.66),rt);}
  al=mix(al,vec3(.60,.60,.58)*sable,lig*.85);
  // terre, herbe rase et feuilles mortes du talus
  vec3 te=mix(vec3(.150,.105,.062),vec3(.205,.175,.080),smoothstep(.38,.62,n2.g*.6+n1.r*.4))*mix(vec3(1.),t2,.85)*(.75+.5*n3.g);te=mix(vec3(dot(te,vec3(.33))),te,.72)*vec3(1.05,.94,.85);te=mix(te,vec3(.10,.115,.052)*mix(vec3(1.),t2,.6),smoothstep(.55,.70,n1.g*.5+n2.r*.5)*.6);te=mix(te,mix(vec3(.070,.112,.040),vec3(.112,.135,.052),n1.g)*mix(vec3(1.),t2,.15)*(.62+.42*n2.r+.35*n3.g),ete);al=mix(al,te,herbe);
  {float r=distance(p,vec2(1504.72,-1008.12));float m=1.-smoothstep(.315,.325,r);vec2 q=p-vec2(1504.72,-1008.12);float st=smoothstep(.35,.5,fract(q.y*14.+.55*sin(q.x*17.)));al=mix(al,mix(vec3(.125,.080,.058),vec3(.24,.165,.125),st)*(.8+.4*n3.r),m);al*=1.-.65*(smoothstep(.30,.32,r)-smoothstep(.335,.36,r));}
  vec3 sg=texture(mn,vec3(p/1.3,10.)).rgb;float ne2=smoothstep(.55,.85,m1.b+rag*.3)*(1.-ete);vec3 sna=vec3(.86,.875,.90)*(.92+.13*n2.r);al=mix(al,mix(al*.55,sna,.35+.65*ne2),neige);
  vec3 g=mix(g1,g2,herbe);vec2 gg=(g.gb*2.-1.)*(1.-wet*.5)*mix(1.,1.7,herbe);gg+=(n3.rg-.5)*.5*(1.-neige);gg=mix(gg,(sg.gb*2.-1.)*1.2+(n2.rg-.5)*1.1,neige);{vec4 tz=trace(p,distance(cameraPosition,vP));gg+=vec2(tz.x,-tz.y)*2.2*neige;al*=mix(vec3(1.),vec3(.72,.82,.94),smoothstep(.01,.10,tz.z)*neige);}
  a*=vec3(1.16,1.,.80);al*=mix(vec3(1.50,1.44,1.37),vec3(1.15),max(herbe,neige*.0));al=mix(al,sna*1.25,neige*(.4+.6*ne2));vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(fn.y<0.)fn=-fn;vec3 n=normalize(mix(vec3(0.,1.,0.),fn,.4)+vec3(gg.x,0.,-gg.y)*.5);float nd=max(dot(n,sunD),0.);al*=1.-.40*mou;wet=max(wet,mou*.8);vec3 c=al*(ciel(a)+sol(a,s)*nd);float F=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 H=normalize(V+sunD);c+=refl(reflect(-V,normalize(mix(n,vec3(0.,1.,0.),.7))))*F*wet*(1.-neige)*.16+vec3(1.,.93,.82)*soC(sunD)*pow(max(dot(n,H),0.),mix(18.,50.,wet))*s*mix(.03,.16,wet)*(1.-neige)*(1.-herbe);
  gl_FragColor=vec4(c,1.);
  #include <fog_fragment>
 }`,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});
 {const g=new T.BufferGeometry(),n=gp.length/3;g.setAttribute('position',new T.Float32BufferAttribute(gp,3));g.setAttribute('lu',new T.Float32BufferAttribute(gl,2));g.setAttribute('tu',new T.Float32BufferAttribute(gl,2));g.setAttribute('co',new T.BufferAttribute(new Uint8Array(n*4).fill(255),4,true));g.setIndex(gi);G.add(new T.Mesh(g,court))}
 // panneaux de signalisation, à l'entrée du virage
 {const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');g.lineJoin='round';const tri=(r,f)=>{g.beginPath();for(let i=0;i<3;i++){const a=-Math.PI/2+i*2.0944;g.lineTo(256+Math.cos(a)*r,270+Math.sin(a)*r)}g.closePath();g.fillStyle=g.strokeStyle=f;g.lineWidth=44;g.stroke();g.fill()};tri(214,'#e9e9e4');tri(196,'#b5202a');tri(128,'#eceae2');g.fillStyle='#15171a';g.beginPath();g.moveTo(170,342);g.quadraticCurveTo(256,240,342,342);g.fill();g.fillStyle='#e8e7e0';g.fillRect(76,440,360,104);g.fillStyle='#15171a';g.font='700 74px Barlow,Arial,sans-serif';g.textAlign='center';g.fillText('↑ 500 m ↑',256,518);
  g.beginPath();g.arc(256,790,214,0,7);g.fillStyle='#e9e9e4';g.fill();g.beginPath();g.arc(256,790,204,0,7);g.fillStyle='#b5202a';g.fill();g.beginPath();g.arc(256,790,150,0,7);g.fillStyle='#eceae2';g.fill();g.fillStyle='#15171a';g.font='700 206px Barlow,Arial,sans-serif';g.fillText('30',256,864);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const x=1497.7,z=-1006.42,y=1550.16,m=new T.Mesh(new T.PlaneGeometry(.78,1.56),new T.MeshLambertMaterial({map:t,alphaTest:.5,side:T.DoubleSide}));m.position.set(x+.035,y+3.02,z+.015);m.rotation.y=1.0;const k=new T.Mesh(new T.CylinderGeometry(.03,.03,3.86,10),new T.MeshLambertMaterial({color:'#8c9294'}));k.position.set(x,y+1.88,z);m.castShadow=k.castShadow=true;G.add(m,k)}return U}
