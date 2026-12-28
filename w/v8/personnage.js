import*as T from'three';import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';import{RoundedBoxGeometry}from'three/examples/jsm/geometries/RoundedBoxGeometry.js';import{MOD}from'./modeles.js';
// Personnage : corps d'un seul tenant (corps.mjs -> d/corps.png), 20 os, vêtements dessinés dans l'espace de repos
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),UP=new T.Vector3(0,1,0),v3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let GEO=null;
// c : tableau d'octets de d/corps.png
export function chargeCorps(c){if(GEO)return GEO;const u=new DataView(c.buffer,c.byteOffset),n=u.getUint32(0,true),m=u.getUint32(4,true),hi=u.getUint32(8,true);let q=16;const B=[-.62,0,-.22],R=[1.24,1.86,.44],p=new Float32Array(n*3),no=new Float32Array(n*3),o=new Uint8Array(n*4);
 for(let a=0;a<3;a++){for(let i=0;i<n;i++)p[i*3+a]=B[a]+R[a]*(c[q+i]*256+c[q+n+i])/65535;q+=2*n}
 for(let i=0;i<n;i++){let x=c[q+i]/127.5-1,y=c[q+n+i]/127.5-1;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const t=(1-Math.abs(y))*(x<0?-1:1);y=(1-Math.abs(x))*(y<0?-1:1);x=t}const l=Math.hypot(x,y,z)||1;no[i*3]=x/l;no[i*3+1]=y/l;no[i*3+2]=z/l}q+=2*n;
 for(let k=0;k<4;k++){for(let i=0;i<n;i++)o[i*4+k]=c[q+i];q+=n}const ix=new Uint16Array(m);let v=0;for(let i=0;i<m;i++){v=(v+c[q+i]*256+c[q+m+i])&65535;ix[i]=v}
 const g=(a,b)=>{const e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(p,3));e.setAttribute('normal',new T.BufferAttribute(no,3));e.setAttribute('os',new T.BufferAttribute(o,4));e.setIndex(new T.BufferAttribute(ix.subarray(a,b),1));e.boundingSphere=new T.Sphere(v3(0,1,0),2.5);return e};return GEO={corps:g(0,hi),chev:g(hi,m)}}
const VG=`attribute vec4 os;uniform mat4 uO[20];uniform float uM,uJ,uB,uG,uSt,uH;varying vec3 vR;varying float vPa;
#ifdef COQ
attribute float co_;varying float vCo;
#endif
float lis(float a,float b,float x){return smoothstep(a,b,x);}
float enc(vec3 r){return r.y<1.38?1.:max(length(vec2(r.x,r.z+.014))-.083-.10*max(0.,r.z),1.508-.075*smoothstep(-.03,.06,r.z)-r.y);}
float amp(){return uSt==4.?1.:uSt==1.?.85:uSt==0.?.8:uSt==2.?.45:.2;}
float clo(float x,float c,float w){x=(x-c)/w;return exp(-x*x);}
vec3 nTi(vec3 n,vec3 r,float pa){if(pa>.5||r.y<uB)return n;float ax=abs(r.x);bool br=ax>.180+.35*max(0.,1.3-r.y);if(br)return n;float w=.72*amp()*lis(uB,uB+.05,r.y)*(1.-lis(1.34,1.42,r.y))*(1.-lis(.135,.185,ax));return normalize(mix(n,normalize(vec3(r.x*34.,.0,(r.z+.004)*70.)),w));}
float ep(vec3 r,float pa){float ax=abs(r.x),ta=(ax-.185)*.5-(r.y-1.415)*.866;bool br=ax>.180+.35*max(0.,1.3-r.y)&&r.y>.7&&pa<.5;float e=0.;
 if(pa<.5){float ha=1.-.62*lis(1.38,1.47,r.y);if(br)e=uG*ha*(1.-lis(uM-.004,uM,ta))*(uSt==1.?1.+.25*sin(ta*60.)*lis(.05,.12,ta):1.);else if(r.y>uB){e=uG*(uSt==1.?1.+.16*sin(r.y*62.)*(1.-lis(1.30,1.38,r.y)):1.)*ha+.006*(1.-lis(uB,uB+.05,r.y));if(uSt==0.||uSt==4.)e*=lis(-.004,.004,enc(r));}else if(r.y>uJ)e=.007+(uSt==0.?.010*lis(.75,.52,r.y):.013*lis(.40,.12,r.y));
  {float A=amp();if(br)e+=A*(1.-lis(uM-.004,uM,ta))*(.0065*clo(ta,.33,.10)+.0040*clo(ta,.47,.05)+.0025*sin(ta*95.+r.z*30.)*clo(ta,.285,.06));
   else if(r.y>uB){float av=lis(-.02,.06,r.z);e+=A*(.015*clo(r.y,1.12,.13)+.012*av*clo(r.y,1.20,.075)*(1.-lis(.10,.16,ax))+.0022*sin(r.y*70.+r.x*22.+r.z*16.)*clo(r.y,1.02,.10));}
   else if(r.y>uJ&&uSt!=3.)e+=A*(.0045*lis(.80,.60,r.y)+.0030*sin(r.y*84.+r.x*30.)*(clo(r.y,.50,.07)+clo(r.y,.17,.07)));}
  if(uSt==1.)e+=.024*lis(.34,.30,r.y)-.030*lis(.34,.31,r.y);if(uSt==3.&&r.y<.37)e=.017;}
 else if(pa<1.5){if(uSt==1.)e=.013;else if(uSt==3.)e=.009;else if(uSt==2.)e=.005;}
 else if(pa<2.5){if(uM>.5&&uSt>0.&&uSt<4.)e=uSt==1.?.0045:.0022;}
 else if(pa>3.5)e=-uH*.026*lis(1.68,1.73,r.y);
 else if(pa<3.5)e=-.0015*lis(1.50,1.47,r.y);
 return e;}`;
const VS0=c=>c.replace('#include <common>','#include <common>\n'+VG),VN='#include <beginnormal_vertex>\nmat4 mO=uO[int(os.x+.5)]*(os.z/255.)+uO[int(os.y+.5)]*(1.-os.z/255.);objectNormal=mat3(mO)*nTi(objectNormal,position,os.w);vR=position;vPa=os.w;\n#ifdef COQ\nvCo=co_;\n#endif\n',VB='vec3 pq=position+normal*ep(position,os.w);\n#ifdef COQ\nfloat ht=smoothstep(1.70,1.79,position.y);pq+=normal*(.0014+.0095*ht)*co_+vec3(0.,-.0015,.0060*ht)*co_*co_;\n#endif\nvec3 transformed=(mO*vec4(pq,1.)).xyz;';
const FG=`varying vec3 vR;varying float vPa;
#ifdef COQ
varying float vCo;
#endif
uniform vec3 cV,cW,cP,cS,cG,cK,cH;uniform float uM,uJ,uB,uG,uSt,uT,uX,uZ;
float enc(vec3 r){return r.y<1.38?1.:max(length(vec2(r.x,r.z+.014))-.083-.10*max(0.,r.z),1.508-.075*smoothstep(-.03,.06,r.z)-r.y);}
float LG(vec3 r){float a=abs(r.x),f=mix(1.742,1.756,smoothstep(.018,.046,a)),t=mix(1.660,f,smoothstep(.030,.066,r.z+a*.10)),o=mix(1.650,1.700,1.-smoothstep(.012,.034,abs(r.z+.010))),d=mix(1.632,o,smoothstep(-.066,-.036,r.z));return r.z>.012?max(t,mix(o,t,smoothstep(.012,.030,r.z))):d;}
float ha(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float br3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ha(i),ha(i+vec3(1,0,0)),f.x),mix(ha(i+vec3(0,1,0)),ha(i+vec3(1,1,0)),f.x),f.y),mix(mix(ha(i+vec3(0,0,1)),ha(i+vec3(1,0,1)),f.x),mix(ha(i+vec3(0,1,1)),ha(i+vec3(1,1,1)),f.x),f.y),f.z);}
float li(float d,float w){float e=fwidth(d);return 1.-smoothstep(w,w+max(e,.0004)*1.5,abs(d));}
float ma(float d){float e=max(fwidth(d),.0004);return clamp(d/e+.5,0.,1.);}
float cote(float p){return sin(p)*(1.-smoothstep(.35,1.1,fwidth(p)));}
float hau=0.,rug=.85;
// chiffre du dossard, en traits épais
float ba2(vec2 q,vec2 c,vec2 h){vec2 d=abs(q-c)-h;return smoothstep(.0015,-.0015,max(d.x,d.y));}
float chif(vec2 q,float n){q.x-=q.y*.12;int k=int(n+.5),m=k==0?63:k==1?6:k==2?91:k==3?79:k==4?102:k==5?109:k==6?125:k==7?7:k==8?127:111;float c=0.,w=.0075;
 if((m&1)>0)c=max(c,ba2(q,vec2(0.,.045),vec2(.0265,w)));if((m&2)>0)c=max(c,ba2(q,vec2(.020,.0225),vec2(w,.028)));if((m&4)>0)c=max(c,ba2(q,vec2(.020,-.0225),vec2(w,.028)));if((m&8)>0)c=max(c,ba2(q,vec2(0.,-.045),vec2(.0265,w)));if((m&16)>0)c=max(c,ba2(q,vec2(-.020,-.0225),vec2(w,.028)));if((m&32)>0)c=max(c,ba2(q,vec2(-.020,.0225),vec2(w,.028)));if((m&64)>0)c=max(c,ba2(q,vec2(0.),vec2(.0265,w)));return c;}`;
const FC=`
vec3 r=vR;float ax=abs(r.x),ta=(ax-.185)*.5-(r.y-1.415)*.866,se=r.x<0.?-1.:1.;bool br=ax>.180+.35*max(0.,1.3-r.y)&&r.y>.7&&vPa<.5;vec3 co=cK;float peau=0.;
if(uT>.5&&((vPa<.5&&!br&&r.y>.93)||(vPa>2.5)||(br&&ta<.06)))discard;
if(vPa<.5){
 float pl=br3(r*vec3(22.,30.,22.)+br3(r*9.)*2.2),pl2=br3(r*vec3(48.,75.,48.));
 if(br){float m=ma(uM-ta);co=mix(cK,cV,m);peau=1.-m;float cou=1.-smoothstep(.02,.13,abs(ta-.285));hau+=m*(pl*.006*(.35+cou)+.0035*cou*sin(ta*150.+pl*5.)+pl2*.0012);
  if(uSt==1.){co=mix(co,cW,ma(ta-.06)*ma(.085-ta));co=mix(co,cP*.6,m*ma(ta-.500));hau-=.0025*li(fract(ta*9.55+.25)-.5,.02);}
  if(uSt==2.){co=mix(co,cW,.9*li(r.z+.012,.0035));float pd=ma(.075-length(vec2(ta-.045,r.z*.8)));co=mix(co,co*1.35,pd);hau+=.004*pd;co=mix(co,co*1.3,ma(.050-abs(ta-.30))*ma(-r.z));rug=.48;}
  if(uSt==3.&&uZ==0.){co=mix(co,cP,ma(sin(ta*34.)-.35)*step(.12,ta));co=mix(co,cW,ma(.12-ta));}
  if(uZ>=1.&&uZ<2.){float d=ta+r.z*.9;co=mix(co,cW,ma(d-.10)*ma(.205-d));co=mix(co,cP,ma(d-.215)*ma(.235-d)+ma(d-.33));}
  if(uZ==2.){co=mix(co,cW,ma(.035-abs(r.z+.012+.05*sin(ta*9.))));co=mix(co,cP,ma(ta-.40));}
  if(uSt==4.){hau+=.0002*cote(ta*900.);co=mix(co,co*.8,m*ma(ta-uM+.045));}
  if(uSt==0.)hau-=.0016*li(ta-uM+.018,.0012);
 }else if(r.y>uB){co=cV;float ce=1.-smoothstep(.0,.10,abs(r.y-1.02)),ai=1.-smoothstep(.0,.09,length(vec2(ax-.16,r.y-1.30)));hau+=pl*.0065*(.35+.8*ce+.5*ai)+.0025*ce*sin(r.y*120.+pl*6.)+pl2*.0010;
  float av=step(0.,r.z);
  if(uSt==0.||uSt==4.){float ec=enc(r);peau=1.-ma(ec);hau-=.0016*li(ec-.016,.0010)*(1.-peau);co=mix(co,co*.84,ma(.016-ec));if(uSt==0.){float po=max(abs(r.x-.075)-.036,abs(r.y-1.335)-.040);hau-=.0016*li(po,.0010)*av;}else{hau+=.0002*cote(ax*900.);co=mix(co,co*.86,ma(uB+.055-r.y));hau-=.0015*li(r.y-uB-.055,.0012);}}
  if(uSt==1.){co=mix(co,cW,ma(r.y-1.375+.10*(ax-.05)*av));float zi=li(r.x,.0035)*av;co=mix(co,vec3(.03),zi);hau-=.004*li(r.x,.008)*av+.0025*li(fract(r.y*9.87+.25)-.5,.02);float po=li((ax-.115)*.8+(r.y-1.08)*.35,.0025)*step(abs(r.y-1.08),.055)*av;co=mix(co,vec3(.03),po);co=mix(co,vec3(.85),ma(.012-abs(r.x+.075))*ma(.007-abs(r.y-1.33))*av);rug=.62;}
  if(uSt==2.){float zi=li(r.x-.012,.003)*av;co=mix(co,vec3(.35),zi);co=mix(co,cW,.9*li(r.y-1.335+.12*ax,.006));hau-=.003*li(r.y-1.335+.12*ax,.010)+.0025*li(ax-.115+.03*r.y,.0025);rug=.48;co=mix(co,vec3(.80),ma(.030-abs(r.x))*ma(.009-abs(r.y-1.385))*(1.-av));}
  if(uZ>=1.&&uZ<2.){float d=r.y+ax*1.1-.5*r.z*(av*2.-1.),k=1.-av;co=mix(co,cW,ma(1.235-d));co=mix(co,cP,ma(1.155-d));co=mix(co,vec3(.75),ma(.007-abs(d-1.262)));
   float g=ma(sin(r.y*230.)*sin((r.x+r.y)*230.)-.30);co=mix(co,co*.72,g*ma(d-1.27)*ma(1.36-d));
   vec2 q=vec2(-r.x,r.y-1.235);float nu=floor(fract(uZ)*1000.+.5),ch=nu>9.5?max(chif(q+vec2(.036,0.),floor(nu/10.)),chif(q-vec2(.036,0.),mod(nu,10.))):chif(q,nu);float fo=ma(.085-abs(q.x))*ma(.068-abs(q.y))*k;co=mix(co,vec3(.82),fo);co=mix(co,vec3(.02),ch*k);}
  if(uZ==2.){co=mix(co,cW,ma(ax-.118+.10*(1.38-r.y)));co=mix(co,cP,ma(.010-abs(ax-.108+.10*(1.38-r.y))));float d=r.y-1.33;co=mix(co,vec3(.80),ma(.012-abs(d))*ma(.075-ax)*(1.-av));hau+=.0002*cote(r.y*700.);}
  if(uSt==3.&&uZ==0.){float d=r.y-1.20+ax*.55;co=mix(co,cP,ma(.035-abs(d)));co=mix(co,cW,ma(d-.10));co=mix(co,vec3(.03),ma(.05-abs(r.x))*ma(.055-abs(r.y-1.22))*(1.-av)*ma(sin(r.y*85.+1.)*.5+.25+.3*sin(r.x*60.)));}
  if(uX==1.){float b=ma(.021-abs(ax-.100-.03*(1.4-r.y)))*step(1.05,r.y);co=mix(co,vec3(.030,.042,.034),b);hau+=.006*b-.002*li(abs(ax-.100-.03*(1.4-r.y))-.014,.001)*b;float v2=ma(.009-abs(r.y-1.30))*ma(.1-ax)*av;co=mix(co,vec3(.03),v2);}
  if(uX==2.){float b=ma(.024-abs(r.y-.955));co=mix(co,vec3(.62,.13,.03),b);hau+=.007*b;co=mix(co,vec3(.5),b*ma(.016-ax)*av);}
  co*=1.-.35*(1.-smoothstep(uB,uB+.02,r.y));
 }else{float m=ma(r.y-uJ);co=mix(cK,cP,m);peau=1.-m;float ge=1.-smoothstep(.0,.13,abs(r.y-.505)),ha_=1.-smoothstep(.0,.08,abs(r.y-.90)),ch=1.-smoothstep(.09,.24,r.y);hau+=m*(pl*.007*(.3+ge+.7*ha_+ch)+.003*(ge*step(r.z,0.)+ch)*sin(r.y*130.+pl*6.)+pl2*.0010);
  float co_=li(r.z-.004,.0022)*step(.08,ax);hau-=.0018*co_*m;
  if(uSt==4.||uSt==2.){float tr=.5+.5*sin((r.x+r.y)*1500.);co*=mix(1.,.90+.2*tr,.5*m*(1.-smoothstep(.0004,.0016,fwidth(r.x+r.y))));co=mix(co,co*1.45,m*.55*smoothstep(.06,.0,abs(ax-.09))*step(0.,r.z)*smoothstep(.95,.6,r.y)*smoothstep(.2,.5,r.y));co=mix(co,vec3(.35,.22,.10),.22*li(abs(r.z-.004)-.003,.0006)*step(.08,ax)*m);}
  if(uX==2.){float b=ma(.020-abs(r.y-.80-.10*(ax-.05)*sign(.01-r.z)));co=mix(co,vec3(.62,.13,.03),b);hau+=.007*b;}
  if(uSt==0.){float so=ma(.185-r.y);co=mix(co,vec3(.42,.42,.40),so*(1.-m));peau*=1.-so;}
  if(uSt==3.){float bo=ma(.37-r.y);co=mix(mix(co,cV,ma(.06-abs(r.y-.50))*step(0.,r.z)),cS,bo);co=mix(co,vec3(.06),bo*ma(sin(r.y*58.)-.72)*step(.0,ax-.09));rug=mix(rug,.42,bo);hau*=1.-bo;}
 }
 if(peau<.5&&uSt!=3.){float cr_=br3(r*vec3(15.,26.,15.)+pl*1.3);co*=.80+.24*cr_+.16*pl;if(uSt==4.&&(br||r.y>uB)){float ch_=br3(r*vec3(420.,160.,420.));co*=.93+.14*ch_;}}}
else if(vPa<1.5){co=cS;rug=.62;float se_=ma(.024-r.y),x=ax-.10;float la=ma(.018-abs(x))*step(.052,r.y)*step(-.005,r.z)*step(r.z,.105);
 if(uSt==1.){rug=.32;co=mix(co,cW*.9,ma(.012-abs(r.y-.085))*step(-.02,r.z));co=mix(co,vec3(.5),ma(sin(r.y*150.)-.6)*ma(abs(x)-.02)*step(.03,r.y)*.8);co=mix(co,vec3(.05),se_);hau-=.003*li(r.y-.075,.002);}
 else if(uSt==3.){rug=.42;co=mix(co,vec3(.05),max(se_,ma(sin(r.z*70.)-.8)*step(.035,r.y)));}
 else{co=mix(co,uSt==4.?vec3(.78):vec3(.035),se_);co=mix(co,co*(uSt==4.?.80:.55),la);co=mix(co,uSt==4.?vec3(.9):vec3(.45,.33,.12),la*ma(sin(r.z*260.+abs(x)*90.)-.35));hau+=.0015*la;hau-=.0015*li(r.y-.027,.0012);if(uSt==2.)rug=.4;if(r.y>.14)co*=.55;}}
else if(vPa<2.5){float f=(ax-.4525)*.5-(r.y-.9517)*.866;if(uM>.5&&uSt>0.&&uSt<4.){co=cG;float dos=(ax-.4525)*.866+(r.y-.9517)*.5;rug=.5;if(uSt!=1.){float k=ma(.010-abs(f-.092))*step(.008,dos);co=mix(co,vec3(.09),k);hau+=.003*k;}co=mix(co,co*.6,li(f-.012,.004));hau+=br3(r*160.)*.0009;}else peau=1.;}
else if(vPa<3.5)peau=1.;
else{float an=atan(r.x,r.z+.045),on=br3(r*vec3(34.,30.,34.)),fx=1.-smoothstep(.0006,.0030,fwidth(an)*.08),bx=br3(vec3(an*13.+on*1.6,r.z*16.+r.y*10.,2.)),bf=br3(vec3(an*62.+on*4.,r.z*26.+r.y*18.,5.)),bg=br3(vec3(an*190.+on*7.,r.z*44.+r.y*30.,9.));float bd=r.y-LG(r);
#ifdef COQ
 float nn=mix(.55,bf*.45+bg*.55,.35+.65*fx);if(nn<.30+.42*vCo||bd<.004+.010*vCo)discard;co=cH*(.55+.75*vCo)*(.70+.35*bx+.40*bg);rug=.60;
#else
 if(bd<.013*bf+.004*bg-.001)discard;co=cH*(.34+.34*bx+.32*bf);hau+=.0014*bx+.0010*bf+.0004*bg;rug=.66;
#endif
}
if(peau>.5){hau=0.;co=cK;rug=.56;float n1=br3(r*70.),n2=br3(r*420.);co*=.93+.11*n1;hau+=n2*.00022;
 if(vPa>2.5){{float bd=r.y-LG(r)+.012*(br3(r*vec3(320.,90.,320.))-.5);co=mix(co,cH*(.75+.5*n2),.80*smoothstep(-.012,.008,bd)*step(1.62,r.y));}vec2 e=vec2(ax-.0315,r.y-1.6725);float dl=length(vec3(e,r.z-.0800));float av=smoothstep(.02,.05,r.z);
  co=mix(co,cK*vec3(1.08,.74,.68),av*.45*smoothstep(.034,.0,length(vec2(ax-.045,(r.y-1.638)*1.2))));co=mix(co,cK*vec3(1.05,.72,.66),.4*smoothstep(.022,.0,length(r-vec3(0.,1.642,.112))));
  float ly=r.y-1.6030-.0009*cos(ax*230.)-2.6*ax*ax,lv=(1.-smoothstep(.0055,.0085,abs(ly)))*(1.-smoothstep(.018,.0235,ax))*smoothstep(.078,.086,r.z);co=mix(co,cK*vec3(.86,.50,.46),lv*.75);co=mix(co,cK*.28,lv*(1.-smoothstep(.0003,.0016,abs(ly+.0002))));
  float bb=smoothstep(1.634,1.606,r.y+.30*(.085-r.z)*step(.02,r.z)*.4)*smoothstep(1.545,1.565,r.y)*smoothstep(-.005,.030,r.z)*(1.-lv);co=mix(co,co*vec3(.72,.73,.76),bb*(.42+.50*n2));
  float so=(1.-smoothstep(.0014,.0050,abs(r.y-1.6955-.17*(ax-.010)+7.5*pow(max(0.,ax-.028),2.)*3.)))*smoothstep(.009,.016,ax)*(1.-smoothstep(.036,.052,ax))*step(.05,r.z);co=mix(co,cH*.9,so*(.62+.38*br3(vec3(ax*900.,r.y*260.,1.))));
  float cr=smoothstep(.0185,.0155,length(e*vec2(.86,1.35)));co*=1.-.20*cr;
  if(dl<.0131){vec2 q=e-vec2(-.0006*se*se,.0004);float d=length(q);co=vec3(.58,.55,.52);co=mix(co,vec3(.13,.080,.045)*(1.+.8*br3(vec3(atan(q.y,q.x)*9.,d*300.,1.))),smoothstep(.0062,.0056,d));co=mix(co,vec3(.006),smoothstep(.0028,.0023,d));co*=1.-.55*smoothstep(-.001,.0048,e.y);co+=.9*smoothstep(.0013,.0006,length(q-vec2(.0016*se,.0021)));rug=.12;}
  else co=mix(co,cK*.22,(1.-smoothstep(.0135,.0150,dl))*step(1.6765,r.y)*.62);
  co*=1.-.55*smoothstep(.0042,.0018,length(vec2(ax-.0062,(r.z-.1085)*.8)))*step(r.y,1.6335);co=mix(co,cK*vec3(1.04,.72,.66),.35*smoothstep(.074,.080,ax)*step(abs(r.y-1.664),.04)*step(r.z,.03));}
 else if(vPa>1.5){float f=(ax-.4525)*.5-(r.y-.9517)*.866;co=mix(co,cK*vec3(1.05,.78,.72),.30*smoothstep(.05,.0,abs(f-.095))+.25*smoothstep(.150,.18,f));}}
diffuseColor.rgb=co;`;
const FN=`#include <normal_fragment_maps>
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(hau),hy=dFdy(hau);vec3 a=cross(dy,normal),b=cross(normal,dx);float de=dot(dx,a),loin=1.-.85*smoothstep(.0010,.0060,length(dx));hx*=loin;hy*=loin;float lim=max(1.,length(vec2(hx,hy))/(.75*length(dx)+1e-7));vec3 g=sign(de)*(hx*a+hy*b)/lim;normal=normalize(abs(de)*normal-g);}`;
export function perso(sc,paintG,CP,look={peau:'#d3a283',chev:'#33261d'}){
 const man=new T.Group(),mats={},mt=c=>mats[c]??=new T.MeshLambertMaterial({color:c}),casq=new T.Group(),sac=new T.Group();man.add(casq,sac);
 const P=(g,c,G)=>{const m=new T.Mesh(g,typeof c==='string'?mt(c):c);m.castShadow=true;G.add(m);return m};
 const sm=T.MathUtils.smoothstep,C0=v3(0,.020,-.022);
 // coque : ellipsoïde ouvert, le bord suit la hauteur h(u) (0 devant, PI derrière) et se retourne vers l'intérieur
 const coque=(rx,ry,rz,h,ep=.010)=>{const n=48,m=16,p=[],ix=[];for(let j=0;j<=m+2;j++)for(let i=0;i<=n;i++){const u=i/n*TAU-Math.PI,bas=h(Math.abs(u)),t=Math.min(j/m,1),y=ry-(ry-bas)*(1-Math.cos(t*Math.PI/2))**1.0,q=y>0?Math.sqrt(Math.max(0,1-(y/ry)**2)):1-.9*(y/ry)**2*.35,k=j>m?ep*(j-m)*.5:0;p.push((rx-k)*q*Math.sin(u)+C0.x,y+C0.y+(j===m+2?.012:0),(rz-k)*q*Math.cos(u)+C0.z);if(i&&j){const a=(j-1)*(n+1)+i-1,b=a+n+1;ix.push(a,b,a+1,a+1,b,b+1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
 const bande=(rx,rz,y0,y1,u0,u1,bo=0,ne=0)=>{const n=32,m=6,p=[],ix=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n,v=j/m,c=Math.sin(v*Math.PI)*bo,q=Math.abs(u/u1),r=bo?1-.22*Math.max(0,q-.82)/.18:1,ym=(y0+y1)/2,y=(y0+(y1-y0)*v+(1-v)*ne*Math.exp(-u*u*26)-ym)*r+ym;p.push((rx+c)*Math.sin(u)+C0.x,y,(rz+c)*Math.cos(u)+C0.z);if(i&&j){const a=(j-1)*(n+1)+i-1,b=a+n+1;ix.push(a,a+1,b,a+1,b+1,b)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
 const cc=new T.MeshPhongMaterial({color:'#fff',shininess:70,specular:'#555',side:T.DoubleSide}),noir=new T.MeshPhongMaterial({color:'#17191c',shininess:40,specular:'#333',side:T.DoubleSide}),tis=new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide});
 // ski : casque à oreilles, masque et sangle ; vélo et accrobranche : casque ajouré et jugulaire ; rando : casquette
 const cs=new T.Group(),cv=new T.Group(),cr=new T.Group();casq.add(cs,cv,cr);
 P(coque(.103,.113,.124,u=>.006-.090*sm(u,.95,1.35)+.018*sm(u,1.9,2.6)),cc,cs);P(bande(.105,.126,-.030,-.004,1.0,TAU-1.0),noir,cs);for(const x of[-.034,0,.034])P(new T.CapsuleGeometry(.005,.030,3,8).rotateX(1.15).translate(x,.122-x*x*8,.028),noir,cs);
 P(bande(.0915,.136,-.054,.024,-1.02,1.02,.004,.022),noir,cs);P(bande(.0925,.139,-.046,.016,-.92,.92,.006,.018),new T.MeshPhongMaterial({color:'#2a1c10',shininess:160,specular:'#ffb35c',side:T.DoubleSide}),cs);
 P(coque(.101,.118,.132,u=>.010-.034*sm(u,.9,2.4)),cc,cv);const aer=new T.Group();cv.add(aer);for(const x of[-.052,-.018,.018,.052])for(const[a,l]of[[.55,.045],[-.35,.050]])P(new T.CapsuleGeometry(.0075,l,3,8).rotateX(Math.PI/2-(-a)*.9).translate(x,.131*Math.sqrt(1-(x/.104)**2-(a*.55)**2),-.022+a*.118),noir,aer);
 for(const e of[-1,1]){const c=new T.CatmullRomCurve3([v3(.093*e,.012,-.015),v3(.088*e,-.050,.004),v3(.055*e,-.112,.030),v3(0,-.128,.046)]);P(new T.TubeGeometry(c,16,.0042,5),noir,cv)}
 const bord=(w,l,y,z,inc)=>{const g=new T.PlaneGeometry(2,1,20,8).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),t=p.getZ(i)+.5,q=Math.sqrt(Math.max(0,1-x*x));p.setXYZ(i,x*w*(1-.12*t),y-x*x*.024-t*l*inc,z*(.35+.65*q)+t*l*(.25+.75*q))}g.computeVertexNormals();return g};
 const vis=P(bord(.086,.060,.040,.100,-.05),noir,cv);P(coque(.094,.106,.114,u=>.004-.026*sm(u,1.0,2.6),.004),tis,cr);P(bord(.082,.078,.026,.088,.22),tis,cr);P(new T.SphereGeometry(.007,8,6).translate(0,.128,-.022),tis,cr);
 // casque intégral : coque, visière fumée, joints, aérations ; casquette pour le cross
 const ich=new T.Group(),pic=new T.Group();casq.add(ich);pic.visible=false;{const S_=(r,p0,p1,t0,t1)=>new T.SphereGeometry(r,40,28,p0,p1,t0,t1).scale(.97,1.10,1.16).translate(0,-.022,.006),vn=new T.MeshPhongMaterial({color:'#0b0e12',shininess:260,specular:'#cfe2ff'}),nr=new T.MeshLambertMaterial({color:'#0d0e10'});{const g=S_(.128,0,TAU,0,2.62),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),z=p.getZ(i);if(z>0)p.setZ(i,z+.020*sm(-y,.045,.10)*sm(z,.02,.10))}g.computeVertexNormals();P(g,cc,ich)}P(S_(.1296,.24,2.66,1.10,.66),nr,ich);P(S_(.1312,.30,2.54,1.14,.58),vn,ich);P(new T.TorusGeometry(.082,.013,10,30).rotateX(Math.PI/2).scale(1,1,1.15).translate(0,-.130,.004),nr,ich);
  P(new T.CapsuleGeometry(.007,.052,4,8).rotateZ(Math.PI/2).translate(0,-.086,.152),nr,ich);
  const g=new T.PlaneGeometry(.21,.16,14,8).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),t=(z+.08)/.16;p.setXYZ(i,x*(1-.22*t),.108-x*x*2.6-t*.010+Math.sin(t*2)*.010,.075+t*.150)}g.computeVertexNormals();const m=new T.MeshPhongMaterial({color:'#22262b',side:T.DoubleSide,shininess:50});P(g,m,pic);P(new T.CapsuleGeometry(.020,.060,5,10).rotateZ(Math.PI/2).scale(1,1,1.5).translate(0,-.092,.142),cc,pic)}
 const mix_=(a,b,t)=>a+(b-a)*t;
 // cross : coque ouverte sur les yeux, mentonnière avancée, longue visière, masque ; trial : jet léger à visière courte
 const cmx=new T.Group(),ctr=new T.Group();casq.add(cmx,ctr);{const roug=new T.MeshPhongMaterial({color:'#b0141e',shininess:80,specular:'#555',side:T.DoubleSide}),bleu=new T.MeshPhongMaterial({color:'#1b4fa8',shininess:80,specular:'#555',side:T.DoubleSide}),mir=new T.MeshPhongMaterial({color:'#3a2410',shininess:220,specular:'#ffb765',side:T.DoubleSide});
  P(coque(.109,.124,.136,u=>.036-.128*sm(u,.72,1.10)+.012*sm(u,2.2,2.9)),cc,cmx);
  {const L=[],I=[],n=30,k=12;for(let i=0;i<=n;i++){const a=(i/n-.5)*2,u=a*1.72,av=Math.cos(u),R=mix_(.103,.186,Math.max(0,av)**1.6),x=Math.sin(u)*mix_(.103,.088,av),z=Math.cos(u)*R-.010,y=-.083-.016*av,h=.036-.006*av+.016*sm(Math.abs(a),.70,1),e=.013+.006*av;for(let j=0;j<k;j++){const t=j/k*TAU,C=Math.cos(t),D=Math.sin(t),nx=Math.sin(u),nz=Math.cos(u),p=e*Math.sign(C)*Math.abs(C)**.6,q=h*Math.sign(D)*Math.abs(D)**.6;L.push(x+nx*p,y+q-(p>0?p*.3:0),z+nz*p)}if(i)for(let j=0;j<k;j++){const b=(i-1)*k+j,c=(i-1)*k+(j+1)%k;I.push(b,c,b+k,c,c+k,b+k)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L,3));g.setIndex(I);g.computeVertexNormals();P(g,cc,cmx);P(new T.CapsuleGeometry(.010,.044,4,8).rotateZ(Math.PI/2).translate(0,-.094,.192),noir,cmx);for(const x of[-.050,.050])P(new T.CapsuleGeometry(.007,.020,4,8).rotateZ(Math.PI/2).rotateY(-x*14).translate(x,-.092,.170),noir,cmx)}
  const visi=(l,w,inc,dy,m,g_)=>{const g=new T.PlaneGeometry(2,1,24,10).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),t=p.getZ(i)+.5,q=1-Math.abs(u)**3*.25;p.setXYZ(i,u*w*(1-.16*t),dy-u*u*.040*(1-.35*t)+t*l*inc+Math.max(0,1-Math.abs(Math.abs(u)-.55)*9)*.007*(1-t),.040+t*l*q)}g.computeVertexNormals();P(g,m,g_)};
  visi(.165,.096,.10,.104,roug,cmx);for(const x of[-.112,.112])P(new T.CylinderGeometry(.011,.011,.006,12).rotateZ(Math.PI/2).translate(x,.050,.010),noir,cmx);
  // flancs décorés
  for(const e of[-1,1]){const g=new T.PlaneGeometry(1,1,14,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)+.5,b=p.getY(i)+.5,u=e*(1.25+a*1.35),y=.020+(b-.5)*(.050-.030*a)+a*.030,q=Math.sqrt(Math.max(0,1-(Math.max(0,y)/.124)**2));p.setXYZ(i,.1108*q*Math.sin(u)+C0.x,y+C0.y,.1378*q*Math.cos(u)+C0.z)}g.computeVertexNormals();P(g,roug,cmx)}
  P(bande(.0935,.137,-.056,.028,-1.02,1.02,.005,.022),noir,cmx);P(bande(.0945,.140,-.046,.018,-.90,.90,.007,.018),mir,cmx);P(bande(.1115,.1385,-.030,.004,1.02,TAU-1.02),noir,cmx);
  P(coque(.103,.117,.127,u=>.030-.112*sm(u,.80,1.25)+.030*sm(u,2.2,2.9)),cc,ctr);visi(.072,.088,-.02,.070,bleu,ctr);for(const x of[-.045,0,.045])P(new T.CapsuleGeometry(.0065,.040,3,8).rotateX(1.25).translate(x,.124-x*x*8,.010),noir,ctr);for(const e of[-1,1]){const g=new T.PlaneGeometry(1,1,12,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)+.5,b=p.getY(i)+.5,u=e*(1.0+a*1.7),y=-.010+(b-.5)*.034+a*.030,q=Math.sqrt(Math.max(0,1-(Math.max(0,y)/.117)**2));p.setXYZ(i,.1046*q*Math.sin(u)+C0.x,y+C0.y,.1286*q*Math.cos(u)+C0.z)}g.computeVertexNormals();P(g,bleu,ctr);const c=new T.CatmullRomCurve3([v3(.098*e,-.060,-.005),v3(.088*e,-.095,.010),v3(.050*e,-.122,.030),v3(0,-.130,.044)]);P(new T.TubeGeometry(c,16,.0045,5),noir,ctr)}}
 for(const[w,h,d,x,y,z,c,r]of[[.29,.44,.15,0,.25,-.195,'#2f4636',.055],[.23,.20,.07,0,.17,-.285,'#28392d',.030],[.27,.10,.17,0,.49,-.190,'#28392d',.040],[.075,.20,.075,.165,.14,-.19,'#8fa7b5',.030],[.05,.17,.05,-.165,.14,-.19,'#c98f2e',.022]])P(new RoundedBoxGeometry(w,h,d,4,r).translate(x,y,z),c,sac);for(const x of[-.07,.07])P(new T.BoxGeometry(.016,.40,.004).translate(x,.27,-.273),'#15181a',sac);
 // matériel d'Astra : même repère que les anciennes pièces (bâton : milieu de la poignée ; ski : sous la chaussure)
 const PV=MOD.PV,ens=(...m)=>{const g=new T.Group();g.add(...m);man.add(g);return g},pole=[0,1].map(()=>ens(PV.piece('baton0')));
 const ski=[0,1].map(()=>ens(PV.piece('ski0')));
 // vélo
 const velo=new T.Group(),roue=[['v_rar0',-.63],['v_rav0',.63]].map(([k,z])=>{const g=new T.Group();g.position.set(0,.368,z);g.add(PV.piece(k));velo.add(g);return g});velo.add(PV.piece('v_cad0'),PV.piece('v_fou0',0,.895,.347));
 const man2=[0,1].map(k=>{const g=new T.Group();g.position.set(0,.353,-.192);if(!k){const q=PV.piece('v_man0');q.rotation.x=4.467;g.add(q)}const p=PV.piece('v_ped0');velo.add(g,p);return[g,p]});man.add(velo);
 const lu=ens(PV.piece('luge0'),PV.piece('luge_f0',0,.16,.049));
 const har=new T.Group();P(new T.TorusGeometry(.024,.005,6,14).translate(0,-.02,.135),'#b9bec4',har);man.add(har);const lon=new T.Mesh(new T.CylinderGeometry(.009,.009,1,5),mt('#e9d23a'));man.add(lon);const poul=P(new T.BoxGeometry(.05,.10,.16),'#c9ccd0',man);
 const siege=ens(PV.piece('siege0',.26,3.32,-.08),PV.piece('siege_b0',.26,1.18,-.451));
 man.traverse(o=>{o.frustumCulled=false});man.visible=false;sc.add(man);
 const D=v3(),seg=(m,A,B)=>{D.subVectors(B,A);const l=D.length()||.001;m.position.addVectors(A,B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(UP,D.divideScalar(l));m.scale.set(1,l,1)};
 const ik=(A,F,a,b2,po)=>{const d=F.clone().sub(A),l=Math.min(d.length(),a+b2-.004);d.normalize();const x=(a*a-b2*b2+l*l)/(2*l),h=Math.sqrt(Math.max(0,a*a-x*x)),p=po.clone().addScaledVector(d,-po.dot(d)).normalize();return A.clone().addScaledVector(d,x).addScaledVector(p,h)};
 const TEN={ski:{st:1,v:'#b3242c',w:'#1c2736',p:'#1f2733',s:'#dfe2e4',g:'#1b1d21',c:'#eef1f4',M:.535,J:.0,B:.88,G:.017},vtt:{st:3,v:'#2b63a8',w:'#e6e8ea',p:'#262b32',s:'#33383d',g:'#2b2e33',c:'#e9ecee',M:.52,J:.0,B:.90,G:.009},pied:{st:4,v:'#33506b',w:'#33506b',p:'#2f4059',s:'#d9d6cf',g:'#c98f6c',c:'#3a2a1e',M:.525,J:.0,B:.89,G:.013},hiver:{st:1,v:'#39463c',w:'#232a27',p:'#2f4059',s:'#4a3526',g:'#22252a',c:'#3a2a1e',M:.535,J:.0,B:.88,G:.014},rando:{st:0,v:'#b9582b',w:'#b9582b',p:'#756b50',s:'#5b4330',g:'#c98f6c',c:'#cfc4a4',M:.150,J:.47,B:.90,G:.008},luge:{st:0,v:'#2a8078',w:'#2a8078',p:'#3d5575',s:'#c9c7c1',g:'#c98f6c',c:'#d8551f',M:.150,J:.0,B:.90,G:.008},moto:{st:2,v:'#23272d',w:'#8d9298',p:'#2c3d59',s:'#1b1d20',g:'#1b1d20',c:'#e6e9ed',M:.530,J:.0,B:.90,G:.011},mx:{st:3,z:1.017,v:'#e4e6e8',w:'#b0141e',p:'#1b1e26',s:'#e3e2de',g:'#a5161f',c:'#eceef0',M:.525,J:.0,B:.90,G:.009},trial:{st:3,z:2,v:'#1b4fa8',w:'#e6e8ea',p:'#1a2030',s:'#2a2d33',g:'#22252b',c:'#eceef0',M:.525,J:.0,B:.90,G:.009},accro:{st:0,v:'#5f8034',w:'#5f8034',p:'#4c4f55',s:'#4a3a2c',g:'#2c2f33',c:'#e9b422',M:.150,J:.0,B:.90,G:.008}};
 const U={uO:{value:Array.from({length:20},()=>new T.Matrix4())},uT:{value:0},uH:{value:0},uX:{value:0},uZ:{value:0}};for(const k of['uM','uJ','uB','uG','uSt'])U[k]={value:0};for(const k of['cV','cW','cP','cS','cG','cK','cH'])U[k]={value:new T.Color()};U.cK.value.set(look.peau);U.cH.value.set(look.chev);
 const {corps,chev}=chargeCorps(CP),mat=new T.MeshStandardMaterial({color:'#fff',roughness:.8,metalness:0});mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=VS0(s.vertexShader).replace('#include <beginnormal_vertex>',VN).replace('#include <begin_vertex>',VB).replace('#include <shadowmap_vertex>',T.ShaderChunk.shadowmap_vertex.replace(/(directionalLightShadows\[ i \]\.shadowNormalBias|directionalLightShadow\.shadowNormalBias)/g,'($1+.055)'));s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+FG).replace('#include <map_fragment>',FC).replace('#include <roughnessmap_fragment>','float roughnessFactor=rug;').replace('#include <normal_fragment_maps>',FN)};mat.customProgramCacheKey=()=>'corps';
 const dep=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});dep.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=VS0(s.vertexShader).replace('#include <begin_vertex>',VN.replace('#include <beginnormal_vertex>','vec3 objectNormal=normal;')+VB)};dep.customProgramCacheKey=()=>'corpsD';
 const peau=new T.Mesh(corps,mat),chv=new T.Mesh(chev,mat);let coq=null;if(look.coq){const n=look.coq,g=new T.InstancedBufferGeometry();for(const k of['position','normal','os'])g.setAttribute(k,chev.attributes[k]);g.setIndex(chev.index);g.boundingSphere=chev.boundingSphere;g.instanceCount=n;g.setAttribute('co_',new T.InstancedBufferAttribute(Float32Array.from({length:n},(_,i)=>(i+1)/n),1));const m=mat.clone();m.onBeforeCompile=mat.onBeforeCompile;m.defines={...m.defines,COQ:1};m.customProgramCacheKey=()=>'corpsC';coq=new T.Mesh(g,m);coq.receiveShadow=true;coq.frustumCulled=false;chv.add(coq)}for(const m of[peau,chv]){m.customDepthMaterial=dep;m.castShadow=m.receiveShadow=true;man.add(m)}
 let ten='';const tenue=k=>{if(k===ten)return;ten=k;const t=TEN[k];U.cV.value.set(t.v);U.cW.value.set(t.w);U.cP.value.set(t.p);U.cS.value.set(t.s);U.cG.value.set(t.g);U.uM.value=t.M;U.uJ.value=t.J;U.uB.value=t.B;U.uG.value=t.G;U.uSt.value=t.st;U.uZ.value=t.z||0;for(const s of[0,1])ski[s].visible=pole[s].visible=k==='ski';cc.color.set(t.c);tis.color.set(t.c);const f=k==='moto',tt=k==='mx'||k==='trial',ch=!f&&!tt;casq.visible=k!=='pied'&&k!=='hiver';chv.visible=ch;U.uH.value=k==='pied'||k==='hiver'?0:1;if(coq)coq.visible=!U.uH.value;U.uX.value=k==='rando'?1:k==='accro'?2:0;cs.visible=k==='ski';cv.visible=k==='vtt'||k==='accro'||k==='luge';vis.visible=k==='vtt';aer.visible=k!=='luge';cr.visible=k==='rando';ich.visible=f;cmx.visible=k==='mx';ctr.visible=k==='trial';velo.visible=k==='vtt';lu.visible=k==='luge';sac.visible=k==='rando';har.visible=k==='accro'};
 /* pose : pieds, bassin, buste, mains -> tout le reste s'en déduit ; mg axe serré par la main (côté pouce), dg fermeture des doigts */
 const X_=v3(),Y_=v3(),Z_=v3(),rep=(m,O,Y,Z)=>{Y_.copy(Y).normalize();Z_.copy(Z).addScaledVector(Y_,-Z.dot(Y_));if(Z_.lengthSq()<1e-6)Z_.set(Y_.y,-Y_.x,.001);Z_.normalize();X_.crossVectors(Y_,Z_);return m.makeBasis(X_,Y_,Z_).setPosition(O)};
 const OS=Array.from({length:20},()=>new T.Matrix4()),IN=Array.from({length:20},()=>new T.Matrix4()),RT=new T.Matrix4(),EU=new T.Euler(0,0,0,'YXZ'),QQ=new T.Quaternion();
 const mains=(s,W,F,g,dg)=>{const e=s?1:-1;rep(OS[14+s],W,F.clone().negate(),g);RT.makeTranslation(0,-.095,0);OS[16+s].copy(OS[14+s]).multiply(RT).multiply(RT.makeRotationZ(e*dg*1.45)).multiply(RT.makeTranslation(0,.095,0));RT.makeTranslation(0,-.137,0);OS[18+s].copy(OS[16+s]).multiply(RT).multiply(RT.makeRotationZ(e*dg*1.75)).multiply(RT.makeTranslation(0,.137,0))};
 const fin=()=>{for(let i=0;i<20;i++)U.uO.value[i].multiplyMatrices(OS[i],IN[i])};
 const pose=o=>{const{f,p,c,h,kn=[v3(.12,0,1),v3(-.12,0,1)],el=[v3(.8,-.3,-.6),v3(-.8,-.3,-.6)],hd,reg=0}=o,ax=c.clone().sub(p).normalize(),tw=o.tw||0,z0=v3(Math.sin(reg*.35+tw),0,Math.cos(reg*.35+tw)),x0=UP.clone().cross(z0).normalize();
  const xa=x0.clone().addScaledVector(ax,-x0.dot(ax)).normalize(),za=xa.clone().cross(ax);OS[1].makeBasis(xa,ax,za).setPosition(p);
  const ap=ax.clone().multiplyScalar(.62).addScaledVector(UP,.38).add(v3(-(o.ba||0),0,0)).normalize(),xp=v3(Math.cos(o.tp||0),0,-Math.sin(o.tp||0));xp.addScaledVector(ap,-xp.dot(ap)).normalize();const zp=xp.clone().cross(ap);OS[0].makeBasis(xp,ap,zp).setPosition(p);
  sac.position.copy(p);sac.quaternion.setFromRotationMatrix(OS[1]);har.position.copy(p).addScaledVector(ap,.02);har.quaternion.setFromRotationMatrix(OS[0]);
  const nk=p.clone().addScaledVector(ax,.52),H=hd||nk.clone().addScaledVector(ax,.10).add(v3(0,.052,.02)),R=casq.rotation;R.order='YXZ';R.set(o.nod||0,reg,o.til||0);OS[3].makeRotationFromEuler(R).setPosition(H);casq.position.set(0,.022,0).applyEuler(R).add(H);rep(OS[2],nk,H.clone().sub(nk),za.clone().add(v3(Math.sin(reg),0,Math.cos(reg))));
  for(const s of[0,1]){const e=s?-1:1,hj=p.clone().addScaledVector(xp,.085*e).addScaledVector(ap,-.03);EU.set(o.fr?.[s]?.[0]||0,o.fr?.[s]?.[1]||0,o.fr?.[s]?.[2]||0,'YXZ');const an=v3(0,.075,-.02).applyEuler(EU).add(f[s]),dj=an.distanceTo(hj);if(dj>.864)an.sub(hj).multiplyScalar(.864/dj).add(hj);const K=ik(hj,an,.44,.43,kn[s]);rep(OS[4+s],hj,hj.clone().sub(K),kn[s]);rep(OS[6+s],K,K.clone().sub(an),kn[s]);OS[8+s].makeRotationFromEuler(EU).setPosition(an);
   const sj=p.clone().addScaledVector(ax,.44).addScaledVector(xa,.185*e),g=(o.mg?.[s]||v3(-e*.30,.15,1)).clone().normalize(),dg=o.dg??.42,pr=o.pr??(o.mg?1:.35);let F=(o.md?.[s]||h[s].clone().sub(sj)).clone().normalize();F.addScaledVector(g,-F.dot(g)).normalize();const nn=F.clone().cross(g).multiplyScalar(e),W=h[s].clone().addScaledVector(F,-.084*pr-.02*(1-pr)).addScaledVector(nn,-.030*pr);
   const E=ik(sj,W,.285,.25,el[s]),dW=W.clone().sub(E),l=dW.length();if(l>.27)W.copy(E).addScaledVector(dW,.262/l);const pe=el[s].clone().negate();rep(OS[10+s],sj,sj.clone().sub(E),pe);const za2=v3().setFromMatrixColumn(OS[10+s],2);rep(OS[12+s],E,E.clone().sub(W),za2.multiplyScalar(.55).addScaledVector(g,.45));mains(s,W,F,g,dg)}fin()};
 // repos : mêmes repères, une fois pour toutes
 {const ri=(i,O,Y,Z)=>rep(IN[i],O,Y,Z).invert(),z=v3(0,0,1);ri(0,v3(0,.975,0),UP,z);ri(1,v3(0,.975,0),UP,z);ri(2,v3(0,1.495,0),v3(0,.175,.02),z);IN[3].makeTranslation(0,-1.67,-.02);for(const s of[0,1]){const e=s?-1:1,D=v3(.5*e,-.8660254,0),S_=v3(.185*e,1.415,0),E=S_.clone().addScaledVector(D,.285),W=E.clone().addScaledVector(D,.25),u=D.clone().negate(),hj=v3(.085*e,.945,0),K=v3(.0925*e,.505,0),an=v3(.10*e,.075,-.02);ri(4+s,hj,hj.clone().sub(K),z);ri(6+s,K,K.clone().sub(an),z);IN[8+s].makeTranslation(-an.x,-an.y,-an.z);ri(10+s,S_,u,z);ri(12+s,E,u,z);for(const i of[14,16,18])ri(i+s,W,u,z)}}
 const tete=v=>{U.uT.value=v?0:1;casq.visible=v&&ten!=='pied';chv.visible=v&&!['moto','mx','trial'].includes(ten)};
 return{cc,tete,sac,har,man,ski,pole,velo,roue,man2,lu,lon,poul,siege,tenue,pose,seg,U,TEN,casq}}

export{VG,VN,VB,FG,FC,FN};
