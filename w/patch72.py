# Ciel, nuages et lointains : ciel clair ajusté sur les photos de juillet 2026, cumulus en volume (ciel.js) et leurs ombres au sol, voile de l'air selon la direction du soleil
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
def E(a,b,t):
    global s
    assert s.count(a)==1 and s.count(b)==1,(s.count(a),s.count(b),a[:60],b[:60]);i=s.index(a);j=s.index(b);assert i<j;s=s[:i]+t+s[j:]
p='v8/gfx.js';s=open(p,encoding='utf8').read()
R("import{RIDGE}from'./ridge.js';","import{RIDGE}from'./ridge.js';import{CI,LIRE,HM,nuees}from'./ciel.js';")
# ciel clair : logarithme de la couleur en fonction de la hauteur et de l'écart au soleil (55 photos, 3 jours) ; plus de tache rosée autour du soleil en plein jour
E(" vec3 c=mix(vec3(.215,.42,.80),"," c=c*mix(.0,1.,jr)+",""" float co=max(dot(n,normalize(vec3(s.x,s.y*2.1,s.z))),-.45),a8=a*a; // le soleil du jeu est 18 degrés plus bas que celui de juillet : le dégradé suit la vraie hauteur, l'éclat suit le disque
 a8*=a8;a8*=a8;
 vec3 c=exp(vec3(-3.316,-2.650,-1.823)+exp(-2.5*t)*(vec3(1.592,1.350,.881)+co*vec3(1.186,1.420,1.863))-exp(-10.*t)*vec3(.390,.455,.546)-co*vec3(.320,.632,1.008)+co*co*vec3(1.118,1.436,1.689)+a8*vec3(.212,.057,.094)+pow(a,40.)*vec3(.791,.579,.537)+pow(a,400.)*vec3(.988,.848,.810));
""")
R("(pow(a,6.)*.09+pow(a,42.)*.22)*smoothstep(-.12,.10,el)","(pow(a,6.)*.09+pow(a,42.)*.22)*smoothstep(.34,.05,el)*smoothstep(-.12,.10,el)")
# voile de l'air : bleu de près, couleur du bas du ciel au loin, plus clair du côté du soleil, plus épais au fond des vallées
E("T.ShaderChunk.fog_fragment=`","export function skyDome(","""export const FOGS=new Float32Array(4); // direction du soleil (x, z), part de l'effet de direction, part de l'effet d'altitude
for(const u of[T.UniformsLib.fog,...Object.values(T.ShaderLib).map(l=>l.uniforms)])if(u&&u.fogColor)u.fogS={value:FOGS};
T.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
 varying float vFogDepth;varying vec3 vFogV;
#endif`;
T.ShaderChunk.fog_vertex=`#ifdef USE_FOG
 vFogDepth=-mvPosition.z;vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;
T.ShaderChunk.fog_pars_fragment=`#ifdef USE_FOG
 uniform vec3 fogColor;uniform float fogNear,fogFar;uniform vec4 fogS;varying float vFogDepth;varying vec3 vFogV;
#endif`;
T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 {float fL=length(vFogV),fd=max(fL-fogNear,0.)/fogFar,fy=clamp(vFogV.y/1500.,-3.,3.);fd*=mix(1.,exp((1700.-cameraPosition.y)/1500.)*(abs(fy)>.002?(1.-exp(-fy))/fy:1.),fogS.w);
 float fc=clamp(dot(vFogV.xz,fogS.xy)/max(fL,1.),-.45,.85);vec3 fT=exp(-fd*mix(vec3(1.55),vec3(1.18,1.29,1.44),fogS.z)),fC=fogColor*exp((vec3(.78,.69,.72)*fc+vec3(1.12,1.44,1.69)*fc*fc)*fogS.z);gl_FragColor.rgb=gl_FragColor.rgb*fT+fC*(1.-fT);}
#endif`;
""")
# relief lointain, été : dans l'image satellite la forêt est sombre sans être noire ; au-dessus de 2 200 m, roche et pelouse
R("l=mix(l,.19,bl);}","l=mix(l,mix(.06,.19,smoothstep(1700.,2300.,vP.y+(n1.r-.5)*900.)),bl);}")
R("smoothstep(.02,.07,l+(n3.r-.5)*.03));if(sai>.5","smoothstep(.045,.135,l+(n3.r-.5)*.04+.10*smoothstep(2050.,2350.,vP.y)));if(sai>.5")
R("c*(.8+.4*n1.b),smoothstep(.045","c*(.70+.32*n1.b),smoothstep(.045")
# dôme : les nuages viennent de la carte calculée par ciel.js ; le voile haut n'existe plus que par temps couvert
R("bu:BRU,bc:BRC,dr:DRI},","bu:BRU,bc:BRC,dr:DRI,ca:CI.a,cb:CI.b,oa:CI.oa,ob:CI.ob,ci:CI.ci},")
E("   float cu(vec2 p){","   float hs(vec3 p){","   `+LIRE+`\n")
R("    if(v.y>.015){vec2 p=v.xz/(v.y+.16)","    if(v.y>.015&&cv>.06){vec2 p=v.xz/(v.y+.16)")
R("f*mix(.62,.85,cv));}","f*mix(.62,.85,cv)*smoothstep(.06,.34,cv));}")
E("    if(v.y>.01&&cv<.9){vec2 p=","    c+=vec3(1.,.93,.80)*mix(vec3(1.)","""    float mq=0.;if(v.y>.012&&cv<.97&&ci.y>0.){float al,du=smoothstep(.36,.06,el)*smoothstep(-.12,.02,el),fo=(1.-smoothstep(.72,.98,cv))*exp(-.07/max(v.y,.02)),nj=smoothstep(.05,1.,jr);vec4 q=nuaC(v,al);
     vec3 ha=mix(vec3(1.,.965,.91),vec3(1.25,.70,.48),du)*mix(.014,1.,nj)*mix(1.,.45,smoothstep(.25,.80,cv)),om=mix(vec3(.30,.385,.52),vec3(.30,.26,.34),du)*mix(.03,1.,nj);
     float ep=smoothstep(.3,1.,al);al*=fo*(1.-smoothstep(.30,.70,cv));c=mix(c,ha*((1.02-.26*ep*(1.-.5*a))*.72+.5*pow(a,12.)*(1.-ep))+om*.32,al);q*=fo;c=c*(1.-q.a)+ha*q.r+om*q.g;mq=1.-(1.-q.a)*(1.-al);}
""")
R("*pow(1.-cv,3.)*step(.0,v.y+.02);","*pow(1.-cv,3.)*step(.0,v.y+.02)*(1.-mq)*(1.-mq);")
R("c=max(mix(vec3(l),c,1.10),0.)*vec3(1.06,1.,1.04);}","c=mix(max(mix(vec3(l),c,1.10),0.)*vec3(1.06,1.,1.04),c,smoothstep(.2,.9,jr));}")
# ombres au sol : celles des cumulus du ciel
R("uniform sampler2D t,a,b,le,nb;","uniform sampler2D t,a,b,le,nb;uniform vec3 po;")
E("vec2 p=w.xz+sl.xz/max(sl.y,.25)*(2600.-w.y)+dr;","float lc=dot(c,vec3(.3,.6,.1));c*=mix(","vec2 p=(w.xz+sl.xz/max(sl.y,.25)*(${HM}.-w.y)+dr-po.xy)/po.z+.5;float q=texture2D(nb,p).r;")
R("smoothstep(.555,.625,q)*(1.-.35*","q*(1.-.35*")
R("nb:{value:null},cm:","nb:CI.om,po:CI.po,cm:")
R("nuages(t){mF.uniforms.nb.value=t}","nuages(){this.ciel=nuees(ren);this.ciel.mF=mF}")
open(p,'w',encoding='utf8',newline='').write(s)
