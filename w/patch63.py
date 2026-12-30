# neige du terrain, l'hiver : relief calculé (ondes du vent, grain, velours, neige piétinée), lumière d'ombre peu saturée, passages des bourgs, congères
def R(p,*l):
    s=open(p,encoding='utf8').read()
    for a,b in l:
        assert s.count(a)==1,(p,s.count(a),a[:110]);s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)

# tuiles de neige calculées au démarrage (neige.js) : deux couches de plus dans la planche, et le masque des passages à la place de l'ancienne tuile de pas
R('v8/app.js',
 ("import{makeNeige}from'./neige.js'","import{PLG}from'./place_sol.js';import{makeNeige,tuilesNeige,passages,usure}from'./neige.js'"),
 ("const t=new T.DataArrayTexture(IMG.nn.px||new Uint8Array(g.getImageData(0,0,S,S*n).data.buffer),S,S,n);","const t=new T.DataArrayTexture(((a,b)=>(b.set(a),b))(IMG.nn.px||new Uint8Array(g.getImageData(0,0,S,S*n).data.buffer),new Uint8Array(S*S*4*(n+2))),S,S,n+2);"),
 ("document.body.prepend(ren.domElement);\n","document.body.prepend(ren.domElement);const TUN=tuilesNeige(ren.getContext()),PASM_=passages();\n"),
 ("const sc=new T.Scene();sc.fog=","{const S=mobile?512:1024,X=solsTex(ren,mobile);TUN(S,(l,d)=>LYR.mn.value.image.data.set(d,l*S*S*4));ren.resetState();X.pas.dispose();X.pas=PASM_.tex;O.pas_=PASM_.dessine({LA,sd:(x,z)=>RF.q(x,z).sd,O,chem:pistesDonnees(),places:[PLG]});LYR.uWH={value:new T.Vector2(W,H)};LYR.uUs={get value(){try{return usure(O.heure)}catch{return .5}}}}const sc=new T.Scene();sc.fog="))

N='v8/gfx.js'
R(N,
 ("export const NEIGE=`uniform sampler2D tP;uniform vec3 uVi[4];vec2 gO,gP,gE;","export const NEIGE=`uniform sampler2D tP;uniform float uUs;float gFo=0.,gIc=0.;uniform vec3 uVi[4];vec2 gO,gP,gE;"),
 # lumière du ciel : la neige renvoie aussi le blanc d'alentour, son ombre est bleutée mais claire, et plus vive du côté du soleil : le relief se lit à l'ombre
 ("vec3 h33(vec2 p){","""vec3 cielN(vec3 I,vec3 W_,vec3 S){float l=dot(I,vec3(.2126,.7152,.0722)),j=smoothstep(-.02,.12,S.y);vec2 h=S.xz/max(length(S.xz),.05);vec3 c=mix(I,mix(vec3(l)*vec3(.92,1.,1.13),I,.36),j);return c*(1.+j*(.42+clamp(dot(W_.xz,h)*.45+dot(gO,h)*1.7,-.62,.62)));}
vec3 glaceN(vec3 V,vec3 H,float nv,float L,float j){return gIc<.01?vec3(0.):gIc*(vec3(.42,.54,.74)*j*(.05+.6*pow(1.-nv,4.))+vec3(1.,.93,.82)*L*pow(max(dot(gW,H),0.),180.)*1.8);}
// masque des passages dans les bourgs (neige.js) : r neige tassée, g près d'un mur ; un point tous les mètres, bords cassés par le bruit
vec4 passe(vec2 p){vec2 q;if(p.x<-500.){q=p+vec2(2060.,2220.);if(q.x<2.||q.y<2.||q.x>1318.||q.y>1534.)return vec4(0.);}else if(p.x>2200.){q=p+vec2(-2740.,1780.);if(q.x<2.||q.y<2.||q.x>598.||q.y>638.)return vec4(0.);q.x+=1320.;}else{q=p+vec2(-960.,1290.);if(q.x<2.||q.y<2.||q.x>898.||q.y>894.)return vec4(0.);q+=vec2(1320.,640.);}const vec2 k=1./vec2(2304.,1536.);return textureGrad(tP,q*k,gx1*k,gx2*k);}
vec3 h33(vec2 p){"""),
 # velours : sillons de 4,6 cm, bandes de 5,4 m
 ("vec3 c=nr(4.,pd,dr,p,1.28),k=nr(3.,pd,dr,p,3.3);float b=dot(p,pd)/5.4,f=fract(b)-.5,j=exp(-pow(f*5.4/.12,2.))*(1.-smoothstep(.03,.14,max(length(gx1),length(gx2))));vec3 v=mix(vec3(c.rg*.60,c.b),vec3(k.rg*1.25,.4+.6*k.b),use);v.rg+=pd*(-f*5.4/.10)*j*.55*(1.-use*.6);v.rg+=pd*(h33(vec2(floor(b),3.)).x-.5)*.016;return v;}",
  "float al=dot(p,dr),pp=max(length(gx1),length(gx2)),b=dot(p,pd)/5.4+.016*sin(al*.31)+.007*sin(al*1.3+an*9.),i=floor(b),f=(fract(b+.5)-.5)*5.4;vec3 r=h33(vec2(i,3.+floor(an*20.))),c=nr(4.,pd,dr,p+pd*r.x*.9+dr*r.y*5.,1.28),k=nr(3.,pd,dr,p,3.3);float j=exp(-f*f/.012)*(.35+.65*smoothstep(-.6,.8,sin(al*2.3+r.x*9.)+sin(al*.9)))*(1.-smoothstep(.03,.14,pp));vec3 v=mix(vec3(c.rg*.56,.35+.65*c.b),vec3(k.rg*.95,.4+.6*k.b),use);v.rg+=pd*(f/.077)*j*.42*(1.-use*.6);v.rg+=pd*(r.z-.5)*.045*(1.-smoothstep(1.2,4.,pp));v.b+=(r.y-.5)*.22*(1.-.6*use)*(1.-smoothstep(1.2,4.,pp));return v;}"),
 # hors-piste
 ("""if(pou>.01){vec3 a=nn(0.,p,2.3),b=nn(0.,p.yx+vec2(3.1,1.7),9.1),c=nn(1.,p,17.),d=nn(1.,vec2(p.x*.82+p.y*.57,p.y*.82-p.x*.57),71.);vec2 o=a.rg*.80+b.gr*.62+c.rg*(.35+1.1*n1.r)+vec2(d.r*.82-d.g*.57,d.r*.57+d.g*.82)*1.05;cav=mix(cav,.90+.13*a.b,pou);""",
  """if(pou>.01){float px=max(length(gx1),length(gx2));vec3 a=vec3(0.,0.,.35),b=vec3(0.,0.,.5),c=vec3(0.),d=nr(1.,vec2(-.31,.95),vec2(-.95,-.31),p+37.,181.);/* chaque échelle n'est lue que là où elle se voit */if(px<.8)a=mix(nn(6.,p.yx,2.2),a,smoothstep(.45,.8,px));if(px<5.)b=mix(nr(1.,vec2(.93,.37),vec2(-.37,.93),p,13.7),b,smoothstep(3.,5.,px));if(px<17.)c=nr(1.,vec2(.77,.64),vec2(-.64,.77),p,47.)*(1.-smoothstep(10.,17.,px));float wa=smoothstep(.34,.62,n1.r*.45+n2.g*.55);
  vec2 o=a.gr*.55+b.rg*mix(.16,.50,wa)+c.rg*.40+d.rg*.34;cav=mix(cav,.955+.07*(a.b-.35)+.05*(b.b-.5),pou);
  // sous les arbres : neige tombée des branches, trous de gouttes, aiguilles
  if(gFo>.05&&dd<160.){vec3 k=nn(2.,p,2.7);float f=gFo*smoothstep(.36,.60,n2.r*.6+n2.g*.4)*(1.-smoothstep(90.,160.,dd));o+=k.rg*.42*f;cav*=mix(1.,.86+.16*k.b,f*pou);}"""),
 ("o=o*(1.-.25*tk)+k.rg*tk*.95;cav*=mix(1.,.78+.30*k.b,tk*pou);}","o=o*(1.-.25*tk)+k.rg*tk*.55;cav*=mix(1.,.88+.16*k.b,tk*pou);}"),
 # deux orientations voisines de la dameuse se recouvrent par un bord franc, jamais en fondu ; usure selon l'heure
 ("w=smoothstep(.32,.68,u-i),us=smoothstep(.36,.66,n1.r*.45+n2.g*.30+n1.b*.25)*.92;","w=smoothstep(.485,.515,u-i+(n2.b-.5)*.5+(n1.b-.5)*.4),us=smoothstep(.70-.42*uUs,.84-.42*uUs,n1.r*.40+n2.g*.35+n1.b*.25)*.94;"),
)
# bourgs : passages à pied
s=open(N,encoding='utf8').read();a=s.index("if(pou>.01&&dd<120.){float vi=0.;for(int i=0;i<4;i++)vi=max(vi,");b=s.index("\n // neige retournée",a)
s=s[:a]+"""if(dd<420.){vec4 M=passe(p);if(M.r+M.g>.02){float t=M.r+(n2.g-.5)*.34+(b7(p)-.5)*.30,k=smoothstep(.36,.60,t)*(1.-dans)*smoothstep(.02,.12,M.r);
  if(k>.004){float s2=smoothstep(.45,.55,n2.r+(b7(p.yx)-.5)*.3);vec3 a=vec3(0.);if(s2<1.)a=nn(7.,p,5.6)*(1.-s2);if(s2>0.)a+=nr(7.,vec2(.6,.8),vec2(-.8,.6),p+2.3,5.6)*s2;float q=1.-smoothstep(60.,150.,dd);
   if(k<.97&&dd<60.){vec2 g=vec2(passe(p+vec2(.7,0.)).r,passe(p+vec2(0.,.7)).r)-M.r;gO+=g/.7*k*(1.-k)*4.*.55*q;}
   float gl=smoothstep(.60,.70,n2.b*.55+n1.g*.25+b7(p+9.)*.22)*k;gO=mix(gO,a.rg*.55*q,k)*(1.-.88*gl);cav*=mix(1.,.80+.17*a.b,k)*(1.-.13*gl);gIc=gl;gDa*=1.-k;}
  // sous les bords de toit : neige tombée, en paquets
  float to=smoothstep(.42,.66,M.g*.85+(n2.b-.5)*.5+(b7(p*1.7)-.5)*.5)*(1.-k)*(1.-dans);if(to>.01){vec3 a=nn(2.,p,1.5),b=nn(2.,p.yx,.55);gO=mix(gO,gO*.5+a.rg*.62+b.rg*.30,to);cav*=mix(1.,.84+.20*a.b,to);}}}"""+s[b:]
a="vec4 passe(vec2 p){";assert s.count(a)==1
s=s.replace(a,"float b7(vec2 p){vec2 q=p/2.9;return textureGrad(no,q,gx1/2.9,gx2/2.9).g;}\n"+a)
open(N,'w',encoding='utf8').write(s)

R(N,
 # lumière commune : ombre claire et peu saturée, lueur sous la surface au soleil rasant
 ("reflectedLight.directDiffuse=d1;outgoingLight-=reflectedLight.indirectDiffuse*(1.-gAo)*kn;\n","reflectedLight.directDiffuse=d1;outgoingLight+=(cielN(reflectedLight.indirectDiffuse,gW,sunD)*gAo-reflectedLight.indirectDiffuse)*kn;\n"),
 ("if(ete<.5){float kn=${k};vec3 d0=","if(ete<.5){float kn=${k};\n #ifdef USE_COLOR\n {vec3 vc=max(vColor,vec3(.05));float vl=dot(vc,vec3(.3,.59,.11));vc=mix(vec3(1.),mix(vec3(vl),vec3(1.),.75)/vc,kn);reflectedLight.directDiffuse*=vc;reflectedLight.indirectDiffuse*=vc;outgoingLight*=vc;}\n #endif\n vec3 d0="),
 ("outgoingLight+=vec3(.16,.27,.44)*smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh*.34*kn*smoothstep(0.,.12,L+.02);","outgoingLight+=vec3(.25,.29,.35)*smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh*.34*kn*smoothstep(0.,.12,L+.02);outgoingLight+=glaceN(V,H,nv,L,smoothstep(-.02,.12,sunD.y))*kn;"),
 ("reflectedLight.directDiffuse=d1;outgoingLight-=reflectedLight.indirectDiffuse*(1.-gAo);}","reflectedLight.directDiffuse=d1;outgoingLight+=mix(cielN(reflectedLight.indirectDiffuse,gW,sunD),reflectedLight.indirectDiffuse,gRock)*gAo-reflectedLight.indirectDiffuse;}"),
 ("outgoingLight+=vec3(.16,.27,.44)*tr_*.34*(1.-gRock)*(1.-uPh)*smoothstep(0.,.12,L+.02);","outgoingLight+=vec3(.25,.29,.35)*tr_*.34*(1.-gRock)*(1.-uPh)*smoothstep(0.,.12,L+.02);outgoingLight+=glaceN(V,H,nv,L,smoothstep(-.02,.12,sunD.y))*(1.-uPh);"),
 # bourgs : sol plat entièrement enneigé (il était mêlé au goudron, d'où une neige grise)
 ("ed+=vi*mix(.12,.62,flt);","ed+=vi*mix(.12,1.,flt);"),
 ("uniform sampler2D rl,tr,ph,v0,v1,v2;uniform vec4 uT;","uniform sampler2D rl,tr,ph,v0,v1,v2;uniform vec2 uWH;uniform vec4 uT;"),
 # terrain : teinte bleue des sommets retirée de la neige ; bourrelet au bord des pistes
 ("if(ete<.5){neigeSol(vP.xz,dd,da,n1,n2,normalize(vN2));diffuseColor.rgb*=mix(gCav,vec3(1.),gRock);}",
  """if(ete<.5){gFo=1.-smoothstep(.030,.085,dot(gPh,vec3(.3,.6,.1)));neigeSol(vP.xz,dd,da,n1,n2,normalize(vN2));
  {float t=(da.r-.5+(n2.r-.5)*.25)/.15;if(abs(t)<2.2&&dd<700.){vec2 e=1./vec2(textureSize(dt,0)),g=vec2(texture2D(dt,vMapUv+vec2(e.x,0.)).r-texture2D(dt,vMapUv-vec2(e.x,0.)).r,texture2D(dt,vMapUv-vec2(0.,e.y)).r-texture2D(dt,vMapUv+vec2(0.,e.y)).r)/(2.*uWH*e);gO+=.17*exp(-t*t)*2.*t/.15*g;}}
  vec3 vc=max(vColor,vec3(.05));float vl=dot(vc,vec3(.3,.59,.11));diffuseColor.rgb*=mix(gCav*mix(vec3(vl),vec3(1.),.75)/vc,vec3(1.),gRock);}"""),
)

# congères : bourrelet du chasse-neige
p='v8/roadmesh.js';s=open(p,encoding='utf8').read()
a=s.index("const n=Math.max(2,Math.round(len/SP));let k=0,pr=null;\n");b=s.index("pr={tk,b,s:st5,nn,y}}}\n",a)+len("pr={tk,b,s:st5,nn,y}}}\n")
s=s[:a]+"""CONG.push([p,L,len])}
 // bourrelet du chasse-neige : pied irrégulier hors de la chaussée, crête bosselée, blocs ; ouvert devant les portes, garages, chemins et passages, contenu par les murets et glissières
 const CG={},congeres=segs=>{const K=(x,z)=>Math.floor(x/6)*9999+Math.floor(z/6),MU=new Map(),OU=new Map(),met=(M,x,z,o)=>{const k=K(x,z);let l=M.get(k);if(!l)M.set(k,l=[]);if(l.at(-1)!==o)l.push(o)},pres=(M,x,z,f)=>{for(let i=-6;i<7;i+=6)for(let j=-6;j<7;j+=6)for(const o of M.get(K(x+i,z+j))||[])f(o)};
  for(const r of segs){const n=Math.ceil(Math.hypot(r[2]-r[0],r[3]-r[1])/4)||1;for(let i=0;i<=n;i++)met(MU,r[0]+(r[2]-r[0])*i/n,r[1]+(r[3]-r[1])*i/n,r)}
  for(const f of[...O.pas_?.fins||[],...MOB.pa.map(c=>[c[0],c[1],4.6]),...ZEBRES.flatMap(c=>[[c[0],c[1],2.4],[c[2],c[3],2.4]])])met(OU,f[0],f[1],f);
  CG.OU=OU;CG.pres=pres;let gr=11;const al=()=>(gr=gr*16807%2147483647)/2147483647;let nb=0;
  // bloc de neige : cinq points en bas, quatre en haut, à demi enfoncé
  const TB=[0,1,5,1,2,6,2,3,7,3,4,8,4,0,8,1,6,5,2,7,6,3,8,7,0,5,8,5,6,7,5,7,8],bloc=(tk,X,Y,Z,r,di)=>{const t=bt.get(tk);if(!t)return;const b=t.pos.length/3,a0=al()*6.28,ex=.7+al()*.7,ez=.7+al()*.7,h=r*(.45+.6*al()),tx=(al()-.5)*.6,tz=(al()-.5)*.6,c=shade(litAt(X,Z));for(let j=0;j<9;j++){const B=j<5,u=a0+(B?j/5:(j-5)/4+.1)*6.283,q=r*(B?1:.64)*(.76+.48*al()),cx=Math.cos(u),cz=Math.sin(u),px=cx*q*ex,pz=cz*q*ez,n=B?[cx*.92,.39,cz*.92]:[cx*.55,.84,cz*.55];t.pos.push(X+px,Y+(B?-r*.45:h*.8+px*tx+pz*tz),Z+pz);t.nor.push(...n);t.col.push(...c);t.aR.push(B?di:di*.45,.5,1,0)}for(const i of TB)t.idx.push(b+i);nb++};
  const pose=CG.pose=R=>{if(R.length<2)return;const Q=R[0].s.length-1,N=R.map((r,i)=>{const a=R[Math.max(0,i-1)].s,b=R[Math.min(R.length-1,i+1)].s,s=r.s;return s.map((c,m)=>{const e=s[Math.max(0,m-1)],f=s[Math.min(Q,m+1)],ax=b[m][0]-a[m][0],ay=b[m][1]-a[m][1],az=b[m][2]-a[m][2],bx=f[0]-e[0],by=f[1]-e[1],bz=f[2]-e[2];let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;const l=(Math.hypot(x,y,z)||1)*(y<0?-1:1);return[x/l,y/l,z/l]})});let pb=-1;
   R.forEach((r,i)=>{if(i&&R[i-1].tk!==r.tk)pb=add(r.tk,R[i-1].s,N[i-1]);const b=add(r.tk,r.s,N[i]);if(i){const t=bt.get(r.tk);for(let m=0;m<Q;m++){const a=pb+m,c=b+m;t.idx.push(a,c,a+1,a+1,c,c+1)}
     if(!mobile&&r.h>.16&&al()<(r.v?.36:.07))for(let q=al()<.25?2:1;q--;){const f=al(),m=f<.3?0:f<.5?1:f<.8?2:3,e=al(),A=r.s[m],B=r.s[m+1],R0=(.07+.20*al()*al())*(.6+r.h*.7),D0=m?0:R0*1.35;/* au pied : jamais sur la chaussée */bloc(r.tk,A[0]+(B[0]-A[0])*e+(al()-.5)*.3*r.g[1]+r.g[0]*D0,A[1]+(B[1]-A[1])*e+D0*.3,A[2]+(B[2]-A[2])*e-(al()-.5)*.3*r.g[0]+r.g[1]*D0,R0,A[3]*.8)}}pb=b})};
  for(const[p,L,len]of CONG){let k=0,R=[];const fin=()=>{pose(R);R=[]};
   for(let d=0,pas=2.1,f_=0;!f_;d+=pas){if(d>=len){d=len;f_=1}while(k<p.length-2&&L[k+1]<d)k++;const f=(d-L[k])/Math.max(1e-6,L[k+1]-L[k]),A=p[k],B=p[k+1];let x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f;const g=grad(x,z),r=q(x,z),w=r.w,lot=w<1,v=inV(x,z);pas=mobile?3.6:v?1:2.1;if(surPlace(x,z)){fin();continue}let ru=0;if(RUE.rue(x+g[0]*.5,z+g[1]*.5,.1)!=null){for(let t=.8,l=null;t<4.4;t+=.3){const e=RUE.rue(x+g[0]*t,z+g[1]*t,.1);if(e==null){ru=t;if(l!=null)y=l;break}l=e}if(!ru||surPlace(x+g[0]*ru,z+g[1]*ru)){fin();continue}x+=g[0]*ru;z+=g[1]*ru}if(R.length&&Math.hypot(R.at(-1).x-x,R.at(-1).z-z)>pas*2.2)fin();
    let h=(ru?.42:lot?.80:w>2.4?.68:.46)*(.45+.8*vn(x/6.5,z/6.5,1)+.30*vn(x/2.6,z/2.6,2)+.34*vn(x/.9,z/.9,5))*(v?.74:.92),wd=1;const D=bd(x+g[0]*1.3,z+g[1]*1.3),dG=bd(x+g[0]*4,z+g[1]*4);
    if(ru)wd=.7;if(D<1.7){const u=Math.max(0,(D-.3)/1.4);h*=u;wd=.25+.75*u}else if(dG<4.5){const u=Math.max(0,Math.min(1,(vn(x/5,z/5,7)-.52)/.24));h*=1-.88*u*u*(3-2*u)}
    // jamais sur une autre chaussée : la place libre jusqu'au goudron d'en face
    if(ru||lot||v||r.j>0)for(let t=.5;t<3.3;t+=.55)if(q(x+g[0]*t,z+g[1]*t).sd<.12){wd=Math.min(wd,(t-.5)/3.1);h*=Math.min(1,Math.max(0,t-.5)/1.5);break}
    if(x>1487.5&&x<1518&&z<-1002.6&&z>-1011)h=0;const pl=pk.get(pkey(x,z));if(pl&&pl.some(c=>Math.hypot(c[0]-x-g[0]*1.1,c[1]-z-g[1]*1.1)<3.2))h=.03;
    pres(OU,x,z,c=>{const u=Math.max(0,Math.min(1,(Math.hypot(c[0]-x,c[1]-z)-c[2]/2-.35)/.9));h*=u*u*(3-2*u)});
    pres(MU,x,z,s=>{const ex=s[2]-s[0],ez=s[3]-s[1],a=s[0]-x,b=s[1]-z,D_=ex*g[1]-g[0]*ez;if(Math.abs(D_)<1e-6)return;const t=(ex*b-a*ez)/D_,u=(g[0]*b-g[1]*a)/D_;if(t>-.2&&t<2.9&&u>-.1&&u<1.1){wd=Math.min(wd,Math.max(.12,(t-.05)/2.8));h=Math.min(h,Math.max(.08,(s[4]+s[5]-y)*.8))}});
    if(R.length&&Math.abs(R.at(-1).y-y)>.5)fin();
    const plat=h<.05,j0=.03+.26*vn(x/1.1,z/1.1,9),cr=.85+.35*vn(x/2.1,z/2.1,11),O6=[[0,.012,1],[.13,h*.56,.8],[.42,h*.98,.36],[.95,h*.92,.08],[1.55,h*.50,0],[2.25,h*.15+.015,0],[3.1,-1,0]];
    const s=O6.map(([o,u,dirt],m)=>{const O_=j0+o*wd*cr,X=x+g[0]*O_,Z=z+g[1]*O_,T_=hAt(X,Z),bo=m>0&&m<4?(vn(X/.55,Z/.55,3)-.5)*.42*h:0,Y=u<-.5?Math.min(y+.35,T_-.05):o>1.2?Math.min(y+h+.15,Math.max(T_+.02+u*.5,y-.10+u*.9+bo)):y+u+bo;return[X,Y,Z,dirt*(ru?.35:w>1.9||lot?1:.6),u<-.5?-.2:m?Math.max(0,Y-Math.max(T_,y-.05)):.0]});
    const o={s,x,z,y,h,g,v,tk:Math.floor((z+H/2)/384)*99+Math.floor((x+W/2)/384)};if(plat){if(R.length)R.push(o);fin();continue}R.push(o)}fin()}
  console.log('congères : blocs',nb,'sommets',[...bt.values()].reduce((a,t)=>a+t.pos.length/3,0))};
 // pied des murs : la neige s'entasse au nord, s'amincit contre les murs au soleil, s'ouvre devant les portes ; appelé une fois les maisons construites (b.W : murs)
 const pieds=LA=>{if(mobile||!CG.pose||!O.pas_)return;const dans=O.pas_.dans;let km=0;for(const b of Object.values(LA)){const w=b&&b.W;if(!w||b.te||b.ru||b.se||!inV(w[0][0],w[0][1]))continue;const n=w.length;
   for(let i=0;i<n;i++){const a=w[i],c=w[(i+1)%n],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<.8)continue;const ux=(c[0]-a[0])/l,uz=(c[1]-a[1])/l,ox=uz,oz=-ux,no=Math.max(0,Math.min(1,.5-.75*oz)),av=(b.i&&b.i[i]||0)+1.1;let R=[];const fin=()=>{CG.pose(R);R=[]};km+=l/1000;
    for(let t=0,f_=0;!f_;t+=.95){if(t>=l){t=l;f_=1}const x=a[0]+ux*t,z=a[1]+uz*t;if(dans(x+ox*av,z+oz*av)||q(x+ox*.45,z+oz*.45).sd<.1||RUE.rue(x+ox*.4,z+oz*.4,.1)!=null||surPlace(x,z)){fin();continue}
     const v=vn(x/1.7,z/1.7,21),v2=vn(x/.6,z/.6,22);let h=(.045+.30*no)*(.35+1.1*v+.35*v2),L_=.20+.62*no+.25*v;CG.pres(CG.OU,x+ox*.4,z+oz*.4,c=>{const u=Math.max(0,Math.min(1,(Math.hypot(c[0]-x-ox*.4,c[1]-z-oz*.4)-c[2]/2)/.8));h*=u*u*(3-2*u)});
     const s=[[-.07,h,1],[.26,h*.70,1],[.62,h*.24,1],[1,-.05,0]].map(([o,u,g])=>{const X=x+ox*(o<0?o:o*L_),Z=z+oz*(o<0?o:o*L_);return[X,hAt(X+(o<0?ox*.2:0),Z+(o<0?oz*.2:0))+u,Z,0,g?Math.max(0,u):-.05]});if(R.length&&Math.abs(R.at(-1).s[1][1]-s[1][1])>.6)fin();const o={s,x,z,y:s[0][1],h:0,g:[ox,oz],v:1,tk:Math.floor((z+H/2)/384)*99+Math.floor((x+W/2)/384)};if(h<.012){if(R.length)R.push(o);fin();continue}R.push(o)}fin()}}
  for(const t of bt.values())G.hiver.push(mesh(t,M.bank));console.log('pieds de murs km',+km.toFixed(1),'sommets',[...bt.values()].reduce((a,t)=>a+t.pos.length/3,0));bt.clear();O.pas_=null};
"""+s[b:]
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
r("const done=new Set(),bt=new Map(),","const CONG=[],done=new Set(),bt=new Map(),")
r("t.aR.push(c[3],0,0,0)});return b}","t.aR.push(c[3],c[4],0,0)});return b}")
r(" for(const t of bt.values())G.hiver.push(mesh(t,M.bank));for(const t of at.values())"," for(const t of at.values())")
r("signaux({O,G,q,hAt,bd,RUE,inV,paintG,merge:mergeGeometries});\n","signaux({O,G,q,hAt,bd,RUE,inV,paintG,merge:mergeGeometries});congeres(segs);for(const t of bt.values())G.hiver.push(mesh(t,M.bank));\n")
a=s.index(" float dd=length(vViewPosition);vec3 n2=texture2D(no,vP.xz/5.1).rgb,n3=texture2D(no,vP.xz/.9+vP.y*.7).rgb;");b=s.index("`)\n  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n gW=normalize(Nb",a)
s=s[:a]+""" float dd=length(vViewPosition);vec3 Nb=normalize(vNw);if(Nb.y<0.)Nb=-Nb;vec3 aN=abs(Nb);bool lx=aN.x>aN.z,ve=Nb.y<.76+.10*sin(vP.x*7.1+vP.z*5.3+vP.y*9.);vec3 dA=dFdx(vP),dB=dFdy(vP);vec2 pq=ve?(lx?vP.zy:vP.xy):vP.xz,eA=ve?(lx?dA.zy:dA.xy):dA.xz,eB=ve?(lx?dB.zy:dB.xy):dB.xz;vec3 n2=texture2D(no,vP.xz/5.1).rgb,n3=textureGrad(no,pq/.9,eA/.9,eB/.9).rgb,n4=textureGrad(no,pq.yx/.23,eA.yx/.23,eB.yx/.23).rgb;
 // le bourrelet s'émiette là où il s'amincit
 if(vR.y<(n3.g*.5+n4.r*.5-.36)*.10*(1.-smoothstep(50.,140.,dd)))discard;
 // blanc cassé dessus, gris-brun sali au pied et du côté de la route, gravillons
 float d=smoothstep(.05,1.,vR.x*1.05+(n2.r-.5)*.55+(n3.g-.5)*.40+(n4.g-.5)*.25)*smoothstep(0.,.2,vR.x);diffuseColor.rgb=mix(vec3(.885,.895,.915),mix(vec3(.58,.56,.53),vec3(.40,.38,.355),n3.b),d*.70)*(.92+.14*n3.r);
 if(dd<16.)diffuseColor.rgb*=1.-.42*smoothstep(.70,.80,textureGrad(no,pq/.085,eA/.085,eB/.085).g)*smoothstep(.12,.7,vR.x)*(1.-smoothstep(7.,16.,dd));
 vec3 u1=texture2D(no,vP.xz/190.).rgb,u2=texture2D(no,vP.xz/23.).rgb;neigeSol(vP.xz,dd,vec4(0.,.5,.5,0.),u1,u2,Nb);
 {float pr=1.-smoothstep(18.,90.,dd),mt=smoothstep(.02,.24,vR.y);vec2 g1=gx1,g2=gx2;gx1=eA;gx2=eB;vec3 b1=nn(2.,pq,1.35);gx1=eA.yx;gx2=eB.yx;vec3 b2=nn(2.,pq.yx,.46);gx1=g1;gx2=g2;vec2 sl=(b1.rg*.46+b2.gr*.24*pr)*(1.-.55*vR.z);if(ve)sl=(lx?vec2(0.,1.):vec2(1.,0.))*sl.x-normalize(Nb.xz+1e-4)*sl.y;gO=mix(gO,gO*.35+sl,mt);gCav*=mix(1.,.86+.18*b1.b,mt);}diffuseColor.rgb*=gCav;"""+s[b:]
# neige posée sur les murets et derrière les soutènements (bords.js) : même matière que les congères
r(" const poles=[],spans=[],sticks=[],lamps=[],segs=batiBords("," const nH=G.hiver.length,poles=[],spans=[],sticks=[],lamps=[],segs=batiBords(")
r("congeres(segs);for(const t of bt","for(const o of G.hiver.slice(nH)){const g=o.isMesh&&o.geometry.attributes;if(!g||!g.color||g.uv||o.castShadow)continue;const a=new Float32Array(g.position.count*4);for(let i=1;i<a.length;i+=4)a[i]=.13;o.geometry.setAttribute('aR',new T.BufferAttribute(a,4));o.material=M.bank}congeres(segs);for(const t of bt")
r(" return{cross,lamps,poles,segs}}"," return{cross,lamps,poles,segs,pieds}}")
open(p,'w',encoding='utf8').write(s)
